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
  "How to test an outlet with a multimeter: confirm it is live, check polarity, spot an open neutral or ground, and trace dead or intermittent outlets.";

export const metadata = buildMetadata({
  title: "How to Test an Outlet With a Multimeter",
  description,
  path: "/multimeters/how-to-test-an-outlet-with-a-multimeter",
});

const fluke117 = picks.find((p) => p.name === "Fluke 117")!;
const mm450 = picks.find((p) => p.name === "Klein Tools MM450")!;
const km200s = picks.find((p) => p.name === "KAIWEETS KM200s")!;

const link = "text-accent hover:underline";

/** Daisy-chained outlets: one loose backstab connection kills every outlet after it while the breaker stays on. */
function OutletChainDiagram() {
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of one 15 amp branch circuit feeding four outlets in a chain. The breaker is on and outlets 1 and 2 read 120 volts. At outlet 2 the wire to the next box leaves through a loose backstab connection marked with a red X, so outlets 3 and 4 downstream read 0 volts even though the breaker has not tripped."
    >
      {/* breaker */}
      <rect x="8" y="70" width="44" height="60" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <text x="30" y="96" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">15 A</text>
      <text x="30" y="110" fontSize="9" textAnchor="middle" className="fill-muted">ON</text>
      <text x="30" y="148" fontSize="9" textAnchor="middle" className="fill-muted">breaker</text>
      {/* cable runs */}
      <g fill="none" strokeWidth="2.2">
        <path d="M52 100 H78" className="stroke-foreground" />
        <path d="M120 100 H148" className="stroke-foreground" />
        <path d="M190 100 H218" className="stroke-foreground" strokeDasharray="5 4" />
        <path d="M260 100 H288" className="stroke-foreground" strokeDasharray="5 4" />
      </g>
      {/* outlets */}
      {[78, 148, 218, 288].map((x, i) => (
        <g key={x}>
          <rect x={x} y="72" width="42" height="56" rx="7" className="fill-surface stroke-foreground" strokeWidth="1.8" />
          <rect x={x + 12} y="86" width="4" height="14" rx="1" className="fill-foreground" />
          <rect x={x + 26} y="85" width="6" height="16" rx="1" className="fill-foreground" />
          <circle cx={x + 21} cy="114" r="4" className="fill-foreground" />
          <text x={x + 21} y="64" fontSize="9" textAnchor="middle" className="fill-muted">{`Outlet ${i + 1}`}</text>
          <text
            x={x + 21}
            y="146"
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            className={i < 2 ? "fill-accent" : "fill-foreground"}
          >
            {i < 2 ? "120 V" : "0 V"}
          </text>
        </g>
      ))}
      {/* fault */}
      <g className="stroke-accent" strokeWidth="2.5" strokeLinecap="round">
        <path d="M196 92 L210 108" />
        <path d="M210 92 L196 108" />
      </g>
      <text x="203" y="30" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-accent">loose backstab</text>
      <path d="M203 34 V86" className="stroke-accent" strokeWidth="1" strokeDasharray="2 2" fill="none" />
      <text x="170" y="176" fontSize="9" textAnchor="middle" className="fill-muted">Power stops at the bad joint; the breaker</text>
      <text x="170" y="190" fontSize="9" textAnchor="middle" className="fill-muted">sees no overcurrent, so it never trips.</text>
    </svg>
  );
}

