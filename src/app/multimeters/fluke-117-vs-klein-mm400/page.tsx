// Fluke 117 per Fluke's 114/115/116/117 datasheet (2793260b, 08/2020,
// https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf) and the 117 product page
// (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117), as used on fluke-115-vs-fluke-117:
// True RMS, CAT III 600V, 6,000 counts + 33-segment bar graph, VoltAlert NCV, AutoVolt LoZ input about 3 kohm,
// 6 A / 10 A AC/DC, capacitance 1 nF to 9,999 uF, resistance to 40 Mohm, frequency to 50 kHz, temperature on the 116 only,
// 167 x 84 x 46 mm, 550 g, one 9 V battery (400 h typical), 3-year warranty.
// Klein MM400 per https://www.kleintools.com/catalog/multimeters/digital-multimeter-auto-ranging-600v (checked 2026-10-26):
// 2 x AAA; 4000-count; 600 V AC/DC; 10 A AC/DC; 40 Mohm; 200 uF; 1 Hz to 50 kHz; duty cycle; 0 to 1000 F (-18 to 538 C);
// diode, continuity; CAT III 600V; 1 m drop; 15.2 x 8 x 4.5 cm; 232 g; thermocouple included; replacement fuses 10 A and
// 500 mA; "This product is no longer in production", replaced by the MM420. Klein's features chart: True RMS and LoZ are not
// on the MM400 (per the Pick). Amazon: no buy box, "See All Buying Options" third-party offers only (checked 2026-10-24).
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, MeterReadout } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-117-vs-klein-mm400";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Klein Tools MM400",
  description:
    "Fluke 117 vs Klein Tools MM400: both CAT III 600V, but only the 117 is True RMS with LoZ and NCV. The MM400 adds temperature and is now discontinued.",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-klein-mm400",
});

const link = "text-accent hover:underline";

/**
 * Ghost voltage as a voltage divider: the stray coupling capacitance in series with the meter's input.
 * A high input resistance takes most of the voltage; a 3 kΩ LoZ input takes almost none.
 */
