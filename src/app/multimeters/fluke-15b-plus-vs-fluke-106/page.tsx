// Specs per Fluke, checked 2026-10-26:
// - Fluke 15B+ product page spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-15b-plus
//   (4.000/40.00/400.0/1000 V ranges, DC ±(0.5% + 3), AC 40–500 Hz ±(1.0% + 3); 400.0 µA to 10.00 A AC/DC ±(1.5% + 3),
//   AC current 40–400 Hz; fuses 440 mA and 11 A; capacitance 40.00 nF to 1000 µF; diode 2.000 V, <0.6 mA;
//   4,000 counts, 3 updates/s, backlight; 2 × AA, 500 h minimum; 183 × 91 × 49.5 mm, 455 g; IP 40; 1000 V max to earth).
// - Fluke 106 product page spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-106
//   (6.000/60.00/600.0 V ranges, DC ±(0.5% + 3), AC 40–500 Hz ±(1.0% + 3); 4.000 A and 10.00 A AC/DC ±(1.5% + 3),
//   AC current 40–200 Hz; one 11 A fuse; capacitance 50.00 nF to 1000 µF; 6,000 counts, 3 updates/s;
//   2 × AAA, 200 h minimum; 142 × 69 × 28 mm, 200 g; CAT III 600V; IP 40).
// Diode test is a 107-only function in the 106/107 family per the Fluke 106/107 users manual.
// Worked accuracy and resolution figures below are arithmetic on those published specs, not measurements.
// Rewritten 2026-12-11 around electronics-bench use; LED, battery and sleep-current values are illustrative.
// 15B+ diode test about 2 V open circuit, under 0.6 mA, and the 106 10 A range time limit kept from the earlier page text.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, MeterReadout } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MULTIMETER_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-15b-plus-vs-fluke-106";

export const metadata = buildMetadata({
  title: "Fluke 15B+ vs Fluke 106",
  description:
    "Fluke 15B+ vs Fluke 106 for electronics projects: µA and mA ranges plus a diode test, or a 200 g Fluke with 6,000 counts but nothing below 4 A. Compared.",
  image: picks.find((p) => p.name === "Fluke 15B+")!.image,
  path: "/multimeters/fluke-15b-plus-vs-fluke-106",
});

const link = "text-accent hover:underline";

