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
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "How to test voltage with a multimeter, live wires included: jacks, AC vs DC, ranges, prove-test-prove, sockets, switches and what each reading means.";

export const metadata = buildMetadata({
  title: "How to Test Voltage With a Multimeter",
  description,
  path: "/multimeters/how-to-test-voltage-with-a-multimeter",
});

const fluke117 = picks.find((p) => p.name === "Fluke 117")!;
const mm400 = picks.find((p) => p.name === "Klein Tools MM400")!;
const fluke101 = picks.find((p) => p.name === "Fluke 101")!;

const link = "text-accent hover:underline";

/** The parts of a meter that matter for a voltage reading: dial positions and the three input jacks. */
function VoltageSetupDiagram() {
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto"
      role="img"
      aria-label="Simplified multimeter front for voltage testing. The display at the top shows the reading. The rotary dial has an AC volts position marked V with a wave and a DC volts position marked V with a straight line. Of the three input jacks at the bottom, the black lead goes in COM and the red lead goes in the jack marked V; the jack marked A is crossed out because a lead left there turns the meter into a short circuit across the voltage."
    >
      {/* body */}
      <rect x="90" y="8" width="160" height="214" rx="14" className="fill-surface stroke-foreground" strokeWidth="2" />
      {/* display */}
      <rect x="106" y="22" width="128" height="40" rx="4" className="fill-muted" opacity="0.25" />
      <text x="170" y="50" fontSize="18" fontWeight="700" textAnchor="middle" className="fill-foreground">120.4</text>
      <text x="226" y="58" fontSize="9" textAnchor="end" className="fill-foreground">V~</text>
      <text x="80" y="46" fontSize="9" textAnchor="end" className="fill-muted">display</text>
      {/* dial */}
      <circle cx="170" cy="112" r="28" className="fill-surface stroke-foreground" strokeWidth="2" />
      <path d="M170 112 L148 94" className="stroke-accent" strokeWidth="3" strokeLinecap="round" />
      <text x="136" y="88" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-accent">V~</text>
      <text x="206" y="88" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">V⎓</text>
      <text x="206" y="146" fontSize="9" textAnchor="middle" className="fill-muted">Ω</text>
      <text x="134" y="146" fontSize="9" textAnchor="middle" className="fill-muted">OFF</text>
      <text x="80" y="104" fontSize="9" textAnchor="end" className="fill-muted">AC volts</text>
      <text x="80" y="116" fontSize="9" textAnchor="end" className="fill-muted">(outlets, mains)</text>
      <text x="258" y="104" fontSize="9" className="fill-muted">DC volts</text>
      <text x="258" y="116" fontSize="9" className="fill-muted">(batteries, cars)</text>
      {/* jacks */}
      <circle cx="120" cy="190" r="10" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="120" y="174" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">A</text>
      <path d="M110 180 L130 200 M130 180 L110 200" className="stroke-accent" strokeWidth="2.5" />
      <circle cx="170" cy="190" r="10" className="fill-foreground" />
      <text x="170" y="174" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">COM</text>
      <circle cx="220" cy="190" r="10" className="fill-accent" />
      <text x="220" y="174" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-accent">VΩ</text>
      <text x="80" y="194" fontSize="9" textAnchor="end" className="fill-accent">not for volts</text>
      <text x="258" y="186" fontSize="9" className="fill-foreground">red lead</text>
      <text x="258" y="198" fontSize="9" className="fill-foreground">black in COM</text>
    </svg>
  );
}

