import Link from "@/components/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Badge } from "@/components/ui/Badge";
import { content, type Category, type ContentType } from "@/lib/content";
import { AUTHOR } from "@/lib/author";
import lastModJson from "@/lib/sitemap-lastmod.json";
import { buildMetadata } from "@/lib/metadata";
import { formatIsoDate, TRUST_CATEGORIES, trustStats } from "@/lib/trust-stats";

export const metadata = buildMetadata({
  title: "Sam Holt, Founder and Editor",
  description:
    "Sam Holt is the pen name of OhmSavvy's founder, who buys and bench-tests our top picks and checks every spec against manufacturer data. No sponsored picks.",
  path: "/authors/sam-holt",
});

// Everything here is generated from the site's own data or restates rules the site
// already follows (CLAUDE.md, automation/CONTENT_STANDARDS.md). No credentials,
// employers, years of experience, location or photo: none are published for the pen name.

const FOCUS: Record<Category, string> = {
  multimeters: "Digital multimeters and clamp meters: CAT safety ratings, True RMS, resolution, ranging and the extras that matter on live circuits.",
  oscilloscopes: "Bench, handheld and entry-level scopes: bandwidth against the signals you'll probe, sample rate, memory depth and channel count.",
  "soldering-irons": "Soldering stations, portable irons and hot-air rework: power, heat-up, temperature control and how easy tips are to replace.",
};

const TYPE_LABEL: Record<ContentType, string> = {
  "use-case-guide": "Buying guide",
  "buying-guide": "Buying guide",
  "how-to-guide": "How-to",
  review: "Review",
  comparison: "Comparison",
};

const RESEARCH = [
  {
    title: "Primary sources only",
    body: "Product facts come from the maker's own datasheet, manual or product page, or the product's official Amazon listing. Forums, other review sites and retailer copy are never the source, even when they happen to agree.",
  },
  {
    title: "Conflicts shown, gaps admitted",
    body: "When the manual, the maker's page and the listing disagree, the page says so instead of quietly picking the most flattering number. A figure the maker doesn't publish is marked \"Not stated\".",
  },
  {
    title: "Safety claims read against IEC 61010-1",
    body: "Meter CAT ratings are read against the measurement categories defined in IEC 61010-1, the safety standard the makers rate to. Where a case or listing claims more than the printed manual, the manual wins. It's the yardstick we check claims against, not a certification OhmSavvy holds.",
  },
  {
    title: "Buyable today",
    body: "A product is only recommended while Amazon.com actually sells it. When one disappears, its pages say so and send buy buttons to a named alternative.",
  },
];

const KNOWS_ABOUT = [
  "Digital multimeters",
  "Clamp meters",
  "True RMS measurement",
  "IEC 61010-1 measurement categories (CAT ratings)",
  "Multimeter accuracy and resolution",
  "Oscilloscopes",
  "Oscilloscope bandwidth and sample rate",
  "Oscilloscope memory depth and triggering",
  "Soldering irons and soldering stations",
  "Soldering temperature control",
  "Hot-air rework",
  "Electronics test equipment",
];

const DESCRIPTION =
  "Sam Holt is the pen name of OhmSavvy's founder, who buys and bench-tests the site's top picks, checks every spec against manufacturer data and the official listing, and accepts no sponsored picks.";