/** Current paths inside each meter: the 15B+ has two fused current inputs, the 106 one. */
function CurrentPathDiagram() {
  const box = "fill-surface stroke-border";
  return (
    <svg
      viewBox="0 0 360 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: the Fluke 15B+ routes current through either a 440 mA fused input for microamp and milliamp ranges or an 11 A fused input for amp ranges, while the Fluke 106 has only the 11 A fused input feeding its 4 A and 10 A ranges"
    >
      <text x="10" y="16" fontSize="11" fontWeight="700" className="fill-accent">Fluke 15B+</text>
      <rect x="10" y="26" width="70" height="26" rx="5" className={box} strokeWidth="1.2" />
      <text x="45" y="43" fontSize="9.5" textAnchor="middle" className="fill-foreground">µA / mA jack</text>
      <rect x="10" y="62" width="70" height="26" rx="5" className={box} strokeWidth="1.2" />
      <text x="45" y="79" fontSize="9.5" textAnchor="middle" className="fill-foreground">A jack</text>
      <line x1="80" y1="39" x2="120" y2="39" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="80" y1="75" x2="120" y2="75" className="stroke-foreground" strokeWidth="1.5" />
      <rect x="120" y="30" width="62" height="18" rx="9" className="fill-accent/15 stroke-accent" strokeWidth="1.2" />
      <text x="151" y="43" fontSize="9" textAnchor="middle" className="fill-accent">440 mA fuse</text>
      <rect x="120" y="66" width="62" height="18" rx="9" className="fill-accent/15 stroke-accent" strokeWidth="1.2" />
      <text x="151" y="79" fontSize="9" textAnchor="middle" className="fill-accent">11 A fuse</text>
      <line x1="182" y1="39" x2="214" y2="39" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="182" y1="75" x2="214" y2="75" className="stroke-foreground" strokeWidth="1.5" />
      <text x="218" y="36" fontSize="9" className="fill-foreground">400.0 µA, 4000 µA,</text>
      <text x="218" y="47" fontSize="9" className="fill-foreground">40.00 mA, 400.0 mA</text>
      <text x="218" y="79" fontSize="9" className="fill-foreground">4.000 A, 10.00 A</text>

      <line x1="10" y1="106" x2="350" y2="106" className="stroke-border" strokeWidth="0.8" strokeDasharray="4 3" />

      <text x="10" y="128" fontSize="11" fontWeight="700" className="fill-accent">Fluke 106</text>
      <rect x="10" y="138" width="70" height="26" rx="5" className={box} strokeWidth="1.2" />
      <text x="45" y="155" fontSize="9.5" textAnchor="middle" className="fill-foreground">A jack</text>
      <line x1="80" y1="151" x2="120" y2="151" className="stroke-foreground" strokeWidth="1.5" />
      <rect x="120" y="142" width="62" height="18" rx="9" className="fill-accent/15 stroke-accent" strokeWidth="1.2" />
      <text x="151" y="155" fontSize="9" textAnchor="middle" className="fill-accent">11 A fuse</text>
      <line x1="182" y1="151" x2="214" y2="151" className="stroke-foreground" strokeWidth="1.5" />
      <text x="218" y="155" fontSize="9" className="fill-foreground">4.000 A, 10.00 A</text>
      <text x="10" y="190" fontSize="9" className="fill-muted">No µA/mA input: the smallest current step is 0.001 A (1 mA).</text>
      <text x="10" y="203" fontSize="9" className="fill-muted">Both meters share the COM jack and a separate V/Ω jack (not drawn).</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MULTIMETER_TOPICS,
  category: "multimeters",
  heading: "Fluke 15B+ vs Fluke 106",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For electronics projects, the Fluke 15B+ is the right pick: it measures from 0.1 µA up to 10A and has a diode test, so it can check an LED's current, a microcontroller's sleep draw and a part's polarity. The Fluke 106 shows 5 V rails with one more digit, but its smallest current range is 4 A and it has no diode test, so it suits a maker only as a pocket voltage checker.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 15B+")!,
    imageAlt: "Fluke 15B+ digital multimeter, front view",
    chooseIf: [
      "You build battery-powered projects and need to see sleep current in microamps",
      "You set LED and transistor currents in milliamps and want readings to 0.01 mA",
      "You sort diodes and check LED polarity with a diode-test range",
      "Your meter lives on the bench, where AA cells rated for 500 hours suit long sessions",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 106")!,
    imageAlt: "Fluke 106 palm-sized digital multimeter, front view",
    chooseIf: [
      "Your projects run from USB or 5 V supplies and you mostly read rail voltages",
      "You want a 200 g meter that travels to a makerspace or club meeting in a pocket",
      "Any current you measure is motor or heater current in whole amps",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "4,000 counts, backlit", b: "6,000 counts" },
    { label: "Volts ranges", a: "4.000 / 40.00 / 400.0 / 1000 V", b: "6.000 / 60.00 / 600.0 V" },
    { label: "DC volts accuracy", a: "±(0.5% + 3)", b: "±(0.5% + 3)" },
    { label: "Safety rating detail", a: "CAT III 600V; 1000V max to earth", b: "CAT III 600V" },
    { label: "Current ranges", a: "400.0 µA to 10.00 A AC/DC", b: "4.000 A and 10.00 A AC/DC" },
    { label: "Current fuses", a: "440 mA and 11 A", b: "11 A" },
    { label: "AC current bandwidth", a: "40 to 400 Hz", b: "40 to 200 Hz" },
    { label: "Diode test", a: "Yes, 2.000 V range", b: "No" },
    { label: "Capacitance", a: "40.00 nF to 1,000 µF", b: "50.00 nF to 1,000 µF" },
    { label: "Frequency / temperature", a: "No / No", b: "No / No" },
    { label: "Size / weight", a: "183 × 91 × 49.5 mm, 455 g", b: "142 × 69 × 28 mm, 200 g" },
    { label: "Battery", a: "2 × AA, 500 h minimum", b: "2 × AAA, 200 h minimum" },
    { label: "Warranty", a: "1 year (users manual)", b: "2 years" },
  ],
  differences: [
    "Small current: the 15B+ has 400.0 µA, 4000 µA, 40.00 mA and 400.0 mA ranges on a 440 mA fuse; the 106 starts at 4.000 A, so its finest step is 1 mA.",
    "Diode test: the 15B+ has a 2.000 V diode range; Fluke reserves diode test for the 107 in the 106/107 family.",
    "Resolution between 4 V and 6 V: the 106's 6,000 counts keep a 5 V rail on its 6.000 V range (1 mV steps); the 15B+ moves to 40.00 V (10 mV steps).",
    "Identical: ±(0.5% + 3) DC volts, resistance to 40.00 MΩ, and capacitance to 1,000 µF on both.",
    "Battery: 2 × AA rated for at least 500 hours on the 15B+, against 2 × AAA and 200 hours on the 106.",
    "Size and warranty: the 106 is 200 g with a two-year warranty; the 15B+ is 455 g with one year in its manual.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The maker&apos;s bench: which readings matter</h2>
        <p className="text-muted leading-7 mb-4">
          A hobby electronics bench asks a meter for three things more than any others: rail voltages, the current a
          circuit draws, and whether a component is the right way round. The 106 handles the first very well. It
          cannot do the third, and it can only do the second for loads above roughly a tenth of an amp, where its
          1 mA steps start to mean something.
        </p>
        <DataTable
          head={["Current range", "Fluke 15B+", "Fluke 106", "Typical bench use (illustrative)"]}
          rows={[
            ["400.0 µA (0.1 µA steps)", "Yes", "No", "Microcontroller deep sleep"],
            ["4000 µA (1 µA steps)", "Yes", "No", "Sensor modules idling"],
            ["40.00 mA (0.01 mA steps)", "Yes", "No", "LEDs, small relays, 4–20 mA loops"],
            ["400.0 mA (0.1 mA steps)", "Yes", "No", "A board running with Wi-Fi active"],
            ["4.000 A (1 mA steps)", "Yes", "Yes", "Motors, LED strips"],
            ["10.00 A (10 mA steps)", "Yes", "Yes, for under 7 minutes at a time", "Heaters, large motors"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The reason is inside the case. Low current ranges need a larger shunt resistor and their own lower-rated
          fuse. Fluke lists a 440 mA fuse and an 11 A fuse on the 15B+, and only the 11 A fuse on the 106, so the
          pocket meter physically starts at amps.
        </p>
        <Figure caption={<>Current paths per the fuses and ranges Fluke publishes for each meter.</>}>
          <CurrentPathDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: setting an LED&apos;s current</h2>
        <p className="text-muted leading-7 mb-4">
          Take an illustrative red LED on a 5 V rail with a 150 Ω series resistor. If the LED drops about 2 V, the
          resistor carries (5 − 2) ÷ 150 = 20 mA. You confirm that by opening the circuit and putting the meter in
          series. The 15B+ reads it on 40.00 mA; the 106 has to use 4.000 A.
        </p>
        <Figure
          caption={
            <>
              Worked arithmetic on Fluke&apos;s ±(1.5% + 3 counts) current spec for an illustrative 20 mA LED current,
              in mA. Not a measurement.
            </>
          }
        >
          <BarChart
            items={[
              { label: "15B+ on 40.00 mA", value: 0.33, display: "±0.33 mA", highlight: true },
              { label: "106 on 4.000 A", value: 3.3, display: "±3.3 mA" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The sums: 1.5% of 20 mA is 0.3 mA. Three counts on the 40.00 mA range add 0.03 mA, for ±0.33 mA. Three
          counts on the 4.000 A range add 3 mA, for ±3.3 mA, which is about a sixth of the reading. The 106 would tell
          you the LED is lit and drawing something near 0.020 A. It can&apos;t tell 18 mA from 22 mA with any
          confidence. Our guide to{" "}
          <Link href="/multimeters/how-to-test-a-current-limiting-resistor-with-a-multimeter" className={link}>
            testing a current-limiting resistor
          </Link>{" "}
          covers the resistor side of the same check.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: will the battery last a season?</h2>
        <p className="text-muted leading-7 mb-4">
          A weather station or soil sensor spends most of its life asleep, so its sleep current decides battery life.
          On the 15B+&apos;s 400.0 µA range, an illustrative 45.0 µA reading carries ±(0.675 + 0.3) ≈ ±1.0 µA. Divide
          an illustrative 2,000 mAh pack by 0.045 mA and you get about 44,000 hours, roughly five years before
          self-discharge and wake-ups are counted. The 106 shows 0.000 A for the same circuit.
        </p>
        <p className="text-muted leading-7">
          One practical point: every series meter adds a small voltage drop across its shunt, and on the most
          sensitive ranges that drop can be enough to brown out a board as it wakes and draws a burst of current.
          If a project resets when you insert the meter, step up one range for the wake period. Our{" "}
          <Link href="/multimeters/how-to-measure-current-consumption-of-an-arduino-with-a-multimeter" className={link}>
            Arduino current guide
          </Link>{" "}
          shows the wiring.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: sorting parts and reading rails</h2>
        <p className="text-muted leading-7 mb-4">
          The 15B+&apos;s diode range drives about 2 V at under 0.6 mA, per Fluke. That is enough to show a silicon
          rectifier&apos;s forward drop and to tell a red or green LED&apos;s anode from its cathode. Blue and white
          LEDs typically need around 3 V to conduct, more than a 2 V test source supplies, so expect OL on those
          rather than a dead part. Without a diode range, the 106 can only show a rough resistance reading across a
          junction, which is far less useful. See{" "}
          <Link href="/multimeters/how-to-test-a-diode-with-a-multimeter" className={link}>
            how to test a diode
          </Link>{" "}
          for readings to expect.
        </p>
        <p className="text-muted leading-7 mb-4">
          Rail checks are where the 106 earns its place. A 5 V USB rail falls between the 15B+&apos;s 4.000 V and
          40.00 V ranges, so it reads to 10 mV. The 106 keeps it on 6.000 V and reads to 1 mV.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <Figure caption={<>Illustrative only: a 5 V rail on the 15B+, ±0.055 V by Fluke&apos;s spec.</>}>
            <MeterReadout value="5.03" unit="V DC" mode="40.00 V range" />
          </Figure>
          <Figure caption={<>Illustrative only: the same rail on the 106, ±0.028 V by Fluke&apos;s spec.</>}>
            <MeterReadout value="5.031" unit="V DC" mode="6.000 V range" />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The ± figures are 0.5% of 5 V (0.025 V) plus three counts: 0.03 V on the 40.00 V range, 0.003 V on 6.000 V.
          For a 3.3 V rail both meters sit on a 1 mV range and tie.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 15B+ or 106 for your projects?</h2>
        <DataTable
          head={["Your project work", "Better fit", "Deciding spec"]}
          rows={[
            ["ESP32 or Arduino sensor nodes on batteries", "Fluke 15B+", "400.0 µA range with 0.1 µA steps"],
            ["LED builds and current-limit resistors", "Fluke 15B+", "40.00 mA range, ±0.33 mA at 20 mA"],
            ["Sorting a drawer of diodes and LEDs", "Fluke 15B+", "2.000 V diode test"],
            ["Checking USB power banks and 5 V supplies", "Fluke 106", "6.000 V range reads the millivolt digit"],
            ["Robot or e-bike motor current", "Either", "Both have 4.000 A and 10.00 A at ±(1.5% + 3)"],
            ["Taking a meter to a repair café in a pocket", "Fluke 106", "200 g, 28 mm thick"],
          ]}
        />
        <div className="mt-4">
          <KeyIdea title="Frequency is missing from both">
            Neither meter reads frequency or duty cycle, so PWM and oscillator checks need another tool. The Fluke 107
            adds both to the 106&apos;s body; see{" "}
            <Link href="/multimeters/fluke-15b-plus-vs-fluke-107" className={link}>
              Fluke 15B+ vs 107
            </Link>
            . For the step that adds frequency and temperature to the 15B+&apos;s case, see{" "}
            <Link href="/multimeters/fluke-17b-plus-vs-fluke-15b-plus" className={link}>
              Fluke 17B+ vs 15B+
            </Link>
            .
          </KeyIdea>
        </div>
      </section>

      <Callout title="Safety: bench habits that protect the meter and the project">
        Move the red lead back to the V/Ω jack before you measure voltage again: a lead left in a current jack across a
        supply is a dead short through the fuse. Don&apos;t probe a project&apos;s mains-side power supply while it is
        plugged in, and never measure current on a circuit that can exceed the jack&apos;s fuse rating. Both meters are
        CAT III 600V; the 15B+&apos;s 1000 V reading does not raise that category.
      </Callout>
    </>
  ),
  bottomLine:
    "For an electronics bench, the 15B+ is clearly the better meter: microamp and milliamp ranges, a diode test and long AA battery life cover the work makers do every day. The 106 is a fine pocket voltmeter with a sharper 5 V reading and a two-year warranty, but it can't measure the small currents most projects run on.",
  faqs: [
    {
      question: "Can the Fluke 106 measure an Arduino's current draw?",
      answer:
        "Only roughly, and only while the board is awake and drawing tens of milliamps. The 106's smallest range is 4.000 A, with 1 mA steps and a three-count error of 3 mA. It cannot see sleep current at all. The 15B+ reads the same board on its 400.0 mA, 40.00 mA or 400.0 µA ranges.",
    },
    {
      question: "Can the Fluke 15B+ test white and blue LEDs?",
      answer:
        "Usually not on its diode range. Fluke specifies about 2 V of open-circuit test voltage, and white or blue LEDs typically need around 3 V to conduct, so the meter shows OL. Red, yellow and green LEDs and silicon diodes read normally. For higher-voltage LEDs, power them through a resistor and read current instead.",
    },
    {
      question: "Which meter keeps better track of a USB power bank's output?",
      answer:
        "The 106, for voltage. A 5 V output sits on its 6.000 V range with 1 mV steps, where the 15B+ jumps to 40.00 V and 10 mV steps. For the current the power bank delivers, both meters can use their 4.000 A range, but only the 15B+ can read small standby currents.",
    },
    {
      question: "Does the 15B+ blow its fuse easily on bench work?",
      answer:
        "The 15B+ protects its µA and mA ranges with a 440 mA fuse, so connecting those ranges across a supply, or putting more than about 400 mA through them, can open it. That is normal protection rather than a weakness. Switch to the A jack for unknown currents first, then step down once you know the draw is small.",
    },
    {
      question: "Is the Fluke 106's two-year warranty worth choosing it over the 15B+?",
      answer:
        "Only if the 106's functions already cover your work. The 106 carries two years against the one year in the 15B+ users manual, but warranty doesn't add a milliamp range or a diode test. For a maker who measures small currents, the 15B+ is the more useful meter despite the shorter warranty.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 15B+ review", href: "/multimeters/fluke-15b-plus-review" },
    { label: "Fluke 106 review", href: "/multimeters/fluke-106-review" },
    { label: "Fluke 15B+ vs Fluke 107", href: "/multimeters/fluke-15b-plus-vs-fluke-107" },
    { label: "Fluke 106 vs Fluke 107", href: "/multimeters/fluke-106-vs-fluke-107" },
    { label: "How to measure microamps with a multimeter", href: "/multimeters/how-to-measure-microamps-with-a-multimeter" },
    { label: "Best multimeters for measuring microamps", href: "/multimeters/best-multimeters-for-measuring-microamps" },
  ],
};

export default function Fluke15BPlusVsFluke106Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
