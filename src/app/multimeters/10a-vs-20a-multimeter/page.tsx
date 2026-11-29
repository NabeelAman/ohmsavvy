import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { pickByName } from "@/lib/catalog";

const description =
  "10A vs 20A multimeter: which current rating you need, why most 10 A meters allow 20 A for only 30 seconds, and when a clamp meter is the better tool.";

export const metadata = buildMetadata({
  title: "10A vs 20A Multimeter: Which Do You Need?",
  description,
  path: "/multimeters/10a-vs-20a-multimeter",
});

const fluke87v = pickByName("Fluke 87V")!;
const fluke117 = pickByName("Fluke 117")!;
const ut61e = pickByName("UNI-T UT61E+")!;
const milwaukee = pickByName("Milwaukee 2235-20")!;

const link = "text-accent hover:underline";

/**
 * Inside the high-current input: A jack -> fuse -> shunt -> COM. The display
 * reads the millivolts across the shunt. Heat in the shunt rises with the
 * square of the current, which is why 20 A is time-limited.
 */
function ShuntHeatDiagram() {
  return (
    <svg
      viewBox="0 0 320 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of a multimeter's high-current input. Current enters the A jack, passes through a fuse and then a low-value shunt resistor before leaving through the COM jack. A voltmeter inside the meter reads the small voltage across the shunt. With an illustrative 0.01 ohm shunt, 10 amps produces 0.1 volts and 1 watt of heat, while 20 amps produces 0.2 volts and 4 watts of heat, four times as much."
    >
      <g className="stroke-foreground" strokeWidth="1.8" fill="none">
        <path d="M30 60 H80 M130 60 H170 M250 60 H290" />
        <rect x="80" y="48" width="50" height="24" rx="10" />
        <rect x="170" y="48" width="80" height="24" />
        <path d="M185 72 V110 M235 72 V110" />
        <path d="M185 110 H195 M225 110 H235" />
      </g>
      <circle cx="210" cy="110" r="15" className="fill-surface stroke-accent" strokeWidth="2" />
      <text x="210" y="115" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-accent">mV</text>
      <circle cx="30" cy="60" r="7" className="fill-accent" />
      <circle cx="290" cy="60" r="7" className="fill-foreground" />
      <g fontSize="11" textAnchor="middle" className="fill-foreground">
        <text x="30" y="38">A jack</text>
        <text x="105" y="38">fuse</text>
        <text x="210" y="38">shunt 0.01 Ω</text>
        <text x="290" y="38">COM</text>
        <text x="210" y="143">display reads shunt voltage</text>
      </g>
      <g fontSize="11.5" className="fill-foreground">
        <text x="20" y="172">10 A: 0.10 V across shunt, 1 W of heat</text>
        <text x="20" y="194" className="fill-accent" fontWeight="700">20 A: 0.20 V across shunt, 4 W of heat</text>
      </g>
    </svg>
  );
}

