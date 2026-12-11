// Specs per Fluke, checked 2026-10-26:
// - Fluke 101 product page (India): https://www.fluke.com/en-in/product/electrical-testing/digital-multimeters/fluke-101
//   DC V 6.000/60.00/600.0 V ±(0.5% + 3); AC V 600.0 mV to 600.0 V (40-500 Hz) ±(1.0% + 3), 600 mV ±(3.0% + 3);
//   resistance 400.0 Ω to 40.00 MΩ, ±(0.5% + 2) mid ranges, ±(1.5% + 3) on 40 MΩ; capacitance 50.00 nF to 1000 µF (no accuracy
//   stated); frequency 10 Hz to 100 kHz; diode and continuity with buzzer; 2 × AAA; 130 × 65 × 27 mm; 160 g; 1 m drop per
//   IEC 61010-1; CAT III 600 V; 1-year warranty; auto shutoff. The Pick also records a 6,000-count display, and that
//   capacitance limits differ between Fluke documents (100 µF / 1,000 µF).
// - Fluke T5-600 product page: https://www.fluke.com/en-us/product/electrical-testing/basic-testers/fluke-t5-600
//   AC V to 600 V, 1 V resolution, ±(1.5% + 2); DC V to 600 V, 1 V resolution, ±(1% + 1); auto AC/DC; AC current 100.0 A,
//   0.1 A resolution, ±(3% + 3), 50/60 Hz, 12.9 mm jaw opening, max 1/0 THHN; no DC current; resistance to 1000 Ω, 1 Ω
//   resolution, ±(1% + 2); continuity on below 25 Ω, off above 400 Ω; averaging AC response; 2 × AA, 400 h alkaline;
//   30.5 × 51 × 203 mm; 300 g; 3 m (10 ft) drop; CAT III 600 V; 2-year warranty; probe storage in the back.
// T5-600 low input impedance (no ghost voltages) per Fluke Q&A as cited on /multimeters/fluke-107-vs-fluke-t5-600.
// Rewritten 2026-12-11 around property-maintenance use; heater, element, thermistor and outlet values are illustrative,
// and accuracy figures are arithmetic on the published specs above.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, MeterReadout } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MIXED_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-101-vs-fluke-t5-600";

export const metadata = buildMetadata({
  title: "Fluke 101 vs Fluke T5-600",
  description:
    "Fluke 101 vs Fluke T5-600 for property maintenance: 100A open-jaw current and a 3 m drop rating, or 0.01 V battery checks and 40 MΩ sensor readings.",
  image: picks.find((p) => p.name === "Fluke 101")!.image,
  path: "/multimeters/fluke-101-vs-fluke-t5-600",
});

const link = "text-accent hover:underline";

