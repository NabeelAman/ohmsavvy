import Link from "@/components/AppLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { AUTHOR } from "@/lib/author";
import { buildMetadata } from "@/lib/metadata";
import { trustStats } from "@/lib/trust-stats";

export const metadata = buildMetadata({
  title: "Editorial Policy",
  description:
    "OhmSavvy's editorial policy: how picks are chosen and rated, how we're funded, how we use AI and automation, how often pages change and how corrections work.",
  path: "/editorial-policy",
});

// Each section restates a rule the site already follows: CLAUDE.md, automation/CONTENT_STANDARDS.md,
// automation/ollama/README.md (automated drafting) and src/app/about/page.tsx (funding wording).

export default function EditorialPolicyPage() {
  const s = trustStats();

  const sections: { id: string; title: string; body: React.ReactNode }[] = [
    {
      id: "independence",
      title: "Independence",
      body: (
        <>
          <p>
            No brand can buy a review, a placement in a ranking or a better rating, and we have no sponsorship deals
            with manufacturers. Brands are welcome to send product information through our contact page, but it&apos;s
            treated like any other source: useful only if the maker&apos;s own documents back it up.
          </p>
        </>
      ),
    },
    {
      id: "choosing-picks",
      title: "How picks are chosen",
      body: (
        <>
          <p>
            A product can only be recommended once it&apos;s on our verified roster, with specs checked against the
            maker&apos;s data and a photo confirmed as the right model. It must also be on sale at Amazon.com when we
            write about it. Rankings are ordered for the job a page is about, so a cheaper tool can and does beat a
            pricier one when it suits that job better. Every pick says who it suits, who should skip it and what the
            realistic alternatives are.
          </p>
        </>
      ),
    },
    {
      id: "ratings",
      title: "How ratings work",
      body: (
        <>
          <p>
            Ratings are a single editorial score out of 5, never Amazon&apos;s star average and never an aggregate of
            customer reviews. There are two levels of review, and every product page says which one applies:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-foreground">Hands-on tested:</strong> bought and used on our own bench. Only these
              can be rated 4.8 ({s.tested.length} products today).
            </li>
            <li>
              <strong className="text-foreground">Desk-researched:</strong> reviewed from manufacturer data and the
              official listing, rated 4.7 or lower, and labelled as not bench-tested.
            </li>
          </ul>
          <p className="mt-3">
            Search engines see the same distinction: our review markup carries a rating only for the hands-on tested
            products.
          </p>
        </>
      ),
    },
    {
      id: "affiliate-disclosure",
      title: "Affiliate disclosure",
      body: (
        <>
          <p>
            As an Amazon Associate I earn from qualifying purchases. When you buy through an Amazon link on OhmSavvy we
            may earn a commission, at no extra cost to you. We may also show display ads from Google, labelled as ads
            and kept out of our rankings. Commission rates never decide a ranking or a rating. Full details are in our{" "}
            <Link prefetch={false} href="/affiliate-disclosure" className="text-accent hover:underline">affiliate disclosure</Link>.
          </p>
        </>
      ),
    },
    {
      id: "ai-and-automation",
      title: "AI and automation",
      body: (
        <>
          <p>
            We use AI writing tools to help draft and edit pages, and automated scripts to check them. AI never supplies
            product facts: every spec must come from the maker&apos;s documents or the official listing, and the
            drafting tools work only from that verified data.
          </p>
          <p className="mt-3">
            One page type, the use-case buying guide, can be written by an automated pipeline: a language model running
            on our own computer drafts it from verified products, then automated checks audit every product claim
            against our data, reject testing claims, prices and hype, and test the draft for overlap with existing
            pages. A draft that fails is discarded. One that passes every check is published without a separate
            human read first, which is why the checks are strict and why we correct any error we find afterwards.
            Reviews of new products and how-to guides are never drafted this way.
          </p>
        </>
      ),
    },
    {
      id: "updates",
      title: "How often pages change",
      body: (
        <>
          <p>
            New guides can appear as often as once a day. Existing pages are updated when something real changes: a
            spec correction, a changed listing, a product going unavailable (it&apos;s flagged with a named
            alternative rather than silently removed; {s.unavailable} {s.unavailable === 1 ? "is" : "are"} flagged
            now), or a tool finishing bench testing. The &quot;Updated&quot; date on a page comes from its real change
            history. We don&apos;t refresh dates without a change.
          </p>
        </>
      ),
    },
    {
      id: "corrections",
      title: "Corrections",
      body: (
        <>
          <p>
            If a spec is wrong, a listing has changed or a product has been discontinued, we fix the page as soon as we
            catch it rather than waiting for a scheduled review. Readers can report a problem through our{" "}
            <Link prefetch={false} href="/contact" className="text-accent hover:underline">contact page</Link>; name the
            page and the figure, and we&apos;ll recheck it against the maker&apos;s documents.
          </p>
        </>
      ),
    },
    {
      id: "authorship",
      title: "Who writes OhmSavvy",
      body: (
        <>
          <p>
            Pages are published under{" "}
            <Link prefetch={false} href={AUTHOR.path} className="text-accent hover:underline">{AUTHOR.name}</Link>, the
            pen name of OhmSavvy&apos;s founder, who is responsible for everything the site publishes. We never invent
            author bios, credentials or test results.
          </p>
        </>
      ),
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Editorial policy",
        url: "https://ohmsavvy.com/editorial-policy",
        publisher: { "@type": "Organization", name: "OhmSavvy", url: "https://ohmsavvy.com" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://ohmsavvy.com" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://ohmsavvy.com/about" },
          { "@type": "ListItem", position: 3, name: "Editorial policy", item: "https://ohmsavvy.com/editorial-policy" },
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
          <li aria-current="page" className="text-foreground">Editorial policy</li>
        </ol>
      </nav>

      <Eyebrow>EDITORIAL POLICY</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">Editorial policy</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        The rules every OhmSavvy page follows: what we recommend and why, how we&apos;re paid, where AI fits in, and
        what happens when we get something wrong.
      </p>

      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {sec.title}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-10">
        {sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="scroll-mt-28">
            <h2 className="text-2xl font-semibold">{sec.title}</h2>
            <div className="mt-3 text-muted leading-7">{sec.body}</div>
          </section>
        ))}
      </div>

      <section className="mt-12 grid gap-3 sm:grid-cols-2">
        {[
          ["/how-we-research", "How we research", "The full process, step by step."],
          ["/how-we-test", "How we test", "What the Hands-on Tested badge means."],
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
