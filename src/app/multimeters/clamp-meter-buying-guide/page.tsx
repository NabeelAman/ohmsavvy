import Image from "next/image";
import { productImageSrc, skipOptimizer } from "@/lib/images";
import { ContentLinks } from "@/components/ContentLinks";
import Link from "@/components/AppLink";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { DataTable } from "@/components/HowTo";

export const metadata = buildMetadata({
  title: "Clamp Meter Buying Guide",
  description: "What a clamp meter actually does differently from a multimeter, AC vs. AC/DC clamping, jaw size, and when you genuinely need one.",
  path: "/multimeters/clamp-meter-buying-guide",
});

const pick = picks.find((p) => p.name === "Milwaukee 2235-20")!;

const faqs = [
  {
    q: "Does a clamp meter need to touch bare metal to work?",
    a: "No. A clamp meter senses the magnetic field around a conductor, so it reads current straight through the insulation — you never strip or touch bare metal. That's the main safety advantage over a standard multimeter's in-series current check, which requires opening the circuit.",
  },
  {
    q: "Can I clamp around more than one wire at once?",
    a: "Not if you want a reading. Clamping around both the hot and neutral of the same circuit together cancels the magnetic fields, since current flows in opposite directions on each, and the meter reads close to zero. Clamp around a single conductor only, unless the meter is specifically designed for a multi-conductor technique.",
  },
  {
    q: "Does jaw size affect accuracy, not just what fits?",
    a: "Yes, a little. A conductor clamped off-center in an oversized jaw can read slightly differently than one centered in a snug jaw, because the magnetic field isn't perfectly uniform across the opening. It's a secondary effect next to choosing the right current range and RMS type, but centering the conductor is good practice on any clamp meter.",
  },
  {
    q: "Is a clamp meter as accurate as a multimeter's in-series current reading?",
    a: "Usually close, but not identical — a direct in-series measurement has fewer variables than a magnetic-field-based reading, which can be affected by conductor position in the jaw and nearby current-carrying wires. For everyday electrical and HVAC work the difference rarely matters; for a precise bench measurement, an in-series multimeter reading is the more exact method.",
  },
];

