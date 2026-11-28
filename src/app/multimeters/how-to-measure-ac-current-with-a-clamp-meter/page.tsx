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
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "How to measure AC current with a clamp meter: clamp around a single conductor only, center the jaw, and avoid the classic mistake of clamping a whole cable.";

export const metadata = buildMetadata({
  title: "How to Measure AC Current With a Clamp Meter",
  description,
  path: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter",
});

const milwaukee = picks.find((p) => p.name === "Milwaukee 2235-20")!;
const all = getAllPicks("multimeters");
const fluke323 = all.find((p) => p.name === "Fluke 323")!;
const cl445 = all.find((p) => p.name === "Klein Tools CL445")!;

const link = "text-accent hover:underline";

export default function HowToMeasureAcCurrentWithAClampMeterPage() {
  return (
    <HowToShell
      title="How to Measure AC Current With a Clamp Meter"
      description={description}
      path="/multimeters/how-to-measure-ac-current-with-a-clamp-meter"
      category="multimeters"
      published="2026-10-21"
      intro={
        <>
          A clamp meter measures AC current without ever touching a bare conductor, by reading the
          magnetic field the current generates as it flows. The technique is simple, but it only works
          correctly when the jaw closes around exactly one current-carrying conductor — the single
          mistake that produces a near-zero or wildly wrong reading almost every time.
        </>
      }
      aside={{
        image: milwaukee.image,
        alt: "Milwaukee 2235-20 clamp meter",
        caption: (
          <>
            A clamp meter&apos;s jaw opens around a single conductor to read current directly. See our{" "}
            <Link href="/multimeters/milwaukee-2235-20-review" className={link}>
              Milwaukee 2235-20 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-is-a-clamp-meter", label: "What a clamp meter is, part by part" },
        { id: "how-it-works", label: "How a clamp meter actually measures current" },
        { id: "what-it-measures", label: "What a clamp meter measures" },
        { id: "single-conductor-rule", label: "The single-conductor rule" },
        { id: "step-by-step", label: "Measuring AC current step by step" },
        { id: "accuracy-tips", label: "Getting an accurate reading" },
        { id: "jaw-size", label: "Jaw size vs. what you're clamping" },
        { id: "ac-only-vs-ac-dc", label: "Confirm your meter reads AC" },
        { id: "inrush-current", label: "Can it catch a brief inrush spike?" },
        { id: "clamp-vs-multimeter", label: "Clamp meter or multimeter?" },
        { id: "clamp-meters", label: "Clamp meters we recommend" },
      ]}
      faq={[
        {
          q: "Why did my reading drop to near zero when I clamped around the whole cable?",
          a: "That's the single most common clamp meter mistake. A standard power cable carries two conductors (hot and neutral) with equal and opposite current. Clamping around both at once means their magnetic fields largely cancel out, so the meter reads close to zero instead of the actual current flowing through the load.",
        },
        {
          q: "How do I access a single conductor on a finished cable or cord?",
          a: "Options include testing at a point where conductors separate (inside a panel, junction box, or appliance terminal block), using a cord separator/splitter accessory designed for clamp meter use, or testing at an outlet where individual conductors are accessible. Never cut into cable insulation to expose a conductor just for testing.",
        },
        {
          q: "Does jaw position around the conductor affect accuracy?",
          a: "Yes — center the conductor in the jaw opening rather than letting it sit off to one side or near the jaw's hinge point, where the magnetic field sensing is generally less uniform. Most clamp meters are most accurate with the conductor centred and the jaw fully closed.",
        },
        {
          q: "Can a clamp meter measure current through a very thick cable or bus bar?",
          a: "Only if it physically fits inside the jaw opening. Clamp meters come with different jaw sizes for this reason — check the jaw opening dimension against the actual conductor or bus bar size you need to measure, not just the meter's current rating.",
        },
        {
          q: "How do I measure a small AC current, under 1 amp, with a clamp meter?",
          a: "Loop the single conductor through the jaw several times, then divide the reading by the number of turns. Five passes of a wire carrying 0.4 A make the meter see about 2 A, which sits higher in its range where resolution is better. For milliamp-level or DC microamp work, a meter with test leads or a dedicated µA range is the better tool.",
        },
        {
          q: "Can a clamp meter measure DC current?",
          a: "Only an AC/DC model can. The current transformer in an AC-only clamp needs a changing magnetic field, so a steady DC current gives it nothing to sense. AC/DC clamps add a Hall-effect sensor that responds to a static field. Look for an A with a straight line on the dial, or DC A on the spec sheet, before buying one for car or solar work.",
        },
        {
          q: "How do you measure power using a clamp meter?",
          a: "Measure the supply voltage with the test leads, clamp the hot conductor for current, and multiply. A 120 V circuit drawing 8 A carries about 960 VA. For resistive loads such as heaters that equals real watts; motors and electronics deliver less real power because of power factor. Power clamps such as the Fieldpiece SC480 calculate watts and power factor directly.",
        },
        {
          q: "Why use a clamp meter instead of a multimeter for current?",
          a: "A multimeter measures current in series, so you must switch off, open the circuit, insert the meter and route the whole load through its fused 10 A jack. A clamp reads the same current from outside the insulation with the circuit running, typically up to 400 A or more. For anything above a few amps, or any mains circuit, the clamp is faster and safer.",
        },
        {
          q: "What does the Hold button on a clamp meter do?",
          a: "Hold freezes the number on the display so you can take the meter out of a cramped panel or from behind an appliance and read it in good light. Press it again to release. It does not record peaks: a short surge that happens after you pressed Hold is not captured, which is the job of an inrush or Max function.",
        },
      ]}
      next={[
        {
          href: "/multimeters/clamp-meter-buying-guide",
          title: "Clamp Meter Buying Guide",
          desc: "AC-only vs AC/DC, jaw size, and True RMS — what to check before buying one.",
        },
        {
          href: "/multimeters/how-to-use-a-multimeter",
          title: "How to Use a Multimeter",
          desc: "Every other multimeter mode, from the beginning.",
        },
      ]}
    >
      <section id="what-is-a-clamp-meter">
        <h2 className="text-xl font-semibold mb-3">What a clamp meter is, part by part</h2>
        <p className="text-muted leading-7 mb-4">
          A clamp meter is a current meter built around a pair of hinged jaws. You open the jaws, close them
          around one wire and read the current on the display, with no need to disconnect anything. Most
          models also take ordinary test leads, so the same tool doubles as a basic multimeter for voltage,
          resistance and continuity. Knowing what each control does saves fumbling while your hand is next to
          a live panel.
        </p>
        <Figure caption="The parts you use on a typical clamp meter. Layouts vary by brand, but almost every model has these controls.">
          <svg viewBox="0 0 320 250" className="w-full h-auto" role="img" aria-label="Labeled clamp meter showing the jaws with a current transformer inside, the jaw-opening trigger, the LCD display, the Hold and backlight buttons, the rotary function switch and the test-lead jacks">
            <g fill="none" strokeLinecap="round">
              <path d="M120 70 A40 40 0 1 1 200 70" className="stroke-foreground" strokeWidth="10" />
              <rect x="112" y="70" width="96" height="160" rx="14" className="stroke-foreground" strokeWidth="2" />
              <rect x="126" y="86" width="68" height="34" rx="4" className="stroke-foreground" strokeWidth="1.5" />
              <circle cx="140" cy="134" r="6" className="stroke-foreground" strokeWidth="1.5" />
              <circle cx="180" cy="134" r="6" className="stroke-foreground" strokeWidth="1.5" />
              <circle cx="160" cy="172" r="20" className="stroke-foreground" strokeWidth="2" />
              <line x1="160" y1="172" x2="160" y2="155" className="stroke-accent" strokeWidth="3" />
              <circle cx="140" cy="214" r="5" className="stroke-foreground" strokeWidth="1.5" />
              <circle cx="180" cy="214" r="5" stroke="#d13b3b" strokeWidth="2" />
              <path d="M208 82 L224 82 L224 104 L208 104" className="stroke-foreground" strokeWidth="2" />
              <path d="M200 30 L248 24" className="stroke-muted" strokeWidth="1" />
              <path d="M224 93 L248 93" className="stroke-muted" strokeWidth="1" />
              <path d="M126 103 L72 80" className="stroke-muted" strokeWidth="1" />
              <path d="M134 134 L72 134" className="stroke-muted" strokeWidth="1" />
              <path d="M180 172 L248 172" className="stroke-muted" strokeWidth="1" />
              <path d="M140 219 L80 226" className="stroke-muted" strokeWidth="1" />
            </g>
            <text x="250" y="20" fontSize="13" className="fill-foreground">Jaws</text>
            <text x="250" y="35" fontSize="11" className="fill-muted">(current</text>
            <text x="250" y="48" fontSize="11" className="fill-muted">transformer)</text>
            <text x="250" y="97" fontSize="13" className="fill-foreground">Trigger</text>
            <text x="4" y="76" fontSize="13" className="fill-foreground">Display</text>
            <text x="4" y="130" fontSize="13" className="fill-foreground">Hold /</text>
            <text x="4" y="145" fontSize="13" className="fill-foreground">backlight</text>
            <text x="250" y="170" fontSize="13" className="fill-foreground">Rotary</text>
            <text x="250" y="185" fontSize="13" className="fill-foreground">switch</text>
            <text x="4" y="230" fontSize="13" className="fill-foreground">Lead jacks</text>
          </svg>
        </Figure>
        <div className="mt-4">
          <DataTable
            head={["Part", "What it does", "When you use it"]}
            rows={[
              ["Jaws (current transformer)", "A split iron core with a winding that picks up the wire's magnetic field", "Every current reading; keep the tips clean and fully closed"],
              ["Jaw-opening trigger", "Lever that hinges the jaws open", "Open, place around one conductor, release so the tips meet"],
              ["Rotary function switch", "Selects A~, V~, V⎓, Ω, continuity and any extra modes", "Set it before clamping; don't turn it with the leads on a live circuit"],
              ["LCD display", "Shows the value, unit and mode icons", "Check the unit (A, mA, V) and the AC/DC symbol before trusting the number"],
              ["Hold button", "Freezes the reading", "Panels and appliances where you can't see the screen"],
              ["Backlight button", "Lights the display", "Dark cabinets, crawl spaces, outdoor units at dusk"],
              ["Test-lead jacks", "COM and VΩ inputs for leads", "Voltage, resistance and continuity, not clamp current"],
            ]}
          />
        </div>
      </section>

      <section>
        <h2 id="how-it-works" className="text-xl font-semibold mb-3">How a clamp meter actually measures current</h2>
        <p className="text-muted leading-7">
          Current flowing through a conductor generates a magnetic field around it, proportional to the
          current. A standard AC clamp meter&apos;s jaw contains a current transformer that senses this
          field and converts it into a current reading, without the meter ever making electrical contact
          with the conductor. This is what makes it faster and safer than breaking the circuit open the
          way an in-series multimeter current measurement requires.
        </p>
      </section>

      <section id="what-it-measures">
        <h2 className="text-xl font-semibold mb-3">What a clamp meter measures</h2>
        <p className="text-muted leading-7 mb-4">
          AC current through the jaws is the core function, and on a basic model it is the only one that uses
          the jaws at all. Everything else comes through the test leads, and the list varies widely between
          models, so check the dial before you assume a feature is there.
        </p>
        <DataTable
          head={["Measurement", "Through", "Found on", "Typical use"]}
          rows={[
            ["AC current", "Jaws", "Every clamp meter", "Branch circuits, motors, heaters, overload checks"],
            ["DC current", "Jaws (Hall sensor)", "AC/DC models only", "Car batteries, solar strings, DC motors"],
            ["Inrush current", "Jaws", "Many HVAC and electrician models", "Compressor and motor start-up surge"],
            ["AC and DC voltage", "Test leads", "Almost all", "Outlet, panel and control-circuit checks"],
            ["Resistance and continuity", "Test leads", "Almost all", "Windings, fuses, switches"],
            ["Capacitance", "Test leads", "Most HVAC models", "Run and start capacitors"],
            ["DC microamps", "Test leads", "HVAC models such as the Klein CL445", "Furnace flame sensors"],
            ["Temperature", "Thermocouple", "Some models", "Supply and return air, pipes"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The arithmetic behind a current check tells you whether a number makes sense. Current equals power
          divided by voltage, so a 600 W microwave on 120 V should pull about 5 A, and a 15 A breaker is fully
          loaded at 15 × 120 = 1,800 W. Common electrical practice keeps continuous loads to 80% of the
          breaker rating, which is 12 A on a 15 A circuit and 16 A on a 20 A one, so readings above those
          figures on a circuit that runs for hours are worth investigating.
        </p>
        <div className="mt-4">
          <BarChart
            items={[
              { label: "LED lamp, 10 W", value: 0.08, display: "≈0.08 A" },
              { label: "Laptop charger, 90 W", value: 0.75, display: "≈0.75 A" },
              { label: "Microwave, 600 W", value: 5, display: "≈5 A" },
              { label: "15 A circuit, 80% limit", value: 12, display: "12 A", highlight: true },
              { label: "Space heater, 1,500 W", value: 12.5, display: "≈12.5 A" },
            ]}
          />
          <p className="text-xs text-muted mt-2">Current at 120 V calculated as watts ÷ volts; real draw varies with the device and its power factor.</p>
        </div>
      </section>

      <section>
        <h2 id="single-conductor-rule" className="text-xl font-semibold mb-3">The single-conductor rule</h2>
        <p className="text-muted leading-7 mb-4">
          The jaw must close around exactly one current-carrying conductor to read correctly. Clamp
          around a cable containing both the hot and neutral wires together, and their equal, opposite
          currents largely cancel each other&apos;s magnetic field out, giving a reading close to zero
          regardless of how much current is actually flowing to the load.
        </p>
        <Figure
          caption={
            <>
              Clamping a single conductor reads its actual current. Clamping both conductors of a cable
              together reads close to zero, since their opposite currents cancel in the magnetic field
              the jaw senses.
            </>
          }
        >
          <svg viewBox="0 0 300 130" className="w-full h-auto" role="img" aria-label="Diagram comparing a clamp meter around a single conductor versus around both conductors of a cable">
            <g>
              <circle cx="70" cy="65" r="38" className="fill-none stroke-foreground" strokeWidth="2" strokeDasharray="8 6" />
              <line x1="70" y1="20" x2="70" y2="110" className="stroke-accent" strokeWidth="3" />
              <text x="70" y="124" fontSize="9" textAnchor="middle" className="fill-foreground">Single conductor: reads correctly</text>
            </g>
            <g>
              <circle cx="220" cy="65" r="38" className="fill-none stroke-foreground" strokeWidth="2" strokeDasharray="8 6" />
              <line x1="210" y1="20" x2="210" y2="110" className="stroke-accent" strokeWidth="3" />
              <line x1="230" y1="20" x2="230" y2="110" className="stroke-muted" strokeWidth="3" />
              <text x="220" y="124" fontSize="9" textAnchor="middle" className="fill-foreground">Both conductors: reads ~0 (cancels)</text>
            </g>
          </svg>
        </Figure>
      </section>

      <section>
        <Callout title="Safety first: the conductor is live while you clamp it">
          Clamping is non-contact, but you are still working beside energized mains wiring. Use a meter rated
          at least CAT III for panel and branch-circuit work, wear safety glasses, keep your fingers behind the
          jaw&apos;s tactile barrier and never remove a panel cover you aren&apos;t qualified to work behind.
          If reaching a single conductor means opening a breaker panel and you aren&apos;t trained for that,
          call a licensed electrician instead.
        </Callout>
      </section>

      <section>
        <StepHeading n={1} id="step-by-step">Select the AC current function</StepHeading>
        <p className="text-muted leading-7">
          Turn the dial to the AC current function (usually marked A~ or with a sine-wave symbol). If your
          meter has manual ranges, start on the highest one and step down. Unplug the test leads if the
          meter doesn&apos;t need them for this mode; they only get in the way near live wiring.
        </p>
        <StepHeading n={2}>Find one isolated conductor</StepHeading>
        <p className="text-muted leading-7">
          Choose the hot conductor of the circuit you want to measure, where it runs on its own: at a breaker
          lug, a terminal block or through a line splitter on a plug-in load. Don&apos;t include the neutral
          or any other wire inside the jaw.
        </p>
        <StepHeading n={3}>Close the jaw around it and center it</StepHeading>
        <p className="text-muted leading-7">
          Squeeze the trigger to open the jaw, position it around the conductor and release the trigger so the
          jaw closes fully with no gap at the tips. Move the meter until the wire sits near the center of the
          opening, away from the hinge.
        </p>
        <StepHeading n={4}>Run the load and read the display</StepHeading>
        <p className="text-muted leading-7">
          Switch the load on, let the reading settle for a second or two and note it. Use the Hold button if
          you can&apos;t see the screen from where you&apos;re clamping. As a sanity check, compare the
          figure with the load&apos;s nameplate: a 1,500 W space heater on 120 V should draw roughly
          1,500 ÷ 120 = 12.5 A, so a reading near 12 A is plausible while a reading near zero points back
          to a clamping mistake.
        </p>
      </section>

      <section>
        <h2 id="accuracy-tips" className="text-xl font-semibold mb-3">Getting an accurate reading</h2>
        <DataTable
          head={["Practice", "Why it matters"]}
          rows={[
            ["Clamp exactly one conductor", "Multiple conductors with opposing current cancel the field the jaw reads"],
            ["Center the conductor in the jaw", "Sensing is generally most accurate away from the jaw's hinge and edges"],
            ["Ensure the jaw closes fully", "A gap at the jaw's closing point can affect the magnetic circuit and accuracy"],
            ["Use a True RMS meter for non-sinusoidal loads", "Variable-speed drives, dimmers, and switching supplies distort the waveform"],
          ]}
        />
      </section>

      <section id="jaw-size">
        <h2 className="text-xl font-semibold mb-3">Jaw size vs. what you&apos;re clamping</h2>
        <p className="text-muted leading-7 mb-4">
          A clamp meter&apos;s jaw opening is a hard physical limit, separate from its current rating —
          a meter rated for hundreds of amps still can&apos;t clamp around a conductor or bundle too
          thick to fit inside the jaw.
        </p>
        <Figure
          caption={
            <>
              A single wire fits easily inside a typical clamp jaw. A thick cable bundle or bus bar may
              simply be too large to close the jaw around, regardless of the meter&apos;s current
              rating.
            </>
          }
        >
          <svg viewBox="0 0 300 120" className="w-full h-auto" role="img" aria-label="Diagram comparing a single wire and a thick cable bundle against the same clamp meter jaw opening">
            <g>
              <path d="M40 20 A40 40 0 1 1 39 20" className="fill-none stroke-foreground" strokeWidth="6" />
              <circle cx="40" cy="60" r="7" className="fill-accent" />
              <text x="40" y="112" fontSize="10" textAnchor="middle" className="fill-foreground">Single wire: fits easily</text>
            </g>
            <g>
              <path d="M220 20 A40 40 0 1 1 219 20" className="fill-none stroke-foreground" strokeWidth="6" />
              <circle cx="205" cy="50" r="11" className="fill-muted" />
              <circle cx="228" cy="50" r="11" className="fill-muted" />
              <circle cx="216" cy="70" r="11" className="fill-muted" />
              <text x="220" y="112" fontSize="10" textAnchor="middle" className="fill-foreground">Thick bundle: may not fit</text>
            </g>
          </svg>
        </Figure>
      </section>

      <section id="ac-only-vs-ac-dc">
        <KeyIdea title="Confirm your meter actually reads AC current">
          Not every clamp meter reads current the same way — standard AC-only clamp meters use a
          current transformer that specifically can&apos;t sense DC current, while AC/DC clamp meters
          use a different (Hall-effect) sensing method that handles both. Check our{" "}
          <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
            clamp meter buying guide
          </Link>{" "}
          before assuming a given meter covers the current type you need.
        </KeyIdea>
      </section>

      <section id="inrush-current">
        <h2 className="text-xl font-semibold mb-3">Can it catch a brief inrush spike?</h2>
        <p className="text-muted leading-7">
          Motors, transformers, and some electronics draw a short current surge well above their normal
          running current the instant they switch on, lasting only a fraction of a second. A standard
          clamp meter&apos;s display updates too slowly to catch that spike&apos;s true peak — it shows
          a smoothed, averaged reading rather than the instantaneous surge. Meters with a dedicated
          &quot;inrush&quot; or &quot;peak hold&quot; function are built specifically to capture this;
          an oscilloscope with a current probe shows the full shape of the spike directly, which our{" "}
          <Link href="/oscilloscopes/oscilloscope-vs-multimeter" className={link}>
            oscilloscope vs multimeter
          </Link>{" "}
          guide covers in more depth.
        </p>
      </section>

      <section id="clamp-vs-multimeter">
        <h2 className="text-xl font-semibold mb-3">Clamp meter or multimeter?</h2>
        <p className="text-muted leading-7 mb-4">
          Both read current, but in opposite ways. A multimeter becomes part of the circuit: you break it open
          and the whole load flows through the meter&apos;s fused shunt, usually limited to 10 A and often to
          short bursts. A clamp stays outside the insulation and reads the field, so the circuit keeps running
          and the limit is set by the jaw, commonly 400 A to 1,000 A. The trade-off is resolution. A clamp
          is poor at milliamps, where a multimeter&apos;s mA and µA ranges are far better, which is why our{" "}
          <Link href="/multimeters/can-you-measure-current-without-breaking-the-circuit-with-a-multimeter" className={link}>
            guide to measuring current without breaking the circuit
          </Link>{" "}
          walks through the in-between options. For DC loads such as a car battery or a solar string, see{" "}
          <Link href="/multimeters/how-to-measure-dc-current-with-a-clamp-meter" className={link}>
            how to measure DC current with a clamp meter
          </Link>
          .
        </p>
        <DataTable
          head={["", "Clamp meter", "Multimeter (series)"]}
          rows={[
            ["Circuit opened?", "No", "Yes"],
            ["Typical maximum", "400–1,000 A", "10 A (some 20 A briefly)"],
            ["Small currents", "Weak below about 1 A", "Good down to µA"],
            ["Blown-fuse risk", "None on clamp current", "Real if the leads sit in the A jack on a voltage"],
            ["Best for", "Mains loads, motors, panels", "Electronics, standby drain, sensors"],
          ]}
        />
      </section>

      <section>
        <h2 id="clamp-meters" className="text-xl font-semibold mb-3">Clamp meters we recommend</h2>
        <p className="text-muted leading-7 mb-4">
          For household and light commercial circuits, a 400 A AC clamp with True RMS covers almost
          everything: branch circuits rarely exceed 20–50 A, and True RMS keeps readings honest on dimmers,
          LED drivers and variable-speed motors. If you service HVAC equipment, an inrush mode and a
          microamp range for flame sensors earn their place. A reading that looks wrong is most often the
          two-conductor mistake above, a jaw not fully closed, or an averaging meter on a distorted waveform,
          so rule those out before suspecting the load.
        </p>
        <ProductStrip
          title="Clamp meters from our verified picks"
          items={[
            {
              name: "Milwaukee 2235-20",
              image: milwaukee.image,
              alt: "Milwaukee 2235-20 True RMS clamp meter",
              href: "/multimeters/milwaukee-2235-20-review",
              note: "True RMS, 400 A AC through a 1-inch jaw, CAT III 600V. It reads AC amps only, which is all this job needs.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "Fluke's compact True RMS clamp: 400 A AC, rated CAT III 600V and CAT IV 300V. No DC amps or backlight.",
            },
            {
              name: "Klein Tools CL445",
              image: cl445.image,
              alt: "Klein Tools CL445 HVAC clamp meter",
              href: "/multimeters/best-multimeter-for-hvac-technicians#klein-tools-cl445",
              note: "600 A AC with an inrush mode for motor start-up, plus a 0.1 µA DC range through the leads for flame sensors.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