function DividerDiagram() {
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic of ghost voltage as a voltage divider. A 120 volt live conductor couples through about 500 picofarads of stray capacitance, roughly 5.3 megohms at 60 hertz, into the meter input to neutral. A high-impedance input of about 10 megohms reads most of the 120 volts; the Fluke 117's roughly 3 kilohm LoZ input reads well under one volt."
    >
      <text x="20" y="22" fontSize="10" fontWeight="600" className="fill-accent">120 V live conductor</text>
      <path d="M60 30 V60" className="stroke-accent" strokeWidth="2" />
      <path d="M44 60 H76 M44 68 H76" className="stroke-foreground" strokeWidth="2" />
      <path d="M60 68 V100" className="stroke-foreground" strokeWidth="2" />
      <text x="86" y="62" fontSize="9.5" className="fill-foreground">stray C ≈ 500 pF</text>
      <text x="86" y="75" fontSize="9" className="fill-muted">≈ 5.3 MΩ at 60 Hz</text>
      <circle cx="60" cy="100" r="3" className="fill-foreground" />
      <text x="70" y="104" fontSize="9" className="fill-muted">open conductor</text>
      <path d="M60 100 V120 H130 M60 120 H20 V140" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <rect x="130" y="110" width="84" height="22" rx="4" className="fill-surface stroke-border" strokeWidth="1.3" />
      <text x="172" y="125" fontSize="9" textAnchor="middle" className="fill-foreground">≈10 MΩ input</text>
      <rect x="2" y="140" width="40" height="22" rx="4" className="fill-accent/15 stroke-accent" strokeWidth="1.3" />
      <text x="22" y="155" fontSize="9" textAnchor="middle" className="fill-accent">3 kΩ</text>
      <path d="M214 121 H240 V180 H22 V162" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <path d="M120 180 V188 M112 188 H128" className="stroke-foreground" strokeWidth="1.6" />
      <text x="140" y="194" fontSize="9" className="fill-muted">neutral</text>
      <text x="250" y="112" fontSize="9.5" fontWeight="600" className="fill-foreground">High-Z: ≈106 V</text>
      <text x="250" y="126" fontSize="9" className="fill-muted">looks live</text>
      <text x="50" y="150" fontSize="9.5" fontWeight="600" className="fill-accent">LoZ: ≈0.07 V</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 117 vs Klein Tools MM400",
  path,
  published: "2026-10-26",
  updated: "2026-12-11",
  intro:
    "For remodel and service wiring, the Fluke 117 is the better meter, because its low-impedance AutoVolt input tells a dead conductor that shows phantom voltage from a live one, and the Klein MM400 has no LoZ mode. The MM400's case rests on temperature from an included thermocouple and a 232 g body. Klein has discontinued it, and Amazon sells it only through third-party offers.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 electrician's True RMS multimeter, front view",
    chooseIf: [
      "You open boxes with abandoned or shared runs, where a 3 kΩ LoZ input unmasks induced voltage",
      "You want VoltAlert to flag a live cable before the leads go anywhere near it",
      "You measure loads on LED dimmers or drives, where its True RMS input matters",
      "You want a current model with a 3-year warranty rather than remaining stock",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Klein Tools MM400")!,
    reviewHref: "/multimeters/klein-mm400-review",
    imageAlt: "Klein Tools MM400 auto-ranging multimeter with thermocouple, front view",
    chooseIf: [
      "You check HVAC supply and return temperatures with the included thermocouple",
      "You read PWM duty cycle on fan or dimmer controls",
      "You carry the meter all day and value 232 g over 550 g",
      "A sealed, discounted offer turns up and your work is plain resistive loads on utility power",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "6,000 counts + 33-segment bar graph", b: "4,000 counts" },
    { label: "Low-impedance (LoZ) mode", a: "Yes, AutoVolt, about 3 kΩ", b: "No" },
    { label: "Non-contact voltage", a: "Yes, VoltAlert", b: "No" },
    { label: "Current", a: "6 A and 10 A ranges, AC and DC", b: "10 A AC/DC; separate input fused at 500 mA" },
    { label: "Capacitance", a: "1 nF to 9,999 µF", b: "Up to 200 µF" },
    { label: "Frequency / duty cycle", a: "To 50 kHz / no", b: "1 Hz–50 kHz / yes" },
    { label: "Temperature", a: "Not on the 117 (the 116 has it)", b: "0 to 1000°F (-18 to 538°C), thermocouple included" },
    { label: "Drop rating", a: "Not stated", b: "1 m" },
    { label: "Size / weight", a: "167 × 84 × 46 mm, 550 g", b: "152 × 80 × 45 mm, 232 g" },
    { label: "Battery", a: "One 9V, 400 h typical", b: "2 × AAA" },
    { label: "Status", a: "Current model; 3-year warranty", b: "Discontinued by Klein (MM420 replaces it)" },
  ],
  differences: [
    "Ghost-voltage handling: the 117 has an AutoVolt input of about 3 kΩ; the MM400 has no LoZ mode, and Klein doesn't publish its input impedance.",
    "Live check: VoltAlert non-contact detection is built into the 117; the MM400 has no NCV.",
    "AC response: True RMS on the 117, average-responding on the MM400 per Klein's feature chart.",
    "HVAC extras: the MM400 reads 0 to 1000°F with its included thermocouple and shows duty cycle; the 117 does neither.",
    "Capacitance tops out at 9,999 µF on the 117 and 200 µF on the MM400; both resolve 40 MΩ, 10 A and 50 kHz.",
    "The MM400 weighs 232 g and has a 1 m drop rating; the 117 weighs 550 g. Klein has replaced the MM400 with the MM420.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs MM400 spec by spec</h2>
        <p className="text-muted leading-7 mb-4">
          Line the ranges up and the two meters look alike: 600V AC and DC, 10A, 40 MΩ and 50 kHz on both. They part
          ways on what each one does before and after a measurement: the 117 checks for voltage without contact and
          rejects induced readings; the MM400 adds a temperature probe in a much lighter case.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Illustrative phantom reading on an open conductor coupled through 500 pF to a 120 V run, by meter input impedance (log scale).</>}>
            <BarChart
              log
              items={[
                { label: "10 MΩ input (typical)", value: 106, display: "≈106 V" },
                { label: "1 MΩ input", value: 22, display: "≈22 V" },
                { label: "117 AutoVolt, ≈3 kΩ", value: 0.07, display: "≈0.07 V", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Weight in grams, per each maker. The Klein is well under half the weight.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 550, display: "550 g" },
                { label: "Klein MM400", value: 232, display: "232 g", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Electrician features each maker lists, out of four: True RMS, LoZ, NCV and temperature.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 3, display: "3 of 4", highlight: true },
                { label: "Klein MM400", value: 1, display: "1 of 4 (temperature)" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The phantom-voltage chart is arithmetic, worked through in the next section; the 1 MΩ row is
          120 ÷ √(1 + 5.3²) ≈ 22 V. It shows why input impedance, a number most spec sheets bury, decides whether a dead
          wire looks dead. The weight gap is the MM400&apos;s clearest win: it runs from two AAA cells in a case under
          half the 117&apos;s mass, which suits a meter that lives on a belt.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why LoZ changes the reading on dead wires</h2>
        <p className="text-muted leading-7 mb-4">
          A disconnected conductor that runs beside a live one is joined to it by a little stray capacitance. That
          capacitance and the meter&apos;s input form a voltage divider. A high-impedance input takes most of the voltage
          and shows a believable number; a low-impedance input takes almost none. Klein doesn&apos;t state the
          MM400&apos;s input impedance, so the example below assumes a typical 10 MΩ.
        </p>
        <Figure caption={<>Ghost voltage as a divider: stray capacitance in series with the meter&apos;s input.</>}>
          <DividerDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The arithmetic, as an illustration rather than a measurement: 500 pF at 60 Hz has a reactance of
          1 ÷ (2π × 60 × 500 pF) ≈ 5.3 MΩ. Across a 10 MΩ input, 120V × 10 ÷ √(10² + 5.3²) ≈ 106V. Across the 117&apos;s
          roughly 3 kΩ AutoVolt input, 120V × 0.003 ÷ 5.3 ≈ 0.07V. Real coupling depends on run length and spacing.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Figure caption={<>Illustrative: a high-impedance meter on the open conductor.</>}>
            <MeterReadout value="106" unit="V AC" mode="V~  high-Z" />
          </Figure>
          <Figure caption={<>Illustrative: the Fluke 117 on AutoVolt, same conductor.</>}>
            <MeterReadout value="0.07" unit="V AC" mode="AUTO-V  LoZ" />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          With an MM400 you can still unmask a phantom reading by adding a load across the leads, as explained in{" "}
          <Link href="/multimeters/how-to-measure-voltage-on-a-floating-ground-circuit" className={link}>
            how to measure voltage on a floating ground circuit
          </Link>{" "}
          covers. The 117 does it at the turn of the dial. For more on the 117&apos;s three electrician features, see{" "}
          <Link href="/multimeters/fluke-115-vs-fluke-117" className={link}>
            Fluke 115 vs Fluke 117
          </Link>
          .
        </p>
        <div className="mt-4">
          <KeyIdea title="Buying from remaining stock">
            With no Amazon buy box when we checked, every MM400 offer comes from a third-party seller. Look for a new,
            sealed unit from a well-rated seller, and confirm the thermocouple is in the box. The True RMS side of this
            matchup, with the waveform arithmetic, is covered on{" "}
            <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>
              Fluke 115 vs Klein MM400
            </Link>
            ; the 115 and 117 share that input.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three remodel and service jobs</h2>
        <h3 className="text-lg font-semibold mb-2">An old kitchen with an abandoned run</h3>
        <p className="text-muted leading-7 mb-4">
          You find a capped cable in a box that also carries a live circuit. The MM400 on V AC shows 40-something
          volts (illustrative), which could be a real feed through a failing connection or coupling from the
          neighbor. Switch the 117 to AutoVolt on the same conductor: a reading that collapses toward zero says
          induced; one that holds near line voltage says it is fed from somewhere. Either way, find and lock out the
          source before cutting it.
        </p>
        <h3 className="text-lg font-semibold mb-2">An attic air handler that seems weak</h3>
        <p className="text-muted leading-7 mb-4">
          A first check is the temperature split across the coil. With the MM400&apos;s thermocouple, read the return
          air, then the supply: 76°F and 57°F (illustrative) is a 19°F split, which you compare with the equipment
          maker&apos;s target. The 117 has no temperature input, so this is the MM400&apos;s job, or a Fluke 116&apos;s.
        </p>
        <h3 className="text-lg font-semibold mb-2">A dimmed LED circuit that trips a GFCI</h3>
        <p className="text-muted leading-7 mb-4">
          Measuring the circuit&apos;s current through the meter&apos;s 10 A input on a dimmed LED load is where
          True RMS matters: the MM400&apos;s average-responding input can misstate the current. The 117 reads it
          correctly. Our{" "}
          <Link href="/multimeters/why-does-my-gfci-outlet-keep-tripping" className={link}>
            GFCI tripping guide
          </Link>{" "}
          covers what else to check.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs Klein MM400: which should you buy?</h2>
        <DataTable
          head={["You are…", "Better fit", "Why"]}
          rows={[
            ["Residential or commercial electrician", "Fluke 117", "LoZ, NCV and True RMS on the same CAT III 600V rating"],
            ["Homeowner replacing switches and outlets", "Fluke 117", "A live check before contact, and no false alarms on dead wires"],
            ["HVAC tech who needs temperature", "Klein MM400, or Fluke 116", "The 117 has no temperature input"],
            ["Working on dimmers, LED drivers or VFDs", "Fluke 117", "True RMS reads distorted AC correctly"],
            ["Remodeler opening old boxes with mixed runs", "Fluke 117", "AutoVolt LoZ sorts induced from fed conductors"],
            ["Wants a light toolbag meter", "Klein MM400", "232 g against 550 g"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Other meters, sorted by who uses them:{" "}
          <Link href="/multimeters/best-multimeter-for-electricians" className={link}>
            best multimeter for electricians
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/best-multimeter-for-home-use" className={link}>
            best multimeter for home use
          </Link>
          .
        </p>
      </section>

      <Callout title="Safety: a low reading on LoZ is not permission to touch">
        LoZ tells you a reading was induced, not that the circuit is safe to work on. Turn off the breaker, lock and tag
        it, and test live-dead-live with the leads on a known source before and after. NCV on the 117 is only a first
        check: it can miss voltage through shielded cable and cannot sense DC. Both meters are CAT III 600V, so neither
        belongs at the meter base or service drop; that is utility or licensed electrician work.
      </Callout>
    </>
  ),
  bottomLine:
    "Pick the Fluke 117 for wiring work: its LoZ input and VoltAlert answer the question \"is this conductor really live?\" faster and more reliably, and it adds True RMS and a 3-year warranty. Pick the Klein MM400 only if temperature and duty cycle matter more to you than LoZ, and you find a sealed unit at a clear discount.",
  faqs: [
    {
      question: "Why does my meter show voltage on a wire that's switched off?",
      answer:
        "Usually because a high-impedance meter is reading voltage coupled from a nearby live cable. Meters like the MM400 draw almost no current, so even weak coupling shows tens of volts. The Fluke 117's AutoVolt position loads the conductor through about 3 kΩ, and induced voltage collapses toward zero. A reading that stays high on LoZ means the wire is genuinely fed.",
    },
    {
      question: "Does VoltAlert on the Fluke 117 replace a separate voltage tester?",
      answer:
        "Not entirely. VoltAlert is a convenient first check that saves carrying a separate pen, but non-contact sensing can miss voltage inside shielded or metal-clad cable and can't detect DC. Treat a silent VoltAlert as \"probably dead\" and confirm with the test leads. The Klein MM400 has no NCV, so its owners need a separate pen anyway.",
    },
    {
      question: "Can the Klein MM400 check an AC system's temperature split?",
      answer:
        "Yes. It ships with a thermocouple and reads 0 to 1000°F (-18 to 538°C), so you can measure return and supply air in turn and subtract. The Fluke 117 has no temperature function; in Fluke's 110 Series only the 116 does. For refrigerant line temperatures, a pipe-clamp probe is more practical than a bead thermocouple.",
    },
    {
      question: "Do the Fluke 117 and Klein MM400 have the same safety rating?",
      answer:
        "Yes. Both are CAT III 600V, the category for panels, feeders and fixed building wiring. Neither carries CAT IV, so neither belongs on the line side of the main breaker or at outdoor feeders. For that work, a CAT IV 600V meter such as the Fluke 87V or Fluke 179 is the right class of tool.",
    },
    {
      question: "Is the Fluke 117 worth it for a homeowner?",
      answer:
        "It can be, if you do your own electrical work. VoltAlert gives a quick first check on outlets and cords, and LoZ stops ghost voltage on old or shared wiring from fooling you. If you only check batteries and fuses a few times a year, a cheaper True RMS meter will do, and our home-use guide lists several.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Klein MM400 review", href: "/multimeters/klein-mm400-review" },
    { label: "Fluke 115 vs Klein MM400", href: "/multimeters/fluke-115-vs-klein-mm400" },
    { label: "Fluke 115 vs Fluke 117", href: "/multimeters/fluke-115-vs-fluke-117" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
    { label: "Best multimeter for home & DIY", href: "/multimeters/best-multimeter-for-home-use" },
  ],
};

export default function Fluke117VsKleinMm400Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