/** Line vs load terminals on a single-pole switch, with what each terminal reads to ground. */
function SwitchTerminalDiagram() {
  return (
    <svg
      viewBox="0 0 340 170"
      className="w-full h-auto"
      role="img"
      aria-label="A single-pole light switch between the supply and a lamp. The line terminal, fed from the breaker, reads about 120 volts to ground whether the switch is on or off. The load terminal, which goes to the lamp, reads about 120 volts only when the switch is on and close to zero when it is off. If the line terminal reads zero with the breaker on, the supply is missing upstream."
    >
      <g className="stroke-foreground" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M20 70 H110" />
        <path d="M110 70 L160 50" />
        <path d="M170 70 H250" />
        <circle cx="280" cy="70" r="18" />
        <path d="M268 58 L292 82 M292 58 L268 82" strokeWidth="1.3" />
        <path d="M298 70 H325 V130 H20" strokeDasharray="4 4" />
      </g>
      <circle cx="110" cy="70" r="5" className="fill-accent" />
      <circle cx="170" cy="70" r="5" className="fill-foreground" />
      <text x="20" y="60" fontSize="9" className="fill-foreground">from breaker (hot)</text>
      <text x="280" y="102" fontSize="9" textAnchor="middle" className="fill-foreground">lamp</text>
      <text x="172" y="145" fontSize="9" textAnchor="middle" className="fill-muted">neutral returns to the panel</text>
      <text x="110" y="92" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-accent">LINE</text>
      <text x="110" y="105" fontSize="9" textAnchor="middle" className="fill-foreground">≈120 V on or off</text>
      <text x="196" y="92" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">LOAD</text>
      <text x="196" y="105" fontSize="9" textAnchor="middle" className="fill-foreground">≈120 V on, ≈0 V off</text>
      <text x="170" y="30" fontSize="9" textAnchor="middle" className="fill-muted">switch shown off</text>
      <text x="170" y="163" fontSize="9" textAnchor="middle" className="fill-muted">readings: each terminal to ground, 120 V circuit</text>
    </svg>
  );
}

