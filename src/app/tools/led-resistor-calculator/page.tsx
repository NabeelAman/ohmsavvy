// Educational tool page. The series-resistor formula, E-series values (IEC 60063) and resistor power ratings are
// standard. LED forward voltages are typical ranges for each chemistry, labeled as typical, with the datasheet as the
// final word. Worked examples are arithmetic, not measurements. Calculator math: src/lib/tools/led.ts, checked by
// automation/check-tools-math.mjs. Product notes reuse verified Pick specs only.
import Link from "@/components/AppLink";
import { BarChart, Callout, DataTable, Figure, KeyIdea, ProductStrip, StepHeading } from "@/components/HowTo";
import { LedResistorCalculator } from "@/components/tools/LedResistorCalculator";
import { ToolShell, TOOLS } from "@/components/tools/ToolShell";
import { pickByName } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Free LED resistor calculator: enter supply voltage, LED forward voltage, current and LEDs in series to get the resistor value, E12/E24 part and wattage.";

export const metadata = buildMetadata({
  title: "LED Resistor Calculator (Single and Series)",
  description,
  path: "/tools/led-resistor-calculator",
});

const link = "text-accent hover:underline";
const fluke117 = pickByName("Fluke 117");
const ut139c = pickByName("UNI-T UT139C");
const dm6000ar = pickByName("AstroAI DM6000AR");

/** Series loop: 12 V supply, a 150 Ω resistor and three white LEDs, with the voltage each part takes. */
function LedSchematic() {
  const led = (cx: number, y: number) => (
    <g key={cx}>
      <path d={`M${cx + 11} ${y - 11} L${cx + 11} ${y + 11} L${cx - 9} ${y} Z`} className="fill-surface stroke-foreground" strokeWidth="2" strokeLinejoin="round" />
      <line x1={cx - 10} y1={y - 12} x2={cx - 10} y2={y + 12} className="stroke-foreground" strokeWidth="2.5" />
      <path d={`M${cx - 2} ${y - 16} l-7 -9 M${cx + 6} ${y - 16} l-7 -9`} className="stroke-accent" strokeWidth="1.5" />
      <path d={`M${cx - 9} ${y - 25} l0 5 l4 -2 Z M${cx - 1} ${y - 25} l0 5 l4 -2 Z`} className="fill-accent" />
    </g>
  );
  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic of a series LED circuit: a 12 volt supply, a 150 ohm resistor and three white LEDs in one loop, all pointing the same way. The LEDs take 3 times 3.1 volts, which is 9.3 volts, the resistor takes the remaining 2.7 volts, and the same 18 milliamps flows through every part."
    >
      {/* wires */}
      <path d="M50 70 V40 H130 M210 40 H370 V170 H330 M90 170 H50 V130" fill="none" className="stroke-foreground" strokeWidth="2" />
      <path d="M290 170 H270 M230 170 H210 M170 170 H130" fill="none" className="stroke-foreground" strokeWidth="2" />
      {/* supply */}
      <line x1="34" y1="88" x2="66" y2="88" className="stroke-foreground" strokeWidth="3" />
      <line x1="42" y1="100" x2="58" y2="100" className="stroke-foreground" strokeWidth="3" />
      <line x1="34" y1="112" x2="66" y2="112" className="stroke-foreground" strokeWidth="3" />
      <line x1="42" y1="124" x2="58" y2="124" className="stroke-foreground" strokeWidth="3" />
      <line x1="50" y1="70" x2="50" y2="88" className="stroke-foreground" strokeWidth="2" />
      <line x1="50" y1="124" x2="50" y2="130" className="stroke-foreground" strokeWidth="2" />
      <text x="24" y="86" fontSize="11" className="fill-foreground">+</text>
      <text x="8" y="152" fontSize="11" fontWeight="700" className="fill-foreground">Vs 12 V</text>
      {/* resistor */}
      <path d="M130 40 L137 30 L149 50 L161 30 L173 50 L185 30 L197 50 L204 40 H210" fill="none" className="stroke-accent" strokeWidth="2" strokeLinejoin="round" />
      <text x="170" y="20" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-accent">R = 150 Ω</text>
      <text x="170" y="68" fontSize="10" textAnchor="middle" className="fill-muted">drops 12 − 9.3 = 2.7 V</text>
      {/* current arrow */}
      <path d="M385 80 V130" className="stroke-accent" strokeWidth="1.5" />
      <path d="M380 122 L385 132 L390 122 Z" className="fill-accent" />
      <text x="392" y="108" fontSize="10" fontWeight="700" className="fill-accent">I</text>
      <text x="300" y="100" fontSize="10" textAnchor="middle" className="fill-muted">same 18 mA</text>
      <text x="300" y="113" fontSize="10" textAnchor="middle" className="fill-muted">in every part</text>
      {/* LEDs */}
      {[310, 250, 190].map((x) => led(x, 170))}
      <line x1="110" y1="170" x2="90" y2="170" className="stroke-foreground" strokeWidth="2" />
      <line x1="130" y1="170" x2="110" y2="170" className="stroke-foreground" strokeWidth="2" />
      <text x="250" y="205" fontSize="10" textAnchor="middle" className="fill-muted">3 white LEDs × 3.1 V = 9.3 V</text>
      <text x="250" y="220" fontSize="10" textAnchor="middle" className="fill-muted">anode (flat side of triangle) toward +</text>
    </svg>
  );
}

