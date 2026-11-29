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
  "How to measure current in a parallel circuit: open one branch, put the meter in series with it, then check that the branch currents add up to the total.";

export const metadata = buildMetadata({
  title: "How to Measure Current in a Parallel Circuit",
  description,
  path: "/multimeters/how-to-measure-current-in-a-parallel-circuit-with-a-multimeter",
});

const fluke115 = pickByName("Fluke 115")!;
const fluke87v = pickByName("Fluke 87V")!;
const ut61e = pickByName("UNI-T UT61E+")!;

const link = "text-accent hover:underline";

/**
 * A 12 V source feeding three parallel branches (120, 240 and 60 ohms). The
 * ammeter sits in series inside branch 2 only; the total-current meter point
 * is marked on the main line before the junction.
 */
function ParallelAmmeterDiagram() {
  return (
    <svg
      viewBox="0 0 320 230"
      className="w-full h-auto"
      role="img"
      aria-label="Circuit diagram of a 12 volt battery feeding three parallel branches. Branch 1 is a 120 ohm resistor carrying 100 milliamps, branch 2 is a 240 ohm resistor carrying 50 milliamps with an ammeter wired in series inside that branch, and branch 3 is a 60 ohm resistor carrying 200 milliamps. A marked point on the main wire before the branches split shows where to measure the total current of 350 milliamps."
    >
      <g className="stroke-foreground" strokeWidth="1.8" fill="none">
        {/* battery leads and main rails */}
        <path d="M40 40 V88 M40 132 V200" />
        <path d="M40 40 H290" />
        <path d="M40 200 H290" />
        {/* branch 1 */}
        <path d="M120 40 V82 M120 158 V200" />
        <rect x="110" y="82" width="20" height="76" />
        {/* branch 2 with ammeter */}
        <path d="M205 40 V60 M205 100 V120 M205 176 V200" />
        <rect x="195" y="120" width="20" height="56" />
        {/* branch 3 */}
        <path d="M290 40 V82 M290 158 V200" />
        <rect x="280" y="82" width="20" height="76" />
      </g>
      {/* battery plates */}
      <g className="stroke-foreground" strokeWidth="2.6">
        <line x1="24" y1="88" x2="56" y2="88" />
        <line x1="31" y1="100" x2="49" y2="100" />
        <line x1="24" y1="112" x2="56" y2="112" />
        <line x1="31" y1="124" x2="49" y2="124" />
      </g>
      {/* ammeter in branch 2 */}
      <circle cx="205" cy="80" r="20" className="fill-surface stroke-accent" strokeWidth="2.2" />
      <text x="205" y="86" fontSize="16" fontWeight="700" textAnchor="middle" className="fill-accent">A</text>
      {/* total-current point */}
      <circle cx="75" cy="40" r="6" className="fill-accent" />
      <g fontSize="11" className="fill-foreground">
        <text x="4" y="150">12 V</text>
        <text x="62" y="28">I total</text>
        <text x="140" y="124">120 Ω</text>
        <text x="225" y="152">240 Ω</text>
        <text x="274" y="112" textAnchor="end">60 Ω</text>
      </g>
      <g fontSize="11" fontWeight="700" className="fill-accent">
        <text x="62" y="62">350 mA</text>
        <text x="140" y="140">100 mA</text>
        <text x="225" y="168">50 mA</text>
        <text x="274" y="128" textAnchor="end">200 mA</text>
      </g>
      <text x="160" y="222" fontSize="10.5" textAnchor="middle" className="fill-muted">
        Meter goes inside one branch, in series
      </text>
    </svg>
  );
}

