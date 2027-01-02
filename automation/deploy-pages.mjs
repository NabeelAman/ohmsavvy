// Deploys the committed site (origin/main) to GitHub Pages, the way sessions
// have done it by hand since the move off Vercel (2026-11-13):
//   1. build origin/main in its own clean worktree (never the main checkout, so
//      other sessions' uncommitted work is never shipped);
//   2. copy out/ into the gh-pages worktree, keeping .git, CNAME and .nojekyll;
//   3. commit and push to gh-pages; then ping IndexNow and Search Console.
// Used by the daily article writer after it publishes. Safe to run by hand:
//   node automation/deploy-pages.mjs "reason"
// If another deploy is in progress (the gh-pages worktree has uncommitted files),
// it waits up to 60 minutes rather than mixing two deploys.
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, lstatSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HOME = resolve(REPO, "..");
const BUILD = resolve(HOME, "zz-ohm-build");
const PAGES = resolve(HOME, "zz-ohm-pages");
const reason = process.argv[2] || "site update";

const run = (cmd, cwd = REPO) => execSync(cmd, { cwd, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).trim();
const log = (m) => console.log(m);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!existsSync(PAGES)) throw new Error(`gh-pages worktree not found at ${PAGES}`);

// 1. Wait for any manual deploy to finish.
for (let i = 0; ; i++) {
  const dirty = run("git status --porcelain", PAGES);
  if (!dirty) break;
  if (i >= 30) throw new Error("The gh-pages worktree has had uncommitted changes for 60 minutes (another deploy?). Not deploying.");
  if (i === 0) log("Another deploy seems to be in progress (gh-pages worktree has uncommitted files). Waiting…");
  await sleep(120_000);
}

// 2. Build origin/main in a clean worktree.
run("git fetch -q origin main gh-pages");
const sha = run("git rev-parse --short origin/main");
if (!existsSync(BUILD)) {
  run(`git worktree add -q --detach "${BUILD}" origin/main`);
} else {
  run("git checkout -q --force --detach origin/main", BUILD);
  run("git clean -fdq -e node_modules -e .next", BUILD);
}
// The build worktree needs its own node_modules: Turbopack refuses to resolve
// packages through a junction to the main checkout ("outside the workspace
// root"). Reinstall only when package-lock.json changes.
const nm = resolve(BUILD, "node_modules");
if (existsSync(nm) && lstatSync(nm).isSymbolicLink()) run(`cmd /c rmdir "${nm}"`);
const lockHash = createHash("sha1").update(readFileSync(resolve(BUILD, "package-lock.json"))).digest("hex");
const stamp = resolve(nm, ".deploy-lock-hash");
if (!existsSync(stamp) || readFileSync(stamp, "utf8") !== lockHash) {
  log("Installing dependencies in the build worktree…");
  run("npm ci --no-audit --no-fund --loglevel=error", BUILD);
  writeFileSync(stamp, lockHash);
}
// Fresh <lastmod> dates from git history (the build worktree has it), never the build time.
log(run("node scripts/update-sitemap-lastmod.mjs", BUILD));
log(`Building ${sha}…`);
// Next.js 16.4 stops the first build after a new security advisory appears
// ("Retry the same command to continue"), then builds normally. Retry once for
// that case only; the advisory itself is reported to the owner separately.
try { run("npx next build", BUILD); } catch (e) {
  if (!/SecurityFatalError/.test(String(e.stderr) + String(e.stdout) + String(e.message))) throw e;
  log("Next.js showed its one-time security advisory notice; retrying the build once.");
  run("npx next build", BUILD);
}
if (!existsSync(resolve(BUILD, "out", "index.html"))) throw new Error("Build produced no out/index.html.");
// Translated pages are exported as lang="en" (the root layout owns <html>); give them their own language.
log(run(`node automation/fix-locale-lang.mjs "${resolve(BUILD, "out")}"`, BUILD));
log(run(`node automation/trailing-slash-stubs.mjs "${resolve(BUILD, "out")}"`, BUILD));

// 3. Copy into gh-pages and push.
run("git checkout -q --detach origin/gh-pages", PAGES);
// The main-branch commit the live site was built from ("Deploy <sha>: ..."), so IndexNow only gets the changed pages.
const prevSha = (run("git log -1 --format=%s", PAGES).match(/^Deploy ([0-9a-f]{7,40})/) || [])[1] || "";
log(`Previous deploy: ${prevSha || "unknown (IndexNow will send only recently changed pages)"}`);
// robocopy exit codes below 8 mean success. In a git worktree .git is a FILE
// (a gitdir pointer), so it must be excluded with /XF as well as /XD, or /MIR
// deletes it and the worktree stops being a repository.
try { execSync(`robocopy "${resolve(BUILD, "out")}" "${PAGES}" /MIR /XD .git /XF .git CNAME .nojekyll /NFL /NDL /NJH /NJS /NP`, { stdio: "ignore" }); } catch (e) {
  if (e.status >= 8) throw new Error(`robocopy failed with exit code ${e.status}`);
}
if (!existsSync(resolve(PAGES, ".git"))) throw new Error(`${PAGES}/.git is missing after the copy; restore it before deploying.`);
run("git add -A", PAGES);
if (!run("git status --porcelain", PAGES)) { log("Nothing changed on the live site."); process.exit(0); }
run(`git commit -q -m "Deploy ${sha}: ${reason.replace(/"/g, "'")}"`, PAGES);
try { run("git push -q origin HEAD:gh-pages", PAGES); } catch {
  run("git pull -q --rebase origin gh-pages", PAGES);
  run("git push -q origin HEAD:gh-pages", PAGES);
}
log(`Deployed ${sha} to GitHub Pages (${reason}).`);

// 4. Tell search engines (same as the build's postbuild step).
// Run from the build worktree (HEAD = the deployed commit, with git history for the diff).
const pingEnv = {
  ...process.env,
  OHM_DEPLOY: "pages",
  PREVIOUS_DEPLOY_SHA: prevSha,
  GSC_SERVICE_ACCOUNT_KEY_FILE: process.env.GSC_SERVICE_ACCOUNT_KEY_FILE || resolve(HOME, "nabeelaman-gsc-key.json"),
};
for (const s of ["automation/submit-indexnow.mjs", "automation/submit-gsc-sitemap.mjs"]) {
  try { log(execSync(`node ${s}`, { cwd: BUILD, env: pingEnv, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim()); } catch (e) { log(`${s} failed: ${String(e.message).slice(0, 200)}`); }
}