export default function HowToTestAnOutletWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test an Outlet With a Multimeter: Live, Dead, Polarity and Open Faults"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-test-an-outlet-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test an outlet with a multimeter, set the meter to AC volts, put one probe in the short (hot) slot and
          the other in the tall (neutral) slot: a working US outlet reads about 120 V, and anything close to 0 V
          means no power is reaching it. Then take two more readings, hot to the round ground hole and neutral to
          ground, because those three numbers together tell you whether the outlet is live, wired backwards, or
          missing its neutral or ground. This guide turns those readings into a diagnosis, covers the cases that
          confuse people (a string of dead outlets with no tripped breaker, an outlet that works only some of the
          time, a light that is dead while the outlets work) and finishes with 240 V outlets.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 multimeter for testing a wall outlet",
        caption: (
          <>
            An electrician&apos;s meter like the Fluke 117 adds non-contact voltage and a low-impedance mode, both
            useful at outlets. See our{" "}
            <Link href="/multimeters/fluke-117-review" className={link}>
              Fluke 117 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "anatomy", label: "What each slot should read" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "prove", label: "1. Set up and prove the meter" },
        { id: "live", label: "2. Is the outlet live?" },
        { id: "polarity", label: "3. Polarity test" },
        { id: "ground", label: "4. Quick ground check" },
        { id: "open", label: "5. Find an open outlet" },
        { id: "intermittent", label: "6. Load and wiggle test" },
        { id: "several-dead", label: "Several outlets dead" },
        { id: "light", label: "Outlets work, light does not" },
        { id: "240v", label: "Testing 240 V outlets" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "How do you test if an outlet is live or powered?",
          a: "Set a multimeter to AC volts and insert the probes into the short and tall slots. Around 120 V means it is live; near 0 V means it is dead. Confirm the meter on a known working outlet first and again afterward, so a blown fuse or bad lead can't fool you into calling a live outlet dead. A plug-in lamp you know works is a reasonable backup check.",
        },
        {
          q: "What causes multiple outlets to stop working?",
          a: "Outlets on one circuit are usually chained, so a single failed connection stops power to every outlet after it. The usual culprits are a loose push-in (backstab) terminal, a burned wire nut, or a tripped GFCI outlet somewhere upstream, often in a bathroom, garage or outdoors. Check and reset every GFCI and breaker first, then look at the last working outlet in the chain.",
        },
        {
          q: "Why do my outlets work but my light does not?",
          a: "Lights and outlets are often on different circuits, so the light's breaker may be off or its switch, bulb or fixture may have failed. If they share a circuit, a loose connection in the switch box or ceiling box can kill the light alone. Try a known good bulb, check the breaker, then have the switch tested with the power off.",
        },
        {
          q: "Why would an outlet work intermittently?",
          a: "Intermittent outlets nearly always have a loose or worn connection: a backstab terminal that has lost its grip, a loose screw, a worn receptacle whose contacts no longer hold a plug, or a failing wire nut upstream. Heat makes it worse, so the outlet often fails under a heavy load. Look for scorch marks, warmth or a burning smell and stop using it until it is repaired.",
        },
        {
          q: "What does it mean if an outlet reads 60 volts or a strange number?",
          a: "A reading well under 110 V on a 120 V outlet, especially one that changes, usually points to a floating conductor: an open neutral, a broken hot that the meter picks up by induction, or a high-resistance connection. A 10 MΩ meter can show ghost voltage on an open wire. Retest with a low-impedance (LoZ) mode or a plug-in lamp, then repair the connection.",
        },
        {
          q: "Is it safe to test an outlet with a multimeter?",
          a: "It is a routine check if your meter is rated CAT II or CAT III for 300 V or more, the leads are undamaged and in the V and COM jacks, and you hold the probes by their insulated grips. Never test with the leads in the amps jack, which shorts the outlet. If you see scorching, smell burning or feel heat, stop and call an electrician.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter",
          title: "Check an Outlet for Ground",
          desc: "True ground vs. bootleg ground, with a load test.",
        },
        {
          href: "/multimeters/how-to-test-a-gfci-outlet-that-wont-reset",
          title: "Test a GFCI That Won't Reset",
          desc: "LINE vs. LOAD, missing power and when to replace it.",
        },
      ]}
    >
      <Callout title="Live 120 V work: rules before the probes go in">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Use a meter rated at least CAT II 300 V (CAT III 600 V is better), with leads in the V and COM jacks.
            Leads left in the 10 A jack create a dead short across the outlet.
          </li>
          <li>Hold the probes behind their finger guards, and keep one hand away from metal plates and pipes.</li>
          <li>
            Scorch marks, a cracked face, a hot cover plate or a burning smell mean stop using the outlet and call a
            licensed electrician. Opening the box and rewiring are jobs for a de-energized circuit, or for a pro.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="anatomy" className="text-xl font-semibold mb-3">What each slot should read</h2>
        <p className="text-muted leading-7 mb-4">
          A standard US duplex outlet (NEMA 5-15R) has three openings. The short slot connects to the hot wire,
          normally black, on the brass screw. The tall slot connects to the neutral, normally white, on the silver
          screw. The round or D-shaped hole is the equipment ground, bare or green, on the green screw. Current
          normally flows out on hot and back on neutral; ground carries current only during a fault.
        </p>
        <p className="text-muted leading-7 mb-4">
          Utilities in the US aim to deliver 120 V within ANSI C84.1 Range A, which is 114–126 V at the service
          entrance. At an outlet a few volts lower is normal, because the branch wiring drops some voltage, and the
          National Electrical Code&apos;s informational note suggests keeping that branch drop to about 3%, or
          3.6 V on a 120 V circuit. So 115–125 V with nothing plugged in is a healthy result, and a reading that
          sinks more than a few volts when you plug in a heater is a clue worth chasing.
        </p>
        <DataTable
          head={["Condition", "Hot to neutral", "Hot to ground", "Neutral to ground"]}
          rows={[
            ["Correct wiring", "≈120 V", "≈120 V", "0–2 V"],
            ["Reversed polarity", "≈120 V", "≈0 V (short slot)", "≈120 V (tall slot)"],
            ["Open hot (dead outlet)", "≈0 V", "≈0 V", "≈0 V"],
            ["Open neutral", "0 V to erratic", "≈120 V", "erratic, can approach 120 V"],
            ["Open ground", "≈120 V", "0 V or erratic ghost", "0 V or erratic"],
            ["High-resistance joint", "≈120 V idle, sags under load", "≈120 V", "rises under load"],
          ]}
          mono={[1, 2, 3]}
        />
        <p className="text-muted leading-7 mt-4">
          &quot;Erratic&quot; means a reading that wanders or depends on what else is plugged in. A standard
          multimeter has an input impedance of about 10 MΩ, so it can display tens of volts on a wire that is
          connected to nothing, picked up from a live wire running beside it. Our article on{" "}
          <Link href="/multimeters/why-does-my-multimeter-show-voltage-when-measuring-a-disconnected-circuit" className={link}>
            voltage on a disconnected circuit
          </Link>{" "}
          explains that effect.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["One outlet dead, breaker on", "Tripped GFCI upstream or loose terminal", "Hot to neutral reads 0 V; press RESET on GFCIs", "Reset; else electrician repairs the joint"],
            ["Several outlets in a row dead", "Failed backstab or wire nut at the last working outlet", "Find the last live outlet in the chain", "Move wires to screw terminals (power off) or electrician"],
            ["Outlet works only sometimes", "Loose or worn connection, worn contacts", "Load and wiggle test (step 6)", "Replace receptacle; electrician if wiring is heat-damaged"],
            ["Reading of 30–90 V that wanders", "Open neutral or open hot with ghost voltage", "Compare all three readings; LoZ or lamp test", "Electrician to find the open conductor"],
            ["Short slot to ground reads 0 V", "Hot and neutral reversed", "Polarity test (step 3)", "Swap conductors with the power off"],
            ["Outlets fine, ceiling light dead", "Separate circuit, bulb, switch or fixture", "Known good bulb; check its breaker", "Electrician to test switch and box"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="prove">Set up and prove the meter</StepHeading>
        <p className="text-muted leading-7">
          Turn the dial to AC volts (V with a wavy line) on a range of 200 V or more, or auto. Plug the black lead
          into COM and the red into V. Measure an outlet you know works, such as the one the fridge is on, and
          confirm about 120 V. This prove-test-prove routine matters because a blown internal fuse, a broken lead
          or the wrong dial position all show 0 V, which is exactly what a dead outlet shows. You&apos;ll repeat the
          known-good reading at the end.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="live">Is the outlet live? Hot to neutral</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Insert the red probe into the short slot and the black probe into the tall slot, pushing until the tips
          touch the contacts inside, which sit about 10–15 mm deep. Probe tips that are too short may only touch
          the plastic face. Read and note the voltage, then test the other half of the duplex outlet too: on many
          kitchen and switched-outlet circuits the two halves are fed separately, and one half can be dead or
          controlled by a wall switch.
        </p>
        <Figure caption={<>Illustrative hot-to-neutral readings: a healthy outlet (left) and a dead one (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="121.4" unit="V" mode="AC V  H to N, live" />
            <MeterReadout value="0.2" unit="V" mode="AC V  H to N, dead" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          About 120 V means the outlet has power. Near 0 V means it doesn&apos;t, and the next stops are the
          breaker panel and any GFCI outlets in the house. A low but steady figure such as 108 V with nothing
          plugged in suggests a supply or service problem worth logging; our guide to{" "}
          <Link href="/multimeters/how-to-check-for-voltage-fluctuations-in-your-home" className={link}>
            checking for voltage fluctuations in your home
          </Link>{" "}
          shows how to tell a utility issue from a house wiring issue.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="polarity">Polarity test: is hot on the short slot?</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Reversed polarity means the hot and neutral wires are on the wrong screws. The outlet still powers things,
          so nobody notices, but a lamp&apos;s screw shell and a toaster&apos;s switch end up on the hot side, and
          the shell of a bulb becomes live even with the lamp switched off. Put the black probe in the ground hole
          and the red probe in the short slot: you should see about 120 V. Move the red probe to the tall slot: you
          should see 0–2 V. If the tall slot reads 120 V to ground, the outlet is reversed.
        </p>
        <p className="text-muted leading-7">
          The fix is to swap the two conductors at the receptacle with the breaker off and the circuit proven dead:
          white to silver, black to brass. If the polarity is wrong at several outlets, the swap is upstream, and
          an electrician should trace it rather than you flipping each outlet.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="ground">Quick ground check</StepHeading>
        <p className="text-muted leading-7">
          Hot to ground should read about the same as hot to neutral, within a volt or two, and neutral to ground
          should be near zero with nothing plugged in. If hot to ground reads 0 V or a drifting figure, the ground
          hole is not connected, which is common in older homes where a three-prong outlet was fitted to two-wire
          cable. A correct-looking reading can still hide a bootleg ground, a jumper from neutral to the ground
          screw. The full method, including the load test that exposes a bootleg ground, is in{" "}
          <Link href="/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter" className={link}>
            how to check an outlet for ground with a multimeter
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={5} id="open">Find an open outlet: which conductor is missing?</StepHeading>
        <p className="text-muted leading-7 mb-4">
          An &quot;open&quot; outlet has lost one of its three connections somewhere between it and the panel. Read
          all three pairs and match them to the table above. An open hot shows zeros everywhere, because nothing is
          feeding the outlet. An open neutral is the tricky one: hot to ground still reads 120 V, but hot to neutral
          collapses or wanders, because the neutral slot is floating. If something else on the same circuit is
          plugged in and switched on, it can pull the floating neutral up toward the hot through its own load, so
          neutral to ground may read close to 120 V. That is a shock risk, because a wire you expect to be at
          ground potential isn&apos;t.
        </p>
        <KeyIdea title="Three readings beat one">
          Hot to neutral alone can only say &quot;power&quot; or &quot;no power.&quot; Adding hot to ground and
          neutral to ground tells you which wire is missing, which is what tells the electrician where to look.
        </KeyIdea>
      </section>

      <section>
        <StepHeading n={6} id="intermittent">Load and wiggle test for an intermittent outlet</StepHeading>
        <p className="text-muted leading-7 mb-4">
          A loose connection can pass the voltage test with nothing plugged in, because a meter draws almost no
          current. Plug a known load into the other half of the duplex, such as a 1,500 W heater on its high setting
          (1,500 ÷ 120 ≈ 12.5 A), and read hot to neutral again. On a sound circuit the drop is a few volts. Here is
          the arithmetic for a 50 ft run: 14 AWG copper is about 2.5 Ω per 1,000 ft, the round trip is 100 ft, so
          the wire resistance is about 0.25 Ω and the drop at 12.5 A is about 3.1 V. On 12 AWG (about 1.6 Ω per
          1,000 ft) it is about 2.0 V. A connection with just 0.5 Ω of extra resistance adds 6.25 V on top and
          dissipates 12.5² × 0.5 ≈ 78 W inside the box, which is why loose joints get hot.
        </p>
        <Figure caption={<>Voltage drop at 12.5 A on a 50 ft branch circuit, wire only, versus the 3% guideline and a worn connection (worked figures, not measurements).</>}>
          <BarChart
            items={[
              { label: "12 AWG run", value: 2.0, display: "≈2.0 V" },
              { label: "14 AWG run", value: 3.1, display: "≈3.1 V" },
              { label: "3% guideline", value: 3.6, display: "3.6 V", highlight: true },
              { label: "14 AWG + 0.5 Ω joint", value: 9.4, display: "≈9.4 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          While the load runs, watch the meter and gently push the plug and the cover plate. A reading that jumps,
          or a load that cuts out, confirms a loose connection. Switch the load off as soon as you see it; a
          connection that arcs or heats under load is a fire risk. If a plug falls out of the outlet on its own, the
          receptacle contacts are worn and the outlet needs replacing. Our guide to an{" "}
          <Link href="/multimeters/why-is-my-outlet-hot-with-nothing-plugged-in" className={link}>
            outlet that is hot with nothing plugged in
          </Link>{" "}
          covers heat-related faults in more depth.
        </p>
      </section>

      <section>
        <h2 id="several-dead" className="text-xl font-semibold mb-3">When several outlets are dead but no breaker tripped</h2>
        <p className="text-muted leading-7 mb-4">
          Most branch circuits feed outlets in a chain: the cable goes from the panel to the first box, and each
          outlet passes power on to the next, often through its push-in backstab holes. When one of those joints
          fails, every outlet downstream goes dead, yet the breaker has nothing to trip on, because a broken
          connection stops current rather than increasing it.
        </p>
        <Figure caption={<>One failed joint stops power to everything after it on the chain. The last outlet that still reads 120 V, or the first dead one, is where to look.</>}>
          <OutletChainDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          Work through it in order. First, press TEST and RESET on every GFCI outlet in the house, including the
          garage, bathrooms, basement and outdoor outlets, because one GFCI protects every outlet wired to its LOAD
          terminals and those may be in a different room. If a GFCI won&apos;t reset, see{" "}
          <Link href="/multimeters/how-to-test-a-gfci-outlet-that-wont-reset" className={link}>
            how to test a GFCI outlet that won&apos;t reset
          </Link>
          . Second, switch each breaker on that circuit fully off and then on; a tripped breaker can sit in a middle
          position that looks on. Third, measure every outlet in the room and mark which are live. The fault is
          almost always inside the last live box or the first dead one. With the circuit off and proven dead, the
          usual repair is to move the wires from the backstab holes to the screw terminals or join them with a
          pigtail; if you&apos;re not comfortable doing that, it is a short job for an electrician.
        </p>
        <FlowDiagram
          steps={[
            { label: "GFCIs", sub: "Test and reset all" },
            { label: "Breakers", sub: "Off, then on" },
            { label: "Map", sub: "Live vs. dead" },
            { label: "Locate", sub: "Last live box" },
            { label: "Repair", sub: "Power off, or pro" },
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If half the house is dead rather than one room, the cause is usually at the service, not an outlet; see{" "}
          <Link href="/multimeters/why-does-half-my-house-have-no-power-but-the-breakers-look-fine" className={link}>
            why half a house can lose power while the breakers look fine
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="light" className="text-xl font-semibold mb-3">When the outlets work but the light does not</h2>
        <p className="text-muted leading-7">
          A dead light in a room with working outlets usually is not an outlet problem at all. Lighting is often on
          its own 15 A circuit, so check its breaker first. Then swap in a bulb you know works; LED bulbs fail too,
          and some dimmers won&apos;t drive certain LEDs. If the light still doesn&apos;t come on, the fault is in
          the switch, the fixture or a joint in one of those boxes, all of which mean opening a box with the power
          off. Also check whether one half of an outlet is controlled by a wall switch: in many bedrooms the
          &quot;light&quot; is a lamp plugged into a switched outlet, and the half that reads 0 V is simply
          switched off.
        </p>
      </section>

      <section>
        <h2 id="240v" className="text-xl font-semibold mb-3">Testing 240 V outlets for dryers, ranges and EV chargers</h2>
        <p className="text-muted leading-7 mb-4">
          A US 240 V outlet takes two hot legs that are 180 degrees apart, plus a neutral on four-wire types and a
          ground. A NEMA 14-30 (dryer) or 14-50 (range, EV charger) should read about 240 V between the two hot
          slots, about 120 V from each hot to neutral, and about 120 V from each hot to ground. A NEMA 6-20 or 6-50
          has no neutral, so you&apos;ll see about 240 V hot to hot and 120 V from each hot to ground. ANSI Range A
          for a 240 V service is 228–252 V.
        </p>
        <DataTable
          head={["Outlet", "Hot to hot", "Each hot to neutral", "Each hot to ground"]}
          rows={[
            ["NEMA 14-30 / 14-50", "≈240 V", "≈120 V", "≈120 V"],
            ["NEMA 10-30 (older dryer)", "≈240 V", "≈120 V", "no ground pin"],
            ["NEMA 6-20 / 6-50", "≈240 V", "no neutral pin", "≈120 V"],
          ]}
          mono={[1, 2, 3]}
        />
        <p className="text-muted leading-7 mt-4">
          If hot to hot reads about 120 V instead of 240 V, one leg is missing, often because one half of the
          two-pole breaker has failed internally or a lug is loose. These outlets carry 30–50 A, the contacts sit
          deeper and the energy available in a fault is high, so treat any abnormal reading here as a call to an
          electrician rather than something to open up yourself.
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which multimeter to use for outlet testing</h2>
        <p className="text-muted leading-7 mb-6">
          Any digital multimeter that reads AC volts will test an outlet, but a few features make the job safer and
          less ambiguous: a CAT III rating for work near the panel, a low-impedance mode that drains ghost voltage
          off a floating neutral or ground, and probes long enough to reach the contacts inside the slots.
        </p>
        <ProductStrip
          title="Meters for outlet testing"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS electrician's multimeter",
              href: "/multimeters/fluke-117-review",
              note: "True RMS, CAT III 600V and built-in non-contact voltage detection, with the LoZ mode that separates a real open neutral from ghost voltage.",
            },
            {
              name: "Klein Tools MM450",
              image: mm450.image,
              alt: "Klein Tools MM450 True RMS multimeter",
              href: "/multimeters/klein-mm400-vs-klein-mm450",
              note: "Slim True RMS meter rated CAT III 600V, with Lead-Alert lights that show which jacks the leads belong in, a guard against the amps-jack mistake.",
            },
            {
              name: "KAIWEETS KM200s",
              image: km200s.image,
              alt: "KAIWEETS KM200s True RMS digital multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Budget True RMS meter with NCV and a backlight. Its CAT II 600V rating suits outlet checks, not service-panel work.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
