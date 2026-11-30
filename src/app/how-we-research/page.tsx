import Link from "@/components/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AUTHOR } from "@/lib/author";
import { buildMetadata } from "@/lib/metadata";
import { formatIsoDate, trustStats } from "@/lib/trust-stats";

export const metadata = buildMetadata({
  title: "How We Research Test Equipment",
  description:
    "The step-by-step process behind every OhmSavvy page: primary-source specs, live Amazon availability, honest ratings and automated checks before publishing.",
  path: "/how-we-research",
});

// Every step below describes something the repo actually does. Sources:
// CLAUDE.md, automation/CONTENT_STANDARDS.md, automation/SEO_CHECKLIST.md,
// automation/check-*.mjs, automation/ollama/ (README, article.mjs, qa.mjs),
// scripts/update-sitemap-lastmod.mjs. Numbers come from the product data at build time.

const FLOW = ["Source", "Verify", "Rate", "Write", "Check", "Maintain"];

function ProcessDiagram() {
  const w = 300;
  const boxH = 44;
  const gap = 22;
  const h = FLOW.length * boxH + (FLOW.length - 1) * gap + 4;
  return (
    <figure className="mx-auto w-full max-w-xs">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label="The OhmSavvy research process in six stages: source specs, verify the product, rate it, write the page, run the checks, then maintain it after publishing."
        className="h-auto w-full"
      >
        <defs>
          <marker id="hwr-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
          </marker>
        </defs>
        {FLOW.map((label, i) => {
          const y = 2 + i * (boxH + gap);
          return (
            <g key={label}>
              <rect x="2" y={y} width={w - 4} height={boxH} rx="10" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
              <circle cx="28" cy={y + boxH / 2} r="13" fill="var(--accent)" />
              <text x="28" y={y + boxH / 2 + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--accent-foreground)">
                {i + 1}
              </text>
              <text x="54" y={y + boxH / 2 + 6} fontSize="17" fontWeight="600" fill="currentColor">
                {label}
              </text>
              {i < FLOW.length - 1 && (
                <line x1={w / 2} y1={y + boxH} x2={w / 2} y2={y + boxH + gap - 3} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#hwr-arrow)" />
              )}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-muted">The six stages every product and page goes through.</figcaption>
    </figure>
  );
}

export default function HowWeResearchPage() {
  const s = trustStats();

  const steps: { stage: string; title: string; body: React.ReactNode }[] = [
    {
      stage: "Source",
      title: "A product joins a verified roster before anything is written",
      body: (
        <>
          Products live in a verified roster, and a product is added only after its specs have been checked against a
          manufacturer source and its photo confirmed as the right model. A build check fails if a product shows up
          in our rankings without being on that roster, so an automated run can&apos;t slip in a product nobody
          verified. We currently track <strong>{s.products}</strong> products this way.
        </>
      ),
    },
    {
      stage: "Source",
      title: "Specs come only from the maker or the official listing",
      body: (
        <>
          Every product fact traces to the manufacturer&apos;s datasheet, manual or product page, or the
          product&apos;s official Amazon listing. Reviews, forums and retailer copy are never the source. Each
          product&apos;s data notes where its specs came from, and <strong>{s.verifiedDated}</strong> products carry a
          recorded verification date
          {s.latestVerified ? <> (most recent: <strong>{formatIsoDate(s.latestVerified)}</strong>)</> : null}. Where
          sources disagree, the page says so; where the maker publishes nothing, it says &quot;Not stated&quot;.
        </>
      ),
    },
    {
      stage: "Verify",
      title: "Availability is checked in a real browser",
      body: (
        <>
          We only write about products Amazon.com is selling right now. Availability is checked in a real browser with
          a US delivery ZIP code set, reading the buy box itself, because simple page fetches can&apos;t see it. A
          product shown as &quot;currently unavailable&quot; doesn&apos;t get a page or a pick.
        </>
      ),
    },
    {
      stage: "Verify",
      title: "Photos must show the exact model",
      body: (
        <>
          Every new product photo is opened and checked against the model printed on the device before it&apos;s used.
          Amazon photos are used only for the exact listing we link to. If we can&apos;t confirm a photo, the slot shows
          a labelled placeholder instead of a guess.
        </>
      ),
    },
    {
      stage: "Rate",
      title: "Ratings follow a fixed rule",
      body: (
        <>
          A rating is our editorial score out of 5, never Amazon&apos;s star average. The top score of 4.8 is reserved
          for tools {AUTHOR.name} has bought and bench-tested: <strong>{s.tested.length}</strong> so far. Everything
          else is desk research, rated 4.7 or lower, and labelled as such on its page.{" "}
          <Link prefetch={false} href="/how-we-test" className="text-accent hover:underline">How bench testing works</Link>
        </>
      ),
    },
    {
      stage: "Write",
      title: "Writing is assisted by AI, facts are not",
      body: (
        <>
          We use AI writing tools to help draft pages, working only from the verified product data above. One kind of
          page, the use-case buying guide, can be drafted automatically: a model running on our own computer writes it
          from verified products only, then a separate audit pass (plus, when it&apos;s switched on, a second vendor&apos;s
          model) checks every product claim against that data. Drafts are also checked for overlap with our other pages, for hype and pricing
          language, and for any testing claim. A draft that fails any check is discarded, never published. Reviews of
          new products and how-to guides aren&apos;t drafted automatically.
        </>
      ),
    },
    {
      stage: "Check",
      title: "Automated checks before a page goes live",
      body: (
        <>
          Before publishing, a page goes through a set of scripts: title and description length and uniqueness,
          alt text on images, exactly one H1 on the built page, every page listed in the sitemap, no page left without
          an inbound link, and a site-wide duplicate-text check that flags any page sharing more than 15%
          of its eight-word phrases with another. Our topic queue drops any keyword an existing page already covers and
          flags queued topics that overlap each other, so two pages don&apos;t compete for the same search.
        </>
      ),
    },
    {
      stage: "Maintain",
      title: "Pages are kept current after publishing",
      body: (
        <>
          When Amazon stops selling a product, we don&apos;t delete it quietly: its pages say it&apos;s unavailable and
          point buy buttons to a named alternative ({s.unavailable} {s.unavailable === 1 ? "product is" : "products are"}{" "}
          flagged this way right now). The &quot;Updated&quot; date on a page comes from its real change history, not
          from the day the site was rebuilt. Corrections are made as soon as we catch an error.
        </>
      ),
    },
  ];

  const numbers = [
    [s.products, "products tracked"],
    [s.verifiedDated, "with a verification date"],
    [s.tested.length, "bench-tested (rated 4.8)"],
    [s.pages, "pages published"],
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "How we research test equipment",
        url: "https://ohmsavvy.com/how-we-research",
        author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
        publisher: { "@type": "Organization", name: "OhmSavvy", url: "https://ohmsavvy.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ohmsavvy.com" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://ohmsavvy.com/about" },
          { "@type": "ListItem", position: 3, name: "How we research", item: "https://ohmsavvy.com/how-we-research" },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/about" className="hover:text-accent transition-colors">About</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-foreground">How we research</li>
        </ol>
      </nav>

      <Eyebrow>OUR PROCESS</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">How we research test equipment</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        Every OhmSavvy page starts from the manufacturer&apos;s own documents and a product you can actually buy, and
        no page goes live until a set of automated checks passes. This is the whole process, step by step, with the
        numbers pulled live from our product data each time the site is built.
      </p>
      <p className="mt-3 text-xs text-muted">
        By{" "}
        <Link prefetch={false} href={AUTHOR.path} rel="author" className="font-medium underline underline-offset-2 hover:text-accent">
          {AUTHOR.name}
        </Link>
      </p>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {numbers.map(([v, l]) => (
          <div key={l as string} className="flex flex-col-reverse rounded-xl border border-border bg-surface px-3 py-3 text-center">
            <dt className="mt-0.5 text-xs text-muted">{l}</dt>
            <dd className="font-display text-2xl font-semibold text-accent">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_16rem] md:items-start">
        <section>
          <h2 className="text-2xl font-semibold">The process, step by step</h2>
          <ol className="mt-6 space-y-5">
            {steps.map((st, i) => (
              <li key={st.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xs uppercase tracking-wide text-accent">{st.stage}</p>
                  <h3 className="mt-0.5 font-semibold leading-snug">{st.title}</h3>
                  <p className="mt-1.5 text-sm text-muted leading-6">{st.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <aside className="md:sticky md:top-28">
          <ProcessDiagram />
        </aside>
      </div>

      <section className="mt-12 rounded-2xl border border-border border-l-4 border-l-accent bg-surface p-5 sm:p-6">
        <h2 className="text-lg font-semibold">What this process can&apos;t do</h2>
        <p className="mt-2 text-sm text-muted leading-6">
          Desk research tells you what a maker promises and what the listing states, not how a particular unit behaves
          after a year in a toolbox. That&apos;s why only the bench-tested tools carry the Hands-on Tested badge, and
          why every other review says plainly that we haven&apos;t had the unit on our bench.
        </p>
      </section>

      <section className="mt-10 grid gap-3 sm:grid-cols-3">
        {[
          ["/how-we-test", "How we test", "The bench method behind the Hands-on Tested badge."],
          ["/editorial-policy", "Editorial policy", "Independence, ratings, AI use and corrections."],
          [AUTHOR.path, `About ${AUTHOR.name}`, "Who writes OhmSavvy, and why it's a pen name."],
        ].map(([href, t, d]) => (
          <Link
            key={href}
            prefetch={false}
            href={href}
            className="rounded-2xl border border-border bg-surface-raised p-5 transition-colors hover:border-accent"
          >
            <span className="block font-semibold text-accent">{t} →</span>
            <span className="mt-1 block text-sm text-muted leading-6">{d}</span>
          </Link>
        ))}
      </section>
    </article>
  );
}
