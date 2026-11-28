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
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "What is a voltmeter? How it measures voltage, why it connects in parallel with a high input impedance, the main types, and how to use one safely.";

export const metadata = buildMetadata({
  title: "What Is a Voltmeter? How It Works and Types",
  description,
  path: "/multimeters/what-is-a-voltmeter",
});

const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const astro = picks.find((p) => p.name === "AstroAI DM6000AR")!;
const ut139c = picks.find((p) => p.name === "UNI-T UT139C")!;

const link = "text-accent hover:underline";

/** Analog voltmeter: a 50 µA moving-coil movement with a series multiplier resistor, connected across a load. */
function AnalogVoltmeterDiagram() {
  return (
    <svg
      viewBox="0 0 340 210"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic of an analog voltmeter. A moving-coil meter movement rated 50 microamps full scale with 2 kilohms of coil resistance is wired in series with a 198 kilohm multiplier resistor. Together they total 200 kilohms, so 10 volts drives exactly 50 microamps and the needle reaches full scale. The two leads of this voltmeter connect across a load resistor, in parallel with it, while a battery powers the load."
    >
      {/* source and load loop */}
      <g className="stroke-foreground" strokeWidth="2" fill="none">
        <path d="M40 60 V30 H300 V60" />
        <path d="M40 120 V180 H300 V140" />
      </g>
      {/* battery */}
      <g className="stroke-foreground" strokeWidth="2.5">
        <path d="M24 70 H56" />
        <path d="M32 84 H48" />
        <path d="M24 98 H56" />
        <path d="M32 112 H48" />
      </g>
      <path d="M40 60 V70 M40 112 V120" className="stroke-foreground" strokeWidth="2" />
      <text x="8" y="56" fontSize="9" className="fill-muted">source</text>
      {/* load resistor */}
      <rect x="288" y="60" width="24" height="80" rx="3" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="300" y="104" fontSize="9" textAnchor="middle" className="fill-foreground">load</text>
      {/* voltmeter branch */}
      <g className="stroke-accent" strokeWidth="2" fill="none">
        <path d="M300 30 V18 H200" />
        <path d="M300 180 V196 H120 V150" />
        <path d="M120 110 V18 H130" />
      </g>
      {/* multiplier resistor */}
      <rect x="130" y="10" width="70" height="16" rx="3" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="165" y="22" fontSize="9" textAnchor="middle" className="fill-foreground">198 kΩ</text>
      <text x="165" y="44" fontSize="9" textAnchor="middle" className="fill-muted">multiplier (series)</text>
      {/* movement */}
      <circle cx="120" cy="130" r="20" className="fill-surface stroke-accent" strokeWidth="2.5" />
      <path d="M108 138 L128 120" className="stroke-foreground" strokeWidth="2" />
      <text x="150" y="126" fontSize="9" fontWeight="700" className="fill-foreground">50 µA movement</text>
      <text x="150" y="138" fontSize="9" className="fill-muted">2 kΩ coil</text>
      <text x="150" y="160" fontSize="9" fontWeight="700" className="fill-accent">total 200 kΩ → 10 V full scale</text>
      <text x="150" y="172" fontSize="9" className="fill-muted">20 kΩ per volt</text>
    </svg>
  );
}

