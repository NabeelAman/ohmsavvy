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
  "How to use a clamp meter: read amps through the jaw, volts with the test leads, then work out watts, kWh and cost for a kettle, TV or Christmas lights.";

export const metadata = buildMetadata({
  title: "How to Use a Clamp Meter: Amps, Volts and Watts",
  description,
  path: "/multimeters/how-to-use-a-clamp-meter",
});

const milwaukee = picks.find((p) => p.name === "Milwaukee 2235-20")!;
const fluke323 = picks.find((p) => p.name === "Fluke 323")!;
const ht208d = getAllPicks("multimeters").find((p) => p.name === "KAIWEETS HT208D")!;

const link = "text-accent hover:underline";

/** Cross-section of a clamp jaw: the conductor is a one-turn primary, the coil is the secondary, and a Hall sensor sits in the gap of AC/DC clamps. */
function ClampSensorDiagram() {
  return (
    <svg
      viewBox="0 0 340 210"
      className="w-full h-auto"
      role="img"
      aria-label="Cross-section of a clamp meter jaw. A single wire passes through the center of a ring-shaped iron core. Circular field lines from the current loop around the core. On the left, a coil of wire wound on the core forms the secondary of a current transformer, which senses AC only. On the right, a Hall-effect sensor sits in a small gap in the core and senses both AC and DC fields. Labels show that the wire acts as a one-turn primary."
    >
      {/* core ring */}
      <circle cx="150" cy="105" r="72" fill="none" className="stroke-foreground" strokeWidth="14" />
      {/* gap for Hall sensor */}
      <rect x="216" y="96" width="14" height="18" className="fill-surface" />
      <rect x="218" y="99" width="10" height="12" rx="1" className="fill-accent" />
      {/* field lines */}
      <circle cx="150" cy="105" r="48" fill="none" className="stroke-accent" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="150" cy="105" r="30" fill="none" className="stroke-accent" strokeWidth="1.2" strokeDasharray="4 4" />
      {/* conductor */}
      <circle cx="150" cy="105" r="13" className="fill-surface stroke-foreground" strokeWidth="2" />
      <text x="150" y="109" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">I</text>
      {/* coil on left side */}
      <g className="stroke-accent" strokeWidth="2" fill="none">
        <path d="M70 80 h24" />
        <path d="M68 92 h24" />
        <path d="M67 104 h24" />
        <path d="M68 116 h24" />
        <path d="M70 128 h24" />
      </g>
      <text x="8" y="66" fontSize="9" fontWeight="700" className="fill-foreground">CT coil</text>
      <text x="8" y="78" fontSize="9" className="fill-muted">(AC only)</text>
      {/* labels */}
      <text x="240" y="92" fontSize="9" fontWeight="700" className="fill-foreground">Hall sensor</text>
      <text x="240" y="104" fontSize="9" className="fill-muted">in core gap</text>
      <text x="240" y="116" fontSize="9" className="fill-muted">(AC + DC)</text>
      <text x="150" y="196" fontSize="9" textAnchor="middle" className="fill-muted">one wire through the jaw = a one-turn primary</text>
      <text x="150" y="22" fontSize="9" textAnchor="middle" className="fill-muted">iron jaw concentrates the magnetic field</text>
    </svg>
  );
}

