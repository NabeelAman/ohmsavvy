import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  CircuitDiagram,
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
  "How to test a battery with a multimeter: one voltage chart for AA, 9V, coin, 18650, 12V lead-acid and LiFePO4, a load test, battery amps and runtime math.";

export const metadata = buildMetadata({
  title: "How to Test a Battery With a Multimeter",
  description,
  path: "/multimeters/how-to-test-a-battery-with-a-multimeter",
});

const astro = picks.find((p) => p.name === "AstroAI DM6000AR")!;
const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const km200s = picks.find((p) => p.name === "KAIWEETS KM200s")!;

const link = "text-accent hover:underline";

/** Wrong vs right: the amps input placed straight across a battery (a short) versus in series with a load. */
function AmpsWrongRightDiagram() {
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Two circuits side by side. Left, marked wrong: a multimeter set to amps is connected directly across a battery's terminals with nothing else in the loop, so the meter's tiny shunt resistance short-circuits the battery and the fuse blows or the leads arc. Right, marked right: the battery, a lamp load and the meter form one loop in series, so the load limits the current and the meter reads what the lamp draws."
    >
      {/* divider */}
      <path d="M170 10 V190" className="stroke-foreground" strokeWidth="1" strokeDasharray="4 4" />

      {/* LEFT: wrong */}
      <text x="85" y="20" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-accent">WRONG: amps across</text>
      <g className="stroke-foreground" strokeWidth="1.8" fill="none">
        <path d="M30 60 V140" />
        <path d="M18 92 H42 M23 104 H37" />
        <path d="M30 60 H130 V85" />
        <path d="M30 140 H130 V125" />
      </g>
      <circle cx="130" cy="105" r="20" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="130" y="109" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-accent">A</text>
      <text x="12" y="80" fontSize="9" className="fill-muted">+</text>
      <text x="48" y="118" fontSize="9" className="fill-foreground">battery</text>
      <text x="85" y="160" fontSize="9" textAnchor="middle" className="fill-foreground">shunt ≈ 0.01 Ω, no load</text>
      <text x="85" y="174" fontSize="9" textAnchor="middle" className="fill-accent">= short circuit</text>
      <text x="85" y="188" fontSize="9" textAnchor="middle" className="fill-muted">fuse blows or leads arc</text>

      {/* RIGHT: right */}
      <text x="255" y="20" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">RIGHT: amps in series</text>
      <g className="stroke-foreground" strokeWidth="1.8" fill="none">
        <path d="M195 60 V140" />
        <path d="M183 92 H207 M188 104 H202" />
        <path d="M195 60 H300 V82" />
        <path d="M300 118 V140 H275" />
        <path d="M235 140 H195" />
      </g>
      {/* lamp */}
      <circle cx="300" cy="100" r="16" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <path d="M289 89 L311 111 M311 89 L289 111" className="stroke-foreground" strokeWidth="1.4" />
      <text x="300" y="76" fontSize="9" textAnchor="middle" className="fill-foreground">load</text>
      {/* meter */}
      <circle cx="255" cy="140" r="18" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="255" y="144" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-accent">A</text>
      <text x="177" y="80" fontSize="9" className="fill-muted">+</text>
      <text x="212" y="118" fontSize="9" className="fill-foreground">battery</text>
      <text x="255" y="174" fontSize="9" textAnchor="middle" className="fill-foreground">load limits the current</text>
      <text x="255" y="188" fontSize="9" textAnchor="middle" className="fill-muted">meter reads what it draws</text>
    </svg>
  );
}

