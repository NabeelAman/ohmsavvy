// Specs per Fluke, checked 2026-10-26:
// - Fluke 117 product page and spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117
// - Fluke 114/115/116/117 datasheet: https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf
// - Fluke T5-600 product page and spec tab: https://www.fluke.com/en-us/product/electrical-testing/basic-testers/fluke-t5-600
//   (AC volts ±(1.5% + 2), DC volts ±(1% + 1), 1 V resolution; AC current to 100.0 A, 0.1 A resolution, ±(3% + 3);
//   resistance to 1000 Ω, ±(1% + 2); continuity beeper on below 25 Ω, off above 400 Ω; 12.9 mm jaw, 1/0 THHN max;
//   AC response averaging; 2 × AA, 400 h alkaline; 203 × 51 × 30.5 mm, 300 g; 3 m drop; volts LED at 30 V AC;
//   CAT III 600 V; 2-year warranty; no DC current)
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, FlowDiagram, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MIXED_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-117-vs-fluke-t5-600";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke T5-600",
  description:
    "Fluke 117 vs Fluke T5-600: True RMS, LoZ and NCV in an electrician's multimeter against a rugged tester reading 100A through an open jaw. Which fits?",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-fluke-t5-600",
});

const link = "text-accent hover:underline";

/** Two ways to read current: the meter in series with the load, or a fork around one conductor. */
function CurrentMethodDiagram() {
  return (
    <svg viewBox="0 0 340 170" className="w-full h-auto" role="img" aria-label="Fluke 117 measures current with its leads in series with the load; the T5-600 slides its open jaw around one wire">
      <g className="stroke-foreground" strokeWidth="1.6" fill="none" strokeLinecap="round">
        {/* left: series */}
        <path d="M20 40 H70 M100 40 H150 V110 H20 V40" />
        <rect x="132" y="60" width="36" height="30" rx="3" className="fill-surface" />
        {/* right: open jaw */}
        <path d="M190 40 H320 V110 H190 V40" />
        <rect x="292" y="60" width="36" height="30" rx="3" className="fill-surface" />
      </g>
      <circle cx="85" cy="40" r="15" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="85" y="44" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-accent">A</text>
      <path d="M238 22 V58 M262 22 V58 M238 22 H262" className="stroke-accent" strokeWidth="2.5" fill="none" />
      <g fontSize="10" textAnchor="middle" className="fill-muted">
        <text x="150" y="80">Load</text>
        <text x="310" y="80">Load</text>
        <text x="85" y="132" className="fill-foreground">Fluke 117</text>
        <text x="85" y="146">Circuit opened, meter in series</text>
        <text x="85" y="159">up to 10A, AC or DC</text>
        <text x="255" y="132" className="fill-foreground">Fluke T5-600</text>
        <text x="255" y="146">Fork slides round one wire</text>
        <text x="255" y="159">up to 100A, AC only</text>
      </g>
    </svg>
  );
}