export default function WhatIsAVoltmeterPage() {
  return (
    <HowToShell
      title="What Is a Voltmeter? How It Works, the Types and How to Use One"
      description={description}
      published="2026-11-28"
      path="/multimeters/what-is-a-voltmeter"
      category="multimeters"
      intro={
        <>
          A voltmeter is an instrument that measures the electrical potential difference, in volts, between two
          points in a circuit. It is connected across those points, in parallel with the part you are measuring,
          and it is designed to draw as little current as possible so the act of measuring barely changes the
          voltage. Today most people use the voltmeter function of a digital multimeter, but analog,
          panel-mounted, electrostatic and oscilloscope-based voltmeters all work on the same principle. This
          guide explains how they work, with the arithmetic for an analog movement and for loading error, the
          types you will meet, and why voltmeters go in parallel while ammeters go in series.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 True RMS digital multimeter used as a voltmeter",
        caption: (
          <>
            A digital multimeter&apos;s V range is the voltmeter most people own. See our{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "how-it-works", label: "How a voltmeter works" },
        { id: "analog-math", label: "The analog voltmeter, worked out" },
        { id: "types", label: "Types of voltmeter" },
        { id: "parallel-series", label: "Why parallel, and ammeters in series" },
        { id: "problems", label: "Reading problems and fixes" },
        { id: "choose-ac-dc", label: "1. Choose AC or DC" },
        { id: "connect", label: "2. Connect the leads" },
        { id: "probe", label: "3. Probe across the part" },
        { id: "read", label: "4. Read and sanity-check" },
        { id: "which-meter", label: "Which voltmeter to use" },
      ]}
      faq={[
        {
          q: "What is a voltmeter used for?",
          a: "A voltmeter checks whether power is present and whether it is the right level: a 12.6 V car battery, a 120 V outlet, a 5 V USB rail or the drop across a single resistor. Comparing voltages at different points also locates faults, because the place where the expected voltage disappears is usually right next to the broken connection or failed part.",
        },
        {
          q: "What is the difference between a voltmeter and a multimeter?",
          a: "A voltmeter measures only voltage. A multimeter combines a voltmeter with an ammeter, an ohmmeter and often continuity, capacitance and frequency in one case, selected with a dial. Inside a digital multimeter the voltmeter is the core circuit; current and resistance are measured by converting them into a voltage that the same converter then reads.",
        },
        {
          q: "What happens if you connect a voltmeter in series?",
          a: "The circuit almost stops working and the meter reads close to the full supply voltage. A digital voltmeter has around 10 MΩ of input resistance, so in series with a lamp or motor it lets only microamps flow. Nearly all the supply voltage appears across the meter, and the load stays dark. Nothing is damaged; it just gives a misleading reading.",
        },
        {
          q: "Why is an ammeter connected in series?",
          a: "An ammeter has to carry the current it measures, so it goes in the current's path, in series. Its resistance is made very small, often a fraction of an ohm, so it barely affects the circuit. Put that low resistance in parallel across a supply and it becomes a near short circuit: a large current flows, and the meter's fuse should blow.",
        },
        {
          q: "What is a good input impedance for a voltmeter?",
          a: "Most digital multimeters have about 10 MΩ on their DC volts ranges, which is plenty for most electrical and electronics work. Analog meters are rated in ohms per volt; 20 kΩ/V is common, giving 200 kΩ on a 10 V range. Low-impedance modes, a few kilohms, are deliberately low to suppress ghost voltages on building wiring.",
        },
        {
          q: "Can a voltmeter measure AC and DC voltage?",
          a: "Most can, on separate ranges or settings. A DC voltmeter reads the steady value and shows polarity. An AC voltmeter reads the RMS value of an alternating voltage, either truly (True RMS) or by measuring the average and scaling it for a sine wave. On non-sinusoidal waveforms an average-responding meter can read noticeably wrong.",
        },
      ]}
      next={[
        {
          href: "/multimeters/what-is-an-ohmmeter",
          title: "What Is an Ohmmeter?",
          desc: "How resistance is measured with a known current and a voltage reading.",
        },
        {
          href: "/multimeters/multimeter-input-impedance-explained",
          title: "Multimeter Input Impedance Explained",
          desc: "10 MΩ, LoZ and when a meter's resistance changes the reading.",
        },
      ]}
    >
      <Callout title="Measuring voltage safely">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Match the meter&apos;s CAT rating to the job: CAT III 600V or better for panels and building wiring,
            CAT II for outlet-connected appliances. Check the leads for cracked insulation before use.
          </li>
          <li>
            Keep fingers behind the probe guards and connect the black lead first, remove it last. Test the meter
            on a known live source before relying on a zero reading.
          </li>
          <li>
            Inside a breaker panel or on anything above 50 V you&apos;re not trained for, stop and call a licensed
            electrician. For a shock injury, call 911.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="how-it-works" className="text-xl font-semibold mb-3">How a voltmeter works</h2>
        <p className="text-muted leading-7 mb-4">
          Voltage is the energy each coulomb of charge gains or loses between two points, so a voltmeter always has
          two leads and always reads a difference. To read it without disturbing the circuit, the meter presents a
          high resistance between its leads, called its input impedance. A typical digital multimeter has about
          10 MΩ. Across a 12 V battery that means 12 ÷ 10,000,000 = 1.2 µA flows through the meter, so little that
          the battery doesn&apos;t notice.
        </p>
        <p className="text-muted leading-7">
          Inside a digital voltmeter, a resistor divider scales the input down to a range the analog-to-digital
          converter can handle, typically a few hundred millivolts full scale. The converter compares the voltage
          to a precision internal reference and shows the result as digits. A 6,000-count meter on its 6 V range
          therefore resolves 0.001 V. Every other multimeter function rides on this voltmeter: an ammeter reads the
          voltage across a small shunt resistor, and an ohmmeter reads the voltage a known current makes, as our
          explainer on{" "}
          <Link href="/multimeters/what-is-an-ohmmeter" className={link}>
            what an ohmmeter is
          </Link>{" "}
          describes.
        </p>
      </section>

      <section>
        <h2 id="analog-math" className="text-xl font-semibold mb-3">The analog voltmeter, worked out</h2>
        <p className="text-muted leading-7 mb-4">
          A classic analog voltmeter is a d&apos;Arsonval moving-coil movement: a light coil on jeweled pivots
          sits in a permanent magnet&apos;s field, and current through the coil twists it against a hairspring, so
          the needle deflects in proportion to current. The movement itself is really a sensitive ammeter. To turn
          it into a voltmeter, you add a large multiplier resistor in series so that a chosen voltage drives exactly
          full-scale current.
        </p>
        <Figure caption={<>An analog voltmeter is a current meter plus a series multiplier resistor, connected across the load.</>}>
          <AnalogVoltmeterDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          Take a movement that reaches full scale at 50 µA and has a 2 kΩ coil. For a 10 V range, the total
          resistance must be 10 V ÷ 0.00005 A = 200 kΩ, so the multiplier is 200 kΩ − 2 kΩ = 198 kΩ. For a 100 V
          range it would be 2 MΩ − 2 kΩ = 1.998 MΩ. The meter&apos;s sensitivity is 1 ÷ 50 µA = 20,000 Ω per volt,
          the figure printed on many analog meter faces. The higher the ohms per volt, the less current the meter
          steals; a 1 mA movement manages only 1 kΩ/V.
        </p>
        <KeyIdea title="A good voltmeter is nearly invisible">
          The ideal voltmeter draws no current at all. Real ones get close by having an input resistance far larger
          than anything in the circuit they measure.
        </KeyIdea>
      </section>

      <section>
        <h2 id="types" className="text-xl font-semibold mb-3">Types of voltmeter</h2>
        <DataTable
          head={["Type", "How it reads", "Typical input impedance", "Best for"]}
          rows={[
            ["Digital (DMM)", "ADC against an internal reference", "About 10 MΩ", "General electrical and electronics work"],
            ["Analog moving-coil", "Coil deflection plus multiplier", "About 20 kΩ/V (range-dependent)", "Watching trends, peaks and nulls"],
            ["True RMS AC", "Computes the heating-equivalent value", "About 10 MΩ", "Distorted waveforms, drives, LED drivers"],
            ["Average-responding AC", "Rectified average × 1.11", "About 10 MΩ", "Clean sine-wave mains only"],
            ["Electrostatic", "Force between charged plates", "Very high; draws no DC current", "High-voltage and lab work in kV"],
            ["Panel meter", "Fixed analog or digital display", "Varies", "Built into chargers, supplies, switchgear"],
            ["Oscilloscope", "Plots voltage against time", "1 MΩ (10 MΩ with 10× probe)", "Waveform shape, noise, timing"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For AC, the split between True RMS and average-responding matters most. An average-responding meter
          measures the rectified average and multiplies by 1.11, the ratio that is correct only for a pure sine
          wave. On a square wave the true form factor is 1.0, so it reads about 11% high; on the spiky current of
          a switch-mode charger it can read tens of percent low. A True RMS meter avoids that guesswork.
          Measuring resistance indirectly with only a voltmeter is also possible, as shown in{" "}
          <Link href="/multimeters/how-to-measure-resistance-with-a-voltmeter" className={link}>
            how to measure resistance with a voltmeter
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="parallel-series" className="text-xl font-semibold mb-3">Why voltmeters go in parallel and ammeters in series</h2>
        <p className="text-muted leading-7 mb-4">
          Parts in parallel share the same voltage, so a voltmeter connected across a part sees exactly that
          part&apos;s voltage. Its high resistance means it adds only a tiny extra current path. An ammeter has to
          count the charge flowing through a conductor, so the current must pass through it: it goes in series,
          and it is made with very low resistance so it barely drops any voltage. That is also why we need an
          ammeter at all: a voltmeter tells you the push, but only an ammeter tells you how much current a load
          actually draws, which is what sizes fuses, wires and batteries.
        </p>
        <Figure caption={<>Voltmeter across the load (left) and ammeter in the current path (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <CircuitDiagram mode="parallel" meter="V" source="Battery" load="Load" note="High resistance, across the part" />
            <CircuitDiagram mode="series" meter="A" source="Battery" load="Load" note="Low resistance, in the path" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          The voltmeter&apos;s resistance still forms a parallel path, and in high-resistance circuits that path
          matters. Take two 1 MΩ resistors in series across 10 V; the midpoint should be 5.00 V. A 10 MΩ DMM across
          the lower resistor makes 1 MΩ ∥ 10 MΩ = 10 ÷ 11 MΩ ≈ 0.909 MΩ. The reading becomes 10 × 0.909 ÷ (1 +
          0.909) ≈ 4.76 V, about 4.8% low. A 20 kΩ/V analog meter on its 10 V range (200 kΩ) makes 1 MΩ ∥ 200 kΩ ≈
          167 kΩ, and the reading drops to 10 × 0.167 ÷ 1.167 ≈ 1.43 V. Our guide to{" "}
          <Link href="/multimeters/multimeter-input-impedance-explained" className={link}>
            multimeter input impedance
          </Link>{" "}
          covers when that error matters.
        </p>
        <Figure caption={<>Reading across the lower 1 MΩ of a 10 V divider (true value 5.00 V), by meter input resistance.</>}>
          <BarChart
            items={[
              { label: "True value", value: 5, display: "5.00 V", highlight: true },
              { label: "10 MΩ DMM", value: 4.76, display: "4.76 V" },
              { label: "1 MΩ scope input", value: 3.33, display: "3.33 V" },
              { label: "200 kΩ analog", value: 1.43, display: "1.43 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Swap the roles and things go wrong. A voltmeter wired in series with a 12 V supply and a lamp puts 10 MΩ
          in the loop: the current falls to about 1.2 µA, the lamp goes dark, and the meter reads almost the full
          12 V, because nearly all the voltage drops across the largest resistance. That is harmless but misleading.
          An ammeter wired in parallel across the same supply is far worse. On a 10 A range with about 0.01 Ω of
          shunt plus lead resistance, Ohm&apos;s law predicts hundreds of amps from a car battery; in practice the
          meter&apos;s fuse blows, and on mains the result can be an arc flash. That is why the{" "}
          <Link href="/multimeters/multimeter-burden-voltage-explained" className={link}>
            ammeter&apos;s small resistance
          </Link>{" "}
          is deliberate, and why the leads come out of the A jack before you measure volts.
        </p>
      </section>

      <section>
        <h2 id="problems" className="text-xl font-semibold mb-3">Voltmeter reading problems and fixes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Reads 0 V on a circuit that works", "AC/DC setting wrong or lead in A jack", "Check dial and jacks", "Select the right mode; red lead in V"],
            ["Negative reading on DC", "Leads reversed", "Swap probes", "Red to the more positive point"],
            ["Reading lower than expected in a high-resistance circuit", "Meter loading", "Compare with a higher-impedance meter", "Use a 10 MΩ DMM or allow for the error"],
            ["Several volts on a disconnected wire", "Induced ghost voltage", "Use LoZ or load the line", "Treat as dead only after LoZ confirms"],
            ["AC reading differs between two meters", "Average-responding vs True RMS", "Check each meter's spec", "Trust the True RMS meter on distorted AC"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="choose-ac-dc">Choose AC or DC and the range</StepHeading>
        <p className="text-muted leading-7">
          Batteries, solar panels, USB and car electrics are DC; household outlets are AC. On an auto-ranging meter
          just select V DC or V AC. On a manual-ranging meter, start on a range above the highest voltage you
          expect, such as 200 V for a 120 V outlet or 20 V for a 12 V battery, then step down for better
          resolution. An analog meter driven past full scale can bend its needle against the stop.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="connect">Connect the leads to V and COM</StepHeading>
        <p className="text-muted leading-7">
          Black always goes in COM; red goes in the jack marked V (often shared with Ω). Never leave the red lead in
          the A or mA jack when measuring voltage: that jack is a near short and puts the meter in the
          ammeter-in-parallel situation described above. Our step-by-step on{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>{" "}
          covers the jack layout in detail.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="probe">Probe across the part, not in line with it</StepHeading>
        <p className="text-muted leading-7">
          With the circuit powered, touch the black probe to the lower-voltage side (ground, negative, or neutral)
          and the red probe to the other side of the part you want to measure. To find a supply voltage, go across
          the battery or outlet. To find a component&apos;s voltage drop, go across that component alone. You never
          need to disconnect anything, which is the voltmeter&apos;s big practical advantage over the ammeter.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="read">Read the value and sanity-check it</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Let the display settle and compare with what you expect: about 12.6 V for a charged car battery at rest,
          about 120 V at a US outlet, about 5 V on USB. A minus sign on DC only means the probes are reversed. If a
          high-resistance circuit reads lower than calculated, do the loading arithmetic above before blaming the
          circuit.
        </p>
        <Figure caption={<>Illustrative readings: a resting car battery on V DC and a US outlet on V AC.</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="12.62" unit="V" mode="V DC  battery at rest" />
            <MeterReadout value="120.8" unit="V" mode="V AC  outlet" />
          </div>
        </Figure>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which voltmeter to use</h2>
        <p className="text-muted leading-7 mb-6">
          A standalone voltmeter rarely makes sense when a True RMS digital multimeter costs so little and adds
          current and resistance. For mains work, prioritize the CAT rating; for electronics, a 6,000-count display
          that resolves millivolts. All three picks below are True RMS.
        </p>
        <ProductStrip
          title="Meters for voltage measurement"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS digital multimeter",
              href: "/multimeters/fluke-115-review",
              note: "True RMS, CAT III 600V and a 6,000-count backlit display, with capacitance and frequency. No NCV or LoZ.",
            },
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR True RMS digital multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "True RMS and 6,000 counts with both auto and manual ranging, rated CAT III 600V / CAT II 1000V. A low-cost bench voltmeter.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c.image,
              alt: "UNI-T UT139C True RMS digital multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "True RMS, 6,000 counts, CAT III 600V and NCV at a budget price, with auto and manual ranging.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
