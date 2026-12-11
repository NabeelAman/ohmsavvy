// Fluke 106 per https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-106 (checked 2026-10-26):
// DC V 6/60/600 V +/-(0.5%+3), 0.001 V best resolution; AC V 40-500 Hz +/-(1.0%+3); AC/DC current 4.000 A and 10.00 A,
// +/-(1.5%+3), AC 40-200 Hz; resistance 400.0 ohm to 40.00 Mohm; capacitance 50 nF to 1000 uF, +/-(2%+5) to +/-(5%+5);
// input >10 Mohm; 6000 counts, 3 updates/s; CAT III 600 V; 2 x AAA, 200 h minimum; 11 A 1000 V fuse; 142 x 69 x 28 mm;
// 200 g; IP40; overview says True RMS "isn't needed". Two-year warranty per the Pick and sibling pages.
// Fluke T5-600 per https://www.fluke.com/en-us/product/electrical-testing/basic-testers/fluke-t5-600 (checked 2026-10-26):
// AC V to 600 V, 1 V resolution, +/-(1.5%+2); DC V to 600 V, +/-(1%+1); automatic AC/DC; AC current to 100.0 A, 0.1 A
// resolution, +/-(3%+3), 50/60 Hz; no DC current (Fluke Q&A); resistance to 1000 ohm, 1 ohm resolution, +/-(1%+2);
// continuity beeper on below 25 ohm, off above 400 ohm; averaging AC response; low input impedance (Fluke Q&A);
// CAT III 600 V; 2 x AA, 400 h alkaline; 30.5 x 51 x 203 mm; 300 g; 3 m drop; jaw opening 12.9 mm, max 1/0 THHN;
// 2-year warranty.
// Rewritten 2026-12-11 around home-workshop use. Machine currents, charger and cord values are illustrative; cord resistance
// uses standard copper wire-table values (about 4.0 / 2.5 / 1.6 Ω per 1,000 ft for 16 / 14 / 12 AWG). Accuracy figures are spec arithmetic.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-106-vs-fluke-t5-600";

export const metadata = buildMetadata({
  title: "Fluke 106 vs Fluke T5-600",
  description:
    "Fluke 106 vs Fluke T5-600 for a home workshop: 100A open-jaw current for saws and compressors, or DC current and capacitance for chargers and motor caps.",
  image: picks.find((p) => p.name === "Fluke 106")!.image,
  path: "/multimeters/fluke-106-vs-fluke-t5-600",
});

const link = "text-accent hover:underline";

