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
  "What is a circuit breaker? How the thermal and magnetic trips work, breaker types (GFCI, AFCI, B/C/D curves), sizing to wire gauge and how to test one.";

export const metadata = buildMetadata({
  title: "What Is a Circuit Breaker? How It Works",
  description,
  path: "/multimeters/what-is-a-circuit-breaker",
});

const fluke117 = picks.find((p) => p.name === "Fluke 117")!;
const mm450 = picks.find((p) => p.name === "Klein Tools MM450")!;
const fluke323 = picks.find((p) => p.name === "Fluke 323")!;

const link = "text-accent hover:underline";

/** Cutaway of a thermal-magnetic breaker: current path from the bus clip through contacts, coil and bimetal to the load screw. */
function BreakerCutawayDiagram() {
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto"
      role="img"
      aria-label="Cutaway diagram of a thermal-magnetic circuit breaker. Current enters at the line clip on the panel bus, passes through the fixed and moving contacts, then a magnetic coil, then a bimetal strip, and leaves at the load terminal screw. An arc chute sits beside the contacts. Both the bimetal strip, which bends with heat during an overload, and the coil's armature, which is pulled in by a short-circuit current, push the same trip latch, which lets a spring snap the moving contact open."
    >
      {/* case */}
      <rect x="20" y="20" width="300" height="190" rx="10" className="fill-surface stroke-foreground" strokeWidth="2" />
      {/* handle */}
      <rect x="150" y="6" width="40" height="26" rx="4" className="fill-muted stroke-foreground" strokeWidth="1.5" />
      <text x="170" y="23" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">ON</text>
      {/* line clip */}
      <path d="M20 170 H48 V150" className="stroke-accent" strokeWidth="3" fill="none" />
      <text x="30" y="198" fontSize="9" className="fill-muted">line clip (bus)</text>
      {/* fixed and moving contact */}
      <rect x="42" y="140" width="12" height="10" className="fill-accent" />
      <path d="M54 136 L110 110" className="stroke-foreground" strokeWidth="3" fill="none" />
      <circle cx="54" cy="136" r="4" className="fill-accent" />
      <text x="62" y="160" fontSize="9" className="fill-foreground">contacts</text>
      {/* arc chute */}
      <g className="stroke-foreground" strokeWidth="1.2">
        <path d="M30 60 H70 M30 70 H70 M30 80 H70 M30 90 H70 M30 100 H70" />
      </g>
      <text x="50" y="50" fontSize="9" textAnchor="middle" className="fill-muted">arc chute</text>
      {/* latch and spring */}
      <rect x="110" y="96" width="40" height="22" rx="3" className="fill-muted stroke-foreground" strokeWidth="1.5" />
      <text x="130" y="111" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">latch</text>
      <path d="M150 40 C140 50 160 60 150 70 C140 80 160 90 150 96" className="stroke-foreground" strokeWidth="1.5" fill="none" />
      <text x="162" y="64" fontSize="9" className="fill-muted">spring</text>
      {/* coil */}
      <g className="stroke-accent" strokeWidth="2" fill="none">
        <path d="M190 150 c6 -12 12 -12 12 0 c6 -12 12 -12 12 0 c6 -12 12 -12 12 0 c6 -12 12 -12 12 0" />
      </g>
      <rect x="196" y="120" width="40" height="10" rx="2" className="fill-muted stroke-foreground" strokeWidth="1.2" />
      <text x="214" y="172" fontSize="9" textAnchor="middle" className="fill-foreground">magnetic coil</text>
      <text x="216" y="114" fontSize="9" textAnchor="middle" className="fill-muted">armature</text>
      {/* bimetal */}
      <path d="M262 160 C268 130 262 105 248 90" className="stroke-foreground" strokeWidth="5" fill="none" />
      <path d="M262 160 C268 130 262 105 248 90" className="stroke-accent" strokeWidth="2" fill="none" />
      <text x="282" y="110" fontSize="9" textAnchor="middle" className="fill-foreground">bimetal</text>
      {/* current path */}
      <path d="M54 150 V178 H190 M238 150 H262 M262 160 V178 H298" className="stroke-foreground" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
      {/* trip arrows */}
      <path d="M196 125 H150" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
      <path d="M248 90 C220 80 180 90 150 104" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
      {/* load terminal */}
      <circle cx="298" cy="178" r="7" className="fill-muted stroke-foreground" strokeWidth="1.5" />
      <text x="292" y="200" fontSize="9" textAnchor="middle" className="fill-muted">load screw</text>
    </svg>
  );
}

