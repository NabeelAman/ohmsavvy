import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  FlowDiagram,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "How to test car sensors with a multimeter: sort the sensor by wire count, check the 5 V reference, ground and signal by back-probing, then read it like a pro.";

export const metadata = buildMetadata({
  title: "How to Test Car Sensors With a Multimeter",
  description,
  path: "/multimeters/how-to-test-car-sensors-with-a-multimeter",
});

const all = getAllPicks("multimeters");
const innova = all.find((p) => p.name === "Innova 3340")!;
const powerProbe = all.find((p) => p.name === "Power Probe DM600MAX")!;
const craftsman = picks.find((p) => p.name === "Craftsman CMMT14171")!;

const link = "text-accent hover:underline";

/** A typical ECU sensor circuit: 5 V reference through a pull-up, the sensor to sensor ground, and three back-probe test points. */
function SensorCircuitDiagram() {
  return (
    <svg
      viewBox="0 0 340 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of a typical engine sensor circuit. Inside the engine computer, a regulated 5 volt reference feeds a pull-up resistor and a signal input. Three wires run to the sensor: reference, signal and sensor ground. Test point A on the reference wire should read about 5 volts, test point B on the signal wire reads the changing sensor value, and test point C on the sensor ground should read under 0.1 volt against the battery negative."
    >
      {/* ECU box */}
      <rect x="10" y="20" width="120" height="170" rx="8" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="70" y="38" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">ECU</text>
      <text x="30" y="56" fontSize="9" className="fill-muted">5 V regulator</text>
      <rect x="62" y="80" width="14" height="34" rx="2" className="fill-surface stroke-foreground" strokeWidth="1.5" />
      <text x="82" y="100" fontSize="9" className="fill-muted">pull-up</text>
      <text x="18" y="148" fontSize="9" className="fill-muted">signal input</text>
      <text x="22" y="172" fontSize="9" className="fill-muted">sensor ground</text>
      {/* wires */}
      <g className="stroke-foreground" strokeWidth="2" fill="none">
        <path d="M69 66 V80" />
        <path d="M69 114 V130 H130" />
        <path d="M69 66 H130" />
        <path d="M100 168 H130" />
      </g>
      <g className="stroke-accent" strokeWidth="2.5" fill="none">
        <path d="M130 66 H240" />
        <path d="M130 130 H240" />
        <path d="M130 168 H240" />
      </g>
      {/* sensor */}
      <rect x="240" y="50" width="88" height="134" rx="8" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="284" y="112" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">Sensor</text>
      <text x="284" y="128" fontSize="9" textAnchor="middle" className="fill-muted">TPS, MAP,</text>
      <text x="284" y="140" fontSize="9" textAnchor="middle" className="fill-muted">thermistor</text>
      {/* labels */}
      <text x="150" y="60" fontSize="9" className="fill-foreground">reference</text>
      <text x="150" y="124" fontSize="9" className="fill-foreground">signal</text>
      <text x="150" y="162" fontSize="9" className="fill-foreground">ground</text>
      {/* test points */}
      <circle cx="215" cy="66" r="9" className="fill-accent" />
      <text x="215" y="70" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-surface">A</text>
      <circle cx="215" cy="130" r="9" className="fill-accent" />
      <text x="215" y="134" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-surface">B</text>
      <circle cx="215" cy="168" r="9" className="fill-accent" />
      <text x="215" y="172" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-surface">C</text>
      <text x="150" y="88" fontSize="9" className="fill-muted">A ≈ 5.0 V</text>
      <text x="150" y="148" fontSize="9" className="fill-muted">B = varies</text>
      <text x="150" y="200" fontSize="9" className="fill-muted">C under 0.1 V to battery −</text>
    </svg>
  );
}

