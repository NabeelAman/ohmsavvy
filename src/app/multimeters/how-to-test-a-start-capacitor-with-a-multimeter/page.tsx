import Link from "@/components/AppLink";
import {
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const all = getAllPicks("multimeters");
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const fluke115 = all.find((p) => p.name === "Fluke 115")!;
const fluke323 = all.find((p) => p.name === "Fluke 323")!;

const description =
  "How to test a start capacitor with a multimeter: discharge it, read the µF range on the label, measure capacitance, and spot bleeder resistors and run caps.";

export const metadata = buildMetadata({
  title: "How to Test a Start Capacitor With a Multimeter",
  description,
  path: "/multimeters/how-to-test-a-start-capacitor-with-a-multimeter",
  image: fluke115.image,
});

const link = "text-accent hover:underline";

/** Capacitor-start motor: run winding across the line; start winding in series with start cap and a switch or relay. */
function StartCircuitDiagram() {
  return (
    <svg
      viewBox="0 0 300 220"
      className="w-full h-auto"
      role="img"
      aria-label="Capacitor-start motor circuit. The run winding connects straight across the supply. The start winding connects in series with the start capacitor and a centrifugal switch or start relay. At start-up the switch is closed so the capacitor shifts the start winding's current and gives the motor starting torque; once the motor reaches speed the switch opens and the capacitor drops out of the circuit."
    >
      <line x1="30" y1="30" x2="270" y2="30" className="stroke-accent" strokeWidth="2" />
      <line x1="30" y1="190" x2="270" y2="190" className="stroke-foreground" strokeWidth="2" />
      <text x="30" y="20" fontSize="12" className="fill-accent">line (L1)</text>
      <text x="30" y="210" fontSize="12" className="fill-muted">L2 / neutral</text>
      {/* run winding */}
      <line x1="80" y1="30" x2="80" y2="70" className="stroke-foreground" strokeWidth="1.6" />
      <path d="M80 70 q12 8 0 16 q12 8 0 16 q12 8 0 16 q12 8 0 16" className="stroke-foreground" strokeWidth="1.8" fill="none" />
      <line x1="80" y1="134" x2="80" y2="190" className="stroke-foreground" strokeWidth="1.6" />
      <text x="98" y="108" fontSize="12" className="fill-foreground">run</text>
      <text x="98" y="122" fontSize="12" className="fill-foreground">winding</text>
      {/* start branch */}
      <line x1="210" y1="30" x2="210" y2="50" className="stroke-foreground" strokeWidth="1.6" />
      <line x1="196" y1="50" x2="224" y2="50" className="stroke-accent" strokeWidth="2.4" />
      <path d="M196 60 q14 -8 28 0" className="stroke-accent" strokeWidth="2.4" fill="none" />
      <line x1="210" y1="58" x2="210" y2="80" className="stroke-foreground" strokeWidth="1.6" />
      <text x="232" y="58" fontSize="12" className="fill-accent">start cap</text>
      <circle cx="210" cy="82" r="2.5" className="fill-foreground" />
      <line x1="210" y1="82" x2="224" y2="98" className="stroke-foreground" strokeWidth="1.8" />
      <circle cx="210" cy="102" r="2.5" className="fill-foreground" />
      <text x="232" y="96" fontSize="12" className="fill-muted">switch</text>
      <text x="232" y="110" fontSize="12" className="fill-muted">or relay</text>
      <line x1="210" y1="102" x2="210" y2="120" className="stroke-foreground" strokeWidth="1.6" />
      <path d="M210 120 q12 8 0 16 q12 8 0 16 q12 8 0 16" className="stroke-foreground" strokeWidth="1.8" fill="none" />
      <line x1="210" y1="168" x2="210" y2="190" className="stroke-foreground" strokeWidth="1.6" />
      <text x="140" y="150" fontSize="12" className="fill-foreground" textAnchor="middle">start</text>
      <text x="140" y="164" fontSize="12" className="fill-foreground" textAnchor="middle">winding</text>
    </svg>
  );
}

export default function HowToTestAStartCapacitorWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Start Capacitor With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-a-start-capacitor-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To test a start capacitor with a multimeter, cut the power, discharge the capacitor through a resistor,
          disconnect its wires, and measure across its two terminals in capacitance mode: a good start capacitor reads
          inside the microfarad range printed on its label, such as 130 to 156 µF, while a reading below the range, a
          short or no reading at all means it should be replaced. Start capacitors only work for a second or two each
          time a motor starts, so a failing one shows up as a motor that hums, struggles or trips its breaker instead of
          starting. This guide covers the capacitance test, the older ohms check for meters without a µF range, how a
          bleeder resistor changes the readings, and how start and run capacitors differ.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 multimeter with capacitance range for start capacitor testing",
        caption: (
          <>
            You need a meter with a capacitance range that reaches several hundred µF. For HVAC and fan run
            capacitors, see{" "}
            <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
              how to test a fan motor capacitor
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "start-vs-run", label: "Start vs. run capacitors" },
        { id: "signs", label: "Signs of a bad start capacitor" },
        { id: "power-off", label: "1. Power off and discharge" },
        { id: "inspect", label: "2. Inspect and read the label" },
        { id: "capacitance", label: "3. Measure capacitance" },
        { id: "judge", label: "4. Judge the reading" },
        { id: "ohms", label: "5. No µF range? The ohms check" },
        { id: "bleeder", label: "Bleeder resistors and odd readings" },
        { id: "running", label: "Run capacitors: the in-circuit method" },
        { id: "compressor", label: "Air compressors, pumps and hard-start kits" },
        { id: "meters", label: "Meters for capacitor testing" },
      ]}
      faq={[
        {
          q: "What is the difference between a start and a run capacitor?",
          a: "A start capacitor gives a motor a large boost of starting torque and is only in the circuit for a second or two, switched out by a centrifugal switch or relay once the motor reaches speed. It has a high value, often 80 to 400 µF, in a black plastic case. A run capacitor stays connected the whole time the motor runs, has a much smaller value, typically 2 to 80 µF, and usually sits in a metal can.",
        },
        {
          q: "Can I replace a start capacitor with a run capacitor?",
          a: "No. A run capacitor's value is far too small to provide starting torque, so the motor would still fail to start. The reverse is also unsafe: a start capacitor is built for brief, intermittent duty and will overheat and fail if it is left connected continuously. Replace like with like, matching the µF range and a voltage rating equal to or higher than the original.",
        },
        {
          q: "What are the signs of a bad start capacitor?",
          a: "The motor hums but won't turn, starts only if you spin it by hand, starts slowly, or trips its breaker or overload during start-up. Physically, look for a bulged or cracked case, a blown vent on top, or leaking material. A capacitor can fail without visible damage, so measure it, and also check the starting switch or relay, which fails just as often.",
        },
        {
          q: "What happens if I use the wrong size capacitor?",
          a: "Too little capacitance gives weak starting torque, so the motor struggles or stalls under load. Too much raises the start winding current, heating the winding and the capacitor and potentially damaging both. Some manufacturers allow a small range, but the safe choice is the value on the original capacitor or in the motor or equipment documentation, at the same or a higher voltage rating.",
        },
        {
          q: "Why does my start capacitor read OL in capacitance mode?",
          a: "Either the capacitor is open internally, or its value is above your meter's capacitance range. Many basic meters top out at 100 µF or a few hundred µF, below some start capacitors' values. Check the maximum capacitance in your meter's manual. If the value is within range and it still reads OL after discharge with the wires removed, the capacitor has failed open.",
        },
        {
          q: "How long does a start capacitor last?",
          a: "It depends on how often and how long it is energized. A start capacitor that is switched out promptly can last many years, but one held in circuit too long by a sticking centrifugal switch or a failed relay overheats quickly. If a new start capacitor fails soon after replacement, test the switch or relay before fitting another one.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-test-a-capacitor-with-a-multimeter",
          title: "How to Test a Capacitor With a Multimeter",
          desc: "General capacitance testing, tolerance, ESR and why readings sometimes look wrong.",
        },
        {
          href: "/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter",
          title: "How to Test a Fan Motor Capacitor",
          desc: "Run capacitors, dual HERM/FAN/C cans and ceiling fan capacitors.",
        },
      ]}
    >
      <Callout title="Stored charge and mains voltage">
        Start capacitors are wired into 120 V or 240 V motor circuits and can hold a charge after the power is off,
        especially if the bleeder resistor has failed. Switch off the breaker or unplug the equipment, confirm the
        motor circuit is dead with your meter, then discharge the capacitor through a resistor on insulated leads.
        Never short the terminals with a screwdriver. For central air conditioners and heat pumps, the disconnect and
        compressor wiring are a job for an HVAC technician if you aren&apos;t trained.
      </Callout>

      <section>
        <h2 id="start-vs-run" className="text-xl font-semibold mb-3">Start capacitors vs. run capacitors</h2>
        <p className="text-muted leading-7 mb-4">
          Single-phase induction motors need help to start turning, because a single AC supply produces a field that
          pulses rather than rotates. A capacitor in series with a second, &quot;start&quot; winding shifts that
          winding&apos;s current in time, creating a rotating field and strong starting torque. In a capacitor-start
          motor, a centrifugal switch inside the motor, or an external potential or current relay, disconnects the
          start capacitor as soon as the motor reaches roughly three quarters of its running speed. That is why start
          capacitors can be so large: they only work for a moment.
        </p>
        <Figure
          caption={
            <>
              A capacitor-start motor. The start capacitor and switch are in series with the start winding; when the
              switch opens at speed, the motor carries on with the run winding alone.
            </>
          }
        >
          <StartCircuitDiagram />
        </Figure>
        <DataTable
          head={["Feature", "Start capacitor", "Run capacitor"]}
          rows={[
            ["Time in circuit", "A second or two at each start", "The whole time the motor runs"],
            ["Typical value", "About 80 to 400 µF, marked as a range", "About 2 to 80 µF, single value ± tolerance"],
            ["Typical tolerance", "Range such as 130–156 µF (about −0% / +20%)", "±5% or ±6% is common"],
            ["Case", "Usually black plastic, round", "Usually metal (aluminum or steel), round or oval"],
            ["Construction", "Electrolytic, intermittent duty", "Metallized film, continuous duty"],
            ["Common uses", "Air compressors, well pumps, some AC compressors via hard-start kits", "AC condensers, fans, blowers, pumps"],
          ]}
        />
      </section>

      <section>
        <h2 id="signs" className="text-xl font-semibold mb-3">Signs of a bad start capacitor</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Motor hums, won't turn", "Open or weak start capacitor", "Capacitance below range or OL", "Replace capacitor"],
            ["Starts if spun by hand", "Start circuit not working", "Test capacitor, then switch or relay", "Replace the failed part"],
            ["Breaker trips on start", "Shorted capacitor or seized motor", "Capacitance reads 0 or short; check shaft turns", "Replace capacitor or motor"],
            ["Capacitor bulged or vented", "Overheated, often from a stuck switch", "Visual, then test the switch", "Replace capacitor and switch"],
            ["New capacitor fails quickly", "Start switch or relay not opening", "Check switch opens at speed", "Replace switch or relay"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="power-off">Power off and discharge</StepHeading>
        <p className="text-muted leading-7">
          Unplug the equipment or switch off its breaker and disconnect. Set the meter to AC volts and confirm there is
          no voltage at the motor terminals, then switch to DC volts and measure across the capacitor terminals. If
          there is any voltage, discharge it with a resistor of around 10 to 20 kΩ rated a few watts, held across the
          terminals on insulated clip leads for several seconds, and measure again until it reads near zero.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="inspect">Inspect and read the label</StepHeading>
        <p className="text-muted leading-7">
          Photograph the wiring before you remove anything, then pull the spade connectors off the terminals. Look for
          a swollen top, cracks, a ruptured vent or oily residue; any of those means replace it without further
          testing. Read the label: start capacitors list a capacitance range in µF or MFD (the same unit) and a voltage
          rating such as 125, 165, 250 or 330 VAC. Note whether a small resistor is soldered across the terminals,
          because that bleeder affects the ohms check in step 5.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="capacitance">Measure capacitance</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Set the meter to capacitance (marked with the capacitor symbol or F) and touch one probe to each terminal.
          Polarity doesn&apos;t matter for AC start capacitors. Large values take several seconds to settle while the
          meter charges and times the capacitor, so wait for the reading to stop changing. Confirm your meter&apos;s
          maximum range covers the label value first; check its manual.
        </p>
        <Figure caption={<>Illustrative reading for a capacitor marked 130–156 µF: inside the range, so it passes.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="142.6" unit="µF" mode="capacitance" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="judge">Judge the reading against the range</StepHeading>
        <p className="text-muted leading-7 mb-4">
          A reading inside the marked range passes. A reading below the bottom of the range means the capacitor has
          lost capacitance and should be replaced; motors often start poorly before it is completely dead. A reading
          near zero, or the meter showing a short, means it has failed shorted. OL with the value inside your
          meter&apos;s range means it is open. The table shows common start capacitor ranges and the pass window.
        </p>
        <DataTable
          head={["Marked range", "Midpoint", "Replace if below"]}
          rows={[
            ["88–108 µF", "98 µF", "88 µF"],
            ["130–156 µF", "143 µF", "130 µF"],
            ["161–193 µF", "177 µF", "161 µF"],
            ["189–227 µF", "208 µF", "189 µF"],
            ["270–324 µF", "297 µF", "270 µF"],
          ]}
          mono={[1, 2]}
        />
      </section>

      <section>
        <StepHeading n={5} id="ohms">No capacitance range? The ohms check</StepHeading>
        <p className="text-muted leading-7">
          With a discharged capacitor and its wires removed, set the meter to a high resistance range and touch the
          probes to the terminals. The meter&apos;s small test current charges the capacitor, so the reading starts low
          and climbs steadily toward OL; reverse the probes after discharging again and it should repeat. A reading
          stuck near 0 Ω means it is shorted; an instant OL with no climb suggests it is open. This only shows that the
          capacitor charges, not its value, so a weak capacitor can pass. Use it as a rough screen and confirm with a
          capacitance meter before condemning an expensive motor.
        </p>
      </section>

      <section id="bleeder">
        <KeyIdea title="Bleeder resistors change what you see">
          Many start capacitors have a resistor, often around 15 kΩ, soldered across their terminals to drain the charge
          after each start. On the ohms check, the reading climbs and then levels off at the resistor&apos;s value
          instead of reaching OL; that is normal. If you see that plateau and want to check the capacitor alone, the
          capacitance mode is unaffected by the bleeder in most cases. A burned or broken bleeder means the capacitor
          can stay charged, so treat it as live until you&apos;ve measured it.
        </KeyIdea>
      </section>

      <section>
        <h2 id="running" className="text-xl font-semibold mb-3">Run capacitors: the in-circuit method</h2>
        <p className="text-muted leading-7 mb-4">
          HVAC technicians often test run capacitors while the equipment runs, because that loads the capacitor at its
          real voltage. Measure the voltage across the capacitor with the meter and the current in one capacitor lead
          with a clamp meter, then calculate: at 60 Hz, µF = (2,652 × amps) ÷ volts. For example, 1.8 A and 370 V gives
          2,652 × 1.8 ÷ 370 ≈ 12.9 µF, which passes for a 12.5 µF ±6% capacitor (11.75 to 13.25 µF). The 2,652 constant
          comes from 1,000,000 ÷ (2π × 60). This method works only on run capacitors and only for people qualified to
          work on live equipment; a start capacitor isn&apos;t energized long enough to measure this way.
        </p>
        <p className="text-muted leading-7">
          For bench tests of run capacitors, including dual capacitors with HERM, FAN and C terminals, see{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            how to test a fan motor capacitor
          </Link>
          , and for general capacitor behavior and ESR, our{" "}
          <Link href="/multimeters/how-to-test-a-capacitor-with-a-multimeter" className={link}>
            capacitor testing guide
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="compressor" className="text-xl font-semibold mb-3">Air compressors, well pumps and hard-start kits</h2>
        <p className="text-muted leading-7 mb-4">
          On a 120 V portable air compressor, the start capacitor is usually mounted on the motor in a small cover, with
          a centrifugal switch inside the motor end bell. If the compressor hums and trips its breaker when starting
          against tank pressure, test the start capacitor first, then check that the unloader valve is releasing
          pressure from the head, since starting against pressure mimics a bad capacitor. On submersible well pumps, the
          start capacitor and relay live in the control box above ground.
        </p>
        <p className="text-muted leading-7">
          Air conditioner compressors normally use only a run capacitor, but a hard-start kit adds a start capacitor and
          a relay to help a compressor that struggles to start. Test the kit&apos;s capacitor the same way, and if the
          compressor still won&apos;t start with a good capacitor, call an HVAC technician. A compressor that trips
          the breaker immediately may have an internal fault, and some related checks are in{" "}
          <Link href="/multimeters/how-to-test-a-heat-pump-contactor-with-a-multimeter" className={link}>
            how to test a heat pump contactor
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for capacitor testing</h2>
        <p className="text-muted leading-7 mb-4">
          Choose a meter whose capacitance range covers several hundred microfarads, and add a clamp meter if you plan
          to use the in-circuit method on run capacitors. Check the maximum µF figure in the meter&apos;s specifications
          rather than assuming.
        </p>
        <ProductStrip
          title="Meters for start and run capacitors"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS multimeter with capacitance range",
              href: "/multimeters/fluke-115-review",
              note: "Capacitance from 1 nF to 9,999 µF covers the largest start capacitors, with CAT III 600V for motor circuits.",
            },
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS electrician's multimeter",
              href: "/multimeters/fluke-117-review",
              note: "Same 9,999 µF capacitance range as the 115, plus LoZ and VoltAlert for confirming the circuit is dead first.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "True RMS clamp meter for the current reading in the in-circuit run capacitor calculation.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
