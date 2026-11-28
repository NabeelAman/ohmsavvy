// Specs per Fluke, checked 2026-11-28 (reusing the sourced notes on /multimeters/fluke-177-vs-fluke-117 and
// /multimeters/fluke-175-vs-fluke-177):
// - Fluke 117: product page https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117 and the
//   114/115/116/117 datasheet (2793260b): True RMS; 6,000 counts + bar graph; backlight; DC V ±(0.5% + 2); AC V ±(1.0% + 3),
//   600 V max; AutoVolt LoZ input about 3 kΩ, ±(2.0% + 3); VoltAlert non-contact voltage (Lo/Hi); current 6 A / 10 A AC/DC,
//   1 mA best resolution (no mA/µA jack), 20 A for 30 s; 40 MΩ; 9,999 µF ±(1.9% + 2); 50 kHz; Min/Max/Avg; CAT III 600 V;
//   550 g; 9 V, 400 h typical; 3-year warranty. Hands-on tested by the owner (Pick rating 4.8).
// - Fluke 175: product page https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-175 and the
//   Fluke 170 Series Detailed Specifications (Pub_ID 10824-eng, https://www.farnell.com/datasheets/2631819.pdf): True RMS AC
//   V and A; 6,000 counts + 33-segment bar graph; no backlight (177/179 only); DC V ±(0.15% + 2) to 1000 V; AC V ±(1.0% + 3),
//   1000 V; DC A ±(1.0% + 3), AC A ±(1.5% + 3), 60 mA (0.01 mA) / 400 mA / 6 A / 10 A ranges; 50 MΩ; 1 nF to 10,000 µF
//   ±(1.2% + 2); 100 kHz; Hold, Auto Hold, Min/Max-average; CAT III 1000 V / CAT IV 600 V; 9 V, about 200 h; 43 × 90 × 185 mm;
//   420 g; lifetime warranty. No LoZ or non-contact voltage listed. Amazon B00012Z0UM buyable 2026-11-28.
// The ghost-voltage figures in the diagram and text are illustrative arithmetic (voltage divider), not measurements.
// No prices on the page.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-117-vs-fluke-175";

const all = getAllPicks("multimeters");
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const fluke175 = all.find((p) => p.name === "Fluke 175")!;

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke 175",
  description:
    "Fluke 117 vs Fluke 175: VoltAlert, LoZ and a backlight against 1000 V ranges, CAT IV 600V, mA ranges and a lifetime warranty. Specs and which to buy.",
  image: fluke117.image,
  path: "/multimeters/fluke-117-vs-fluke-175",
});

const link = "text-accent hover:underline";

/**
 * Ghost voltage: a dead conductor running beside a live one picks up voltage through stray capacitance. A 10 MΩ input
 * barely loads that coupling, so the meter shows a large phantom reading; a ~3 kΩ LoZ input drags it near zero.
 * Values are illustrative.
 */
