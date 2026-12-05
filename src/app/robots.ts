import type { MetadataRoute } from "next";

// Blocked explicitly: AI-training crawlers and high-volume SEO-tool bots
// that scrape all 547+ pages repeatedly but send no search traffic back —
// a real contributor to the Vercel ISR-read usage spike (2026-10-31), given
// GSC shows near-zero human traffic on this site so far. Google/Bing and
// unlisted/unknown bots remain allowed under the wildcard rule.
const BLOCKED_BOTS = [
  "GPTBot",
  "CCBot",
  "Bytespider",
  "PetalBot",
  "Amazonbot",
  "Applebot-Extended",
  "SemrushBot",
  "AhrefsBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  // Added 2026-11-10 (Vercel usage review): more training crawlers and SEO-tool scrapers.
  "anthropic-ai",
  "meta-externalagent",
  "DataForSeoBot",
  "SeekportBot",
  "Barkrowler",
];

// AI answer engines (owner decision 2026-12-06, GEO): allowed explicitly so
// ChatGPT, Gemini, Perplexity, Copilot and Claude can fetch and cite pages.
// ChatGPT-User, ClaudeBot and Google-Extended were taken off the block list
// for the same reason. Pure training and scraper bots above stay blocked.
const AI_ANSWER_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",
];

// Built once at deploy time (static export).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_ANSWER_BOTS, allow: "/" },
      ...BLOCKED_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: "https://ohmsavvy.com/sitemap.xml",
  };
}
