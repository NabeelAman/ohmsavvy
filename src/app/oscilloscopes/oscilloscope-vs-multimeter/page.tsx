import Link from "@/components/AppLink";
// Specs added 2026-12-05: Fluke 117 DC volts ±(0.5% + 2), 6,000 counts, 6.000 V range (Fluke 110 Series datasheet, as
// cited on /multimeters/fluke-115-vs-fluke-117); Rigol DS1054Z 8-bit, 1 GSa/s (Rigol DS1000Z datasheet); FNIRSI 2C53T
// 50 MHz, 2 ch, 19,999-count True RMS meter, 50 kHz generator, 300 g, 1 Kpts, 2.8-inch screen (FNIRSI 2C53T Pick, per
// fnirsi.com). Scope ±3% of full scale is a hedged typical value, not a Rigol figure; error figures are arithmetic.
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  InfoCards,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  ScopeScreen,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { picks as meterPicks } from "../../multimeters/best-multimeters/page";
import { picks } from "../best-beginner-oscilloscopes/page";

const description =
  "Oscilloscope vs multimeter: which tool fits which job, where they overlap, why a meter is better for steady values and a scope for signals changing over time.";

export const metadata = buildMetadata({
  title: "Oscilloscope vs Multimeter: Which to Use",
  description,
  path: "/oscilloscopes/oscilloscope-vs-multimeter",
});

const rigol = picks.find((p) => p.name === "Rigol DS1054Z")!;
const fluke = meterPicks.find((p) => p.name === "Fluke 117")!;

const linkCls = "text-accent hover:underline";

