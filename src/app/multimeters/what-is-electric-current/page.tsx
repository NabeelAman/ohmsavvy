import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  CircuitDiagram,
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
import { picks } from "../best-multimeters/page";

const description =
  "What is electric current? Amps explained: charge flow, conventional vs. electron flow, Ohm's law, 120 V vs. 240 V circuits and how to measure current safely.";

export const metadata = buildMetadata({
  title: "What Is Electric Current? Amps Explained",
  description,
  path: "/multimeters/what-is-electric-current",
});

const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const fluke323 = picks.find((p) => p.name === "Fluke 323")!;
const ht208d = getAllPicks("multimeters").find((p) => p.name === "KAIWEETS HT208D")!;

const link = "text-accent hover:underline";

/** US split-phase service: the same 1,500 W draws 12.5 A from one leg at 120 V or 6.25 A across both legs at 240 V. */
function SplitPhaseDiagram() {
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of a US split-phase service. A center-tapped transformer secondary provides two hot legs, L1 and L2, with the neutral at the center tap. A 1,500 watt load connected from L1 to neutral sees 120 volts and draws 12.5 amps, which returns on the neutral. A 1,500 watt load connected between L1 and L2 sees 240 volts and draws 6.25 amps, flowing out on one leg and back on the other, with no current on the neutral."
    >
      {/* transformer secondary */}
      <g className="stroke-foreground" strokeWidth="2" fill="none">
        <path d="M40 30 c14 0 14 16 0 16 c14 0 14 16 0 16 c14 0 14 16 0 16 c14 0 14 16 0 16" />
        <path d="M40 110 c14 0 14 16 0 16 c14 0 14 16 0 16 c14 0 14 16 0 16 c14 0 14 16 0 16" />
      </g>
      <text x="14" y="112" fontSize="9" className="fill-muted">xfmr</text>
      {/* conductors */}
      <path d="M40 30 H320" className="stroke-accent" strokeWidth="2.5" fill="none" />
      <path d="M40 110 H200" className="stroke-foreground" strokeWidth="2" strokeDasharray="5 3" fill="none" />
      <path d="M40 190 H320" className="stroke-accent" strokeWidth="2.5" fill="none" />
      <text x="60" y="24" fontSize="10" fontWeight="700" className="fill-accent">L1 (hot)</text>
      <text x="60" y="104" fontSize="10" fontWeight="700" className="fill-foreground">N (neutral)</text>
      <text x="60" y="208" fontSize="10" fontWeight="700" className="fill-accent">L2 (hot)</text>
      {/* 120 V load */}
      <path d="M170 30 V55 M170 85 V110" className="stroke-foreground" strokeWidth="1.8" fill="none" />
      <rect x="150" y="55" width="40" height="30" rx="4" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <text x="170" y="74" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">1.5 kW</text>
      <text x="110" y="66" fontSize="9" textAnchor="middle" className="fill-muted">120 V</text>
      <text x="110" y="80" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-accent">12.5 A</text>
      {/* 240 V load */}
      <path d="M280 30 V95 M280 125 V190" className="stroke-foreground" strokeWidth="1.8" fill="none" />
      <rect x="260" y="95" width="40" height="30" rx="4" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <text x="280" y="114" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">1.5 kW</text>
      <text x="240" y="146" fontSize="9" textAnchor="middle" className="fill-muted">240 V</text>
      <text x="240" y="160" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-accent">6.25 A</text>
      <text x="236" y="176" fontSize="9" textAnchor="middle" className="fill-muted">no neutral current</text>
    </svg>
  );
}