export default function HowToMeasureCurrentInAParallelCircuitPage() {
  return (
    <HowToShell
      title="How to Measure Current in a Parallel Circuit"
      description={description}
      path="/multimeters/how-to-measure-current-in-a-parallel-circuit-with-a-multimeter"
      category="multimeters"
      published="2026-11-29"
      intro={
        <>
          To measure current in a parallel circuit with a multimeter, switch the power off, open the one
          branch you care about and connect the meter in series inside that branch, with the red lead moved to
          the A or mA jack. To get the total current, open the main supply wire before the branches split
          instead. The branch readings should add up to the total (Kirchhoff&apos;s current law), and that sum is
          the best check that you measured correctly.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 True RMS digital multimeter",
        caption: (
          <>
            Any meter with a fused current range works. See our hands-on{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "why-series", label: "Why the meter must go in series with one branch" },
        { id: "worked-example", label: "Worked example: three branches on 12 V" },
        { id: "causes", label: "Problems and fixes" },
        { id: "step-predict", label: "1. Predict each branch current" },
        { id: "step-setup", label: "2. Set up the meter with the power off" },
        { id: "step-open", label: "3. Open the branch" },
        { id: "step-insert", label: "4. Close the gap with the meter" },
        { id: "step-read", label: "5. Power up and read" },
        { id: "step-sum", label: "6. Repeat and check the sum" },
        { id: "burden", label: "How the meter itself changes the reading" },
        { id: "no-break", label: "Measuring branch current without opening it" },
        { id: "meters", label: "Meters for branch-current work" },
      ]}
      faq={[
        {
          q: "Is current the same in every branch of a parallel circuit?",
          a: "No. Every branch gets the same voltage, but each branch draws current according to its own resistance, I = V / R. A 60 Ω branch on 12 V draws 200 mA while a 240 Ω branch on the same supply draws 50 mA. Only if the branches have identical resistance do they carry equal current.",
        },
        {
          q: "Can I measure parallel branch current by putting the probes across the component?",
          a: "Not on the current range. Across a component, the meter's near-zero-ohm current shunt becomes a short circuit in parallel with that part, so a large current flows through the meter and usually blows its fuse. Across a component you measure voltage, then divide by a known resistance to calculate the current.",
        },
        {
          q: "Why do my branch currents add up to slightly more than the total I measured?",
          a: "Small differences of a percent or two come from the meter's own burden voltage, its accuracy specification and supply sag. Each time you insert the meter you add a little resistance to the path being measured, so each reading is slightly low, and they are not all low by the same fraction. A large mismatch points to a missed branch or a range change.",
        },
        {
          q: "Does adding more branches in parallel increase the total current?",
          a: "Yes. Each new branch is another path across the same voltage, so it adds its own current to the total while leaving the other branches unchanged, as long as the supply holds its voltage. That is why a household circuit's current rises with every appliance switched on, and why breakers trip when too many loads share one circuit.",
        },
        {
          q: "Should I use the 10 A jack or the mA jack for a parallel branch?",
          a: "Start on the 10 A (or highest) jack unless you have calculated that the branch draws well under the mA input's limit, often 400 mA on handheld meters. Once you see the reading, move down to the mA jack for better resolution, with the power off while you swap leads. Guessing low is the usual way meter fuses get blown.",
        },
        {
          q: "How do I measure the total current of a parallel circuit?",
          a: "Open the circuit on the supply side, before the first junction where the wires split to the branches, and insert the meter there in series. Every branch's current passes through that single wire, so the meter reads the sum. On a battery-powered project that is usually the positive lead between the battery and the board.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-measure-resistance-in-a-parallel-circuit",
          title: "How to Measure Resistance in a Parallel Circuit",
          desc: "Why one resistor's own value is hidden by its neighbors.",
        },
        {
          href: "/multimeters/how-to-measure-milliamps-with-a-multimeter",
          title: "How to Measure Milliamps With a Multimeter",
          desc: "Jacks, ranges and fuse limits for small currents.",
        },
        {
          href: "/multimeters/why-does-a-multimeter-fuse-blow-when-measuring-current",
          title: "Why Does a Multimeter Fuse Blow When Measuring Current?",
          desc: "The parallel-connection mistake, explained in detail.",
        },
      ]}
    >
      <section>
        <h2 id="why-series" className="text-xl font-semibold mb-3">Why the meter must go in series with one branch</h2>
        <p className="text-muted leading-7 mb-4">
          A parallel circuit gives current more than one road from the supply&apos;s positive side back to its
          negative side. All branches share the same two junctions, so they all see the same voltage, but each
          one draws its own current. An ammeter can only count the current that physically flows through it,
          which means it has to become part of the road you want to measure: you cut that road open and let the
          meter bridge the gap. That is what &quot;in series&quot; means.
        </p>
        <p className="text-muted leading-7 mb-4">
          Where you cut decides what you measure. Cut inside branch 2 and the meter reads only branch 2. Cut the
          main wire between the supply and the first junction and the meter reads all branches together. Put the
          meter anywhere else, such as across a resistor, and it reads nothing useful, because on the current
          range the meter is a near-short that steals the current instead of counting it.
        </p>
        <Figure caption="Illustrative 12 V circuit with three parallel branches. The meter (A) sits inside branch 2 and reads 50 mA. Moving it to the marked point on the main wire would read the 350 mA total.">
          <ParallelAmmeterDiagram />
        </Figure>
      </section>

      <Callout title="Safety: mains circuits and big batteries">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Don&apos;t open household 120 V or 240 V wiring to insert a meter. Measure appliance and circuit
            current with a clamp meter around a single conductor instead, and leave panel work to a licensed
            electrician.
          </li>
          <li>
            Car batteries, battery banks and lithium packs can deliver hundreds of amps into a mistake. Wire the
            meter with the source disconnected, keep the current inside the jack&apos;s rating (usually 10 A) and
            never move a lead while current is flowing.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="worked-example" className="text-xl font-semibold mb-3">Worked example: three branches on 12 V</h2>
        <p className="text-muted leading-7 mb-4">
          Take the circuit in the diagram: a 12 V supply feeding a 120 Ω, a 240 Ω and a 60 Ω branch. Each branch
          has the full 12 V across it, so Ohm&apos;s law gives each current directly. Branch 1: 12 ÷ 120 = 0.100 A
          (100 mA). Branch 2: 12 ÷ 240 = 0.050 A (50 mA). Branch 3: 12 ÷ 60 = 0.200 A (200 mA). The total is
          100 + 50 + 200 = 350 mA, and the combined resistance the supply sees is 12 ÷ 0.350 = 34.3 Ω, lower than
          the smallest branch, as it always is in parallel.
        </p>
        <Figure caption="Calculated branch and total currents for the illustrative 12 V circuit. The lowest-resistance branch carries the most current.">
          <BarChart
            items={[
              { label: "Branch 1 (120 Ω)", value: 100, display: "100 mA" },
              { label: "Branch 2 (240 Ω)", value: 50, display: "50 mA" },
              { label: "Branch 3 (60 Ω)", value: 200, display: "200 mA" },
              { label: "Total (main wire)", value: 350, display: "350 mA", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Those calculated numbers are your targets. Real resistors have a tolerance (5% is common), and a real
          supply sags a little under load, so expect readings within a few percent of them rather than an exact
          match.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Problems and fixes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Reads 0.000 A in a branch that clearly works", "Blown current fuse, or red lead still in the V jack", "Check continuity from the A jack to COM through the meter", "Replace the fuse with the exact type; move the red lead"],
            ["Meter reads the total, not the branch", "Opened the main wire, not the branch", "Trace which wire the meter interrupts", "Open the branch past its junction"],
            ["Fuse blew the moment probes touched", "Meter placed across a part or the supply on the A range", "Look at where the probes were", "Open the circuit and insert the meter in series"],
            ["Branch readings add up well above or below the total", "A branch was missed, or the supply voltage changed", "Count the branches; measure supply volts at each reading", "Measure every path; hold the supply steady"],
            ["Reading drifts for several seconds", "A load whose resistance changes as it warms, such as a lamp or heater", "Watch the trend after switch-on", "Wait for it to settle, or log Min/Max"],
            ["Reading noticeably lower than predicted on a low-ohm branch", "Meter burden adds resistance to that branch", "Compare with a voltage-drop calculation", "Use the higher current range, or measure volts across a known resistor"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="step-predict">Predict each branch current</StepHeading>
        <p className="text-muted leading-7">
          Before touching the meter, work out roughly what each branch should draw: the supply voltage divided
          by the branch resistance, or the part&apos;s rated power divided by the voltage. A 5 W lamp on 12 V draws
          about 5 ÷ 12 = 0.42 A. This tells you which jack and range to start on, and it gives you something to
          compare against, so a wrong reading stands out immediately instead of being written down.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="step-setup">Set up the meter with the power off</StepHeading>
        <p className="text-muted leading-7">
          Turn the circuit off. Put the black lead in COM and the red lead in the A jack (or the mA/µA jack if
          your prediction is well under its fuse rating). Turn the dial to DC amps for a battery or DC supply.
          If you are unsure what the jack markings mean, the{" "}
          <Link href="/multimeters/multimeter-symbols-explained" className={link}>
            multimeter symbols guide
          </Link>{" "}
          covers them. Starting on the highest range costs you a digit of resolution; starting too low costs you
          a fuse.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="step-open">Open the branch</StepHeading>
        <p className="text-muted leading-7">
          Break the branch at a point that belongs only to that branch, after its junction with the main rail.
          On a breadboard, lift one end of the component or the jumper that feeds it. On a wiring harness,
          unplug the branch&apos;s connector or remove its fuse and bridge the fuse holder with the meter, which is
          the neat way to read one circuit in a car. On a PCB, lifting a component leg or cutting a link is
          sometimes the only option, so the next section covers measuring without opening it.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="step-insert">Close the gap with the meter</StepHeading>
        <p className="text-muted leading-7">
          Connect the red probe to the side of the gap nearer the supply&apos;s positive and the black probe to
          the side nearer the load. Clip leads are better than hand-held probes here because you want both
          hands free when power returns. Get the direction backward and a digital meter just shows a minus sign;
          nothing is harmed.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="step-read">Power up and read</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Restore power and read the display. If the number is far below the range&apos;s full scale, switch off,
          move the red lead to the mA jack if the reading allows, and repeat for more resolution. Branch 2 in the
          example reads close to 0.050 A on a 10 A range; on a mA range the same current shows as 50.0 mA or
          better, which is easier to compare with a prediction.
        </p>
        <Figure caption="Illustrative readings for branch 2 of the example circuit: the same 50 mA on a 10 A range (left) and a mA range (right). The mA range shows more digits.">
          <div className="grid grid-cols-2 gap-4">
            <MeterReadout value="0.05" unit="A DC" mode="10 A range, illustrative" />
            <MeterReadout value="49.6" unit="mA DC" mode="mA range, illustrative" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={6} id="step-sum">Repeat for each branch, then check the sum</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Switch off, restore the branch, open the next one and repeat. Finish with one reading in the main
          wire. Then add the branch readings and compare with the total. In the example, 99.1 + 49.6 + 196.7 =
          345.4 mA against a measured total of, say, 347 mA is a pass: the 0.5% gap is inside the meter&apos;s
          accuracy and the burden effects described below.
        </p>
        <DataTable
          head={["Measurement point", "Calculated", "Illustrative reading", "Difference"]}
          rows={[
            ["Branch 1 (120 Ω)", "100 mA", "99.1 mA", "−0.9%"],
            ["Branch 2 (240 Ω)", "50 mA", "49.6 mA", "−0.8%"],
            ["Branch 3 (60 Ω)", "200 mA", "196.7 mA", "−1.7%"],
            ["Sum of branches", "350 mA", "345.4 mA", "−1.3%"],
            ["Main wire (total)", "350 mA", "347 mA", "−0.9%"],
          ]}
          mono={[1, 2, 3]}
        />
        <p className="text-muted leading-7 mt-4">
          A sum that misses the total by 10% or more means something is wrong: an extra path you didn&apos;t know
          about, a branch you skipped, or a load that changed between readings.
        </p>
      </section>

      <section>
        <h2 id="burden" className="text-xl font-semibold mb-3">How the meter itself changes the reading</h2>
        <p className="text-muted leading-7 mb-4">
          An ammeter works by passing current through a small internal resistor (a shunt) and measuring the
          voltage across it. That voltage, called burden voltage, is subtracted from what the branch would
          otherwise get. Suppose a meter&apos;s mA range adds 1 Ω to the path. In the 240 Ω branch that is a 0.4%
          change, invisible in practice. In the 60 Ω branch the current falls from 12 ÷ 60 = 200 mA to 12 ÷ 61 =
          196.7 mA, a 1.6% drop, which is the shortfall shown in the table above.
        </p>
        <p className="text-muted leading-7">
          The lower a branch&apos;s resistance, the more the meter matters. For branches of a few ohms, use the
          higher current range (smaller shunt) or measure the voltage across a known resistor and calculate the
          current. Our explainer on{" "}
          <Link href="/multimeters/multimeter-burden-voltage-explained" className={link}>
            multimeter burden voltage
          </Link>{" "}
          shows the numbers for real meters.
        </p>
      </section>

      <section>
        <h2 id="no-break" className="text-xl font-semibold mb-3">Measuring branch current without opening it</h2>
        <p className="text-muted leading-7 mb-4">
          Sometimes the branch can&apos;t be opened. Two methods avoid it. The first uses Ohm&apos;s law: if the
          branch contains a resistor of known value, measure the voltage across it on the volts range and divide.
          3.30 V across a 330 Ω resistor means 3.30 ÷ 330 = 10 mA. The meter stays in parallel on a high-impedance
          input, so there is no fuse risk and no burden, and the accuracy depends on the resistor&apos;s tolerance.
        </p>
        <p className="text-muted leading-7">
          The second is a clamp meter around the single wire that feeds the branch. It suits mains circuits and
          high-current DC, but a typical clamp resolves 0.01 A or 0.1 A, too coarse for a 50 mA hobby branch. Our
          guide to{" "}
          <Link href="/multimeters/can-you-measure-current-without-breaking-the-circuit-with-a-multimeter" className={link}>
            measuring current without breaking the circuit
          </Link>{" "}
          compares both methods in more depth.
        </p>
      </section>

      <KeyIdea title="The rule to remember">
        Voltage is measured across, current is measured through. In a parallel circuit every branch has the same
        voltage but its own current, so you open the one branch you want and let its current flow through the
        meter. Then use the sum check: the branches must add up to the total.
      </KeyIdea>

      <section id="meters">
        <h2 className="text-xl font-semibold mb-3">Meters for branch-current work</h2>
        <p className="text-muted leading-7 mb-4">
          For small branch currents, resolution on the low ranges matters more than the 10 A ceiling. These
          verified picks cover both ends.
        </p>
        <ProductStrip
          title="Meters for measuring parallel branch current"
          items={[
            {
              name: "UNI-T UT61E+",
              image: ut61e.image,
              alt: "UNI-T UT61E+ 22,000-count True RMS multimeter",
              href: "/multimeters/uni-t-ut61e-plus-vs-fluke-117",
              note: "220.00 µA to 220.00 mA ranges at 0.01 µA resolution suit low-current hobby branches.",
            },
            {
              name: "Fluke 87V",
              image: fluke87v.image,
              alt: "Fluke 87V industrial True RMS multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "Hands-on tested. Resolves 0.01 µA and carries 10 A continuously, so one meter covers sensors and motor branches.",
            },
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS multimeter",
              href: "/multimeters/fluke-115-review",
              note: "Hands-on tested. 6 A and 10 A ranges at 1 mA resolution: fine for amp-level branches, coarse for milliamps.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
