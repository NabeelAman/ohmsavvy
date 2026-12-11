// Fluke 117 per Fluke's 114/115/116/117 datasheet (2793260b, 08/2020,
// https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf) and the 117 product page
// (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117), as used on fluke-115-vs-fluke-117:
// True RMS; CAT III 600V; 6,000 counts + 33-segment bar graph; DC V +/-(0.5%+2); AC V 45-500 Hz +/-(1.0%+3); input >10 Mohm DC,
// >5 Mohm AC; AutoVolt LoZ about 3 kohm; VoltAlert NCV; 6.000 A and 10.00 A AC/DC (20 A for 30 s), 1 mA best resolution,
// no mA/uA range; resistance 600.0 ohm to 40.00 Mohm +/-(0.9%+1); capacitance 1 nF to 9,999 uF +/-(1.9%+2); frequency to
// 50 kHz; Min/Max/Avg; 167 x 84 x 46 mm; 550 g; one 9 V, 400 h typical; 3-year warranty.
// Fluke 15B+ per https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-15b-plus (checked 2026-10-26):
// DC V 4/40/400/1000 V +/-(0.5%+3); AC V 40-500 Hz +/-(1.0%+3); current 400.0 uA (0.1 uA) to 10.00 A, +/-(1.5%+3);
// resistance 400.0 ohm to 40.00 Mohm, +/-(0.5%+2) on the middle ranges; capacitance 40 nF to 1000 uF, +/-(2%+5) to
// +/-(5%+5); input >10 Mohm; 4000 counts; backlight; 2 x AA, at least 500 h; fuses 440 mA and 11 A; 183 x 91 x 49.5 mm;
// 455 g; IP40; True RMS not claimed. CAT II 1000V and Data Hold only per the Pick.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, FlowDiagram, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-117-vs-fluke-15b-plus";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke 15B+",
  description:
    "Fluke 117 vs Fluke 15B+: an electrician's True RMS meter with NCV and LoZ against Fluke's plainest volts-amps-ohms meter. Specs, charts and verdict.",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-fluke-15b-plus",
});

const link = "text-accent hover:underline";

