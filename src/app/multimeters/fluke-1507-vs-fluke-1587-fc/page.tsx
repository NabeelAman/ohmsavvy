// Specs per Fluke, checked 2026-11-28:
// - Fluke 1507: product page and spec table, https://www.fluke.com/en-us/product/electrical-testing/insulation-testers/fluke-1507
//   (as recorded on the Pick in src/lib/multimeter-catalog.ts): insulation test 50/100/250/500/1000 V (+20% / -0%);
//   0.01 MΩ to 10 GΩ; accuracy ±(3% + 5) at 50/100 V, ±(1.5% + 5) at 250/500 V and at 1000 V to 2000 MΩ, ±(10% + 3)
//   above 2000 MΩ; 1 mA nominal test current; max capacitive load 1 µF; auto discharge <0.5 s for 1 µF or less; test
//   inhibited above 30 V; automatic PI and DAR; Compare (pass/fail); earth bond 20.00 Ω / 200.0 Ω / 2000 Ω / 20.00 kΩ,
//   ±(1.5% + 3), >200 mA short-circuit current, 4-8 V open circuit; AC/DC V 600.0 V range ±(2% + 3) at 50-400 Hz, 3 MΩ
//   input; remote probe, TL224 leads, TP74 probes, clips, holster; CAT IV 600V; IP40; 4 × AA, at least 1000 insulation
//   tests and 2500 earth-bond measurements; 5.0 × 10.0 × 20.3 cm; 550 g; one-year warranty. Amazon B000X4O9WI buyable
//   2026-11-28.
// - Fluke 1587 FC: Pick and the 1587 FC/1577 technical data sheet (6005917) as cited on /multimeters/fluke-1587-fc-review:
//   50/100/250/500/1000 V; 0.01 MΩ to 2 GΩ (0.6-2.0 GΩ only at 1000 V); ±(3% + 5) at 50/100 V, ±(1.5% + 5) at 250-1000 V,
//   ±(10% + 3) for 0.6-2.0 GΩ; 1 mA nominal; inhibit above 30 V; auto discharge <0.5 s; PI/DAR; Fluke Connect TrendIt and
//   temperature compensation; remote probe; 6000-count True RMS DMM; DC V ±(0.09% + 2); AC V ±(1% + 3) 50-60 Hz; low-pass
//   filter; 60 mA / 400 mA only; resistance 0.1 Ω to 50 MΩ; capacitance to 9999 µF; frequency to 99.99 kHz; temperature
//   -40 to 537 °C with K-type probe; CAT IV 600V / CAT III 1000V; IP40; 4 × AA, 1000 h and at least 1000 tests; 5.0 ×
//   10.0 × 20.3 cm; 550 g (Amazon item weight says 1645 g); three-year warranty. Amazon B017OVC2UI buyable 2026-11-28.
// - Neither data sheet lists an earth-bond (200 mA) function for the 1587 FC; its resistance function is a normal
//   multimeter ohms range. The leakage-current arithmetic in the diagram is Ohm's law on illustrative values.
// No prices on the page. Neither product is hands-on tested by OhmSavvy.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-1507-vs-fluke-1587-fc";

const all = getAllPicks("multimeters");
const fluke1507 = all.find((p) => p.name === "Fluke 1507")!;
const fluke1587 = all.find((p) => p.name === "Fluke 1587 FC")!;

export const metadata = buildMetadata({
  title: "Fluke 1507 vs Fluke 1587 FC",
  description:
    "Fluke 1507 vs Fluke 1587 FC: a dedicated megohmmeter to 10 GΩ with earth-bond testing, or an insulation multimeter with app logging. Specs and verdict.",
  image: fluke1507.image,
  path: "/multimeters/fluke-1507-vs-fluke-1587-fc",
});

const link = "text-accent hover:underline";

