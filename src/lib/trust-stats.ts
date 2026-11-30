import type { Pick } from "@/components/ReviewArticle";
import { getAllPicks, getPicks } from "./catalog";
import { content, reviewHrefFor, type Category } from "./content";

// Numbers for the author and trust pages, computed from the product data at build
// time so the pages can never drift from what the reviews actually say.

export const TRUST_CATEGORIES: { category: Category; label: string; hub: string; roundup: string }[] = [
  { category: "multimeters", label: "Multimeters", hub: "/multimeters", roundup: "/multimeters/best-multimeters" },
  { category: "oscilloscopes", label: "Oscilloscopes", hub: "/oscilloscopes", roundup: "/oscilloscopes/best-beginner-oscilloscopes" },
  { category: "soldering-irons", label: "Soldering", hub: "/soldering-irons", roundup: "/soldering-irons/best-soldering-irons" },
];

export type TestedTool = { name: string; label: string; rating: number; href?: string };

export function trustStats() {
  const seen = new Set<string>();
  const all: (Pick & { label: string })[] = [];
  for (const c of TRUST_CATEGORIES) {
    for (const p of getAllPicks(c.category)) {
      if (seen.has(p.name)) continue;
      seen.add(p.name);
      all.push({ ...p, label: c.label });
    }
  }
  const tested: TestedTool[] = TRUST_CATEGORIES.flatMap((c) =>
    getPicks(c.category)
      .filter((p) => p.handsOnTested)
      .map((p) => ({ name: p.name, label: c.label, rating: p.rating, href: reviewHrefFor(p.name) })),
  );
  const dated = all.filter((p) => p.verifiedAt).map((p) => p.verifiedAt!).sort();
  const count = (types: string[]) => content.filter((e) => types.includes(e.type)).length;
  return {
    products: all.length,
    tested,
    verifiedDated: dated.length,
    latestVerified: dated.at(-1),
    unavailable: all.filter((p) => p.unavailable).length,
    topRatedUntested: all.filter((p) => p.rating >= 4.8 && !p.handsOnTested).length,
    pages: content.length,
    reviews: count(["review"]),
    comparisons: count(["comparison"]),
    guides: count(["use-case-guide", "buying-guide", "how-to-guide"]),
  };
}

export function formatIsoDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}