/** Current each meter can resolve, on a log axis from 0.1 µA to 10 A, with example loads marked (approximate values). */
function CurrentSpanDiagram() {
  const x0 = 20;
  const x1 = 320;
  // log10 from -7 (0.1 µA) to 1 (10 A)
  const X = (amps: number) => x0 + ((Math.log10(amps) + 7) / 8) * (x1 - x0);
  const ticks: [number, string][] = [
    [1e-7, "0.1 µA"],
    [1e-5, "10 µA"],
    [1e-3, "1 mA"],
    [1e-1, "100 mA"],
    [10, "10 A"],
  ];
  const loads: [number, string][] = [
    [2e-6, "Flame sensor, a few µA"],
    [0.02, "4–20 mA loop"],
    [0.83, "100 W lamp, 120 V"],
  ];
  return (
    <svg
      viewBox="0 0 340 190"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram on a logarithmic current axis: the Fluke 15B+ resolves current from 0.1 microamps up to 10 amps, while the Fluke 117 starts at 1 milliamp resolution and also reaches 10 amps, so only the 15B+ can read a flame-sensor current of a few microamps"
    >
      <line x1={x0} x2={x1} y1="120" y2="120" className="stroke-foreground" strokeWidth="1.2" />
      {ticks.map(([a, l]) => (
        <g key={l}>
          <line x1={X(a)} x2={X(a)} y1="116" y2="124" className="stroke-foreground" strokeWidth="1" />
          <text x={X(a)} y="137" fontSize="9" textAnchor="middle" className="fill-muted">
            {l}
          </text>
        </g>
      ))}
      <rect x={X(1e-7)} y="30" width={X(10) - X(1e-7)} height="16" rx="4" className="fill-accent/70" />
      <text x={X(1e-7) + 4} y="42" fontSize="9.5" fontWeight="600" className="fill-foreground">
        Fluke 15B+: 0.1 µA steps up to 10 A
      </text>
      <rect x={X(1e-3)} y="56" width={X(10) - X(1e-3)} height="16" rx="4" className="fill-muted" />
      <text x={X(1e-3) - 4} y="68" fontSize="9.5" fontWeight="600" textAnchor="end" className="fill-foreground">
        Fluke 117: 1 mA steps
      </text>
      {loads.map(([a, l], i) => (
        <g key={l}>
          <line x1={X(a)} x2={X(a)} y1="80" y2="120" className="stroke-accent" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={X(a)} cy="120" r="3.5" className="fill-accent" />
          <text x={X(a)} y={154 + (i % 2) * 14} fontSize="9" textAnchor="middle" className="fill-foreground">
            {l}
          </text>
        </g>
      ))}
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 117 vs Fluke 15B+",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "The Fluke 117 is the meter for building wiring; the Fluke 15B+ is the better Fluke for small currents. Their current ranges run in opposite directions: the 15B+ resolves 0.1 µA on a dedicated mA/µA jack, while the 117's smallest step is 1 mA. Pick the 117 for live-wiring safety features and True RMS, the 15B+ for sensor loops, flame sensors and electronics.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 True RMS multimeter for electricians, front view",
    chooseIf: [
      "You test live building wiring and want VoltAlert, AutoVolt and a LoZ input",
      "You read current on drives, dimmers or LED drivers, where True RMS matters",
      "You check generator or drive output frequency (up to 50 kHz)",
      "You want Min/Max/Average to catch a voltage sag while you wait",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 15B+")!,
    imageAlt: "Fluke 15B+ basic digital multimeter, front view",
    chooseIf: [
      "You read 4–20 mA loops and need steps finer than the 117's 1 mA",
      "You check furnace flame-sensor current on the 400.0 µA range",
      "You measure appliance or equipment circuits between 600 V and 1000 V (CAT II)",
      "You want a plain HOLD-and-RANGE meter with a 500-hour minimum on two AA cells",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "6,000 counts + 33-segment bar graph", b: "4,000 counts, backlit" },
    { label: "Max voltage", a: "600V AC/DC", b: "1000V AC/DC" },
    { label: "Safety rating detail", a: "CAT III 600V", b: "CAT III 600V and CAT II 1000V" },
    { label: "Current ranges", a: "6A and 10A AC/DC", b: "µA, mA and 10A AC/DC" },
    { label: "Capacitance", a: "Up to 9,999 µF", b: "Up to 1,000 µF" },
    { label: "Frequency", a: "Up to 50 kHz", b: "No" },
    { label: "Min/Max recording", a: "Min/Max/Average", b: "No (Data Hold only)" },
    { label: "NCV / AutoVolt / LoZ", a: "Yes / Yes / Yes", b: "None listed" },
    { label: "Weight", a: "550 g", b: "455 g" },
    { label: "Battery", a: "One 9V, about 400 hours", b: "2 × AA, 500 hours minimum" },
    { label: "Warranty", a: "3 years", b: "1 year (users manual)" },
  ],
  differences: [
    "Smallest current step: 0.1 µA on the 15B+'s 400.0 µA range against 1 mA on the 117's 6.000 A range, a 10,000-fold gap. Both top out at 10 A.",
    "Top voltage: 1000 V on the 15B+ (CAT II 1000V) against 600 V on the 117; both are CAT III 600V on building wiring.",
    "AC response: True RMS on the 117; Fluke makes no True RMS claim for the 15B+.",
    "Live-wiring features: VoltAlert NCV, AutoVolt and a roughly 3 kΩ LoZ input on the 117; none on the 15B+.",
    "Signal tools: frequency to 50 kHz and Min/Max/Average on the 117; Data Hold only on the 15B+.",
    "Display: 6,000 counts plus a 33-segment bar graph on the 117 against 4,000 counts on the 15B+. DC volts accuracy is nearly identical, ±(0.5% + 2) vs ±(0.5% + 3).",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs 15B+ spec by spec</h2>
        <p className="text-muted leading-7 mb-4">
          Put the two accuracy tables side by side and the basic measuring quality is close: both quote ±0.5% on
          DC volts and ±1.0% on AC volts, and the 15B+ is actually tighter on paper for mid-range resistance. What
          separates them is how each meter handles real-world signals and which ranges exist at all.
        </p>
        <DataTable
          head={["Spec", "Fluke 117", "Fluke 15B+"]}
          rows={[
            ["AC response", "True RMS", "Not stated as True RMS"],
            ["DC volts accuracy", "±(0.5% + 2)", "±(0.5% + 3)"],
            ["AC volts accuracy", "±(1.0% + 3), 45 to 500 Hz", "±(1.0% + 3), 40 to 500 Hz"],
            ["Volts input", ">10 MΩ DC, >5 MΩ AC; about 3 kΩ on AutoVolt", ">10 MΩ"],
            ["Lowest current range", "6.000 A (1 mA steps)", "400.0 µA (0.1 µA steps)"],
            ["Highest current", "10 A; 20 A for 30 s", "10.00 A"],
            ["Resistance", "To 40.00 MΩ; ±(0.9% + 1)", "To 40.00 MΩ; ±(0.5% + 2) on its middle ranges"],
            ["Capacitance accuracy", "±(1.9% + 2)", "±(2% + 5) to ±(5% + 5)"],
            ["Frequency", "To 50 kHz", "No"],
            ["Size", "167 × 84 × 46 mm", "183 × 91 × 49.5 mm"],
          ]}
        />
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Display counts per range: 6,000 against 4,000.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 6000, display: "6,000 counts", highlight: true },
                { label: "Fluke 15B+", value: 4000, display: "4,000 counts" },
              ]}
            />
          </Figure>
          <Figure caption={<>Highest voltage each can read: the 15B+ goes to 1000 V, but only CAT II at that level.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 600, display: "600 V" },
                { label: "Fluke 15B+", value: 1000, display: "1000 V", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Finest current step, in microamps, on a log scale (lower is finer): 10,000 times finer on the 15B+.</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 117", value: 1000, display: "1 mA" },
                { label: "Fluke 15B+", value: 0.1, display: "0.1 µA", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Rated battery life in hours: 9V typical on the 117, AA minimum on the 15B+.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 400, display: "400 h" },
                { label: "Fluke 15B+", value: 500, display: "500 h", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The current ranges point in opposite directions</h2>
        <p className="text-muted leading-7 mb-4">
          Both meters stop at 10 A, but they start in very different places. The 117 has no milliamp or microamp
          input: its smallest range is 6.000 A, so the best it can show is a step of 1 mA. The 15B+ has a separate
          fused mA/µA jack with a 400.0 µA range, where each step is 0.1 µA. That is a 10,000-fold difference in
          how small a current each can see.
        </p>
        <Figure caption={<>Current coverage on a log axis. Load values are approximate examples, not measurements.</>}>
          <CurrentSpanDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The example loads show why it matters. A 100 W lamp at 120 V draws 100 ÷ 120 ≈ 0.83 A, easy for either
          meter. A 4–20 mA process loop is readable on the 117 only to the nearest milliamp, which is too coarse
          to tell 12.0 mA from 12.4 mA; the 15B+ shows it to 0.01 mA. A furnace flame sensor current of a few
          microamps is invisible to the 117 and well inside the 15B+&apos;s 400 µA range. For the technique, see
          our guides to{" "}
          <Link href="/multimeters/how-to-measure-milliamps-with-a-multimeter" className={link}>
            measuring milliamps
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-measure-microamps-with-a-multimeter" className={link}>
            measuring microamps
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">A pressure transmitter on a 4–20 mA loop</h3>
        <p className="text-muted leading-7 mb-4">
          Break the loop at a terminal and put the meter in series. Say it shows 12.00 mA (illustrative). On a 4–20 mA
          loop the span is 16 mA, so the transmitter is reporting (12.00 − 4) ÷ 16 = 50% of its range. The 15B+ on
          its 40 mA range resolves 0.01 mA, under 0.1% of span; its ±(1.5% + 3) tolerance works out to about
          ±0.21 mA, or ±1.3% of span. The 117 can only show 0.012 A, a 1 mA step that is 6.25% of the span, so a
          transmitter drifting by 0.5 mA is invisible to it.
        </p>
        <h3 className="text-lg font-semibold mb-2">A furnace that lights and then shuts down</h3>
        <p className="text-muted leading-7 mb-4">
          A weak flame signal is a common cause. The check puts a meter in series with the flame sensor lead on a DC
          microamp range, and the furnace maker&apos;s manual gives the minimum. On the 15B+&apos;s 400.0 µA range,
          an illustrative 3.0 µA reading carries ±(0.045 + 0.3) ≈ ±0.35 µA. The 117 has no microamp input at all, so
          this job is a 15B+ job. Method and safety steps:{" "}
          <Link href="/multimeters/how-to-measure-microamps-with-a-multimeter" className={link}>
            how to measure microamps
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">A portable generator feeding a job site</h3>
        <p className="text-muted leading-7 mb-4">
          Tools run hot and clocks drift when a generator&apos;s speed is off. The 117 reads both the output voltage
          and its frequency, so you can confirm 60 Hz under load, and Min/Max/Average shows how far the voltage dips
          when a saw starts. The 15B+ reads the voltage but has no frequency function and no Min/Max, so it can show
          only a single held value.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Choosing in three questions</h2>
        <Figure caption={<>A quick way to decide: any &quot;yes&quot; points to the 117; three &quot;no&quot; answers point to the 15B+.</>}>
          <FlowDiagram
            steps={[
              { label: "Live wiring?", sub: "Need NCV or LoZ: 117" },
              { label: "Electronic loads?", sub: "Need True RMS: 117" },
              { label: "Signals?", sub: "Need frequency: 117" },
              { label: "None of these", sub: "15B+ covers it" },
            ]}
          />
        </Figure>
        <div className="mt-4">
          <KeyIdea title="The 15B+ is not a cut-down 117">
            It is a different design for a different user. On paper it is tighter than the 117 on mid-range resistance,
            it reads ten thousand times smaller currents and it reaches 1000 V. What it lacks are the features that
            make live building wiring faster and safer, and True RMS for electronic loads, which our{" "}
            <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>
              Fluke 115 vs Klein MM400
            </Link>{" "}
            page works through with numbers.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["You are…", "Better fit", "Why"]}
          rows={[
            ["Residential or commercial electrician", "Fluke 117", "VoltAlert, AutoVolt and LoZ for building wiring"],
            ["Technician on drives, dimmers or LED lighting", "Fluke 117", "True RMS reads distorted waveforms correctly"],
            ["Electronics hobbyist or student", "Fluke 15B+", "µA and mA ranges for LEDs, microcontrollers and sensors"],
            ["Instrument tech checking 4–20 mA loops", "Fluke 15B+", "0.01 mA steps on the 40 mA range"],
            ["Logging a sagging supply over time", "Fluke 117", "Min/Max/Average; the 15B+ has Data Hold only"],
            ["Equipment work between 600 V and 1000 V", "Fluke 15B+", "Ranges to 1000 V with a CAT II 1000V rating"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The 117 is the meter Fluke built for electricians, and its three extras matter only on live building
          wiring; the{" "}
          <Link href="/multimeters/fluke-115-vs-fluke-117" className={link}>
            Fluke 115 vs Fluke 117
          </Link>{" "}
          comparison explains them in depth, and the{" "}
          <Link href="/multimeters/fluke-117-review" className={link}>
            Fluke 117 review
          </Link>{" "}
          covers the meter as a whole. If you like the 15B+ but want frequency and temperature too, the{" "}
          <Link href="/multimeters/fluke-17b-plus-vs-fluke-15b-plus" className={link}>
            Fluke 17B+
          </Link>{" "}
          is the same body with those functions added.
        </p>
        <div className="mt-4">
          <Callout title="Safety: the 1000 V range isn't a CAT IV rating">
            The 15B+ measures to 1000 V, but only on CAT II equipment; on building wiring both meters are rated CAT
            III 600V, so neither belongs at the meter base or service drop. On either meter, never leave the red
            lead in a current jack when you go back to measuring voltage, and confirm a dead circuit with a
            live-dead-live check before touching it. Call a licensed electrician for service-entrance work.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Fluke 117 if most of your measurements are on building wiring or electronic loads, where VoltAlert, LoZ, True RMS and frequency earn their keep. Buy the Fluke 15B+ if your work involves loop currents, flame sensors or small electronics, where its 0.1 µA resolution does something the 117 can't.",
  faqs: [
    {
      question: "Can the Fluke 15B+ check a furnace flame sensor?",
      answer:
        "Yes, on its mA/µA input. The 400.0 µA range resolves 0.1 µA, which covers the few-microamp signals flame sensors produce; compare the reading with the minimum in the furnace manual. The Fluke 117 can't do this test, because its smallest current range is 6.000 A with 1 mA resolution and it has no microamp jack.",
    },
    {
      question: "Can the Fluke 117 read a 4–20 mA signal at all?",
      answer:
        "Only coarsely. Wired in series on its 6.000 A range, it would show a 12 mA loop as 0.012 A, so each step is 1 mA, or 6.25% of the 16 mA span. That can confirm the loop is alive, but not calibrate it. The 15B+ resolves 0.01 mA on its 40 mA range, which is what loop checks need.",
    },
    {
      question: "Which meter can catch a brief voltage dip, the 117 or the 15B+?",
      answer:
        "The 117. Its Min/Max/Average mode keeps the lowest and highest readings while you watch, so a dip when a motor starts is recorded even if you miss it on the display. The 15B+ has Data Hold only, which freezes one reading you choose. For sag hunting the 117's 33-segment bar graph also helps you see the swing.",
    },
    {
      question: "Are the Fluke 117 and 15B+ both good for testing run capacitors?",
      answer:
        "Yes. Typical motor-run capacitors are small enough for either range: the 117 reads to 9,999 µF at ±(1.9% + 2), the 15B+ to 1,000 µF at ±(2% + 5) or wider on higher ranges. Large start capacitors or power-supply electrolytics above 1,000 µF need the 117. Discharge any capacitor before connecting either meter.",
    },
    {
      question: "Do the Fluke 117 and 15B+ share a safety rating?",
      answer:
        "On building wiring, yes: both are CAT III 600V, which covers outlets, branch circuits and distribution panels. The 15B+ adds a CAT II 1000V rating for equipment circuits up to 1000 V. Neither carries a CAT IV rating, so keep both off the service entrance side of the main breaker.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 17B+ vs Fluke 117", href: "/multimeters/fluke-17b-plus-vs-fluke-117" },
    { label: "Fluke 17B+ vs Fluke 15B+", href: "/multimeters/fluke-17b-plus-vs-fluke-15b-plus" },
    { label: "Fluke 115 vs Fluke 117", href: "/multimeters/fluke-115-vs-fluke-117" },
    { label: "Fluke 15B+ vs Fluke 101", href: "/multimeters/fluke-15b-plus-vs-fluke-101" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
  ],
};

export default function Fluke117VsFluke15BPlusPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