export default function TenAmpVsTwentyAmpMultimeterPage() {
  return (
    <HowToShell
      title="10A vs 20A Multimeter: Which Do You Need?"
      description={description}
      path="/multimeters/10a-vs-20a-multimeter"
      category="multimeters"
      published="2026-11-29"
      intro={
        <>
          For most people a 10 A multimeter is enough: electronics, appliance cords, thermostats and most car
          circuits draw well under 10 A, and anything bigger is safer to read with a clamp meter. A 20 A range
          earns its place only if you often measure DC loads between 10 and 20 A in series, such as inverters,
          blower motors and 12 V winches. Even then, read the fine print: Fluke&apos;s 10 A meters already accept 20
          A, but only for 30 seconds, and high-current ranges on every handheld meter are short-duty
          measurements, not continuous ones.
        </>
      }
      aside={{
        image: fluke87v.image,
        alt: "Fluke 87V True RMS multimeter",
        caption: (
          <>
            The 87V carries 10 A continuously and 20 A for 30 seconds. See our hands-on{" "}
            <Link href="/multimeters/fluke-87v-review" className={link}>
              Fluke 87V review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-the-rating-means", label: "What the 10 A or 20 A rating actually means" },
        { id: "real-loads", label: "How much current real loads draw" },
        { id: "shunt-heat", label: "Why 20 A is time-limited: shunt heat" },
        { id: "causes", label: "Problems people hit near 10 A" },
        { id: "step-estimate", label: "1. Estimate the current first" },
        { id: "step-choose", label: "2. Pick the tool for the number" },
        { id: "step-wire", label: "3. Wire it with the power off" },
        { id: "step-time", label: "4. Time the reading" },
        { id: "step-cool", label: "5. Let it cool and check the fuse" },
        { id: "verdict", label: "So which should you buy?" },
        { id: "meters", label: "Meters and a clamp for each case" },
      ]}
      faq={[
        {
          q: "Should I get a 10A or 20A multimeter?",
          a: "Get a 10 A meter unless you regularly measure DC loads between 10 and 20 A in series and can't use a clamp meter. Most hobby, appliance and automotive checks stay under 10 A, and quality 10 A meters such as the Fluke 115, 117 and 87V also accept 20 A for up to 30 seconds, which covers occasional larger readings.",
        },
        {
          q: "Can I measure 15 amps on a 10 amp multimeter?",
          a: "Only if the maker allows a short overload. Fluke specifies 20 A for 30 seconds maximum on the 115, 117 and 87V, so a quick 15 A reading is within spec. On a meter with no published overload, 15 A may blow the fuse or overheat the shunt. For continuous readings above 10 A, use a clamp meter instead.",
        },
        {
          q: "Is a 20A multimeter safer than a 10A one?",
          a: "Not in itself. Safety against transients and arc flash comes from the CAT rating, the fuse's interrupt rating and the build, not from the size of the current range. A 20 A range only means the shunt and fuse handle more current for a limited time. A well-fused 10 A meter is safer than a poorly fused 20 A one.",
        },
        {
          q: "Why does my multimeter say 10A max fused?",
          a: "It means the high-current jack is protected by a fuse and is designed for up to 10 A. Above that, the shunt heats up faster than the meter can shed the heat and the fuse is close to its limit. Some meters also print a time limit near the jack, such as a maximum number of seconds; follow whatever your meter's manual states.",
        },
        {
          q: "Do I need a 20A multimeter for car work?",
          a: "Usually not. Parasitic drain is milliamps, fuel pumps and fans are typically a few amps to around 10 A, and starter current runs into hundreds of amps that no multimeter jack can take. For the high end, an inductive DC clamp meter is the right tool. A 10 A meter with a short 20 A allowance covers almost everything in between.",
        },
      ]}
      next={[
        {
          href: "/multimeters/why-does-a-multimeter-fuse-blow-when-measuring-current",
          title: "Why Does a Multimeter Fuse Blow When Measuring Current?",
          desc: "The common ways current fuses die, and how to avoid them.",
        },
        {
          href: "/multimeters/how-to-measure-dc-current-with-a-clamp-meter",
          title: "How to Measure DC Current With a Clamp Meter",
          desc: "The no-fuse way to read big DC loads.",
        },
        {
          href: "/multimeters/multimeter-buying-guide",
          title: "Multimeter Buying Guide",
          desc: "Every spec that matters when choosing a meter.",
        },
      ]}
    >
      <section>
        <h2 id="what-the-rating-means" className="text-xl font-semibold mb-3">What the 10 A or 20 A rating actually means</h2>
        <p className="text-muted leading-7 mb-4">
          The number printed next to a multimeter&apos;s high-current jack is the largest current that jack is
          designed to carry through the meter. It is not a voltage limit and it has nothing to do with how much
          current a clamp meter can read. When you measure current with test leads, every amp of the circuit runs
          through the leads, the fuse and a small internal resistor called a shunt, so the rating is really a
          statement about how much heat those parts can take.
        </p>
        <p className="text-muted leading-7 mb-4">
          Two meters can both say &quot;10 A&quot; and behave very differently above it. Fluke publishes the
          overload explicitly. Its spec for the 115 and 117 lists 6 A and 10 A ranges with 20 A allowed for 30
          seconds, and the 87V and 88V carry 10 A continuously with the same 20 A, 30-second allowance. UNI-T lists
          a 20 A range on the UT61E+. Many budget meters list a 10 A or 20 A range without saying how long you can
          stay there, and in that case the safe assumption is a short reading, then a rest.
        </p>
        <DataTable
          head={["Meter", "Current ranges", "Above 10 A", "Source"]}
          rows={[
            ["Fluke 115", "6 A and 10 A", "20 A for 30 s max", "Fluke spec"],
            ["Fluke 117", "6 A and 10 A", "20 A for 30 s", "Fluke spec"],
            ["Fluke 87V", "µA to 10 A (10 A continuous)", "20 A for 30 s", "Fluke spec"],
            ["Fluke 88V", "µA to 10 A (10 A continuous)", "20 A for 30 s", "Fluke spec"],
            ["UNI-T UT61E+", "220.00 µA to 20 A", "20 A range; time limit not in our verified data", "UNI-T spec"],
          ]}
        />
      </section>

      <section>
        <h2 id="real-loads" className="text-xl font-semibold mb-3">How much current real loads draw</h2>
        <p className="text-muted leading-7 mb-4">
          The quickest way to see which rating you need is to work out the current of the things you test.
          Current is power divided by voltage, I = P ÷ V. The same 1,200 W does very different things to a meter
          at 120 V and at 12 V: 1,200 ÷ 120 = 10 A, but 1,200 ÷ 12 = 100 A. That is why low-voltage DC work is
          where the 10 A ceiling bites first.
        </p>
        <Figure caption="Illustrative currents calculated with I = P ÷ V for typical rated powers. Real draw varies with the model, and motors pull several times more for a moment at start-up.">
          <BarChart
            items={[
              { label: "60 W lamp, 120 V", value: 0.5, display: "0.5 A" },
              { label: "100 W 12 V fridge", value: 8.3, display: "8.3 A" },
              { label: "1,200 W heater, 120 V", value: 10, display: "10 A" },
              { label: "150 W 12 V blower", value: 12.5, display: "12.5 A", highlight: true },
              { label: "240 W 12 V pump", value: 20, display: "20 A", highlight: true },
              { label: "1,200 W inverter, 12 V", value: 100, display: "100 A" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The highlighted bars are the 10–20 A band where a 20 A range helps. Below it, any decent meter is fine.
          Above it, nothing that plugs into a handheld meter&apos;s jacks will do, and you need a clamp. Before
          choosing, also check that you really need the reading in series at all; our guide to{" "}
          <Link href="/multimeters/can-you-measure-current-without-breaking-the-circuit-with-a-multimeter" className={link}>
            measuring current without breaking the circuit
          </Link>{" "}
          covers the alternatives.
        </p>
      </section>

      <section>
        <h2 id="shunt-heat" className="text-xl font-semibold mb-3">Why 20 A is time-limited: shunt heat</h2>
        <p className="text-muted leading-7 mb-4">
          A meter measures current by reading the tiny voltage across its shunt. The heat in that shunt follows
          P = I² × R, so it grows with the square of the current. Using an illustrative 0.01 Ω shunt: at 10 A the
          heat is 10² × 0.01 = 1 W; at 20 A it is 20² × 0.01 = 4 W. Doubling the current quadruples the heat inside a
          sealed plastic case, and the shunt&apos;s resistance shifts as it warms, so the reading drifts too.
        </p>
        <Figure caption="Illustrative high-current path inside a meter. The shunt value is an example, not a figure for any specific model. The squared relationship is why makers allow 20 A only briefly.">
          <ShuntHeatDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          That squared law is the whole 10 A vs 20 A story. A meter sold as &quot;20 A&quot; has a shunt and fuse
          sized to survive 4 W of heat for a while; a meter sold as &quot;10 A&quot; with a 30-second 20 A allowance
          has made the same promise for a shorter time. Neither is built to sit at 20 A all afternoon.
        </p>
      </section>

      <Callout title="Safety: high current and the fuse">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Don&apos;t put a handheld meter in series with household 120 V or 240 V branch circuits. Use a clamp
            meter around one conductor, and call a licensed electrician for panel work.
          </li>
          <li>
            Replace a blown current fuse only with the exact type and rating in the manual. A higher-rated or
            non-HRC fuse removes the protection that stops the meter itself from failing violently.
          </li>
          <li>
            Battery banks and car batteries can push hundreds of amps into a short. Connect the meter with the
            source disconnected and never move a lead while current is flowing.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Problems people hit near 10 A</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Reading climbs or drifts after a minute", "Shunt warming above 10 A", "Note the time since connection", "Keep high-current readings short, or use a clamp"],
            ["Meter reads 0 A after a big load", "Current fuse blown", "Continuity from the A jack to COM", "Replace with the exact fuse type"],
            ["Display shows OL on the 10 A range", "Load above the range", "Calculate I = P ÷ V", "Switch to a clamp meter"],
            ["Leads or plugs get warm", "Lead resistance carrying high current", "Feel the plugs after the reading (power off)", "Use heavier leads, or a clamp"],
            ["Motor reading much higher for a second", "Inrush current at start-up", "Watch the first seconds; use Min/Max if available", "Start the motor before reading, or use a clamp with inrush mode"],
            ["Load voltage drops when the meter is in", "Burden voltage across shunt and leads", "Measure load volts with and without the meter", "Accept a small error, or measure with a clamp"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="step-estimate">Estimate the current first</StepHeading>
        <p className="text-muted leading-7">
          Find the load&apos;s rated watts or amps on its label and divide watts by volts. A 150 W, 12 V blower is
          about 12.5 A; a 100 W, 12 V fridge is about 8.3 A. If there is no label, measure the resistance of a
          heater-type load with the power off and divide the voltage by it. For motors, remember the start-up
          surge can be several times the running figure.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="step-choose">Pick the tool for the number</StepHeading>
        <p className="text-muted leading-7">
          Under about 8 A, any fused 10 A jack has comfortable margin. Between 10 and 20 A, use a meter whose maker
          states a 20 A allowance, and plan a short reading. Above 20 A, or on any AC mains circuit, use a clamp
          meter; for DC loads that means one that measures DC, explained in{" "}
          <Link href="/multimeters/how-to-use-a-clamp-meter" className={link}>
            how to use a clamp meter
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={3} id="step-wire">Wire it with the power off</StepHeading>
        <p className="text-muted leading-7">
          With the circuit off, put the black lead in COM and the red lead in the A jack, turn the dial to amps and
          connect the meter in series, ideally with clip leads so nothing is hand-held. Make every connection firm:
          a loose clip at 15 A heats up quickly and arcs when it moves.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="step-time">Time the reading</StepHeading>
        <p className="text-muted leading-7">
          Switch on, let the load settle for a few seconds, read and switch off. At 15 A on a Fluke with a
          30-second allowance, that leaves room for one clean reading. If you need to watch current over minutes,
          that is a logging job for a clamp meter, not a series meter.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="step-cool">Let it cool and check the fuse</StepHeading>
        <p className="text-muted leading-7">
          After a reading above 10 A, give the meter time to cool before the next one; Fluke&apos;s spec gives the
          30-second limit but our verified data does not include a rest period, so check your manual. When you are
          done, move the red lead back to the V jack so the next voltage check doesn&apos;t short through the
          current input, the most common way fuses die.
        </p>
      </section>

      <section>
        <h2 id="verdict" className="text-xl font-semibold mb-3">So which should you buy?</h2>
        <DataTable
          head={["What you measure", "Typical current", "Best choice"]}
          rows={[
            ["Electronics, Arduino, sensors", "µA to a few hundred mA", "10 A meter with good µA/mA ranges"],
            ["Car parasitic drain, fuses, small motors", "mA to about 10 A", "10 A meter"],
            ["12 V blowers, pumps, small inverters", "10 to 20 A", "Meter with a stated 20 A allowance, or a DC clamp"],
            ["Household appliances on mains", "Up to the breaker rating", "AC clamp meter"],
            ["Starters, big inverters, battery banks", "Tens to hundreds of A", "DC clamp meter"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The honest answer for most buyers is that 10 A vs 20 A is a minor spec. A meter&apos;s low current ranges,
          CAT rating, fuse quality and True RMS matter far more day to day. If the 10–20 A band is a real part of
          your work, a clamp meter is usually a better second tool than a 20 A multimeter, because it never puts the
          load current through the meter.
        </p>
      </section>

      <KeyIdea title="The short version">
        A 10 A meter covers almost everything a series measurement should cover, and good ones accept 20 A briefly.
        Shunt heat rises with the square of the current, so every high-current range is a short-duty range. Above
        about 10 A for any length of time, clamp it instead.
      </KeyIdea>

      <section id="meters">
        <h2 className="text-xl font-semibold mb-3">Meters and a clamp for each case</h2>
        <ProductStrip
          title="10 A, 20 A and clamp options"
          items={[
            {
              name: "Fluke 87V",
              image: fluke87v.image,
              alt: "Fluke 87V True RMS multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "Hands-on tested. 10 A continuous, 20 A for 30 s, and 0.01 µA resolution at the low end.",
            },
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 electrician's multimeter",
              href: "/multimeters/fluke-117-review",
              note: "Hands-on tested. 6 A and 10 A ranges with a 20 A, 30 s allowance; no µA range.",
            },
            {
              name: "UNI-T UT61E+",
              image: ut61e.image,
              alt: "UNI-T UT61E+ 22,000-count multimeter",
              href: "/multimeters/uni-t-ut61e-plus-vs-fluke-117",
              note: "Budget True RMS meter with a 20 A range plus 0.01 µA resolution. Check the manual's duty note.",
            },
            {
              name: "Milwaukee 2235-20",
              image: milwaukee.image,
              alt: "Milwaukee 2235-20 clamp meter",
              href: "/multimeters/milwaukee-2235-20-review",
              note: "400 A AC clamp for appliance and circuit loads with no current through the meter.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
