// Specs per Fluke, as already cited elsewhere in this repo:
// - Fluke 117 per its product page (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117)
//   and the 114/115/116/117 datasheet (https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf),
//   as cited on /multimeters/fluke-117-vs-fluke-106 and /multimeters/fluke-117-review: True RMS; 6,000 counts + 33-segment
//   bar graph; DC V ±(0.5% + 2); AC V ±(1.0% + 3) at 45-500 Hz; AutoVolt LoZ about 3 kΩ; VoltAlert NCV; 6.000 A / 10.00 A
//   AC and DC ±(1.5% + 3), 20 A for 30 s; resistance 600.0 Ω to 40.00 MΩ ±(0.9% + 1); capacitance 1 nF to 9,999 µF;
//   frequency to 50 kHz; continuity beeps below 20 Ω; diode test; Min/Max/Avg; one 9 V, about 400 h; 550 g; CAT III 600V;
//   3-year warranty; no microamp range.
// - Fluke 323 per https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323, as cited on
//   /multimeters/fluke-t5-600-vs-fluke-323 and /multimeters/fieldpiece-sc260-vs-fluke-323: 400.0 A AC True RMS,
//   ±(2% + 5) at 45-65 Hz; no DC current; 600.0 V AC ±(1.5% + 5); 600.0 V DC ±(1.0% + 5); resistance 400.0 Ω / 4000 Ω
//   ±(1.0% + 5); continuity ≤70 Ω; max conductor 30 mm (600 MCM); 207 × 75 × 34 mm; 265 g; CAT III 600V / CAT IV 300V;
//   data hold; no backlight, capacitance, frequency, temperature or min/max; two AAA cells per the users manual;
//   display counts not stated by Fluke; 2-year warranty.
// The 117 is hands-on tested (Pick handsOnTested: true) but no test results are published here; the 323 is desk research.
// Worked tolerances are arithmetic on the specs above; the loads, element and capacitor values are illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MIXED_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-117-vs-fluke-323";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke 323",
  description:
    "Fluke 117 vs Fluke 323: a 10 A multimeter that finds the fault against a 400 A clamp that measures the load. Tolerance math, scenarios and which to buy first.",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-fluke-323",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: MIXED_TOPICS,
  category: "multimeters",
  heading: "Fluke 117 vs Fluke 323",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Buy the Fluke 117 first if you mostly diagnose why something doesn't work; buy the Fluke 323 first if you mostly need to know how many amps a working circuit is pulling. The 117 stops at 10 A through its leads but tests capacitors, diodes and resistance to 40 MΩ, while the 323 clamps loads up to 400 A and reads resistance only to 4,000 Ω.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 digital multimeter",
    chooseIf: [
      "You replace run capacitors and need a capacitance range (up to 9,999 µF)",
      "You chase ghost voltage on abandoned or open-neutral circuits with the LoZ mode",
      "You check control wiring, sensors or coils above the 323's 4,000 Ω resistance ceiling",
      "You need DC current from a battery or low-voltage supply, which a 323 can't read",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 323")!,
    reviewHref: undefined,
    imageAlt: "Fluke 323 True RMS clamp meter",
    chooseIf: [
      "You balance panel loads or size circuits and need readings far above 10 A",
      "You read motor or compressor running amps without unwiring anything",
      "You sometimes work on the supply side where its CAT IV 300V rating applies",
      "You want a light second tool (265 g) that still does volts, ohms to 4 kΩ and continuity",
    ],
  },
  extraSpecs: [
    { label: "Current method", a: "Leads in series (circuit opened)", b: "Jaw around one conductor (circuit intact)" },
    { label: "AC current", a: "6 A and 10 A ranges, 20 A for 30 s", b: "Up to 400.0 A" },
    { label: "DC current", a: "Up to 10 A", b: "None" },
    { label: "AC voltage accuracy", a: "±(1.0% + 3)", b: "±(1.5% + 5)" },
    { label: "Resistance", a: "Up to 40 MΩ", b: "400.0 Ω and 4,000 Ω ranges" },
    { label: "Continuity threshold", a: "Beeps below 20 Ω", b: "≤70 Ω" },
    { label: "Capacitance / diode test", a: "1 nF to 9,999 µF / Yes", b: "No / No" },
    { label: "LoZ / non-contact voltage", a: "Yes / Yes (VoltAlert)", b: "Not listed / Not listed" },
    { label: "Display", a: "6,000 counts + 33-segment bar graph", b: "Not stated by Fluke" },
    { label: "Safety rating", a: "CAT III 600V", b: "CAT III 600V / CAT IV 300V" },
    { label: "Weight / battery", a: "550 g / one 9V, about 400 h", b: "265 g / two AAA" },
    { label: "Warranty", a: "3 years", b: "2 years" },
  ],
  differences: [
    "Current ceiling: the 117 reads up to 10 A (20 A for no more than 30 s) through its leads; the 323 reads up to 400.0 A AC through its 30 mm jaw, forty times higher.",
    "DC current: the 117 measures it to 10 A; the 323 has no DC current function at all.",
    "Resistance: the 117 reaches 40 MΩ; the 323 stops at 4,000 Ω, which covers heating elements and motor windings but not most sensors or control coils.",
    "Component tests: only the 117 has capacitance (1 nF to 9,999 µF) and diode test; the 323 has neither.",
    "Voltage: both read 600 V AC and DC, but the 117's AC tolerance is ±(1.0% + 3) against the 323's ±(1.5% + 5).",
    "Safety rating: both are CAT III 600V; the 323 adds CAT IV 300V.",
    "Both are True RMS, so the choice here is about functions and current range, not waveform accuracy.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Fault finder or load meter: the real split</h2>
        <p className="text-muted leading-7 mb-4">
          Most electrical service calls have two halves. First you work out what is wrong: an open element, a dead
          capacitor, a broken conductor, a voltage that only looks present. Then, once it runs, you confirm the
          equipment draws what its nameplate says. The 117 is built for the first half. The 323 is built for the
          second.
        </p>
        <p className="text-muted leading-7 mb-4">
          That split shows up clearly in the ranges. The two charts below use only Fluke&apos;s published limits.
          The 117 reads resistance ten thousand times higher than the 323; the 323 reads current forty times higher
          than the 117.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Top resistance reading (log scale): 40 MΩ on the 117 against 4,000 Ω on the 323.</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 117", value: 40000000, display: "40 MΩ", highlight: true },
                { label: "Fluke 323", value: 4000, display: "4,000 Ω" },
              ]}
            />
          </Figure>
          <Figure caption={<>Top AC current reading (log scale): 10 A through the 117&apos;s leads, 400 A through the 323&apos;s jaw.</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 117", value: 10, display: "10 A" },
                { label: "Fluke 323", value: 400, display: "400 A", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Neither limit is a flaw. A clamp meter&apos;s resistance mode exists for quick element and continuity
          checks, and a handheld meter&apos;s current input is fused for small loads. For why the clamp method can
          read hundreds of amps without a fuse in the path, see{" "}
          <Link href="/multimeters/can-you-measure-current-without-breaking-the-circuit-with-a-multimeter" className={link}>
            can you measure current without breaking the circuit?
          </Link>
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three service calls worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A 20 A breaker that trips after an hour</h3>
        <p className="text-muted leading-7 mb-4">
          You suspect the circuit is overloaded. Clamp the 323 around the circuit&apos;s hot conductor at the panel
          and read the load with everything running. Say it shows 16.0 A (illustrative). On the 400.0 A range the
          last digit is 0.1 A, so ±(2% + 5) works out to ±(0.32 + 0.5) ≈ ±0.8 A: the true load is between about
          15.2 and 16.8 A. That is at or above the common 80% guideline for continuous loads on a 20 A breaker,
          which is enough to explain the trip. The 117 can&apos;t do this job at all: 16 A exceeds its 10 A
          continuous rating, and its 20 A allowance lasts only 30 seconds. Our{" "}
          <Link href="/multimeters/why-does-a-circuit-breaker-keep-tripping" className={link}>
            breaker-tripping guide
          </Link>{" "}
          covers the other causes.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A condenser fan that hums but won&apos;t start</h3>
        <p className="text-muted leading-7 mb-4">
          With power off and the capacitor discharged, the 117&apos;s capacitance range reads the run capacitor
          directly. A label of 5 µF ±6% (illustrative) means anything between 4.7 and 5.3 µF passes; a reading of
          3.1 µF says replace it. The 323 has no capacitance function, so it can only show you, after the repair,
          that the motor now draws its rated amps. Here the 117 makes the diagnosis and the 323 confirms the fix.
          Step-by-step:{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            how to test a fan motor capacitor
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A water heater with no hot water</h3>
        <p className="text-muted leading-7 mb-4">
          Isolate the heater, disconnect one element lead and measure across the element. A 4,500 W element on
          240 V should read about 240² ÷ 4,500 ≈ 12.8 Ω (illustrative arithmetic). Both meters handle this. On the
          323&apos;s 400.0 Ω range, ±(1.0% + 5) at 12.8 Ω is about ±0.6 Ω; the 117&apos;s ±(0.9% + 1) is tighter.
          Either one tells an open element (overload or no reading) from a good one. Where the 323 runs out is the
          thermostat side: a sensor or relay coil reading above 4,000 Ω simply overloads it.
        </p>
        <KeyIdea title="Ghost voltage is a 117 job">
          An abandoned run beside live cable can show tens of volts on a high-impedance meter. Switched to
          AutoVolt, the 117 presents a low input impedance (Fluke&apos;s datasheet gives about 3 kΩ) that loads that coupled voltage down so a dead
          conductor reads near zero. Fluke&apos;s 323 spec table lists no LoZ mode, so on that clamp a phantom
          reading has to be judged by context. The{" "}
          <Link href="/multimeters/fluke-117-vs-klein-mm400" className={link}>
            Fluke 117 vs Klein MM400 page
          </Link>{" "}
          works through the voltage-divider arithmetic behind LoZ.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the readings overlap</h2>
        <p className="text-muted leading-7 mb-4">
          Both tools read 600 V AC and DC with test leads, so for a quick outlet or panel voltage check either is
          enough. The difference is the tolerance. At a 120.0 V outlet reading (illustrative), on each meter&apos;s
          600.0 V range:
        </p>
        <DataTable
          head={["Reading", "Fluke 117 tolerance", "Fluke 323 tolerance"]}
          rows={[
            ["120.0 V AC outlet", "±(1.2 + 0.3) = ±1.5 V", "±(1.8 + 0.5) = ±2.3 V"],
            ["240.0 V AC dryer circuit", "±(2.4 + 0.3) = ±2.7 V", "±(3.6 + 0.5) = ±4.1 V"],
            ["12.8 Ω heater element", "±(0.12 + 0.1) ≈ ±0.2 Ω", "±(0.13 + 0.5) ≈ ±0.6 Ω"],
            ["16.0 A branch load", "Out of range (10 A max)", "±(0.32 + 0.5) ≈ ±0.8 A"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Illustrative readings; tolerances are arithmetic on Fluke&apos;s published accuracy, assuming a 0.1 V,
          0.1 Ω or 0.1 A last digit. The 323&apos;s display count isn&apos;t on Fluke&apos;s page, so its
          resolution on other ranges may differ. None of these gaps matters for deciding whether power is present.
          They matter when you compare a reading against a tight limit, such as a voltage-drop calculation, where the
          117 is the better reference.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your work", "Buy first", "Spec that decides it"]}
          rows={[
            ["Residential service calls with appliance repairs", "Fluke 117", "Capacitance, diode test and LoZ"],
            ["Panel load surveys and adding circuits", "Fluke 323", "400 A AC clamp, circuit stays closed"],
            ["Motor and compressor amp draw checks", "Fluke 323", "Reads running amps above 10 A"],
            ["Low-voltage controls, sensors, thermostats", "Fluke 117", "Resistance to 40 MΩ, DC current"],
            ["Work near the service entrance", "Fluke 323", "CAT IV 300V on top of CAT III 600V"],
            ["Battery and DC supply current", "Fluke 117", "The 323 has no DC current"],
            ["Both halves of the job, every week", "Both", "See the 117/323 kit comparison"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If both columns describe your week, Fluke sells the two together; our{" "}
          <Link href="/multimeters/fluke-117-vs-fluke-117-323-kit" className={link}>
            Fluke 117 vs 117/323 kit
          </Link>{" "}
          page covers whether the bundle is worth it over the 117 alone. For other clamp choices at this level, see{" "}
          <Link href="/multimeters/fluke-323-vs-milwaukee-2235-20" className={link}>
            Fluke 323 vs Milwaukee 2235-20
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Clamp one conductor, and know your category">
            A clamp jaw around a whole cable reads close to zero, because the hot and neutral currents cancel; open
            the jaw around a single conductor only. The 323&apos;s CAT IV 300V rating suits a 120/240 V service,
            where each leg sits 120 V from ground, but the 117 is a CAT III tool and belongs downstream of the main
            breaker. Our{" "}
            <Link href="/multimeters/cat-iii-vs-cat-iv-multimeter" className={link}>
              CAT III vs CAT IV guide
            </Link>{" "}
            explains the boundary. Anything at the meter base is a job for a licensed electrician.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Pick the Fluke 117 if your work is mostly diagnosis: capacitors, diodes, high-value resistance, ghost voltage and DC current. Pick the Fluke 323 if your work is mostly measuring loads above 10 A on running equipment, or at the supply side where CAT IV 300V matters. Neither replaces the other, which is why the pair is sold as a kit.",
  faqs: [
    {
      question: "Which should an electrical apprentice buy first, the Fluke 117 or the 323?",
      answer:
        "Usually the 117. Early work is mostly verifying circuits are dead, checking continuity and finding open conductors, which needs a full multimeter with LoZ and a fine resistance range. Load readings come later and often get done with a supervisor's clamp. If your employer already supplies a multimeter, the 323 adds the one thing it can't do: read amps above 10 A without opening the circuit.",
    },
    {
      question: "Can the Fluke 323 check a motor winding?",
      answer:
        "For basic open-or-short checks, yes. Its resistance ranges are 400.0 Ω and 4,000 Ω, which covers the low winding resistance of most small motors, and its continuity beeper triggers at 70 Ω or less. It has no insulation-resistance function, and neither does the 117, so testing a winding to ground for leakage needs an insulation tester.",
    },
    {
      question: "How many amps can I measure with the Fluke 117 before the fuse is at risk?",
      answer:
        "Fluke rates the 117's current input at 10 A continuously, with up to 20 A allowed for 30 seconds. Above that the 11 A fuse is there to fail first. For anything that might run above 10 A, such as a space heater, a well pump or a branch circuit, a clamp like the 323 is the safer method because the meter is never part of the circuit.",
    },
    {
      question: "Is the Fluke 323 accurate enough to check a motor against its nameplate amps?",
      answer:
        "For most service work, yes. Fluke states ±(2% + 5 digits) at 45 to 65 Hz. On an illustrative 8.0 A motor that is about ±0.7 A, assuming a 0.1 A last digit, so a motor drawing well over its nameplate figure stands out clearly. For small loads under a few amps, the fixed 5-digit part dominates and the 117 in series is the finer tool.",
    },
    {
      question: "Does either meter have a backlight for dark panels?",
      answer:
        "The 117 does. Fluke lists a backlight on it, and its 9V battery is rated for about 400 hours with the backlight off. Fluke's spec table shows no backlight on the 323, so in a dim basement panel you'll need a headlamp. That is a small point, but it comes up often on real service calls.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 117 vs Fluke 117/323 Kit", href: "/multimeters/fluke-117-vs-fluke-117-323-kit" },
    { label: "Fluke T5-600 vs Fluke 323", href: "/multimeters/fluke-t5-600-vs-fluke-323" },
    { label: "Fluke 323 vs Fluke 325", href: "/multimeters/fluke-323-vs-fluke-325" },
    { label: "Clamp Meter Buying Guide", href: "/multimeters/clamp-meter-buying-guide" },
    { label: "Fluke 117 vs Fluke 87V", href: "/multimeters/fluke-117-vs-fluke-87v" },
  ],
};

export default function Fluke117VsFluke323Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
