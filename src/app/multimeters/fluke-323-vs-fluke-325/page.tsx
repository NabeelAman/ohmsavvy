// Specs per Fluke, checked 2026-11-28:
// - Fluke 323: product page and spec table, https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323
//   True RMS; AC current 400.0 A, ±(2% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; no DC current; AC V 600.0 V ±(1.5% + 5); DC V
//   600.0 V ±(1.0% + 5); resistance 400.0 Ω / 4000 Ω ±(1.0% + 5); continuity ≤70 Ω; capacitance, frequency, temperature,
//   Min/Max and backlight shown as "-"; data hold yes; max wire 30 mm (600 MCM); 207 × 75 × 34 mm; 265 g; CAT III 600V /
//   CAT IV 300V; two-year warranty; box: meter, test leads, soft case, quick reference guide. Battery type not listed on that
//   page. Amazon B00AQKIEXY buyable 2026-11-28.
// - Fluke 325: product page and spec table, https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-325
//   (as on the Pick in src/lib/multimeter-catalog.ts): AC 40.00 / 400.0 A, ±(2% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; DC
//   40.00 / 400.0 A ±(2% + 5); AC V 600.0 V ±(1.5% + 5); DC V 600.0 V ±(1.0% + 5); resistance 400.0 Ω / 4000 Ω / 40.00 kΩ;
//   continuity ≤30 Ω; capacitance to 1000 µF; frequency 5.0-500.0 Hz; contact temperature -10.0 to 400.0 °C, Type K
//   thermocouple included; 30 mm wire; backlight, hold, Min/Max; CAT III 600V / CAT IV 300V; 2 × AAA; 207 × 75 × 34 mm;
//   283 g; two-year warranty; TL75 leads and soft case. Amazon B0091EXB2A buyable 2026-11-28.
// - Fluke 324 (NOT a Pick, no buy link): https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-324
//   AC 40.00 / 400.0 A, 1.5% ± 5 digits (45-400 Hz) as listed; no DC current; temperature -10.0 to 400.0 °C; capacitance
//   to 1000 µF; backlight; hold; 207 × 75 × 34 mm; 208 g as listed; CAT III 600V / CAT IV 300V; two-year warranty. Both
//   Amazon ASINs (B009AZ0TXE, B01CFXIHC2) showed "Currently unavailable" at ZIP 10001 on 2026-11-28.
// The ZERO label on the 325's AC/DC button is read from the Amazon main photo of B0091EXB2A.
// The current-transformer vs Hall-sensor explanation is standard engineering background, not a product claim.
// No prices on the page. Neither clamp is hands-on tested by OhmSavvy.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-323-vs-fluke-325";

const all = getAllPicks("multimeters");
const fluke323 = all.find((p) => p.name === "Fluke 323")!;
const fluke325 = all.find((p) => p.name === "Fluke 325")!;

export const metadata = buildMetadata({
  title: "Fluke 323 vs Fluke 325 (and the 324)",
  description:
    "Fluke 323 vs 325, and where the 324 fits: AC-only clamp against AC/DC current, temperature, capacitance and Min/Max. Specs, charts and which to buy.",
  image: fluke325.image,
  path: "/multimeters/fluke-323-vs-fluke-325",
});

const link = "text-accent hover:underline";

/**
 * Why the 323 reads only AC: a plain current-transformer jaw needs a changing magnetic field; a Hall sensor in the jaw
 * gap measures a steady field too, so a Hall-type jaw reads DC. Standard background, simplified.
 */
