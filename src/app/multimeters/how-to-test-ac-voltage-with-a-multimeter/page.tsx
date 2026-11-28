import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const all = getAllPicks("multimeters");
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const kaiweets = all.find((p) => p.name === "KAIWEETS KM200s")!;
const fluke87v = all.find((p) => p.name === "Fluke 87V")!;

const description =
  "How to test AC voltage with a multimeter: the V~ setting, which jacks to use, safe probe order on an outlet, normal 120V and 240V readings and ghost voltage.";

export const metadata = buildMetadata({
  title: "How to Test AC Voltage With a Multimeter",
  description,
  path: "/multimeters/how-to-test-ac-voltage-with-a-multimeter",
  image: fluke117.image,
});

const link = "text-accent hover:underline";

/** US duplex outlet face with the three probe pairs labelled. */
function OutletDiagram() {
  return (
    <svg
      viewBox="0 0 300 220"
      className="w-full h-auto"
      role="img"
      aria-label="Face of a US 120 volt outlet. The short slot on the right is hot, the taller slot on the left is neutral and the round hole below is ground. Hot to neutral should read about 120 volts, hot to ground about 120 volts, and neutral to ground close to zero."
    >
      <rect x="20" y="20" width="120" height="180" rx="16" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <rect x="50" y="56" width="10" height="34" rx="2" className="fill-foreground" />
      <rect x="100" y="60" width="10" height="26" rx="2" className="fill-accent" />
      <path d="M72 120 a8 8 0 0 1 16 0 v10 h-16 Z" className="fill-foreground" />
      <text x="55" y="48" fontSize="12" textAnchor="middle" className="fill-muted">N</text>
      <text x="105" y="48" fontSize="12" textAnchor="middle" className="fill-accent">H</text>
      <text x="80" y="150" fontSize="12" textAnchor="middle" className="fill-muted">G</text>
      <text x="80" y="185" fontSize="11" textAnchor="middle" className="fill-muted">120 V outlet</text>
      <g fontSize="13">
        <text x="158" y="64" className="fill-foreground" fontWeight="700">H → N</text>
        <text x="216" y="64" className="fill-accent">≈120 V</text>
        <text x="158" y="110" className="fill-foreground" fontWeight="700">H → G</text>
        <text x="216" y="110" className="fill-accent">≈120 V</text>
        <text x="158" y="156" className="fill-foreground" fontWeight="700">N → G</text>
        <text x="216" y="156" className="fill-accent">≈0–2 V</text>
      </g>
      <line x1="150" y1="80" x2="292" y2="80" className="stroke-border" />
      <line x1="150" y1="126" x2="292" y2="126" className="stroke-border" />
    </svg>
  );
}

