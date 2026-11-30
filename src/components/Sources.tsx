import Link from "@/components/AppLink";
import type { Pick } from "./ReviewArticle";
import { buildSourceList, PRODUCT_SOURCES, RESEARCH_METHOD_HREF, type SourceTopic } from "@/lib/sources";

/**
 * "Sources & references": the primary sources (maker pages, manuals, datasheets,
 * safety standards) this page's specs and safety claims were checked against,
 * plus a short research summary built only from the Picks' own data. Every URL
 * in src/lib/sources.ts was checked live; see automation/sources-verification.json.
 * Plain rel="noopener" links: these are references, not affiliate links.
 */
export function Sources({
  picks,
  topics,
  className = "mt-16",
}: {
  picks: Pick[];
  topics: SourceTopic[];
  /** Outer spacing; the review and comparison layouts space their sections themselves. */
  className?: string;
}) {
  const featured = picks.filter((p) => !p.unavailable);
  const sources = buildSourceList(featured.length ? featured : picks, topics);
  if (!sources.length) return null;

  const pool = featured.length ? featured : picks;
  // Show a "last checked" date only when every featured Pick records one.
  const dates = pool.map((p) => p.verifiedAt);
  const verifiedAt = dates.length && dates.every(Boolean) ? (dates as string[]).sort().at(-1) : undefined;
  const tested = pool.filter((p) => p.handsOnTested).map((p) => p.name);
  // Only claim manufacturer data for picks we hold a checked maker source for.
  const withMaker = pool.filter((p) => PRODUCT_SOURCES[p.name]?.length).length;
  const desk = withMaker ? "desk-researched from manufacturer data" : "desk-researched (not hands-on tested)";
  const Desk = desk[0].toUpperCase() + desk.slice(1);
  const single = pool.length === 1;
  const handsOn = single
    ? tested.length
      ? "Hands-on tested: Yes"
      : Desk
    : tested.length === pool.length
      ? "Hands-on tested: Yes, every pick"
      : tested.length
        ? `Hands-on tested: ${tested.join(", ")}. The rest are ${desk}`
        : Desk;
  const specsLine =
    withMaker === 0
      ? null
      : withMaker === pool.length
        ? "Specs verified against manufacturer data"
        : `Specs for ${withMaker} of ${pool.length} picks verified against manufacturer data`;

  return (
    <section id="sources" aria-labelledby="sources-heading" className={`scroll-mt-36 min-w-0 ${className}`}>
      <h2 id="sources-heading" className="text-2xl font-semibold">
        Sources &amp; references
      </h2>
      <div className="mt-4 rounded-lg border border-border bg-surface p-4 sm:p-5 text-sm leading-6">
        <p className="font-display text-xs text-muted uppercase tracking-wide">Research summary</p>
        <ul className="mt-2 space-y-1">
          <li>
            <span className="font-medium">{sources.length} sources</span> checked for this page
          </li>
          {specsLine && (
            <li>
              {specsLine}
              {verifiedAt && <span className="text-muted"> (last checked {verifiedAt})</span>}
            </li>
          )}
          <li>{handsOn}</li>
        </ul>
        <Link prefetch={false} href={RESEARCH_METHOD_HREF} className="mt-2 inline-block py-1 text-accent hover:underline">
          How we research
        </Link>
      </div>
      <p className="mt-5 text-sm text-muted leading-6">
        Specs and safety claims on this page were checked against these primary sources:
      </p>
      <ol className="mt-3 space-y-3 text-sm leading-6 list-decimal pl-5">
        {sources.map((s) => (
          <li key={s.url} className="min-w-0 [overflow-wrap:anywhere]">
            <a href={s.url} rel="noopener" target="_blank" className="text-accent hover:underline">
              {s.title}
            </a>
            <span className="text-muted">
              {" "}
              ({s.publisher}, {new URL(s.url).hostname.replace(/^www\./, "")})
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
