// Fluke 15B+ per https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-15b-plus (checked
// 2026-10-26): 4,000 counts, 3 updates/s, backlit; DC V 4.000/40.00/400.0/1000 V ±(0.5% + 3); AC V 40-500 Hz ±(1.0% + 3);
// 400.0 mV ranges; current 400.0 µA, 4000 µA, 40.00 mA, 400.0 mA, 4.000 A, 10.00 A, all ±(1.5% + 3), AC 40-400 Hz;
// resistance 400.0 Ω to 40.00 MΩ; capacitance 40.00 nF to 1000 µF; diode 2.000 V; input >10 MΩ, <100 pF; fuses 440 mA and
// 11 A, both 1000 V fast; 2 × AA, 500 h minimum; 183 × 91 × 49.5 mm; 455 g; IP40; CAT III 600V, 1000 V maximum terminal to
// earth. CAT II 1000V per the 15B+/17B+ datasheet (as on the Pick).
// Fluke 15B+/17B+/18B+ users manual (copy at https://techno.my/cdn/shop/files/15B__17B__18B.pdf): continuity beeper below
// 70 Ω; µA/mA jack for current to 400 mA; warranty 1 year.
// Fluke T5-600 per https://www.fluke.com/en-us/product/electrical-testing/basic-testers/fluke-t5-600 (as cited on
// /multimeters/fluke-107-vs-fluke-t5-600, checked 2026-10-26): AC V to 600 V, 1 V resolution; DC V to 600 V ±(1% + 1);
// automatic AC/DC; AC current to 100.0 A, 0.1 A resolution, ±(3% + 3), 50/60 Hz; no DC current; resistance to 1000 Ω;
// continuity beeps below 25 Ω; averaging AC response; CAT III 600V; 2 × AA, 400 h alkaline; 300 g; 3 m drop; jaw opening
// 12.9 mm, max 1/0 THHN; not for multi-conductor cords (currents cancel); 2-year warranty.
// T5-600 low input impedance and continuity beeper off above 400 Ω per Fluke as cited on /multimeters/fluke-107-vs-fluke-t5-600
// and /multimeters/fluke-101-vs-fluke-t5-600. Rewritten 2026-12-11 around apprentice electricians; load, loop and winding
// values are illustrative and accuracy figures are arithmetic on the published specs.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-15b-plus-vs-fluke-t5-600";

export const metadata = buildMetadata({
  title: "Fluke 15B+ vs Fluke T5-600",
  description:
    "Fluke 15B+ vs Fluke T5-600 for apprentice electricians: a 100A open-jaw tester for branch circuits, or a multimeter for 4–20 mA loops, coils and windings.",
  image: picks.find((p) => p.name === "Fluke 15B+")!.image,
  path: "/multimeters/fluke-15b-plus-vs-fluke-t5-600",
});

const link = "text-accent hover:underline";

