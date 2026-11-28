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

const description =
  "How to use a multimeter for HVAC: the meter functions that matter and step-by-step tests for 24 V controls, capacitors, compressors and flame sensors.";

export const metadata = buildMetadata({
  title: "How to Use a Multimeter for HVAC: Tests & Values",
  description,
  path: "/multimeters/how-to-use-a-multimeter-for-hvac",
});

const all = getAllPicks("multimeters");
const fluke116 = all.find((p) => p.name === "Fluke 116")!;
const cl445 = all.find((p) => p.name === "Klein Tools CL445")!;
const fluke902 = all.find((p) => p.name === "Fluke 902 FC")!;

const link = "text-accent hover:underline";

/** Compressor terminal block: C, S and R with illustrative winding resistances that add up. */
function CompressorWindingDiagram() {
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of a single-phase compressor terminal block with three terminals labeled C for common, S for start and R for run. Illustrative resistance readings: C to R is 1.0 ohm across the run winding, C to S is 3.0 ohms across the start winding, and S to R is 4.0 ohms, which equals the other two added together. A note says each terminal to the copper suction line should read OL."
    >
      {/* terminal block */}
      <rect x="95" y="40" width="150" height="120" rx="14" className="fill-surface stroke-foreground" strokeWidth="2" />
      {/* terminals */}
      <circle cx="170" cy="72" r="14" className="fill-surface stroke-accent" strokeWidth="2.5" />
      <text x="170" y="76" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-foreground">C</text>
      <circle cx="125" cy="130" r="14" className="fill-surface stroke-accent" strokeWidth="2.5" />
      <text x="125" y="134" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-foreground">S</text>
      <circle cx="215" cy="130" r="14" className="fill-surface stroke-accent" strokeWidth="2.5" />
      <text x="215" y="134" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-foreground">R</text>
      {/* winding lines */}
      <g className="stroke-foreground" strokeWidth="1.5" strokeDasharray="4 3" fill="none">
        <path d="M160 84 L133 118" />
        <path d="M180 84 L207 118" />
        <path d="M139 130 H201" />
      </g>
      {/* labels */}
      <text x="40" y="96" fontSize="10" fontWeight="700" className="fill-foreground">C–S 3.0 Ω</text>
      <text x="40" y="108" fontSize="9" className="fill-muted">start winding</text>
      <text x="252" y="96" fontSize="10" fontWeight="700" className="fill-foreground">C–R 1.0 Ω</text>
      <text x="252" y="108" fontSize="9" className="fill-muted">run winding</text>
      <text x="170" y="182" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-accent">S–R 4.0 Ω = 3.0 + 1.0</text>
      <text x="170" y="200" fontSize="9" textAnchor="middle" className="fill-muted">any terminal to copper line: OL (illustrative values)</text>
      <text x="170" y="26" fontSize="9" textAnchor="middle" className="fill-muted">power off, wires removed from terminals</text>
    </svg>
  );
}

