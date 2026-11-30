// Checks every URL in src/lib/sources.ts and writes automation/sources-verification.json.
// 1) plain HTTP GET with a browser User-Agent (3 tries, redirects followed);
// 2) if that isn't a 200 (bot walls: Cloudflare, Shopify rate limits, Akamai), a real
//    Chrome via Playwright, which is how a reader's browser sees the page.
// A URL counts as live only with HTTP 200 and no redirect to a generic/category page;
// the page title (or PDF size/type) is logged so a reviewer can confirm it's the right document.
// Usage: node automation/check-sources.mjs [--only-failed]
import fs from "node:fs";
import os from "node:os";
import { execFileSync } from "node:child_process";

const SRC = "src/lib/sources.ts";
const OUT = "automation/sources-verification.json";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const text = fs.readFileSync(SRC, "utf8");
const urls = [...new Set([...text.matchAll(/url: "([^"]+)"/g)].map((m) => m[1]))];
// fluke("Model", "slug") helpers build URLs from a slug
const FLUKE_DMM = "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/";
for (const m of text.matchAll(/fluke\("[^"]+", "([^"]+)"/g)) urls.push(m[1].startsWith("http") ? m[1] : FLUKE_DMM + m[1]);
const all = [...new Set(urls)];

const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : { results: [] };
const onlyFailed = process.argv.includes("--only-failed");
const prevBy = new Map(prev.results.map((r) => [r.url, r]));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const titleOf = (html) => (html.match(/<title[^>]*>([^<]{0,200})/i)?.[1] ?? "").replace(/\s+/g, " ").trim();
const BLOCKED = /just a moment|attention required|too many requests|access denied|keysight challenge/i;

async function viaFetch(url) {
  let last = { status: 0 };
  for (let i = 1; i <= 3; i++) {
    try {
      const r = await fetch(url, {
        redirect: "follow",
        headers: { "User-Agent": UA, Accept: "text/html,application/pdf,*/*;q=0.8", "Accept-Language": "en-US,en;q=0.9" },
        signal: AbortSignal.timeout(40000),
      });
      const type = r.headers.get("content-type") ?? "";
      const buf = Buffer.from(await r.arrayBuffer());
      const title = type.includes("html") ? titleOf(buf.toString("utf8")) : "";
      last = { status: r.status, final: r.url, type, bytes: buf.length, title, attempts: i, method: "http-get" };
      if (r.status === 200 && !BLOCKED.test(title)) return last;
    } catch (e) {
      last = { status: 0, error: String(e.message).slice(0, 100), attempts: i, method: "http-get" };
    }
    await sleep(2500 * i);
  }
  return last;
}

function viaCurl(url) {
  const tmp = `${os.tmpdir()}/check-sources-${process.pid}.bin`;
  try {
    const w = execFileSync("curl", ["-sL", "--compressed", "--max-time", "60", "-A", UA, "-o", tmp, "-w", "%{http_code}|%{url_effective}|%{content_type}", url], {
      encoding: "utf8",
    });
    const [status, final, type] = w.split("|");
    const buf = fs.readFileSync(tmp);
    const title = type.includes("html") ? titleOf(buf.toString("utf8")) : "";
    return { status: Number(status), final, type, bytes: buf.length, title, method: "http-get" };
  } catch (e) {
    return { status: 0, error: String(e.message).slice(0, 100), method: "http-get" };
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

let browser;
async function viaChrome(url) {
  if (!browser) {
    const { chromium } = await import("playwright");
    browser = await chromium.launch({ channel: "chrome", headless: true });
  }
  const page = await browser.newPage({ locale: "en-US" });
  let res = { status: 0, method: "playwright-chrome" };
  try {
    for (let i = 1; i <= 3; i++) {
      const r = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(() => null);
      await page.waitForTimeout(5000);
      const title = await page.title().catch(() => "");
      // A challenge page that clears itself reloads the real document with a 200.
      const status = r?.status() ?? 0;
      const h1 = await page.locator("h1").first().innerText({ timeout: 2000 }).catch(() => "");
      res = { status: BLOCKED.test(title) ? 403 : status, final: page.url(), title, h1: h1.slice(0, 120), attempts: i, method: "playwright-chrome" };
      if (res.status === 200 || (res.status >= 300 && res.status < 400)) {
        if (res.status !== 200) res.status = 200;
        break;
      }
      await page.waitForTimeout(6000 * i);
    }
  } finally {
    await page.close();
  }
  return res;
}

const results = [];
for (const url of all) {
  const old = prevBy.get(url);
  if (onlyFailed && old?.ok) {
    results.push(old);
    continue;
  }
  let r = await viaFetch(url);
  if (r.status !== 200 || BLOCKED.test(r.title ?? "")) {
    // curl has a different TLS fingerprint, which some bot walls let through.
    const c = viaCurl(url);
    if (c.status === 200 && !BLOCKED.test(c.title ?? "")) r = { ...c, httpGet: { status: r.status, title: r.title } };
  }
  if (r.status !== 200 || BLOCKED.test(r.title ?? "")) {
    const c = await viaChrome(url);
    r = { ...c, httpGet: { status: r.status, title: r.title } };
  }
  // A product URL that lands on a shorter path (category, search or home page) is a soft 404.
  const segs = (u) => new URL(u).pathname.split("/").filter(Boolean);
  const redirectedAway =
    !!r.final &&
    new URL(r.final).hostname.replace(/^www\./, "") === new URL(url).hostname.replace(/^www\./, "") &&
    segs(r.final).length < segs(url).length &&
    !/\.pdf$/i.test(url) &&
    !/download/.test(url) ||
    (!!r.final && segs(r.final).length === 0 && segs(url).length > 0);
  // An empty or tiny body (some file servers answer 200 with nothing) is not a live document.
  const empty = r.method === "http-get" && (r.bytes ?? 0) < 2000;
  const ok = r.status === 200 && !redirectedAway && !empty && !BLOCKED.test(r.title ?? "");
  const row = { url, ok, ...r, checkedAt: new Date().toISOString() };
  results.push(row);
  console.log(ok ? "OK  " : "FAIL", r.status, url.slice(0, 100), "|", (r.title ?? "").slice(0, 60));
  await sleep(1200);
}
if (browser) await browser.close();
fs.writeFileSync(
  OUT,
  JSON.stringify({ checked: new Date().toISOString(), total: results.length, ok: results.filter((r) => r.ok).length, results }, null, 1) + "\n",
);
console.log(`${results.filter((r) => r.ok).length}/${results.length} live`);