export default function ClampMeterBuyingGuidePage() {
  return (
    <>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Eyebrow>BUYING GUIDE</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">Clamp Meter Buying Guide</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        A clamp meter measures current without breaking the circuit open — clamp the jaw around a
        conductor and read the amperage directly, no disconnecting wires or inserting leads in
        series. This guide covers what actually differs between clamp meters before you buy one.
      </p>

      <div className="mt-10 grid sm:grid-cols-1 max-w-xs">
        <div className="rounded-lg border border-border bg-surface-raised overflow-hidden">
          <div className="h-1.5 bg-accent" />
          {pick.image ? (
            <div className="relative h-32 bg-surface">
                <Image src={productImageSrc(pick.image, 160)} unoptimized={skipOptimizer(pick.image)} alt={pick.name} fill sizes="160px" loading="eager" className="object-contain p-3" />
            </div>
          ) : (
            <div className="relative h-32">
              <PhotoPlaceholder category="multimeters" size="sm" />
            </div>
          )}
          <div className="p-3">
            <p className="text-xs text-muted uppercase tracking-wide">{pick.badge}</p>
            <p className="font-medium text-sm mt-0.5">{pick.name}</p>
            <Button href={pick.ctaHref} className="mt-2 w-full">
              Check price →
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="text-xl font-semibold mb-3">Why clamp instead of just using a multimeter?</h2>
          <p className="text-muted leading-7">
            Measuring current with a standard multimeter means breaking the circuit and putting
            the meter in series with the load — safe enough on a low-voltage bench, but
            impractical and riskier on live building wiring or a running motor circuit. A clamp
            meter reads the magnetic field generated by current flowing through a conductor,
            so it measures without ever touching a bare conductor or opening the circuit. For
            quick checks on live panels, HVAC circuits, or anything where disconnecting isn&apos;t
            practical, this is the real reason clamp meters exist.
          </p>
          <div className="mt-4 rounded-lg border border-border bg-surface-raised shadow-sm p-4 max-w-sm">
            <svg viewBox="0 0 160 100" className="w-full h-auto text-muted" aria-hidden="true">
              <line x1="10" y1="50" x2="150" y2="50" stroke="currentColor" strokeWidth="2.5" />
              <path d="M60 50 A 20 20 0 1 1 100 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M60 50 A 20 20 0 0 0 100 50" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 3" />
              <text x="80" y="25" textAnchor="middle" fontSize="9" fill="currentColor">clamp jaw</text>
              <text x="80" y="70" textAnchor="middle" fontSize="9" fill="currentColor">conductor (not cut or opened)</text>
            </svg>
            <p className="mt-2 text-xs text-muted leading-5 text-center">
              The jaw opens around the conductor and reads it directly — the circuit never gets
              broken open the way a standard multimeter&apos;s in-series current check requires.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">AC-only vs. AC/DC clamp meters</h2>
          <p className="text-muted leading-7">
            This is the single most important spec to check, and it&apos;s easy to miss. A
            standard clamp meter measures AC current only — it relies on the alternating magnetic
            field that only AC current produces, so it genuinely cannot read DC current no matter
            how it&apos;s clamped. If you need to measure DC current (battery systems, solar
            arrays, automotive circuits), you specifically need a meter rated for AC/DC clamping,
            which uses a different (Hall-effect) sensing method. Don&apos;t assume a clamp meter
            handles both — check the spec sheet explicitly.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Jaw size and what it actually limits</h2>
          <p className="text-muted leading-7">
            Jaw opening size determines the maximum conductor (or bundle of conductors) the meter
            can physically clamp around. A 1-inch jaw comfortably fits most residential and light
            commercial wiring, but can&apos;t open around larger cable bundles or bus bars found in
            heavier industrial settings — check the jaw opening against the actual wire gauges
            and bundle sizes you&apos;ll encounter, not just the meter&apos;s current rating.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">True RMS still matters here</h2>
          <p className="text-muted leading-7">
            Exactly as with a standard multimeter, a True RMS clamp meter reads non-sinusoidal
            current waveforms accurately — relevant for motor drives, dimmers, and most modern
            electronic loads. A non-True-RMS clamp meter is only reliably accurate on clean,
            sinusoidal current, which is an increasingly rare real-world condition.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Does a clamp meter replace a standard multimeter?</h2>
          <p className="text-muted leading-7">
            No — a clamp meter is a complement, not a replacement. Clamp meters are built for
            current measurement. Many add basic resistance and continuity (the Fluke 323 reads
            resistance only up to 4,000 Ω, for example), but they usually skip or limit
            capacitance, diode testing and fine low-voltage resolution, the kind of work a
            standard multimeter handles well. Most working electricians carry both: a
            standard multimeter for general diagnostics, and a clamp meter specifically for fast,
            no-disconnect current checks.
          </p>
          <p className="text-muted leading-7 mt-4">
            Once you own one, our guide on{" "}
            <Link href="/multimeters/how-to-use-a-clamp-meter" className="text-accent hover:underline">
              how to use a clamp meter
            </Link>{" "}
            turns its amp and volt readings into watts and running cost.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Clamp-style tools we cover, side by side</h2>
          <p className="text-muted leading-7 mb-4">
            Three current-clamping tools in our roundup show how far the specs can differ even
            when all three say &quot;AC clamp&quot; on the box. Read across the rows for the
            features covered above: maximum current, DC capability, RMS type and how much
            conductor the jaw accepts.
          </p>
          {/* Fluke 323 max wire diameter 30 mm (600 MCM), resistance 400 / 4,000 Ω, continuity ≤ 70 Ω per https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323 */}
          <DataTable
            head={["Spec", "Milwaukee 2235-20", "Fluke 323", "Fluke T5-600"]}
            rows={[
              ["Max AC current", "400A", "400A", "100A"],
              ["DC current", "No", "No", "No"],
              ["AC response", "True RMS", "True RMS", "Average-responding"],
              ["Jaw / conductor size", "1-inch jaw", "30 mm (600 MCM) max wire", "OpenJaw fork"],
              ["Voltage", "600V AC/DC", "600V AC/DC", "600V AC/DC"],
              ["Resistance", "Yes", "To 4,000 Ω", "To 1,000 Ω"],
              ["Safety rating", "CAT III 600V", "CAT III 600V / CAT IV 300V", "CAT III 600V"],
            ]}
          />
          <p className="mt-4 text-muted leading-7">
            Two things stand out. None of the three reads DC current, so for solar, battery or
            automotive work you need a separate AC/DC (Hall-effect) clamp. And the T5-600 tops out
            at 100A with an averaging response, which makes it a quick check tool for branch
            circuits rather than a meter for service entrances or variable-speed drives. The 323
            adds a CAT IV 300V rating, useful at the origin of a residential installation. To weigh a clamp
            against a standard meter, see{" "}
            <Link href="/multimeters/fluke-117-vs-fluke-323" className="text-accent hover:underline">
              Fluke 117 vs Fluke 323
            </Link>
            , and for the measurement itself,{" "}
            <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className="text-accent hover:underline">
              how to measure AC current with a clamp meter
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Our verified pick</h2>
          <p className="text-muted leading-7">
            {pick.verdict} Worth noting plainly: this is an AC-only clamp meter, not an AC/DC
            model — if you specifically need DC clamping (solar, battery, automotive current), this
            isn&apos;t the right tool, and we haven&apos;t yet verified a dedicated AC/DC clamp
            meter to recommend.
          </p>
        </section>

        <section className="scroll-mt-28" id="faq">
          <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
          <div className="divide-y divide-border rounded-lg border border-border">
            {faqs.map((f) => (
              <div key={f.q} className="p-5">
                <h3 className="font-medium">{f.q}</h3>
                <p className="mt-2 text-muted leading-7">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Where to go next</h2>
          <p className="text-muted leading-7">
            For general multimeter buying considerations beyond clamping, see our{" "}
            <Link href="/multimeters/multimeter-buying-guide" className="text-accent hover:underline">
              Multimeter Buying Guide
            </Link>{" "}
            , or browse the{" "}
            <Link href="/multimeters/best-multimeters" className="text-accent hover:underline">
              full multimeter roundup
            </Link>
            .{" "}
            If you are choosing between a compact 600 V clamp and a 1000 V industrial one, our{" "}
            <Link href="/multimeters/fluke-325-vs-fluke-375-fc" className="text-accent hover:underline">
              Fluke 325 vs Fluke 375 FC
            </Link>{" "}
            comparison shows what inrush, iFlex and CAT IV 600V add.
          </p>
        </section>
      </div>
    </article>
    <ContentLinks category="multimeters" current="/multimeters/clamp-meter-buying-guide" />
    </>
  );
}
