// Educational tool page. Ohm's law and the power formulas are standard physics; worked examples use round
// illustrative numbers. Calculator math: src/lib/tools/ohms-law.ts, checked by automation/check-tools-math.mjs.
// Product notes reuse verified Pick specs only.
import Link from "@/components/AppLink";
import { BarChart, Callout, DataTable, Figure, KeyIdea, ProductStrip } from "@/components/HowTo";
import { OhmsLawCalculator } from "@/components/tools/OhmsLawCalculator";
import { ToolShell, TOOLS } from "@/components/tools/ToolShell";
import { pickByName } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Free Ohm's law calculator: enter any two of voltage, current, resistance or power and get the other two, with unit prefixes and the formula used for each.";

export const metadata = buildMetadata({
  title: "Ohm's Law Calculator: Volts, Amps, Ohms, Watts",
  description,
  path: "/tools/ohms-law-calculator",
});

const link = "text-accent hover:underline";
const fluke115 = pickByName("Fluke 115");
const fluke87v = pickByName("Fluke 87V");
const fluke179 = pickByName("Fluke 179");

/** A simple series loop (source, resistor, ammeter) beside the V = I x R triangle. */
function OhmsLawDiagram() {
  return (
    <svg
      viewBox="0 0 420 200"
      className="w-full h-auto"
      role="img"
      aria-label="Left: a circuit loop with a 12 volt battery, a 6 ohm resistor and an ammeter in series reading 2 amps, with a voltmeter across the resistor reading 12 volts. Right: the Ohm's law triangle with V on top and I and R side by side underneath; cover the quantity you want and the other two show the formula, so V equals I times R, I equals V over R and R equals V over I."
    >
      {/* circuit */}
      <path d="M40 40 H200 V64 M200 136 V160 H40 V40" fill="none" className="stroke-foreground" strokeWidth="2" />
      <rect x="28" y="80" width="24" height="40" className="fill-surface-raised" />
      <line x1="28" y1="92" x2="52" y2="92" className="stroke-foreground" strokeWidth="3" />
      <line x1="34" y1="104" x2="46" y2="104" className="stroke-foreground" strokeWidth="3" />
      <text x="14" y="88" fontSize="10" className="fill-foreground">+</text>
      <text x="10" y="140" fontSize="11" fontWeight="700" className="fill-foreground">12 V</text>
      <path d="M200 64 L212 70 L188 82 L212 94 L188 106 L212 118 L188 130 L200 136" fill="none" className="stroke-accent" strokeWidth="2" strokeLinejoin="round" />
      <text x="180" y="104" fontSize="11" fontWeight="700" textAnchor="end" className="fill-accent">6 Ω</text>
      <circle cx="120" cy="160" r="15" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="120" y="164" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">A</text>
      <text x="120" y="192" fontSize="10" textAnchor="middle" className="fill-muted">reads 2 A</text>
      <path d="M200 50 H250 M200 150 H250 M250 50 V82 M250 118 V150" fill="none" className="stroke-muted" strokeWidth="1.2" strokeDasharray="3 3" />
      <circle cx="250" cy="100" r="15" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="250" y="104" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">V</text>
      <text x="250" y="30" fontSize="10" textAnchor="middle" className="fill-muted">reads 12 V</text>
      {/* triangle */}
      <path d="M345 25 L410 150 H280 Z" className="fill-surface stroke-accent" strokeWidth="2" strokeLinejoin="round" />
      <line x1="311" y1="95" x2="379" y2="95" className="stroke-accent" strokeWidth="1.5" />
      <line x1="345" y1="95" x2="345" y2="150" className="stroke-accent" strokeWidth="1.5" />
      <text x="345" y="80" fontSize="20" fontWeight="700" textAnchor="middle" className="fill-foreground">V</text>
      <text x="320" y="132" fontSize="18" fontWeight="700" textAnchor="middle" className="fill-foreground">I</text>
      <text x="370" y="132" fontSize="18" fontWeight="700" textAnchor="middle" className="fill-foreground">R</text>
      <text x="345" y="175" fontSize="10" textAnchor="middle" className="fill-muted">V = I × R</text>
      <text x="345" y="190" fontSize="10" textAnchor="middle" className="fill-muted">12 V = 2 A × 6 Ω</text>
    </svg>
  );
}

