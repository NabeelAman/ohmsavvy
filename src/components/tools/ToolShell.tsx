import Link from "@/components/AppLink";
import type { Category } from "@/lib/content";
import { AUTHOR, AUTHOR_JSON_LD } from "@/lib/author";
import { lastUpdated } from "@/lib/page-updated";
import { ContentLinks } from "../ContentLinks";
import { Eyebrow } from "../ui/Eyebrow";
import type { FaqEntry, TocEntry } from "../HowTo";

// Page shell for the /tools section (calculators and reference charts). Mirrors HowToShell's
// layout and schema (Article + BreadcrumbList + FAQPage) but breadcrumbs through /tools
// instead of a product category, so HowToShell itself stays untouched.

const SITE = "https://ohmsavvy.com";

export function ToolShell({
  title,
  description,
  intro,
  path,
  published,
  updated,
  eyebrow = "FREE TOOL",
  toc,
  faq,
  next,
  related,
  printable = false,
  children,
}: {
  title: string;
  /** Same text as the page's meta description; used in the Article schema. */
  description: string;
  intro: React.ReactNode;
  path: string;
  /** ISO date (YYYY-MM-DD). */
  published: string;
  updated?: string;
  eyebrow?: string;
  toc?: TocEntry[];
  faq?: FaqEntry[];
  next: { href: string; title: string; desc: string }[];
  /** Category whose guides/reviews block renders under the article. */
  related?: Category;
  /** Hides site chrome and on-screen-only controls when printed. */
  printable?: boolean;
  children: React.ReactNode;
}) {
  const isHub = path === "/tools";
  const url = `${SITE}${path}`;
  const modified = lastUpdated(path, updated ?? published);
  const crumbs = [
    { name: "Home", item: SITE },
    ...(isHub ? [] : [{ name: "Tools", item: `${SITE}/tools` }]),
    { name: title, item: url },
  ];
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      image: [`${SITE}/og-default.jpg`],
      datePublished: published,
      dateModified: modified,
      author: AUTHOR_JSON_LD,
      publisher: { "@type": "Organization", name: "OhmSavvy", url: SITE },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
    },
  ];
  if (faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <>
      {printable && (
        <style>{`@media print {
  header, footer, aside, .print-hide { display: none !important; }
  article { max-width: none !important; padding: 0 !important; }
  .print-break { break-inside: avoid; }
}`}</style>
      )}
      <article className="mx-auto max-w-4xl px-6 py-16">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <nav aria-label="Breadcrumb" className="print-hide mb-5 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            </li>
            {!isHub && (
              <>
                <li aria-hidden="true">›</li>
                <li>
                  <Link prefetch={false} href="/tools" className="hover:text-accent transition-colors">Tools</Link>
                </li>
              </>
            )}
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-foreground">{title}</li>
          </ol>
        </nav>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-3xl sm:text-4xl leading-tight">{title}</h1>
        <div className="mt-5 text-lg text-muted leading-7">{intro}</div>
        <p className="print-hide mt-4 text-xs text-muted">
          By <Link prefetch={false} href={AUTHOR.path} rel="author" className="font-medium underline underline-offset-2 hover:text-accent">{AUTHOR.name}</Link>
          {" · "}
          <time dateTime={modified}>Updated {formatDate(modified)}</time>
          {" · "}
          <Link prefetch={false} href="/how-we-research" className="whitespace-nowrap underline underline-offset-2 hover:text-accent">How we research</Link>
        </p>

        {toc?.length ? (
          <nav aria-label="On this page" className="print-hide mt-10 rounded-lg border border-border bg-surface p-5">
            <p className="font-display text-xs uppercase tracking-wide text-accent mb-3">On this page</p>
            <ol className="grid sm:grid-cols-2 gap-x-8 text-sm">
              {[...toc, ...(faq?.length ? [{ id: "faq", label: "Frequently asked questions" }] : [])].map((t, i) => (
                <li key={t.id} className="flex gap-2">
                  <span className="font-mono text-xs text-muted pt-1.5 w-5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${t.id}`} className="py-1 text-muted hover:text-accent transition-colors">{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="mt-12 space-y-10 [&_h2]:scroll-mt-28">{children}</div>

        {faq?.length ? (
          <section className="mt-12 scroll-mt-28 print-hide" id="faq">
            <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
            <div className="divide-y divide-border rounded-lg border border-border">
              {faq.map((f) => (
                <div key={f.q} className="p-5">
                  <h3 className="font-medium">{f.q}</h3>
                  <p className="mt-2 text-muted leading-7">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-12 pt-2 print-hide">
          <h2 className="text-xl font-semibold mb-4">Where to go next</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {next.map((n) => (
              <Link
                prefetch={false}
                key={n.href}
                href={n.href}
                className="group rounded-lg border border-border bg-surface p-5 hover:border-accent transition-colors"
              >
                <p className="font-medium group-hover:text-accent transition-colors">{n.title} →</p>
                <p className="mt-1 text-sm text-muted leading-6">{n.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
      {related && <ContentLinks category={related} current={path} />}
    </>
  );
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

/** The five tools, for the hub page and each tool's "more tools" links. */
export const TOOLS = [
  {
    href: "/tools/resistor-color-code-calculator",
    title: "Resistor Color Code Calculator",
    desc: "Pick 4, 5 or 6 bands to get the value, tolerance and tempco, or type a value to see its bands.",
  },
  {
    href: "/tools/ohms-law-calculator",
    title: "Ohm's Law Calculator",
    desc: "Enter any two of voltage, current, resistance and power to solve the other two, with the formula shown.",
  },
  {
    href: "/tools/solder-melting-point-chart",
    title: "Solder Melting Point Chart",
    desc: "Melting ranges for 63/37, 60/40, SAC305 and other common alloys, with typical iron set points. Printable.",
  },
  {
    href: "/tools/multimeter-cat-rating-guide",
    title: "Multimeter CAT Rating Guide",
    desc: "Choose where you'll measure and get the minimum CAT rating and voltage your meter should carry.",
  },
  {
    href: "/tools/led-resistor-calculator",
    title: "LED Resistor Calculator",
    desc: "Supply voltage, LED color and current in; the series resistor, nearest E12/E24 value and wattage out.",
  },
];