export default function WhatIsACircuitBreakerPage() {
  return (
    <HowToShell
      title="What Is a Circuit Breaker? How It Works, Types and How to Test One"
      description={description}
      published="2026-11-28"
      path="/multimeters/what-is-a-circuit-breaker"
      category="multimeters"
      intro={
        <>
          A circuit breaker is an automatic switch that cuts power to a circuit when the current gets high enough to
          overheat the wiring, then can be reset instead of replaced. Most home breakers do it with two built-in
          mechanisms: a heat-sensitive bimetal strip that trips on a sustained overload and a magnetic coil that
          trips almost instantly on a short circuit. This guide covers what is inside one, how fast it trips at
          different currents, the types you will find in a US panel (and the B, C and D curves used elsewhere), how a
          breaker differs from a fuse, how its rating is matched to the wire, and how a breaker is tested with a
          multimeter.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 multimeter for testing circuits protected by a circuit breaker",
        caption: (
          <>
            A CAT III meter like the Fluke 117 is the right tool for checking circuits downstream of a breaker. See
            our{" "}
            <Link href="/multimeters/fluke-117-review" className={link}>
              Fluke 117 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-it-does", label: "What a breaker does" },
        { id: "construction", label: "What is inside" },
        { id: "how-it-trips", label: "How it trips: thermal and magnetic" },
        { id: "types", label: "Types of breaker" },
        { id: "curves", label: "B, C and D trip curves" },
        { id: "vs-fuse", label: "Breaker vs. fuse" },
        { id: "sizing", label: "Amp rating and wire gauge" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "outlet-check", label: "1. Check the circuit first" },
        { id: "load-terminal", label: "2. Voltage at the load terminal" },
        { id: "continuity", label: "3. Continuity on a removed breaker" },
        { id: "interpret", label: "4. Read the result" },
        { id: "damage", label: "What damages a breaker" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "What is a circuit breaker and how does it work for homeowners?",
          a: "It is the switch in your electrical panel that protects each circuit's wiring. Current flows through a bimetal strip and a magnetic coil inside it. A long overload heats the strip until it bends and releases a latch; a short circuit makes the coil pull a trip arm instantly. Either way a spring opens the contacts, and you reset it by switching it fully off, then on.",
        },
        {
          q: "What could damage a circuit breaker?",
          a: "Heat is the main enemy: a loose bus connection or terminal screw, repeated overloads, or an undersized breaker carrying a continuous load. Clearing a severe short circuit can pit or weld the contacts. Moisture and corrosion in garages and basements, physical damage, and fitting a breaker brand not listed for the panel all shorten its life. Have a discolored, buzzing or hot breaker checked promptly.",
        },
        {
          q: "Why does a circuit breaker fail without tripping?",
          a: "Its latch or bimetal can wear or stick so it no longer opens on an overload, or its contacts can weld closed after a heavy fault. Many circuit problems also never raise the current, such as a loose outlet connection or an open neutral, so even a healthy breaker has nothing to react to. Both cases leave the handle at ON with something wrong.",
        },
        {
          q: "What is the difference between a GFCI, an AFCI and a standard breaker?",
          a: "A standard thermal-magnetic breaker reacts only to overcurrent. A GFCI breaker also compares the hot and neutral currents and trips at a difference of about 5 mA, protecting people from shock. An AFCI breaker analyzes the current waveform for the signature of arcing at damaged wires or loose connections, to prevent fires. A dual-function breaker combines AFCI and GFCI protection.",
        },
        {
          q: "Can I test a circuit breaker with a multimeter?",
          a: "You can check the circuit it feeds by measuring about 120 V at its outlets. An electrician measures from the breaker's load terminal to neutral with the cover off, or tests a removed breaker for continuity: near 0 ohms when on and open when off. Neither test proves the breaker will trip at the right current; that needs a calibrated trip test.",
        },
        {
          q: "What size breaker do I need for 12 gauge wire?",
          a: "In US homes with copper NM cable, 12 AWG is normally protected by a 20 A breaker, 14 AWG by 15 A and 10 AWG by 30 A. Some appliances, such as air conditioners, have a maximum breaker size on their nameplate that follows different rules. The breaker protects the wire, so never fit a larger one to stop nuisance trips.",
        },
      ]}
      next={[
        {
          href: "/multimeters/why-does-a-circuit-breaker-keep-tripping",
          title: "Why a Breaker Keeps Tripping",
          desc: "Overload vs. short vs. ground fault, with a clamp meter.",
        },
        {
          href: "/multimeters/can-a-circuit-breaker-fail-without-tripping",
          title: "Can a Breaker Fail Without Tripping?",
          desc: "The faults a breaker can't see and the signs of a bad one.",
        },
      ]}
    >
      <Callout title="The panel is not a homeowner test point">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            With the panel cover off, the main lugs and service conductors are live even when the main breaker is
            off, and the utility&apos;s fuse is the only thing upstream of them.
          </li>
          <li>
            Removing, fitting or probing breakers is work for a licensed electrician with insulated tools and
            arc-rated PPE. Homeowner checks stay at outlets, switches and the breaker handles.
          </li>
          <li>A hot, buzzing, smoking or burned-smelling breaker is an emergency. If there is smoke or fire, call 911.</li>
        </ul>
      </Callout>

      <section>
        <h2 id="what-it-does" className="text-xl font-semibold mb-3">What a circuit breaker does</h2>
        <p className="text-muted leading-7">
          Every wire has a current it can carry without overheating its insulation. Push more than that through it
          for long enough and the insulation softens, chars and eventually ignites. A breaker sits at the start of
          the circuit and opens it before that happens. It also has to ignore harmless surges, such as the brief
          inrush when a motor or a bank of LED drivers switches on, which can be several times the running current
          for a fraction of a second. Getting that balance right is the whole design problem, and it is why a
          breaker has two trip elements rather than one. Unlike a fuse, it can do this repeatedly: once the fault is
          gone, you reset it.
        </p>
      </section>

      <section>
        <h2 id="construction" className="text-xl font-semibold mb-3">What is inside a breaker</h2>
        <p className="text-muted leading-7 mb-4">
          A residential plug-on breaker, the US equivalent of the miniature circuit breaker (MCB) used in IEC
          countries, packs the same basic parts into a molded case about an inch wide per pole. A spring clip grips
          the panel&apos;s bus bar. Current runs through a fixed contact and a moving contact, then through a small
          coil and a bimetal strip, and out to the screw terminal where the circuit wire lands. The handle and a
          trip latch hold the moving contact closed against a spring. An arc chute, a stack of steel plates beside
          the contacts, stretches and cools the arc that forms when they part under load.
        </p>
        <Figure caption={<>Inside a thermal-magnetic breaker. Both trip elements release the same latch; the spring does the actual opening.</>}>
          <BreakerCutawayDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="how-it-trips" className="text-xl font-semibold mb-3">How it trips: the thermal and magnetic elements</h2>
        <p className="text-muted leading-7 mb-4">
          The thermal element handles overloads, such as a space heater and a hair dryer on one 15 A bathroom
          circuit. The bimetal strip heats in proportion to I² × R, so doubling the current roughly quadruples its
          heating rate. At a modest overload it takes minutes to bend far enough; at double the rating it takes
          seconds to a couple of minutes. That delay is deliberate: wire also takes time to heat, and it lets motors
          start. The magnetic element handles short circuits and ground faults, where current can reach hundreds or
          thousands of amps. The coil&apos;s pull rises with current, and above a threshold, typically somewhere
          around 5–10 times the rating on US residential breakers (the exact figure varies by maker and model), the
          armature snaps in and the breaker opens in about one 60 Hz cycle, 16.7 ms, or a little more.
        </p>
        <Figure caption={<>Time to trip versus current for a typical 15–20 A residential thermal-magnetic breaker. The 135% and 200% figures are UL 489 maximum times for breakers rated 30 A or less; the others are typical values and vary by model.</>}>
          <BarChart
            log
            items={[
              { label: "1.35× rating", value: 3600, display: "≤ 1 hour" },
              { label: "2× rating", value: 120, display: "≤ 2 minutes" },
              { label: "5× rating", value: 5, display: "a few seconds" },
              { label: "10× rating", value: 0.02, display: "≈ 1 cycle", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Put numbers on it with a 20 A breaker: it carries 20 A indefinitely, has up to an hour to clear 27 A
          (1.35 × 20), up to two minutes for 40 A, and opens almost at once at 200 A or more. A bolted short on a
          branch circuit can easily exceed that, which is why the magnetic trip, not the thermal one, clears most
          shorts. For a graph of the full time-current curve and how it helps diagnose nuisance trips, see{" "}
          <Link href="/multimeters/why-does-a-circuit-breaker-keep-tripping" className={link}>
            why a circuit breaker keeps tripping
          </Link>
          .
        </p>
        <KeyIdea title="Two elements, two jobs">
          Heat for slow overloads, magnetism for fast faults. The breaker protects the wire behind it, not the
          appliance plugged into it.
        </KeyIdea>
      </section>

      <section>
        <h2 id="types" className="text-xl font-semibold mb-3">Types of breaker in a US home</h2>
        <DataTable
          head={["Type", "Trips on", "Where it is required or used"]}
          rows={[
            ["Standard thermal-magnetic", "Overload and short circuit", "General circuits not needing AFCI or GFCI"],
            ["GFCI (ground-fault)", "Also hot-neutral imbalance of about 5 mA", "Bathrooms, kitchens, garages, outdoors, laundry"],
            ["AFCI (arc-fault)", "Also arcing signatures in the current", "Most living-area circuits in newer homes"],
            ["Dual-function (AFCI + GFCI)", "Overcurrent, arcs and ground faults", "Kitchens and laundries where both apply"],
            ["Single-pole", "One 120 V hot leg", "Lighting and outlet circuits, 15–20 A"],
            ["Double-pole", "Both legs together", "240 V loads: dryers, ranges, AC, EV chargers"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          A double-pole breaker has a common trip, so a fault on either leg opens both, which matters because a
          240 V appliance with one leg still live is not safe to work on. AFCI breakers are known for tripping on
          things a standard breaker ignores; our guide to an{" "}
          <Link href="/multimeters/why-does-my-afci-breaker-keep-tripping-with-no-obvious-cause" className={link}>
            AFCI breaker that keeps tripping with no obvious cause
          </Link>{" "}
          explains what it is detecting.
        </p>
      </section>

      <section>
        <h2 id="curves" className="text-xl font-semibold mb-3">B, C and D trip curves (IEC miniature circuit breakers)</h2>
        <p className="text-muted leading-7 mb-4">
          Outside North America, MCBs are made to IEC 60898-1 and labeled with a letter that sets where the magnetic
          trip begins, as a multiple of the rated current, In. A &quot;B16&quot; is a 16 A breaker with a Type B
          curve. The thermal behavior is similar across types; the letter only moves the instant-trip band.
        </p>
        <DataTable
          head={["Curve", "Instant trip at", "16 A example", "Typical use"]}
          rows={[
            ["Type B", "3–5 × In", "48–80 A", "Homes, resistive loads, long cable runs"],
            ["Type C", "5–10 × In", "80–160 A", "Motors, fluorescent and LED lighting banks, commercial"],
            ["Type D", "10–20 × In", "160–320 A", "Transformers, welders, X-ray and large motor inrush"],
          ]}
          mono={[1, 2]}
        />
        <p className="text-muted leading-7 mt-4">
          The trade-off is inrush tolerance against fault sensitivity. A Type B trips reliably even on a long run
          where the wire&apos;s resistance limits fault current, but it can nuisance-trip on a motor start. A Type D
          rides through big inrush but needs a low-impedance circuit to trip quickly on a fault.
        </p>
      </section>

      <section>
        <h2 id="vs-fuse" className="text-xl font-semibold mb-3">Circuit breaker vs. fuse</h2>
        <DataTable
          head={["", "Circuit breaker", "Fuse"]}
          rows={[
            ["After a fault", "Reset the handle", "Replace the fuse"],
            ["How it opens", "Bimetal and coil release a latch", "A metal link melts"],
            ["Speed on a big short", "About one cycle", "Can be faster (current-limiting fuses)"],
            ["Tamper risk", "Low (sized to the panel)", "Oversized fuses easily fitted"],
            ["Extra protection", "GFCI and AFCI versions", "None built in"],
            ["Wear", "Mechanism can fatigue", "No moving parts; replaced each time"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Fuses still protect a lot of equipment, including the multimeter in your toolbox; a meter&apos;s current
          ranges rely on a fast fuse, which is why one blows when the leads are left in the amps jack on a voltage
          source.
        </p>
      </section>

      <section>
        <h2 id="sizing" className="text-xl font-semibold mb-3">Amp rating and wire gauge</h2>
        <p className="text-muted leading-7 mb-4">
          The breaker is sized to the wire, not to the appliance. For copper NM cable in a US home the usual
          pairings are below. A continuous load, one running three hours or more, should stay at or under 80% of
          the breaker rating.
        </p>
        <DataTable
          head={["Copper wire", "Breaker", "80% continuous limit", "Watts at 120 V (continuous)"]}
          rows={[
            ["14 AWG", "15 A", "12 A", "1,440 W"],
            ["12 AWG", "20 A", "16 A", "1,920 W"],
            ["10 AWG", "30 A", "24 A", "2,880 W (or 5,760 W at 240 V)"],
          ]}
          mono={[1, 2, 3]}
        />
        <p className="text-muted leading-7 mt-4">
          The arithmetic: 15 A × 0.8 = 12 A, and 12 A × 120 V = 1,440 W. That is why a 1,500 W heater left running
          on a 15 A circuit with anything else on it is a common cause of trips. Air conditioners and other motor
          loads list a maximum breaker size on the nameplate, which can be larger than the wire&apos;s normal
          pairing because the motor has its own overload protection.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Trips after minutes of use", "Overload (thermal trip)", "Add up wattages; clamp the current", "Move loads to another circuit"],
            ["Trips instantly on switch-on", "Short or ground fault (magnetic trip)", "Unplug everything and reset", "Isolate the device; electrician if wiring"],
            ["Won't reset with nothing plugged in", "Wiring fault or failed breaker", "Reset once; don't force it", "Electrician"],
            ["Breaker warm or buzzing", "Loose connection at bus or terminal", "Look and listen, cover on", "Electrician promptly"],
            ["On, but circuit dead", "Failed contacts or a joint downstream", "Measure outlets; check GFCIs", "Electrician if still dead"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="outlet-check">Check the circuit at an outlet first</StepHeading>
        <p className="text-muted leading-7">
          The safe homeowner test of a breaker is indirect. Switch it fully off and back on, then measure an outlet
          on that circuit with your meter on AC volts: about 120 V means the breaker is passing power; 0 V on every
          outlet points to the breaker or its connections. Prove the meter on a known working outlet before and
          after. Our step-by-step guide to{" "}
          <Link href="/multimeters/how-to-test-an-outlet-with-a-multimeter" className={link}>
            testing an outlet with a multimeter
          </Link>{" "}
          covers the readings.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="load-terminal">Voltage at the load terminal (electrician)</StepHeading>
        <p className="text-muted leading-7">
          With the cover off, an electrician measures from the breaker&apos;s load screw to the neutral bar: about
          120 V with the breaker on and 0 V with it off for a single-pole breaker, and about 240 V across the two
          load screws of a double-pole. Under load, the voltage across the breaker itself, line side to load side,
          should be well under a volt; a higher figure means a poor contact or bus connection that is turning
          current into heat.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="continuity">Continuity test on a removed breaker</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Once a breaker is out of the panel, it can be checked on the bench. Set the meter to resistance or
          continuity, touch one probe to the line clip and the other to the load screw, and switch the handle on
          and off.
        </p>
        <Figure caption={<>Illustrative resistance readings across a healthy removed breaker: handle ON (left) and handle OFF (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="0.1" unit="Ω" mode="Ω  handle ON" />
            <MeterReadout value="OL" unit="Ω" mode="Ω  handle OFF" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="interpret">Read the result, and know its limits</StepHeading>
        <p className="text-muted leading-7 mb-4">
          ON should read close to the meter&apos;s own lead resistance, a fraction of an ohm. OFF should read OL. A
          breaker that reads open when on has burned contacts and is finished; one that shows continuity when off has
          welded contacts and is dangerous. But a pass only proves the contacts open and close. It doesn&apos;t
          prove the breaker trips at the right current, which needs a calibrated trip tester, so a breaker suspected
          of not tripping is simply replaced.
        </p>
        <FlowDiagram
          steps={[
            { label: "Outlet", sub: "≈120 V?" },
            { label: "Load screw", sub: "Electrician" },
            { label: "Remove", sub: "Power off" },
            { label: "Continuity", sub: "ON ≈0 Ω, OFF OL" },
            { label: "Verdict", sub: "Replace if odd" },
          ]}
        />
      </section>

      <section>
        <h2 id="damage" className="text-xl font-semibold mb-3">What damages a breaker, and why one fails without tripping</h2>
        <p className="text-muted leading-7">
          Heat from a loose terminal or a bus clip that has lost tension is the most common killer, followed by
          years of repeated overload trips, contacts pitted by clearing heavy shorts, and corrosion in damp spaces.
          A worn breaker can fail in either direction: tripping at lower currents than it should, or not tripping at
          all. Many circuit faults also never raise the current, so a perfectly good breaker stays on while outlets
          go dead. Those cases, and how to tell them apart safely, are covered in{" "}
          <Link href="/multimeters/can-a-circuit-breaker-fail-without-tripping" className={link}>
            can a circuit breaker fail without tripping
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which meter to use</h2>
        <p className="text-muted leading-7 mb-6">
          A CAT III multimeter covers voltage at outlets and continuity on a removed breaker. A clamp meter answers
          the question a breaker itself is asking: how much current is this circuit really carrying?
        </p>
        <ProductStrip
          title="Meters for breaker and circuit checks"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS multimeter",
              href: "/multimeters/fluke-117-review",
              note: "CAT III 600V and True RMS, with non-contact voltage built in: the household-circuit meter most electricians reach for.",
            },
            {
              name: "Klein Tools MM450",
              image: mm450.image,
              alt: "Klein Tools MM450 multimeter",
              href: "/multimeters/klein-mm400-vs-klein-mm450",
              note: "Slim True RMS meter rated CAT III 600V, with Lead-Alert lights that flag which jacks to use for each function.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "True RMS clamp to 400A AC for checking a circuit's real load against its breaker rating without opening anything.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
