// Regenerates src/lib/sitemap-lastmod.json (last real content change) and
// src/lib/page-published.json (the day each page was first committed, the Article
// datePublished for pages that declare no `published` date) from git history.
// automation/deploy-pages.mjs runs this inside its build worktree before every
// build, so the live sitemap is always current; run it by hand (and commit the
// JSON) only if you want local builds to match.
//
// Every sitemap route must get a real date here: sitemap.ts leaves <lastmod>
// out for a route with no entry rather than stamping it with the build time,
// because a date that changes on every deploy teaches Google to ignore lastmod.
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

const STATIC_PAGES = [
  "",
  "/about",
  "/affiliate-disclosure",
  "/authors/sam-holt",
  "/editorial-policy",
  "/how-we-research",
  "/how-we-test",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/multimeters",
  "/soldering-irons",
  "/oscilloscopes",
  "/multimeters/best-multimeters",
  "/soldering-irons/best-soldering-irons",
  "/oscilloscopes/best-beginner-oscilloscopes",
  "/multimeters/reviews",
  "/multimeters/comparisons",
  "/soldering-irons/reviews",
  "/soldering-irons/comparisons",
  "/oscilloscopes/reviews",
  "/oscilloscopes/comparisons",
  "/multimeters/guides",
  "/soldering-irons/guides",
  "/oscilloscopes/guides",
];

const contentSrc = fs.readFileSync("src/lib/content.ts", "utf8");
const contentRoutes = [...contentSrc.matchAll(/href:\s*"([^"]*)"/g)].map((m) => m[1]);

// Translated pages (see TRANSLATED_PAGES in src/app/sitemap.ts): /de, /de/multimeters/fluke-117-review, ...
const i18nSrc = fs.readFileSync("src/lib/i18n.ts", "utf8");
const locales = JSON.parse((i18nSrc.match(/LOCALES\s*=\s*(\[[^\]]*\])/) || [, "[]"])[1].replace(/'/g, '"'));
const translated = fs.existsSync("src/app/[locale]/multimeters/fluke-117-review/page.tsx") ? ["", "/multimeters/fluke-117-review"] : [""];
const localeRoutes = locales.flatMap((l) => translated.map((p) => ({ route: `/${l}${p}`, file: `src/app/[locale]${p}/page.tsx` })));

const routes = [
  ...[...new Set([...STATIC_PAGES, ...contentRoutes])].map((route) => ({ route, file: route === "" ? "src/app/page.tsx" : `src/app${route}/page.tsx` })),
  ...localeRoutes,
];

// Site-wide mechanical commits that touched hundreds of pages without changing what
// a reader sees. They must not count as a content change, or every page they touched
// reports the same lastmod (the 2026-11-10 prefetch/static-export refactor stamped 559
// pages). Add a commit here when a refactor rewrites many pages but not their content.
const SKIP_COMMITS = [
  "f68c30d04", // 2026-11-10 "Light version": prefetch={false} on every Link (static-export migration), 559 pages
  "5b6efa8d3", // 2026-10-29 og:image metadata on 74 comparison pages (no visible change)
  "edd63feba", // 2026-10-18 Open Graph metadata fix on 43 pages (no visible change)
];
const skip = (sha) => SKIP_COMMITS.some((p) => sha.startsWith(p));

// One pass over the history instead of one `git log` per page: the first time a
// file appears (newest commit first, skip list ignored) is its last change; the
// oldest "A" (added) entry is the day the page was first published at that path.
const lastChange = new Map();
const firstAdded = new Map();
let date = "";
let sha = "";
for (const line of execSync("git log --no-renames --format=@%H@%cI --name-status -- src/app", { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 }).split("\n")) {
  if (line.startsWith("@")) [, sha, date] = line.split("@");
  else if (line) {
    const [status, file] = line.split("\t");
    if (!file) continue;
    if (status === "A") firstAdded.set(file, date);
    if (!skip(sha) && !lastChange.has(file)) lastChange.set(file, date);
  }
}

// A date the page declares itself (`updated="YYYY-MM-DD"`, `updated: "..."`, or
// `published`) wins when it is later than git's, so <lastmod> never trails the
// dateModified the page puts in its own schema.
const declaredDate = (file) =>
  [...fs.readFileSync(file, "utf8").matchAll(/\b(?:updated|published)\s*[=:]\s*\{?\s*["'](\d{4}-\d{2}-\d{2})["']/g)]
    .map((m) => m[1])
    .sort()
    .pop();

const result = {};
const published = {};
const skipped = [];
for (const { route, file } of routes) {
  const key = route === "" ? "/" : route;
  let iso = lastChange.get(file) ?? firstAdded.get(file);
  if (!fs.existsSync(file) || !iso) {
    skipped.push(route || "/");
    continue;
  }
  const declared = declaredDate(file);
  if (declared && declared > iso.slice(0, 10)) iso = declared;
  result[key] = iso;
  if (firstAdded.has(file)) published[key] = firstAdded.get(file).slice(0, 10);
}

fs.writeFileSync("src/lib/sitemap-lastmod.json", JSON.stringify(result, null, 1) + "\n");
fs.writeFileSync("src/lib/page-published.json", JSON.stringify(published, null, 1) + "\n");
console.log(`Wrote ${Object.keys(result).length} entries to src/lib/sitemap-lastmod.json and ${Object.keys(published).length} to src/lib/page-published.json${skipped.length ? ` (no committed page.tsx, skipped: ${skipped.join(", ")})` : ""}`);