export default function HowToTestCarSensorsWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test Car Sensors With a Multimeter: A Method That Works on Any Sensor"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-test-car-sensors-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test a car sensor with a multimeter, first identify what kind of sensor it is from its wire count, then
          back-probe the connector with the key on and check three things in order: the reference voltage (usually
          5 V), the sensor ground (under about 0.1 V to battery negative) and the signal wire as the sensor works.
          If reference and ground are good but the signal is stuck, flat or out of range, the sensor is the likely
          fault; if either supply wire is bad, the problem is wiring or the computer, and a new sensor won&apos;t fix
          it. This page is the hub: it explains the five sensor families, the checks they share and the readings to
          expect, then sends you to a dedicated guide for each common sensor.
        </>
      }
      aside={{
        image: innova.image,
        alt: "Innova 3340 automotive multimeter for testing car sensors",
        caption: (
          <>
            An automotive meter with Min/Max and a 10 MΩ input is the right tool for live sensor checks. See the
            Innova 3340 in our{" "}
            <Link href="/multimeters/best-multimeter-for-automotive#innova-3340" className={link}>
              automotive multimeter guide
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-sensors-do", label: "What car sensors do" },
        { id: "families", label: "The five sensor families" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "identify", label: "1. Identify the sensor" },
        { id: "back-probe", label: "2. Back-probe safely" },
        { id: "reference", label: "3. Check the reference" },
        { id: "ground", label: "4. Check the sensor ground" },
        { id: "signal", label: "5. Read the signal" },
        { id: "continuity", label: "6. Continuity vs voltage" },
        { id: "sensor-guides", label: "Guides for each sensor" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "How do I know if a car sensor is bad without a scan tool?",
          a: "Back-probe the connector with the key on. Confirm about 5 V on the reference wire and under 0.1 V on the sensor ground, then watch the signal wire while you change what the sensor measures: warm the engine, open the throttle or crank it. A good sensor gives a smooth, sensible change. A stuck, jumpy or zero signal with good supply wires points at the sensor.",
        },
        {
          q: "Do all multimeters test continuity?",
          a: "Nearly every digital multimeter sold today has a continuity mode that beeps below a set resistance, often somewhere around 30 to 50 ohms depending on the model. Very cheap or older analog meters may only offer a resistance range, which still works: a wire reading under about 1 ohm end to end is continuous. Check your manual for the beep threshold.",
        },
        {
          q: "What is the continuity setting on a multimeter?",
          a: "It is a resistance test with a buzzer. The meter pushes a small current through whatever is between the probes and beeps when the resistance is low enough to count as a connection. It is ideal for checking that a sensor wire runs unbroken from the connector to the computer, but only with the circuit unpowered and the battery negative disconnected or the connectors unplugged.",
        },
        {
          q: "Can I test a car sensor by measuring its resistance?",
          a: "Only some types. Two-wire thermistors such as coolant and intake air temperature sensors, magnetic pickups and O2 heaters have resistances you can compare with a spec. Hall effect sensors, MAP sensors and most modern crank and cam sensors contain electronics, so an ohmmeter tells you almost nothing about them. Those must be powered and read as voltage.",
        },
        {
          q: "Why does my 5 V reference read low on every sensor?",
          a: "Most engine computers share one reference circuit between several sensors. If one sensor or its wire shorts the reference to ground, the voltage drops on all of them, often setting several codes at once. Unplug the sensors on that circuit one at a time while watching the reference. When it jumps back to about 5 V, the last one you unplugged is the culprit.",
        },
        {
          q: "What multimeter setting do I use for car sensors?",
          a: "DC volts covers most of it: reference, ground and signal on thermistors, potentiometers, Hall sensors and O2 sensors. Use AC volts or frequency for magnetic pickups such as many ABS and older crank sensors, and resistance only on parts with a published spec. Duty cycle or frequency helps on Hall sensors and some MAF sensors if your meter has those modes.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-test-a-throttle-position-sensor-with-a-multimeter",
          title: "How to Test a Throttle Position Sensor",
          desc: "Sweep the TPS signal from idle to wide open and catch dead spots.",
        },
        {
          href: "/multimeters/how-to-check-voltage-drop-on-a-car",
          title: "How to Check Voltage Drop on a Car",
          desc: "Find the bad ground or corroded connector that fools sensors.",
        },
      ]}
    >
      <Callout title="Engine safety while you test">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Keep leads, sleeves and hair clear of the fan, belts and pulleys when the engine runs. An electric
            cooling fan can start with the key on and the engine off.
          </li>
          <li>
            Exhaust manifolds, turbo housings and O2 sensors are hot enough to burn skin and melt test leads within
            minutes of shutting the engine off.
          </li>
          <li>
            Never pierce wire insulation or force a probe into a connector face. Never touch the ECU pins with
            anything but the right back-probe pin, and on hybrids stay away from orange high-voltage cables entirely.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="what-sensors-do" className="text-xl font-semibold mb-3">What car sensors do and why they fail</h2>
        <p className="text-muted leading-7 mb-4">
          An automotive sensor converts something physical, such as temperature, pressure, position, speed or the
          oxygen left in the exhaust, into an electrical signal the engine or body computer can read. A typical
          modern car carries dozens of them: coolant and intake air temperature, throttle and accelerator pedal
          position, manifold pressure, mass airflow, crankshaft and camshaft position, wheel speed for the ABS,
          knock, oxygen sensors before and after the catalytic converter, and more for the transmission, climate
          control and driver-assistance systems.
        </p>
        <p className="text-muted leading-7">
          The computer only knows what the signal wire tells it, so a sensor fault and a wiring fault look the same
          from the driver&apos;s seat: a check-engine light, poor fueling, a rough idle, stalling, a flashing ABS or
          traction light, or a no-start when the crank signal disappears. Mechanics often find the sensor itself is
          fine and the fault is a corroded pin, a chafed wire or a shared reference circuit pulled down by another
          part. That is why every test on this page checks the supply first and condemns the sensor last.
        </p>
      </section>

      <section>
        <h2 id="families" className="text-xl font-semibold mb-3">The five sensor families and how each one is tested</h2>
        <p className="text-muted leading-7 mb-4">
          Most sensors fall into five electrical families. Once you know which family you are holding, you know
          which meter mode to use and what a good reading looks like. The figures below are typical values; the
          service manual for your vehicle gives the exact ones.
        </p>
        <DataTable
          head={["Family", "Wires", "Examples", "Meter mode", "Typical good reading"]}
          rows={[
            ["Thermistor (NTC)", "2", "Coolant temp, intake air temp", "DC V or Ω", "Signal falls from about 4 V cold to under 1 V hot"],
            ["Potentiometer / 5 V pressure", "3", "TPS, pedal, MAP, fuel pressure", "DC V", "About 0.5 V at rest to 4.5 V at full scale"],
            ["Magnetic (variable reluctance)", "2", "Many ABS, older crank and cam", "AC V, Ω", "A few hundred mV AC cranking; coil roughly 200–1,500 Ω"],
            ["Hall effect", "3", "Most modern crank, cam, speed", "DC V, Hz, duty", "Switches between near 0 V and 5 V (or 12 V)"],
            ["Voltage generator (zirconia O2)", "1–4", "Narrowband O2 sensors", "DC V", "Swings about 0.1–0.9 V when warm"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Two families make their own signal: magnetic pickups and zirconia O2 sensors generate a voltage without any
          power from the computer. The other three are passive or powered parts that the computer feeds and then
          reads, so for them the reference and ground checks below come first. Wideband air-fuel sensors and digital
          sensors that talk over a data bus (SENT or LIN) are outside what a multimeter can judge; you can still
          verify their power and ground.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Several sensor codes set at once", "Shared 5 V reference shorted to ground", "Reference voltage with sensors unplugged one by one", "Replace the shorting sensor or repair the wire"],
            ["Temperature gauge pegged cold or hot", "Thermistor open or shorted, or broken signal wire", "Signal voltage and sensor resistance at a known temperature", "Replace the sensor or repair the pin"],
            ["Hesitation or surge at part throttle", "Dead spot in a TPS or pedal sensor track", "Slow sweep with Min/Max on the signal wire", "Replace the sensor"],
            ["Cranks but no start, no tach movement", "No crank sensor signal", "AC volts (magnetic) or switching DC (Hall) while cranking", "Sensor, wiring or reluctor ring; a shop if both are good"],
            ["Readings change when you wiggle the harness", "Loose terminal or chafed wire", "Watch the signal while flexing the loom", "Repair the terminal or splice the wire"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="identify">Identify the sensor and its family</StepHeading>
        <p className="text-muted leading-7">
          Find the sensor by its code description or position, then count the wires at its connector and look up the
          pinout in a wiring diagram. A two-wire part near the thermostat housing is almost certainly a thermistor; a
          three-wire part on the throttle body or manifold is usually a 5 V reference sensor; a two-wire part beside
          a toothed wheel is often a magnetic pickup, while a three-wire one in the same spot is usually Hall effect.
          Write down the wire colors for reference, signal and ground before you start, because guessing is how
          people short a 5 V reference to 12 V.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="back-probe">Back-probe the connector without damaging it</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Leave the connector plugged in so the sensor stays in the circuit, and slide a thin back-probe pin or a
          T-pin along the wire into the rear of the connector until it touches the terminal. Clip the meter lead to
          the pin. Weatherproof connectors have rubber seals around each wire; push gently beside the wire, not
          through the seal, and work the pin out the same way. Piercing the insulation lets water wick into the
          copper, and the corrosion it starts can fail the circuit months later.
        </p>
        <p className="text-muted leading-7">
          Use a digital meter with at least 10 MΩ input impedance. A meter that loads the circuit, such as an old
          analog meter or a test light, can pull a 5 V reference or a high-impedance O2 signal down and give you a
          false reading or even set a code. For black probe connections, use the battery negative post or a clean
          engine ground, not a painted bracket.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="reference">Check the reference voltage (test point A)</StepHeading>
        <p className="text-muted leading-7 mb-4">
          With the key on and the engine off, put the red lead on the reference wire and the black lead on battery
          negative. Most engine computers regulate this to 5.0 V, and readings between about 4.8 and 5.2 V are
          normal. Some sensors, including many Hall effect parts, are fed battery voltage (about 12 V) instead; the
          wiring diagram tells you which. If the reference reads 0 V, check the wire back to the computer; if it reads
          low on every sensor at once, one part on the shared circuit is dragging it down.
        </p>
        <Figure caption={<>A typical sensor circuit. Check A first, then C, and only then judge the sensor by B.</>}>
          <SensorCircuitDiagram />
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="ground">Check the sensor ground (test point C)</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Keep the black lead on battery negative and move the red lead to the sensor ground wire. You are measuring
          the voltage lost between the sensor&apos;s ground and the battery, so the reading should be small: well
          under 0.1 V with the key on, and ideally a few tens of millivolts. A higher reading means resistance in
          the ground path, and it adds straight onto the signal. A sensor that should send 0.50 V at closed throttle
          with a 0.30 V ground offset sends 0.80 V, and the computer sees a throttle that is slightly open.
        </p>
        <Figure caption={<>Illustrative readings at test point C: a healthy sensor ground (left) and a corroded one adding error to every reading (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="0.024" unit="V" mode="DC V  ground, good" />
            <MeterReadout value="0.310" unit="V" mode="DC V  ground, corroded" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          If the ground is high, follow it with the voltage-drop method in our guide to{" "}
          <Link href="/multimeters/how-to-test-a-car-ground-wire-with-a-multimeter" className={link}>
            testing a car ground wire with a multimeter
          </Link>
          . Cleaning one engine-to-body strap fixes a surprising number of &quot;bad sensor&quot; complaints.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="signal">Read the signal while the sensor works (test point B)</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Now the sensor itself. Watch the signal wire while you change the thing it measures, and look for a smooth,
          believable response. A thermistor&apos;s signal should fall steadily as the engine warms. A throttle
          sensor should climb smoothly as you open the throttle by hand, with no drops to zero; use the meter&apos;s
          Min/Max mode to catch a dropout too fast to see. A Hall sensor should flip cleanly between low and high as
          you turn the engine slowly. A magnetic pickup should produce rising AC voltage as speed increases. A warm
          O2 sensor should cross back and forth around 0.45 V.
        </p>
        <p className="text-muted leading-7 mb-4">
          The thermistor shows the arithmetic behind these readings. Inside the computer, the 5 V reference feeds a
          fixed pull-up resistor, often around 2–3 kΩ, and the sensor forms the bottom of a voltage divider: V = 5 ×
          R<sub>sensor</sub> ÷ (R<sub>sensor</sub> + R<sub>pull-up</sub>). With a 2.49 kΩ pull-up and a typical NTC
          sensor reading about 2.5 kΩ at 20 °C, the signal is 5 × 2.5 ÷ 4.99 ≈ 2.5 V. Warm the engine to 80 °C,
          where the sensor drops to about 0.33 kΩ, and the signal falls to 5 × 0.33 ÷ 2.82 ≈ 0.59 V.
        </p>
        <Figure caption={<>Calculated signal voltage for a typical NTC temperature sensor on a 5 V reference with a 2.49 kΩ pull-up. Sensor resistance values are typical, not for a specific part.</>}>
          <BarChart
            items={[
              { label: "−20 °C (≈28 kΩ)", value: 4.59, display: "≈4.6 V" },
              { label: "20 °C (≈2.5 kΩ)", value: 2.5, display: "≈2.5 V", highlight: true },
              { label: "40 °C (≈1.2 kΩ)", value: 1.63, display: "≈1.6 V" },
              { label: "80 °C (≈0.33 kΩ)", value: 0.59, display: "≈0.6 V" },
              { label: "100 °C (≈0.19 kΩ)", value: 0.35, display: "≈0.35 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          A signal pinned near 5 V means the computer sees an open circuit: an unplugged sensor, a broken wire or an
          open sensor. A signal pinned near 0 V means a short to ground. Either way, the same pattern appears on a
          three-wire sensor, which is why your reference and ground checks matter: they tell you whether the stuck
          signal comes from the part or from its supply.
        </p>
        <KeyIdea title="Supply first, sensor last">
          A sensor can only report correctly if it has a good reference and a good ground. Two quick voltage checks
          at the connector rule out the wiring before you spend money on a part that may not be broken.
        </KeyIdea>
      </section>

      <section>
        <StepHeading n={6} id="continuity">Use continuity for wires and voltage for live circuits</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Continuity and resistance tests belong to dead circuits. Turn the key off, unplug the sensor and the
          computer connector (or at least the sensor and the battery negative), and check each wire end to end: a good
          wire reads under about 1 Ω. Then check each wire to ground; anything other than OL means the insulation has
          rubbed through. Never use continuity mode on a powered circuit, and never ohm out a computer pin with the
          module connected.
        </p>
        <p className="text-muted leading-7 mb-4">
          Voltage tests belong to live circuits and catch faults a continuity test misses. A wire with three strands
          left out of nineteen still beeps, but under load it can drop a volt. The voltage tests above, with the
          sensor connected and working, show how the circuit really behaves.
        </p>
        <Figure caption={<>The order that saves time and parts on any sensor circuit.</>}>
          <FlowDiagram
            steps={[
              { label: "Identify", sub: "Family and pinout" },
              { label: "Reference", sub: "About 5 V or 12 V" },
              { label: "Ground", sub: "Under 0.1 V" },
              { label: "Signal", sub: "Smooth change" },
              { label: "Wiring", sub: "Continuity, key off" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="sensor-guides" className="text-xl font-semibold mb-3">Step-by-step guides for each common sensor</h2>
        <p className="text-muted leading-7 mb-4">
          Each sensor has its own quirks, test conditions and spec ranges. Use the method above to rule out wiring,
          then follow the dedicated guide for the part in front of you:
        </p>
        <ul className="space-y-2 list-disc pl-5 text-muted leading-7">
          <li>
            Oxygen sensors: heater resistance, warm-up and the rich/lean swing in{" "}
            <Link href="/multimeters/how-to-test-an-o2-sensor-with-a-multimeter" className={link}>
              how to test an O2 sensor
            </Link>
            .
          </li>
          <li>
            Crank sensors, both magnetic and Hall types, in{" "}
            <Link href="/multimeters/how-to-test-a-crankshaft-position-sensor-with-a-multimeter" className={link}>
              how to test a crankshaft position sensor
            </Link>
            .
          </li>
          <li>
            Throttle position:{" "}
            <Link href="/multimeters/how-to-test-a-throttle-position-sensor-with-a-multimeter" className={link}>
              the TPS sweep test
            </Link>
            .
          </li>
          <li>
            Wheel speed:{" "}
            <Link href="/multimeters/how-to-test-an-abs-sensor-with-a-multimeter" className={link}>
              how to test an ABS sensor
            </Link>
            .
          </li>
          <li>
            Temperature:{" "}
            <Link href="/multimeters/how-to-test-a-coolant-temperature-sensor-with-a-multimeter" className={link}>
              how to test a coolant temperature sensor
            </Link>
            .
          </li>
          <li>
            Three-wire switching sensors:{" "}
            <Link href="/multimeters/how-to-test-a-hall-effect-sensor-with-a-multimeter" className={link}>
              how to test a Hall effect sensor
            </Link>{" "}
            and two-wire generators:{" "}
            <Link href="/multimeters/how-to-test-a-magnetic-pickup-sensor-with-a-multimeter" className={link}>
              how to test a magnetic pickup sensor
            </Link>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which multimeter to use for car sensors</h2>
        <p className="text-muted leading-7 mb-6">
          Any digital meter with 10 MΩ input handles reference, ground and thermistor checks. Sensor diagnosis gets
          much easier with Min/Max for catching dropouts, plus frequency and duty cycle for Hall and some MAF
          sensors. Fine back-probe pins matter as much as the meter itself.
        </p>
        <ProductStrip
          title="Meters for sensor diagnosis"
          items={[
            {
              name: "Innova 3340",
              image: innova.image,
              alt: "Innova 3340 automotive digital multimeter with inductive pickup",
              href: "/multimeters/best-multimeter-for-automotive#innova-3340",
              note: "Auto-ranging with Min/Max, Hold, duty cycle, frequency and a 10 MΩ input that's safe around ECUs.",
            },
            {
              name: "Craftsman CMMT14171",
              image: craftsman.image,
              alt: "Craftsman CMMT14171 True RMS automotive multimeter",
              href: "/multimeters/craftsman-cmmt14171-review",
              note: "True RMS with RPM, dwell and duty-cycle functions built in, plus temperature and frequency.",
            },
            {
              name: "Power Probe DM600MAX",
              image: powerProbe.image,
              alt: "Power Probe DM600MAX IP67 True RMS multimeter",
              href: "/multimeters/best-multimeter-for-automotive#power-probe-dm600max",
              note: "IP67 and True RMS, with frequency and duty cycle to 100 kHz, Min/Max/Average and Peak Hold.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