function GhostVoltageDiagram() {
  return (
    <svg
      viewBox="0 0 340 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: a dead wire beside a live 120 V wire couples voltage through stray capacitance; a 10 megohm meter input shows a phantom reading near 90 V, while the Fluke 117's 3 kilohm LoZ input pulls it close to zero"
    >
      <text x="170" y="16" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-foreground">
        Why a dead wire can read volts
      </text>
      <line x1="20" x2="320" y1="40" y2="40" className="stroke-accent" strokeWidth="3" />
      <text x="20" y="33" fontSize="10" className="fill-foreground">Live conductor, 120 V</text>
      <line x1="20" x2="320" y1="82" y2="82" className="stroke-foreground" strokeWidth="3" />
      <text x="20" y="98" fontSize="10" className="fill-foreground">Dead conductor (breaker off)</text>
      {[90, 170, 250].map((x) => (
        <g key={x}>
          <line x1={x} x2={x} y1="43" y2="56" className="stroke-muted" strokeWidth="1.2" />
          <line x1={x - 8} x2={x + 8} y1="56" y2="56" className="stroke-muted" strokeWidth="1.5" />
          <line x1={x - 8} x2={x + 8} y1="62" y2="62" className="stroke-muted" strokeWidth="1.5" />
          <line x1={x} x2={x} y1="62" y2="79" className="stroke-muted" strokeWidth="1.2" />
        </g>
      ))}
      <text x="276" y="64" fontSize="9" className="fill-muted">stray C</text>
      <rect x="20" y="118" width="140" height="78" rx="8" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="90" y="138" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">10 MΩ input</text>
      <text x="90" y="156" fontSize="9.5" textAnchor="middle" className="fill-muted">(standard DMM input)</text>
      <text x="90" y="182" fontSize="16" fontWeight="700" textAnchor="middle" className="fill-accent">≈ 90 V</text>
      <rect x="180" y="118" width="140" height="78" rx="8" className="fill-surface stroke-accent" strokeWidth="1.2" />
      <text x="250" y="138" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">≈ 3 kΩ LoZ input</text>
      <text x="250" y="156" fontSize="9.5" textAnchor="middle" className="fill-muted">(Fluke 117 AutoVolt)</text>
      <text x="250" y="182" fontSize="16" fontWeight="700" textAnchor="middle" className="fill-foreground">≈ 0 V</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 117 vs Fluke 175",
  path,
  published: "2026-11-28",
  intro:
    "The Fluke 117 vs Fluke 175 choice is a choice between an electrician's tester and a general-purpose bench-and-field meter. The 117 adds VoltAlert non-contact detection, an AutoVolt low-impedance input that ignores ghost voltage, and a backlight. The 175 counters with 1000 V ranges, a CAT IV 600V rating, milliamp ranges down to 0.01 mA, tighter DC accuracy and a lifetime warranty. Both are True RMS with 6,000-count displays.",
  a: {
    pick: fluke117,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 True RMS electrician's multimeter with VoltAlert, front view",
    chooseIf: [
      "You troubleshoot building wiring and want VoltAlert to find live conductors before you touch them",
      "Ghost voltage on long cable runs keeps fooling your readings, and you want a LoZ input to settle it",
      "You work in dim panels and crawlspaces where a backlit display helps",
    ],
  },
  b: {
    pick: fluke175,
    imageAlt: "Fluke 175 True RMS digital multimeter with test leads, front view",
    chooseIf: [
      "You measure on 480 V or other circuits above 600 V, or work at the service entrance where CAT IV applies",
      "You need milliamp readings, such as 4–20 mA loops or standby current, down to 0.01 mA",
      "You want the tighter ±(0.15% + 2) DC accuracy and Fluke's lifetime warranty",
    ],
  },
  extraSpecs: [
    { label: "Non-contact voltage", a: "VoltAlert, Lo and Hi sensitivity", b: "Not listed" },
    { label: "LoZ input", a: "AutoVolt, about 3 kΩ, ±(2.0% + 3)", b: "Not listed" },
    { label: "Safety rating", a: "CAT III 600V", b: "CAT III 1000V / CAT IV 600V" },
    { label: "Max volts", a: "600 V AC/DC", b: "1000 V AC/DC" },
    { label: "DC volts accuracy", a: "±(0.5% + 2)", b: "±(0.15% + 2)" },
    { label: "AC volts accuracy", a: "±(1.0% + 3)", b: "±(1.0% + 3)" },
    { label: "Current", a: "6 A / 10 A, 1 mA best resolution", b: "60 mA / 400 mA / 6 A / 10 A, 0.01 mA best resolution" },
    { label: "Capacitance", a: "1 nF to 9,999 µF, ±(1.9% + 2)", b: "1 nF to 10,000 µF, ±(1.2% + 2)" },
    { label: "Resistance / frequency", a: "40 MΩ / 50 kHz", b: "50 MΩ / 100 kHz" },
    { label: "Backlight", a: "Yes", b: "No (177 and 179 only)" },
    { label: "Battery", a: "9 V, 400 h typical", b: "9 V, about 200 h" },
    { label: "Weight", a: "550 g", b: "420 g" },
    { label: "Warranty", a: "3 years", b: "Lifetime" },
  ],
  differences: [
    "Only the 117 has VoltAlert non-contact voltage detection and an AutoVolt low-impedance (about 3 kΩ) input against ghost voltage.",
    "The 175 measures to 1000 V and is rated CAT III 1000V / CAT IV 600V; the 117 stops at 600 V and CAT III 600V.",
    "The 175 has separate 60 mA and 400 mA ranges with 0.01 mA resolution; the 117's best current resolution is 1 mA.",
    "DC volts accuracy is ±(0.15% + 2) on the 175 against ±(0.5% + 2) on the 117.",
    "The 117 has a backlight and roughly twice the rated 9 V battery life (400 h against about 200 h).",
    "Fluke backs the 175 with a lifetime warranty and the 117 with three years.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Key differences: performance in numbers</h2>
        <p className="text-muted leading-7 mb-4">
          On paper these two Flukes share a lot: True RMS AC, 6,000 counts with a bar graph, 10 A current, capacitance
          and frequency, Min/Max recording. The performance gap shows up in three places, and the 175 wins two of
          them. Its DC volts spec is more than three times tighter, its voltage ceiling is 400 V higher, and its
          current ranges reach a hundred times finer resolution.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>DC volts basic accuracy (percent of reading, lower is better).</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 0.5, display: "±0.5%" },
                { label: "Fluke 175", value: 0.15, display: "±0.15%", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Rated 9 V battery life in hours (higher is better).</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 400, display: "400 h", highlight: true },
                { label: "Fluke 175", value: 200, display: "≈200 h" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          What the accuracy figures mean on a real reading: on a 12.00 V battery the 117 allows ±(0.06 V + 2 counts),
          so about ±0.08 V, while the 175 allows ±(0.018 V + 2 counts), about ±0.04 V. For checking whether a
          receptacle is live that difference is irrelevant; for calibrating a sensor supply or judging a battery&apos;s
          state of charge it matters. The current story is similar. A 4–20 mA loop reading of 12.00 mA shows to two
          decimals on the 175&apos;s 60 mA range, while the 117 can resolve only whole milliamps, so 12 mA. And on 480 V three-phase
          equipment the 117 is working within 120 V of its 600 V ceiling, while the 175 has 1000 V ranges and a CAT IV
          600V rating, which is why industrial electricians tend to pick the 1000 V class.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Ease of use: what the 117 makes faster</h2>
        <p className="text-muted leading-7 mb-4">
          The 117&apos;s advantage is speed on routine electrical work. Hold the top of the meter near a cord or a
          conductor and VoltAlert beeps and lights if it senses AC voltage, before you open the box or strip a wire.
          Turn the dial to AutoVolt and the meter picks AC or DC by itself on a low-impedance input, so you don&apos;t
          hunt for the right position. The backlight helps inside dark panels. The 175 has none of these, though it
          does offer Auto Hold, which freezes a stable reading so you can look at the probes, not the display.
        </p>
        <Figure
          caption={
            <>
              Illustrative: a dead conductor coupled to a live one through stray capacitance. The low-impedance input
              loads the coupling so the phantom reading collapses.
            </>
          }
        >
          <GhostVoltageDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Ghost voltage is the reason LoZ exists. A digital meter&apos;s normal 10 MΩ input draws almost no current, so
          even a few picofarads of coupling from a neighboring live wire can show tens of volts on a conductor that is
          switched off. As rough arithmetic, 300 pF of coupling at 60 Hz is a reactance of about 8.8 MΩ, comparable to
          the meter&apos;s 10 MΩ, so in this example the meter would show about 90 V of a 120 V feed. Drop the input to about 3 kΩ and
          the same coupling leaves well under a tenth of a volt. Real coupling varies with cable length and spacing,
          but the principle holds: on the 117 a real feed stays at line voltage, while a phantom collapses.
        </p>
        <div className="mt-4">
          <KeyIdea title="LoZ is a diagnostic, not a safety check">
            A low reading on LoZ tells you the voltage is phantom, not that the circuit is safe to touch. Always prove
            the meter on a known live source, test, and prove it again. Fluke also notes that a low-impedance test
            between phase and earth can trip a GFCI, so expect that on protected circuits. Our{" "}
            <Link href="/multimeters/do-i-need-true-rms-multimeter" className={link}>
              True RMS explainer
            </Link>{" "}
            covers the other reading both meters get right on distorted loads.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Price and long-term value</h2>
        <p className="text-muted leading-7 mb-4">
          Both meters sit in the same general price class on Amazon and the gap moves with promotions, so check the
          live listings rather than trusting any figure printed here. Value comes down to what you would otherwise
          have to buy. An electrician who picks the 175 will usually want a separate non-contact tester in the pouch;
          one who picks the 117 for industrial work may need a second meter for 1000 V circuits or milliamp loops. The
          warranty tips long-term value toward the 175: a lifetime warranty against three years is a real difference
          for a meter you expect to carry for a decade.
        </p>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Residential service and remodel wiring", "Fluke 117", "VoltAlert, AutoVolt LoZ and a backlight"],
            ["Tracing which cable in a bundle is live", "Fluke 117", "Non-contact detection, Lo and Hi sensitivity"],
            ["480 V motor circuits and commercial panels", "Fluke 175", "1000 V range, CAT III 1000V / CAT IV 600V"],
            ["4–20 mA loops and standby current", "Fluke 175", "60 mA range with 0.01 mA resolution"],
            ["Electronics repair and sensor supplies", "Fluke 175", "±(0.15% + 2) DC volts, 100 kHz frequency"],
            ["Long days on one battery", "Fluke 117", "About 400 h rated against about 200 h"],
            ["A meter you plan to keep for decades", "Fluke 175", "Lifetime warranty"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117: key features, pros and cons</h2>
        <p className="text-muted leading-7 mb-4">
          The 117 is the one meter in this pair that the owner has bought and tested, and it is built for people who
          spend their day on 120/240 V building circuits. Its strengths are the ones you notice on every call:
          VoltAlert, AutoVolt, a backlit 6,000-count display and a 400-hour battery rating. The trade-offs are the
          600 V ceiling, the CAT III-only rating and current ranges that bottom out at 1 mA resolution, so it is the
          wrong tool for control loops or anything above 600 V. Read the full{" "}
          <Link href="/multimeters/fluke-117-review" className={link}>
            Fluke 117 review
          </Link>{" "}
          for the details.
        </p>
        <h2 className="text-2xl font-semibold mb-4 mt-8">Fluke 175: key features, pros and cons</h2>
        <p className="text-muted leading-7">
          The 175 is the entry model of Fluke&apos;s 170 series, and it reads like a general-purpose meter rather than an
          electrician&apos;s tester. It covers 1000 V, CAT IV 600V, four current ranges from 60 mA to 10 A, capacitance
          to 10,000 µF and frequency to 100 kHz, with a lifetime warranty. What it gives up is convenience: no
          backlight, no non-contact detection, no LoZ, and about half the rated battery life. If you want the 170
          series with a backlight, the{" "}
          <Link href="/multimeters/fluke-175-vs-fluke-177" className={link}>
            Fluke 175 vs Fluke 177
          </Link>{" "}
          comparison shows what the step up adds, and{" "}
          <Link href="/multimeters/fluke-177-vs-fluke-117" className={link}>
            Fluke 177 vs Fluke 117
          </Link>{" "}
          covers the backlit alternative.
        </p>
        <div className="mt-6">
          <Callout title="Match the meter to the circuit">
            CAT III 600V covers branch circuits, receptacles and distribution panels in a building. The meter base,
            service drop and outdoor feeders fall under CAT IV, where only the 175 is rated in this pair. Never
            measure above a meter&apos;s rated voltage, inspect leads before each job, and call a licensed electrician
            for work at the service entrance.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Fluke 117 if most of your work is building wiring: VoltAlert, AutoVolt LoZ and a backlight make routine checks faster and safer. Buy the Fluke 175 if you need 1000 V and CAT IV 600V, milliamp resolution, tighter DC accuracy or a lifetime warranty, and you can live without a backlight.",
  faqs: [
    {
      question: "What is the Fluke 117 used for?",
      answer:
        "It's designed for electricians working on commercial and residential building wiring. VoltAlert finds live conductors without contact, AutoVolt with a low-impedance input sorts ghost voltage from real voltage, and True RMS reads correctly on electronic loads. It measures up to 600 V and 10 A and is rated CAT III 600V.",
    },
    {
      question: "What does True RMS mean on a multimeter?",
      answer:
        "A True RMS meter calculates the heating value of an AC waveform whatever its shape, while an average-responding meter assumes a pure sine and scales its reading by 1.11. On drives, LED drivers and switch-mode supplies the waveform isn't a sine, so only a True RMS meter reads it correctly. Both the 117 and 175 are True RMS.",
    },
    {
      question: "Why are Fluke meters so expensive?",
      answer:
        "Part of the cost is safety design: Fluke rates these meters to IEC 61010 categories, with fused current inputs and input protection built for transients on real electrical systems. Part is warranty and support, such as the 175's lifetime warranty. Cheaper meters can measure well on a bench but often carry lower CAT ratings or shorter warranties.",
    },
    {
      question: "Does the Fluke 175 have non-contact voltage detection?",
      answer:
        "No. Fluke doesn't list non-contact voltage or a LoZ input for the 175. If you want those features in the 170 series' class, the Fluke 117 has both, or you can pair the 175 with a separate pen-style non-contact tester for quick live-wire checks before you start measuring.",
    },
    {
      question: "Which is better for HVAC, the Fluke 117 or the 175?",
      answer:
        "Neither is ideal for flame sensors, because the 117 has no microamp range and the 175's finest current resolution is 0.01 mA. The 175's milliamp ranges and capacitance accuracy help with controls and capacitors, while the 117's LoZ helps with control-wiring ghost voltage. For flame rods, look at the Fluke 116 or an HVAC clamp.",
    },
    {
      question: "Is the Fluke 175 or 117 lighter?",
      answer:
        "The 175, at 420 g against the 117's 550 g, per Fluke's specifications. The 175 measures 43 × 90 × 185 mm. The 117 is heavier but rated for about 400 hours on its 9 V battery, roughly double the 175's 200 hours, so you change batteries less often.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 175 vs Fluke 177", href: "/multimeters/fluke-175-vs-fluke-177" },
    { label: "Fluke 177 vs Fluke 117", href: "/multimeters/fluke-177-vs-fluke-117" },
    { label: "Fluke 175 vs Fluke 115", href: "/multimeters/fluke-175-vs-fluke-115" },
    { label: "Fluke 117 vs Fluke 179", href: "/multimeters/fluke-117-vs-fluke-179" },
    { label: "CAT III vs CAT IV multimeters", href: "/multimeters/cat-iii-vs-cat-iv-multimeter" },
  ],
};

export default function Fluke117VsFluke175Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