export default function HowToTestVoltageWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test Voltage With a Multimeter (Including Live Wires)"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-test-voltage-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test voltage with a multimeter, plug the black lead into COM and the red lead into the V jack, turn the
          dial to AC volts (V~) for outlets and house wiring or DC volts (V⎓) for batteries and cars, then touch the
          probes across the two points and read the display. On live wiring, prove the meter on a known live source
          first, test, then prove it again, so a dead meter can never fool you into thinking a circuit is off. This
          guide walks through the meter parts that matter, choosing AC or DC and the range, testing a socket, a switch
          and loose wires, and what the number on the screen actually means, from 1.5 V to 240 V.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 electrician's multimeter for testing live voltage",
        caption: (
          <>
            The Fluke 117 adds a low-impedance mode that collapses ghost voltage and a VoltAlert non-contact detector
            for a first check. See our{" "}
            <Link href="/multimeters/fluke-117-review" className={link}>
              Fluke 117 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "meter-parts", label: "Meter parts that matter" },
        { id: "ac-dc-range", label: "AC vs DC, auto vs manual range" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "inspect", label: "1. Inspect meter and leads" },
        { id: "set-up", label: "2. Jacks and dial" },
        { id: "prove", label: "3. Prove on a known source" },
        { id: "measure", label: "4. Take the reading" },
        { id: "reprove", label: "5. Prove again" },
        { id: "socket", label: "Testing a socket" },
        { id: "switch", label: "Testing a switch" },
        { id: "exposed", label: "Exposed wires, both black" },
        { id: "readings", label: "What the number means" },
        { id: "ghost", label: "Ghost voltage and LoZ" },
        { id: "why-check", label: "Why check live voltage" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "How do you use a multimeter to test voltage of live wires?",
          a: "Put black in COM and red in V, select AC volts and confirm the meter reads correctly on a known live outlet. Then, holding the probes by their finger guards, touch one probe to the wire and the other to neutral or ground. About 120 V in the US means it's live. Re-check the meter on the known outlet afterward.",
        },
        {
          q: "How do you test a live wire safely?",
          a: "Use a meter and leads rated at least CAT III 600V for household wiring, inspect the leads for cracks, and keep your fingers behind the probe guards. Stand on a dry floor, work with one hand where you can, and never touch bare metal. If a box is crowded, burnt or you aren't sure what you're looking at, stop and call a licensed electrician.",
        },
        {
          q: "Which wire is hot if both wires are black?",
          a: "Colors can't tell you, so measure. With the circuit on, put the black probe on a known ground such as the bare copper or a grounded metal box and touch the red probe to each black wire in turn. The hot one reads about 120 V; the other reads near zero, or a few tens of volts of ghost voltage on a high-impedance meter.",
        },
        {
          q: "How do you test an outlet is live or powered?",
          a: "Set the meter to AC volts and put the probes in the two slots. A working US outlet reads roughly 114 to 126 V between the short (hot) and long (neutral) slots, and about the same from hot to the round ground hole. Neutral to ground should read only a volt or two. Zero on all three means no power reaches the outlet.",
        },
        {
          q: "Why does my meter read voltage on a wire that's switched off?",
          a: "Most digital meters have an input impedance of about 10 MΩ, so they can read a capacitively coupled ghost voltage, often tens of volts, on a dead wire that runs beside a live one. It can't drive a load. A meter with a low-impedance (LoZ) mode loads the wire down so the ghost reading collapses while a genuinely live wire still reads full voltage.",
        },
        {
          q: "Why should the red lead never be in the A jack when measuring voltage?",
          a: "The amps jack connects the probes through a shunt of a few hundredths of an ohm, so touching them across a 120 V outlet is a short circuit through the meter. The fuse has to break that fault current; a cheap or wrong replacement fuse may not, and the meter can arc in your hand. Always check the red lead is in V before probing.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-use-a-multimeter",
          title: "How to Use a Multimeter",
          desc: "Every function on the dial: volts, ohms, continuity, diodes and amps.",
        },
        {
          href: "/multimeters/how-to-test-an-outlet-with-a-multimeter",
          title: "How to Test an Outlet",
          desc: "Live, polarity, ground and open-neutral checks slot by slot.",
        },
        {
          href: "/multimeters/how-to-tell-if-a-wire-is-live-without-a-tester",
          title: "How to Tell if a Wire Is Live",
          desc: "Switch, socket and exposed-wire checks when you don't own a voltage tester.",
        },
      ]}
    >
      <Callout title="Live voltage can kill">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Household 120 V and 240 V can stop a heart. Use a meter and leads rated CAT III 600V or higher for
            outlets, switches and panels, and keep fingers behind the probe guards.
          </li>
          <li>
            Never measure voltage with the red lead in the A or mA jack. Never open a service panel cover unless you
            are trained; panel and service-entrance work is for a licensed electrician.
          </li>
          <li>
            If you smell burning, see scorched insulation or feel a tingle from a fixture, turn off the breaker and
            call an electrician. If someone is shocked, don&apos;t touch them while they are in contact with the source;
            cut the power and call 911.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="meter-parts" className="text-xl font-semibold mb-3">The meter parts that matter for voltage</h2>
        <p className="text-muted leading-7 mb-4">
          For a voltage test you only need five parts of the meter, and getting each right is most of the job. The{" "}
          <strong>display</strong> shows the value, the unit (V or mV), an AC or DC symbol and sometimes a minus sign.
          The <strong>rotary dial</strong> picks the function: V~ (or VAC) for alternating voltage, V⎓ (or VDC) for
          direct voltage, and on some meters a separate mV position for very small DC signals. The{" "}
          <strong>input jacks</strong> decide what the meter is internally: COM is the common return for every
          function, the jack marked V (usually shared with Ω) is the high-impedance voltage input, and A or mA are
          current inputs that must stay empty for voltage work. The <strong>probes</strong> carry the voltage to the
          meter; their finger guards and shrouded plugs exist for your safety. Finally, the{" "}
          <strong>CAT rating</strong> printed near the jacks tells you where the meter is safe to use: CAT II for
          plug-in appliances, CAT III for outlets, branch circuits and panels, CAT IV for the service entrance.
        </p>
        <Figure caption={<>For volts: black in COM, red in V, dial on V~ for mains or V⎓ for batteries. The A jack stays empty.</>}>
          <VoltageSetupDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          If you want the tour of every other function, ohms, continuity, diodes and current, our general guide on{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>{" "}
          covers them. This page sticks to volts and to doing it safely on live circuits.
        </p>
      </section>

      <section>
        <h2 id="ac-dc-range" className="text-xl font-semibold mb-3">AC vs DC, and autoranging vs manual range</h2>
        <p className="text-muted leading-7 mb-4">
          Pick AC for anything fed from the grid: outlets, switches, light fixtures, appliance cords and 24 V AC
          thermostat wiring. Pick DC for batteries, car electrics, solar panels, USB and the output of plug-in
          adapters. Choosing the wrong one usually doesn&apos;t damage the meter, but it gives nonsense: many meters
          read close to zero when set to DC on an AC outlet, and a DC battery on the AC setting reads zero or a random
          small number. Meters with auto AC/DC selection, such as the Fluke 117&apos;s AutoVolt, take that choice away.
        </p>
        <p className="text-muted leading-7">
          An autoranging meter picks the scale for you, so 1.5 V and 240 V both read correctly in the same dial position.
          A manual-range meter needs the first range above the voltage you expect: on a meter with 2, 20, 200 and 600 V
          steps, use 20 V for a 12.6 V car battery. The 200 V range would work but loses a digit of resolution, and the
          2 V range would show OL (overload). For mains, use the 600 V (or highest) AC range. When you don&apos;t know what to expect, start at
          the highest range and step down.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Reads 0 V on an outlet that powers a lamp", "Dial on DC, or red lead in the wrong jack", "Recheck dial and jacks, then prove on a known outlet", "Set V~ and red in V"],
            ["Display shows OL", "Manual range set below the voltage", "Note the range you selected", "Step up to the next range"],
            ["20–80 V on a wire that should be dead", "Ghost voltage from a nearby live conductor", "LoZ mode, or test with a lamp load", "Treat as dead only after LoZ reads near 0"],
            ["Minus sign in front of the reading", "Probes reversed on a DC source", "Swap the probes; the sign flips", "Nothing wrong; the number is correct"],
            ["Outlet reads 0 V, breaker is on", "Tripped GFCI upstream or a loose connection", "Reset GFCIs, test the neighboring outlets", "Electrician if the fault isn't a GFCI"],
            ["Outlet reads under 108 V or over 127 V", "Overloaded circuit, loose neutral or utility issue", "Measure at several outlets and at no load", "Electrician; utility if the whole house is off"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="inspect">Inspect the meter, leads and rating</StepHeading>
        <p className="text-muted leading-7">
          Look at the leads end to end: cracked or melted insulation, exposed copper at the plug, or bent probe tips
          mean replace them before touching mains. Check the CAT rating on both the meter and the leads; the system is
          only as safe as the lower one. A meter that shows a low-battery symbol can read low or erratically, so change
          its battery first.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="set-up">Plug in the leads and set the dial</StepHeading>
        <p className="text-muted leading-7">
          Black into COM, red into V. Then turn the dial to V~ for mains or V⎓ for DC. Do it in that order and look at
          the jacks again before every live test, because a lead left in A from a current measurement is the classic
          way to blow a meter fuse or worse.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="prove">Prove the meter on a known live source</StepHeading>
        <p className="text-muted leading-7">
          Measure something you know is live and of a similar type: a working outlet for AC, a known-good battery for
          DC. If the meter reads the expected value, its fuse, leads and battery are fine. Electricians call this the
          prove-test-prove routine, and it exists because a meter with a broken lead reads 0 V on everything, which is
          exactly the reading that convinces people a live wire is dead.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="measure">Take the reading</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Touch the black probe to the reference point (neutral, ground or battery negative) first, then the red probe
          to the point you&apos;re testing. Hold both by the guards, and where you can, clip the black lead on so one
          hand stays free and away from metal. Wait a second or two for the display to settle and note the value with
          its unit and AC/DC symbol.
        </p>
        <Figure caption={<>Illustrative readings: a US outlet on AC volts (left) and a car battery at rest on DC volts (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="120.6" unit="V" mode="AC V  outlet, hot to neutral" />
            <MeterReadout value="12.62" unit="V" mode="DC V  car battery, at rest" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={5} id="reprove">Prove the meter again</StepHeading>
        <p className="text-muted leading-7 mb-4">
          If your test read zero and you&apos;re about to touch the wiring, go straight back to the known source and
          confirm the meter still reads it. Only then is the zero trustworthy.
        </p>
        <Figure caption={<>Prove, test, prove: the meter has to be shown working before and after a zero reading.</>}>
          <FlowDiagram
            steps={[
              { label: "Inspect", sub: "Leads, CAT rating" },
              { label: "Set up", sub: "COM, V, V~ or V⎓" },
              { label: "Prove", sub: "Known live source" },
              { label: "Test", sub: "Black first, then red" },
              { label: "Prove", sub: "Same known source" },
            ]}
          />
        </Figure>
        <KeyIdea title="A zero only counts between two good readings">
          A meter can fail silently: a broken lead, a dead battery or a blown fuse all show 0 V. Proving it on a known
          source before and after turns &quot;the meter says zero&quot; into &quot;the circuit is dead&quot;.
        </KeyIdea>
      </section>

      <section>
        <h2 id="socket" className="text-xl font-semibold mb-3">Testing voltage at a socket</h2>
        <p className="text-muted leading-7">
          With the meter on V~, insert the probes into the slots of a standard US outlet. Short slot (hot) to long slot
          (neutral) should read about 120 V; hot to the round ground hole about the same; neutral to ground close to
          zero, usually under a couple of volts. A hot-to-ground reading well below hot-to-neutral points to a poor
          ground. That three-reading check is the quick version; polarity, open neutrals, 240 V outlets and outlets that
          work intermittently are covered in{" "}
          <Link href="/multimeters/how-to-test-an-outlet-with-a-multimeter" className={link}>
            how to test an outlet with a multimeter
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="switch" className="text-xl font-semibold mb-3">Testing voltage at a switch: line vs load</h2>
        <p className="text-muted leading-7 mb-4">
          A single-pole switch has a line terminal (the hot feed from the breaker) and a load terminal (the wire to the
          light). With the cover plate off and fingers clear, measure from each terminal to the grounded metal box or
          the bare ground wire. Line reads about 120 V whether the switch is on or off. Load reads about 120 V with the
          switch on and near zero with it off. If line reads zero with the breaker on, the supply is missing upstream;
          if both read 120 V with the switch on and the light stays dark, the fault is at the fixture or its neutral.
        </p>
        <Figure caption={<>Line and load terminals on a single-pole switch, measured to ground on a 120 V circuit.</>}>
          <SwitchTerminalDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="exposed" className="text-xl font-semibold mb-3">Exposed wires, and which wire is hot when both are black</h2>
        <p className="text-muted leading-7">
          For loose conductors in a box, keep the black probe on a known ground and touch the red probe to one wire at a
          time, never two at once. The one that reads full voltage is hot, regardless of color, because old wiring,
          switch loops and DIY repairs break the color code. Cap anything you&apos;ve uncovered before you leave it. For
          tracing wires behind walls and the full step-by-step at switches and sockets, see{" "}
          <Link href="/multimeters/how-to-tell-if-a-wire-is-live-without-a-tester" className={link}>
            how to tell if a wire is live without a tester
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="readings" className="text-xl font-semibold mb-3">Reading the number: typical voltages</h2>
        <p className="text-muted leading-7 mb-4">
          A reading only means something against what it should be. Utility service voltage in the US is governed by
          ANSI C84.1, whose normal operating band (Range A) at the service is ±5% of nominal: 120 × 0.95 = 114 V to
          120 × 1.05 = 126 V, and 228–252 V on a 240 V circuit. Readings at outlets can sit a little lower under load
          because of voltage drop in the branch wiring.
        </p>
        <DataTable
          head={["Source", "Setting", "Nominal", "Typical healthy reading", "Investigate if"]}
          rows={[
            ["AA alkaline cell", "V⎓", "1.5 V", "1.5–1.6 V fresh", "under about 1.2 V"],
            ["9 V battery", "V⎓", "9 V", "9.3–9.6 V fresh", "under about 7.5 V"],
            ["Car battery, engine off", "V⎓", "12 V", "12.4–12.7 V", "under 12.2 V"],
            ["Car, engine running", "V⎓", "12 V", "about 13.5–14.7 V", "under 13.2 V or over 15 V"],
            ["US outlet", "V~", "120 V", "114–126 V (ANSI Range A)", "under 108 V or over 127 V"],
            ["Dryer or range circuit", "V~", "240 V", "228–252 V", "outside that band"],
          ]}
          mono={[2, 3, 4]}
        />
        <Figure caption={<>Common voltages you&apos;ll measure, on a logarithmic scale: each step is roughly ten times the last.</>}>
          <BarChart
            log
            items={[
              { label: "AA cell", value: 1.5, display: "1.5 V" },
              { label: "9 V battery", value: 9, display: "9 V" },
              { label: "Car battery", value: 12.6, display: "12.6 V" },
              { label: "US outlet", value: 120, display: "120 V", highlight: true },
              { label: "240 V circuit", value: 240, display: "240 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          A minus sign on a DC reading only means the red probe is on the more negative point; swap the probes and it
          disappears. Our explainer on{" "}
          <Link href="/multimeters/why-does-my-multimeter-show-negative-voltage" className={link}>
            why a multimeter shows negative voltage
          </Link>{" "}
          covers the cases where it is useful information rather than a mistake.
        </p>
      </section>

      <section>
        <h2 id="ghost" className="text-xl font-semibold mb-3">Ghost voltage and low-impedance (LoZ) mode</h2>
        <p className="text-muted leading-7">
          A typical digital meter has an input impedance of about 10 MΩ so that it barely disturbs the circuit. The
          downside is that it can read voltage coupled capacitively from a live wire onto a dead one in the same cable
          or conduit, often tens of volts, with almost no current behind it. A low-impedance mode, like the LoZ setting
          on the Fluke 117, puts a load across the leads: the ghost reading collapses toward zero while a truly live
          conductor still reads full voltage. Without LoZ, treat any unexpected reading as live until you&apos;ve
          proved otherwise. The causes and workarounds are explained in{" "}
          <Link
            href="/multimeters/why-does-my-multimeter-show-voltage-when-measuring-a-disconnected-circuit"
            className={link}
          >
            why a multimeter shows voltage on a disconnected circuit
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="why-check" className="text-xl font-semibold mb-3">Why it&apos;s important to check the voltage of a live wire</h2>
        <p className="text-muted leading-7 mb-4">
          There are three practical reasons. First, to confirm the supply works: an appliance that won&apos;t start, a
          light that won&apos;t come on or a charger that does nothing all begin with &quot;is the voltage there?&quot;,
          and a reading takes seconds where swapping parts takes hours. Second, to prevent a hazard: you check that a
          circuit is dead before working on it, and you catch problems such as a hot neutral, a missing ground or a
          voltage far outside the ANSI band that can damage electronics or signal a loose connection heating up in a
          box. Third, to troubleshoot: measuring at each point along a circuit, breaker, switch line, switch load,
          fixture, shows exactly where the voltage stops.
        </p>
        <p className="text-muted leading-7">
          A good habit is to write down the readings as you go. A neutral-to-ground voltage that rises from 1 V to 6 V
          when a heavy load runs, or an outlet that reads 118 V idle and 104 V with a space heater on, tells an
          electrician far more than &quot;the outlet seems weak&quot;.
        </p>
        <p className="text-muted leading-7 mt-4">
          For a mains-only walkthrough with the AC range and True RMS readings, see{" "}
          <Link href="/multimeters/how-to-test-ac-voltage-with-a-multimeter" className={link}>how to test AC voltage with a multimeter</Link>
          .
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which multimeter to use for voltage testing</h2>
        <p className="text-muted leading-7 mb-6">
          For house wiring, buy for safety first: CAT III 600V on both the meter and the leads. After that, LoZ and a
          non-contact detector save real time on live work, and a meter without a current jack at all removes the
          wrong-jack mistake entirely.
        </p>
        <ProductStrip
          title="Meters for testing voltage and live wires"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS electrician's multimeter",
              href: "/multimeters/fluke-117-review",
              note: "True RMS and CAT III 600V, with VoltAlert non-contact detection, AutoVolt AC/DC selection and LoZ to collapse ghost voltage.",
            },
            {
              name: "Klein Tools MM400",
              image: mm400.image,
              alt: "Klein Tools MM400 auto-ranging multimeter",
              href: "/multimeters/klein-mm400-review",
              note: "Auto-ranging, CAT III 600V and a 1 m drop rating with a backlit 4,000-count display. Not True RMS, no LoZ or NCV, and discontinued by Klein.",
            },
            {
              name: "Fluke 101",
              image: fluke101.image,
              alt: "Fluke 101 compact digital multimeter",
              href: "/multimeters/fluke-101-review",
              note: "CAT III 600V, 600V AC/DC and a 6,000-count display in 160 g. Only two input jacks and no current function, so there's no A jack to get wrong.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