export default function HowToUseAClampMeterPage() {
  return (
    <HowToShell
      title="How to Use a Clamp Meter: Current, Voltage, Watts and Running Cost"
      description={description}
      published="2026-11-28"
      path="/multimeters/how-to-use-a-clamp-meter"
      category="multimeters"
      intro={
        <>
          To use a clamp meter, turn the dial to the quantity you want, open the jaw around one single wire for
          current, and read the display; for voltage, plug the test leads into the V and COM jacks and touch them
          across the circuit, because the jaw cannot read voltage at all. Multiply the volts by the amps and you
          have a close estimate of an appliance&apos;s power, which turns into kilowatt-hours and dollars with two
          more lines of arithmetic. This guide covers what the meter is sensing, how to handle low currents and
          three-phase loads, and worked energy figures for a hair dryer, kettle, TV, toaster oven, phone charger
          and a string of Christmas lights.
        </>
      }
      aside={{
        image: milwaukee.image,
        alt: "Milwaukee 2235-20 True RMS AC clamp meter with a 1-inch jaw",
        caption: (
          <>
            A clamp meter reads current without opening the circuit. See our{" "}
            <Link href="/multimeters/milwaukee-2235-20-review" className={link}>
              Milwaukee 2235-20 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-it-does", label: "What a clamp meter does" },
        { id: "sensors", label: "How it senses current" },
        { id: "problems", label: "Common problems and fixes" },
        { id: "set-up", label: "1. Pick the function" },
        { id: "measure-current", label: "2. Clamp one conductor" },
        { id: "measure-voltage", label: "3. Measure voltage with the leads" },
        { id: "low-current", label: "4. Read small currents" },
        { id: "power", label: "5. Work out watts and cost" },
        { id: "appliances", label: "Appliance current and cost table" },
        { id: "christmas-lights", label: "Christmas lights: LED vs incandescent" },
        { id: "three-phase", label: "Three-phase and transformer checks" },
        { id: "which-meter", label: "Which clamp meter to use" },
      ]}
      faq={[
        {
          q: "Can a clamp meter measure AC and DC voltage?",
          a: "Most can, through the test leads rather than the jaw. Plug the leads into V and COM, select V AC or V DC, and probe the circuit like a multimeter. Voltage is a difference between two points, so it needs two contacts. What varies between models is DC current: an AC-only clamp such as the Fluke 323 reads DC volts but not DC amps, while a Hall-effect clamp reads both.",
        },
        {
          q: "Can I use a clamp meter on a car?",
          a: "Only if it measures DC current. A car runs on 12 V DC, so an AC-only clamp reads zero on the battery cable however much current flows. A Hall-effect AC/DC clamp can read starter draw, alternator output and, with a fine low range, parasitic drain. Zero the meter with the DC zero button before clamping, and clamp the one negative cable, not the whole harness.",
        },
        {
          q: "Do clamp meters have Bluetooth?",
          a: "Some do. The Fluke 902 FC, for example, sends readings to a phone app through Fluke Connect, which lets you watch a reading from outside a cabinet or log it over time. Many lower-cost clamps have no wireless link at all. If remote viewing or logging matters to you, check the maker's spec sheet for the exact app and phone support before buying.",
        },
        {
          q: "Why does my clamp meter read zero on an extension cord?",
          a: "The jaw is around both the hot and the neutral wire. They carry the same current in opposite directions, so their magnetic fields cancel and the meter sees almost nothing. Clamp only one conductor: separate them in a junction box, or plug the appliance into a line splitter, which brings the hot wire out into its own loop.",
        },
        {
          q: "How accurate is a clamp meter at low current?",
          a: "Less accurate than at higher current, because accuracy specs include a fixed number of counts. On a 400 A clamp a fraction of an amp is near the bottom of the range, so a 0.3 A load may show only one or two significant digits. Loop the wire through the jaw several times and divide, or use a multimeter in series for milliamps.",
        },
        {
          q: "What is the difference between a clamp meter and a multimeter?",
          a: "A multimeter measures current by being placed in series, so you must open the circuit, and its amps input is usually limited to 10 A. A clamp meter reads current from the magnetic field, so you never break the circuit and it handles hundreds of amps. Multimeters usually have finer resolution for volts, ohms and small currents.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter",
          title: "How to Measure AC Current With a Clamp Meter",
          desc: "The detailed AC amps procedure: jaw position, jaw size and inrush.",
        },
        {
          href: "/multimeters/clamp-meter-buying-guide",
          title: "Clamp Meter Buying Guide",
          desc: "AC-only vs AC/DC, jaw size, CAT rating and the features worth paying for.",
        },
        {
          href: "/multimeters/how-to-use-a-clamp-meter-on-a-car-battery",
          title: "How to Use a Clamp Meter on a Car Battery",
          desc: "DC clamping for starter draw, charging current and parasitic drain.",
        },
      ]}
    >
      <Callout title="Safety before you clamp">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Clamping is non-contact, but you still reach into live panels and junction boxes. Use a meter rated at
            least CAT III 600V for building wiring, keep fingers behind the jaw&apos;s tactile barrier, and never
            clamp a bare, uninsulated conductor above 30 V unless the meter is rated for it.
          </li>
          <li>
            Don&apos;t remove panel covers if you aren&apos;t trained to work near live bus bars. A line splitter at
            the outlet gives you the same reading with nothing exposed.
          </li>
          <li>
            Burning smell, buzzing breakers or a hot cord mean stop and call a licensed electrician. For smoke or
            fire, leave and call 911.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="what-it-does" className="text-xl font-semibold mb-3">What a clamp meter does</h2>
        <p className="text-muted leading-7 mb-4">
          A clamp meter is a multimeter built around a hinged jaw. The jaw reads current. The test-lead jacks
          handle everything that needs contact: AC and DC voltage, resistance, continuity and, on many models,
          capacitance, frequency and temperature. Its selling point is that it reads tens or hundreds of amps
          without you cutting a wire or routing the current through a 10 A fuse, which is why electricians and
          HVAC technicians carry one for load checks on breakers, motors and feeders.
        </p>
        <p className="text-muted leading-7">
          The trade-off is resolution. A meter that reads 400 A full scale is not built to read 25 mA precisely.
          For milliamp work you still want a multimeter in series, and for voltage you rely on the leads exactly as
          you would with a handheld DMM. If you are new to the leads and dial, our guide on{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>{" "}
          covers the basics that carry straight over.
        </p>
      </section>

      <section>
        <h2 id="sensors" className="text-xl font-semibold mb-3">How it senses current: one sensor or two</h2>
        <p className="text-muted leading-7 mb-4">
          Current in a wire makes a circular magnetic field whose strength rises with the current. The jaw is an
          iron ring that gathers that field. What sits in the ring decides what the meter can read. An AC-only
          clamp uses a current transformer: a coil wound on the core forms the secondary, and the wire through the
          jaw is a one-turn primary. A changing field induces a proportional current in the coil, but a steady DC
          field induces nothing, so a transformer clamp is blind to DC.
        </p>
        <Figure caption={<>Inside the jaw: a current-transformer coil senses AC only; a Hall-effect element in a gap in the core senses AC and DC.</>}>
          <ClampSensorDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          An AC/DC clamp instead puts a Hall-effect sensor, typically one or two small semiconductor elements, in a
          gap in the core. A Hall element outputs a voltage proportional to the field through it, steady or not, so
          it reads DC as well as AC. It is also sensitive to the Earth&apos;s field and to residual magnetism in the
          jaw, which is why AC/DC clamps have a DC zero button you press with the jaw closed and empty before every
          DC reading.
        </p>
        <KeyIdea title="The jaw reads current only">
          The jaw senses a magnetic field, and only current makes one. Voltage, resistance and continuity always
          go through the test leads, even on a clamp meter.
        </KeyIdea>
      </section>

      <section>
        <h2 id="problems" className="text-xl font-semibold mb-3">Common clamp meter problems and fixes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Reads 0 A on a running appliance cord", "Hot and neutral both in the jaw cancel", "Is the jaw around a whole cable?", "Use a line splitter or clamp one wire"],
            ["Reads 0 A on a car battery cable", "AC-only clamp on a DC circuit", "Check the spec for DC A", "Use a Hall-effect AC/DC clamp"],
            ["DC amps reading drifts or shows a few amps with nothing clamped", "Jaw not zeroed, residual magnetism", "Close the empty jaw and look", "Press DC zero before each reading"],
            ["Small load shows 0.0 or jumps by a digit", "Current near the bottom of the range", "Compare with the rated watts", "Loop the wire N times and divide"],
            ["Motor current far above nameplate", "Overload, failing bearing or low voltage", "Compare with FLA; read voltage", "Stop the load and call a technician"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="set-up">Pick the function and check the meter</StepHeading>
        <p className="text-muted leading-7">
          Choose A AC for mains loads and A DC for batteries, solar strings and vehicles. Many clamps share one
          dial position and toggle AC/DC with a button, so read the display annunciator rather than trusting the
          dial. Check the jaw closes fully with no grit in the mating faces; a gap of a fraction of a millimeter
          weakens the field the sensor sees and lowers the reading. Before you rely on a voltage reading, test the
          meter on a known live outlet so you know it works.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="measure-current">Clamp around one conductor</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Open the jaw, close it around a single conductor, keep it roughly centered and read. Two wires carrying
          current in opposite directions cancel, which is why a whole cord reads close to zero. The detailed
          procedure, including jaw positioning and inrush, is in our guide to{" "}
          <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className={link}>
            measuring AC current with a clamp meter
          </Link>
          , so it isn&apos;t repeated here.
        </p>
        <p className="text-muted leading-7">
          For plug-in appliances, a line splitter is the safe shortcut. It plugs into the outlet, the appliance
          plugs into it, and the hot conductor runs through a molded loop you clamp. Many splitters also have a
          ten-turn loop marked 10×, which multiplies the field so a small current reads ten times larger.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="measure-voltage">Measure voltage with the test leads</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Plug the black lead into COM and the red into V. Select V AC for outlets and appliance supplies, V DC
          for batteries. Touch the probes across the two points: hot and neutral in a US outlet should read about
          120 V, within the roughly 114–126 V band utilities aim for under ANSI C84.1. To check a lamp, read the
          outlet or the socket contacts with the lamp switched on; if you see 120 V there but the bulb stays dark,
          the bulb or the lamp&apos;s own switch is the fault. You can&apos;t clamp a voltage, because a voltage is a
          difference between two points and the jaw touches neither.
        </p>
        <Figure caption={<>Illustrative readings: outlet voltage through the leads, then current through the line splitter for a 1,500 W kettle.</>}>
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="121.4" unit="V" mode="V AC  test leads" />
            <MeterReadout value="12.4" unit="A" mode="A AC  splitter 1×" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="low-current">Read small currents by looping the wire</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Every clamp has a usable minimum. A meter with 0.1 A resolution at the bottom of its range shows a
          0.35 A load as 0.3 or 0.4, an error near 15%. Pass the wire through the jaw N times and the sensor sees N
          times the field. With 10 turns, that 0.35 A load reads 3.5 A; divide by 10 and you get 0.35 A with three
          digits instead of one. The loop must be a single conductor, such as one insulated wire in a test setup
          or a line splitter&apos;s 10× loop; looping a whole cord still cancels to zero. Remember to divide.
        </p>
        <p className="text-muted leading-7">
          The top end matters too: clamping a conductor above the meter&apos;s maximum (for example 400 A on the
          clamps below) gives an overload indication. Min/Max recording, where your meter has it, captures the
          highest and lowest values while you watch the load cycle.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="power">Work out watts, kilowatt-hours and cost</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Power is roughly volts × amps. At 121.4 V and 12.4 A, the kettle draws 121.4 × 12.4 ≈ 1,505 W. That
          figure is accurate for resistive heaters (kettles, toasters, hair dryers, incandescent bulbs), where the
          power factor is close to 1. For electronics and motors, V × A gives volt-amperes; real watts are VA ×
          power factor, and small chargers often sit around 0.5–0.6, so V × A can overstate their power by half or
          more. A plug-in energy monitor reads real watts directly.
        </p>
        <p className="text-muted leading-7 mb-4">
          Energy is power × time. A 1,500 W kettle used 10 minutes a day runs 1.5 kW × (10 ÷ 60) h = 0.25 kWh per
          day, or 7.5 kWh in a 30-day month. At an example rate of $0.17 per kWh (check your bill for your real
          rate), that is 7.5 × 0.17 ≈ $1.28 a month.
        </p>
        <Figure caption={<>From two readings to a monthly cost.</>}>
          <FlowDiagram
            steps={[
              { label: "Volts", sub: "Leads, V AC" },
              { label: "Amps", sub: "Jaw, one wire" },
              { label: "Watts", sub: "V × A × PF" },
              { label: "kWh", sub: "kW × hours" },
              { label: "Cost", sub: "kWh × rate" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="appliances" className="text-xl font-semibold mb-3">Appliance current, power and cost table</h2>
        <p className="text-muted leading-7 mb-4">
          Typical figures at 120 V, rounded, using $0.17 per kWh. Your appliance&apos;s nameplate and your own
          readings beat these; treat them as a sanity check for what the clamp should show.
        </p>
        <DataTable
          head={["Appliance", "Typical watts", "Current at 120 V", "Use per day", "kWh per month", "Cost per month"]}
          rows={[
            ["Hair dryer (high)", "1,875 W", "15.6 A", "10 min", "9.4", "$1.59"],
            ["Electric kettle", "1,500 W", "12.5 A", "10 min", "7.5", "$1.28"],
            ["Toaster oven", "1,200 W", "10.0 A", "20 min", "12.0", "$2.04"],
            ["55-inch LED TV", "100 W", "0.8 A", "4 h", "12.0", "$2.04"],
            ["Phone charger", "20 W max", "about 0.2–0.3 A*", "2 h", "1.2 or less", "about $0.20"],
            ["iPad charger", "20 W max", "about 0.2–0.3 A*", "3 h", "1.8 or less", "about $0.31"],
          ]}
          mono={[1, 2, 4, 5]}
        />
        <p className="text-muted leading-7 mt-4 mb-4">
          *Small chargers draw current in short pulses with a low power factor, so the clamp shows more amps than
          watts ÷ volts predicts, and the real draw falls to a fraction of the maximum once the battery is nearly
          full. The arithmetic for the hair dryer: 1,875 ÷ 120 = 15.6 A, and 1.875 kW × (10 ÷ 60) h × 30 days =
          9.4 kWh, × $0.17 ≈ $1.59.
        </p>
        <Figure caption={<>Typical running current at 120 V. Heating appliances dominate; a charger barely registers on a 400 A clamp without looping.</>}>
          <BarChart
            items={[
              { label: "Hair dryer", value: 15.6, display: "15.6 A", highlight: true },
              { label: "Kettle", value: 12.5, display: "12.5 A" },
              { label: "Toaster oven", value: 10, display: "10.0 A" },
              { label: "LED TV", value: 0.8, display: "0.8 A" },
              { label: "Charger", value: 0.25, display: "≈0.25 A" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="christmas-lights" className="text-xl font-semibold mb-3">Christmas lights: measuring LED vs incandescent strings</h2>
        <p className="text-muted leading-7 mb-4">
          Holiday lights are a good clamp exercise because the currents are small and the cost difference is
          large. A traditional 100-bulb incandescent mini-light string is typically rated around 40 W, so it draws
          about 40 ÷ 120 ≈ 0.33 A. A 100-bulb LED mini string is usually rated somewhere around 5–7 W, about
          0.05 A. Large C9 incandescent bulbs are about 7 W each, so a 25-bulb C9 string pulls 175 W, roughly
          1.5 A.
        </p>
        <p className="text-muted leading-7 mb-4">
          To measure, plug the string into a line splitter and clamp the 10× loop. A 0.33 A string reads about
          3.3 A; divide by 10. An LED string may still read only about 0.5 A on the 10× loop, near the bottom of a
          400 A clamp&apos;s range, so treat it as &quot;about 50 mA&quot; rather than a precise figure. Never strip
          or split a cord to get at a single conductor; a plug-in energy monitor reads a string that small more
          precisely. Check the plug-in label
          too: most strings list a maximum number of sets you can connect end to end, and a clamp reading on the
          first plug tells you the total current the first string&apos;s wiring and fuse are carrying.
        </p>
        <DataTable
          head={["String", "Rated power", "Current", "6 h × 30 nights", "Season cost at $0.17"]}
          rows={[
            ["100 incandescent minis", "about 40 W", "0.33 A", "7.2 kWh", "about $1.22"],
            ["100 LED minis", "about 6 W", "0.05 A", "1.1 kWh", "about $0.18"],
            ["25 C9 incandescent", "about 175 W", "1.46 A", "31.5 kWh", "about $5.36"],
            ["25 C9 LED", "about 20 W", "0.17 A", "3.6 kWh", "about $0.61"],
          ]}
          mono={[1, 2, 3, 4]}
        />
        <p className="text-muted leading-7 mt-4">
          The arithmetic for the incandescent minis: 0.040 kW × 6 h × 30 = 7.2 kWh, × 0.17 = $1.22. Ten such
          strings on a house is about $12 a season versus under $2 for LED, and 3.3 A instead of 0.5 A on the
          outdoor circuit. Outdoor holiday circuits should be GFCI-protected; a string that trips the GFCI when
          wet usually has a damaged socket.
        </p>
      </section>

      <section>
        <h2 id="three-phase" className="text-xl font-semibold mb-3">Three-phase circuits and transformer primary/secondary checks</h2>
        <p className="text-muted leading-7 mb-4">
          On a three-phase motor or panel, clamp each phase conductor in turn and write the three currents down.
          The percent imbalance is the largest deviation from the average, divided by the average. Readings of
          42, 40 and 44 A average 42 A; the largest deviation is 2 A, so imbalance = 2 ÷ 42 × 100 ≈ 4.8%. Motor
          makers generally want current imbalance kept to a few percent and voltage imbalance to around 1%, since
          a small voltage imbalance causes a much larger current imbalance and extra heating. Clamping all three
          phases together should read close to zero on a balanced load without a neutral.
        </p>
        <p className="text-muted leading-7 mb-4">
          On a transformer, current scales inversely with voltage. A 480 V to 120 V transformer delivering 40 A on
          its secondary should draw about 40 × (120 ÷ 480) = 10 A on the primary, a little more allowing for
          losses. A primary reading well above that with a normal secondary load points at a shorted turn or an
          extra load you didn&apos;t know about. Small HVAC control transformers are covered in{" "}
          <Link href="/multimeters/how-to-check-a-24v-transformer-with-a-multimeter" className={link}>
            how to check a 24 V transformer
          </Link>
          .
        </p>
        <p className="text-muted leading-7">
          Motors draw a short inrush when they start, often several times their running current. A meter with an
          inrush mode captures that first fraction of a second; a normal reading only shows the settled value.
          For DC clamping on vehicles and battery banks, see{" "}
          <Link href="/multimeters/how-to-use-a-clamp-meter-on-a-car-battery" className={link}>
            how to use a clamp meter on a car battery
          </Link>
          , and for the difference between amps and volts in the first place, see{" "}
          <Link href="/multimeters/what-is-electric-current" className={link}>
            what electric current is
          </Link>
          .
        </p>
        <p className="text-muted leading-7 mt-4">
          If your loads are DC, such as solar strings or batteries, read{" "}
          <Link href="/multimeters/how-to-measure-dc-current-with-a-clamp-meter" className={link}>how to measure DC current with a clamp meter</Link>
          .
        </p>
      </section>

      <section>
        <h2 id="which-meter" className="text-xl font-semibold mb-3">Which clamp meter to use</h2>
        <p className="text-muted leading-7 mb-6">
          For household and electrical work, an AC True RMS clamp covers motors, heaters and lighting. True RMS
          matters because chargers, LED drivers and variable-speed motors draw non-sinusoidal current that
          average-responding meters misread. If you also work on vehicles, solar or battery banks, buy a Hall-effect
          AC/DC clamp. Our{" "}
          <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
            clamp meter buying guide
          </Link>{" "}
          goes deeper on jaw size and ratings.
        </p>
        <ProductStrip
          title="Clamp meters for this job"
          items={[
            {
              name: "Milwaukee 2235-20",
              image: milwaukee.image,
              alt: "Milwaukee 2235-20 True RMS AC clamp meter",
              href: "/multimeters/milwaukee-2235-20-review",
              note: "True RMS, 400 A AC with a 1-inch jaw and CAT III 600V. AC current only, so not for car or solar DC.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS AC clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "True RMS to 400 A AC, CAT III 600V / CAT IV 300V, light at 265 g. No DC current and no backlight.",
            },
            {
              name: "KAIWEETS HT208D",
              image: ht208d.image,
              alt: "KAIWEETS HT208D AC/DC clamp meter",
              href: "/multimeters/best-multimeters-for-solar-panel-testing#kaiweets-ht208d",
              note: "AC and DC clamp current to 1000 A, plus LoZ, VFD filter, inrush and NCV. The pick if you need DC amps.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
