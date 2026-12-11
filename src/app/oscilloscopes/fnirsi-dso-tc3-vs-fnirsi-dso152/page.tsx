import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// FNIRSI DSO-TC3 per https://www.fnirsi.com/products/dso-tc3 and the DSO-TC3 manual V1.9
// (https://cdn.shopify.com/s/files/1/0694/8310/2426/files/DSO-TC3_Manual-V1.9-2023.03.29.pdf, checked 2026-10-24):
// 500 kHz, 10 MSa/s, 1 input, 2.4-inch screen, built-in 3.7 V lithium battery with USB-C charging, 400 V max test
// voltage, 1 MOhm input, generator sine/square/pulse/triangle/ramp 1-100 kHz at 0-3.3 V plus DC; component tester
// capacitance 25 pF-100 mF, resistance 0.01 Ohm-50 MOhm, inductance 10 uH-1000 mH; size 79x103x31 mm; ADC bits and
// memory not stated. Weight 250 g per the Amazon listing B0BV9X733J.
// FNIRSI DSO152: 200 kHz, 1 channel, 2.5 MSa/s per this site's Pick. 2.8-inch 320 x 240 LCD, 1000mAh battery (about
// 4 hours), USB-C charging 5V/1A, AC/DC coupling, 10mV/div to 20V/div, 10us/div to 50s/div, 40V (x1) / 400V (x10) max
// input, 99 x 68.3 x 19.5 mm, 100 g per https://www.fnirsi.com/products/dso-152 (checked 2026-10-24, as cited on
// rigol-dho802-vs-fnirsi-dso152). No generator or component tester is listed for the DSO152. Edge-rounding diagram uses the standard
// single-pole approximation (rise time ~ 0.35 / bandwidth, tau = rise time / 2.2) and is labeled illustrative.

const path = "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152";

export const metadata = buildMetadata({
  title: "FNIRSI DSO-TC3 vs DSO152 for Beginners",
  description:
    "FNIRSI DSO-TC3 vs FNIRSI DSO152 for beginners: a three-in-one learning box with a tester and generator, or a lighter 100 g pocket scope with a bigger screen.",
  path: "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152",
});

const link = "text-accent hover:underline";

/** One period of a 100 kHz square wave as each scope's bandwidth would round it (single-pole model, illustrative). */
function EdgeRoundingDiagram() {
  const x0 = 34;
  const w = 296;
  const top = 26;
  const h = 110;
  const T = 11; // µs shown
  const px = (t: number) => x0 + (t / T) * w;
  const py = (v: number) => top + h - v * h;
  const trace = (riseUs: number) => {
    const tau = riseUs / 2.2;
    const v6 = 1 - Math.exp(-5 / tau);
    return Array.from({ length: 221 }, (_, i) => {
      const t = (T * i) / 220;
      const v = t < 1 ? 0 : t < 6 ? 1 - Math.exp(-(t - 1) / tau) : v6 * Math.exp(-(t - 6) / tau);
      return `${px(t).toFixed(1)},${py(v).toFixed(1)}`;
    }).join(" ");
  };
  const ideal = [
    [0, 0],
    [1, 0],
    [1, 1],
    [6, 1],
    [6, 0],
    [11, 0],
  ]
    .map(([t, v]) => `${px(t).toFixed(1)},${py(v).toFixed(1)}`)
    .join(" ");
  return (
    <svg
      viewBox="0 0 340 178"
      className="w-full h-auto"
      role="img"
      aria-label="Illustrative diagram: one period of a 100 kHz square wave. The ideal edges are vertical. The DSO-TC3, with an estimated 0.7 microsecond rise time, rounds each edge slightly; the DSO152, with an estimated 1.75 microsecond rise time, rounds them much more, using a large part of each 5 microsecond half-cycle."
    >
      <line x1={x0} x2={x0 + w} y1={py(0)} y2={py(0)} className="stroke-border" strokeWidth="0.6" />
      <line x1={x0} x2={x0 + w} y1={py(1)} y2={py(1)} className="stroke-border" strokeWidth="0.6" strokeDasharray="2 3" />
      <text x={x0 - 4} y={py(1) + 3} fontSize="8" textAnchor="end" className="fill-muted">high</text>
      <text x={x0 - 4} y={py(0) + 3} fontSize="8" textAnchor="end" className="fill-muted">low</text>
      <polyline points={ideal} className="stroke-foreground" strokeWidth="1" strokeDasharray="4 3" fill="none" />
      <polyline points={trace(0.7)} className="stroke-accent" strokeWidth="2" fill="none" />
      <polyline points={trace(1.75)} className="stroke-muted" strokeWidth="2" fill="none" />
      {[0, 2, 4, 6, 8, 10].map((t) => (
        <text key={t} x={px(t)} y={top + h + 14} fontSize="8" textAnchor="middle" className="fill-muted">
          {t} µs
        </text>
      ))}
      <line x1="40" x2="56" y1="10" y2="10" className="stroke-foreground" strokeWidth="1" strokeDasharray="4 3" />
      <text x="60" y="13" fontSize="8.5" className="fill-foreground">ideal</text>
      <line x1="96" x2="112" y1="10" y2="10" className="stroke-accent" strokeWidth="2" />
      <text x="116" y="13" fontSize="8.5" className="fill-foreground">DSO-TC3 (≈0.7 µs)</text>
      <line x1="210" x2="226" y1="10" y2="10" className="stroke-muted" strokeWidth="2" />
      <text x="230" y="13" fontSize="8.5" className="fill-foreground">DSO152 (≈1.75 µs)</text>
      <text x={px(3.5)} y={top + h + 30} fontSize="8.5" textAnchor="middle" className="fill-muted">
        Each half-cycle lasts 5 µs at 100 kHz
      </text>
    </svg>
  );
}