export default function HowToTestABatteryWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Battery With a Multimeter (Any Type, With Voltage Chart)"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-test-a-battery-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test a battery with a multimeter, set the dial to DC volts, touch the red probe to the positive terminal
          and the black probe to the negative, and compare the reading with the fresh and empty voltages for that
          chemistry: a new 1.5 V alkaline AA reads about 1.6 V, a charged 12 V car battery about 12.6 V, a full
          18650 about 4.2 V. Because a no-load reading flatters a tired battery, the confirming test repeats the
          measurement with a small load connected and looks at how far the voltage sags. This page is the hub for
          every common battery: one master voltage chart, the load-test arithmetic, what &quot;battery amps&quot;
          really means, why a multimeter can&apos;t read cold cranking amps, and how to work out runtime from amp-hours.
        </>
      }
      aside={{
        image: astro.image,
        alt: "AstroAI DM6000AR digital multimeter used for battery voltage tests",
        caption: (
          <>
            A 6,000-count meter like the AstroAI DM6000AR shows hundredths of a volt on a 12 V battery, enough to
            place it on a state-of-charge chart. See our{" "}
            <Link href="/multimeters/astroai-dm6000ar-review" className={link}>
              AstroAI DM6000AR review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "voltage-chart", label: "Master battery voltage chart" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "identify", label: "1. Identify the chemistry" },
        { id: "set-up", label: "2. Set up the meter" },
        { id: "no-load", label: "3. Read the no-load voltage" },
        { id: "load-test", label: "4. Test under load" },
        { id: "verdict", label: "5. Work out the verdict" },
        { id: "battery-amps", label: "Battery amps: what not to do" },
        { id: "cca", label: "Why a meter can't read CCA" },
        { id: "amp-hours", label: "Amp-hours and runtime" },
        { id: "how-long", label: "How long batteries last" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "How do I test a battery with a multimeter?",
          a: "Set the meter to DC volts, put the black lead in COM and the red lead in the V jack, then touch red to positive and black to negative. Compare the reading with the fresh and empty figures for that chemistry. For a sure verdict, repeat the reading with a small load resistor connected and see whether the voltage holds up or collapses.",
        },
        {
          q: "Can I measure battery amps by putting the meter across the terminals?",
          a: "No. On the amps setting a multimeter is close to a short circuit, so placing it straight across a battery dumps as much current as the battery can deliver through the meter. Small cells may just get hot or blow the fuse; a car battery can arc, melt probe tips or burst the fuse. Measure current in series with a load instead.",
        },
        {
          q: "Can a multimeter test cold cranking amps?",
          a: "Not directly. Cold cranking amps is a rating for how many amps a 12 V battery delivers at 0 °F for 30 seconds while staying at or above 7.2 V, which needs a heavy load or a conductance tester to estimate. A multimeter can do the next best thing: watch the voltage while the engine cranks and check it stays above about 9.6 V.",
        },
        {
          q: "What's the difference between amp-hours and amperage?",
          a: "Amperage is the rate current flows at any instant, measured in amps. Amp-hours is a capacity: how many amps a battery can supply for how many hours. A 100 Ah battery could in theory supply 5 A for 20 hours or 20 A for 5 hours, although real usable capacity falls at high currents, in the cold, and with lead-acid depth-of-discharge limits.",
        },
        {
          q: "How long can a battery last?",
          a: "It depends on the chemistry and the job. Alkaline AA cells typically keep most of their charge for 5 to 10 years on the shelf, lithium AA cells up to about 20 years. Car batteries usually last 3 to 5 years, less in hot climates. Rechargeable lithium-ion cells are commonly rated for a few hundred to over a thousand full cycles before capacity drops noticeably.",
        },
        {
          q: "Could a bad battery stop the alternator from charging?",
          a: "A battery with a shorted cell or a very high internal resistance can make a healthy alternator look faulty: the voltage stays low, the warning light may come on and the alternator runs hot trying to feed it. Test the battery first, with the engine off and after a full charge. If it fails a load or conductance test, replace it before condemning the alternator.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-test-a-car-battery-with-a-multimeter",
          title: "How to Test a Car Battery",
          desc: "Surface charge, resting voltage, cranking and charging tests step by step.",
        },
        {
          href: "/multimeters/how-to-test-aa-batteries-with-a-multimeter",
          title: "How to Test AA Batteries",
          desc: "Alkaline, NiMH and lithium AA voltage tables and a 10 Ω load test.",
        },
        {
          href: "/multimeters/how-to-measure-milliamps-with-a-multimeter",
          title: "How to Measure Milliamps",
          desc: "Put the meter in series and read what a circuit really draws.",
        },
      ]}
    >
      <Callout title="Battery safety before you probe">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Never connect the meter&apos;s amps input directly across any battery. It is a near short circuit; on a
            12 V car battery it can arc and burn the probes.
          </li>
          <li>
            Lead-acid batteries vent hydrogen, especially while charging. Keep sparks and flames away, wear eye
            protection and remove metal rings and watch straps before working near the terminals.
          </li>
          <li>
            Don&apos;t test swollen, leaking, punctured or hot lithium cells. Move them outdoors onto a non-flammable
            surface if you can do so safely. If a battery smokes or catches fire, leave the area and call 911.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="voltage-chart" className="text-xl font-semibold mb-3">Master battery voltage chart</h2>
        <p className="text-muted leading-7 mb-4">
          Every battery chemistry has its own voltage window, so the first job is matching the number on the meter to
          the right row. The figures below are typical resting (no-load) voltages at room temperature, rounded from
          makers&apos; datasheets and common industry charts. Brands differ by a few hundredths of a volt, cold lowers
          every reading, and the &quot;about half&quot; column is only meaningful for chemistries whose voltage slopes
          as they discharge.
        </p>
        <DataTable
          head={["Battery", "Nominal", "Full / fresh", "About half", "Replace or recharge below"]}
          rows={[
            ["Alkaline AA, AAA, C, D", "1.5 V", "1.55–1.65 V", "about 1.35 V", "about 1.2 V"],
            ["Alkaline 9 V", "9 V", "9.3–9.6 V", "about 8.1 V", "about 7.2–7.5 V"],
            ["Lithium AA/AAA (Li-FeS₂)", "1.5 V", "1.7–1.8 V", "flat, about 1.7 V", "under about 1.6 V"],
            ["NiMH AA/AAA", "1.2 V", "1.35–1.45 V off charge", "about 1.25 V", "about 1.1 V"],
            ["Lithium coin (CR2032)", "3.0 V", "3.0–3.3 V", "flat, about 3.0 V", "about 2.8 V (loaded)"],
            ["Li-ion 18650 / pouch", "3.6–3.7 V", "4.1–4.2 V", "about 3.7–3.8 V", "about 3.3 V (2.5 V is damage)"],
            ["12 V flooded lead-acid", "12 V", "12.6–12.7 V", "about 12.2 V", "about 12.4 V for storage"],
            ["12 V AGM lead-acid", "12 V", "12.8–13.0 V", "about 12.3 V", "about 12.4 V for storage"],
            ["12.8 V LiFePO4", "12.8 V", "13.3–13.4 V rested", "about 13.1–13.2 V", "about 12.8 V (near 10%)"],
          ]}
          mono={[1, 2, 3, 4]}
        />
        <p className="text-muted leading-7 mt-4">
          Two rows need care. Lithium primary, coin and LiFePO4 cells hold an almost flat voltage for most of their
          capacity and then fall off a cliff, so a reading in the middle band says little about how much is left; the
          load test is what reveals them. Lead-acid is the opposite: its resting voltage tracks state of charge closely
          (12.4 V is roughly 75%, 12.0 V roughly 25%), but only after the battery has rested several hours so the
          surface charge has gone. For the size-by-size detail, use the dedicated guides for{" "}
          <Link href="/multimeters/how-to-test-aa-batteries-with-a-multimeter" className={link}>
            AA batteries
          </Link>
          ,{" "}
          <Link href="/multimeters/how-to-check-a-9v-battery-with-a-multimeter-under-load" className={link}>
            9 V batteries under load
          </Link>
          ,{" "}
          <Link href="/multimeters/how-to-test-a-coin-cell-battery-with-a-multimeter" className={link}>
            coin cells
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-check-18650-battery-health-with-a-multimeter" className={link}>
            18650 cells
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Battery reads full but the device dies", "High internal resistance; voltage collapses under load", "Load test (step 4) and compare the sag", "Replace the battery"],
            ["Meter shows a minus sign", "Probes reversed on the terminals", "Swap the probes; the number stays the same", "Nothing wrong with the battery"],
            ["Car clicks but won't crank", "Low charge, weak battery or bad cable connection", "Resting voltage, then cranking voltage", "Charge and retest; parts store load test"],
            ["Meter shows 0 or the fuse blew", "Red lead was in the A jack across the battery", "Check the lead position and the meter fuse", "Move red to V; replace fuse with the exact type"],
            ["Rechargeable won't hold a charge", "Worn cell, or a lithium pack cut off by its BMS", "Voltage off charge, then after 24 h rest", "Replace the cell or pack; don't force-charge"],
            ["12 V battery reads 10.5 V at rest", "Shorted cell (lead-acid)", "Charge fully; it won't pass about 12.4 V", "Replace the battery"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="identify">Identify the chemistry and the nominal voltage</StepHeading>
        <p className="text-muted leading-7">
          Read the label before you read the meter. &quot;1.5 V&quot; on an AA could mean alkaline or lithium, and
          &quot;1.2 V&quot; means NiMH, so a reading of 1.30 V is a half-used alkaline but a healthy NiMH. On
          rechargeable packs look for the cell chemistry and the nominal voltage (a &quot;20 V max&quot; drill pack
          is 18 V nominal, five Li-ion cells in series). On 12 V batteries, note whether it is flooded, AGM, EFB or
          LiFePO4, because each has a different full-charge voltage.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="set-up">Set up the meter for DC volts</StepHeading>
        <p className="text-muted leading-7">
          Plug the black lead into COM and the red lead into the jack marked V (usually shared with Ω). Turn the dial to
          DC volts, shown as V with a straight line or V⎓. On an autoranging meter that is all; on a manual-range meter
          choose the first range above the battery voltage: 2 V for a single cell, 20 V for a 9 V or 12 V battery,
          200 V for a 48 V pack. Check the red lead is not in the A or mA jack from your last job. That single habit
          prevents the most common battery-testing accident.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="no-load">Read the no-load voltage</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Touch red to positive and black to negative and hold them steady for two seconds. If the display shows a
          minus sign, the probes are reversed; the magnitude is still correct. Write the number down to two decimal
          places. For a lead-acid or lithium battery that has just come off a charger, wait: lead-acid needs about
          4–12 hours (or a brief load such as headlights on for a minute) to shed surface charge, and lithium cells
          settle by a few hundredths of a volt within an hour.
        </p>
        <Figure caption={<>Illustrative readings from one used alkaline AA: no load (left) and with a 10 Ω resistor across it (right).</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="1.46" unit="V" mode="DC V  no load" />
            <MeterReadout value="1.21" unit="V" mode="DC V  10 Ω load" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="load-test">Test under load with a resistor</StepHeading>
        <p className="text-muted leading-7 mb-4">
          A no-load reading draws only microamps from the battery, so it can&apos;t see internal resistance. Connect
          a resistor across the terminals and read the voltage again after about three seconds. Choose the resistor
          so the current is in the same region as the device&apos;s real draw, using Ohm&apos;s law, I = V ÷ R, and
          check its power rating with P = V² ÷ R. Pick a resistor rated for at least twice that power, because a
          resistor at its full rating runs hot enough to burn fingers.
        </p>
        <DataTable
          head={["Battery", "Load resistor", "Current (I = V ÷ R)", "Power (V² ÷ R)", "Resistor rating to buy"]}
          rows={[
            ["AA / AAA alkaline, 1.5 V", "10 Ω", "1.5 ÷ 10 = 150 mA", "0.225 W", "0.5 W or more"],
            ["9 V alkaline", "470 Ω", "9 ÷ 470 ≈ 19 mA", "0.17 W", "0.5 W"],
            ["CR2032, 3 V", "1 kΩ", "3 ÷ 1,000 = 3 mA", "0.009 W", "0.25 W"],
            ["18650 at 4.2 V", "10 Ω", "4.2 ÷ 10 = 420 mA", "1.76 W", "5 W wirewound"],
            ["12 V lead-acid", "Use the starter or headlights", "Tens to hundreds of amps", "Too much for a resistor", "Cranking test or load tester"],
          ]}
          mono={[1, 2, 3]}
        />
        <p className="text-muted leading-7 mt-4">
          Keep the load on only long enough for the reading to settle. An 18650 feeding 10 Ω dissipates about 1.8 W,
          and the resistor will be too hot to touch within a minute. For 12 V batteries a resistor is the wrong tool;
          the step-by-step method in{" "}
          <Link href="/multimeters/how-to-test-a-12v-battery-under-load" className={link}>
            how to test a 12V battery under load
          </Link>{" "}
          uses the starter motor or a proper tester instead.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="verdict">Work out the verdict from the sag</StepHeading>
        <p className="text-muted leading-7 mb-4">
          The size of the drop tells you the battery&apos;s internal resistance: R = (V no-load − V loaded) ÷ I. In the
          illustrative AA above, 1.46 V fell to 1.21 V on 10 Ω. The current at 1.21 V is 1.21 ÷ 10 = 0.121 A, so R ≈
          0.25 ÷ 0.121 ≈ 2.1 Ω. Fresh alkaline AA cells are typically a few tenths of an ohm, so this cell is well
          worn: fine for a wall clock, poor for a camera flash. Use the chart&apos;s &quot;replace&quot; column on the
          loaded voltage, not the no-load one, when the device draws heavy current.
        </p>
        <Figure caption={<>The battery test from label to verdict, for any chemistry.</>}>
          <FlowDiagram
            steps={[
              { label: "Label", sub: "Chemistry, nominal V" },
              { label: "DC volts", sub: "Red in V, not A" },
              { label: "No load", sub: "Compare to chart" },
              { label: "Load", sub: "Resistor, 3 s" },
              { label: "Sag", sub: "R = ΔV ÷ I" },
            ]}
          />
        </Figure>
        <KeyIdea title="Voltage shows charge; sag shows health">
          The no-load reading tells you roughly how full a battery is. How far the voltage falls under a known load
          tells you whether it can still deliver current. A battery has to pass both.
        </KeyIdea>
      </section>

      <section>
        <h2 id="battery-amps" className="text-xl font-semibold mb-3">Battery amps: never put the meter straight across</h2>
        <p className="text-muted leading-7 mb-4">
          People search for &quot;how to measure battery amps&quot; expecting a reading like voltage. A battery
          doesn&apos;t have an amps figure sitting at its terminals; current only exists when something is connected,
          and the load decides how much flows. On the amps setting, the meter becomes a tiny resistor called a shunt,
          typically around 0.01 Ω on the 10 A input. Put that straight across a battery and the meter itself is the
          load, a near dead short.
        </p>
        <p className="text-muted leading-7 mb-4">
          The arithmetic is brutal. With a 12.6 V car battery, the shunt plus test leads add up to roughly 0.1 Ω, so
          I ≈ 12.6 ÷ 0.1 ≈ 126 A, more than ten times the meter&apos;s 10 A rating. A good meter&apos;s fuse blows; a
          poor one, or one with an unfused 10 A input, can arc at the probe tips, pit the battery post or melt the
          leads. Even an AA can push a few amps into a short and get hot. If you have done it and the meter now reads
          nothing on current, check the fuse.
        </p>
        <Figure caption={<>Left: the amps input across a battery is a short circuit. Right: in series with a load, the meter reads the current the load draws.</>}>
          <AmpsWrongRightDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          The correct way to measure current is in series. Disconnect one side of the circuit, move the red lead to
          the A jack (start on 10 A when you don&apos;t know the current, then step down to mA if the reading is small),
          and let the meter complete the loop between the battery and the device. Measured this way, a flashlight
          with an incandescent bulb might draw several hundred milliamps and a sleeping gadget only microamps. For
          small currents see{" "}
          <Link href="/multimeters/how-to-measure-milliamps-with-a-multimeter" className={link}>
            how to measure milliamps
          </Link>
          ; for a car battery that drains overnight, the series method is laid out in{" "}
          <Link href="/multimeters/how-to-measure-parasitic-battery-drain" className={link}>
            measuring parasitic battery drain
          </Link>
          , and a DC clamp meter avoids breaking the circuit at all.
        </p>
        <Figure caption={<>The meter in series between the battery and the load, the only safe way to read current.</>}>
          <CircuitDiagram mode="series" meter="A" source="Battery" load="Device" note="Start on 10 A, then step down" />
        </Figure>
      </section>

      <section>
        <h2 id="cca" className="text-xl font-semibold mb-3">Why a multimeter can&apos;t measure cold cranking amps</h2>
        <p className="text-muted leading-7 mb-4">
          Cold cranking amps (CCA) is a rating, not a live quantity. Under the SAE J537 definition, it is the current a
          new, fully charged 12 V battery can deliver at 0 °F (−18 °C) for 30 seconds while staying at or above 7.2 V.
          A 600 CCA battery is supposed to deliver 600 A under those conditions. No handheld multimeter can source or
          safely measure that current, so any guide that claims to read CCA with a multimeter is guessing.
        </p>
        <p className="text-muted leading-7 mb-4">
          There are two honest ways to check it. A conductance tester (the handheld unit most parts stores use) sends
          a small AC signal through the battery, measures its conductance and estimates available CCA against the rating
          you enter. A carbon-pile load tester applies half the rated CCA for 15 seconds; a healthy battery at about
          70 °F should hold at or above about 9.6 V. The multimeter version of that test uses the starter as the load:
          watch the voltage while someone cranks the engine, and treat a dip below about 9.6–10 V as a weak battery
          worth a store test. The full procedure is in{" "}
          <Link href="/multimeters/how-to-test-a-car-battery-with-a-multimeter" className={link}>
            how to test a car battery with a multimeter
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="amp-hours" className="text-xl font-semibold mb-3">Amp-hours vs amperage, and runtime arithmetic</h2>
        <p className="text-muted leading-7 mb-4">
          Amperage is a rate: how much current flows right now. Amp-hours (Ah), or milliamp-hours (mAh) for small
          cells, is a capacity: current multiplied by time. The basic runtime estimate is hours = usable Ah ÷ load in
          amps. The word that matters is &quot;usable&quot;. Flooded and AGM lead-acid batteries last longest if you
          only take about half their capacity, while LiFePO4 is commonly cycled to 80–90%. Capacity also shrinks at
          high current (the Peukert effect, strongest in lead-acid and alkaline cells) and in the cold.
        </p>
        <DataTable
          head={["Battery", "Rated capacity", "Usable (typical)", "Load", "Estimated runtime"]}
          rows={[
            ["12 V flooded lead-acid", "100 Ah", "50 Ah (50%)", "5 A", "50 ÷ 5 = 10 h"],
            ["12.8 V LiFePO4", "100 Ah", "90 Ah (90%)", "5 A", "90 ÷ 5 = 18 h"],
            ["AA alkaline", "about 2,500 mAh at light load", "most of it", "25 mA clock-radio", "2,500 ÷ 25 = 100 h"],
            ["AA NiMH", "2,000 mAh", "about 1,800 mAh", "500 mA toy motor", "1,800 ÷ 500 ≈ 3.6 h"],
            ["18650 Li-ion", "3,000 mAh", "about 2,700 mAh", "1 A flashlight", "2,700 ÷ 1,000 ≈ 2.7 h"],
          ]}
          mono={[1, 2, 3, 4]}
        />
        <p className="text-muted leading-7 mt-4 mb-4">
          These are estimates with the arithmetic shown, not test results. An alkaline AA that gives about 2,500 mAh
          to a clock can give well under half of that to a high-drain device, which is why NiMH often outlasts alkaline
          in cameras and toys. To get the real load figure for your own device, measure its current in series as
          described above, then divide.
        </p>
        <Figure caption={<>Estimated runtime of a 100 Ah LiFePO4 battery with about 90 Ah usable, at different loads (hours = 90 ÷ amps).</>}>
          <BarChart
            items={[
              { label: "2 A", value: 45, display: "45 h" },
              { label: "5 A", value: 18, display: "18 h", highlight: true },
              { label: "10 A", value: 9, display: "9 h" },
              { label: "20 A", value: 4.5, display: "4.5 h" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="how-long" className="text-xl font-semibold mb-3">How long batteries last, in storage and in service</h2>
        <p className="text-muted leading-7">
          Shelf life and service life are different numbers. Alkaline cells lose a few percent of capacity a year and
          are typically rated for 5–10 years in storage; lithium AA cells claim up to about 20 years. Standard NiMH
          cells self-discharge noticeably within weeks, while low-self-discharge types keep most of their charge for
          a year. In service, car batteries usually last 3–5 years, with heat shortening that more than cold. Li-ion
          and LiFePO4 are rated in cycles: commonly a few hundred to about a thousand for consumer Li-ion and several
          thousand for LiFePO4 before capacity falls to around 80%. A multimeter can&apos;t read age, but a rising sag
          on the same load test, repeated every few months, is the clearest sign a rechargeable is wearing out.
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which multimeter to use for battery testing</h2>
        <p className="text-muted leading-7 mb-6">
          Any digital meter reads battery voltage accurately enough to sort good from flat. What helps is resolution
          (hundredths of a volt matter on lead-acid and Li-ion), a current input with a proper fuse if you plan to
          measure what a device draws, and sturdy leads with clips so you can hold a load resistor in place.
        </p>
        <ProductStrip
          title="Meters for battery testing"
          items={[
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR True RMS digital multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "6,000-count resolution with both auto and manual ranging, so small sags under load show clearly. Budget price for a hobby bench.",
            },
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS digital multimeter",
              href: "/multimeters/fluke-115-review",
              note: "True RMS and CAT III 600V with 6 A and 10 A current ranges, AC or DC, for reading what heavier loads draw. No mA or µA ranges.",
            },
            {
              name: "KAIWEETS KM200s",
              image: km200s.image,
              alt: "KAIWEETS KM200s auto-ranging digital multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Auto-ranging, True RMS and backlit at a budget price, fine for household battery checks. CAT II 600V, so not a panel meter.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