/** Why the OpenJaw needs one conductor: in a cord, the hot and neutral fields cancel. */
function OneConductorDiagram() {
  return (
    <svg
      viewBox="0 0 340 150"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: around a single conductor the magnetic field adds up and the T5-600 reads the load current; around a whole cord the equal and opposite currents in hot and neutral cancel and the reading is near zero"
    >
      <g>
        <path d="M60 28 V92 M100 28 V92 M60 28 H100" className="stroke-accent fill-none" strokeWidth="3" />
        <circle cx="80" cy="66" r="9" className="fill-surface stroke-foreground" strokeWidth="1.6" />
        <text x="80" y="70" fontSize="10" textAnchor="middle" className="fill-foreground">×</text>
        <circle cx="80" cy="66" r="18" className="fill-none stroke-accent" strokeWidth="1" strokeDasharray="3 3" />
        <text x="80" y="114" fontSize="10" textAnchor="middle" className="fill-foreground">One conductor</text>
        <text x="80" y="128" fontSize="9" textAnchor="middle" className="fill-accent">Reads the load current</text>
      </g>
      <g>
        <path d="M230 28 V92 M290 28 V92 M230 28 H290" className="stroke-muted fill-none" strokeWidth="3" />
        <circle cx="248" cy="66" r="9" className="fill-surface stroke-foreground" strokeWidth="1.6" />
        <text x="248" y="70" fontSize="10" textAnchor="middle" className="fill-foreground">×</text>
        <circle cx="272" cy="66" r="9" className="fill-surface stroke-foreground" strokeWidth="1.6" />
        <text x="272" y="70" fontSize="11" textAnchor="middle" className="fill-foreground">•</text>
        <text x="260" y="114" fontSize="10" textAnchor="middle" className="fill-foreground">Whole cord (hot + neutral)</text>
        <text x="260" y="128" fontSize="9" textAnchor="middle" className="fill-muted">Fields cancel: reads near 0 A</text>
      </g>
      <text x="170" y="145" fontSize="8.5" textAnchor="middle" className="fill-muted">× current flowing in, • current flowing out. Jaw opening 12.9 mm, up to 1/0 THHN.</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MIXED_TOPICS,
  category: "multimeters",
  heading: "Fluke 117 vs Fluke T5-600",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Choose the Fluke 117 if you need numbers you can act on: tenths of a volt, True RMS, capacitance and resistance to 40 MΩ. Choose the Fluke T5-600 if you mostly need fast live-or-dead answers and running amps up to 100A from a tool that survives a 3 m drop. The deciding spec is resolution: the T5-600 shows whole volts, which is fine for \"is it live?\" and too coarse for a voltage-drop check.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 electrician's True RMS multimeter",
    chooseIf: [
      "You check voltage drop on long runs and need 0.1 V resolution on the 600 V range",
      "You work on variable-speed drives or LED drivers, where its True RMS input matters",
      "You want LoZ to rule out ghost voltages on remodel jobs before you touch a conductor",
      "You test run capacitors, DC sensor supplies or anything above 1,000 Ω",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke T5-600")!,
    imageAlt: "Fluke T5-600 electrical tester with open-jaw current fork",
    chooseIf: [
      "You read pump, motor and appliance running current between 10A and 100A",
      "You want an amp reading without opening the circuit or swapping lead jacks",
      "You work off ladders and lifts, where a 3 m drop rating and stored probes earn their keep",
    ],
  },
  extraSpecs: [
    { label: "Instrument type", a: "Digital multimeter", b: "Electrical tester" },
    { label: "Display", a: "6,000 counts + 33-segment bar graph", b: "Digital LCD (count not stated)" },
    { label: "Voltage", a: "To 600V AC/DC, 0.1 V resolution on 600 V", b: "To 600V AC/DC, 1 V resolution, auto AC/DC" },
    { label: "Voltage accuracy", a: "DC ±(0.5% + 2), AC ±(1.0% + 3)", b: "DC ±(1% + 1), AC ±(1.5% + 2)" },
    { label: "Current", a: "6A and 10A ranges, AC/DC, leads in series", b: "To 100.0A AC, open jaw, ±(3% + 3)" },
    { label: "Resistance", a: "To 40 MΩ", b: "To 1,000 Ω" },
    { label: "Continuity", a: "Beeps below 20 Ω", b: "On below 25 Ω, off above 400 Ω" },
    { label: "Capacitance", a: "To 9,999 µF", b: "No" },
    { label: "Frequency", a: "To 50 kHz", b: "No" },
    { label: "Ghost-voltage tools", a: "LoZ mode and VoltAlert NCV", b: "Neither listed" },
    { label: "Battery", a: "One 9V, 400 h typical", b: "2 × AA, 400 h alkaline" },
    { label: "Size / weight", a: "167 × 84 × 46 mm, 550 g", b: "203 × 51 × 30.5 mm, 300 g" },
    { label: "Warranty", a: "3 years", b: "2 years" },
  ],
  differences: [
    "Voltage resolution: 0.1 V on the 117's 600 V range against whole volts on the T5-600, with AC tolerances of ±(1.0% + 3) and ±(1.5% + 2).",
    "Current: up to 100.0A AC through the T5-600's 12.9 mm open jaw, against 10A AC or DC through the 117's leads in series.",
    "AC response: the 117 is True RMS; Fluke lists the T5-600 as averaging.",
    "Dead-circuit tools: the 117 has a LoZ input and VoltAlert NCV; the T5-600 offers automatic AC/DC selection and a volts LED at 30 V AC, but neither LoZ nor NCV.",
    "Extra functions: capacitance to 9,999 µF, frequency to 50 kHz and resistance to 40 MΩ on the 117; resistance to 1,000 Ω only on the T5-600.",
    "Build: the T5-600 weighs 300 g against 550 g and is rated for a 3 m drop; battery life is identical at 400 hours typical.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two ways to read current</h2>
        <p className="text-muted leading-7 mb-4">
          Reading amps on the 117 means switching off, opening the circuit, moving the red lead to the A jack and
          restoring power with the meter in the current path. The T5-600 skips all of that: its fork slides around
          one live conductor and the reading appears.
        </p>
        <Figure caption={<>Series measurement on the 117 against the T5-600&apos;s open jaw.</>}>
          <CurrentMethodDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The open jaw has two catches. It senses the magnetic field of the current, so it must surround one
          conductor, not a whole cord where the hot and neutral fields cancel. And Fluke caps it at a 12.9 mm opening,
          enough for conductors up to 1/0 THHN. A split-cord adapter or a single wire at a breaker or motor lead is the
          usual way in.
        </p>
        <div className="mt-4">
          <Figure caption={<>Why the fork must go round one wire. Same physics as any clamp meter.</>}>
            <OneConductorDiagram />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs T5-600 spec by spec</h2>
        <p className="text-muted leading-7 mb-4">
          Range is the T5-600&apos;s strength; precision is the 117&apos;s. The tester reads ten times more current,
          but in 0.1 A steps with a ±(3% + 3) tolerance. The multimeter reads less, in 1 mA steps at ±(1.5% + 3), and
          its voltage display resolves a tenth of a volt where the T5-600 shows whole volts.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Maximum current on each tool. The 117 also takes 20 A for 30 seconds.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 10, display: "10A AC/DC" },
                { label: "Fluke T5-600", value: 100, display: "100A AC", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Worked from Fluke&apos;s specs: worst-case error reading a 120.0 V AC outlet.</>}>
            <BarChart
              items={[
                { label: "Fluke 117: 1.0% + 3 × 0.1 V", value: 1.5, display: "±1.5 V", highlight: true },
                { label: "T5-600: 1.5% + 2 × 1 V", value: 3.8, display: "±3.8 V" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The arithmetic behind the voltage chart: 1.0% of 120 V is 1.2 V, and 3 counts of 0.1 V add 0.3 V, so the
          117 is good to ±1.5 V. On the T5-600, 1.5% of 120 V is 1.8 V and 2 counts of 1 V add 2 V, giving ±3.8 V.
          Current works the same way: at a 20.0 A reading the T5-600 is within about ±0.9 A, which is plenty for
          spotting an overloaded motor and coarse for comparing two similar loads.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Voltage drop: where whole volts fall short</h2>
        <p className="text-muted leading-7 mb-4">
          A common complaint on a long branch circuit is lights dimming when a saw or compressor starts. The check
          is to measure voltage at the panel and at the far outlet with the load running, then compare the drop with
          the widely used 3% guideline for branch circuits. Worked through with illustrative readings:
        </p>
        <DataTable
          head={["Step", "Fluke 117 (0.1 V steps)", "Fluke T5-600 (1 V steps)"]}
          rows={[
            ["Panel voltage under load", "121.4 V", "121 V"],
            ["Far-outlet voltage under load", "117.6 V", "118 V"],
            ["Indicated drop", "3.8 V = 3.1%", "3 V = 2.5%"],
            ["Verdict against 3%", "Just over; worth investigating", "Looks fine, but rounding alone can hide up to 1 V"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Illustrative readings. Using the same meter at both points cancels much of the percentage error, because
          a meter that reads 1% high reads high at both ends. What it can&apos;t cancel is resolution: with whole-volt
          steps, each reading can be up to 0.5 V off from rounding alone, and on a 120 V circuit 1 V is almost a
          full percentage point of drop. The 117&apos;s tenth-of-a-volt display is what makes this test worth doing.
          For what high current does to a circuit, see{" "}
          <Link href="/multimeters/circuit-drawing-too-much-current" className={link}>
            circuit drawing too much current
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which to reach for first on a service call</h2>
        <Figure caption={<>A typical service call, and which tool each step suits.</>}>
          <FlowDiagram
            steps={[
              { label: "Is it live?", sub: "Either; 117 adds VoltAlert" },
              { label: "Ghost voltage?", sub: "117 LoZ mode" },
              { label: "Load current", sub: "T5-600 open jaw" },
              { label: "Capacitor or frequency", sub: "117 only" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          On a motor that trips its overload, the T5-600 gets you a running-current number in seconds without
          touching the wiring. Checking the run capacitor, a control transformer&apos;s secondary or a DC sensor
          supply needs the 117. On remodel work, where abandoned runs share boxes with live ones, the 117&apos;s LoZ
          position stops phantom readings from passing as live circuits. The T5-600&apos;s strengths are speed and
          survival: probes stored in the back and a 3 m drop rating suit a tool that rides in a pouch all day.
        </p>
        <div className="mt-4">
          <KeyIdea title="Averaging on drive circuits">
            On the output side of a variable-speed drive, or the input of a bank of LED drivers, the T5-600&apos;s
            averaging response can misstate current, while the 117 reads the true RMS value. The worked arithmetic
            is on our{" "}
            <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>
              Fluke 115 vs Klein MM400
            </Link>{" "}
            page; the 117 behaves like the 115 there. On resistive heaters and plain motors on utility power, the
            T5-600 is fine.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 or T5-600: which should you buy?</h2>
        <DataTable
          head={["You are…", "Better fit", "Why"]}
          rows={[
            ["Electrician buying one tool", "Fluke 117", "True RMS, LoZ, NCV, capacitance and DC current cover more jobs"],
            ["Motor and pump service tech", "Fluke T5-600", "Running current to 100 A without opening the circuit"],
            ["HVAC technician", "Both, or a clamp meter", "117 for capacitors and controls; T5-600 for compressor amps"],
            ["Remodel or service electrician", "Fluke 117", "LoZ sorts ghost voltage on shared and abandoned runs"],
            ["Industrial maintenance on drives", "Fluke 117", "Averaging AC response misreads distorted waveforms"],
            ["Apprentice wanting a tough first tester", "Fluke T5-600", "3 m drop rating, simple controls, stored probes"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want the 117&apos;s measurements plus a jaw that reads more than 100 A, a clamp meter is the usual
          partner; our{" "}
          <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
            clamp meter buying guide
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/fluke-117-vs-fluke-323" className={link}>
            Fluke 117 vs Fluke 323
          </Link>{" "}
          cover that route.
        </p>
      </section>

      <Callout title="Safety: both stop at CAT III 600V">
        The 117 and the T5-600 are rated CAT III 600V: fine for panels, feeders and branch circuits, not for the
        service drop, meter base or outdoor service entrance where CAT IV applies. Neither tester&apos;s beep or LED
        proves a circuit is dead; confirm with the probes on a known live source before and after. Treat any
        unexpected reading at a panel as a reason to stop and call a licensed electrician.
      </Callout>
    </>
  ),
  bottomLine:
    "The Fluke 117 is the instrument for measurements you'll compare against a limit, such as voltage drop, capacitor tolerance or drive current, thanks to 0.1 V resolution, True RMS and LoZ. The T5-600 is the faster, tougher tool for live checks and running amps up to 100A, and it pairs well with a 117 in the same pouch.",
  faqs: [
    {
      question: "Can the Fluke T5-600 read current on an extension cord?",
      answer:
        "Not on the cord as a whole. Fluke says the OpenJaw isn't for multi-conductor cords, because the hot and neutral currents cancel inside the fork. Use a line splitter that separates one conductor, or measure at a single wire in a panel or junction box. The jaw opening is 12.9 mm, enough for conductors up to 1/0 THHN.",
    },
    {
      question: "Can the Fluke 117 measure a 30 amp dryer circuit's current?",
      answer:
        "No. The 117 is rated for 10A continuous through its leads, with 20A allowed for 30 seconds, and it has to be wired in series, which on a 30 A circuit is neither practical nor wise. The T5-600 reads up to 100.0A AC with its fork around one hot conductor, so the dryer's running current is a quick check.",
    },
    {
      question: "Does the Fluke T5-600 warn you when voltage is present?",
      answer:
        "Yes, in a limited way. Fluke lists a volts LED that lights at 30 V AC, which gives a visual warning in a noisy or dim space. It isn't a substitute for reading the value, and like any indicator it can't prove a circuit is dead. The 117 has no indicator LED but does have VoltAlert non-contact detection.",
    },
    {
      question: "Which is better for chasing ghost voltage, the 117 or the T5-600?",
      answer:
        "The 117. Its AutoVolt position drops the input impedance to about 3 kΩ, which loads induced voltage on an open conductor down toward zero. Fluke lists no low-impedance input for the T5-600, so a phantom reading on a disconnected wire looks like a real one. On remodel work with abandoned runs, that difference saves time.",
    },
    {
      question: "Are the Fluke 117 and T5-600 covered by the same warranty?",
      answer:
        "No. Fluke gives the 117 three years and the T5-600 two years. Both run about 400 hours on a set of batteries by Fluke's figures, though the 117 uses one 9V cell and the T5-600 two AA cells.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 17B+ vs Fluke T5-600", href: "/multimeters/fluke-17b-plus-vs-fluke-t5-600" },
    { label: "Fluke 107 vs Fluke T5-600", href: "/multimeters/fluke-107-vs-fluke-t5-600" },
    { label: "Fluke 117 vs Fluke 323", href: "/multimeters/fluke-117-vs-fluke-323" },
    { label: "How to measure AC current with a clamp meter", href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
  ],
};

export default function Fluke117VsFlukeT5600Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
