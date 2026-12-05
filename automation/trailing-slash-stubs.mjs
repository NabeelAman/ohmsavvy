// Post-build: make "/section/" (trailing slash) resolve on GitHub Pages.
// The static export writes /fr as out/fr.html and puts sub-pages in out/fr/, so GitHub Pages
// answers /fr/ with a 404 (Search Console reported /fr/ and /de/ as "Not found (404)", Nov 2026).
// For every folder X/ that has a sibling X.html but no X/index.html, write a tiny redirect page:
// canonical + meta refresh to the slash-less URL (the closest thing to a 301 on GitHub Pages; Google
// treats an instant meta refresh as a permanent redirect), with noindex so it never competes.
// usage: node automation/trailing-slash-stubs.mjs <outDir>
import fs from "node:fs";
import path from "node:path";

const out = process.argv[2];
if (!out || !fs.existsSync(out)) {
  console.error("trailing-slash-stubs: out dir missing");
  process.exit(1);
}
const SITE = "https://ohmsavvy.com";
let made = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    const sub = path.join(dir, entry.name);
    const sibling = path.join(dir, entry.name + ".html");
    const index = path.join(sub, "index.html");
    if (fs.existsSync(sibling) && !fs.existsSync(index)) {
      const rel = "/" + path.relative(out, sub).split(path.sep).join("/");
      const target = SITE + rel;
      fs.writeFileSync(
        index,
        `<!doctype html><html><head><meta charset="utf-8"><title>Redirecting…</title>` +
          `<link rel="canonical" href="${target}"><meta name="robots" content="noindex">` +
          `<meta http-equiv="refresh" content="0; url=${target}"></head>` +
          `<body><a href="${target}">${target}</a></body></html>\n`,
      );
      made++;
    }
    walk(sub);
  }
}
walk(out);
console.log(`trailing-slash-stubs: wrote ${made} redirect stub(s) in ${out}`);