/** Why only one of the two can read current: two jacks on the 101, a magnetic sensing fork on the T5-600. */
function CurrentPathDiagram() {
  return (
    <svg
      viewBox="0 0 340 190"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: the Fluke 101 has only COM and volts-ohms input jacks, so there is no path for current to flow through the meter; the Fluke T5-600's OpenJaw fork slips over one conductor and senses the magnetic field that AC current creates around it, without breaking the circuit"
    >
      <text x="80" y="16" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">Fluke 101</text>
      <rect x="35" y="26" width="90" height="120" rx="12" className="fill-surface stroke-border" strokeWidth="1.4" />
      <rect x="47" y="38" width="66" height="34" rx="4" className="fill-accent/10 stroke-border" strokeWidth="1" />
      <text x="80" y="60" fontSize="11" textAnchor="middle" className="fill-foreground">V · Ω · Hz</text>
      <circle cx="60" cy="122" r="8" className="fill-foreground" />
      <circle cx="100" cy="122" r="8" className="fill-[#e5484d]" />
      <text x="60" y="140" fontSize="8" textAnchor="middle" className="fill-muted">COM</text>
      <text x="100" y="140" fontSize="8" textAnchor="middle" className="fill-muted">VΩ</text>
      <text x="80" y="162" fontSize="9" textAnchor="middle" className="fill-muted">two jacks, no amps input:</text>
      <text x="80" y="174" fontSize="9" textAnchor="middle" className="fill-muted">current can&apos;t be measured</text>

      <text x="250" y="16" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">Fluke T5-600 OpenJaw</text>
      <line x1="250" y1="26" x2="250" y2="176" className="stroke-accent" strokeWidth="4" strokeLinecap="round" />
      <text x="258" y="36" fontSize="8.5" className="fill-accent">one conductor</text>
      {[16, 26, 36].map((r) => (
        <ellipse key={r} cx="250" cy="96" rx={r + 10} ry={r / 2.6} className="fill-none stroke-muted" strokeWidth="1" strokeDasharray="3 3" />
      ))}
      <path d="M205 80 H236 M205 112 H236 M205 80 V112" className="fill-none stroke-foreground" strokeWidth="5" strokeLinecap="round" />
      <text x="200" y="130" fontSize="8.5" textAnchor="end" className="fill-muted">open fork,</text>
      <text x="200" y="141" fontSize="8.5" textAnchor="end" className="fill-muted">12.9 mm gap</text>
      <text x="300" y="100" fontSize="8.5" textAnchor="middle" className="fill-muted">magnetic</text>
      <text x="300" y="111" fontSize="8.5" textAnchor="middle" className="fill-muted">field</text>
      <text x="250" y="186" fontSize="8.5" textAnchor="middle" className="fill-muted">AC only, to 100 A; circuit stays closed</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MIXED_TOPICS,
  category: "multimeters",
  heading: "Fluke 101 vs Fluke T5-600",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For a property maintenance kit, the Fluke T5-600 is the first tool to buy: it reads outlet voltage with automatic AC/DC selection, shows a circuit's load current through its open jaw up to 100A, and survives a 3 m drop. The Fluke 101 can't measure current at all, but it reads small batteries, thermostat sensors and capacitors with far finer resolution, so it is the better second tool once the T5-600 is in the bag.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 101")!,
    imageAlt: "Fluke 101 compact digital multimeter, front view",
    chooseIf: [
      "You check smoke-alarm, remote and thermostat batteries, where 0.01 V steps matter",
      "You test thermistors and sensors above 1,000 Ω, beyond the T5-600's resistance range",
      "You want capacitance and frequency for a unit's HVAC capacitor or a backup generator",
      "You want the smaller, lighter tool: 160 g against 300 g",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke T5-600")!,
    imageAlt: "Fluke T5-600 electrical tester with OpenJaw current fork, front view",
    chooseIf: [
      "Tenants report tripping breakers and you need to see the load current",
      "You sweep outlets and hardwired fixtures on every unit turnover",
      "You work in older buildings where unused runs can show induced voltage",
      "You drop tools from ladders and want a 3 m drop rating and a two-year warranty",
    ],
  },
  extraSpecs: [
    { label: "Instrument type", a: "Basic digital multimeter", b: "Electrical tester" },
    { label: "Current", a: "None", b: "To 100.0A AC via open jaw, ±(3% + 3)" },
    { label: "Voltage", a: "To 600V AC/DC, 0.001 V best resolution", b: "To 600V AC/DC, 1 V resolution, automatic AC/DC" },
    { label: "AC volts accuracy", a: "±(1.0% + 3), 40–500 Hz", b: "±(1.5% + 2)" },
    { label: "Resistance", a: "To 40 MΩ", b: "To 1,000 Ω, 1 Ω resolution" },
    { label: "Capacitance", a: "Yes (Fluke lists 100 µF and 1,000 µF in different documents)", b: "No" },
    { label: "Frequency / duty cycle", a: "To 100 kHz; 1–99%", b: "No" },
    { label: "Diode test", a: "Yes", b: "Not listed" },
    { label: "AC response", a: "Not stated as True RMS", b: "Averaging" },
    { label: "Battery", a: "2 × AAA", b: "2 × AA, 400 h alkaline" },
    { label: "Weight", a: "160 g", b: "300 g" },
    { label: "Drop rating", a: "1 m", b: "3 m (10 ft)" },
    { label: "Warranty", a: "1 year", b: "2 years" },
    { label: "US availability", a: "Import listings only", b: "Sold on fluke.com US" },
  ],
  differences: [
    "Current: the T5-600 reads up to 100.0A AC through its 12.9 mm open jaw at ±(3% + 3); the 101 has two jacks and no current function.",
    "Voltage resolution: the 101 shows 0.01 V on a 9 V battery and 0.1 V at the outlet; the T5-600 shows whole volts on every reading.",
    "Resistance: the 101 reads to 40 MΩ; the T5-600 stops at 1,000 Ω with 1 Ω steps.",
    "Extras: only the 101 measures capacitance, frequency and duty cycle and has a diode test.",
    "Safety rating: identical, CAT III 600V on both; neither is True RMS.",
    "Build and support: the T5-600 is rated for a 3 m drop, carries two years and is sold by Fluke US; the 101 is rated for 1 m, carries one year and reaches the US as an import.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The unit-turnover checklist, tool by tool</h2>
        <p className="text-muted leading-7 mb-4">
          Between tenants, a maintenance tech typically confirms every outlet is live, checks hardwired fixtures and
          appliances, replaces batteries and follows up on any complaint about tripping. Here is how the two tools
          split that list.
        </p>
        <DataTable
          head={["Turnover task", "Fluke 101", "Fluke T5-600"]}
          rows={[
            ["Outlet and fixture voltage", "Yes, 0.1 V steps", "Yes, whole volts, automatic AC/DC"],
            ["Load current on a tripping circuit", "No", "Yes, to 100A AC through the jaw"],
            ["Smoke-alarm and remote batteries", "Yes, 0.01 V steps on a 9 V cell", "Reads to the nearest volt only"],
            ["Water heater element", "Yes, 0.1 Ω steps", "Yes, 1 Ω steps"],
            ["Thermostat or appliance thermistor", "Yes, to 40 MΩ", "Only if under 1,000 Ω"],
            ["HVAC run capacitor", "Yes, see the range caveat", "No"],
            ["Unused cable showing a phantom reading", "Fluke lists no low-impedance mode", "Low input impedance per Fluke"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The T5-600 owns the electrical-complaint side of the list. The 101 owns the small-signal side, which
          turns out to be most of the battery and sensor work in an apartment.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: a breaker that trips when the heater runs</h2>
        <p className="text-muted leading-7 mb-4">
          Take an illustrative 1,500 W space heater on a 120 V, 15 A circuit. Current is P ÷ V = 12.5 A, already 83% of
          the breaker rating before anything else on the circuit switches on. Measuring the real figure is the
          T5-600&apos;s job: the fork slips around one conductor and the circuit stays closed.
        </p>
        <Figure caption={<>Two jacks on the 101, a magnetic sensing fork on the T5-600: only one of them can see load current.</>}>
          <CurrentPathDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          On that 12.5 A load the T5-600&apos;s ±(3% + 3) spec works out to 0.375 A plus three 0.1 A counts, about
          ±0.7 A. That is ample for telling a 12 A load from an 18 A fault. The catch is access: the fork must go around
          a single conductor, not a cord, because the hot and neutral currents cancel. In practice that means a line
          splitter accessory, or the hot wire at the panel, which is work for a licensed electrician in many places. See{" "}
          <Link href="/multimeters/why-does-a-circuit-breaker-keep-tripping" className={link}>
            why a circuit breaker keeps tripping
          </Link>{" "}
          for the wider diagnosis.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: elements, sensors and batteries</h2>
        <p className="text-muted leading-7 mb-4">
          An electric water heater element rated 4,500 W at 240 V should read about 240² ÷ 4,500 = 12.8 Ω cold
          (illustrative rating; use the one stamped on the element). Both tools can read it with power off, but with
          different precision.
        </p>
        <Figure
          caption={
            <>
              Worked arithmetic on each published resistance spec for an illustrative 12.8 Ω element, ± ohms. The 101 uses
              its 400.0 Ω range; the T5-600 its 1,000 Ω range with 1 Ω steps.
            </>
          }
        >
          <BarChart
            items={[
              { label: "Fluke 101, ±(0.5% + 3)", value: 0.36, display: "±0.36 Ω", highlight: true },
              { label: "T5-600, ±(1% + 2)", value: 2.1, display: "±2.1 Ω" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Either tool separates an open element (OL) from a good one. The difference shows on sensors. A thermistor
          rated, say, 10 kΩ at room temperature (illustrative) is ten times the T5-600&apos;s top resistance figure, so
          it reads over range. The 101 reads it on its 40.00 kΩ range with room to spare.
        </p>
        <p className="text-muted leading-7">
          Batteries are the other daily task. A 9 V smoke-alarm cell lands on the 101&apos;s 60.00 V range, so it shows
          two decimal places; the T5-600 shows &quot;9&quot; whether the cell is fresh or tired, with ±(1% + 1) on top. For
          battery health the 101 is the useful tool.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Outlet checks: resolution against ruggedness</h2>
        <p className="text-muted leading-7 mb-4">
          At a 120 V outlet the 101 reads to 0.1 V with ±(1.0% + 3), roughly ±1.5 V. The T5-600 reads whole volts with
          ±(1.5% + 2), roughly ±3.8 V. For a live-or-dead check both are fine, and the T5-600 picks AC or DC on its own,
          so a tech can&apos;t leave it on the wrong function.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Figure caption={<>Illustrative only: a receptacle on the 101&apos;s 600.0 V range.</>}>
            <MeterReadout value="121.4" unit="V AC" mode="600.0 V range" />
          </Figure>
          <Figure caption={<>Illustrative only: the same receptacle on the T5-600.</>}>
            <MeterReadout value="121" unit="V AC" mode="auto AC/DC" />
          </Figure>
        </div>
        <div className="mt-4">
          <KeyIdea title="Phantom voltage in older buildings">
            A disconnected run sharing a conduit with live wires can pick up induced voltage that a high-impedance meter
            displays. Fluke&apos;s Q&amp;A says the T5-600&apos;s low input impedance shouldn&apos;t show these ghost readings.
            Fluke lists no low-impedance mode for the 101, so confirm a surprising reading with the T5-600 or a load.
            See{" "}
            <Link href="/multimeters/how-to-test-an-outlet-with-a-multimeter" className={link}>
              how to test an outlet
            </Link>
            .
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 101 vs T5-600: which should you buy?</h2>
        <DataTable
          head={["Who you are", "Better fit", "Deciding spec"]}
          rows={[
            ["Maintenance tech, one tool for unit turnovers", "T5-600", "Load current, auto AC/DC, 3 m drop"],
            ["Landlord who handles tripping-breaker calls", "T5-600", "100A AC open jaw, circuit stays closed"],
            ["Tech who also swaps thermostats and sensors", "101", "Resistance to 40 MΩ, not 1,000 Ω"],
            ["Battery and small-electronics checks", "101", "0.01 V steps on a 9 V cell"],
            ["HVAC capacitor checks in rental units", "101", "Capacitance; the T5-600 has none"],
            ["Two-tool kit", "Both", "They overlap only on voltage and continuity"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want current and fine resolution in one pocket-size meter instead, the{" "}
          <Link href="/multimeters/fluke-107-vs-fluke-t5-600" className={link}>
            Fluke 107 vs T5-600
          </Link>{" "}
          comparison covers that option, and the{" "}
          <Link href="/multimeters/fluke-101-review" className={link}>
            Fluke 101 review
          </Link>{" "}
          explains the import listing in more detail.
        </p>
      </section>

      <Callout title="Safety: know where maintenance work ends">
        Both tools are rated CAT III 600V, which covers receptacles, fixtures and branch circuits. Removing a panel
        cover to clamp a conductor exposes live bus bars; leave that to a licensed electrician unless you are qualified.
        Before calling a circuit dead, check the tester on a known live outlet, test the circuit, then check the live
        outlet again. Never clamp across a cord and treat the reading as the load.
      </Callout>
    </>
  ),
  bottomLine:
    "Buy the T5-600 first if your work is electrical complaints and turnover checks: load current through the jaw, automatic AC/DC and a 3 m drop rating suit maintenance rounds. Add the 101, or choose it alone, if your days are mostly batteries, thermostats and sensors, where its 0.01 V steps and 40 MΩ resistance range beat the T5-600's whole volts and 1,000 Ω limit.",
  faqs: [
    {
      question: "Can the Fluke T5-600 check a 9-volt smoke-alarm battery?",
      answer:
        "It will show that the battery has voltage, but not how healthy it is. The T5-600 resolves DC to 1 V with ±(1% + 1), so a fresh and a tired 9 V cell can both read 9. The Fluke 101 reads the same battery on its 60.00 V range with 0.01 V steps, which is what a battery check needs.",
    },
    {
      question: "Can the Fluke T5-600 read a thermostat sensor's resistance?",
      answer:
        "Only if the sensor is under 1,000 Ω, which is the top of the T5-600's resistance range. Many thermistors are rated in kilohms and read over range. The Fluke 101 measures resistance to 40.00 MΩ with ±(0.5% + 2) on its middle ranges, so it handles sensors, as long as the circuit is powered off first.",
    },
    {
      question: "Can I clamp the T5-600 around an extension cord to see a heater's current?",
      answer:
        "No. A cord carries the hot and neutral currents in opposite directions, so their magnetic fields cancel and the reading is near zero. The open jaw must surround one conductor. A line-splitter accessory separates the conductors for a plug-in load; otherwise clamp a single wire where it is safely accessible.",
    },
    {
      question: "Why does the Fluke 101 show 121.4 V when the T5-600 shows 121?",
      answer:
        "The T5-600 displays voltage in whole volts, while the 101's 600.0 V range shows one decimal place. Both readings can be correct. Fluke specifies ±(1.0% + 3) for the 101's AC volts and ±(1.5% + 2) for the T5-600, so at 120 V the readings can differ by a few volts and still be within spec.",
    },
    {
      question: "Which is better for a landlord's toolbox, the Fluke 101 or the T5-600?",
      answer:
        "The T5-600 for most landlords, because the calls that cost money are electrical: tripping breakers, dead outlets and appliances that won't heat. It reads current without opening a circuit and has a two-year warranty from Fluke US. The 101 is the better buy only if your jobs are mainly batteries, sensors and small electronics.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 101 review", href: "/multimeters/fluke-101-review" },
    { label: "Fluke 107 vs Fluke T5-600", href: "/multimeters/fluke-107-vs-fluke-t5-600" },
    { label: "Fluke T5-600 vs Fluke 323", href: "/multimeters/fluke-t5-600-vs-fluke-323" },
    { label: "Fluke 106 vs Fluke 101", href: "/multimeters/fluke-106-vs-fluke-101" },
    { label: "Why does a circuit breaker keep tripping?", href: "/multimeters/why-does-a-circuit-breaker-keep-tripping" },
    { label: "How to test an outlet with a multimeter", href: "/multimeters/how-to-test-an-outlet-with-a-multimeter" },
  ],
};

export default function Fluke101VsFlukeT5600Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