export default function OscilloscopeVsMultimeterPage() {
  return (
    <HowToShell
      title="When to Use an Oscilloscope vs a Multimeter"
      description={description}
      published="2026-10-20"
      updated="2026-12-05"
      path="/oscilloscopes/oscilloscope-vs-multimeter"
      category="oscilloscopes"
      intro={
        <>
          Oscilloscope vs multimeter: use a multimeter when you need one accurate number for a value
          that holds still, such as a battery voltage, a resistor or a current draw, and an
          oscilloscope when you need to see how a signal changes over time. A meter is typically
          several times more accurate on steady DC, while a scope is the only one of the two that
          shows switching, ripple, noise and timing. This guide shows which tool fits which
          measurement, how their accuracy compares, where they overlap, and why most electronics
          benches end up with both.
        </>
      }
      aside={{
        image: rigol.image,
        alt: "Rigol DS1054Z four-channel digital benchtop oscilloscope",
        caption: (
          <>
            A bench scope like the{" "}
            <Link href="/oscilloscopes/rigol-ds1054z-review" className={linkCls}>
              Rigol DS1054Z
            </Link>{" "}
            complements a multimeter rather than replacing it. Compare options in our{" "}
            <Link href="/oscilloscopes/best-beginner-oscilloscopes" className={linkCls}>
              beginner scope picks
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "short-answer", label: "The short answer" },
        { id: "side-by-side", label: "Side by side" },
        { id: "multimeter-jobs", label: "Jobs for the multimeter" },
        { id: "oscilloscope-jobs", label: "Jobs for the oscilloscope" },
        { id: "overlap", label: "Where the two tools overlap" },
        { id: "accuracy", label: "Multimeter vs oscilloscope accuracy" },
        { id: "scope-as-meter", label: "Can a scope be used as a multimeter?" },
        { id: "why-both", label: "Why most benches have both" },
        { id: "choosing-a-scope", label: "Choosing a scope for your meter" },
      ]}
      faq={[
        {
          q: "Can an oscilloscope replace a multimeter?",
          a: "Not fully. A scope can read DC and AC voltage and work out frequency, but it cannot measure resistance or continuity, it only measures current indirectly through a shunt or current probe, and its vertical accuracy is typically coarser than a meter's. Bench scopes are also unsuited to direct mains work without isolation. Most people keep a multimeter even after buying a scope.",
        },
        {
          q: "Why does my multimeter show a different AC voltage than my oscilloscope?",
          a: "Usually because they are reporting different things. A meter on AC volts shows RMS, while a scope often displays peak-to-peak by default. A 10 Vpp sine is 5 V peak and about 3.54 V RMS, so both can be correct. Other causes are a meter that is not True RMS reading a non-sine wave, or a signal above the meter's rated AC frequency range.",
        },
        {
          q: "Can a multimeter measure frequency?",
          a: "Many can, through a Hz mode, as long as the signal is clean, repetitive and within the meter's rated frequency and voltage range. The meter simply counts cycles, so noise or extra edges can make the reading jump or come out wrong, and you cannot see why. A scope shows the waveform behind the number, which is the deciding factor on noisy or irregular signals.",
        },
        {
          q: "Should a beginner buy a multimeter or an oscilloscope first?",
          a: "A multimeter first, for almost everyone. It covers the checks most projects need, such as supply voltages, resistor values, continuity and current draw, and it is small and quick to use. An oscilloscope becomes worth adding once your projects involve signals that switch, oscillate or communicate, such as PWM, clocks, audio or serial data, where the shape over time matters.",
        },
        {
          q: "What does a multimeter show when measuring a PWM signal?",
          a: "On DC volts a meter typically settles near the average of the waveform, which is the high level multiplied by the duty cycle: a 5 V signal high 20% of the time averages about 1 V. The exact reading depends on how the meter filters a fast-changing input. It tells you nothing about the pulse height, frequency or edges, which only the scope shows.",
        },
        {
          q: "Is a multimeter more accurate than an oscilloscope?",
          a: "For steady DC voltage, yes, usually by several times. The Fluke 117 is specified at ±(0.5% + 2 counts) of the reading, while entry-level scopes commonly specify DC gain accuracy as a few percent of full scale. On a 3.3 V rail that works out to roughly ±19 mV for the meter against ±120 mV or more for a typical scope. The scope wins on anything that changes quickly.",
        },
        {
          q: "Why is a DMM more accurate than an oscilloscope?",
          a: "Because they are optimized for opposite jobs. A DMM typically takes a few slow, high-resolution readings per second and averages out noise, quoting accuracy as a percentage of the reading. A scope samples very fast, usually at 8 bits, and quotes gain accuracy as a percentage of full scale. Speed and bandwidth cost precision, so scopes trade one for the other.",
        },
      ]}
      next={[
        {
          href: "/oscilloscopes/what-is-an-oscilloscope",
          title: "What Is an Oscilloscope?",
          desc: "What a scope shows, the main types, and the specs that matter when choosing one.",
        },
        {
          href: "/multimeters/how-to-use-a-multimeter",
          title: "How to Use a Multimeter",
          desc: "Every multimeter mode a beginner needs, from DC voltage to measuring current safely.",
        },
      ]}
    >
      <Callout title="Safety: the two tools are not interchangeable on mains">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            For checking outlets, household wiring and other mains circuits, the usual tool is a
            multimeter whose CAT rating covers that circuit, used with leads rated to match.
          </li>
          <li>
            A bench scope&apos;s probe ground clip is normally connected to mains earth through the
            power cord. Clipping it to a point that isn&apos;t at earth potential, such as anywhere
            on a mains-connected, non-isolated circuit, creates a short through the ground lead that
            can cause damage, fire or injury.
          </li>
          <li>
            Never remove or defeat the scope&apos;s earth to work around this. If you genuinely need
            to see a mains-side waveform, use an isolation transformer on the device under test, a
            differential probe, or an isolated-channel or handheld scope rated for the job.
          </li>
          <li>
            Check the maximum input and CAT rating on both the scope and the probe. Standard 1x/10x
            probes are not for mains work unless their rating explicitly covers it.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="short-answer" className="text-xl font-semibold mb-3">The short answer</h2>
        <KeyIdea title="Rule of thumb">
          If the value you care about is steady, or you only need its average or RMS, reach for the
          multimeter. If you care about how the signal changes over time (its shape, frequency,
          edges, noise or timing against another signal), you need the oscilloscope.
        </KeyIdea>
        <p className="mt-5 text-muted leading-7 mb-4">
          Put another way: start from the question you are asking. If the answer is one steady
          value, use the meter; if the answer depends on what the signal does over time, use the
          scope. The guide below sorts common questions that way.
        </p>
        <Figure
          caption={
            <>
              A quick decision guide. Questions with a single steady answer go to the multimeter;
              questions about shape, timing or brief events go to the oscilloscope.
            </>
          }
        >
          <DataTable
            head={["What you need to know", "Steady or changing?", "Reach for"]}
            rows={[
              ["Is this supply rail at 5 V?", "Steady value", "Multimeter"],
              ["What is this resistor's value?", "Steady value", "Multimeter"],
              ["Is this fuse or cable continuous?", "Steady value", "Multimeter"],
              ["How much current does the circuit draw?", "Steady value", "Multimeter"],
              ["Is there ripple or noise on the rail?", "Changing in time", "Oscilloscope"],
              ["Are this square wave's edges clean?", "Changing in time", "Oscilloscope"],
              ["Is the PWM duty cycle what I set?", "Changing in time", "Oscilloscope"],
              ["Does a brief dropout ever happen?", "Changing in time", "Oscilloscope"],
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="side-by-side" className="text-xl font-semibold mb-3">Side by side</h2>
        <p className="text-muted leading-7 mb-4">
          The details vary by model, but the general split between the two instruments looks like
          this:
        </p>
        <DataTable
          head={["", "Multimeter", "Oscilloscope"]}
          rows={[
            ["What it shows", "A single number per measurement", "A graph of voltage against time"],
            ["Measures", "Voltage, resistance, continuity, usually current; often frequency, capacitance and more", "Voltage over time; time and frequency are derived from the trace"],
            ["Steady DC voltage", "Usually the more precise tool", "Works, but vertical accuracy is typically coarser"],
            ["Resistance and continuity", "Yes", "No"],
            ["Current", "Yes, wired in series (or a clamp meter)", "Only indirectly, e.g. via a shunt resistor or current probe"],
            ["Fast or changing signals", "Shows an average or RMS value, or an unstable reading", "Shows the actual waveform"],
            ["Comparing two signals", "No", "Yes, on a 2- or 4-channel scope"],
            ["Mains work", "Yes, with an appropriate CAT rating", "Only with isolation or differential probing"],
            ["Portability", "Pocket-sized and battery powered", "Mostly bench units; handhelds exist"],
          ]}
        />
      </section>

      <section>
        <h2 id="multimeter-jobs" className="text-xl font-semibold mb-3">Jobs where the multimeter is the right tool</h2>
        <p className="text-muted leading-7 mb-5">
          Plenty of everyday electronics work never needs a scope. These are the measurements a
          multimeter does better, faster or more safely:
        </p>
        <InfoCards
          items={[
            { label: "Battery and supply checks", desc: "Is this rail at 5 V? One precise DC number is all you need." },
            { label: "Resistance", desc: "Checking resistor values and wiring, with the circuit unpowered." },
            { label: "Continuity", desc: "The beep test for fuses, cables, switches and solder joints." },
            { label: "Current draw", desc: "In series on low-voltage circuits, or a clamp meter for larger loads." },
            { label: "Outlets and mains wiring", desc: "With a CAT-rated meter and leads suited to the circuit." },
            { label: "Quick field checks", desc: "Pocketable, battery powered and fast to set up." },
          ]}
        />
        <p className="text-muted leading-7 mt-5">
          Our{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={linkCls}>
            multimeter how-to
          </Link>{" "}
          covers each of these modes step by step, and the{" "}
          <Link href="/multimeters/best-multimeters" className={linkCls}>
            multimeter comparison
          </Link>{" "}
          lists spec-checked options.
        </p>
      </section>

      <section>
        <h2 id="oscilloscope-jobs" className="text-xl font-semibold mb-3">Jobs where you need the oscilloscope</h2>
        <p className="text-muted leading-7 mb-4">
          The scope earns its place whenever the answer depends on what happens within a fraction of
          a second. A classic example is PWM, the rapid on-off switching a microcontroller uses to
          dim an LED or control a motor:
        </p>
        <Figure
          caption={
            <>
              A 0 to 5 V PWM signal at 2 V/div and 0.5 ms/div. One cycle spans 2 divisions (1 ms,
              so 1 kHz) and the signal is high for about 20% of each cycle. A multimeter on DC volts
              tends to show something near the 1 V average, depending on the meter; the scope
              shows the actual 5 V pulses.
            </>
          }
        >
          <ScopeScreen
            wave="pulse"
            cycles={5}
            amplitude={1.25}
            labels={{ left: "2 V/div", right: "0.5 ms/div" }}
            marks={[
              { x1: 0, y1: 2, x2: 2, y2: 2, text: "1 cycle = 2 div" },
              { x1: 2.6, y1: 2.75, x2: 2.6, y2: 5.25, text: "2.5 div = 5 V" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">Other jobs that call for a scope:</p>
        <ul className="space-y-2 text-muted leading-7 list-disc pl-5">
          <li>
            <strong className="text-foreground">Ripple and noise</strong> on a power rail. A meter
            may read a tidy 5.0 V while the scope shows switching noise riding on top.
          </li>
          <li>
            <strong className="text-foreground">Signal shape</strong>: whether a square wave has
            clean edges, ringing or slow, rounded transitions.
          </li>
          <li>
            <strong className="text-foreground">Digital communication</strong>: seeing UART, I2C or
            SPI activity, or confirming a clock line is actually toggling.
          </li>
          <li>
            <strong className="text-foreground">Timing between signals</strong>: on a multi-channel
            scope, how one edge lines up against another.
          </li>
          <li>
            <strong className="text-foreground">Intermittent faults</strong>: a single-shot
            capture can catch a brief dropout that a meter would never register. See{" "}
            <Link href="/oscilloscopes/how-to-trigger-an-oscilloscope" className={linkCls}>
              how to trigger an oscilloscope
            </Link>
            .
          </li>
        </ul>
      </section>

      <section>
        <h2 id="overlap" className="text-xl font-semibold mb-3">Where the two tools overlap</h2>
        <p className="text-muted leading-7 mb-4">
          Some measurements can be made with either instrument, and knowing the difference helps
          you pick the right one:
        </p>
        <ul className="space-y-3 text-muted leading-7 list-disc pl-5">
          <li>
            <strong className="text-foreground">DC voltage.</strong> Both read it. The multimeter is
            usually the more precise instrument for a steady value; the scope tells you whether the
            value is actually steady. Many entry-level scopes have a vertical accuracy of a few
            percent, so check your model&apos;s datasheet before relying on a scope for precise DC
            readings.
          </li>
          <li>
            <strong className="text-foreground">AC voltage.</strong> A True RMS multimeter gives
            the RMS value directly. A scope shows peak-to-peak and shape, and most digital scopes
            can calculate RMS too. For a pure sine, Vrms = Vpk ÷ √2; for other shapes, the
            relationship differs. Read more in{" "}
            <Link href="/oscilloscopes/how-to-measure-voltage-with-an-oscilloscope" className={linkCls}>
              how to measure voltage with an oscilloscope
            </Link>
            .
          </li>
          <li>
            <strong className="text-foreground">Frequency.</strong> Many multimeters have a Hz
            mode that works on clean, repetitive signals within the meter&apos;s rated range. A
            scope lets you see the waveform you are measuring, which matters when the signal is
            noisy or irregular. See{" "}
            <Link href="/oscilloscopes/how-to-measure-frequency-with-an-oscilloscope" className={linkCls}>
              how to measure frequency with an oscilloscope
            </Link>
            .
          </li>
        </ul>
        <p className="text-muted leading-7 mt-5 mb-4">
          The figure below shows the AC case. The same 100 Hz sine wave goes to both instruments.
          The meter boils it down to one RMS number; the scope shows the whole wave, from which you
          can read the peak-to-peak voltage and the period, and check that it really is a clean
          sine before trusting the RMS conversion.
        </p>
        <Figure
          caption={
            <>
              One sine wave, two views. The scope at 2 V/div and 2 ms/div shows 5 divisions peak to
              peak (10 Vpp, so 5 V peak) and one cycle every 5 divisions (10 ms, so 100 Hz). A True
              RMS meter on AC volts shows 3.54 V, which is 5 V ÷ √2. The numbers agree; only the
              scope shows the shape.
            </>
          }
        >
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <MeterReadout value="3.54" unit="V AC" mode="AC V" />
            <ScopeScreen
              wave="sine"
              cycles={2}
              amplitude={2.5}
              labels={{ left: "2 V/div", right: "2 ms/div" }}
              marks={[
                { x1: 1.25, y1: 0.6, x2: 6.25, y2: 0.6, text: "1 cycle = 5 div" },
                { x1: 0.6, y1: 1.5, x2: 0.6, y2: 6.5, text: "10 Vpp" },
              ]}
            />
          </div>
        </Figure>
      </section>

      <section>
        <h2 id="accuracy" className="text-xl font-semibold mb-3">Multimeter vs oscilloscope accuracy: why the DMM wins on DC</h2>
        <p className="text-muted leading-7 mb-4">
          A digital multimeter (DMM) is more accurate than an oscilloscope on a steady voltage
          because it is built for one number, not for speed. A handheld meter typically averages
          its input over a long, slow conversion with thousands of counts of resolution and states
          accuracy as a percentage of the reading. A scope digitizes hundreds of millions of samples
          a second, usually at 8 bits, and states DC gain accuracy as a percentage of full scale, so
          its error stays the same size however small your signal is on screen.
        </p>
        <DataTable
          head={["", "Fluke 117 (DMM)", "Rigol DS1054Z (scope)"]}
          rows={[
            ["Resolution", "6,000 counts", "8 bits = 256 levels across the screen"],
            ["Accuracy stated as", "% of reading + counts", "% of full scale (check the datasheet)"],
            ["DC volts spec", "±(0.5% + 2) per Fluke", "Typically a few % of full scale on entry-level scopes"],
            ["Speed", "A few readings per second", "Up to 1 GSa/s per Rigol"],
          ]}
        />
        <p className="text-muted leading-7 mt-4 mb-4">
          Worked example for a 3.30 V logic rail. On the Fluke 117&apos;s 6.000 V range the allowed
          error is 0.5% of 3.30 V (16.5 mV) plus 2 counts of 1 mV, so about ±19 mV. A scope with an
          assumed ±3% of full scale gain spec, set to 0.5 V/div so eight divisions span 4 V, allows
          ±120 mV; left at 1 V/div (an 8 V span) it allows ±240 mV. The 8-bit step alone is
          4 V ÷ 256 ≈ 16 mV at 0.5 V/div, nearly the meter&apos;s entire error band.
        </p>
        <Figure
          caption={
            <>
              Allowed error on a 3.30 V DC reading. The meter figure uses Fluke&apos;s published
              117 spec; the scope figures assume a ±3% of full scale gain spec, which is common but
              varies by model. Arithmetic, not measurements. Lower is better.
            </>
          }
        >
          <BarChart
            items={[
              { label: "Fluke 117, 6 V range", value: 19, display: "±19 mV", highlight: true },
              { label: "Scope at 0.5 V/div", value: 120, display: "±120 mV" },
              { label: "Scope at 1 V/div", value: 240, display: "±240 mV" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The practical rule: read the number from the meter and the shape from the scope, and fill
          as much of the scope screen as possible when you do want a scope voltage. When the two
          disagree on AC, the cause is usually RMS against peak-to-peak or a non-sine waveform, not
          accuracy; our guide to{" "}
          <Link
            href="/oscilloscopes/why-does-an-oscilloscope-show-different-voltage-readings-from-a-multimeter"
            className={linkCls}
          >
            why a scope and a multimeter show different readings
          </Link>{" "}
          works through each cause, and{" "}
          <Link href="/oscilloscopes/how-to-set-volts-per-division-on-an-oscilloscope" className={linkCls}>
            setting volts per division
          </Link>{" "}
          shows how to get the most resolution from the screen.
        </p>
      </section>

      <section>
        <h2 id="scope-as-meter" className="text-xl font-semibold mb-3">Can you use an oscilloscope as a multimeter?</h2>
        <p className="text-muted leading-7 mb-4">
          Only for voltage and frequency. A scope&apos;s automatic measurements give mean (DC), RMS
          and frequency readings that stand in for a meter&apos;s volts and Hz modes, with the lower
          DC accuracy shown above. It has no resistance, continuity, diode or capacitance function,
          and it reads current only through a shunt resistor or a current probe.
        </p>
        <DataTable
          head={["Meter function", "On a bench scope?", "How"]}
          rows={[
            ["DC volts", "Yes, less precisely", "Mean or average measurement"],
            ["AC volts", "Yes", "RMS measurement (the scope computes it from the trace)"],
            ["Frequency", "Yes", "Frequency or period measurement"],
            ["Current", "Indirectly", "Volts across a known shunt, or a current probe"],
            ["Resistance, continuity", "No", "Use the meter"],
            ["Diode test, capacitance", "No", "Use the meter"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want an &quot;o-scope multimeter&quot; in one box, handheld 3-in-1 instruments
          exist. The{" "}
          <Link href="/oscilloscopes/fnirsi-2c53t-vs-fnirsi-1014d" className={linkCls}>
            FNIRSI 2C53T
          </Link>
          , for example, combines a 50 MHz two-channel scope with a 19,999-count True RMS multimeter
          and a 50 kHz generator in a 300 g handheld, per FNIRSI. The trade-off is a basic scope
          side, with 1 Kpts of memory and a 2.8-inch screen, so a dedicated bench scope plus a
          separate meter remains the stronger pair.
        </p>
      </section>

      <section>
        <h2 id="why-both" className="text-xl font-semibold mb-3">Why most benches have both</h2>
        <p className="text-muted leading-7">
          A typical debugging session uses the two together. The multimeter confirms the basics
          (power is present, the rail is the right voltage, a connection is continuous), and the
          scope then answers the harder question of what the signal is doing. They are also cheap
          insurance against each other&apos;s blind spots: a meter can&apos;t show you noise, and a
          scope can&apos;t measure resistance. If you are starting out, a multimeter usually comes
          first because it covers more everyday jobs. Add a scope once your projects involve
          anything that switches, oscillates or communicates.
        </p>
        <div className="mt-6">
          <ProductStrip
            title="Two tools, two jobs"
            items={[
              {
                name: "Fluke 117",
                image: fluke.image,
                alt: "Fluke 117 True-RMS digital multimeter",
                href: "/multimeters/fluke-117-review",
                note: "A True-RMS digital multimeter for electrical work.",
              },
              {
                name: "Rigol DS1054Z",
                image: rigol.image,
                alt: "Rigol DS1054Z four-channel digital bench oscilloscope",
                href: "/oscilloscopes/rigol-ds1054z-review",
                note: "50MHz, 4 channels, 1 GSa/s, with a 7-inch display.",
              },
            ]}
          />
        </div>
      </section>

      <section>
        <h2 id="choosing-a-scope" className="text-xl font-semibold mb-3">Choosing a scope to go with your meter</h2>
        <p className="text-muted leading-7">
          For hobby and repair work, an entry-level digital bench scope is the usual next step. The{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-review" className={linkCls}>
            Rigol DS1054Z
          </Link>{" "}
          (4 channels, 50MHz, 1 GSa/s) and{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={linkCls}>
            Siglent SDS1104X-E
          </Link>{" "}
          (4 channels, 100MHz, 1 GSa/s) are common choices, while the{" "}
          <Link href="/oscilloscopes/hantek-dso2d10-review" className={linkCls}>
            Hantek DSO2D10
          </Link>{" "}
          adds a built-in waveform generator to a 2-channel, 100MHz scope. If you only need to look
          at slow or audio-range signals, the pocket-sized{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-review" className={linkCls}>
            FNIRSI DSO152
          </Link>{" "}
          (1 channel, 200kHz) is a much smaller step. The{" "}
          <Link href="/oscilloscopes/oscilloscope-buying-guide" className={linkCls}>
            oscilloscope buying guide
          </Link>{" "}
          explains how much{" "}
          <Link href="/oscilloscopes/what-is-oscilloscope-bandwidth" className={linkCls}>
            bandwidth
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/what-does-gsa-s-mean" className={linkCls}>
            sample rate
          </Link>{" "}
          you really need. Once it arrives,{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope" className={linkCls}>
            how to use an oscilloscope
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/how-to-read-an-oscilloscope" className={linkCls}>
            how to read the screen
          </Link>{" "}
          will get you to your first measurement.
        </p>
      </section>
    </HowToShell>
  );
}
