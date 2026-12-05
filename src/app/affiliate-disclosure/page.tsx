import Link from "@/components/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure: Amazon Links and Ads",
  description:
    "How OhmSavvy is funded: Amazon Associates commissions and Google display ads, how our affiliate links are marked, and why commissions never change our picks.",
  path: "/affiliate-disclosure",
});

// Facts: Amazon links carry tag=ohmsavvy-20 (CLAUDE.md) and rel="noopener sponsored"
// (src/components/ui/Button.tsx); AdSense Auto ads load from src/app/layout.tsx.

const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "amazon",
    title: "Amazon Associates",
    body: (
      <>
        <p className="font-medium text-foreground">As an Amazon Associate, OhmSavvy earns from qualifying purchases.</p>
        <p className="mt-3">
          OhmSavvy takes part in the Amazon Services LLC Associates Program. When you follow a &quot;Check price on
          Amazon&quot; link and buy something, Amazon may pay us a small commission. You pay the same price you would
          have paid anyway.
        </p>
      </>
    ),
  },
  {
    id: "ads",
    title: "Display ads",
    body: (
      <p>
        The site also shows display ads served by Google AdSense. They&apos;re labelled as ads, Google chooses what
        appears in them, and no advertiser has any say in what we review, recommend or how we rate it. How ads use
        cookies is covered in our <Link prefetch={false} href="/privacy-policy" className="text-accent hover:underline">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "independence",
    title: "Commissions never change picks or ratings",
    body: (
      <p>
        We never rank by what pays best. Picks are chosen
        for the job a page covers, a cheaper tool beats a dearer one when it suits that job better, and ratings follow
        a fixed rule: 4.8 only for tools we&apos;ve bought and bench-tested, 4.7 or lower for everything reviewed through
        desk research. No brand can pay for a review, a placement or a rating.
      </p>
    ),
  },
  {
    id: "how-links-are-marked",
    title: "How affiliate links are marked",
    body: (
      <p>
        Every Amazon buy button on the site is an affiliate link. In the page code each one carries
        rel=&quot;sponsored&quot;, the label Google asks sites to use for paid and affiliate links, and opens Amazon in a
        new tab. Reviews, comparisons and ranked buying guides also show a short &quot;Disclosure&quot; line near the top that
        links back here.
      </p>
    ),
  },
];

export default function AffiliateDisclosurePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Affiliate disclosure",
        url: "https://ohmsavvy.com/affiliate-disclosure",
        publisher: { "@type": "Organization", name: "OhmSavvy", url: "https://ohmsavvy.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ohmsavvy.com" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://ohmsavvy.com/about" },
          { "@type": "ListItem", position: 3, name: "Affiliate disclosure", item: "https://ohmsavvy.com/affiliate-disclosure" },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
          <li aria-hidden="true">›</li>
          <li><Link prefetch={false} href="/about" className="hover:text-accent transition-colors">About</Link></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-foreground">Affiliate disclosure</li>
        </ol>
      </nav>

      <Eyebrow>HOW WE&apos;RE FUNDED</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">Affiliate disclosure</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        OhmSavvy is free to read. It&apos;s paid for by Amazon affiliate commission and Google display ads, never by
        the brands we review.
      </p>

      <div className="mt-10 space-y-10">
        {SECTIONS.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <div className="mt-3 text-muted leading-7">{s.body}</div>
          </section>
        ))}
      </div>

      <section className="mt-12 grid gap-3 sm:grid-cols-2">
        {[
          ["/editorial-policy", "Editorial policy", "Independence, ratings, fact-checking and corrections."],
          ["/contact", "Contact us", "Questions about a link, an ad or a recommendation."],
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