export default function HowToTestAcVoltageWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test AC Voltage With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-ac-voltage-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To test AC voltage with a multimeter, plug the black lead into COM and the red lead into the V jack, turn the
          dial to AC volts (V with a wavy line, V~), and touch the probes across the two points you want to measure;
          a US outlet should read about 120 V between the hot and neutral slots. Before and after the measurement,
          check the meter on a circuit you know is live, so a dead meter or a blown fuse can&apos;t fool you into
          thinking a live wire is safe. This guide covers the setup, the safe probe order, what normal readings look
          like on 120 V, 240 V and low-voltage transformers, and the readings that mislead beginners.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 digital multimeter set to AC volts",
        caption: (
          <>
            A CAT III rated meter is the right tool for outlets and panels. See our{" "}
            <Link href="/multimeters/fluke-117-review" className={link}>
              Fluke 117 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "before", label: "Before you start" },
        { id: "causes", label: "Readings that look wrong" },
        { id: "setup", label: "1. Set the dial and jacks" },
        { id: "leads", label: "2. Check the test leads" },
        { id: "prove", label: "3. Prove the meter on a live source" },
        { id: "measure", label: "4. Measure the circuit" },
        { id: "read", label: "5. Read and record" },
        { id: "reprove", label: "6. Prove the meter again" },
        { id: "expected", label: "Normal AC voltages" },
        { id: "true-rms", label: "True RMS and ghost voltage" },
        { id: "meters", label: "Meters for AC voltage" },
      ]}
      faq={[
        {
          q: "What setting do I use to test AC voltage on a multimeter?",
          a: "Use the AC volts position, marked V with a wavy line (V~) or VAC. On an auto-ranging meter that is all you need. On a manual-ranging meter pick the first range above the voltage you expect, such as 200 V or 600 V for a 120 V outlet. Never use the DC volts or amps position for mains: DC reads near zero, and the amps jack can short the outlet.",
        },
        {
          q: "How can you tell if a voltage is AC or DC?",
          a: "Read it on both settings. A pure AC source reads its value on V~ and close to zero on DC volts, while a battery or DC supply does the reverse. Wall outlets, transformers' secondaries and generator outputs are AC; batteries, USB ports and adapter outputs are DC. Some meters, like the Fluke 117, have an auto mode that picks AC or DC for you.",
        },
        {
          q: "Which is better, AC or DC?",
          a: "Neither is better overall; they suit different jobs. AC is easy to step up or down with transformers, which is why it is used for power distribution and wall outlets. DC is what electronics and batteries need, so devices convert AC to DC internally or in an adapter. For measuring, both are routine on any multimeter, as long as the dial matches the source.",
        },
        {
          q: "Why does my meter show voltage on a wire that is switched off?",
          a: "That is usually ghost voltage: an unconnected wire running beside live wires picks up voltage by capacitive coupling, and a high-impedance digital meter reads it as anything from a few volts to near line voltage. It can't deliver real current. A meter with a low-impedance (LoZ) mode loads the wire and makes ghost readings collapse toward zero, while a truly live wire holds its voltage.",
        },
        {
          q: "Is 125 volts at an outlet too high?",
          a: "Usually not. Utilities in the US typically aim to keep 120 V service within about 114 to 126 V under the ANSI C84.1 standard, so 125 V is inside the normal band. Readings consistently above about 127 V or below about 110 V, or voltage that swings when large appliances start, are worth reporting to the utility or an electrician.",
        },
        {
          q: "Can I test AC voltage without touching the wires?",
          a: "A non-contact voltage detector tells you whether voltage is present but not how much. To get a number, you need probe contact or, for current rather than voltage, a clamp meter. Use the non-contact detector as a quick first check, then confirm with the meter's probes, because detectors can miss shielded cable and false-alert on ghost voltage.",
        },
      ]}
      next={[
        {
          href: "/multimeters/ac-vs-dc-voltage",
          title: "AC vs. DC Voltage",
          desc: "What the two kinds of voltage are, RMS versus peak, and where each one is used.",
        },
        {
          href: "/multimeters/how-to-check-240-voltage-with-a-multimeter",
          title: "How to Check 240 Voltage With a Multimeter",
          desc: "Dryer, range and water heater circuits: leg-to-leg and leg-to-neutral readings.",
        },
      ]}
    >
      <Callout title="Mains AC can kill: work within your limits">
        A 120 V or 240 V outlet can deliver a fatal shock. Use a meter rated at least CAT II for outlets and CAT III
        for panels, with intact leads and finger guards. Hold both probes by their insulated grips, keep one hand
        away from grounded metal, and never measure inside a breaker panel unless you are trained to. If an outlet is
        hot to the touch, smells burned or sparks, turn off its breaker and call an electrician.
      </Callout>

      <section>
        <h2 id="before" className="text-xl font-semibold mb-3">Before you start: what AC voltage is</h2>
        <p className="text-muted leading-7 mb-4">
          AC voltage reverses direction many times a second, 60 times in North America and 50 in most other countries.
          A meter on V~ reports the RMS value, the equivalent heating value of the wave, which is the number printed on
          equipment: a 120 V outlet is 120 V RMS even though its peak is about 120 × 1.414 ≈ 170 V. That is why the
          meter&apos;s safety rating matters even on &quot;only&quot; 120 V circuits. For the theory side, our{" "}
          <Link href="/multimeters/ac-vs-dc-voltage" className={link}>
            AC vs. DC voltage explainer
          </Link>{" "}
          goes deeper; this page is the hands-on procedure.
        </p>
        <Figure
          caption={
            <>
              On a correctly wired US outlet, hot to neutral and hot to ground both read close to line voltage, while
              neutral to ground reads near zero. Wider slot is neutral, shorter slot is hot.
            </>
          }
        >
          <OutletDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">AC readings that look wrong, and why</h2>
        <DataTable
          head={["What you see", "Likely cause", "How to check", "Fix or next step"]}
          rows={[
            ["0 V on an outlet that should be live", "Dial on DC, blown meter fuse, or tripped breaker/GFCI", "Re-prove the meter on a known outlet", "Fix the setting, reset the GFCI or breaker"],
            ["Reading jumps around or shows a few volts", "Probe not seated, or ghost voltage", "Firm contact; try LoZ mode", "Repeat with good contact or LoZ"],
            ["About 120 V hot to neutral, 0 V hot to ground", "No ground connection at the outlet", "Neutral to ground also reads 0", "Electrician to restore the ground"],
            ["Neutral to ground reads several volts", "Heavy load on a long or loose neutral", "Compare with loads on and off", "Electrician if it stays above a few volts"],
            ["120 V instead of 240 V on a dryer outlet", "Probes on one leg and neutral, or a lost leg", "Measure leg to leg", "See the 240 V guide"],
            ["Voltage swings when appliances start", "Undersized wiring or loose connection", "Log min/max during a start", "Electrician or utility"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="setup">Set the dial and plug in the leads</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Black lead into COM, red lead into the jack marked V (often shared with Ω). Never leave the red lead in the A
          or mA jack: those jacks connect almost straight through the meter, and touching an outlet with them creates
          a short that can blow the meter fuse or worse. Turn the dial to V~. On manual meters, choose the next range
          above the expected voltage. Some meters label it ACV or show a sine-wave symbol; our{" "}
          <Link href="/multimeters/multimeter-symbols-explained" className={link}>
            multimeter symbols guide
          </Link>{" "}
          shows them all.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="leads">Check the test leads</StepHeading>
        <p className="text-muted leading-7">
          Look over both leads for cracked insulation, exposed metal near the probe tips and loose banana plugs. Then
          switch to resistance, touch the probe tips together, and the meter should read well under 1 Ω. A reading
          that flickers as you flex the cable means a broken conductor inside, which can make a live circuit read zero.
          Replace damaged leads before measuring mains; the steps for spotting a failing lead are in{" "}
          <Link href="/multimeters/how-to-tell-if-multimeter-test-leads-are-bad" className={link}>
            how to tell if test leads are bad
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={3} id="prove">Prove the meter on a known live source</StepHeading>
        <p className="text-muted leading-7">
          Measure an outlet you know works, ideally one you just used to power a lamp. You should see roughly 114 to
          126 V. This proves the meter, its setting and its leads all work before you trust a reading on the circuit
          you are actually checking. Electricians call this the live-dead-live test, and it is the habit that stops
          a flat battery or open fuse from passing a live wire as dead.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="measure">Measure the circuit</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Insert the black probe first, into the neutral (wider) slot, then the red probe into the hot (shorter) slot.
          Removing them, take the red probe out first. Keep the probes straight in the slots rather than angled, so the
          tips reach the contacts. Then repeat hot to ground and neutral to ground. On a light fixture or switch, the
          same principle applies, but the circuit must be energized to read voltage, so keep your fingers behind the
          probe guards and stay clear of other terminals.
        </p>
        <Figure caption={<>An illustrative healthy reading from hot to neutral on a US outlet.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="121.4" unit="V~" mode="AC volts  H → N" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={5} id="read">Read and record the result</StepHeading>
        <p className="text-muted leading-7">
          Write the three readings down. Hot to neutral and hot to ground should be close to each other and within the
          normal band. Neutral to ground should be near zero, typically under about 2 V with light load. Use the HOLD
          button if you can&apos;t look at the display while probing, and MIN/MAX if you are hunting voltage that
          dips when something starts. If the ground readings look odd, our{" "}
          <Link href="/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter" className={link}>
            outlet ground test
          </Link>{" "}
          explains each pattern, including bootleg grounds.
        </p>
      </section>

      <section>
        <StepHeading n={6} id="reprove">Prove the meter again</StepHeading>
        <p className="text-muted leading-7">
          Go back to the known-good outlet and confirm the meter still reads normally. If you were checking that a
          circuit is dead before working on it, this final step is not optional: it is what confirms the zero reading
          you just took was real. If anything about the result surprises you, stop and get an electrician rather than
          opening the box.
        </p>
      </section>

      <section>
        <h2 id="expected" className="text-xl font-semibold mb-3">Normal AC voltages around the house</h2>
        <p className="text-muted leading-7 mb-4">
          Nominal is the label value; real readings wander. For 120 V service, ANSI C84.1 Range A works out to 114 to
          126 V (±5%), and for 240 V it is 228 to 252 V. Apartment buildings with three-phase service often give
          208 V between hots instead of 240 V. Low-voltage AC from transformers runs higher than its label with no load,
          which is normal: a 24 V thermostat transformer can read 26 to 28 V unloaded.
        </p>
        <Figure caption={<>Typical nominal AC voltages you&apos;ll meet in a US home. Your readings will vary within normal tolerance.</>}>
          <BarChart
            items={[
              { label: "240 V appliance circuit", value: 240, display: "240 V" },
              { label: "208 V (three-phase building)", value: 208, display: "208 V" },
              { label: "120 V outlet", value: 120, display: "120 V", highlight: true },
              { label: "HVAC control transformer", value: 24, display: "24 V" },
              { label: "Doorbell transformer", value: 16, display: "16 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Doorbell transformers commonly output 10, 16 or 24 V depending on the chime, and the value is printed on the
          transformer. If you are chasing a low-voltage fault, see our{" "}
          <Link href="/multimeters/how-to-test-a-doorbell-transformer-with-a-multimeter" className={link}>
            doorbell transformer test
          </Link>
          .
        </p>
      </section>

      <section id="true-rms">
        <KeyIdea title="True RMS and ghost voltage">
          Basic meters assume a clean sine wave and scale the average to RMS. On outlets that is fine, but on the
          output of dimmers, variable-speed drives or inverters the wave is distorted and an averaging meter can be
          off by a large margin. A True RMS meter measures the actual heating value and stays accurate. Separately,
          high-impedance digital meters (around 10 MΩ input) can show tens of volts on a disconnected wire that runs
          next to live ones. A LoZ setting, like the one on the Fluke 117, drops the input impedance so phantom
          readings collapse and only real voltage remains.
        </KeyIdea>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for testing AC voltage</h2>
        <p className="text-muted leading-7 mb-4">
          For outlets and appliance circuits, pick a meter with a CAT III rating, True RMS and, ideally, a low
          impedance mode. Homeowners checking a few outlets can start with a budget True RMS meter; anyone working
          inside panels or on motors and drives benefits from a higher category rating.
        </p>
        <ProductStrip
          title="Meters for AC voltage checks"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS electrician's multimeter",
              href: "/multimeters/fluke-117-review",
              note: "True RMS, CAT III 600V, LoZ for ghost voltage and AutoVolt AC/DC selection: built for outlet and circuit work.",
            },
            {
              name: "KAIWEETS KM200s",
              image: kaiweets.image,
              alt: "KAIWEETS KM200s True RMS multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Budget True RMS meter for occasional outlet checks; CAT II 600V, so keep it out of service panels.",
            },
            {
              name: "Fluke 87V",
              image: fluke87v.image,
              alt: "Fluke 87V industrial True RMS multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "CAT III 1000V / CAT IV 600V and a low-pass filter for accurate AC readings on motor drives.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
