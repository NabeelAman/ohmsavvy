import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { pickByName } from "@/lib/catalog";

const description =
  "What negative resistance means on a multimeter: usually a REL offset or voltage left in the circuit, not a real negative value. Causes, checks and fixes.";

export const metadata = buildMetadata({
  title: "Negative Resistance on a Multimeter Explained",
  description,
  path: "/multimeters/what-does-negative-resistance-mean-on-a-multimeter",
});

const ut61e = pickByName("UNI-T UT61E+")!;
const fluke17b = pickByName("Fluke 17B+")!;
const fluke87v = pickByName("Fluke 87V")!;

const link = "text-accent hover:underline";

/**
 * How ohms mode works: the meter pushes a small test current through the
 * part and divides the voltage it sees by that current. A leftover voltage
 * in the circuit, pointing the other way, makes the measured voltage
 * negative and so the computed resistance negative.
 */
function OhmsModeDiagram() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of how a multimeter measures resistance. A current source inside the meter pushes a small test current out of the V ohm jack, through the resistor under test and back into COM, while the meter measures the voltage across the jacks and divides it by the test current. A charged capacitor or leftover supply voltage in the circuit, connected so that it opposes the test voltage, makes the measured voltage negative, so the meter calculates and displays a negative resistance."
    >
      {/* meter body */}
      <rect x="10" y="30" width="120" height="160" rx="10" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="70" y="22" fontSize="11" textAnchor="middle" className="fill-foreground">meter, Ω mode</text>
      <circle cx="50" cy="90" r="16" className="fill-none stroke-accent" strokeWidth="2" />
      <path d="M50 102 V78 M44 84 L50 78 L56 84" className="stroke-accent" strokeWidth="2" fill="none" />
      <text x="50" y="125" fontSize="10.5" textAnchor="middle" className="fill-accent">I test</text>
      <text x="100" y="95" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-foreground">R = V ÷ I</text>
      <g className="stroke-foreground" strokeWidth="1.8" fill="none">
        <path d="M50 74 V50 H130 M50 106 V170 H130" />
        {/* external circuit */}
        <path d="M130 50 H230 V70 M230 110 V128 M230 152 V170 H130" />
        <rect x="220" y="70" width="20" height="40" />
      </g>
      {/* opposing voltage source (capacitor) */}
      <g className="stroke-accent" strokeWidth="2.4">
        <line x1="212" y1="128" x2="248" y2="128" />
        <line x1="212" y1="152" x2="248" y2="152" />
      </g>
      <circle cx="130" cy="50" r="5" className="fill-accent" />
      <circle cx="130" cy="170" r="5" className="fill-foreground" />
      <g fontSize="11" className="fill-foreground">
        <text x="138" y="44">V/Ω</text>
        <text x="138" y="188">COM</text>
        <text x="248" y="94">resistor</text>
        <text x="256" y="138">leftover</text>
        <text x="256" y="152">charge</text>
        <text x="200" y="135" textAnchor="end" className="fill-accent">−</text>
        <text x="200" y="157" textAnchor="end" className="fill-accent">+</text>
      </g>
      <text x="160" y="212" fontSize="10.5" textAnchor="middle" className="fill-muted">
        Opposing voltage makes V negative, so R reads negative
      </text>
    </svg>
  );
}