function ClampSensorDiagram() {
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: a current-transformer clamp jaw only induces a signal from changing AC current, while a jaw with a Hall-effect sensor in its gap also senses the steady magnetic field from DC current"
    >
      <text x="85" y="16" fontSize="10.5" fontWeight="600" textAnchor="middle" className="fill-foreground">AC-only jaw</text>
      <text x="255" y="16" fontSize="10.5" fontWeight="600" textAnchor="middle" className="fill-foreground">AC/DC jaw</text>
      {[85, 255].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="92" r="52" fill="none" className="stroke-foreground" strokeWidth="9" opacity="0.25" />
          <circle cx={cx} cy="92" r="9" className="fill-accent" />
          <text x={cx} y="96" fontSize="9" textAnchor="middle" className="fill-background">I</text>
          <circle cx={cx} cy="92" r="30" fill="none" className="stroke-accent" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={66 + i * 6} x2={66 + i * 6} y1="138" y2="152" className="stroke-foreground" strokeWidth="1.5" />
      ))}
      <text x="85" y="168" fontSize="9.5" textAnchor="middle" className="fill-foreground">secondary winding</text>
      <rect x="248" y="34" width="14" height="10" className="fill-accent" />
      <text x="275" y="38" fontSize="9" className="fill-foreground">Hall</text>
      <text x="275" y="49" fontSize="9" className="fill-foreground">sensor</text>
      <rect x="10" y="180" width="150" height="34" rx="6" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="85" y="194" fontSize="9.5" textAnchor="middle" className="fill-foreground">Changing field only:</text>
      <text x="85" y="207" fontSize="9.5" textAnchor="middle" className="fill-muted">AC amps (Fluke 323)</text>
      <rect x="180" y="180" width="150" height="34" rx="6" className="fill-surface stroke-accent" strokeWidth="1.2" />
      <text x="255" y="194" fontSize="9.5" textAnchor="middle" className="fill-foreground">Steady field too:</text>
      <text x="255" y="207" fontSize="9.5" textAnchor="middle" className="fill-accent">AC and DC amps (Fluke 325)</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 323 vs Fluke 325 (and the 324)",
  path,
  published: "2026-11-28",
  intro:
    "Fluke 323 vs 325 is the choice between Fluke's simplest True RMS clamp and the fullest one in the same compact body. Both clamp 400 A AC, read 600 V AC/DC and carry CAT III 600V / CAT IV 300V ratings. The 325 adds DC current to 400 A, temperature, capacitance, frequency, a 40 kΩ resistance range, Min/Max and a backlight for 18 g more. The 324 sits between them on Fluke's spec sheet, but it was unavailable on Amazon.com when we checked.",
  a: {
    pick: fluke323,
    imageAlt: "Fluke 323 True RMS clamp meter, front view",
    chooseIf: [
      "You only measure AC load current, voltage and continuity on building circuits",
      "You want the simplest dial and the lightest of the two (265 g)",
      "You already carry a multimeter for temperature, capacitance and frequency",
    ],
  },
  b: {
    pick: fluke325,
    imageAlt: "Fluke 325 True RMS clamp meter reading 325.0 A DC",
    chooseIf: [
      "You measure DC current: solar strings, battery banks, vehicles or DC motors",
      "You service HVAC and want temperature and capacitance on the clamp",
      "You work in dim spaces or need Min/Max to catch a peak while you watch the load",
    ],
  },
  extraSpecs: [
    { label: "AC current", a: "400.0 A, ±(2% + 5) at 45–65 Hz", b: "40.00 / 400.0 A, ±(2% + 5) at 45–65 Hz" },
    { label: "DC current", a: "No", b: "40.00 / 400.0 A, ±(2% + 5)" },
    { label: "AC / DC volts", a: "600 V, ±(1.5% + 5) / ±(1.0% + 5)", b: "600 V, ±(1.5% + 5) / ±(1.0% + 5)" },
    { label: "Resistance", a: "400.0 Ω / 4000 Ω", b: "400.0 Ω / 4000 Ω / 40.00 kΩ" },
    { label: "Continuity beeper", a: "≤70 Ω", b: "≤30 Ω" },
    { label: "Capacitance", a: "No", b: "Up to 1000 µF" },
    { label: "Frequency", a: "No", b: "5.0 to 500.0 Hz" },
    { label: "Temperature", a: "No", b: "-10 to 400 °C, Type K probe included" },
    { label: "Backlight / Min/Max", a: "No / No", b: "Yes / Yes" },
    { label: "Max conductor", a: "30 mm (600 MCM)", b: "30 mm (600 MCM)" },
    { label: "Size / weight", a: "207 × 75 × 34 mm, 265 g", b: "207 × 75 × 34 mm, 283 g" },
    { label: "Warranty", a: "2 years", b: "2 years" },
  ],
  differences: [
    "Only the 325 measures DC current, to 400 A with its own 40.00 A range for finer resolution.",
    "The 325 adds contact temperature (-10 to 400 °C), capacitance to 1000 µF and frequency from 5 to 500 Hz; Fluke lists none of these for the 323.",
    "The 325 has a backlight and Min/Max; the 323 has data hold only.",
    "The 325's resistance range reaches 40 kΩ against 4000 Ω on the 323, and its continuity beeper triggers at ≤30 Ω instead of ≤70 Ω.",
    "Same body, jaw capacity, voltage ranges, CAT ratings and two-year warranty; the 325 weighs 283 g against 265 g.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 323 vs 324 vs 325 at a glance</h2>
        <p className="text-muted leading-7 mb-4">
          Fluke builds these three clamps on one 207 × 75 × 34 mm body with the same 30 mm jaw and the same CAT III
          600V / CAT IV 300V rating, then adds functions as the model number rises. The 323 is the bare clamp, the 324
          adds temperature, capacitance and a backlight, and the 325 adds DC current, frequency, Min/Max and a longer
          resistance range on top. All three are True RMS, so readings on drives and electronic loads stay correct.
        </p>
        <DataTable
          head={["Function", "Fluke 323", "Fluke 324", "Fluke 325"]}
          rows={[
            ["AC current to 400 A", "Yes", "Yes", "Yes"],
            ["DC current", "No", "No", "Yes, to 400 A"],
            ["Temperature", "No", "-10 to 400 °C", "-10 to 400 °C"],
            ["Capacitance", "No", "To 1000 µF", "To 1000 µF"],
            ["Frequency", "No", "Not listed", "5–500 Hz"],
            ["Backlight", "No", "Yes", "Yes"],
            ["Min/Max", "No", "Not listed", "Yes"],
            ["Amazon.com, 2026-11-28", "Available", "Currently unavailable", "Available"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why only the 325 reads DC amps</h2>
        <p className="text-muted leading-7 mb-4">
          A clamp meter measures current through the magnetic field around a conductor, and the way the jaw senses
          that field decides what it can read. A simple current-transformer jaw works only when the field changes, so
          it reads AC and nothing else. A jaw with a Hall-effect sensor in its gap responds to a steady field as well,
          so it can read DC. Fluke lists DC current only for the 325 in this family, which is the single biggest reason
          to choose it.
        </p>
        <Figure caption={<>Simplified: why an AC-only clamp shows zero on a DC cable, and what a Hall sensor changes.</>}>
          <ClampSensorDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          DC current is more common than it used to be. A residential solar string, a 12 V or 48 V battery bank, an
          RV converter, a golf cart and a car&apos;s starter circuit are all DC. On the 325&apos;s 40.00 A range the
          spec is ±(2% + 5 counts), so a 10.00 A battery-charging reading is good to ±(0.20 A + 0.05 A), about
          ±0.25 A. Remember to zero the DC reading with the jaws closed and away from the conductor before you clamp,
          since Hall sensors pick up a small offset; the 325 has a ZERO function on its AC/DC button for that.
        </p>
        <div className="mt-4">
          <KeyIdea title="Clamp one conductor, not the cable">
            Either meter reads the net current through the jaw. Clamp a whole two-wire cord and the outgoing and
            returning currents cancel to near zero. Separate a single conductor, or use a line splitter, and close the
            jaws fully. Our{" "}
            <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className={link}>
              guide to measuring AC current with a clamp meter
            </Link>{" "}
            walks through it step by step.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the Fluke 324 fits</h2>
        <p className="text-muted leading-7 mb-4">
          Fluke&apos;s own page shows the 324 as a 323 with temperature (-10 to 400 °C), capacitance to 1000 µF and a
          backlight, but still no DC current. Fluke lists its AC current accuracy as 1.5% ± 5 digits from 45 to
          400 Hz, a tighter figure than the 2% it gives the 323 and 325; we report that as published. On 2026-11-28
          both Fluke 324 listings we found on Amazon.com showed &quot;Currently unavailable&quot;, so we don&apos;t
          recommend it here. If you were looking at the 324 for HVAC temperature and capacitance, the 325 does the
          same jobs, is available, and adds DC amps and Min/Max.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Highest resistance range (log scale): the 325 reaches ten times further.</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 323", value: 4000, display: "4,000 Ω" },
                { label: "Fluke 325", value: 40000, display: "40 kΩ", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Weight from Fluke&apos;s spec tables, in grams.</>}>
            <BarChart
              items={[
                { label: "Fluke 323", value: 265, display: "265 g", highlight: true },
                { label: "Fluke 325", value: 283, display: "283 g" },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Checking breaker and appliance load current", "Either", "Both clamp 400 A AC, True RMS"],
            ["Solar strings, batteries, vehicles", "Fluke 325", "DC current to 400 A"],
            ["HVAC: supply air, run capacitors", "Fluke 325", "Temperature probe included, capacitance to 1000 µF"],
            ["Catching motor starting peaks", "Fluke 325", "Min/Max (no dedicated inrush on either)"],
            ["Thermostat and sensor resistance above 4 kΩ", "Fluke 325", "40 kΩ range"],
            ["Simplest clamp for an apprentice's pouch", "Fluke 323", "Fewest dial positions, lightest body"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Neither clamp is the tool for HVAC flame sensors, which need a microamp range, and neither goes above 600 V.
          For commercial panels and drives, the{" "}
          <Link href="/multimeters/fluke-325-vs-fluke-375-fc" className={link}>
            Fluke 325 vs Fluke 375 FC
          </Link>{" "}
          comparison covers the 1000 V step up, and{" "}
          <Link href="/multimeters/fluke-117-vs-fluke-323" className={link}>
            Fluke 117 vs Fluke 323
          </Link>{" "}
          explains when a multimeter suits you better than a clamp.
        </p>
        <div className="mt-4">
          <Callout title="CAT IV 300V is not CAT IV 600V">
            Both clamps are rated CAT III 600V but only CAT IV 300V, so on a 120/240 V service the meter base and
            service entrance are within their rating, while a 277/480 V service entrance is not. Keep hands behind the
            jaw barrier, never clamp an uninsulated live conductor, and call a licensed electrician for service-entrance
            work.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "For most buyers the Fluke 325 is the better clamp: DC current, temperature, capacitance, frequency, Min/Max and a backlight in the same body for 18 g more. Pick the Fluke 323 only if you measure AC load current and voltage and nothing else. The Fluke 324 was unavailable on Amazon.com when we checked, and the 325 covers everything it does.",
  faqs: [
    {
      question: "What is the difference between a clamp meter and a multimeter?",
      answer:
        "A clamp meter measures current by closing its jaws around one conductor, so you never break the circuit, and it handles hundreds of amps. A multimeter measures current through its leads, usually to 10 A, but offers finer resolution and more ranges. Clamps like the 323 and 325 also read voltage and resistance through leads.",
    },
    {
      question: "Are Fluke clamp meters worth it?",
      answer:
        "For professional work they offer True RMS on every model here, CAT III 600V / CAT IV 300V ratings, published accuracy specs and a two-year warranty. Whether that's worth it depends on how often you measure live circuits. For occasional household checks a cheaper clamp can be adequate, but check its CAT rating before relying on it at a panel.",
    },
    {
      question: "Do I need a True RMS clamp meter?",
      answer:
        "If you measure current on anything with electronics, such as LED lighting, computers, variable-speed motors or drives, yes. Those loads draw distorted current, and an average-responding clamp can read it well off the true value. On a purely resistive load like a heater the difference is small. The 323, 324 and 325 are all True RMS.",
    },
    {
      question: "Is a clamp meter better than a multimeter?",
      answer:
        "It's better for current above 10 A and for measuring without opening the circuit. A multimeter is better for small currents, precise voltage and electronics work. Many electricians carry both, or a combined kit like the Fluke 117/323. If you buy one tool for household diagnosis, a multimeter usually covers more jobs.",
    },
    {
      question: "Can the Fluke 323 measure DC current?",
      answer:
        "No. Fluke's spec table shows no DC current function for the 323, and the 324 doesn't have one either. Its jaws read AC current to 400 A. The 323 does read DC voltage to 600 V through its test leads. For DC amps in this family, the 325 is the model to choose.",
    },
    {
      question: "Is the Fluke 324 discontinued?",
      answer:
        "Fluke still shows a 324 product page, but when we checked Amazon.com on 2026-11-28 both listings for it were marked currently unavailable. Availability may change. Because we only recommend meters you can buy on Amazon, this page compares the 323 and 325, which were both in stock.",
    },
  ],
  roundup: { label: "Read the clamp meter buying guide", href: "/multimeters/clamp-meter-buying-guide" },
  related: [
    { label: "Fluke 117 vs Fluke 323", href: "/multimeters/fluke-117-vs-fluke-323" },
    { label: "Fluke T5-600 vs Fluke 323", href: "/multimeters/fluke-t5-600-vs-fluke-323" },
    { label: "Fieldpiece SC260 vs Fluke 323", href: "/multimeters/fieldpiece-sc260-vs-fluke-323" },
    { label: "Fluke 325 vs Fluke 375 FC", href: "/multimeters/fluke-325-vs-fluke-375-fc" },
    { label: "How to measure AC current with a clamp meter", href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter" },
  ],
};

export default function Fluke323VsFluke325Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