/** Why the T5-600's jaw must go around one conductor: in a cord, hot and neutral fields cancel. */
function CordCancellationDiagram() {
  const jaw = (cx: number) => (
    <path d={`M${cx - 30} 108 V62 a30 30 0 0 1 60 0 V108`} className="fill-none stroke-accent" strokeWidth="5" strokeLinecap="round" />
  );
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Two jaw placements. Left: the T5-600 jaw around a whole two-wire cord, where the outgoing current in the hot wire and the returning current in the neutral are equal and opposite, so their magnetic fields cancel and the reading is about zero. Right: the jaw around the hot conductor alone, where the field is not canceled and the tester reads the load current."
    >
      <text x="85" y="16" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">Jaw around the whole cord</text>
      {jaw(85)}
      <rect x="62" y="56" width="46" height="26" rx="13" className="fill-surface stroke-border" strokeWidth="1.2" />
      <circle cx="75" cy="69" r="7" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="75" y="72.5" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">•</text>
      <circle cx="95" cy="69" r="7" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="95" y="72.5" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">×</text>
      <text x="85" y="128" fontSize="9" textAnchor="middle" className="fill-muted">Hot out (•), neutral back (×)</text>
      <text x="85" y="142" fontSize="9" textAnchor="middle" className="fill-muted">Equal and opposite fields cancel</text>
      <text x="85" y="166" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">Reads ≈ 0 A</text>

      <line x1="170" y1="10" x2="170" y2="190" className="stroke-border" strokeWidth="1" strokeDasharray="4 3" />

      <text x="255" y="16" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">Jaw around one conductor</text>
      {jaw(255)}
      <circle cx="255" cy="69" r="7" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="255" y="72.5" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">•</text>
      {[14, 20].map((r) => (
        <circle key={r} cx="255" cy="69" r={r} className="fill-none stroke-muted" strokeWidth="0.8" strokeDasharray="2 3" />
      ))}
      <circle cx="315" cy="90" r="7" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="315" y="93.5" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">×</text>
      <text x="315" y="110" fontSize="8.5" textAnchor="middle" className="fill-muted">neutral outside</text>
      <text x="255" y="128" fontSize="9" textAnchor="middle" className="fill-muted">Only the hot conductor inside</text>
      <text x="255" y="142" fontSize="9" textAnchor="middle" className="fill-muted">Its field is sensed in full</text>
      <text x="255" y="166" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-accent">Reads load current</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 15B+ vs Fluke T5-600",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For an apprentice electrician, the Fluke T5-600 is the tool for day-to-day building wiring: automatic AC/DC voltage, load current to 100A through its open jaw, and a 3 m drop rating. The Fluke 15B+ is the tool for the control side of the trade, where 4–20 mA loops, coil and winding resistance, and readings finer than one volt or one ohm matter. Most apprentices need the T5-600 first and a multimeter like the 15B+ once controls work starts.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 15B+")!,
    imageAlt: "Fluke 15B+ digital multimeter, front view",
    chooseIf: [
      "You are moving into controls and need to read 4–20 mA loops on a 40.00 mA range",
      "You check motor windings and coils, where 0.1 Ω steps and resistance to 40 MΩ matter",
      "You read 24 V control circuits and want 0.01 V resolution rather than whole volts",
      "You want capacitance and a diode test for HVAC and control-board work",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke T5-600")!,
    imageAlt: "Fluke T5-600 electrical tester with OpenJaw current fork, front view",
    chooseIf: [
      "You spend your days on receptacles, lighting and branch circuits in new construction or service work",
      "You need branch-circuit load current without opening the circuit, up to 100A AC",
      "You want a tester that picks AC or DC on its own, so the dial can't be left on the wrong function",
      "Your tools fall off ladders: Fluke rates the T5-600 for a 3 m drop",
    ],
  },
  extraSpecs: [
    { label: "Instrument type", a: "Digital multimeter", b: "Electrical tester" },
    { label: "Display", a: "4,000 counts, backlit", b: "Digital LCD (count not stated)" },
    { label: "Voltage", a: "To 1000V AC/DC", b: "To 600V AC/DC" },
    { label: "Current", a: "µA, mA and A ranges to 10A, AC/DC", b: "To 100A AC only" },
    { label: "Current resolution", a: "0.1 µA on the 400.0 µA range", b: "0.1 A" },
    { label: "Current accuracy", a: "±(1.5% + 3), AC 40–400 Hz", b: "±(3% + 3), 50/60 Hz" },
    { label: "Resistance", a: "To 40 MΩ", b: "To 1,000 Ω" },
    { label: "Capacitance", a: "40 nF to 1,000 µF", b: "No" },
    { label: "Continuity", a: "Beeper below 70 Ω", b: "Beeper below 25 Ω" },
    { label: "Current fuses", a: "440 mA and 11 A, 1000 V", b: "None needed for the jaw" },
    { label: "Weight", a: "455 g", b: "300 g" },
    { label: "Battery", a: "2 × AA, 500 hours minimum", b: "2 × AA, about 400 hours alkaline" },
    { label: "Warranty", a: "1 year (Fluke manual)", b: "2 years" },
  ],
  differences: [
    "Current method: the T5-600 reads to 100.0A AC around one conductor at ±(3% + 3); the 15B+ reads 400.0 µA to 10.00 A AC or DC with its leads in series.",
    "Small current: only the 15B+ reads milliamps, including a 40.00 mA range with 0.01 mA steps for 4–20 mA loops.",
    "Resistance: the 15B+ reads 400.0 Ω to 40.00 MΩ; the T5-600 tops out at 1,000 Ω in 1 Ω increments.",
    "Voltage: the T5-600 selects AC or DC automatically and shows whole volts; the 15B+ uses a dial and reads to 0.001 V on its lowest range.",
    "Safety rating: CAT III 600V on both; the 15B+'s 1000 V reading applies to CAT II locations only.",
    "Build: the T5-600 is 300 g, rated for a 3 m drop and warrantied for two years; the 15B+ is 455 g with one year in its manual and no drop rating stated.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">An apprentice&apos;s week, split by tool</h2>
        <p className="text-muted leading-7 mb-4">
          Early in an apprenticeship most of the work is rough-in, trim-out and service calls on 120 V and 240 V
          branch circuits. Later come motor circuits, HVAC equipment and control panels. The T5-600 is shaped for the
          first stage and the 15B+ for the second, and the table shows where each runs out.
        </p>
        <DataTable
          head={["Task", "Fluke 15B+", "Fluke T5-600"]}
          rows={[
            ["Is this receptacle live, and is it AC or DC?", "Yes, set the dial first", "Yes, selects AC/DC itself"],
            ["Load on a 20 A branch circuit", "No: 10 A in series only", "Yes, jaw around one conductor"],
            ["Continuity of a new home run", "Beeps below 70 Ω", "Beeps below 25 Ω"],
            ["24 V thermostat or doorbell transformer", "0.01 V steps", "Whole volts"],
            ["Motor winding resistance of a few ohms", "0.1 Ω steps", "1 Ω steps"],
            ["Contactor coil above 1,000 Ω", "Yes, to 40 MΩ", "Over range"],
            ["4–20 mA transmitter loop", "Yes, 40.00 mA range", "No"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Branch-circuit load: the T5-600&apos;s job</h2>
        <p className="text-muted leading-7 mb-4">
          Say a condenser on a 30 A circuit is suspected of overloading it. With the panel cover off under a
          journeyman&apos;s supervision, the T5-600&apos;s fork goes around the single hot conductor; its 12.9 mm opening
          takes conductors up to 1/0 THHN. An illustrative reading of 24.0 A carries ±(3% + 3 counts): 0.72 A plus
          0.3 A, about ±1.0 A, which is plenty to compare against the nameplate.
        </p>
        <p className="text-muted leading-7 mb-4">
          The 15B+ can&apos;t do this job sensibly. Its 10.00 A range is fused at 11 A, and reading current with test
          leads means breaking the circuit and carrying the full load through the meter. Clamp the whole cord or cable
          with the T5-600 and the reading is wrong for a different reason, shown below.
        </p>
        <Figure caption={<>The jaw must surround one conductor; around a cable, opposing currents cancel.</>}>
          <CordCancellationDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Controls work: the 15B+&apos;s job</h2>
        <h3 className="text-lg font-semibold mb-2">Reading a 4–20 mA loop</h3>
        <p className="text-muted leading-7 mb-4">
          Industrial sensors often report on a 4–20 mA loop, where 4 mA means 0% of the measured range and 20 mA
          means 100%. Break the loop at a terminal and put the 15B+ in series on its 40.00 mA range. An illustrative
          12.00 mA reading means 50%, and Fluke&apos;s ±(1.5% + 3) spec works out to 0.18 + 0.03, about ±0.21 mA, or
          roughly ±1.3% of the 16 mA span. The T5-600 has no milliamp function, and its jaw resolves only 0.1 A. See{" "}
          <Link href="/multimeters/best-multimeters-for-4-20ma-loop-testing" className={link}>
            multimeters for 4–20 mA loop testing
          </Link>{" "}
          for meters built around this job.
        </p>
        <h3 className="text-lg font-semibold mb-2">Checking a motor winding</h3>
        <p className="text-muted leading-7 mb-4">
          With the motor locked out, winding resistance is a few ohms at most on many small motors, and the reading
          that matters is whether one winding differs from the others. On the 15B+&apos;s 400.0 Ω range an illustrative
          2.4 Ω winding carries ±(0.5% + 3 counts), about ±0.31 Ω. The T5-600 shows whole ohms with ±(1% + 2), about
          ±2 Ω, so a healthy and a damaged winding can show the same number.
        </p>
        <Figure
          caption={
            <>
              Worked arithmetic on each published spec, not a measurement: uncertainty on an illustrative 2.4 Ω winding,
              in ohms.
            </>
          }
        >
          <BarChart
            items={[
              { label: "15B+, 400.0 Ω range", value: 0.31, display: "±0.31 Ω", highlight: true },
              { label: "T5-600, 1 Ω steps", value: 2.02, display: "±2.0 Ω" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Coils go the other way. Some relay and contactor coils measure above 1,000 Ω, beyond the T5-600&apos;s range,
          and the 15B+ reads them on its kilohm ranges. It also has capacitance to 1,000 µF and a diode test, which an
          apprentice meets on HVAC equipment and control boards.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Ghost voltage and the dial</h2>
        <p className="text-muted leading-7 mb-4">
          On a jobsite full of unterminated runs, induced voltage is a daily nuisance. Fluke&apos;s Q&amp;A describes the
          T5-600 as low input impedance, which shouldn&apos;t show these ghost readings. The 15B+ has a high input
          impedance above 10 MΩ, which is right for electronics but can display a sizable voltage on a dead conductor that
          shares a conduit with live ones. Confirm with the T5-600 before deciding a run is live.
        </p>
        <KeyIdea title="Neither is True RMS">
          Fluke describes the T5-600&apos;s AC response as averaging and makes no True RMS claim for the 15B+. On LED
          drivers, VFDs and electronic ballasts both can misread current or voltage. When that work starts, look at a
          True RMS meter; our{" "}
          <Link href="/multimeters/best-multimeter-for-electricians" className={link}>
            best multimeter for electricians
          </Link>{" "}
          guide covers the step up.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 15B+ vs T5-600 for apprentices: which should you buy?</h2>
        <DataTable
          head={["Where you are", "Better fit", "Deciding spec"]}
          rows={[
            ["First-year apprentice on residential work", "T5-600", "Auto AC/DC, 100A jaw, 3 m drop"],
            ["Service calls on tripping circuits", "T5-600", "Load current without opening the circuit"],
            ["Controls or instrumentation coursework", "15B+", "40.00 mA range for 4–20 mA loops"],
            ["Motor and HVAC equipment checks", "15B+", "0.1 Ω steps, capacitance, diode test"],
            ["Low-voltage and thermostat wiring", "15B+", "0.01 V steps on 24 V"],
            ["One tool on the belt, every day", "T5-600", "Probes store in the back; two-year warranty"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For other first tools at this level, see our{" "}
          <Link href="/multimeters/best-multimeters-for-electricians-under-100" className={link}>
            budget multimeters for electricians
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/best-clamp-meter-for-electricians" className={link}>
            best clamp meter for electricians
          </Link>{" "}
          guides, or the{" "}
          <Link href="/multimeters/fluke-t5-600-vs-fluke-323" className={link}>
            Fluke T5-600 vs 323
          </Link>{" "}
          comparison if you want a True RMS clamp instead.
        </p>
      </section>

      <Callout title="Safety: work inside the panel only with supervision">
        Clamping a conductor inside a live panel puts your hands near exposed bus bars and breaker terminals. Do it
        only where your apprenticeship rules allow and under a qualified electrician&apos;s supervision, with the PPE your
        employer requires. Both tools are rated CAT III 600V, which doesn&apos;t cover the service entrance or meter base.
        Lock out motors before any winding or coil resistance check.
      </Callout>
    </>
  ),
  bottomLine:
    "Start with the T5-600 if you are an apprentice on residential or light commercial wiring: automatic AC/DC, open-jaw current to 100A and a body Fluke rates for a 3 m fall fit daily work. Add the 15B+ when controls, motors and low-voltage systems arrive, because its milliamp ranges, 0.1 Ω resistance steps and 0.01 V readings do what the T5-600 can't.",
  faqs: [
    {
      question: "Should a first-year apprentice electrician buy the T5-600 or the 15B+?",
      answer:
        "Usually the T5-600. Early apprenticeship work is mostly receptacles, lighting and branch circuits, and the T5-600 checks voltage without dial errors, reads load current through its jaw and is rated for a 3 m drop. The 15B+ becomes useful when controls, motors and low-voltage systems enter your coursework.",
    },
    {
      question: "Can the Fluke 15B+ troubleshoot a 4–20 mA loop?",
      answer:
        "Yes, as a series current reader. Its 40.00 mA range shows 0.01 mA steps, and Fluke's ±(1.5% + 3) spec gives about ±0.21 mA at 12 mA. It can't source or simulate loop current, which dedicated loop calibrators do. The T5-600 has no milliamp function, so it can't read a loop at all.",
    },
    {
      question: "Why does the T5-600 beep below 25 Ω and the 15B+ below 70 Ω?",
      answer:
        "Each maker sets its own continuity threshold. Fluke's T5-600 page says the beeper comes on below 25 Ω and turns off above 400 Ω, and the 15B+/17B+ manual gives below 70 Ω. Both will beep on a sound conductor; use the ohms reading rather than the beep when you need to judge a marginal connection.",
    },
    {
      question: "Can the Fluke T5-600 check a motor winding?",
      answer:
        "Only for a gross fault such as an open winding. Its resistance function resolves 1 Ω with ±(1% + 2), so a few-ohm winding reads with about ±2 Ω of uncertainty, enough to hide an imbalance between windings. The 15B+ reads the same winding with 0.1 Ω steps. Lock the motor out before either check.",
    },
    {
      question: "Is the 15B+'s 10 A range useful on building circuits?",
      answer:
        "Rarely. Most branch circuits are rated 15 A or more, and reading current with test leads means opening the circuit and passing the load through the meter's 11 A fuse. On building wiring an open-jaw or clamp reading is safer and faster. The 15B+'s current ranges earn their place on control and electronics work.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 15B+ review", href: "/multimeters/fluke-15b-plus-review" },
    { label: "Fluke T5-600 vs Fluke 323", href: "/multimeters/fluke-t5-600-vs-fluke-323" },
    { label: "Fluke 17B+ vs Fluke T5-600", href: "/multimeters/fluke-17b-plus-vs-fluke-t5-600" },
    { label: "Fluke 117 vs Fluke T5-600", href: "/multimeters/fluke-117-vs-fluke-t5-600" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
    { label: "Best multimeters for 4-20 mA loop testing", href: "/multimeters/best-multimeters-for-4-20ma-loop-testing" },
  ],
};

export default function Fluke15bPlusVsFlukeT5600Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