export default function LedResistorCalculatorPage() {
  return (
    <ToolShell
      title="LED Resistor Calculator"
      description={description}
      path="/tools/led-resistor-calculator"
      published="2026-12-27"
      related="multimeters"
      intro={
        <>
          An LED needs a series resistor of R = (supply voltage − LED forward voltage) ÷ LED current; for a red LED
          on 5 V at 20 mA that&apos;s (5 − 2) ÷ 0.02 = 150 Ω. For several LEDs in series, subtract every LED&apos;s
          forward voltage first. Enter your numbers below and the calculator picks the next standard E12 and E24
          value up, then checks the real current and the resistor wattage you need.
        </>
      }
      toc={[
        { id: "calculator", label: "The calculator" },
        { id: "how-it-works", label: "Why an LED needs a resistor" },
        { id: "steps", label: "Size the resistor by hand" },
        { id: "forward-voltage", label: "Forward voltage by LED color" },
        { id: "examples", label: "Worked examples" },
        { id: "wattage", label: "Choosing the resistor wattage" },
        { id: "parallel", label: "Several strings in parallel" },
        { id: "troubleshooting", label: "When the LED misbehaves" },
      ]}
      faq={[
        {
          q: "What resistor do I need for an LED on 5 V?",
          a: "It depends on the LED color. A red LED at about 2.0 V and 20 mA needs (5 − 2) ÷ 0.02 = 150 Ω. A white or blue LED at about 3.1 V needs (5 − 3.1) ÷ 0.02 = 95 Ω, so a 100 Ω part. Both burn well under 1/8 W. For a dimmer indicator, aim for 5 to 10 mA instead.",
        },
        {
          q: "What resistor do I need for an LED on 12 V?",
          a: "For one red LED at 20 mA, (12 − 2) ÷ 0.02 = 500 Ω, so 510 Ω (E24) or 560 Ω (E12), and a 1/2 W part because it burns about 0.2 W. Putting three white LEDs in series instead wastes far less: (12 − 9.3) ÷ 0.02 = 135 Ω, so 150 Ω at under 0.05 W.",
        },
        {
          q: "Can I use one resistor for several LEDs in parallel?",
          a: "It's not recommended. Forward voltage varies slightly from LED to LED, and the one with the lowest Vf takes more than its share of the current, runs hotter, drops its Vf further and can fail, which then pushes all the current into the rest. Give every parallel LED or series string its own resistor.",
        },
        {
          q: "Should I round the resistor value up or down?",
          a: "Up. A larger resistor gives slightly less current than you asked for, which an LED tolerates easily, while a smaller one gives more. The calculator picks the next E12 and E24 value at or above the exact result. The difference in brightness between, say, 150 Ω and 180 Ω is hard to see.",
        },
        {
          q: "What happens if I connect an LED without a resistor?",
          a: "An LED's current rises very steeply once the voltage passes its forward voltage, so a supply even slightly above Vf can push far more than the rated current. The LED may survive briefly, dim permanently or fail outright. Coin cells sometimes appear to work only because their internal resistance limits the current.",
        },
        {
          q: "How do I find an LED's forward voltage if I have no datasheet?",
          a: "Use a multimeter's diode test: many meters show the forward voltage at a small test current and light the LED faintly. That reading is lower than the voltage at 20 mA, so allow a few tenths of a volt more. Blue, white and true green LEDs may not light on meters with a low test voltage.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-led-polarity-with-a-multimeter",
          title: "How to Check LED Polarity With a Multimeter",
          desc: "Find the anode and cathode before you solder, with the diode test.",
        },
        {
          href: "/tools/ohms-law-calculator",
          title: "Ohm's Law Calculator",
          desc: "Solve any two of voltage, current, resistance and power.",
        },
      ]}
    >
      <section id="calculator">
        <h2 className="text-xl font-semibold mb-3">The calculator</h2>
        <p className="text-muted leading-7 mb-5">
          Pick the LED color to fill in a typical forward voltage, or type the figure from your LED&apos;s datasheet.
          It handles a single LED or a series string; for more LEDs than the supply can drive in one string, enter
          how many identical strings you&apos;ll wire in parallel and it totals the current your supply must deliver.
          Values are shown to four significant figures.
        </p>
        <LedResistorCalculator />
        <p className="text-xs text-muted leading-6 mt-3">
          Wattage rule used here: the resistor&apos;s rating must be at least twice the power it dissipates, rounded up
          to the next of 1/8, 1/4, 1/2, 1 and 2 W. Efficiency is the share of the supply&apos;s power that reaches the
          LEDs (n × Vf ÷ Vs); the rest warms the resistor.
        </p>
      </section>

      <section id="how-it-works">
        <h2 className="text-xl font-semibold mb-3">Why an LED needs a resistor</h2>
        <p className="text-muted leading-7 mb-4">
          An LED is a diode, not a resistor. Below its forward voltage almost no current flows; just above it, the
          current climbs very steeply, so a few tenths of a volt can be the difference between 20 mA and several times
          that. Its forward voltage also falls a little as it warms. You can&apos;t set an LED&apos;s current by picking
          the voltage, so you let the LED take its forward voltage and put a resistor in series to absorb whatever
          voltage is left. The resistor then sets the current by Ohm&apos;s law.
        </p>
        <Figure caption="One series loop: the LEDs take their forward voltages, the resistor takes the rest, and the same current flows through every part. Here, 2.7 V across 150 Ω gives 18 mA.">
          <LedSchematic />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Because the parts are in series, the current is identical everywhere in the loop, so it doesn&apos;t matter
          whether the resistor sits on the anode side or the cathode side. What matters is the voltage budget: the LED
          forward voltages and the resistor drop must add up to the supply. That is also why the formula fails when
          the LEDs alone need as much as the supply provides; there&apos;s no voltage left for the resistor to work
          with, and the calculator tells you so.
        </p>
        <KeyIdea title="The resistor wastes power on purpose">
          Every volt across the resistor becomes heat. A red LED on 12 V turns only about 17% of the power into light
          and LED heat; the rest warms the resistor. Stacking LEDs in series uses more of the voltage productively,
          which is why 12 V LED strips are built in groups of three LEDs per resistor.
        </KeyIdea>
      </section>

      <section id="steps">
        <h2 className="text-xl font-semibold mb-3">How to size an LED resistor by hand</h2>
        <StepHeading n={1}>Find the forward voltage and current</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Read the datasheet for the typical forward voltage (Vf) at your chosen current, and the maximum continuous
          forward current. Many classic 5 mm indicator LEDs list 20 mA as the test current. Modern high-efficiency
          parts are often plenty bright at 2 to 10 mA, which also eases the load on a microcontroller pin.
        </p>
        <StepHeading n={2}>Add up the LED voltages</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Multiply Vf by the number of LEDs in the string. If that total is at or above the supply voltage, stop:
          use fewer LEDs per string or a higher supply. Leaving at least 15 to 20% of the supply for the resistor
          keeps the current steady as Vf and the supply drift.
        </p>
        <StepHeading n={3}>Divide the leftover voltage by the current</StepHeading>
        <p className="text-muted leading-7 mb-4">
          R = (Vs − n × Vf) ÷ I, with I in amps. Volts divided by milliamps gives kilohms, a handy shortcut: 3 V ÷ 20
          mA = 0.15 kΩ = 150 Ω.
        </p>
        <StepHeading n={4}>Round up to a standard value</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Resistors come in preferred values. Pick the next E12 value (the common 10% series: 10, 12, 15, 18, 22, 27,
          33, 39, 47, 56, 68, 82 and their decades) or E24 value at or above your result, so the current comes out at
          or a little under your target.
        </p>
        <StepHeading n={5}>Check the power and pick the wattage</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Recalculate the current with the standard value, then P = I² × R or (leftover volts)² ÷ R. Choose a rating
          of at least twice that. Finally, confirm the build with a meter: measure the{" "}
          <Link href="/multimeters/how-to-measure-voltage-across-a-resistor" className={link}>
            voltage across the resistor
          </Link>{" "}
          and divide by its value to get the real LED current without breaking the circuit.
        </p>
      </section>

      <section id="forward-voltage">
        <h2 className="text-xl font-semibold mb-3">Typical forward voltage by LED color</h2>
        <p className="text-muted leading-7 mb-4">
          Forward voltage tracks the semiconductor&apos;s band gap, which sets the color: shorter wavelengths need more
          voltage. These are typical ranges for small indicator LEDs at around 20 mA. Individual parts and
          manufacturers vary, so treat them as a starting point and use the datasheet figure when you have it.
        </p>
        <DataTable
          head={["LED color", "Typical material", "Typical Vf", "Preset used"]}
          mono={[2, 3]}
          rows={[
            ["Infrared (850–940 nm)", "GaAs, AlGaAs", "1.2–1.5 V", "1.3 V"],
            ["Red", "AlGaInP, GaAsP", "1.8–2.2 V", "2.0 V"],
            ["Orange", "AlGaInP", "1.9–2.2 V", "2.0 V"],
            ["Yellow", "AlGaInP", "2.0–2.2 V", "2.1 V"],
            ["Yellow-green (older)", "GaP, AlGaInP", "2.0–2.4 V", "2.2 V"],
            ["True green", "InGaN", "2.8–3.6 V", "3.2 V"],
            ["Blue", "InGaN", "2.8–3.4 V", "3.1 V"],
            ["White", "InGaN + phosphor", "2.8–3.4 V", "3.1 V"],
            ["UV / violet (395–405 nm)", "InGaN", "3.0–3.8 V", "3.3 V"],
          ]}
        />
        <Figure caption="The preset forward voltage for each color, from the table above. Typical values only; your LED's datasheet has the real figure.">
          <BarChart
            items={[
              { label: "Infrared", value: 1.3, display: "1.3 V" },
              { label: "Red", value: 2.0, display: "2.0 V" },
              { label: "Yellow", value: 2.1, display: "2.1 V" },
              { label: "Older yellow-green", value: 2.2, display: "2.2 V" },
              { label: "Blue / white", value: 3.1, display: "3.1 V" },
              { label: "True green", value: 3.2, display: "3.2 V", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Green is the color that catches people out. Older green indicator LEDs are made from gallium phosphide or
          AlGaInP and glow a yellowish green at around 565 to 575 nm with roughly 2.1 to 2.2 V across them. Brighter
          &quot;true&quot; or &quot;pure&quot; green LEDs at around 520 to 530 nm use indium gallium nitride, the same
          family as blue and white LEDs, and need about 3 V or more. Using the wrong figure for a green LED on a 5 V
          rail roughly halves or doubles the current you intended, so check which kind you have. If a meter&apos;s
          diode test reading looks odd, our guide on{" "}
          <Link href="/multimeters/why-does-my-multimeter-show-the-wrong-diode-voltage" className={link}>
            why a multimeter shows the wrong diode voltage
          </Link>{" "}
          explains the test current behind it.
        </p>
      </section>

      <section id="examples">
        <h2 className="text-xl font-semibold mb-3">Worked examples</h2>
        <p className="text-muted leading-7 mb-4">
          Arithmetic for common supplies, using the typical forward voltages above and the 2× wattage rule. Plug your
          own datasheet values into the calculator for the real answer.
        </p>
        <DataTable
          head={["Circuit", "Working", "Exact R", "E12 / E24", "Current, power, rating"]}
          mono={[1, 2, 3, 4]}
          rows={[
            ["5 V, 1 red, 20 mA", "(5 − 2.0) ÷ 0.02", "150 Ω", "150 / 150 Ω", "20 mA, 60 mW, 1/8 W"],
            ["3.3 V, 1 red, 10 mA", "(3.3 − 2.0) ÷ 0.01", "130 Ω", "150 / 130 Ω", "8.7 mA (E12), 11 mW, 1/8 W"],
            ["9 V battery, 1 red, 20 mA", "(9 − 2.0) ÷ 0.02", "350 Ω", "390 / 360 Ω", "17.9 mA (E12), 126 mW, 1/2 W"],
            ["12 V, 1 red, 20 mA", "(12 − 2.0) ÷ 0.02", "500 Ω", "560 / 510 Ω", "17.9 mA (E12), 179 mW, 1/2 W"],
            ["12 V, 3 white, 20 mA", "(12 − 9.3) ÷ 0.02", "135 Ω", "150 / 150 Ω", "18 mA, 49 mW, 1/8 W"],
            ["5 V, 2 white, 20 mA", "2 × 3.1 = 6.2 V > 5 V", "none", "won't work", "use 2 strings of 1"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Compare the two 12 V rows. One red LED leaves 10 V for the resistor, so it burns about 0.18 W to deliver 36
          mW to the LED: around 17% efficiency, and the resistor needs a 1/2 W rating. Three white LEDs in series use
          9.3 of the 12 V, so the same supply runs at about 78% efficiency with a tiny 1/8 W resistor. The 9 V example
          also shows how the 2× rule bites at the edge: 0.126 W doubled is 0.251 W, just over 1/4 W, so the next
          rating up is the safe choice.
        </p>
      </section>

      <section id="wattage">
        <h2 className="text-xl font-semibold mb-3">Choosing the resistor wattage</h2>
        <p className="text-muted leading-7 mb-4">
          A resistor&apos;s power rating is the most it can dissipate at a stated ambient temperature, usually 70 °C,
          before it overheats. Running a part at its full rating is within spec but hot enough to discolor a board
          and shift the value over time, so the calculator recommends a rating at least twice the dissipation.
          Typical ratings for common packages:
        </p>
        <DataTable
          head={["Rating", "Typical through-hole part", "Typical SMD size", "Handles up to (2× rule)"]}
          mono={[3]}
          rows={[
            ["1/8 W (0.125 W)", "Miniature film", "0805", "62.5 mW"],
            ["1/4 W (0.25 W)", "Standard 6 mm film", "1206", "125 mW"],
            ["1/2 W (0.5 W)", "Larger film", "2010", "250 mW"],
            ["1 W", "Metal oxide or film", "2512", "500 mW"],
            ["2 W", "Metal oxide, wirewound", "Power packages", "1 W"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Package ratings vary by manufacturer and series, so check the resistor&apos;s own datasheet; some 0805 and
          1206 parts are rated higher than the figures above. If the calculator reports more than 1 W of dissipation,
          a series resistor is the wrong tool: stack more LEDs in series to use up the voltage, or use a
          constant-current LED driver.
        </p>
      </section>

      <section id="parallel">
        <h2 className="text-xl font-semibold mb-3">Driving many LEDs: several strings in parallel</h2>
        <p className="text-muted leading-7">
          When the supply can&apos;t drive all your LEDs in one string, split them into identical strings and wire the
          strings in parallel, each with its own resistor. Each string draws the current you set, so ten strings at
          20 mA ask the supply for 200 mA; enter the string count in the calculator to get that total. Don&apos;t
          share one resistor across parallel LEDs: forward voltages differ slightly between parts, the LED with the
          lowest Vf takes the most current, warms up, drops its Vf further and takes even more. For strips and
          arrays, the same rule applies to every segment, and our guide to{" "}
          <Link href="/multimeters/how-to-test-an-led-strip-with-a-multimeter" className={link}>
            testing an LED strip with a multimeter
          </Link>{" "}
          shows how to find a dead segment.
        </p>
      </section>

      <section id="troubleshooting">
        <h2 className="text-xl font-semibold mb-3">When the LED misbehaves</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Doesn't light at all", "LED fitted backwards", "Diode test: it should light or read about 1.5–3 V one way only", "Turn it round: anode to +"],
            ["Doesn't light at all", "Supply too low for the string", "Add n × Vf and compare with the supply", "Fewer LEDs per string"],
            ["Very dim", "Resistor far too large (k instead of Ω)", "Read the bands or measure it", "Fit the calculated value"],
            ["Bright, then dies", "No resistor, or far too small", "Compare the fitted resistor with the calculated value", "Recalculate and replace the LED"],
            ["Resistor hot or browned", "Rating too low for the power", "P = (resistor volts)² ÷ R", "Next wattage up, or more LEDs in series"],
            ["Parallel LEDs uneven", "One shared resistor", "Look for a single resistor feeding several LEDs", "One resistor per LED or string"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For checks on the parts themselves, see{" "}
          <Link href="/multimeters/how-to-check-led-polarity-with-a-multimeter" className={link}>
            how to check LED polarity
          </Link>
          ,{" "}
          <Link href="/multimeters/how-to-test-a-current-limiting-resistor-with-a-multimeter" className={link}>
            how to test a current-limiting resistor
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-test-a-diode-with-a-multimeter" className={link}>
            how to test a diode
          </Link>
          . New to meters? Start with{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>
          . To read the value off an unmarked resistor, use the{" "}
          <Link href="/tools/resistor-color-code-calculator" className={link}>
            resistor color code calculator
          </Link>
          , and when you&apos;re ready to build, our guide to{" "}
          <Link href="/soldering-irons/how-to-solder-an-smd-led-on-a-pcb" className={link}>
            soldering an SMD LED on a PCB
          </Link>{" "}
          covers the heat-sensitive part.
        </p>
        <Callout title="Low voltage only">
          <ul className="space-y-2 list-disc pl-5">
            <li>This calculator is for low-voltage DC circuits. Never connect LEDs and a resistor straight to 120 V or 240 V mains; mains LED lamps use purpose-built drivers.</li>
            <li>Lithium cells and car batteries can deliver very large currents into a short. Fuse the supply and check polarity before connecting.</li>
            <li>For flickering or failing mains LED fixtures, switch off the breaker and call a licensed electrician; a burning smell or smoke is an emergency, so cut the power and call 911.</li>
          </ul>
        </Callout>
        <div className="mt-6">
          <ProductStrip
            title="Meters with a diode test for checking LEDs"
            items={[
              {
                name: "Fluke 117",
                image: fluke117?.image,
                alt: "Fluke 117 True RMS digital multimeter",
                href: "/multimeters/fluke-117-review",
                note: "True RMS, auto-ranging, CAT III 600V. Hands-on tested.",
              },
              {
                name: "UNI-T UT139C",
                image: ut139c?.image,
                alt: "UNI-T UT139C True RMS digital multimeter",
                href: "/multimeters/uni-t-ut139c-review",
                note: "True RMS with a 6,000-count display and auto or manual ranging, CAT III 600V.",
              },
              {
                name: "AstroAI DM6000AR",
                image: dm6000ar?.image,
                alt: "AstroAI DM6000AR True RMS digital multimeter",
                href: "/multimeters/astroai-dm6000ar-review",
                note: "6,000-count True RMS, CAT III 600V / CAT II 1000V, aimed at electronics projects.",
              },
            ]}
          />
        </div>
      </section>

      <section id="more-tools">
        <h2 className="text-xl font-semibold mb-3">More free electronics tools</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TOOLS.filter((t) => t.href !== "/tools/led-resistor-calculator").slice(0, 3).map((t) => (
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