export default function OhmsLawCalculatorPage() {
  return (
    <ToolShell
      title="Ohm's Law Calculator"
      description={description}
      path="/tools/ohms-law-calculator"
      published="2026-12-23"
      related="multimeters"
      intro={
        <>
          Ohm&apos;s law says voltage equals current times resistance (V = I × R), and power is voltage times current
          (P = V × I). Know any two of those four quantities and the other two follow. Type two values below, pick
          the unit prefix (mA, kΩ and so on), and the calculator solves the rest and shows which formula it used.
        </>
      }
      toc={[
        { id: "calculator", label: "The calculator" },
        { id: "formulas", label: "All twelve formulas" },
        { id: "how-it-works", label: "How Ohm's law works" },
        { id: "examples", label: "Worked examples" },
        { id: "household", label: "Household loads in amps" },
        { id: "limits", label: "Where Ohm's law gets tricky" },
      ]}
      faq={[
        {
          q: "How do you calculate current from voltage and resistance?",
          a: "Divide the voltage by the resistance: I = V ÷ R. A 9 V battery across a 1 kΩ resistor drives 9 ÷ 1,000 = 0.009 A, or 9 mA. Keep the units consistent: volts divided by ohms gives amps, and volts divided by kilohms gives milliamps, which is a handy shortcut for electronics work.",
        },
        {
          q: "How many amps does a 1,500 W heater draw at 120 V?",
          a: "Current is power divided by voltage, so 1,500 ÷ 120 = 12.5 A. That's why a large space heater can trip a 15 A breaker when something else is running on the same circuit. Many electricians plan continuous loads at no more than 80% of the breaker rating, which is 12 A on a 15 A circuit.",
        },
        {
          q: "What size resistor do I need for an LED?",
          a: "Subtract the LED's forward voltage from the supply, then divide by the current you want. For a red LED (about 2 V) on 5 V at 20 mA: (5 − 2) ÷ 0.02 = 150 Ω. The resistor dissipates 0.02² × 150 = 0.06 W, so a standard 1/4 W part has plenty of margin. Check the LED's datasheet for its real figures.",
        },
        {
          q: "Does Ohm's law work for AC?",
          a: "For purely resistive loads like heaters and incandescent lamps, yes, using RMS voltage and current. For motors, transformers and electronics with capacitors or inductors, the opposition to current is impedance, which changes with frequency, and voltage and current can be out of step. Real power is then less than volts times amps.",
        },
        {
          q: "Why does my measured resistance not match V ÷ I?",
          a: "Usually because resistance changes with temperature. A heating element or bulb filament measured cold on an ohmmeter reads much lower than its hot operating resistance, so the cold figure overstates the current. Meter lead resistance, a weak battery under load and contact resistance in connectors also shift small readings.",
        },
        {
          q: "What is the difference between watts and volt-amps?",
          a: "Watts measure real power, the energy actually converted to heat, light or motion. Volt-amps are simply RMS volts times RMS amps. On a resistive load the two are equal. On motors and switch-mode supplies the current is shifted or distorted, so volt-amps exceed watts, which is why UPS and generator ratings quote both.",
        },
      ]}
      next={[
        {
          href: "/multimeters/what-is-electric-current",
          title: "What Is Electric Current?",
          desc: "Amps, Ohm's law and 120 vs 240 V explained, with how to measure current.",
        },
        {
          href: "/tools/resistor-color-code-calculator",
          title: "Resistor Color Code Calculator",
          desc: "Decode the bands on the resistor you just sized.",
        },
      ]}
    >
      <section id="calculator">
        <h2 className="text-xl font-semibold mb-3">The calculator</h2>
        <p className="text-muted leading-7 mb-5">
          Fill in exactly two boxes and leave the other two empty. Each box has its own unit menu, so you can enter
          20 mA and 4.7 kΩ directly instead of converting to amps and ohms first. Results are rounded to four
          significant figures and shown with the most readable prefix.
        </p>
        <OhmsLawCalculator />
      </section>

      <section id="formulas">
        <h2 className="text-xl font-semibold mb-3">All twelve Ohm&apos;s law and power formulas</h2>
        <p className="text-muted leading-7 mb-4">
          Combining V = I × R with P = V × I gives three ways to reach each quantity. The calculator picks the one that
          matches the two values you entered.
        </p>
        <DataTable
          head={["To find", "From V and I", "From V and R", "From I and R", "From P and one other"]}
          mono={[1, 2, 3, 4]}
          rows={[
            ["Voltage (V)", "given", "given", "I × R", "P ÷ I or √(P × R)"],
            ["Current (I)", "given", "V ÷ R", "given", "P ÷ V or √(P ÷ R)"],
            ["Resistance (R)", "V ÷ I", "given", "given", "V² ÷ P or P ÷ I²"],
            ["Power (P)", "V × I", "V² ÷ R", "I² × R", "given"],
          ]}
        />
      </section>

      <section id="how-it-works">
        <h2 className="text-xl font-semibold mb-3">How Ohm&apos;s law works</h2>
        <p className="text-muted leading-7 mb-4">
          Voltage is the push, current is the flow, and resistance is how hard the path pushes back. Double the
          voltage across a fixed resistor and the current doubles; double the resistance at a fixed voltage and the
          current halves. That straight-line relationship holds for ordinary resistors, wire and heating elements
          across a wide range, which is what makes the law so useful at the bench.
        </p>
        <Figure caption="A 12 V source across 6 Ω drives 2 A. The triangle is a memory aid: cover the quantity you want, and the remaining two show whether to multiply (side by side) or divide (one above the other).">
          <OhmsLawDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Power is the rate at which that current turns into heat. In the loop above, P = 12 V × 2 A = 24 W, and every
          one of those watts warms the resistor. Because P = I² × R, power climbs with the square of current: double
          the current through the same resistor and it has to shed four times the heat. That&apos;s the reason
          resistors, wires and fuses all carry power or current ratings, not just values.
        </p>
        <KeyIdea title="Size parts with margin">
          A common rule of thumb is to choose a resistor rated for at least twice the power it will dissipate. A part
          running at its full rating is legally in spec but hot enough to discolor a board and drift in value over
          time.
        </KeyIdea>
      </section>

      <section id="examples">
        <h2 className="text-xl font-semibold mb-3">Worked examples</h2>
        <p className="text-muted leading-7 mb-4">
          These use round illustrative numbers; plug your own into the calculator above.
        </p>
        <DataTable
          head={["Job", "Known", "Working", "Answer"]}
          rows={[
            ["LED on a 5 V rail", "5 V − 2 V LED, 20 mA", "3 V ÷ 0.02 A; 0.02² × 150", "150 Ω, 0.06 W"],
            ["Car headlight bulb", "12 V, 60 W", "60 W ÷ 12 V", "5 A"],
            ["Space heater", "120 V, 1,500 W", "1,500 ÷ 120; 120² ÷ 1,500", "12.5 A, 9.6 Ω hot"],
            ["Pull-up resistor", "3.3 V, 10 kΩ", "3.3 ÷ 10,000", "0.33 mA"],
            ["Soldering iron element", "24 V, 65 W", "24² ÷ 65", "about 8.9 Ω hot"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The heater and iron figures are hot resistances. Measure either element cold with a meter and you&apos;ll
          see a lower number, because metal resistance rises with temperature; our guide to{" "}
          <Link href="/multimeters/how-to-measure-resistance-of-a-heating-element-with-a-multimeter" className={link}>
            measuring a heating element&apos;s resistance
          </Link>{" "}
          explains what a healthy reading looks like. For the iron side, see{" "}
          <Link href="/soldering-irons/what-wattage-soldering-iron-do-i-need" className={link}>
            what wattage soldering iron you need
          </Link>
          .
        </p>
      </section>

      <section id="household">
        <h2 className="text-xl font-semibold mb-3">Household loads in amps at 120 V</h2>
        <p className="text-muted leading-7 mb-4">
          I = P ÷ V turns any appliance&apos;s wattage label into the current it pulls from the circuit. Illustrative
          nameplate wattages:
        </p>
        <Figure caption="Current drawn at 120 V, from I = P ÷ V. Illustrative wattages; read the label on your own appliance.">
          <BarChart
            items={[
              { label: "LED bulb, 10 W", value: 0.083, display: "0.08 A" },
              { label: "Laptop charger, 65 W", value: 0.54, display: "0.54 A" },
              { label: "Microwave, 1,000 W", value: 8.3, display: "8.3 A" },
              { label: "Space heater, 1,500 W", value: 12.5, display: "12.5 A", highlight: true },
              { label: "Hair dryer, 1,800 W", value: 15, display: "15 A" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Add up everything that runs at once on one circuit and compare it with the breaker. A hair dryer and a
          space heater together ask for 27.5 A, well past a 15 A or 20 A breaker. If a breaker keeps tripping, our
          guide to a{" "}
          <Link href="/multimeters/circuit-drawing-too-much-current" className={link}>
            circuit drawing too much current
          </Link>{" "}
          walks through finding the cause.
        </p>
      </section>

      <section id="limits">
        <h2 className="text-xl font-semibold mb-3">Where Ohm&apos;s law gets tricky</h2>
        <p className="text-muted leading-7 mb-4">
          Diodes, LEDs and transistors aren&apos;t linear, so you can&apos;t give them a single resistance; you treat
          their forward voltage as fixed and apply Ohm&apos;s law to the resistor in series. Motors draw a large inrush
          current at start-up before back-EMF builds. And when you measure current, the meter&apos;s own shunt adds a
          small resistance to the loop, which our explainer on{" "}
          <Link href="/multimeters/multimeter-burden-voltage-explained" className={link}>
            multimeter burden voltage
          </Link>{" "}
          covers. To check your math on a real circuit, measure the{" "}
          <Link href="/multimeters/how-to-measure-voltage-across-a-resistor" className={link}>
            voltage across a resistor
          </Link>{" "}
          and divide by its value to get the current without breaking the circuit.
        </p>
        <Callout title="Mains circuits are not bench experiments">
          <ul className="space-y-2 list-disc pl-5">
            <li>Use the calculator to plan, not to justify working on live 120 V or 240 V wiring.</li>
            <li>Turn off the breaker and verify dead with a tested meter before touching conductors.</li>
            <li>For panel work, new circuits or a breaker that keeps tripping, call a licensed electrician.</li>
            <li>A hot, buzzing or burning-smelling outlet or appliance is an emergency: cut the power and, if anything is smoldering, call 911.</li>
          </ul>
        </Callout>
        <div className="mt-6">
          <ProductStrip
            title="Meters for checking voltage and current"
            items={[
              {
                name: "Fluke 115",
                image: fluke115?.image,
                alt: "Fluke 115 True RMS digital multimeter",
                href: "/multimeters/fluke-115-review",
                note: "True RMS, CAT III 600V, 6,000-count backlit display. Hands-on tested.",
              },
              {
                name: "Fluke 87V",
                image: fluke87v?.image,
                alt: "Fluke 87V industrial True RMS multimeter",
                href: "/multimeters/fluke-87v-review",
                note: "CAT III 1000V / CAT IV 600V with a 19,999-count high-resolution mode. Hands-on tested.",
              },
              {
                name: "Fluke 179",
                image: fluke179?.image,
                alt: "Fluke 179 True RMS multimeter with bar graph",
                href: "/multimeters/fluke-179-review",
                note: "True RMS, CAT IV 600V, Min/Max-Average recording and a 6,000-count display.",
              },
            ]}
          />
        </div>
      </section>

      <section id="more-tools">
        <h2 className="text-xl font-semibold mb-3">More free electronics tools</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TOOLS.filter((t) => t.href !== "/tools/ohms-law-calculator").slice(0, 3).map((t) => (
            <li key={t.href}>
              <Link prefetch={false} href={t.href} className="block rounded-lg border border-border bg-surface p-4 text-sm font-medium hover:border-accent hover:text-accent transition-colors">
                {t.title} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ToolShell>
  );
}
