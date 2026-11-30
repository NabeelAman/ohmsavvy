import Link from "@/components/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AUTHOR } from "@/lib/author";
import { buildMetadata } from "@/lib/metadata";
import { trustStats } from "@/lib/trust-stats";

export const metadata = buildMetadata({
  title: "How We Test Meters, Scopes and Irons",
  description:
    "What the Hands-on Tested badge means at OhmSavvy: we buy the tool, use it on our own bench, check it against its published specs and only then rate it 4.8.",
  path: "/how-we-test",
});

// Describes the owner's bench method only as far as the site already states it
// (src/app/about/page.tsx, CLAUDE.md "Ratings"). No measurements, results or bench
// photos are claimed: none are published yet.

const STEPS = [
  {
    title: "We buy it",
    body: "We buy the tool ourselves. Brands can't pay for coverage, and no maker gets a say in what we write about it.",
  },
  {
    title: "It goes to work on the bench",
    body: "The tool is used on our own electronics bench for the kind of job it's sold for: a meter measures, a scope probes real signals, an iron solders joints.",
  },
  {
    title: "It's checked against its paperwork",
    body: "We check how it holds up against the specs its maker publishes and against our own written assessment of it.",
  },
  {
    title: "Only then does the badge go on",
    body: "Hands-on Tested and the 4.8 rating are added only once testing is complete, never in advance.",
  },
];

const FOCUS = [
  {
    label: "Multimeters",
    points: ["Whether the CAT safety rating suits the circuits it's sold for", "True RMS behaviour on modern, non-sinusoidal loads", "Ranging, resolution and everyday extras such as continuity and NCV"],
  },
  {
    label: "Oscilloscopes",
    points: ["Bandwidth against the signals a buyer will actually probe", "Sample rate, memory and channel count in use", "How quickly a first-time user can get a stable trace"],
  },
  {
    label: "Soldering irons",
    points: ["Heat-up and how well temperature holds on a joint", "Controls, standby and day-to-day handling", "Tip choice and how easy replacements are to find"],
  },
];

export default function HowWeTestPage() {
  const { tested, products } = trustStats();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "How we test",
        url: "https://ohmsavvy.com/how-we-test",
        author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
        publisher: { "@type": "Organization", name: "OhmSavvy", url: "https://ohmsavvy.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ohmsavvy.com" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://ohmsavvy.com/about" },
          { "@type": "ListItem", position: 3, name: "How we test", item: "https://ohmsavvy.com/how-we-test" },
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
          <li aria-current="page" className="text-foreground">How we test</li>
        </ol>
      </nav>

      <Eyebrow>HANDS-ON TESTING</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">How we test</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        &quot;Hands-on Tested&quot; on OhmSavvy means one thing: {AUTHOR.name} bought that exact tool and used it on our
        own bench before rating it. Of the {products} products we track, {tested.length} have been through that so far,
        and they&apos;re the only ones rated 4.8.
      </p>
      <p className="mt-3 text-xs text-muted">
        By{" "}
        <Link prefetch={false} href={AUTHOR.path} rel="author" className="font-medium underline underline-offset-2 hover:text-accent">
          {AUTHOR.name}
        </Link>
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">The four steps behind the badge</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl border border-border bg-surface p-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-semibold text-accent-foreground">
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{s.title}</span>
                <span className="mt-1 block text-sm text-muted leading-6">{s.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">What we pay attention to</h2>
        <p className="mt-2 text-muted leading-7">Each kind of tool fails buyers in its own way, so the bench time focuses on different things.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {FOCUS.map((f) => (
            <div key={f.label} className="rounded-2xl border border-border bg-surface p-5">
              <p className="font-semibold">{f.label}</p>
              <ul className="mt-3 space-y-2">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-muted leading-6">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {tested.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Tested so far</h2>
          <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface">
            {tested.map((p) => (
              <li key={p.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3.5">
                <span className="min-w-0">
                  <span className="block font-medium">{p.name}</span>
                  <span className="text-xs text-muted">{p.label}</span>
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

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border border-l-4 border-l-accent bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold">What we don&apos;t publish</h2>
          <p className="mt-2 text-sm text-muted leading-6">
            No reading, measurement or finding appears on a page unless it really came off our bench. Where a review
            describes example readings to explain a feature, it labels them as illustrative.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Bench photos are coming</h2>
          <p className="mt-2 text-sm text-muted leading-6">
            The product photos on the site today are the maker&apos;s or the exact Amazon listing&apos;s. Photos from
            our own bench aren&apos;t published yet; we&apos;ll add them to the tested reviews as they&apos;re ready.
          </p>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-border bg-surface-raised p-5 sm:p-6">
        <h2 className="text-lg font-semibold">Everything else is desk research, and labelled</h2>
        <p className="mt-2 text-sm text-muted leading-6">
          Products without the badge are reviewed from the maker&apos;s documents and the official listing, and their
          pages say we haven&apos;t had the unit on our bench. See{" "}
          <Link prefetch={false} href="/how-we-research" className="text-accent hover:underline">how we research</Link>,
          our{" "}
          <Link prefetch={false} href="/editorial-policy" className="text-accent hover:underline">editorial policy</Link>{" "}
          and{" "}
          <Link prefetch={false} href="/about#ratings" className="text-accent hover:underline">what our ratings mean</Link>.
        </p>
      </section>
    </article>
  );
}
