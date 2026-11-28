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
import { picks } from "../best-multimeters/page";

const description =
  "How to test a dishwasher circulation pump with a multimeter: winding ohms, a must-read-OL ground test, the capacitor check, and pumps you can't judge by ohms.";

export const metadata = buildMetadata({
  title: "How to Test a Dishwasher Circulation Pump",
  description,
  path: "/multimeters/how-to-test-a-dishwasher-circulation-pump-with-a-multimeter",
});

const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const astro = picks.find((p) => p.name === "AstroAI DM6000AR")!;
const mm720 = getAllPicks("multimeters").find((p) => p.name === "Klein Tools MM720")!;

const link = "text-accent hover:underline";

/** Dishwasher water path: sump and filter, circulation pump up to the spray arms, separate drain pump to the drain hose. */
function DishwasherFlowDiagram() {
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Cross-section diagram of a dishwasher's water path. Water collects in the sump at the bottom of the tub, passes through the filter and is drawn into the circulation pump, which pushes it up through the spray arms at the bottom, middle and top of the tub. The water falls back onto the dishes and into the sump to be recirculated. A separate, smaller drain pump beside the sump pumps the dirty water out through the drain hose at the end of each cycle."
    >
      {/* tub */}
      <rect x="40" y="10" width="200" height="150" rx="6" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="140" y="28" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">Tub</text>
      {/* spray arms */}
      <rect x="80" y="40" width="120" height="6" rx="3" className="fill-accent" />
      <rect x="80" y="88" width="120" height="6" rx="3" className="fill-accent" />
      <rect x="80" y="134" width="120" height="6" rx="3" className="fill-accent" />
      <text x="140" y="60" fontSize="9" textAnchor="middle" className="fill-muted">upper spray arm</text>
      <text x="140" y="108" fontSize="9" textAnchor="middle" className="fill-muted">middle spray arm</text>
      <text x="140" y="154" fontSize="9" textAnchor="middle" className="fill-muted">lower spray arm</text>
      {/* supply tube */}
      <path d="M220 170 V43 H200" className="stroke-accent" strokeWidth="3" fill="none" />
      <path d="M220 91 H200" className="stroke-accent" strokeWidth="3" fill="none" />
      <path d="M220 137 H200" className="stroke-accent" strokeWidth="3" fill="none" />
      {/* sump */}
      <rect x="102" y="160" width="76" height="22" rx="4" className="fill-muted" />
      <text x="140" y="175" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-surface">sump, filter</text>
      {/* circulation pump */}
      <rect x="190" y="170" width="70" height="40" rx="8" className="fill-accent" />
      <text x="225" y="187" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-surface">Circulation</text>
      <text x="225" y="200" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-surface">pump</text>
      <path d="M178 182 H190" className="stroke-foreground" strokeWidth="2" fill="none" />
      {/* drain pump */}
      <rect x="40" y="176" width="56" height="34" rx="6" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="68" y="191" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">Drain</text>
      <text x="68" y="203" fontSize="9" fontWeight="700" textAnchor="middle" className="fill-foreground">pump</text>
      <path d="M102 176 H96" className="stroke-foreground" strokeWidth="2" fill="none" />
      <path d="M40 193 H14 V120" className="stroke-foreground" strokeWidth="2" strokeDasharray="3 3" fill="none" />
      <text x="4" y="102" fontSize="9" className="fill-muted">drain</text>
      <text x="4" y="113" fontSize="9" className="fill-muted">hose</text>
      {/* labels */}
      <text x="268" y="80" fontSize="9" className="fill-foreground">wash water</text>
      <text x="268" y="92" fontSize="9" className="fill-foreground">pushed up</text>
      <text x="268" y="104" fontSize="9" className="fill-foreground">to the arms</text>
    </svg>
  );
}

export default function HowToTestADishwasherCirculationPumpWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Dishwasher Circulation Pump With a Multimeter"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-test-a-dishwasher-circulation-pump-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test a dishwasher circulation pump with a multimeter, cut the power, unplug the pump&apos;s connector and
          measure the resistance across its motor terminals: a reading in the range given on your machine&apos;s
          tech sheet (often somewhere around 5–40 Ω for a 120 V wash motor winding) means the winding is intact,
          while OL means it is open and a reading near 0 Ω means it is shorted. Then measure from each terminal to the
          pump&apos;s metal frame or the dishwasher chassis, which must read OL. Those two checks cover the classic
          single-speed pump; if yours has a run capacitor, test that too, and if it is a newer variable-speed
          (brushless) pump, a plain ohms reading can&apos;t prove it good. This guide covers all of it, plus the clogs
          that mimic a dead pump.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 multimeter for testing a dishwasher circulation pump",
        caption: (
          <>
            A meter with resistance and capacitance ranges, like the Fluke 115, covers the winding and capacitor
            checks. See our{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "how-it-works", label: "How the circulation pump works" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "power-off", label: "1. Kill the power" },
        { id: "access", label: "2. Reach the pump" },
        { id: "winding", label: "3. Measure the winding" },
        { id: "ground", label: "4. Test to ground" },
        { id: "capacitor", label: "5. Check the capacitor" },
        { id: "mechanical", label: "6. Check for clogs" },
        { id: "bldc", label: "Variable-speed and heater pumps" },
        { id: "failure-causes", label: "Why pumps fail" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "What should the ohms be on a dishwasher pump?",
          a: "It depends on the motor, so the tech sheet or wiring diagram tucked behind the kick plate is the real answer. As a rough guide, the windings of many 120 V single-speed wash motors read somewhere around 5 to 40 ohms, and small drain pumps often read higher, around 100 to 200 ohms. OL means an open winding; near zero means a short.",
        },
        {
          q: "Can a dishwasher circulation pump get clogged?",
          a: "Yes, and it's one of the most common reasons a dishwasher stops cleaning. Glass shards, fruit seeds, labels and bone fragments get past a dirty or damaged filter and jam the impeller or the food chopper. The motor then hums without spinning or trips its thermal protector. Clean the filter and sump, then turn the impeller by hand before blaming the motor.",
        },
        {
          q: "What causes a dishwasher pump to fail?",
          a: "Debris jamming the impeller, a worn shaft seal letting water into the bearings or motor, worn bearings that make it growl, a failed run capacitor on older single-speed pumps, and overheating from repeated jams. Sometimes the pump is fine and the control board's relay or triac has failed, which is why the voltage and wiring checks matter before buying a pump.",
        },
        {
          q: "How do I know if my dishwasher circulation pump is bad?",
          a: "The machine fills but you don't hear the swish of water hitting the dishes, dishes come out dirty with food still on them, the dishwasher hums without spraying, or it shows an error code for the wash motor. Confirm with the meter: an open or shorted winding, any reading to ground or a seized impeller after cleaning all point at the pump.",
        },
        {
          q: "Why does my dishwasher hum but not wash?",
          a: "A hum with no water movement usually means the motor is getting power but can't turn. The causes are a jammed impeller or chopper, seized bearings, or on single-speed pumps a failed start or run capacitor. Switch off the power, clear the sump, try turning the impeller, and test the capacitor. If the impeller turns freely and the capacitor is good, suspect the motor windings.",
        },
        {
          q: "Is the circulation pump the same as the drain pump?",
          a: "On most modern dishwashers, no. The circulation or wash pump is the larger motor that pushes water up to the spray arms during the wash, and a separate small drain pump empties the tub at the end. Some older machines use one reversible motor for both jobs. The tests are similar, but resistance values differ, so check your machine's tech sheet.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-a-motor-winding-for-a-short-with-a-multimeter",
          title: "How to Check a Motor Winding for a Short",
          desc: "Winding balance and insulation tests for any motor.",
        },
        {
          href: "/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter",
          title: "How to Test a Motor Capacitor",
          desc: "Discharge it safely and compare µF with the rating.",
        },
      ]}
    >
      <Callout title="Mains power and water">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Turn off the dishwasher&apos;s circuit breaker, or unplug it, and confirm it is dead with your meter
            before touching any wiring. Water and 120 V mains together are lethal.
          </li>
          <li>
            Shut off the water supply valve under the sink and keep towels ready; the sump and hoses hold water
            even when the tub looks empty.
          </li>
          <li>
            Live voltage tests at the pump harness during a cycle should only be done by someone experienced with
            mains work. If the dishwasher trips a GFCI or breaker, smells burnt or you aren&apos;t comfortable, call
            an appliance technician.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="how-it-works" className="text-xl font-semibold mb-3">How a dishwasher and its circulation pump work</h2>
        <p className="text-muted leading-7 mb-4">
          A dishwasher doesn&apos;t fill the tub like a sink. It lets in a small amount of water, typically just a
          gallon or two per fill on modern machines, which collects in a sump at the bottom. The circulation pump,
          also called the wash pump or wash motor, draws that water through the filter and pushes it at pressure up a
          supply tube to the spray arms. The jets spin the arms, the water falls back onto the dishes and into the
          sump, and the pump sends it round again for the whole wash phase. A heater warms the water, and at the end
          a separate drain pump empties the tub.
        </p>
        <p className="text-muted leading-7">
          Because the same small volume is reused again and again, a pump that runs slowly, sucks air or
          doesn&apos;t run at all shows up immediately as dirty dishes. Older and budget machines often use a
          single-speed induction motor, sometimes with a run capacitor. Many newer machines use variable-speed
          brushless pumps driven by the control board, and some integrate the heater into the pump housing.
        </p>
        <Figure caption={<>The wash water loop: sump, filter, circulation pump, spray arms and back. The drain pump only runs to empty the tub.</>}>
          <DishwasherFlowDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Fills, then silence, dishes dirty", "Open winding or no power to pump", "Winding ohms (step 3)", "Replace the pump or check the board output"],
            ["Hums but no spray", "Jammed impeller or failed capacitor", "Turn impeller by hand, test µF", "Clear debris or replace the capacitor"],
            ["Trips the GFCI or breaker on wash", "Winding leaking to ground", "Terminal-to-frame test must read OL", "Replace the pump"],
            ["Loud grinding or growl", "Worn bearings or debris in chopper", "Inspect impeller and shaft play", "Clean or replace the pump"],
            ["Pump tests fine but won't run", "Control board relay, wiring or door switch", "Wiring diagram and supply check", "Appliance technician"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="power-off">Kill the power and the water</StepHeading>
        <p className="text-muted leading-7">
          Switch off the dishwasher&apos;s breaker or unplug the cord, then confirm it is dead: at the junction box
          behind the kick plate, set the meter to AC volts and check across the supply wires and from each to ground.
          You should see 0 V. Close the water supply valve. While the kick plate is off, look for the tech sheet,
          usually a folded paper tucked inside the lower panel. It holds the wiring diagram and often the expected
          resistance of each component, which beats any generic figure.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="access">Reach the pump and its connector</StepHeading>
        <p className="text-muted leading-7">
          On most machines the circulation pump sits under the tub, in the middle, attached to the sump. You can
          usually reach its connector from the front once the kick plate and lower access panel are off; on some
          models you need to slide the dishwasher out and lay it on its back on a towel. Photograph the wiring before
          unplugging anything. Unplug the pump&apos;s connector so you measure the motor alone, not the harness and
          control board in parallel with it.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="winding">Measure the winding resistance</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Set the meter to the 200 Ω range or auto-ohms, touch the probes together and note the lead resistance, then
          measure across the motor terminals. A two-wire single-speed pump has one reading. A pump with a capacitor
          usually has three terminals (common, run and start); measure all three pairs. The two smaller readings
          should add up to the largest, because the largest is the run and start windings in series. As a rough guide,
          many 120 V wash motor windings read somewhere around 5–40 Ω, but the tech sheet value wins.
        </p>
        <Figure caption={<>Illustrative readings across a single-speed pump&apos;s motor terminals: an intact winding (left) and an open winding (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="14.8" unit="Ω" mode="Ω  winding, good" />
            <MeterReadout value="OL" unit="Ω" mode="Ω  winding, open" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          An OL reading can also mean the motor&apos;s built-in thermal protector has tripped after a jam or a long
          hot run. Let the pump cool for 30–60 minutes and measure again before condemning it. A reading far below the
          others, or near 0 Ω, suggests shorted turns; the comparison method in our guide to{" "}
          <Link href="/multimeters/how-to-check-a-motor-winding-for-a-short-with-a-multimeter" className={link}>
            checking a motor winding for a short
          </Link>{" "}
          explains how to read an imbalance.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="ground">Test each terminal to ground</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Put one probe on a motor terminal and the other on bare metal: the pump&apos;s frame, a mounting bolt or
          the chassis ground screw. Use the highest ohms range. The meter must read OL on every terminal. Any number at
          all, even a few megohms, means water or burnt insulation is leaking current to the frame, and that is what
          makes a dishwasher trip a GFCI as soon as the wash starts.
        </p>
        <p className="text-muted leading-7 mb-4">
          The arithmetic shows why even high resistances matter. A GFCI trips at about 5 mA of leakage (the UL range is
          4–6 mA). At 120 V, the leakage through an insulation resistance R is I = 120 ÷ R, so a GFCI trips once R falls
          to about 120 ÷ 0.005 = 24,000 Ω. A pump reading 100 kΩ to ground leaks 1.2 mA, not enough to trip yet but
          clearly failing.
        </p>
        <Figure caption={<>Leakage current at 120 V for different terminal-to-frame resistances. The bars use a log scale; a GFCI trips at about 5 mA.</>}>
          <BarChart
            log
            items={[
              { label: "10 MΩ", value: 0.012, display: "0.012 mA" },
              { label: "1 MΩ", value: 0.12, display: "0.12 mA" },
              { label: "100 kΩ", value: 1.2, display: "1.2 mA" },
              { label: "24 kΩ (trip point)", value: 5, display: "5 mA", highlight: true },
            ]}
          />
        </Figure>
        <KeyIdea title="Two numbers decide most pumps">
          Winding resistance in range and OL to ground means the motor&apos;s electrical side is sound. If it still
          won&apos;t pump, the cause is mechanical or upstream in the control board and wiring.
        </KeyIdea>
      </section>

      <section>
        <StepHeading n={5} id="capacitor">Check the run capacitor on single-speed pumps</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Some single-speed wash motors use a small run capacitor, often mounted on the pump or nearby, marked in µF.
          A weak capacitor leaves the motor humming without starting. Discharge it first by shorting its terminals
          through a resistor of a few kilohms, then disconnect it and measure on the capacitance range. Most run
          capacitors are rated ±5% or ±10%; a 10 µF ±10% part should read between 9 and 11 µF. The full method is in
          our guide to{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            testing a motor capacitor with a multimeter
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={6} id="mechanical">Check for clogs, the impeller and the chopper</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Pull the filter and clean the sump; many pump complaints end here. With the power still off, reach into the
          sump opening (or remove the pump cover per the service manual) and turn the impeller with a finger or a
          plastic tool. It should spin freely with a slight magnetic notchiness on some motors, not grind or lock.
          Some machines have a chopper blade ahead of the pump that can trap glass. Look for chipped impeller vanes, a
          wobbly shaft or water stains under the pump, which point at a leaking seal.
        </p>
        <Figure caption={<>The pump test in order. Stop as soon as you find the fault.</>}>
          <FlowDiagram
            steps={[
              { label: "Power off", sub: "Verify 0 V" },
              { label: "Winding", sub: "Ohms in range" },
              { label: "To ground", sub: "Must be OL" },
              { label: "Capacitor", sub: "Within ±10%" },
              { label: "Impeller", sub: "Spins freely" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="bldc" className="text-xl font-semibold mb-3">Variable-speed and heater pumps on newer dishwashers</h2>
        <p className="text-muted leading-7 mb-4">
          Many current dishwashers use a brushless DC (BLDC) circulation pump. The control board drives its three
          motor phases electronically and varies the speed through the cycle. You can measure between each pair of
          phase terminals and expect three similar, low readings, and you can still do the ground test, but matching
          readings don&apos;t prove the pump works, because its speed and the board&apos;s drive electronics are part
          of the system. These machines usually report pump faults through an error code, and the service manual&apos;s
          test mode can run the pump directly. That&apos;s the better diagnostic.
        </p>
        <p className="text-muted leading-7">
          Some designs build the water heater into the pump housing. The heater element is tested like any other:
          resistance follows R = V² ÷ P, so an illustrative 1,000 W element on 120 V should read about 120² ÷ 1,000 =
          14.4 Ω, and it must also read OL to ground. The same reasoning appears in our guide to{" "}
          <Link href="/multimeters/how-to-test-a-washing-machine-heating-element-with-a-multimeter" className={link}>
            testing a washing machine heating element
          </Link>
          . A failed heater in an integrated pump usually means replacing the whole assembly.
        </p>
      </section>

      <section>
        <h2 id="failure-causes" className="text-xl font-semibold mb-3">Why circulation pumps fail</h2>
        <p className="text-muted leading-7 mb-4">
          Debris is the leading cause. A neglected filter lets seeds, labels and glass reach the impeller, which jams
          it, overheats the motor and wears the shaft seal. Once the seal leaks, water reaches the bearings or the
          windings, leading to growling, ground leakage or an open winding. Run capacitors age and lose capacitance.
          Hard-water scale and detergent residue can also stiffen the impeller. Cleaning the filter every month or
          so, scraping plates and running a cleaning cycle now and then prevent most of these failures.
        </p>
        <p className="text-muted leading-7">
          If your dishwasher trips a breaker instead of a GFCI, the general approach in{" "}
          <Link href="/multimeters/washing-machine-keeps-tripping-the-breaker" className={link}>
            our guide to an appliance that keeps tripping the breaker
          </Link>{" "}
          applies here too.
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which multimeter to use for dishwasher pumps</h2>
        <p className="text-muted leading-7 mb-6">
          You need a resistance range down to a few ohms, a high-ohms range for the ground test, a capacitance range
          for run capacitors and a voltage rating suited to 120 V appliance circuits. These picks cover all four.
        </p>
        <ProductStrip
          title="Meters for appliance motor tests"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS digital multimeter",
              href: "/multimeters/fluke-115-review",
              note: "True RMS, CAT III 600V, with capacitance and frequency for run capacitors and motor checks.",
            },
            {
              name: "Klein Tools MM720",
              image: mm720.image,
              alt: "Klein Tools MM720 True RMS multimeter",
              href: "/multimeters/best-multimeter-for-electricians#klein-tools-mm720",
              note: "60 MΩ resistance for ground-leak checks, capacitance to 6,000 µF and LoZ for ghost voltages.",
            },
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR True RMS digital multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "Affordable True RMS, 6,000-count meter with auto and manual ranging for winding and ground tests.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