/** How an insulation tester works: a DC test voltage pushes a tiny leakage current through insulation; R = V / I. */
function InsulationTestDiagram() {
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: an insulation tester applies 500 V DC between a motor winding and its grounded frame; a leakage current of 2.5 microamps through the insulation means 200 megohms, worked out as voltage divided by current"
    >
      <text x="170" y="16" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-foreground">
        Insulation test: R = V ÷ I
      </text>
      <rect x="16" y="40" width="96" height="86" rx="8" className="fill-surface stroke-accent" strokeWidth="1.4" />
      <text x="64" y="62" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">Tester</text>
      <text x="64" y="80" fontSize="9.5" textAnchor="middle" className="fill-muted">applies</text>
      <text x="64" y="98" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-accent">500 V DC</text>
      <text x="64" y="116" fontSize="9" textAnchor="middle" className="fill-muted">measures µA</text>
      <rect x="216" y="40" width="108" height="86" rx="8" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="270" y="62" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">Motor</text>
      <circle cx="270" cy="92" r="20" fill="none" className="stroke-foreground" strokeWidth="2" />
      <text x="270" y="96" fontSize="9" textAnchor="middle" className="fill-foreground">winding</text>
      <line x1="112" x2="250" y1="58" y2="58" className="stroke-accent" strokeWidth="2" />
      <text x="160" y="52" fontSize="9" className="fill-foreground">to winding</text>
      <line x1="112" x2="216" y1="112" y2="112" className="stroke-foreground" strokeWidth="2" />
      <text x="132" y="128" fontSize="9" className="fill-foreground">to frame (earth)</text>
      <line x1="300" x2="300" y1="126" y2="146" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="288" x2="312" y1="146" y2="146" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="292" x2="308" y1="151" y2="151" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="296" x2="304" y1="156" y2="156" className="stroke-foreground" strokeWidth="1.5" />
      <rect x="16" y="166" width="308" height="44" rx="8" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="170" y="184" fontSize="10" textAnchor="middle" className="fill-foreground">
        Illustrative: 2.5 µA leaks through the insulation
      </text>
      <text x="170" y="201" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-accent">
        500 V ÷ 0.0000025 A = 200 MΩ
      </text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 1507 vs Fluke 1587 FC",
  path,
  published: "2026-11-28",
  intro:
    "The Fluke 1507 vs Fluke 1587 FC decision is about whether you want an insulation tester or an insulation tester that is also your multimeter. Both test at 50, 100, 250, 500 and 1000 V with 1 mA nominal test current, PI/DAR and a remote probe, in the same 550 g body size. The 1507 reads to 10 GΩ and adds a 200 mA earth-bond resistance test and pass/fail Compare. The 1587 FC stops at 2 GΩ but adds a True RMS multimeter, Fluke Connect logging and a three-year warranty.",
  a: {
    pick: fluke1507,
    imageAlt: "Fluke 1507 insulation resistance tester with rotary dial and TEST button",
    chooseIf: [
      "You already carry a good multimeter and want a dedicated megger that reads to 10 GΩ",
      "You run repetitive tests on panels or cable runs and want pass/fail Compare against a limit",
      "You verify bonding and protective conductors, which needs the 1507's 200 mA earth-bond range",
    ],
  },
  b: {
    pick: fluke1587,
    reviewHref: "/multimeters/fluke-1587-fc-review",
    imageAlt: "Fluke 1587 FC insulation multimeter with insulation test button and rotary dial",
    chooseIf: [
      "You want one instrument for insulation tests and everyday volts, ohms, capacitance and temperature",
      "You trend motor insulation over time and want PI/DAR results stored in the Fluke Connect app",
      "You check drive outputs and want a low-pass filter and True RMS AC on the same tool",
    ],
  },
  extraSpecs: [
    { label: "Test voltages", a: "50, 100, 250, 500, 1000 V", b: "50, 100, 250, 500, 1000 V" },
    { label: "Insulation range", a: "0.01 MΩ to 10 GΩ", b: "0.01 MΩ to 2 GΩ (above 600 MΩ at 1000 V only)" },
    { label: "Accuracy, 250–1000 V", a: "±(1.5% + 5) to 2000 MΩ; ±(10% + 3) above", b: "±(1.5% + 5) to 600 MΩ; ±(10% + 3) to 2 GΩ" },
    { label: "PI / DAR", a: "Automatic", b: "Timed tests, plus app TrendIt graphs" },
    { label: "Pass/fail Compare", a: "Yes", b: "Not listed" },
    { label: "Earth bond / low ohms", a: "20.00 Ω to 20.00 kΩ, >200 mA", b: "Not listed (DMM ohms 0.1 Ω to 50 MΩ)" },
    { label: "Voltage", a: "600 V AC/DC, ±(2% + 3)", b: "1000 V, DC ±(0.09% + 2), True RMS AC" },
    { label: "Current / capacitance / temp", a: "None", b: "60 mA and 400 mA / 9999 µF / -40 to 537 °C" },
    { label: "Wireless", a: "No", b: "Fluke Connect" },
    { label: "Safety rating", a: "CAT IV 600V", b: "CAT IV 600V / CAT III 1000V" },
    { label: "Battery", a: "4 × AA, ≥1000 insulation tests", b: "4 × AA, ≥1000 tests, 1000 h meter use" },
    { label: "Warranty", a: "1 year", b: "3 years" },
  ],
  differences: [
    "The 1507 reads insulation resistance to 10 GΩ; the 1587 FC tops out at 2 GΩ, and above 600 MΩ only at 1000 V.",
    "Only the 1507 has an earth-bond range (20.00 Ω to 20.00 kΩ) driven by more than 200 mA of test current.",
    "Only the 1507 lists a pass/fail Compare function for repetitive tests.",
    "Only the 1587 FC is a multimeter: True RMS volts to 1000 V, mA, capacitance, frequency and temperature.",
    "The 1587 FC logs PI/DAR results over Fluke Connect with temperature compensation; the 1507 has no wireless link.",
    "Fluke's warranty is one year on the 1507 and three years on the 1587 FC.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What each instrument is</h2>
        <p className="text-muted leading-7 mb-4">
          The Fluke 1507 is a handheld insulation resistance tester, often called a megger or megohmmeter. Its dial
          has five test-voltage positions, a low-ohms position and a voltage position, and that&apos;s all; it
          exists to prove that insulation on motors, cables and switchgear still holds back high voltage. The Fluke
          1587 FC is an insulation multimeter: the same five test voltages built into a 6,000-count True RMS
          multimeter, with Fluke&apos;s wireless app on top. One is a specialist; the other replaces two tools.
        </p>
        <Figure
          caption={
            <>
              Both testers work the same way: a regulated DC voltage across the insulation, a measured leakage current,
              and Ohm&apos;s law. Values are illustrative.
            </>
          }
        >
          <InsulationTestDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The arithmetic explains why test ranges matter. Push 500 V across insulation and measure 2.5 µA of
          leakage: 500 ÷ 0.0000025 is 200 MΩ. At 10 GΩ the same 500 V drives only 0.05 µA, which is why reading
          very high values takes a tester designed for it. New, dry insulation often measures in the gigohms, so a
          2 GΩ ceiling simply shows an over-range result, while the 1507 can still put a number on it. For pass/fail
          work that rarely matters; for tracking slow deterioration on equipment that starts in the gigohm range, a
          number beats an over-range symbol.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Key features compared</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Maximum insulation reading, log scale: 10 GΩ against 2 GΩ.</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 1507", value: 10000, display: "10 GΩ", highlight: true },
                { label: "Fluke 1587 FC", value: 2000, display: "2 GΩ" },
              ]}
            />
          </Figure>
          <Figure caption={<>Fluke warranty in years.</>}>
            <BarChart
              items={[
                { label: "Fluke 1507", value: 1, display: "1 year" },
                { label: "Fluke 1587 FC", value: 3, display: "3 years", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Accuracy is identical where the ranges overlap at low voltage: ±(3% + 5) at 50 and 100 V and ±(1.5% + 5)
          at 250 and 500 V. The split comes higher up. The 1507 holds ±(1.5% + 5) at 1000 V up to 2000 MΩ before
          widening to ±(10% + 3); the 1587 FC widens to ±(10% + 3) above 600 MΩ. So a 1.2 GΩ reading is good to
          about ±18 MΩ plus five counts on the 1507, but ±120 MΩ plus three counts on the 1587 FC. Both inhibit a
          test if more than 30 V is present on the terminals, discharge a 1 µF load in under half a second, and
          deliver at least 1,000 insulation tests from four AA cells under Fluke&apos;s 1000 V into 1 MΩ duty cycle.
        </p>
        <p className="text-muted leading-7 mt-4">
          The 1507&apos;s earth-bond range is the feature people overlook. It measures low resistance from 20.00 Ω
          (0.01 Ω resolution) to 20.00 kΩ with more than 200 mA of test current, the kind of test used to check
          that a protective conductor or bonding jumper is solidly connected. A multimeter&apos;s ohms range, like
          the 1587 FC&apos;s, uses a tiny current that can read a corroded joint as fine. The 1507 also has a Compare
          function that flags pass or fail against a limit, so a crew testing dozens of circuits sees a clear result
          instead of interpreting each number.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The multimeter side, and who needs it</h2>
        <p className="text-muted leading-7 mb-4">
          Everything the 1507 lacks as a meter, the 1587 FC brings: True RMS AC volts to 1000 V with a low-pass
          filter, ±(0.09% + 2) DC volts, resistance to 50 MΩ, capacitance to 9999 µF, frequency to 99.99 kHz and a
          K-type thermocouple input. Its weak spot is current, with only 60 mA and 400 mA ranges and no 10 A jack.
          The 1507 reads voltage only to confirm a circuit is dead, at ±(2% + 3) on a 3 MΩ input, which is enough for
          that job and nothing more. If your pouch already holds a Fluke 87V or 117, the 1587 FC&apos;s meter is
          duplication; if you want to carry one tool to a motor job, it&apos;s the point.
        </p>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Acceptance tests on new cable runs", "Fluke 1507", "Reads to 10 GΩ, pass/fail Compare"],
            ["Bonding and protective-conductor checks", "Fluke 1507", "Earth-bond range with >200 mA test current"],
            ["Motor PM with insulation trending", "Fluke 1587 FC", "PI/DAR saved to Fluke Connect with temperature compensation"],
            ["One tool for motor troubleshooting", "Fluke 1587 FC", "Megger plus volts, capacitance, temperature"],
            ["Drive outputs and control circuits", "Fluke 1587 FC", "Low-pass filter, True RMS, mA ranges"],
            ["Tight warranty budget", "Fluke 1587 FC", "Three years against one"],
          ]}
        />
        <div className="mt-4">
          <KeyIdea title="Same test voltage choice on both">
            Because both offer 50 to 1000 V, the voltage you pick depends on the equipment, not the tester. Low test
            voltages protect control wiring and electronics; 500 V and 1000 V suit motors and cables rated for them.
            Follow the equipment maker&apos;s instructions first. Our{" "}
            <Link href="/multimeters/how-to-check-a-motor-winding-for-a-short-with-a-multimeter" className={link}>
              motor winding guide
            </Link>{" "}
            shows what a multimeter can and can&apos;t find before you reach for either.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Pros and cons in brief</h2>
        <p className="text-muted leading-7 mb-4">
          Fluke 1507 pros: the higher 10 GΩ ceiling with tighter accuracy up to 2000 MΩ, the earth-bond test, pass/fail
          Compare and a narrower, simpler dial. Cons: it isn&apos;t a multimeter, its voltage reading is coarse, it has no
          wireless logging, and the warranty is only one year. Fluke 1587 FC pros: a full True RMS meter, app-based
          PI/DAR records and the three-year warranty. Cons: the 2 GΩ ceiling, no earth-bond range, a 400 mA current
          limit and conflicting weight figures between Fluke (550 g) and Amazon (1645 g). For the 1587 FC against its
          simpler sibling, see{" "}
          <Link href="/multimeters/fluke-1577-vs-fluke-1587-fc" className={link}>
            Fluke 1577 vs Fluke 1587 FC
          </Link>
          .
        </p>
        <Callout title="Insulation testing is high-voltage work">
          Both instruments put up to 1000 V DC, plus a 20% tolerance, on the conductor under test. Test only equipment
          that is de-energized, locked out and tagged out, and only if you are a qualified person trained for the task.
          Prove absence of voltage with a rated meter first, disconnect drives, surge protectors and electronics, keep
          clear of the circuit during the test and confirm it has discharged before touching it. The 30 V inhibit is a
          backstop, not a substitute for lockout/tagout. If you aren&apos;t trained for this, hire a licensed
          electrician.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Fluke 1507 if you already own a good multimeter and want the best dedicated insulation tester of the two: 10 GΩ range, earth-bond testing and pass/fail Compare. Choose the Fluke 1587 FC if you want one tool for insulation and everyday measurement, with app logging and a three-year warranty, and can accept a 2 GΩ ceiling.",
  faqs: [
    {
      question: "What is the Fluke 1507 used for?",
      answer:
        "It tests insulation resistance on de-energized motors, cables, switchgear and wiring at 50, 100, 250, 500 or 1000 V, reading up to 10 GΩ. It also calculates PI and DAR, checks bonding with a 200 mA earth-bond range, and flags pass or fail against a limit. It reads voltage only to confirm a circuit is dead.",
    },
    {
      question: "Is the Fluke 1587 FC True RMS?",
      answer:
        "Yes. Fluke's data sheet lists True RMS AC measurement on its 6,000-count multimeter side, with AC volts at ±(1% + 3) at 50 to 60 Hz and a low-pass filter for drive outputs. True RMS applies to the meter functions; the insulation test itself is a DC measurement.",
    },
    {
      question: "Can the Fluke 1507 replace a multimeter?",
      answer:
        "No. It measures insulation resistance, low resistance on its earth-bond range and AC/DC voltage up to 600 V, but no current, capacitance, frequency or temperature. Its ±(2% + 3) voltage accuracy is intended to confirm a circuit is dead, not for diagnostic work. Pair it with a regular multimeter, or choose the 1587 FC.",
    },
    {
      question: "Why does the 1507 read higher resistance than the 1587 FC?",
      answer:
        "Fluke specifies the 1507 to 10 GΩ and the 1587 FC to 2 GΩ. Both supply 1 mA nominal test current; the difference is how small a leakage current each is built to resolve, and at 10 GΩ and 500 V that is only 0.05 µA. Above 2 GΩ the 1587 FC shows over-range, which is still a pass for most work.",
    },
    {
      question: "Do both testers calculate PI and DAR?",
      answer:
        "Yes. Both list polarization index and dielectric absorption ratio. The 1507 calculates them on the instrument; the 1587 FC runs the timed tests and can store and graph them in the Fluke Connect app with temperature compensation, which helps when you compare a motor's readings from year to year.",
    },
    {
      question: "Which has the longer warranty?",
      answer:
        "The 1587 FC. Fluke lists a three-year warranty for it, which its data sheet says can be extended to five years with registration within 45 days while that offer lasts. The 1507 carries a one-year warranty per Fluke's product page.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 1587 FC review", href: "/multimeters/fluke-1587-fc-review" },
    { label: "Fluke 1577 vs Fluke 1587 FC", href: "/multimeters/fluke-1577-vs-fluke-1587-fc" },
    { label: "Fluke 1587 FC vs Fluke 87V", href: "/multimeters/fluke-1587-fc-vs-fluke-87v" },
    { label: "How to check a motor winding for a short", href: "/multimeters/how-to-check-a-motor-winding-for-a-short-with-a-multimeter" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
  ],
};

export default function Fluke1507VsFluke1587FcPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