const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "FNIRSI DSO-TC3 vs FNIRSI DSO152",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "For a beginner teaching themselves at a desk, the FNIRSI DSO-TC3 is the better buy, because its built-in generator and component tester give you something to measure from day one. For a scope that lives in a jacket pocket or toolbox, the DSO152 wins: at 100 g and 19.5 mm thick it is less than half the DSO-TC3's weight, and its 2.8-inch screen is larger. Both are single-channel scopes for slow signals, so pick by what else you want in the box.",
  a: {
    pick: picks.find((p) => p.name === "FNIRSI DSO-TC3")!,
    imageAlt: "FNIRSI DSO-TC3 pocket oscilloscope, component tester and signal generator",
    chooseIf: [
      "You are learning scope controls alone and want a known 1–100 kHz waveform to practice on",
      "You build from salvaged parts and need to check capacitors from 25 pF to 100 mF and transistors",
      "You look at square waves up to about 100 kHz and want edges that don't look like shark fins",
      "You prefer a tool that sits on a fold-out stand on the bench",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "FNIRSI DSO152")!,
    reviewHref: "/oscilloscopes/fnirsi-dso152-review",
    imageAlt: "FNIRSI DSO152 pocket digital oscilloscope",
    chooseIf: [
      "You want the lightest, slimmest scope to carry: 100 g and 99 × 68.3 × 19.5 mm",
      "You check ripple and want FNIRSI's stated AC coupling with a 10 mV/div range",
      "Your signals are audio, linear-supply ripple or slow PWM, all under about 40 kHz",
      "You already own a component tester or never need one",
    ],
  },
  extraSpecs: [
    { label: "Screen", a: "2.4-inch", b: "2.8-inch, 320 × 240" },
    { label: "Signal generator", a: "Sine, square, pulse, triangle, ramp 1–100 kHz at 0–3.3 V, plus DC", b: "None listed" },
    { label: "Component tester ranges", a: "C 25 pF–100 mF, R 0.01 Ω–50 MΩ, L 10 µH–1,000 mH", b: "None listed" },
    { label: "Input coupling", a: "Not stated in our data", b: "AC or DC" },
    { label: "Vertical range", a: "Not stated in our data", b: "10 mV/div to 20 V/div" },
    { label: "Fastest time base", a: "Not stated in our data", b: "10 µs/div" },
    { label: "Max input", a: "400 V max test voltage (per FNIRSI)", b: "40 V with ×1 probe, 400 V with ×10" },
    { label: "Battery", a: "Built-in 3.7 V lithium, USB-C charging", b: "1,000 mAh (about 4 hours), USB-C 5 V / 1 A" },
    { label: "Size / weight", a: "79 × 103 × 31 mm, 250 g", b: "99 × 68.3 × 19.5 mm, 100 g" },
  ],
  differences: [
    "Bandwidth is 500 kHz on the DSO-TC3 and 200 kHz on the DSO152, so the DSO-TC3 stays accurate on signals about 2.5 times faster.",
    "The DSO-TC3 samples at 10 MSa/s, four times the DSO152's 2.5 MSa/s.",
    "Only the DSO-TC3 has a signal generator (five shapes from 1 to 100 kHz at up to 3.3 V, plus DC) and a component tester; the DSO152 is a scope and nothing else.",
    "The DSO152 is the smaller tool: 100 g against 250 g, and 19.5 mm thick against 31 mm.",
    "The DSO152's screen is larger, 2.8 inches at 320 × 240, against the DSO-TC3's 2.4 inches.",
    "FNIRSI lists AC/DC coupling and 10 mV/div to 20 V/div for the DSO152; those figures aren't in our DSO-TC3 sources. Both have one input channel and both charge over USB-C.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two kinds of pocket scope</h2>
        <p className="text-muted leading-7 mb-4">
          These look like the same product at two price points. They aren&apos;t. The DSO152 is built to be carried:
          thin, light, with the larger of the two screens and a battery FNIRSI rates at about four hours. The
          DSO-TC3 is built to be a small bench on its own: it is thicker and heavier because it holds three
          instruments, and its fold-out stand says it expects to sit on a table.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Weight in grams, per FNIRSI and the DSO-TC3&apos;s Amazon listing. The DSO152 weighs 40% as much.</>}>
            <BarChart
              items={[
                { label: "DSO-TC3 (scope, tester, generator)", value: 250, display: "250 g" },
                { label: "DSO152 (scope only)", value: 100, display: "100 g", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Thickness in millimeters, the dimension that decides whether it fits a shirt pocket.</>}>
            <BarChart
              items={[
                { label: "DSO-TC3", value: 31, display: "31 mm" },
                { label: "DSO152", value: 19.5, display: "19.5 mm", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Rated bandwidth in kHz. The DSO-TC3&apos;s front end reaches 2.5 times higher.</>}>
            <BarChart
              items={[
                { label: "DSO-TC3", value: 500, display: "500 kHz", highlight: true },
                { label: "DSO152", value: 200, display: "200 kHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Estimated edge time from the 0.35 ÷ bandwidth approximation, in microseconds (shorter is sharper).</>}>
            <BarChart
              items={[
                { label: "DSO-TC3", value: 0.7, display: "≈0.7 µs", highlight: true },
                { label: "DSO152", value: 1.75, display: "≈1.75 µs" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The speed gap is real but narrow next to any bench scope. Using the common rule of keeping a signal three to
          five times below the rated bandwidth, the DSO152 is comfortable to roughly 40–65 kHz and the DSO-TC3 to
          roughly 100–170 kHz. Neither reaches the megahertz clocks of microcontroller buses.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Learning, ripple, ultrasonics and parts: four real tasks</h2>
        <h3 className="text-lg font-semibold mb-2">1. Your first evening with a scope</h3>
        <p className="text-muted leading-7 mb-4">
          On the DSO-TC3, set the generator to a 1 kHz square wave and connect it to the scope input. One cycle lasts
          1 ms, so a time base of 200 µs per division puts five divisions on each cycle. Adjust the trigger level
          until the trace stops drifting, then switch to a sine and a ramp and watch how each shape looks. Because you
          set the signal, you always know the right answer, which is the fastest way to learn the controls. The DSO152
          teaches the same lessons only once you have a circuit or a separate generator to provide the signal. Our
          guide on{" "}
          <Link href="/oscilloscopes/how-to-trigger-an-oscilloscope" className={link}>
            how to trigger an oscilloscope
          </Link>{" "}
          walks through the trigger step.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Ripple on a linear 12 V supply</h3>
        <p className="text-muted leading-7 mb-4">
          A full-wave rectified supply on 60 Hz mains ripples at 120 Hz. Illustrative case: 60 mV peak-to-peak riding
          on 12 V. FNIRSI lists AC coupling and a 10 mV/div range for the DSO152, so you can block the 12 V and spread
          the 60 mV over six divisions. Our DSO-TC3 sources don&apos;t state its coupling or vertical ranges, so we
          can&apos;t say it does the same. On the time axis both are fine: 120 Hz is far below either bandwidth, and
          at 2 ms per division a 10-division screen shows about two and a half ripple cycles.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A 40 kHz ultrasonic sensor drive</h3>
        <p className="text-muted leading-7 mb-4">
          Hobby ultrasonic range sensors commonly work at 40 kHz, a period of 25 µs. At the DSO152&apos;s fastest
          10 µs/div that is two and a half divisions per cycle, with about 62 samples per cycle at 2.5 MSa/s. The
          DSO-TC3 takes about 250. The bigger difference is edge shape: with a half-cycle of 12.5 µs, the DSO152&apos;s
          estimated 1.75 µs edge takes up about 14% of it and the DSO-TC3&apos;s about 6%. Both show the burst; the
          DSO-TC3 shows a squarer one.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. A bag of pulled components</h3>
        <p className="text-muted leading-7 mb-4">
          Only the DSO-TC3 can help here. FNIRSI lists capacitance from 25 pF to 100 mF, resistance from 0.01 Ω to
          50 MΩ and inductance from 10 µH to 1,000 mH, plus transistor, MOSFET and diode checks. FNIRSI doesn&apos;t
          state the tester&apos;s accuracy, so use it to sort good parts from dead ones and to confirm pinouts, not to
          match precision values.
        </p>
        <div className="mt-4">
          <Figure
            caption={
              <>
                Illustrative, not a measurement: one cycle of a 100 kHz square wave as a single-pole model of each
                scope&apos;s bandwidth would draw it.
              </>
            }
          >
            <EdgeRoundingDiagram />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The diagram shows where the two part ways. At 100 kHz each half-cycle lasts 5 µs; the DSO-TC3 climbs to the
          top in a small part of that and then sits flat, while the DSO152 spends about a third of each half-cycle
          still rising. Slow the signal to 10 kHz and the half-cycle grows to 50 µs, so both traces look square.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["You want…", "Pick", "Deciding spec"]}
          rows={[
            ["To learn scope controls with no other gear", "FNIRSI DSO-TC3", "Built-in 1–100 kHz generator"],
            ["A scope that slips into a shirt pocket", "FNIRSI DSO152", "100 g, 19.5 mm thick"],
            ["To test salvaged transistors and capacitors", "FNIRSI DSO-TC3", "Component tester with C, R and L ranges"],
            ["To check ripple on a bench supply", "FNIRSI DSO152", "Stated AC coupling and 10 mV/div"],
            ["Cleaner square waves between 40 and 100 kHz", "FNIRSI DSO-TC3", "500 kHz vs 200 kHz bandwidth"],
            ["The larger screen for reading traces", "FNIRSI DSO152", "2.8-inch vs 2.4-inch"],
            ["Two signals side by side", "Neither", "Both have a single input"],
          ]}
        />
        <KeyIdea title="When to skip both">
          If your projects involve an Arduino, ESP32 or any serial bus, neither single 200–500 kHz input will follow
          them. A two-channel bench scope is the better first buy; see{" "}
          <Link href="/oscilloscopes/fnirsi-1014d-vs-fnirsi-dso-tc3" className={link}>
            FNIRSI 1014D vs FNIRSI DSO-TC3
          </Link>{" "}
          for the step up within FNIRSI&apos;s range.
        </KeyIdea>
        <div className="mt-4">
          <Callout title="Pocket size, pocket voltages">
            The DSO152&apos;s stated limit is 40 V with a ×1 probe and 400 V with ×10, and FNIRSI gives the DSO-TC3 a
            400 V maximum test voltage, but neither maker figure is a CAT safety rating. A small battery tool with a
            thin probe lead is the wrong thing to hold against a live mains circuit. Keep both on battery-powered and
            low-voltage projects, and call a licensed electrician for faults in household wiring.
          </Callout>
        </div>
        <p className="text-muted leading-7 mt-4">
          Read the full{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-review" className={link}>
            FNIRSI DSO152 review
          </Link>{" "}
          for more on the scope-only model. If you&apos;re choosing a first bench scope instead, start with{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152" className={link}>
            Rigol DS1054Z vs FNIRSI DSO152
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Choose the FNIRSI DSO-TC3 if you are learning at a desk or working with salvaged parts: the generator and component tester make it three tools in one, with sharper edges up to about 100 kHz. Choose the DSO152 if the scope has to travel, since it is far lighter and thinner, has the larger screen and lists AC coupling for ripple checks.",
  faqs: [
    {
      question: "Which FNIRSI pocket scope has the longer battery life?",
      answer:
        "FNIRSI rates the DSO152's 1,000 mAh battery at about four hours and charges it over USB-C at 5 V and 1 A. For the DSO-TC3, FNIRSI lists a built-in 3.7 V lithium battery with USB-C charging but no runtime figure in the sources we used, so a direct comparison isn't possible.",
    },
    {
      question: "Is the DSO-TC3 small enough to carry in a pocket?",
      answer:
        "In a jacket pocket or tool pouch, yes; in a shirt pocket, less so. FNIRSI lists it at 79 × 103 × 31 mm and the Amazon listing gives 250 g. The DSO152 measures 99 × 68.3 × 19.5 mm and weighs 100 g, so it is longer but much thinner and lighter, which is why it suits everyday carry better.",
    },
    {
      question: "Is the DSO152's bigger screen worth giving up the tester?",
      answer:
        "Only if the scope is all you want. The DSO152's 2.8-inch, 320 × 240 display is larger than the DSO-TC3's 2.4 inches, which helps when reading small amplitude changes. If you also sort parts or need a test signal, the DSO-TC3's extra functions matter more than 0.4 inch of screen.",
    },
    {
      question: "Can either pocket scope check a car battery or alternator?",
      answer:
        "A 12 V battery and alternator ripple are well inside the DSO152's 40 V limit with a ×1 probe, and the DSO152's AC coupling helps isolate the ripple. Our DSO-TC3 sources state a 400 V maximum test voltage but not its coupling options. Keep away from ignition coils, whose spikes reach far beyond what either pocket tool is meant to see.",
    },
    {
      question: "How accurate is the DSO-TC3 component tester?",
      answer:
        "FNIRSI publishes the tester's ranges, such as 25 pF to 100 mF for capacitance, but not its accuracy. That makes it good for deciding whether a part is dead, shorted or roughly the marked value, and for identifying transistor pins. For precise values, such as matching resistors for a filter, use a multimeter or an LCR meter.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
    { label: "FNIRSI 1014D vs FNIRSI DSO-TC3", href: "/oscilloscopes/fnirsi-1014d-vs-fnirsi-dso-tc3" },
    { label: "MINIWARE DS213 vs FNIRSI DSO152", href: "/oscilloscopes/miniware-ds213-vs-fnirsi-dso152" },
    { label: "OWON HDS2202S vs FNIRSI DSO152", href: "/oscilloscopes/owon-hds2202s-vs-fnirsi-dso152" },
    { label: "FNIRSI DSO152 vs Hantek 6022BE", href: "/oscilloscopes/fnirsi-dso152-vs-hantek-6022be" },
    { label: "Rigol DS1054Z vs FNIRSI DSO152", href: "/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152" },
    { label: "How to trigger an oscilloscope", href: "/oscilloscopes/how-to-trigger-an-oscilloscope" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function FnirsiDsoTc3VsFnirsiDso152Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
