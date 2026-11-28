import Link from "@/components/AppLink";
import { Callout, DataTable, Figure, HowToShell, KeyIdea, ProductStrip, StepHeading } from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "Why a circuit breaker keeps tripping: measure the circuit's actual load current against the breaker's rating, and tell overload from a short or ground fault.";

export const metadata = buildMetadata({
  title: "Why Does a Circuit Breaker Keep Tripping?",
  description,
  path: "/multimeters/why-does-a-circuit-breaker-keep-tripping",
});

const fluke117 = picks.find((p) => p.name === "Fluke 117")!;
const milwaukee = picks.find((p) => p.name === "Milwaukee 2235-20")!;

const link = "text-accent hover:underline";

export default function WhyDoesACircuitBreakerKeepTrippingPage() {
  return (
    <HowToShell
      title="Why Does a Circuit Breaker Keep Tripping?"
      description={description}
      published="2026-10-25"
      path="/multimeters/why-does-a-circuit-breaker-keep-tripping"
      category="multimeters"
      intro={
        <>
          A breaker trips for one of three reasons: the circuit is drawing more current than it&apos;s rated
          for (overload), a line is shorting directly to neutral or another line (short circuit), or current
          is leaking to ground (ground fault, what a GFCI specifically watches for). Measuring the
          circuit&apos;s actual load current with a clamp meter tells you whether it&apos;s a simple overload
          before you go any further. If it&apos;s specifically a GFCI outlet, see{" "}
          <Link href="/multimeters/why-does-my-gfci-outlet-keep-tripping" className="text-accent hover:underline">
            why a GFCI outlet keeps tripping
          </Link>
          ; if it&apos;s tied to one washing machine,{" "}
          <Link href="/multimeters/washing-machine-keeps-tripping-the-breaker" className="text-accent hover:underline">
            washing machine keeps tripping the breaker
          </Link>{" "}
          covers that specific case. Any work inside the panel itself should go to a licensed electrician.
        </>
      }
      aside={{
        image: milwaukee.image,
        alt: "Milwaukee 2235-20 clamp meter",
        caption: (
          <>
            A clamp meter reads the circuit&apos;s real load current without opening anything up. See our{" "}
            <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
              clamp meter buying guide
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "three-reasons", label: "The three reasons a breaker trips" },
        { id: "measure-the-load", label: "Measure the circuit's actual load" },
        { id: "overload-vs-fault", label: "Overload vs. a short or ground fault" },
        { id: "find-what-is-tripping", label: "How to find what is tripping the breaker" },
        { id: "fix-a-tripping-breaker", label: "How to fix a breaker that keeps tripping" },
        { id: "bad-breaker", label: "When the breaker itself has failed" },
        { id: "what-you-can-check-safely", label: "What you can check safely yourself" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "How do I know if it's an overload rather than a fault?",
          a: "An overloaded breaker usually takes a while to trip — minutes, not instantly — and trips consistently once a predictable combination of devices is running. A short circuit or ground fault typically trips the breaker immediately, often the instant a device is plugged in or switched on, with no gradual buildup.",
        },
        {
          q: "Can I just add up the wattage of everything on the circuit to check for overload?",
          a: "Yes, as a useful estimate: add up the rated watts of everything on the circuit, divide by your supply voltage to get amps, and compare against the breaker's rating — but actually measuring with a clamp meter while everything is running is more reliable, since name-plate ratings don't always reflect real-world draw.",
        },
        {
          q: "Is it safe to just keep resetting the breaker and see if it holds?",
          a: "Resetting once to see if it was a one-off nuisance trip is reasonable. A breaker that trips repeatedly, especially quickly or immediately, should not be reset repeatedly — that's a sign of a real fault, and continuing to force it closed risks the condition that's causing it.",
        },
        {
          q: "Why does the breaker only trip when the weather is hot or humid?",
          a: "Heat increases resistance and current draw in many devices (especially anything with a motor, like an AC unit), and breakers themselves can trip slightly more readily when warm since their trip mechanism is often temperature-sensitive by design. A seasonal pattern can be a genuine clue pointing toward a specific appliance or the breaker's own age and condition.",
        },
        {
          q: "When should I call an electrician instead of troubleshooting further myself?",
          a: "Call an electrician for anything requiring you to open the panel, any breaker that trips immediately and repeatedly, any sign of burning smell or scorch marks, or if you're not confident identifying and safely disconnecting the load causing the problem yourself.",
        },
        {
          q: "Why is my circuit breaker tripping with nothing plugged in?",
          a: "If every device on the circuit is unplugged and the lights are off, the remaining load is the wiring itself, so a trip points to a fault in the cable, a box, a switch or a receptacle: a nicked wire touching a grounded box, a loose connection arcing, or moisture in an outdoor box. An AFCI or GFCI breaker may also be faulty. This needs an electrician to locate.",
        },
        {
          q: "What is the difference between a circuit breaker and a fuse?",
          a: "Both open a circuit when current exceeds a safe level to protect the wiring. A fuse does it by melting a metal link and must be replaced afterward. A breaker uses a bimetal strip for overloads and an electromagnet for shorts, and can be reset by flipping the handle. AFCI and GFCI breakers add electronic detection of arcing and ground faults that a plain fuse can't provide.",
        },
        {
          q: "Why does a circuit breaker fail?",
          a: "Breakers are mechanical devices and wear out. Repeated trips, overheating from a loose connection at the terminal or bus, corrosion in damp locations and age all weaken the mechanism. A failed breaker can trip below its rating, feel warm or buzz, refuse to reset, or in the worst case fail to trip at all. Replacement is a job for a licensed electrician.",
        },
      ]}
      next={[
        {
          href: "/multimeters/why-does-my-gfci-outlet-keep-tripping",
          title: "Why Does My GFCI Outlet Keep Tripping?",
          desc: "The ground-fault-specific version of this problem.",
        },
        {
          href: "/multimeters/washing-machine-keeps-tripping-the-breaker",
          title: "Washing Machine Keeps Tripping the Breaker",
          desc: "A common single-appliance cause worth checking first.",
        },
      ]}
    >
      <Callout title="Leave the panel itself to a licensed electrician">
        <ul className="space-y-2 list-disc pl-5">
          <li>Measuring load current at an outlet or with a clamp meter around an accessible cord is reasonable for most people — opening the panel is not, unless you&apos;re qualified.</li>
          <li>Don&apos;t repeatedly force-reset a breaker that trips quickly or immediately; that pattern means a real fault, not a nuisance trip.</li>
          <li>Disconnect suspect devices before testing rather than leaving them running while you investigate.</li>
        </ul>
      </Callout>

      <section>
        <StepHeading n={1} id="three-reasons">The three reasons a breaker trips</StepHeading>
        <DataTable
          head={["Cause", "Typical pattern"]}
          rows={[
            ["Overload", "Trips after a delay, once enough load accumulates on the circuit"],
            ["Short circuit", "Trips instantly, often the moment a specific device is plugged in or switched on"],
            ["Ground fault (GFCI-specific)", "Trips on current leaking to ground, even without an overload present"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={2} id="measure-the-load">Measure the circuit&apos;s actual load</StepHeading>
        <p className="text-muted leading-7">
          Clamp around a single conductor feeding the load while everything normally run on that circuit is
          switched on, and read the current. Clamping a whole power cord reads close to zero, because the
          equal and opposite currents in the hot and neutral wires cancel; plug the device through an AC line
          splitter (an adapter that separates one conductor into a loop for the clamp) instead of cutting or
          opening anything. Compare the total against the breaker&apos;s amperage rating printed on its
          handle.
        </p>
        <div className="mt-6">
          <Figure
            caption={
              <>
                Schematic trip behavior of a typical thermal-magnetic breaker (not to scale). Modest overloads
                heat a bimetal strip and trip after a delay; a short pulls far more current and trips the
                magnetic element almost instantly.
              </>
            }
          >
            <svg viewBox="0 0 340 200" className="w-full h-auto" role="img" aria-label="Schematic time-current curve for a thermal-magnetic circuit breaker: the horizontal axis is current as a multiple of the breaker rating and the vertical axis is time to trip; below the rating the breaker holds indefinitely, between roughly one and a few times the rating the thermal region trips after seconds to minutes, getting faster as current rises, and at very high multiples the magnetic region trips almost instantly">
              <g className="stroke-foreground" strokeWidth="1.4" fill="none">
                <line x1="50" y1="20" x2="50" y2="165" />
                <line x1="50" y1="165" x2="325" y2="165" />
              </g>
              <line x1="95" y1="20" x2="95" y2="165" className="stroke-muted" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M100 22 C 110 70, 140 110, 200 128 L 228 132 L 228 156 L 320 156" className="stroke-accent" strokeWidth="2.2" fill="none" />
              <text x="16" y="94" fontSize="9" className="fill-muted" transform="rotate(-90 16 94)">time to trip</text>
              <text x="188" y="186" fontSize="9" textAnchor="middle" className="fill-muted">current, multiples of the breaker rating</text>
              <text x="95" y="177" fontSize="9" textAnchor="middle" className="fill-foreground">1×</text>
              <text x="228" y="177" fontSize="9" textAnchor="middle" className="fill-foreground">~5–10×</text>
              <text x="60" y="34" fontSize="9" className="fill-muted">holds</text>
              <text x="150" y="70" fontSize="9" className="fill-accent">thermal: overload,</text>
              <text x="150" y="82" fontSize="9" className="fill-accent">minutes to seconds</text>
              <text x="240" y="134" fontSize="9" className="fill-accent">magnetic: short,</text>
              <text x="240" y="146" fontSize="9" className="fill-accent">near-instant</text>
            </svg>
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          A worked example shows where your clamp reading lands on that curve. A common 15 A, 120 V household
          circuit can carry 15 × 120 = 1,800 W before it reaches its rating, and electrical code guidance
          generally limits continuous loads to 80% of the rating, about 12 A or 1,440 W. A 1,500 W space
          heater (12.5 A) plus a 700 W microwave (about 5.8 A) on the same circuit totals roughly 18.3 A,
          about 1.2 times the rating: squarely in the thermal region, which is why that combination trips
          after a few minutes rather than the moment the microwave starts. A breaker that trips the instant a
          device is switched on is sitting at the far right of the curve, and that points to a short.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="overload-vs-fault">Overload vs. a short or ground fault</StepHeading>
        <p className="text-muted leading-7">
          If measured current is close to or exceeds the breaker&apos;s rating, you&apos;ve likely found a
          genuine overload — reduce the load on that circuit or have a higher-capacity circuit installed by
          an electrician. If current measures well within the breaker&apos;s rating but it still trips,
          especially instantly, the problem is more likely a short or ground fault rather than overload, and
          needs an electrician&apos;s inspection.
        </p>
        <div className="mt-4">
          <KeyIdea title="Unplug everything, then add back one at a time">
            If you can&apos;t immediately tell what&apos;s drawing too much, unplug or switch off everything on the
            circuit, reset the breaker, then reconnect devices one at a time until it trips again — that
            identifies the specific culprit directly.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 id="find-what-is-tripping" className="text-xl font-semibold mb-3">How to find what is tripping the breaker</h2>
        <p className="text-muted leading-7 mb-4">
          The breaker only tells you that something on its circuit misbehaved, not what. Finding the culprit is a
          process of elimination, and the timing of the trip is your best clue. Work through these checks in order,
          stopping as soon as one explains the trips.
        </p>
        <ol className="space-y-4 list-decimal pl-5 text-muted leading-7">
          <li>
            <strong className="text-foreground">Map the circuit.</strong> With the breaker off, walk around and note
            which outlets, lights and hardwired appliances are dead. Those are everything the breaker protects, and
            the list often includes something you didn&apos;t expect, such as a bathroom outlet sharing a circuit with
            a bedroom.
          </li>
          <li>
            <strong className="text-foreground">Unplug and switch off everything on it.</strong> Then reset the breaker
            firmly: push the handle fully to OFF first, then back to ON. If it trips immediately with no load at all,
            the fault is in the fixed wiring, a switch, a receptacle or the breaker itself. Stop here and call an
            electrician.
          </li>
          <li>
            <strong className="text-foreground">Add loads back one at a time.</strong> Plug in and switch on each
            device in turn, waiting a minute or two between each. A trip the instant one device switches on points to
            a short or ground fault in that device or its cord. A trip that comes after several devices are running
            points to overload.
          </li>
          <li>
            <strong className="text-foreground">Confirm an overload with numbers.</strong> Clamp the circuit&apos;s
            load as described above, or add up the nameplate amps. If the total is near or over the breaker rating,
            you have your answer.
          </li>
          <li>
            <strong className="text-foreground">Check the breaker type.</strong> AFCI and GFCI breakers have a test
            button and often an indicator that shows why they tripped. They trip on arcing or leakage at currents far
            below the overload rating, so an AFCI that trips with modest load suggests a damaged cord, a loose
            connection or an appliance with a brush motor. See{" "}
            <Link href="/multimeters/why-does-my-afci-breaker-keep-tripping-with-no-obvious-cause" className={link}>
              why an AFCI breaker keeps tripping
            </Link>
            .
          </li>
        </ol>
        <h3 className="text-lg font-semibold mt-6 mb-2">Checking a suspect appliance for a short</h3>
        <p className="text-muted leading-7">
          Once you have a suspect, unplug it and test its cord with a multimeter on the resistance range, with the
          appliance switched on so its internal switch is closed. Measure between the hot and neutral blades: a heater
          or kettle reads a few ohms to tens of ohms, a motor somewhat higher, and a reading near 0 Ω suggests a short.
          Then measure from each blade to the round ground pin: anything other than OL, or at least several megohms,
          means current has a path to the case, which is exactly what trips GFCI and ground-fault protection. Never
          make these measurements on a plugged-in device.
        </p>
      </section>

      <section>
        <h2 id="fix-a-tripping-breaker" className="text-xl font-semibold mb-3">How to fix a breaker that keeps tripping</h2>
        <p className="text-muted leading-7 mb-4">
          The fix depends entirely on the cause you found. Raising the breaker size is never the fix, because the
          breaker rating is set by the wire gauge: as a rule of thumb, 14 AWG copper is protected at 15 A, 12 AWG at
          20 A and 10 AWG at 30 A. A larger breaker on the same wire lets it overheat inside the wall.
        </p>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Trips after minutes with several things on", "Overload", "Clamp reading near or over the rating", "Move loads to another circuit; add a circuit"],
            ["Trips the moment one device turns on", "Short or ground fault in that device", "Ohms test of the unplugged device", "Repair or replace the device"],
            ["Trips with everything unplugged", "Wiring, receptacle or switch fault", "Breaker trips with zero load", "Electrician"],
            ["AFCI trips randomly", "Arcing cord, loose connection, motor brush noise", "Indicator code; move devices around", "Replace cord or device; electrician for wiring"],
            ["Breaker warm, buzzing or trips well below its rating", "Worn breaker or loose terminal", "Clamp shows load well under rating", "Electrician replaces breaker and checks terminal"],
            ["Trips only in rain", "Water in an outdoor box or fixture", "Inspect outdoor covers and gaskets", "Dry out, reseal; electrician if damaged"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Overloaded kitchens and home offices are the most common case. Spreading the heavy loads, such as space
          heaters, microwaves, kettles and window air conditioners, across different circuits often ends the trips
          for good. If you regularly need more power in one room, a dedicated 20 A circuit installed by an
          electrician is the lasting solution.
        </p>
      </section>

      <section>
        <h2 id="bad-breaker" className="text-xl font-semibold mb-3">When the breaker itself has failed</h2>
        <p className="text-muted leading-7 mb-4">
          Breakers do wear out, and a weak breaker trips well below its rating. The tell-tale sign is a clamp reading
          comfortably under the rating, say 9 A on a 15 A breaker, while it keeps tripping, combined with warmth,
          buzzing or a handle that won&apos;t latch. A burned smell or discoloration at the panel means a loose
          connection is overheating and needs attention right away.
        </p>
        <p className="text-muted leading-7">
          Replacing a breaker means working inside a live panel, where the main lugs stay energized even with the
          main breaker off. A licensed electrician will match the replacement to the panel&apos;s listed breaker type
          and the circuit&apos;s wire size, check the bus stab and terminal for heat damage, and torque the
          connection correctly. It&apos;s typically a quick job for a professional, and much safer than a DIY swap.
          If you are unsure whether the panel itself is the problem, our guide to{" "}
          <Link href="/multimeters/why-is-my-breaker-panel-buzzing" className={link}>
            a buzzing breaker panel
          </Link>{" "}
          covers the warning signs.
        </p>
      </section>

      <section>
        <h2 id="what-you-can-check-safely" className="text-xl font-semibold mb-3">What you can check safely yourself</h2>
        <p className="text-muted leading-7">
          Measuring load current at an accessible point, checking what&apos;s plugged into the circuit, and
          inspecting cords and plugs for obvious damage are reasonable DIY checks. Opening the panel,
          testing inside it, or working on any wiring you&apos;re not confident handling safely should go to
          a licensed electrician.
        </p>
        <p className="text-muted leading-7 mt-4">
          The opposite problem, a breaker that stays on while the circuit fails, is covered in{" "}
          <Link href="/multimeters/can-a-circuit-breaker-fail-without-tripping" className={link}>can a circuit breaker fail without tripping</Link>
          .
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which meter to use</h2>
        <p className="text-muted leading-7 mb-6">
          A clamp meter reads the circuit&apos;s real current without opening anything up. See the{" "}
          <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
            clamp meter buying guide
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters in our reviews"
          items={[
            {
              name: "Milwaukee 2235-20",
              image: milwaukee.image,
              alt: "Milwaukee 2235-20 clamp meter",
              href: "/multimeters/milwaukee-2235-20-review",
              note: "AC clamp current up to 400A — reads a circuit's real load directly.",
            },
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 digital multimeter",
              href: "/multimeters/fluke-117-review",
              note: "For voltage checks alongside the current measurement.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
