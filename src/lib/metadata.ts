import type { Metadata } from "next";
import manifest from "./product-image-manifest.json";

// Every page must call this instead of writing a bare { title, description,
// alternates } object — Next.js does NOT derive openGraph/twitter from the
// plain title/description fields; without this, a page silently inherits the
// ROOT LAYOUT'S generic openGraph object wholesale (title, description, and
// even og:url all pointing at the homepage), which is what every page on this
// site was doing until this was added. That means a shared link's social
// preview was wrong for literally every review, guide, and comparison page.
const DEFAULT_OG_IMAGE = "https://ohmsavvy.com/og-default.jpg";

// Product photos that automation/build-product-images.mjs pre-rendered are served from our own /img/p/ as WebP.
// Share previews use that copy (largest rendition) instead of the maker's URL, which can be slow, blocked or sent
// with a non-image content type (seen on cdn.astroai.com and meters.uni-trend.com, 2026-12-05).
const PRE_RENDERED = manifest as Record<string, { h: string; w: number[] }>;
function shareImage(src: string): string {
  const entry = PRE_RENDERED[src];
  return entry ? `https://ohmsavvy.com/img/p/${entry.h}-${entry.w[entry.w.length - 1]}.webp` : src;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  languages,
}: {
  title: string;
  description: string;
  path: string;
  /** A verified product photo for review/comparison pages — falls back to the
   * site-wide branded default when omitted (most guide/category pages). */
  image?: string;
  /** hreflang alternates for a translated page, e.g. { de: "/de/...", "x-default": "/..." }. */
  languages?: Record<string, string>;
}): Metadata {
  const url = `https://ohmsavvy.com${path}`;
  const ogImage = image ? shareImage(image) : DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      type: "article",
      siteName: "OhmSavvy",
      title,
      description,
      url,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