export default function NegativeResistanceOnAMultimeterPage() {
  return (
    <HowToShell
      title="What Does Negative Resistance Mean on a Multimeter?"
      description={description}
      path="/multimeters/what-does-negative-resistance-mean-on-a-multimeter"
      category="multimeters"
      published="2026-11-29"
      intro={
        <>
          A negative resistance reading on a multimeter almost never means the part has negative resistance. It
          means the meter subtracted something: either a stored REL (relative) offset that is bigger than the new
          reading, or a voltage still present in the circuit that pushes against the meter&apos;s own test
          current. Resistors, wires and windings can&apos;t measure below zero ohms. Clear REL, make sure the
          circuit is unpowered and discharged, and the minus sign goes away.
        </>
      }
      aside={{
        image: ut61e.image,
        alt: "UNI-T UT61E+ multimeter with REL mode",
        caption: (
          <>
            Meters with REL mode, like the UT61E+, can show small negative ohms after zeroing. See our{" "}
            <Link href="/multimeters/uni-t-ut61e-plus-vs-fluke-117" className={link}>
              UT61E+ vs Fluke 117 comparison
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "how-ohms-works", label: "How a meter calculates resistance" },
        { id: "causes", label: "Causes of a negative ohms reading" },
        { id: "rel-math", label: "The REL arithmetic, worked through" },
        { id: "voltage-math", label: "How a leftover voltage flips the sign" },
        { id: "step-rel", label: "1. Clear REL and re-zero properly" },
        { id: "step-power", label: "2. Remove power and discharge" },
        { id: "step-volts", label: "3. Check for voltage on the volts range" },
        { id: "step-isolate", label: "4. Isolate the part" },
        { id: "step-retest", label: "5. Re-measure and compare" },
        { id: "real-negative", label: "Is negative resistance ever real?" },
        { id: "meters", label: "Meters with REL for low-ohm work" },
      ]}
      faq={[
        {
          q: "Can resistance be negative on a multimeter?",
          a: "The display can show it, but a passive part can't have it. Resistors, wires, fuses, heating elements and coils always measure zero ohms or more. A negative reading comes from the meter's REL subtraction or from a voltage in the circuit under test. Fix those and the true, positive value appears.",
        },
        {
          q: "Why does my multimeter show negative ohms when I short the leads?",
          a: "REL or zero mode was set while the probes were pressed together less firmly, or on a dirty contact, so it stored more lead resistance than the leads now have. Pressing them together harder gives a lower resistance than the stored value, and the difference shows as a small negative number such as −0.1 Ω. Clear REL and zero it again with a firm contact.",
        },
        {
          q: "Why does resistance read negative on a circuit board?",
          a: "Usually because a capacitor on the board is still charged or the board is still powered. The charge drives a current against the meter's test current, so the measured voltage goes negative and the computed resistance follows. Disconnect power, wait or discharge the capacitors, confirm 0 V on the volts range, then measure again.",
        },
        {
          q: "Does a negative resistance reading mean my multimeter is broken?",
          a: "Rarely. Short the leads with REL off: a healthy meter reads a fraction of an ohm, the lead resistance. Then measure a known resistor. If both look right, the meter is fine and the negative reading came from the circuit or from REL. A meter that reads negative with shorted leads and REL off may need service or a fresh battery.",
        },
        {
          q: "Why does my resistance reading go negative and then climb?",
          a: "That is a capacitor discharging through the meter. At first its leftover voltage outweighs the meter's test signal and the reading is negative; as the charge drains, the reading passes through zero and climbs until the capacitor charges in the meter's direction, often ending at OL. Discharge capacitors before measuring resistance across them.",
        },
      ]}
      next={[
        {
          href: "/multimeters/why-does-my-multimeter-show-negative-voltage",
          title: "Why Does My Multimeter Show Negative Voltage?",
          desc: "The minus sign on DC volts, which usually means swapped probes.",
        },
        {
          href: "/multimeters/why-does-my-multimeter-resistance-reading-keep-changing",
          title: "Why Does My Resistance Reading Keep Changing?",
          desc: "Drifting ohms readings and what causes them.",
        },
        {
          href: "/multimeters/best-multimeters-for-measuring-low-resistance",
          title: "Best Multimeters for Measuring Low Resistance",
          desc: "Meters that resolve fractions of an ohm reliably.",
        },
      ]}
    >
      <section>
        <h2 id="how-ohms-works" className="text-xl font-semibold mb-3">How a meter calculates resistance</h2>
        <p className="text-muted leading-7 mb-4">
          A digital multimeter doesn&apos;t sense resistance directly. On the ohms range it pushes a small, known
          test current out of the V/Ω jack, through whatever sits between the probes and back into COM, then
          measures the voltage that appears across the probes. Resistance is that voltage divided by the test
          current. A 1 kΩ resistor with a 0.5 mA test current develops 0.5 V, and the meter shows 1.000 kΩ.
        </p>
        <p className="text-muted leading-7 mb-4">
          Two things can push the result below zero. The meter itself can subtract a number from it (REL mode), or
          something in the circuit can add a voltage of its own that points the opposite way. The meter can&apos;t
          tell its own test voltage apart from a voltage that was already there, so it reports whatever the
          arithmetic gives, sign included.
        </p>
        <Figure caption="Simplified ohms mode. The meter divides the voltage at its jacks by its own test current. A leftover voltage that opposes the test voltage makes that division negative.">
          <OhmsModeDiagram />
        </Figure>
      </section>

      <Callout title="Safety: never measure ohms on a live circuit">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Ohms mode is for unpowered circuits only. Switch off and unplug the equipment, then prove it dead on
            the volts range before changing to ohms.
          </li>
          <li>
            Large capacitors in power supplies, microwave ovens, motor drives and HVAC equipment can hold a
            dangerous charge after the plug is pulled. Discharge them correctly or leave the job to a qualified
            technician; microwave ovens in particular are not a DIY repair.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Causes of a negative ohms reading</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Small negative value with leads shorted (−0.1 to −0.5 Ω)", "REL stored more lead resistance than now exists", "REL or Δ icon on the display", "Clear REL; zero again with a firm, clean contact"],
            ["Negative reading on a low-ohm part after zeroing", "REL offset larger than the part plus leads", "Measure with REL off and subtract by hand", "Re-zero with the same probe pressure you measure with"],
            ["Large negative value that changes, then passes zero", "Charged capacitor discharging through the meter", "Volts range shows a falling voltage", "Discharge the capacitor, then measure"],
            ["Steady negative value on a board or appliance", "Circuit still powered or on standby", "Volts range shows a steady voltage", "Unplug and disconnect batteries"],
            ["Negative milliohms on a busbar or shunt", "Thermal EMF from warm junctions of dissimilar metals", "Swap probes: magnitude changes", "Let the part cool; average both probe directions"],
            ["Negative with nothing connected, REL off", "Fault or low battery in the meter", "Short leads; measure a known resistor", "Replace the battery; have the meter serviced"],
          ]}
        />
      </section>

      <section>
        <h2 id="rel-math" className="text-xl font-semibold mb-3">The REL arithmetic, worked through</h2>
        <p className="text-muted leading-7 mb-4">
          REL (relative) mode stores the reading on the display and subtracts it from everything after. That is
          exactly what you want for low-ohm work: short the leads, press REL, and the meter stops adding the leads&apos;
          own resistance to every reading. UNI-T&apos;s manual for the UT61E+ tells you to do this for low-ohm
          readings, and Fluke&apos;s 17B+ has a relative mode for the same job.
        </p>
        <p className="text-muted leading-7 mb-4">
          The catch is that the stored value is only as good as the moment you stored it. Press REL while the probe
          tips touch lightly and the meter might store 0.35 Ω. Press them together firmly afterward and the real
          lead resistance is 0.20 Ω, so the display shows 0.20 − 0.35 = −0.15 Ω. Measure a 0.10 Ω shunt with the
          same light-touch offset and you get 0.10 + 0.20 − 0.35 = −0.05 Ω, a negative reading on a perfectly good
          part.
        </p>
        <Figure caption="Illustrative readings: the same 0.10 Ω shunt measured three ways. Only a REL offset stored with the same firm contact gives the true value.">
          <BarChart
            items={[
              { label: "REL off (shunt + leads)", value: 0.3, display: "+0.30 Ω" },
              { label: "REL from firm contact (0.20 Ω)", value: 0.1, display: "+0.10 Ω", highlight: true },
              { label: "REL from light contact (0.35 Ω)", value: 0.05, display: "−0.05 Ω" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The chart draws bar length by size; the third reading carries a minus sign. If you work below 1 Ω often,
          see our guide to{" "}
          <Link href="/multimeters/how-to-measure-resistance-with-a-multimeter" className={link}>
            measuring resistance with a multimeter
          </Link>{" "}
          for lead technique.
        </p>
      </section>

      <section>
        <h2 id="voltage-math" className="text-xl font-semibold mb-3">How a leftover voltage flips the sign</h2>
        <p className="text-muted leading-7 mb-4">
          Now take a circuit that isn&apos;t fully dead. Suppose the meter&apos;s test current on its lowest range is
          0.5 mA (an illustrative figure; makers rarely publish it) and you probe a 100 Ω resistor that has a
          capacitor across it still charged to 0.1 V, connected so its positive side faces the COM probe. The meter
          sees its own 100 × 0.0005 = 0.05 V plus the capacitor&apos;s −0.1 V, a net −0.05 V. Divided by 0.5 mA, that
          is −100 Ω on the display.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <MeterReadout value="-100.0" unit="Ω" mode="charge still present, illustrative" />
          <MeterReadout value="100.2" unit="Ω" mode="after discharge, illustrative" />
        </div>
        <p className="text-muted leading-7">
          Because a tenth of a volt is enough to produce a large error, even a small charge on a power-supply
          filter capacitor ruins an ohms reading. Swap the probes and the same voltage adds instead of subtracts,
          giving an inflated positive number. If the reading changes a lot when you reverse the probes on a plain
          resistor, there is voltage in the circuit.
        </p>
      </section>

      <section>
        <StepHeading n={1} id="step-rel">Clear REL and re-zero properly</StepHeading>
        <p className="text-muted leading-7">
          Look for the REL or Δ symbol. Press the button again or turn the dial off and back on to clear it. If you
          want lead compensation, short the probe tips firmly together, wait for the reading to settle, then press
          REL. Use the same pressure when you measure. Rotating the dial to a different function usually clears REL
          as well, which is a common reason a zero seems to &quot;disappear&quot;.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="step-power">Remove power and discharge</StepHeading>
        <p className="text-muted leading-7">
          Unplug mains equipment and disconnect batteries, including coin cells on logic boards. Large capacitors
          need a proper discharge path through a suitable resistor; small signal capacitors drain in seconds once
          power is off. Our guide to{" "}
          <Link href="/multimeters/how-to-test-a-capacitor-with-a-multimeter" className={link}>
            testing a capacitor with a multimeter
          </Link>{" "}
          covers safe discharge.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="step-volts">Check for voltage on the volts range</StepHeading>
        <p className="text-muted leading-7">
          Before going back to ohms, set DC volts and measure across the same two points. Anything above a few
          millivolts on a low-ohm measurement, or a few tenths of a volt on a general one, will distort the ohms
          reading. Wait until it reads close to zero. This step also protects the meter, since ohms ranges are not
          designed to sit across a live supply.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="step-isolate">Isolate the part</StepHeading>
        <p className="text-muted leading-7">
          In circuit, other parts in parallel change what you read, and semiconductors can conduct when the
          meter&apos;s test voltage forward-biases them. For a definite answer, lift one leg of the component. The
          effect of parallel paths is explained in{" "}
          <Link href="/multimeters/how-to-measure-resistance-in-a-parallel-circuit" className={link}>
            how to measure resistance in a parallel circuit
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={5} id="step-retest">Re-measure and compare</StepHeading>
        <p className="text-muted leading-7">
          Measure again, then swap the probes and measure once more. On a dead, isolated resistor the two readings
          match. On a milliohm part they can differ by a few counts because of thermal EMF at the probe contacts;
          averaging the two directions removes most of it. If the reading is now positive and close to the marked
          value, the part is fine and the minus sign was never about the part.
        </p>
      </section>

      <section>
        <h2 id="real-negative" className="text-xl font-semibold mb-3">Is negative resistance ever real?</h2>
        <p className="text-muted leading-7">
          In electronics theory, yes, but not in the sense a multimeter reports. Some devices, such as tunnel
          diodes and gas-discharge lamps, have a region where current falls as voltage rises, called negative
          differential resistance. That describes the slope of a curve under bias, measured with a curve tracer or
          an oscilloscope, not a value an ohms range can read on an unpowered part. For a multimeter, treat any
          negative ohms value as a measurement problem to fix.
        </p>
      </section>

      <KeyIdea title="The fast diagnosis">
        Small negative number with shorted leads: REL was set badly. Big negative number that moves: the circuit
        still holds charge. Steady negative on a board: it&apos;s still powered. Clear REL, prove 0 V, isolate the
        part, and measure again.
      </KeyIdea>

      <section id="meters">
        <h2 className="text-xl font-semibold mb-3">Meters with REL for low-ohm work</h2>
        <p className="text-muted leading-7 mb-4">
          Used correctly, REL is what makes fractions of an ohm measurable. These verified picks have the
          resolution to show it.
        </p>
        <ProductStrip
          title="Meters for low-resistance readings"
          items={[
            {
              name: "UNI-T UT61E+",
              image: ut61e.image,
              alt: "UNI-T UT61E+ multimeter",
              href: "/multimeters/uni-t-ut61e-plus-vs-fluke-117",
              note: "220.00 Ω range at 0.01 Ω resolution with REL to subtract lead resistance.",
            },
            {
              name: "Fluke 17B+",
              image: fluke17b.image,
              alt: "Fluke 17B+ digital multimeter",
              href: "/multimeters/fluke-17b-plus-review",
              note: "Relative mode and MIN MAX in a CAT III 600V Fluke; 4,000-count display.",
            },
            {
              name: "Fluke 87V",
              image: fluke87v.image,
              alt: "Fluke 87V True RMS multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "Hands-on tested. 19,999-count high-resolution mode for finer readings.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
