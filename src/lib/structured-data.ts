import type { Pick } from "@/components/ReviewArticle";
import { AUTHOR_JSON_LD } from "./author";
import { reviewHrefFor } from "./content";

const SITE = "https://ohmsavvy.com";

// Review markup is only honest for a first-hand evaluation, so a Product with a
// Review and rating is emitted ONLY for picks the owner bought and bench-tested
// (handsOnTested). Desk-researched picks get no rating markup at all (the visible
// score on the page stays), and no bare Product node either: Google flags a Product
// without review/offers/aggregateRating as invalid. Never add aggregateRating:
// these are single editorial scores, not user ratings.

/** A Product + editorial Review node for a hands-on tested pick, else undefined. */
export function testedProductLd(pick: Pick): Record<string, unknown> | undefined {
  if (!pick.handsOnTested) return undefined;
  const href = reviewHrefFor(pick.name);
  return {
    "@type": "Product",
    name: pick.name,
    ...(pick.image ? { image: pick.image } : {}),
    description: pick.bottomLine,
    ...(href ? { url: `${SITE}${href}` } : {}),
    review: {
      "@type": "Review",
      reviewRating: { "@type": "Rating", ratingValue: pick.rating, bestRating: "5" },
      author: AUTHOR_JSON_LD,
    },
  };
}

/** An ItemList of plain ListItems (name, plus the review URL when one exists): no Product, no rating. */
export function picksItemListLd(picks: Pick[]): Record<string, unknown> {
  return {
    "@type": "ItemList",
    itemListElement: picks.map((p, i) => {
      const href = reviewHrefFor(p.name);
      return { "@type": "ListItem", position: i + 1, name: p.name, ...(href ? { url: `${SITE}${href}` } : {}) };
    }),
  };
}

/** The ItemList plus one Product+Review node per hands-on tested pick. */
export function picksGraphLd(picks: Pick[]): Record<string, unknown>[] {
  return [picksItemListLd(picks), ...picks.map(testedProductLd).filter((n): n is Record<string, unknown> => !!n)];
}