export default function SamHoltPage() {
  const stats = trustStats();
  const { tested } = stats;
  const lastMod = lastModJson as Record<string, string>;
  const recent = content
    .filter((e) => lastMod[e.href])
    .sort((a, b) => lastMod[b.href].localeCompare(lastMod[a.href]))
    .slice(0, 12);
  const countIn = (types: ContentType[], category: Category) =>
    content.filter((e) => types.includes(e.type) && e.category === category).length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: AUTHOR.url,
        name: `${AUTHOR.name}, OhmSavvy founder and editor`,
        mainEntity: {
          "@type": "Person",
          name: AUTHOR.name,
          url: AUTHOR.url,
          description: DESCRIPTION,
          jobTitle: "Founder and editor, OhmSavvy",
          worksFor: { "@type": "Organization", name: "OhmSavvy", url: "https://ohmsavvy.com" },
          knowsAbout: KNOWS_ABOUT,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ohmsavvy.com" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://ohmsavvy.com/about" },
          { "@type": "ListItem", position: 3, name: AUTHOR.name, item: AUTHOR.url },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link prefetch={false} href="/about" className="hover:text-accent transition-colors">About</Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-foreground">{AUTHOR.name}</li>
        </ol>
      </nav>

      <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Monogram, not a photo: no face is published for a pen name. */}
        <span
          aria-hidden="true"
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/10 font-display text-3xl font-semibold text-accent"
        >
          {AUTHOR.initials}
        </span>
        <div className="min-w-0">
          <Eyebrow>FOUNDER AND EDITOR · OHMSAVVY</Eyebrow>
          <h1 className="text-3xl sm:text-4xl leading-tight">{AUTHOR.name}</h1>
          <p className="mt-3 text-lg text-muted leading-7">
            Sam founded OhmSavvy and is responsible for every review, comparison and guide it publishes on multimeters,
            oscilloscopes and soldering tools.
          </p>
        </div>
      </header>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          [tested.length, "tools bench-tested"],
          [stats.reviews, "product reviews"],
          [stats.comparisons, "comparisons"],
          [stats.guides, "guides"],
        ].map(([v, l]) => (
          <div key={l as string} className="flex flex-col-reverse rounded-xl border border-border bg-surface px-3 py-3 text-center">
            <dt className="mt-0.5 text-xs text-muted">{l}</dt>
            <dd className="font-display text-2xl font-semibold text-accent">{v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10 rounded-2xl border border-border border-l-4 border-l-accent bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-semibold">A pen name, stated plainly</h2>
        <p className="mt-2 text-sm text-muted leading-6">
          Sam Holt is the pen name of OhmSavvy&apos;s founder, the person who runs the site and buys the tools on its
          bench. We use a pen name so every page carries a consistent, accountable byline, and we say so here rather
          than invent a persona. That&apos;s also why there&apos;s no photo, and why this page lists no degrees,
          employers or certifications: we only publish what&apos;s true.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">What Sam covers</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {TRUST_CATEGORIES.map((c) => (
            <div key={c.category} className="flex flex-col rounded-2xl border border-border bg-surface p-5">
              <Link href={c.hub} className="font-semibold hover:text-accent">{c.label}</Link>
              <p className="mt-1.5 flex-1 text-sm text-muted leading-6">{FOCUS[c.category]}</p>
              <p className="mt-3 text-xs text-muted">
                {countIn(["review"], c.category)} reviews · {countIn(["comparison"], c.category)} comparisons
              </p>
              <Link prefetch={false} href={c.roundup} className="mt-2 text-sm font-medium text-accent hover:underline">
                Top picks →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {tested.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">The bench: tools Sam has bought and tested</h2>
          <p className="mt-2 text-muted leading-7">
            These {tested.length} are the only products on the site described as hands-on tested, and the only ones
            rated 4.8. Everything else is reviewed through desk research, and its page says so.{" "}
            <Link prefetch={false} href="/how-we-test" className="text-accent hover:underline">How we test</Link>
          </p>
          <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
            {tested.map((p) => (
              <li key={p.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5">
                <span className="min-w-0">
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-xs text-muted">{p.label} · rated {p.rating}</span>
                </span>
                <span className="flex items-center gap-3">
                  <Badge variant="accent">Hands-on Tested</Badge>
                  {p.href && (
                    <Link prefetch={false} href={p.href} className="text-sm font-medium text-accent hover:underline">
                      Review →
                    </Link>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">How Sam researches</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2">
          {RESEARCH.map((r, i) => (
            <li key={r.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{r.title}</span>
                <span className="mt-1 block text-sm text-muted leading-6">{r.body}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-muted">
          The full step-by-step process, with live numbers from our product data, is on{" "}
          <Link prefetch={false} href="/how-we-research" className="text-accent hover:underline">how we research</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">What Sam won&apos;t do</h2>
        <ul className="mt-4 space-y-3 text-muted leading-7">
          <li>
            <strong className="text-foreground">No sponsored picks.</strong> Brands can&apos;t pay for a placement, a
            rating or a review.
          </li>
          <li>
            <strong className="text-foreground">No 4.8 without testing.</strong> The top rating is reserved for tools
            bought and bench-tested; desk-researched products are rated 4.7 or lower.
          </li>
          <li>
            <strong className="text-foreground">No invented results.</strong> No measurement, finding or test claim is
            published unless it actually happened on our bench.
          </li>
        </ul>
        <p className="mt-4 text-sm text-muted">
          The full rules are in our{" "}
          <Link prefetch={false} href="/editorial-policy" className="text-accent hover:underline">editorial policy</Link>.
        </p>
      </section>

      {recent.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Recent articles by Sam</h2>
          <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
            {recent.map((e) => (
              <li key={e.href} className="px-5 py-3.5">
                <Link prefetch={false} href={e.href} className="font-medium leading-snug hover:text-accent">
                  {e.title}
                </Link>
                <p className="mt-0.5 text-xs text-muted">
                  {TYPE_LABEL[e.type]} · Updated{" "}
                  <time dateTime={lastMod[e.href].slice(0, 10)}>{formatIsoDate(lastMod[e.href])}</time>
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface-raised p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Spotted a wrong spec?</h2>
          <p className="mt-2 text-sm text-muted leading-6">
            Send Sam the page and the figure in question. It gets rechecked against the maker&apos;s documents, and the
            page is fixed if we had it wrong.
          </p>
          <Link prefetch={false} href="/contact" className="mt-3 inline-block text-sm font-medium text-accent hover:underline">
            Send a correction →
          </Link>
        </div>
        <div className="rounded-2xl border border-border bg-surface-raised p-5 sm:p-6">
          <h2 className="text-lg font-semibold">More about how we work</h2>
          <ul className="mt-2 space-y-1.5 text-sm">
            <li><Link prefetch={false} href="/how-we-research" className="text-accent hover:underline">How we research</Link></li>
            <li><Link prefetch={false} href="/how-we-test" className="text-accent hover:underline">How we test</Link></li>
            <li><Link prefetch={false} href="/editorial-policy" className="text-accent hover:underline">Editorial policy</Link></li>
            <li><Link prefetch={false} href="/about" className="text-accent hover:underline">About OhmSavvy</Link></li>
          </ul>
        </div>
      </section>
    </article>
  );
}