export default function HowToUseAMultimeterForHvacPage() {
  return (
    <HowToShell
      title="How to Use a Multimeter for HVAC: Functions, Readings and Step-by-Step Tests"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-use-a-multimeter-for-hvac"
      category="multimeters"
      intro={
        <>
          To use a multimeter for HVAC, you work through the system in a fixed order: confirm line voltage at the
          disconnect, check the 24 V control circuit from the transformer through the thermostat to the contactor
          coil, then, with power off, test capacitors in microfarads and motor windings in ohms, and finish with
          a clamp to compare running amps against the nameplate. On a furnace you add two low-level readings: flame
          sensor current in microamps DC and thermocouple output in millivolts. This page maps each HVAC part to
          the meter function that tests it, gives the normal values with the arithmetic, and links to the
          detailed guide for each component.
        </>
      }
      aside={{
        image: fluke116.image,
        alt: "Fluke 116 HVAC multimeter with microamp and temperature functions",
        caption: (
          <>
            An HVAC meter adds microamps, capacitance and temperature to the usual volts and ohms. Compare models
            in our{" "}
            <Link href="/multimeters/best-multimeter-for-hvac-technicians" className={link}>
              best multimeter for HVAC technicians
            </Link>{" "}
            guide.
          </>
        ),
      }}
      toc={[
        { id: "system-parts", label: "The electrical parts of an HVAC system" },
        { id: "functions", label: "Meter functions HVAC needs" },
        { id: "symptoms", label: "Symptoms and likely causes" },
        { id: "line-voltage", label: "1. Check line voltage" },
        { id: "control-circuit", label: "2. Trace the 24 V control circuit" },
        { id: "capacitors", label: "3. Test the capacitor" },
        { id: "compressor", label: "4. Check compressor windings" },
        { id: "amps", label: "5. Compare running amps" },
        { id: "furnace", label: "6. Furnace flame and pilot checks" },
        { id: "ghost-voltage", label: "Ghost voltage and True RMS" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "What type of multimeter do I need for HVAC work?",
          a: "Look for a True RMS meter rated at least CAT III 600V with AC volts, ohms, continuity, capacitance in microfarads, a DC microamp range with 0.1 µA resolution for flame sensors, and a Type K temperature input. Add a clamp for amps, either built into a clamp meter or as a separate tool. A LoZ mode is a bonus that sorts real voltage from ghost readings.",
        },
        {
          q: "Can a regular multimeter test an AC capacitor?",
          a: "Only if it has a capacitance function that reaches the capacitor's rating. Run capacitors are usually 5 to 80 µF, which most meters with a capacitance range cover. Start capacitors can exceed 300 µF, which some budget meters cannot read. Without a capacitance range you can only do a crude ohms-charging check, which tells you a capacitor isn't shorted but not whether it has lost value.",
        },
        {
          q: "How do I measure flame sensor microamps?",
          a: "Set the meter to DC µA, break the circuit by removing the wire from the flame rod, and connect the meter in series between the wire and the rod so the flame current flows through it. Run a heat cycle and read once the flame is stable. Many residential furnaces want roughly 2 to 6 µA; check the control board label for its minimum.",
        },
        {
          q: "Why does my thermostat wire show voltage when the system is off?",
          a: "A high-impedance digital meter can read several volts or more induced from neighboring live wires through cable capacitance, even on a disconnected conductor. This ghost voltage collapses under load. Switch to LoZ mode, if your meter has it, and the reading drops to near zero when the wire is truly dead and stays put when it is genuinely energized.",
        },
        {
          q: "What should a 24 V HVAC transformer read?",
          a: "Expect roughly 24 to 28 V AC across R and C with the system running, and up to around 30 V with little or no load, since transformers read high when lightly loaded. A reading near 0 V points to a blown low-voltage fuse, a tripped transformer or no line voltage. Under about 22 V with the system calling, contactors and gas valves may chatter.",
        },
        {
          q: "Do I need a clamp meter for HVAC?",
          a: "For diagnosing motors and compressors, yes. Running current tells you whether a compressor or fan is overloaded, underloaded from low charge, or stalled. Many HVAC multimeters, such as the Fluke 116, have no amps range at all, so technicians pair them with a clamp or carry one HVAC clamp meter that adds microamps and capacitance through its leads.",
        },
      ]}
      next={[
        {
          href: "/multimeters/best-multimeter-for-hvac-technicians",
          title: "Best Multimeter for HVAC Technicians",
          desc: "The meters that cover microamps, capacitance, temperature and LoZ, compared.",
        },
        {
          href: "/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter",
          title: "How to Test a Fan Motor Capacitor",
          desc: "Discharge, measure µF and judge it against the rated tolerance.",
        },
        {
          href: "/multimeters/how-to-test-a-flame-sensor-with-a-multimeter",
          title: "How to Test a Flame Sensor",
          desc: "The full microamp procedure and what low readings mean.",
        },
      ]}
    >
      <Callout title="HVAC electrical safety">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Condensers run on 240 V and can deliver lethal current. Pull the disconnect, then prove it dead with
            your meter at the contactor line terminals before touching wiring. Test the meter on a known live
            source before and after.
          </li>
          <li>
            Run and start capacitors hold a charge after power is removed. Discharge them through an insulated
            resistor tool, then confirm 0 V across the terminals before handling them.
          </li>
          <li>
            Gas smell: leave the building and call your gas utility or 911 from outside. Don&apos;t operate
            switches. Refrigerant work, compressor replacement and gas valve repairs belong to a licensed HVAC
            technician.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="system-parts" className="text-xl font-semibold mb-3">The electrical parts of an HVAC system</h2>
        <p className="text-muted leading-7 mb-4">
          A split air conditioner or heat pump has two circuits that share one goal. The control circuit runs on
          24 V AC from a small step-down transformer, usually in the furnace or air handler. Its R terminal is the
          24 V hot, C is common, and the thermostat closes R to W for heat, R to Y for cooling (the compressor
          call) and R to G for the indoor blower. The power circuit carries 120 V to the furnace or 240 V to the
          outdoor unit, where the contactor is the switch: the Y signal energizes its 24 V coil, and its contacts
          feed the compressor and condenser fan motor.
        </p>
        <p className="text-muted leading-7">
          Around those sit the parts that fail most: the run capacitor (often a dual unit serving both compressor
          and fan), a start capacitor on some compressors, the compressor&apos;s three windings at terminals C, S
          and R, the blower motor (PSC or ECM), and on the heating side the flame sensor, thermocouple or
          thermopile, high-limit switch and pressure switch. Every one of them has a meter test, and the tests
          fall into four meter functions: volts, ohms, microfarads and amps.
        </p>
      </section>

      <section>
        <h2 id="functions" className="text-xl font-semibold mb-3">Meter functions HVAC needs, and what each one tests</h2>
        <DataTable
          head={["Function", "Typical HVAC use", "Normal value (typical)", "Why it matters"]}
          rows={[
            ["AC volts", "Disconnect, transformer, contactor coil", "240 V line; 24–28 V control", "Proves power is present or absent"],
            ["Ohms / continuity", "Windings, coils, limit and pressure switches", "Windings a few Ω; closed switch ≈0 Ω", "Finds open or shorted parts, power off"],
            ["Capacitance (µF)", "Run and start capacitors", "Within ±5–6% (run), ±20% (start)", "Weak caps cause hard starts and hot motors"],
            ["DC µA", "Flame sensor", "About 2–6 µA on many furnaces", "Low current causes flame lockouts"],
            ["DC mV", "Thermocouple, thermopile", "About 20–30 mV open circuit (thermocouple)", "Weak output drops the pilot"],
            ["AC amps (clamp)", "Compressor, fan, blower", "At or below nameplate RLA/FLA", "Overload or low charge shows as current"],
            ["Temperature", "Supply, return, line temps", "About 15–20 °F split across the coil", "Airflow and charge clues"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          True RMS matters for ECM blowers and inverter compressors, whose current is far from a sine wave.
          LoZ separates real voltage from induced ghost readings on long control runs. You&apos;ll see in the
          steps below why a microamp range with 0.1 µA resolution is the one feature a general-purpose meter
          usually lacks.
        </p>
      </section>

      <section>
        <h2 id="symptoms" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Outdoor unit hums but fan and compressor don't start", "Failed run capacitor", "Capacitance vs label (step 3)", "Replace capacitor with the same µF and voltage"],
            ["Thermostat calls, outdoor unit silent", "No 24 V at contactor, or open coil", "Volts Y–C at coil, then coil ohms", "Trace control wiring; replace contactor"],
            ["Whole system dead, thermostat blank", "Blown 3 A fuse or failed transformer", "R–C volts at the board", "Find the short, then replace fuse"],
            ["Burner lights, then shuts off in seconds", "Dirty or weak flame sensor", "DC µA in series (step 6)", "Clean rod; call a tech if still low"],
            ["Compressor trips breaker or runs hot", "Shorted winding or grounded compressor", "Winding ohms and to ground (step 4)", "Licensed HVAC technician"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="line-voltage">Check line voltage at the disconnect</StepHeading>
        <p className="text-muted leading-7">
          Set the meter to AC volts and read across the two load-side terminals of the outdoor disconnect, then
          each terminal to ground. A 240 V split-phase supply reads roughly 240 V leg to leg and about 120 V from
          each leg to ground. Nameplates usually allow ±10% of the rated voltage, so a 230 V unit is designed for
          about 207–253 V. If one leg to ground reads 120 V and the other reads 0 V, a breaker or fuse on one leg is
          open, and the unit cannot run.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="control-circuit">Trace the 24 V control circuit</StepHeading>
        <p className="text-muted leading-7 mb-4">
          With power on, read R to C at the furnace control board. Then set the thermostat to cool and read Y to
          C: 24 V there means the thermostat is closing its contact. Go outside and read across the contactor
          coil terminals; 24 V at the coil but no pull-in means a failed coil. Power off, a coil reading OL in
          ohms confirms it is open. The details are in our guides to{" "}
          <Link href="/multimeters/how-to-check-a-24v-transformer-with-a-multimeter" className={link}>
            checking a 24 V transformer
          </Link>
          ,{" "}
          <Link href="/multimeters/how-to-test-a-thermostat-with-a-multimeter" className={link}>
            testing a thermostat
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-test-a-heat-pump-contactor-with-a-multimeter" className={link}>
            testing a heat pump contactor
          </Link>
          .
        </p>
        <p className="text-muted leading-7 mb-4">
          Transformer capacity is the arithmetic to remember: a common 40 VA control transformer supplies 40 ÷ 24 ≈
          1.7 A. A gas valve, contactor coil and a few relays add up quickly, and a short anywhere in the thermostat
          wire blows the board&apos;s 3 A fuse. A closed contactor under load should show only a small voltage
          across each pole, a fraction of a volt; several volts across a closed pole means burned contacts.
        </p>
        <Figure caption={<>The cooling call path: each arrow is a point where the meter should see 24 V AC.</>}>
          <FlowDiagram
            steps={[
              { label: "Transformer", sub: "R–C 24–28 V" },
              { label: "Thermostat", sub: "R to Y closes" },
              { label: "Y wire", sub: "Y–C 24 V" },
              { label: "Contactor coil", sub: "24 V, pulls in" },
              { label: "Contacts", sub: "240 V to loads" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <StepHeading n={3} id="capacitors">Test the capacitor in microfarads</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Power off, discharge, label the wires and remove them. Set the meter to capacitance and read between C
          and HERM (compressor section), then C and FAN. Compare with the label. A 45/5 µF dual capacitor marked
          ±6% is acceptable from 45 × 0.94 = 42.3 to 45 × 1.06 = 47.7 µF on the HERM side, and 4.7 to 5.3 µF on the
          FAN side. A reading of 38 µF on the HERM side is about 16% low; the compressor will start hard and run
          hotter, so replace it with the same µF and an equal or higher voltage rating. Full procedure:{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            how to test a fan motor capacitor
          </Link>
          .
        </p>
        <Figure caption={<>Illustrative readings on a 45/5 µF ±6% dual capacitor: HERM in tolerance, FAN in tolerance.</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="44.1" unit="µF" mode="CAP  C to HERM" />
            <MeterReadout value="4.92" unit="µF" mode="CAP  C to FAN" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="compressor">Check the compressor windings</StepHeading>
        <p className="text-muted leading-7 mb-4">
          With power off and the wires removed from the compressor terminals, set the meter to ohms and read the
          three pairs. The run winding (C to R) is the lowest, the start winding (C to S) is higher, and S to R is
          the two windings in series, so it should equal the sum. In the illustrative example below, 1.0 + 3.0 =
          4.0 Ω. If S–R reads well below the sum, a winding has shorted turns; if any pair reads OL, a winding or
          the compressor&apos;s internal overload is open (let a hot compressor cool for an hour before condemning
          it).
        </p>
        <Figure caption={<>Compressor terminal resistances add up: R(C–S) + R(C–R) = R(S–R). Values are illustrative; check the maker&apos;s data for your model.</>}>
          <CompressorWindingDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Then read each terminal to a clean spot on the copper suction line. A DMM should show OL. Any finite
          reading means the insulation has broken down and the compressor is grounded; that is confirmed with a
          megohmmeter and handled by a licensed technician.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="amps">Compare running amps with the nameplate</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Restore power, start the unit and clamp one conductor at a time: the compressor&apos;s common lead, then
          the fan motor lead. Compare each with the nameplate&apos;s RLA (rated load amps) for the compressor and
          FLA for the fan. A compressor rated 14 A RLA reading 13 A on a hot day is normal; one reading 21 A is
          working 50% over its rating, from high head pressure, a weak capacitor or a failing compressor. Starting
          current (LRA) is typically several times RLA but lasts a fraction of a second, and only a clamp with an
          inrush mode captures it.
        </p>
        <Figure caption={<>Illustrative compressor current against a 14 A RLA nameplate.</>}>
          <BarChart
            items={[
              { label: "Nameplate RLA", value: 14, display: "14.0 A", highlight: true },
              { label: "Normal, hot day", value: 13, display: "13.0 A" },
              { label: "Low charge", value: 9.5, display: "9.5 A" },
              { label: "Overloaded", value: 21, display: "21.0 A" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <StepHeading n={6} id="furnace">Furnace flame sensor and pilot checks</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Modern furnaces prove flame by flame rectification: the board puts AC on the flame rod and the flame
          conducts a tiny DC current back to ground. Put the meter in series on the DC µA range and read during a
          heat cycle. Many residential boards want roughly 2–6 µA and lock out below about 1 µA; the board label
          states the real figure. A meter that resolves 0.1 µA shows the difference between 0.8 and 1.4 µA, which
          a 1 µA resolution range cannot. See{" "}
          <Link href="/multimeters/how-to-test-a-flame-sensor-with-a-multimeter" className={link}>
            how to test a flame sensor
          </Link>
          .
        </p>
        <p className="text-muted leading-7">
          Older standing-pilot appliances use a thermocouple instead, read on the DC millivolt range: a healthy one
          typically gives around 20–30 mV with the pilot heating it and nothing connected, and noticeably less
          under the gas valve&apos;s load. Our guide to{" "}
          <Link href="/multimeters/how-to-check-a-thermocouple-with-a-multimeter" className={link}>
            checking a thermocouple
          </Link>{" "}
          has the open- and closed-circuit procedure. Limit and pressure switches are continuity checks, power off:
          a closed switch reads near 0 Ω, and an open high-limit at room temperature has failed.
        </p>
        <KeyIdea title="Volts first, then ohms, then amps">
          Volts tell you where power stops. Ohms, with power off, tell you which part is open or shorted. Amps,
          with the system running, tell you whether a working part is struggling.
        </KeyIdea>
      </section>

      <section>
        <h2 id="ghost-voltage" className="text-xl font-semibold mb-3">Ghost voltage and True RMS on HVAC equipment</h2>
        <p className="text-muted leading-7 mb-4">
          Thermostat cable often runs tens of feet beside 120 V wiring. A 10 MΩ digital meter connected to an
          unused or disconnected conductor can read a few volts to tens of volts of induced voltage, enough to look
          like a live call. A LoZ mode places a low impedance, typically a few kilohms, across the leads; induced
          voltage collapses to near zero while a real 24 V supply holds up. Without LoZ, a quick check is to watch
          whether the reading changes as you touch a known ground with one probe.
        </p>
        <p className="text-muted leading-7">
          Variable-speed equipment draws chopped, distorted current. An average-responding meter is calibrated for
          a clean sine wave and can misread that by tens of percent, while a True RMS meter reads the heating
          value correctly. If you service ECM blowers, inverter heat pumps or VFD-driven fans, True RMS is the
          minimum.
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which meter to use for HVAC</h2>
        <p className="text-muted leading-7 mb-6">
          The three below split the job differently. A dedicated HVAC multimeter covers volts, ohms, microamps and
          capacitance but needs a separate clamp; an HVAC clamp meter covers amps plus most of the rest. For a
          side-by-side of more models, see the{" "}
          <Link href="/multimeters/best-multimeter-for-hvac-technicians" className={link}>
            HVAC buying guide
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters for HVAC diagnostics"
          items={[
            {
              name: "Fluke 116",
              image: fluke116.image,
              alt: "Fluke 116 HVAC True RMS multimeter",
              href: "/multimeters/best-multimeter-for-hvac-technicians#fluke-116",
              note: "600.0 µA range at 0.1 µA, Type K temperature, capacitance to 9,999 µF and AUTO-V/LoZ. No amps ranges, so pair it with a clamp.",
            },
            {
              name: "Klein Tools CL445",
              image: cl445.image,
              alt: "Klein Tools CL445 HVAC clamp meter",
              href: "/multimeters/best-multimeter-for-hvac-technicians#klein-tools-cl445",
              note: "600 A AC clamp with inrush, 600.0 µA DC at 0.1 µA, capacitance to 6 mF, temperature and NCV. CAT IV 600V.",
            },
            {
              name: "Fluke 902 FC",
              image: fluke902.image,
              alt: "Fluke 902 FC True RMS HVAC clamp meter",
              href: "/multimeters/best-multimeter-for-hvac-technicians#fluke-902-fc",
              note: "True RMS 600 A AC clamp, 200 µA DC at 0.1 µA, capacitance to 1,000 µF, temperature and Fluke Connect logging. No LoZ listed.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