export default function WhatIsElectricCurrentPage() {
  return (
    <HowToShell
      title="What Is Electric Current? Amps, Ohm's Law and 120 V vs. 240 V Circuits"
      description={description}
      published="2026-11-28"
      path="/multimeters/what-is-electric-current"
      category="multimeters"
      intro={
        <>
          Electric current is the rate at which electric charge flows past a point in a circuit, and it is measured
          in amperes (amps, A). One amp is one coulomb of charge per second, which works out to about 6.24 × 10¹⁸
          electrons passing every second. This guide explains what is actually moving, why the arrows on circuit
          diagrams point the &quot;wrong&quot; way, how current behaves in series and parallel circuits, how
          Ohm&apos;s law and the power formula tie amps to volts and watts, why the same appliance draws half the
          current on a 240 V circuit, how much current is dangerous to a person and how to measure it with a
          multimeter or a clamp meter.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 multimeter with 6 A and 10 A current ranges",
        caption: (
          <>
            A general-purpose meter like the Fluke 115 measures current in series on its 6 A and 10 A ranges. See
            our{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "charge-flow", label: "Current is charge flow" },
        { id: "ampere", label: "What is an ampere?" },
        { id: "direction", label: "Conventional vs. electron flow" },
        { id: "ac-dc", label: "AC and DC current" },
        { id: "series-parallel", label: "Current in series and parallel" },
        { id: "ohms-law", label: "Ohm's law and power" },
        { id: "split-phase", label: "120 V vs. 240 V circuits" },
        { id: "danger", label: "How much current is dangerous" },
        { id: "problems", label: "Common current problems" },
        { id: "estimate", label: "1. Estimate the current" },
        { id: "setup", label: "2. Set up the meter" },
        { id: "series", label: "3. Break in and read" },
        { id: "restore", label: "4. Restore the meter" },
        { id: "clamp", label: "Measuring with a clamp" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "What is an electric current in simple terms?",
          a: "It is the flow of electric charge through a conductor, usually electrons moving through metal wire. A voltage pushes the charge, the resistance of the circuit limits it, and the amount flowing each second is the current, measured in amps. Without a complete loop from the source, through the load and back, no current flows, however high the voltage.",
        },
        {
          q: "How does a 240-volt circuit work?",
          a: "A US home gets two hot legs from a center-tapped transformer, each 120 V from neutral but opposite in phase, so the voltage between them is 240 V. A 240 V appliance connects across both legs: current flows out on one and back on the other, and a pure 240 V load needs no neutral. Twice the voltage means half the current for the same power.",
        },
        {
          q: "How many amps would you need for a 240-volt circuit?",
          a: "Divide the appliance's watts by 240. A 5,600 W dryer draws about 23 A and usually gets a 30 A circuit; a 4,500 W water heater draws 18.75 A, and as a continuous load that is multiplied by 1.25 to about 23.4 A, so it commonly gets 30 A too. A 7.2 kW EV charger draws 30 A and needs a 40 A circuit. Follow the nameplate and local code.",
        },
        {
          q: "Is it the volts or the amps that kill you?",
          a: "Current through the body does the harm, but voltage is what drives current through your skin's resistance, so the two can't be separated. Roughly 10 mA at 60 Hz can stop you letting go, and about 50 to 100 mA for a second can disrupt heart rhythm. Household 120 V can push that much through wet skin, which is why GFCIs trip at about 5 mA.",
        },
        {
          q: "How fast does electric current travel?",
          a: "The signal, meaning the electric field that pushes charge, moves along a wire at a large fraction of the speed of light, so a lamp lights the instant you flip the switch. The electrons themselves drift slowly: in 12 AWG copper carrying 20 A they average under half a millimeter per second, and in AC they mostly shuffle back and forth 60 times a second.",
        },
        {
          q: "Why does my multimeter blow its fuse when measuring current?",
          a: "In current mode the meter is nearly a short circuit, often a fraction of an ohm, so it must be wired in series with a load. Touching the probes across a battery or an outlet in that mode lets the source drive a huge current through the meter, and the fuse blows to protect it and you. Always move the red lead back to the V jack afterward.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter",
          title: "Measure AC Current With a Clamp",
          desc: "The single-conductor rule and reading amps without breaking in.",
        },
        {
          href: "/multimeters/ac-vs-dc-voltage",
          title: "AC vs. DC Voltage",
          desc: "RMS, peak and why mains is AC but electronics run on DC.",
        },
      ]}
    >
      <Callout title="Measuring current puts the meter inside the circuit">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Never measure mains current by breaking into a live 120 V or 240 V circuit with test leads. Use a clamp
            meter on a single conductor, or leave it to an electrician.
          </li>
          <li>
            Check the meter&apos;s current-jack rating and fuse before you start. A 10 A jack on a load above 10 A,
            or a cheap meter without a properly rated fuse, can fail violently.
          </li>
          <li>Car batteries and lithium packs can deliver hundreds of amps into a short. Remove rings and watches.</li>
        </ul>
      </Callout>

      <section>
        <h2 id="charge-flow" className="text-xl font-semibold mb-3">Current is charge flow</h2>
        <p className="text-muted leading-7 mb-4">
          In a metal wire, each atom contributes roughly one loosely held outer electron to a shared &quot;sea&quot;
          of free electrons. With no voltage applied, they move randomly in all directions and the net flow is
          zero. Apply a voltage across the wire and an electric field sets up along it, nudging the whole sea in one
          direction. That net drift is the current. In batteries and electrolytes the moving charges are ions; in a
          semiconductor they are electrons and &quot;holes.&quot; The definition is the same in each case: charge
          per second.
        </p>
        <p className="text-muted leading-7">
          A useful mental model is water in a closed loop of pipe. Voltage is the pressure difference a pump
          creates, current is the flow rate, and resistance is a narrow section of pipe. The model breaks down in
          places, but it gets one thing right that people often miss: current needs a complete loop, and the same
          amount that leaves the source must come back to it.
        </p>
      </section>

      <section>
        <h2 id="ampere" className="text-xl font-semibold mb-3">What is an ampere?</h2>
        <p className="text-muted leading-7 mb-4">
          Since the 2019 redefinition of SI units, the ampere is fixed through the elementary charge, e = 1.602 ×
          10⁻¹⁹ coulomb. One amp is one coulomb per second, so the number of electrons passing per second at 1 A is
          1 ÷ (1.602 × 10⁻¹⁹) ≈ 6.24 × 10¹⁸. Smaller currents use milliamps (1 mA = 0.001 A) and microamps
          (1 µA = 0.000001 A).
        </p>
        <p className="text-muted leading-7">
          Despite those huge numbers, the electrons move slowly. Drift speed is v = I ÷ (n × e × A), where n is
          about 8.5 × 10²⁸ free electrons per cubic meter in copper. For 20 A in 12 AWG wire (3.31 mm², or
          3.31 × 10⁻⁶ m²): v = 20 ÷ (8.5 × 10²⁸ × 1.602 × 10⁻¹⁹ × 3.31 × 10⁻⁶) ≈ 0.00044 m/s, under half a
          millimeter per second. The lamp still lights instantly because the field travels down the wire at close
          to the speed of light, moving every electron in the loop at once.
        </p>
      </section>

      <section>
        <h2 id="direction" className="text-xl font-semibold mb-3">Conventional current vs. electron flow</h2>
        <p className="text-muted leading-7">
          The convention was settled before anyone knew what was moving. Benjamin Franklin labeled one kind of charge
          positive, and current was drawn flowing from positive to negative. Electrons carry negative charge, so in
          a wire they actually drift from the negative terminal to the positive one. Both descriptions give the same
          answers in every calculation, as long as you stick to one. Circuit diagrams, diode arrows, transistor
          symbols and multimeter polarity all use conventional current, which is why a meter shows a negative
          current if you reverse its leads in a DC circuit.
        </p>
      </section>

      <section>
        <h2 id="ac-dc" className="text-xl font-semibold mb-3">AC and DC current</h2>
        <p className="text-muted leading-7">
          Direct current flows one way, as from a battery or a phone charger&apos;s output. Alternating current
          reverses direction 60 times a second in North America and 50 in most other countries, so in a house wire
          the electrons mostly rock back and forth in place while energy still flows to the load. AC current is
          normally quoted as an RMS value, the DC current that would heat a resistor equally. The same RMS idea and
          the reasons mains is AC are covered in our guide to{" "}
          <Link href="/multimeters/ac-vs-dc-voltage" className={link}>
            AC vs. DC voltage
          </Link>
          , so we won&apos;t repeat them here.
        </p>
      </section>

      <section>
        <h2 id="series-parallel" className="text-xl font-semibold mb-3">Current in series and parallel circuits</h2>
        <p className="text-muted leading-7 mb-4">
          In a series circuit there is only one path, so the current is identical at every point; that is why a
          multimeter measuring current is inserted in series. Take a 12 V source with a 4 Ω and a 2 Ω resistor in
          series: total resistance is 6 Ω and the current is 12 ÷ 6 = 2 A through both. In a parallel circuit each
          branch gets the full voltage and draws its own current, and the currents add. Put the same two resistors in
          parallel across 12 V: the 4 Ω branch draws 3 A, the 2 Ω branch draws 6 A, and the source supplies 9 A.
        </p>
        <p className="text-muted leading-7">
          Household outlets are wired in parallel, which is why every appliance gets 120 V, and also why plugging in
          more of them raises the circuit&apos;s total current until the breaker trips. Our guide to a{" "}
          <Link href="/multimeters/circuit-drawing-too-much-current" className={link}>
            circuit drawing too much current
          </Link>{" "}
          traces that kind of problem.
        </p>
      </section>

      <section>
        <h2 id="ohms-law" className="text-xl font-semibold mb-3">Ohm&apos;s law and the power formula</h2>
        <p className="text-muted leading-7 mb-4">
          Ohm&apos;s law ties the three quantities together: V = I × R, so I = V ÷ R. The power formula adds watts:
          P = V × I. Together they let you predict the current for almost any load. A 60 Ω heater element on 120 V
          draws 120 ÷ 60 = 2 A and uses 120 × 2 = 240 W. A 1,500 W space heater on 120 V draws 1,500 ÷ 120 = 12.5 A.
          A 12 V car headlamp rated 55 W draws 55 ÷ 12 ≈ 4.6 A. Lower voltage needs more current for the same power,
          which is why a 12 V system uses thick cables and why the chart below looks the way it does.
        </p>
        <Figure caption={<>Current needed for the same 1,500 W load at three supply voltages (I = P ÷ V).</>}>
          <BarChart
            items={[
              { label: "12 V DC", value: 125, display: "125 A" },
              { label: "120 V AC", value: 12.5, display: "12.5 A", highlight: true },
              { label: "240 V AC", value: 6.25, display: "6.25 A" },
            ]}
          />
        </Figure>
        <KeyIdea title="Current is what heats wire">
          Heat in a conductor is I² × R. Halve the current and the heating falls to a quarter, which is why
          high-power appliances run on 240 V.
        </KeyIdea>
      </section>

      <section>
        <h2 id="split-phase" className="text-xl font-semibold mb-3">How current flows in 120 V and 240 V home circuits</h2>
        <p className="text-muted leading-7 mb-4">
          A US home is fed split-phase. The utility transformer&apos;s secondary winding has a center tap that
          becomes the neutral, and its two ends become the hot legs, L1 and L2. Each leg is 120 V from neutral, and
          because the legs are opposite in phase, the voltage between them is 240 V. A 120 V circuit uses one leg and
          the neutral: current flows out on the hot and back on the neutral. A 240 V circuit uses both legs: current
          flows out on one and back on the other, and a pure 240 V load such as a water heater needs no neutral at
          all. Appliances like dryers and ranges use a neutral as well because their controls, timers and lights run
          on 120 V.
        </p>
        <Figure caption={<>The same 1,500 W load on a 120 V circuit and on a 240 V circuit in a US split-phase panel.</>}>
          <SplitPhaseDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          Here is how many amps common 240 V loads need, with the 125% factor applied for loads that run three hours
          or more (figures are typical; the appliance nameplate and local code decide the actual circuit):
        </p>
        <DataTable
          head={["240 V load", "Power", "Current (P ÷ 240)", "Typical circuit"]}
          rows={[
            ["Electric water heater (continuous)", "4,500 W", "18.75 A × 1.25 = 23.4 A", "30 A, 10 AWG"],
            ["Electric clothes dryer", "5,600 W", "≈23.3 A", "30 A, 10 AWG"],
            ["Level 2 EV charger (continuous)", "7,200 W", "30 A × 1.25 = 37.5 A", "40 A"],
            ["Electric range", "12,000 W (nameplate)", "50 A", "40–50 A per nameplate and code"],
          ]}
          mono={[1, 2]}
        />
        <p className="text-muted leading-7 mt-4">
          On a split-phase panel the neutral carries only the difference between the two legs&apos; 120 V loads. If
          L1 supplies 15 A of 120 V load and L2 supplies 10 A, the shared neutral carries 5 A. Lose that neutral and
          the two sides end up in series across 240 V, which is why an open neutral can make lights on one side
          glow brightly and others dim. A whole leg going missing produces a different pattern, explained in{" "}
          <Link href="/multimeters/why-does-half-my-house-have-no-power-but-the-breakers-look-fine" className={link}>
            why half a house loses power while the breakers look fine
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="danger" className="text-xl font-semibold mb-3">How much current is dangerous</h2>
        <p className="text-muted leading-7 mb-4">
          The body&apos;s reaction depends on current, path, duration and frequency, and published thresholds vary
          between studies and people. The figures below are commonly cited approximate values for 60 Hz AC flowing
          hand to foot for about one second; treat them as orders of magnitude, not safe limits.
        </p>
        <DataTable
          head={["Current (60 Hz)", "Typical effect"]}
          rows={[
            ["≈1 mA", "Threshold of feeling, a faint tingle"],
            ["≈4–6 mA", "Range at which a US Class A GFCI must trip"],
            ["≈10–20 mA", "Muscles clamp; many people can't let go"],
            ["≈50–100 mA", "Ventricular fibrillation becomes possible"],
            ["Over 1 A", "Severe burns, cardiac arrest"],
          ]}
          mono={[0]}
        />
        <p className="text-muted leading-7 mt-4">
          Notice how small those numbers are compared with a 15 A breaker. A breaker protects wiring, not people; it
          won&apos;t trip at 100 mA through a person. That is the job of a GFCI, which compares the current going out
          on the hot with the current coming back on the neutral and trips if about 5 mA is missing.
        </p>
      </section>

      <section>
        <h2 id="problems" className="text-xl font-semibold mb-3">Common current problems</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Meter reads 0 A in series", "Blown current fuse or lead in the wrong jack", "Ohms check across the fuse; check jacks", "Replace with the exact fuse rating"],
            ["Fuse blew the moment probes touched", "Meter in amps mode placed across a voltage source", "Review the hookup: was it in series?", "New fuse; measure in series only"],
            ["Clamp reads near 0 on an appliance cord", "Both conductors inside the jaw cancel", "Clamp one wire or use a line splitter", "Re-clamp a single conductor"],
            ["Breaker trips under normal use", "Circuit current above its rating", "Clamp the hot conductor during use", "Spread loads; electrician if wiring fault"],
            ["Plug or cord warm", "Current near the cord's limit or a loose contact", "Clamp the current; feel for a hot spot", "Heavier cord or replace the plug/outlet"],
            ["Battery flat after sitting", "Parasitic current while off", "Measure in series on the mA range", "Find and isolate the draining circuit"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="estimate">Estimate the current before you measure</StepHeading>
        <p className="text-muted leading-7">
          Use I = P ÷ V from the device&apos;s label to predict roughly what you will see. A 24 W LED strip on 12 V
          should draw about 2 A; a 5 V microcontroller board might draw 50 mA. The estimate tells you which jack to
          use and whether a multimeter is even the right tool. Anything above the meter&apos;s current-jack rating,
          and any mains circuit, calls for a clamp meter instead.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="setup">Set up the meter for current</StepHeading>
        <p className="text-muted leading-7">
          Turn off the circuit. Move the red lead from the V jack to the A jack (for currents up to the meter&apos;s
          high range, often 10 A) or the mA/µA jack for small currents; the black lead stays in COM. Select A, mA or
          µA, and AC or DC to match the circuit. Starting on the highest range protects the low-current fuse if your
          estimate was wrong.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="series">Break into the circuit and read in series</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Open the circuit at one point, for example by disconnecting one wire from the load, and connect the meter
          across the gap so that all the current passes through it. Power up and read. Inside the meter the current
          flows through a small shunt resistor, and the meter measures the voltage across it; that tiny drop, called
          burden voltage, slightly reduces the current in low-voltage circuits.
        </p>
        <Figure caption={<>The meter goes in series, in place of a piece of wire, so the current it measures is the current flowing through the load.</>}>
          <CircuitDiagram mode="series" meter="A" source="12 V" load="LED strip" note="Illustrative: 24 W ÷ 12 V ≈ 2 A expected" />
        </Figure>
        <div className="grid sm:grid-cols-2 gap-4 items-center mt-4">
          <MeterReadout value="1.97" unit="A" mode="DC A  in series (illustrative)" />
          <MeterReadout value="0.0" unit="A" mode="DC A  blown fuse (illustrative)" />
        </div>
        <p className="text-muted leading-7 mt-4">
          If the meter reads zero while the load clearly runs, the circuit isn&apos;t passing through the meter; if
          the load stops when the meter is connected, the current fuse is likely blown. Our guides on{" "}
          <Link href="/multimeters/why-does-a-multimeter-fuse-blow-when-measuring-current" className={link}>
            why a multimeter fuse blows when measuring current
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/why-is-my-multimeter-not-measuring-current" className={link}>
            a multimeter that isn&apos;t measuring current
          </Link>{" "}
          cover both cases.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="restore">Power down and restore the meter</StepHeading>
        <p className="text-muted leading-7">
          Switch off, remove the meter, reconnect the circuit and, most importantly, move the red lead back to the V
          jack. A meter left with its lead in the A jack becomes a short circuit the next time someone uses it to
          check an outlet, which is the single most common way people blow meter fuses or worse.
        </p>
      </section>

      <section>
        <h2 id="clamp" className="text-xl font-semibold mb-3">Measuring current with a clamp meter</h2>
        <p className="text-muted leading-7">
          A clamp meter senses the magnetic field around a conductor, so it reads current without breaking the
          circuit, which makes it the right tool for mains wiring and anything above about 10 A. Clamp it around one
          conductor only: around a two-wire cord, the outgoing and returning currents cancel and the meter shows
          close to nothing. Most clamps read AC only; reading DC current, as on solar or automotive wiring, needs a
          Hall-effect AC/DC clamp. Full technique, including jaw position and inrush, is in{" "}
          <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className={link}>
            how to measure AC current with a clamp meter
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which meter to use for measuring current</h2>
        <p className="text-muted leading-7 mb-6">
          For low-voltage DC circuits, a multimeter with a fused 10 A range does the job in series. For household
          circuits and high currents, a clamp meter is safer and faster, and if you work on DC systems, choose a
          clamp that reads DC amps.
        </p>
        <ProductStrip
          title="Meters for measuring current"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS field service multimeter",
              href: "/multimeters/fluke-115-review",
              note: "True RMS, CAT III 600V, with 6 A and 10 A AC/DC current ranges (20 A for up to 30 seconds per Fluke). No µA or mA ranges.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS AC clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "True RMS clamp to 400A AC for household circuits, rated CAT IV 300V / CAT III 600V. It doesn't measure DC current.",
            },
            {
              name: "KAIWEETS HT208D",
              image: ht208d.image,
              alt: "KAIWEETS HT208D AC/DC clamp meter",
              href: "/multimeters/best-multimeters-for-solar-panel-testing#kaiweets-ht208d",
              note: "Low-cost AC and DC clamp to 1000 A with LoZ, inrush and NCV, rated CAT IV 600V / CAT III 1000V, for solar and automotive DC current.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