/** Series measurement (106: the load current flows through the meter) against the T5-600's open jaw around one conductor. */
function CurrentMethodDiagram() {
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: on the left the Fluke 106 is wired in series, so the circuit is opened and the load current flows through the meter's 10 A jack and fuse; on the right the Fluke T5-600's open jaw slides around one intact conductor and senses the magnetic field of the current"
    >
      <text x="80" y="16" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">Fluke 106: in series</text>
      <text x="255" y="16" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">T5-600: open jaw</text>
      {/* Left: source, load, meter in the loop */}
      <circle cx="26" cy="96" r="14" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="26" y="100" fontSize="10" textAnchor="middle" className="fill-foreground">~</text>
      <path d="M26 82 V40 H134 V72" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <rect x="120" y="72" width="28" height="48" rx="3" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="134" y="100" fontSize="9" textAnchor="middle" className="fill-foreground">load</text>
      <path d="M134 120 V156 H104" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <rect x="54" y="140" width="50" height="32" rx="6" className="fill-accent/15 stroke-accent" strokeWidth="1.8" />
      <text x="79" y="154" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-accent">106</text>
      <text x="79" y="166" fontSize="8" textAnchor="middle" className="fill-muted">10 A jack</text>
      <path d="M54 156 H26 V110" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <text x="80" y="190" fontSize="8.5" textAnchor="middle" className="fill-muted">Circuit opened; all current flows through the meter</text>
      {/* Right: same loop, unbroken, jaw around top conductor */}
      <circle cx="200" cy="96" r="14" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="200" y="100" fontSize="10" textAnchor="middle" className="fill-foreground">~</text>
      <path d="M200 82 V40 H310 V72" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <rect x="296" y="72" width="28" height="48" rx="3" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="310" y="100" fontSize="9" textAnchor="middle" className="fill-foreground">load</text>
      <path d="M310 120 V156 H200 V110" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <path d="M238 70 V48 Q238 30 256 30 Q274 30 274 48 V70" className="fill-none stroke-accent" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="256" cy="40" rx="12" ry="5" className="fill-none stroke-accent" strokeWidth="1" strokeDasharray="2 2" />
      <rect x="230" y="70" width="52" height="30" rx="6" className="fill-accent/15 stroke-accent" strokeWidth="1.8" />
      <text x="256" y="89" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-accent">T5-600</text>
      <text x="256" y="124" fontSize="8.5" textAnchor="middle" className="fill-muted">jaw senses the AC</text>
      <text x="256" y="135" fontSize="8.5" textAnchor="middle" className="fill-muted">magnetic field</text>
      <text x="255" y="190" fontSize="8.5" textAnchor="middle" className="fill-muted">Circuit stays intact; one conductor only</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 106 vs Fluke T5-600",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For a home workshop, the choice depends on whether your problems are 120 V or 12 V. The Fluke T5-600 reads a table saw's or compressor's AC current to 100A through its open jaw without opening the circuit. The Fluke 106 is the meter for the DC side and the parts: it measures DC current, motor capacitors and fine voltage that the T5-600 cannot, but its leads top out at 10A in series.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 106")!,
    imageAlt: "Fluke 106 palm-sized digital multimeter, front view",
    chooseIf: [
      "You check battery chargers, 12 V shop lights and bench supplies, where current is DC",
      "You test start and run capacitors on compressors, grinders and saws",
      "You want 0.01 V on a 12 V battery to judge its charge, rather than whole volts",
      "You measure cord and conductor resistance below 1 Ω steps",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke T5-600")!,
    imageAlt: "Fluke T5-600 electrical tester with OpenJaw current fork, front view",
    chooseIf: [
      "Your saw, planer or dust collector trips its breaker and you need to see running current",
      "Your machines draw more than 10A, beyond any lead-based meter's fused range",
      "You want automatic AC/DC selection when checking an unfamiliar outlet or subpanel feed",
      "You want a tester rated for a 3 m drop onto a concrete floor",
    ],
  },
  extraSpecs: [
    { label: "Instrument type", a: "Digital multimeter", b: "Electrical tester" },
    { label: "Current method", a: "Leads in series with the load", b: "Open jaw around one conductor" },
    { label: "Current range", a: "4A and 10A ranges, AC and DC", b: "To 100A, AC only" },
    { label: "Voltage", a: "To 600V AC/DC", b: "To 600V AC/DC, auto AC/DC" },
    { label: "Voltage resolution", a: "0.001 V on the 6 V range", b: "1 V" },
    { label: "Resistance", a: "To 40 MΩ", b: "To 1,000 Ω" },
    { label: "Capacitance", a: "50 nF to 1,000 µF", b: "No" },
    { label: "Display", a: "6,000 counts", b: "Digital LCD (count not stated)" },
    { label: "Weight", a: "200 g", b: "300 g" },
    { label: "Battery", a: "2 × AAA, 200 hours minimum", b: "2 × AA, about 400 hours alkaline" },
    { label: "Warranty", a: "2 years", b: "2 years" },
  ],
  differences: [
    "DC current: the 106 reads it on 4.000 A and 10.00 A ranges; Fluke confirms the T5-600 has no DC current function.",
    "AC current: the T5-600 reads to 100.0A through a 12.9 mm jaw at ±(3% + 3) with the circuit closed; the 106 tops out at 10.00 A with its leads in series.",
    "Capacitance: the 106 reads 50 nF to 1,000 µF; the T5-600 has no capacitance function.",
    "Resolution: the 106 shows 0.01 V on a 12 V battery and 0.1 Ω on its lowest resistance range; the T5-600 shows whole volts and whole ohms.",
    "Identical: CAT III 600V, 600 V maximum, and a two-year warranty on both; neither is True RMS.",
    "Build: the T5-600 is 300 g and rated for a 3 m drop; the 106 is 200 g and palm-sized.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two kinds of workshop fault</h2>
        <p className="text-muted leading-7 mb-4">
          Workshop electrical problems fall into two camps. Big machines on 120 V or 240 V circuits trip breakers,
          stall or run hot, and the question is how much current they pull. Chargers, batteries, capacitors and
          long cords fail more quietly, and the questions are about DC current, microfarads and small resistances.
          The T5-600 is built for the first camp and the 106 for the second.
        </p>
        <DataTable
          head={["Workshop job", "Fluke 106", "Fluke T5-600"]}
          rows={[
            ["Table saw or compressor running current", "Only if under 10 A, and the circuit must be opened", "Yes, to 100A, circuit stays closed"],
            ["Battery charger output current", "Yes, DC on 4.000 A or 10.00 A", "No DC current"],
            ["12 V battery state of charge", "0.01 V steps", "Whole volts"],
            ["Motor start or run capacitor", "50 nF to 1,000 µF", "No"],
            ["Extension cord resistance", "0.1 Ω steps", "1 Ω steps"],
            ["Is this outlet live, AC or DC?", "Set the dial", "Selects AC/DC itself"],
          ]}
        />
        <Figure caption={<>The 106 must sit in the circuit to read current; the T5-600&apos;s jaw reads it from outside one conductor.</>}>
          <CurrentMethodDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: a saw that trips its breaker</h2>
        <p className="text-muted leading-7 mb-4">
          A cabinet saw on a 15 A circuit that trips during long rip cuts may simply be overloaded. With the T5-600
          around the single hot conductor, for example in a junction box or on a line-splitter accessory, you read the
          running current while the blade cuts. An illustrative 13.0 A reading carries ±(3% + 3 counts): 0.39 A plus
          0.3 A, about ±0.7 A, and shows the saw is close to the breaker&apos;s rating on its own.
        </p>
        <p className="text-muted leading-7 mb-4">
          The 106 can&apos;t take that reading. Its 10.00 A range is fused at 11 A, a 13 A motor exceeds it, and reading
          any mains motor through test leads means opening the circuit. What neither tool shows is the brief start-up
          surge, since the Fluke specifications we checked list no peak-hold or inrush function for either. Our{" "}
          <Link href="/multimeters/circuit-drawing-too-much-current" className={link}>
            circuit drawing too much current
          </Link>{" "}
          guide covers what to check next.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: a long cord that starves a tool</h2>
        <p className="text-muted leading-7 mb-4">
          Long, thin extension cords drop voltage under load, which makes motors run hot. Standard copper wire tables
          give roughly 4.0 Ω per 1,000 ft for 16 AWG and 1.6 Ω per 1,000 ft for 12 AWG. A 100 ft cord has 200 ft of
          conductor in the loop, so expect about 0.80 Ω and 0.32 Ω. At an illustrative 12 A, Ohm&apos;s law gives the drop.
        </p>
        <Figure
          caption={
            <>
              Illustrative voltage drop at 12 A over a 100 ft cord (200 ft loop), from standard wire-table resistance.
              Arithmetic, not a measurement.
            </>
          }
        >
          <BarChart
            items={[
              { label: "16 AWG, about 0.80 Ω", value: 9.6, display: "9.6 V (8% of 120 V)", highlight: true },
              { label: "14 AWG, about 0.50 Ω", value: 6.0, display: "6.0 V (5%)" },
              { label: "12 AWG, about 0.32 Ω", value: 3.8, display: "3.8 V (3%)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          With the cord unplugged, short the far end&apos;s hot and neutral and read the loop on the 106&apos;s 400.0 Ω range.
          It shows tenths of an ohm, though the ±(0.5% + 3) spec adds about ±0.3 Ω, plus your lead resistance, so
          subtract the reading with the probes touching. That is enough to tell 16 AWG from 12 AWG. The T5-600&apos;s 1 Ω
          steps can&apos;t. Under load, the 106&apos;s 0.1 V steps on the 600.0 V range also show the drop more clearly than
          the T5-600&apos;s whole volts.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: chargers and capacitors</h2>
        <p className="text-muted leading-7 mb-4">
          A battery charger&apos;s output is DC, so only the 106 can read its current: break the positive lead and put the
          meter in series on the 4.000 A range for an illustrative 2 A charger. The same meter shows the battery&apos;s
          voltage to 0.01 V on its 60.00 V range, so you can watch it climb. The T5-600 would show &quot;13&quot; or
          &quot;14&quot; and no current at all, because Fluke&apos;s Q&amp;A confirms it doesn&apos;t measure DC current.
        </p>
        <p className="text-muted leading-7">
          Capacitor-start motors on compressors, grinders and some saws rely on a start or run capacitor that can
          fail with age. With the tool unplugged and the capacitor discharged, the 106 reads it against the label on its
          50 nF to 1,000 µF ranges, at ±(2% + 5) to ±(5% + 5) depending on range. The T5-600 has no capacitance function.
          See{" "}
          <Link href="/multimeters/how-to-test-a-capacitor-with-a-multimeter" className={link}>
            how to test a capacitor
          </Link>{" "}
          for the discharge steps.
        </p>
        <div className="mt-4">
          <KeyIdea title="A pair that covers the shop">
            The two tools overlap only on voltage and continuity, so they pair well. If you would rather have one
            tool, decide by your machines: anything over 10 A points to the T5-600, and DC or parts work points to the
            106. For more open-jaw and clamp options, see our{" "}
            <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
              clamp meter buying guide
            </Link>
            .
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 106 vs T5-600 in the workshop: which should you buy?</h2>
        <DataTable
          head={["Your shop", "Better fit", "Deciding spec"]}
          rows={[
            ["Woodshop with saws, planers and a dust collector", "T5-600", "AC current to 100A without opening circuits"],
            ["Garage with chargers, batteries and 12 V gear", "106", "DC current to 10A, 0.01 V on 12 V"],
            ["Restoring old compressors and grinders", "106", "Capacitance to 1,000 µF"],
            ["Choosing extension cords and checking them", "106", "0.1 Ω and 0.1 V steps"],
            ["Wiring a new subpanel or shop circuits", "T5-600", "Auto AC/DC, 3 m drop, load checks"],
            ["Small bench, mostly hand tools", "106", "Palm-sized, 200 g"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The{" "}
          <Link href="/multimeters/fluke-106-review" className={link}>
            Fluke 106 review
          </Link>{" "}
          covers the pocket meter in full, and{" "}
          <Link href="/multimeters/fluke-t5-600-vs-fluke-323" className={link}>
            Fluke T5-600 vs 323
          </Link>{" "}
          compares the T5-600 with a True RMS clamp for motors with electronic speed control.
        </p>
      </section>

      <Callout title="Safety: machines restart and capacitors bite">
        Unplug a machine before any resistance or capacitance reading, and discharge motor capacitors through a
        suitable resistor before touching their terminals. Keep hands clear of blades and belts while a helper runs a
        machine for a current reading. Both tools are CAT III 600V; if a reading points to a fault inside a subpanel, call
        a licensed electrician.
      </Callout>
    </>
  ),
  bottomLine:
    "In a shop full of big machines, buy the T5-600: open-jaw current to 100A is the reading that explains tripped breakers and hot motors. In a garage built around chargers, batteries, capacitors and cords, the 106 is the better tool, with DC current, capacitance and finer volts and ohms the T5-600 lacks.",
  faqs: [
    {
      question: "Can the Fluke T5-600 measure a battery charger's output current?",
      answer:
        "No. The T5-600's open jaw senses only AC current at 50/60 Hz, and Fluke's Q&A confirms it doesn't measure DC current. A charger's output is DC. The Fluke 106 reads DC current on its 4.000 A and 10.00 A ranges with its leads in series with the battery's positive lead.",
    },
    {
      question: "Will the Fluke 106 test an air compressor's start capacitor?",
      answer:
        "Yes, if it is within 1,000 µF, the top of the 106's capacitance ranges. Unplug the compressor, discharge the capacitor, remove one lead and read it against the label. Fluke specifies ±(2% + 5) to ±(5% + 5) depending on range. The T5-600 has no capacitance function, so it can't do this check.",
    },
    {
      question: "Can the T5-600 show a table saw's start-up surge?",
      answer:
        "Not reliably. It shows the live current, and the Fluke specifications we checked list no peak-hold or inrush function, so the brief surge at switch-on passes too quickly to read. It is accurate for running current, which is usually what matters when a saw trips its breaker during a long cut rather than at start-up.",
    },
    {
      question: "Which meter shows voltage drop on a long extension cord?",
      answer:
        "The 106 shows it more clearly. Under load, its 600.0 V range reads to 0.1 V, while the T5-600 shows whole volts. Unplugged, the 106 can also read the cord's loop resistance in 0.1 Ω steps, enough to tell a 16 AWG cord from a 12 AWG one. The T5-600's resistance function resolves only 1 Ω.",
    },
    {
      question: "Can the Fluke 106 measure a 15 A shop tool's current?",
      answer:
        "No. Its highest range is 10.00 A, fused at 11 A, and a 15 A tool would exceed it. Reading any mains tool through test leads also means opening the circuit. The T5-600 reads to 100A AC around one conductor, so it suits heavy tools, provided you can reach a single conductor rather than the whole cord.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 106 review", href: "/multimeters/fluke-106-review" },
    { label: "Fluke T5-600 vs Fluke 323", href: "/multimeters/fluke-t5-600-vs-fluke-323" },
    { label: "Fluke 107 vs Fluke T5-600", href: "/multimeters/fluke-107-vs-fluke-t5-600" },
    { label: "Fluke 15B+ vs Fluke T5-600", href: "/multimeters/fluke-15b-plus-vs-fluke-t5-600" },
    { label: "Clamp meter buying guide", href: "/multimeters/clamp-meter-buying-guide" },
    { label: "Circuit drawing too much current", href: "/multimeters/circuit-drawing-too-much-current" },
  ],
};

export default function Fluke106VsFlukeT5600Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
