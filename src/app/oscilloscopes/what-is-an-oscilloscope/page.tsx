import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  FlowDiagram,
  FrontPanel,
  HowToShell,
  InfoCards,
  KeyIdea,
  ProductStrip,
  ScopeScreen,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-beginner-oscilloscopes/page";

const description =
  "What is an oscilloscope? A plain-English guide to what a scope shows, how it differs from a multimeter, the main types, and what people actually use one for.";

export const metadata = buildMetadata({
  title: "What Is an Oscilloscope? A Beginner Explainer",
  description,
  path: "/oscilloscopes/what-is-an-oscilloscope",
});

const rigol = picks.find((p) => p.name === "Rigol DS1054Z")!;
const siglent = picks.find((p) => p.name === "Siglent SDS1104X-E")!;
const fnirsi = picks.find((p) => p.name === "FNIRSI DSO152")!;

const linkCls = "text-accent hover:underline";

export default function WhatIsAnOscilloscopePage() {
  return (
    <HowToShell
      title="What Is an Oscilloscope?"
      description={description}
      path="/oscilloscopes/what-is-an-oscilloscope"
      category="oscilloscopes"
      published="2026-10-20"
      intro={
        <>
          An oscilloscope (often shortened to &quot;scope&quot; or &quot;o-scope&quot;) is an
          electronic test instrument that draws a graph of voltage over time, so you can see what an
          electrical signal is actually doing instead of reading a single number. Where a
          multimeter tells you &quot;this point is at 3.3 V&quot;, a scope shows you whether that
          3.3 V is steady, rippling, switching on and off thousands of times a second, or
          occasionally dropping out. This guide explains what the screen shows, the main types of
          oscilloscope, and what people use them for.
        </>
      }
      aside={{
        image: siglent.image,
        alt: "Siglent SDS1104X-E four-channel digital benchtop oscilloscope",
        caption: (
          <>
            A typical entry-level bench scope: the Siglent SDS1104X-E, a 4-channel, 100MHz
            digital model. See our{" "}
            <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={linkCls}>
              full review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "oscilloscope-definition", label: "Oscilloscope definition and basics" },
        { id: "what-a-scope-shows", label: "What an oscilloscope shows" },
        { id: "front-panel-controls", label: "The controls on the front panel" },
        { id: "scope-vs-meter", label: "What a scope reveals that a meter can't" },
        { id: "how-it-works", label: "How a digital scope works" },
        { id: "types-of-oscilloscope", label: "The main types of oscilloscope" },
        { id: "specs-that-matter", label: "The specs that matter" },
        { id: "what-scopes-are-used-for", label: "What oscilloscopes are used for" },
        { id: "problems-a-scope-solves", label: "Problems a scope helps you solve" },
        { id: "do-you-need-one", label: "Do you need one?" },
      ]}
      faq={[
        {
          q: "What does an oscilloscope do?",
          a: "It measures a voltage thousands to billions of times a second and plots the results as a line against time. That lets you see a signal's size, how often it repeats, the shape of its edges, and any noise or brief dropouts. Engineers, technicians and hobbyists use it to confirm that a circuit is producing the signal it should, and to find out why it isn't.",
        },
        {
          q: "What is an o-scope?",
          a: "O-scope and scope are informal names for an oscilloscope, common on workbenches, in forums and in repair shops. They mean the same instrument: a device that graphs voltage against time. You will also see DSO, short for digital storage oscilloscope, which is the type almost every new scope is today, and MSO for a mixed-signal model that adds digital logic channels.",
        },
        {
          q: "Can an oscilloscope measure current?",
          a: "Not directly: a scope input measures voltage. To see current, the usual method is to measure the voltage across a small resistor of known value placed in the current path and divide by its resistance (I = V / R), or to use a current probe made for oscilloscopes. On a mains-powered scope, remember the probe ground clip is earthed, so place the resistor where the ground clip can safely connect.",
        },
        {
          q: "Does an oscilloscope measure AC or DC?",
          a: "Both. With DC coupling, the scope shows the whole signal, including any steady DC level, so a 5 V rail sits 5 V above the ground marker. With AC coupling, the DC part is blocked and only the changing part is shown, which is handy for magnifying a small ripple riding on top of a supply rail.",
        },
        {
          q: "How much bandwidth does a beginner oscilloscope need?",
          a: "Work out the fastest signal you expect to look at and apply the rule of thumb of 3 to 5 times that frequency. Audio-range and slow sensor signals can be viewed on a pocket scope with a few hundred kilohertz of bandwidth, while microcontroller clocks, PWM edges and serial buses benefit from a 50 to 100MHz bench scope.",
        },
        {
          q: "Can an oscilloscope replace a multimeter?",
          a: "Not in practice. A scope can read voltages, but it is not built for resistance, continuity or current checks, and it is bulkier for quick jobs. A multimeter gives one accurate number for steady values; a scope shows how a voltage changes over time. Most people who work on circuits keep both on the bench.",
        },
        {
          q: "Is an oscilloscope hard to learn for a beginner?",
          a: "The basics are quicker to learn than the number of buttons suggests. Most of the work comes down to four things: volts per division, time per division, the trigger and the measurement menu. Practicing on the scope's built-in probe compensation output, a safe low-voltage square wave, is the easiest way to learn what each control does.",
        },
      ]}
      next={[
        {
          href: "/oscilloscopes/how-to-use-an-oscilloscope",
          title: "How to Use an Oscilloscope",
          desc: "Your first session, step by step: connect the probe, autoset, adjust the scales and set a trigger.",
        },
        {
          href: "/oscilloscopes/best-beginner-oscilloscopes",
          title: "Best Beginner Oscilloscopes",
          desc: "Spec-checked picks from pocket handhelds to 4-channel bench scopes, with who each one suits.",
        },
      ]}
    >
      <section>
        <h2 id="oscilloscope-definition" className="text-xl font-semibold mb-3">Oscilloscope definition and the basics in one minute</h2>
        <p className="text-muted leading-7 mb-4">
          <strong className="text-foreground">Definition:</strong> an oscilloscope is a measuring
          instrument that displays how a voltage changes over time as a trace on a grid, with voltage
          on the vertical axis and time on the horizontal axis. The name comes from
          &quot;oscillation&quot; plus &quot;-scope&quot; (an instrument for viewing): it was built
          to let engineers look at signals that swing back and forth too quickly for a needle or a
          digital readout to follow.
        </p>
        <p className="text-muted leading-7 mb-4">
          Three ideas cover most oscilloscope basics. First, the screen is a graph you scale yourself:
          one knob sets how many volts each square is worth, another sets how much time each square
          spans. Second, the trigger picks the moment each capture starts, so a repeating signal stays
          still. Third, the probe connects the scope to the circuit and usually divides the signal by
          ten. Get those three right and the rest is reading the picture. Because most screens are 10
          divisions wide and 8 tall, the settings translate directly into how much signal fits on
          screen:
        </p>
        <DataTable
          head={["Setting", "Full screen covers", "What fits"]}
          mono={[0, 1]}
          rows={[
            ["0.5 V/div", "8 × 0.5 = 4 V tall", "A 3.3 V logic signal with a little room to spare"],
            ["2 V/div", "8 × 2 = 16 V tall", "A 12 V car or LED-strip supply and its spikes"],
            ["100 µs/div", "10 × 100 µs = 1 ms wide", "One cycle of a 1 kHz square wave"],
            ["1 ms/div", "10 × 1 ms = 10 ms wide", "10 cycles of a 1 kHz signal, or half a cycle of 50 Hz hum"],
            ["10 ns/div", "10 × 10 ns = 100 ns wide", "One cycle of a 10 MHz clock"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The table assumes a 10 × 8 grid; a few handheld and PC scopes use a different number of
          divisions, so check the screen of the one you use.
        </p>
      </section>

      <section>
        <h2 id="what-a-scope-shows" className="text-xl font-semibold mb-3">What an oscilloscope shows you</h2>
        <p className="text-muted leading-7 mb-4">
          The screen is a grid called the graticule. On most scopes it is 10 divisions wide and 8
          divisions tall. The vertical axis is voltage and the horizontal axis is time, and you set
          how much each division is worth with two controls: <strong className="text-foreground">volts per
          division</strong> (V/div) and <strong className="text-foreground">time per division</strong>{" "}
          (s/div, ms/div, µs/div and so on). The bright line drawn across the grid is called the
          trace.
        </p>
        <Figure
          caption={
            <>
              A sine wave at 1 V/div and 1 ms/div. Peak to peak it spans 6 divisions (6 V), and one
              full cycle spans 5 divisions (5 ms), so the frequency is 1 ÷ 5 ms = 200 Hz.
            </>
          }
        >
          <ScopeScreen
            wave="sine"
            cycles={2}
            amplitude={3}
            labels={{ left: "1 V/div", right: "1 ms/div" }}
            marks={[
              { x1: 1.25, y1: 0.5, x2: 6.25, y2: 0.5, text: "1 period = 5 div" },
              { x1: 8.75, y1: 1, x2: 8.75, y2: 7, text: "6 div p-p" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Because the picture has both a voltage scale and a time scale, you can read a lot from
          one trace: how big the signal is, how often it repeats, how quickly it rises and falls,
          and whether it carries noise or spikes. Our guide on{" "}
          <Link href="/oscilloscopes/how-to-read-an-oscilloscope" className={linkCls}>
            how to read an oscilloscope screen
          </Link>{" "}
          walks through doing this by counting divisions.
        </p>
      </section>

      <section>
        <h2 id="front-panel-controls" className="text-xl font-semibold mb-3">The controls on the front panel</h2>
        <p className="text-muted leading-7 mb-4">
          A digital scope&apos;s front panel looks busy, but the controls fall into a few groups. The
          vertical knob sets V/div for each channel, the horizontal knob sets time/div, and the
          trigger level knob decides which point on the signal each capture lines up on. Buttons
          such as Auto, Run/Stop and Single set up the display or freeze a capture, and the probe
          compensation terminals give you a safe square wave to practice on.
        </p>
        <Figure
          caption={
            <>
              A generic digital scope front panel: screen on the left, then the vertical (V/div),
              horizontal (time/div) and trigger knobs, the Auto, Run/Stop and Single buttons, four
              channel inputs and the probe compensation terminals. Layouts vary by model, but these
              groups appear on almost every digital scope.
            </>
          }
        >
          <FrontPanel />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Two-channel and handheld scopes have fewer inputs and often share one knob between
          functions, but the ideas are the same. Our guide on{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope" className={linkCls}>
            how to use an oscilloscope
          </Link>{" "}
          takes you through each control in a first session.
        </p>
      </section>

      <section>
        <h2 id="scope-vs-meter" className="text-xl font-semibold mb-3">What a scope can reveal that a meter cannot</h2>
        <p className="text-muted leading-7 mb-5">
          A multimeter averages or summarizes a signal into one number. That is ideal for steady
          values, but it hides anything that changes quickly. A scope shows the changes themselves:
        </p>
        <InfoCards
          items={[
            { label: "Amplitude", desc: "Peak, peak-to-peak and DC level of a signal, read from the vertical scale." },
            { label: "Frequency and period", desc: "How often a signal repeats, from the horizontal scale (f = 1/T)." },
            { label: "Wave shape", desc: "Whether a square wave is clean, rounded, or ringing on its edges." },
            { label: "Noise and ripple", desc: "Small fluctuations riding on a supply rail that a meter averages away." },
            { label: "Glitches", desc: "Brief dropouts or spikes, captured with a trigger or single-shot mode." },
            { label: "Timing", desc: "With two or more channels, how one signal lines up against another." },
          ]}
        />
        <p className="text-muted leading-7 mt-5">
          For a side-by-side look at which tool fits which job, see{" "}
          <Link href="/oscilloscopes/oscilloscope-vs-multimeter" className={linkCls}>
            when to use an oscilloscope vs a multimeter
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="how-it-works" className="text-xl font-semibold mb-3">How a digital oscilloscope works, briefly</h2>
        <p className="text-muted leading-7 mb-4">
          Almost every scope sold new today is digital. The probe carries the signal to an input
          amplifier, which scales it to suit the V/div setting. An analog-to-digital converter then
          samples the voltage at a fixed rate, measured in samples per second (for example 1 GSa/s,
          one billion samples a second), and stores the samples in acquisition memory. The scope
          draws those stored points on the screen. A <strong className="text-foreground">trigger</strong>{" "}
          tells the scope where to start each capture, for example every time the signal rises
          through 1 V, so a repeating waveform sits still on screen instead of rolling across it.
          Our guide on{" "}
          <Link href="/oscilloscopes/how-to-trigger-an-oscilloscope" className={linkCls}>
            how to trigger an oscilloscope
          </Link>{" "}
          covers this in detail.
        </p>
        <Figure
          caption={
            <>
              The signal path inside a digital scope. The front end scales the signal, the ADC turns
              it into a stream of numbers at the sample rate, memory holds one capture, and the
              display draws it. The trigger decides which slice of the signal ends up in memory.
            </>
          }
        >
          <FlowDiagram
            steps={[
              { label: "Probe", sub: "Picks up the signal at the circuit" },
              { label: "Attenuator / amp", sub: "Scales it to suit the V/div setting" },
              { label: "ADC (sampling)", sub: "Measures the voltage, e.g. 1 GSa/s" },
              { label: "Memory", sub: "Stores the samples of one capture" },
              { label: "Display", sub: "Draws the stored points as the trace" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Each stage sets a limit. The front end&apos;s bandwidth caps how fast a signal it can pass
          without shrinking it, the sample rate caps how finely the ADC can record it, and memory
          depth caps how long a stretch can be recorded at that rate. Those three limits are the
          specs covered further down.
        </p>
      </section>

      <section>
        <h2 id="types-of-oscilloscope" className="text-xl font-semibold mb-3">The main types of oscilloscope</h2>
        <p className="text-muted leading-7 mb-4">
          &quot;Oscilloscope&quot; covers several quite different instruments. These are the
          categories you will run into when shopping or reading forums:
        </p>
        <DataTable
          head={["Type", "What it is", "Typical use"]}
          rows={[
            [
              "Analog (CRT)",
              "The original design: the signal steers an electron beam across a phosphor screen in real time. No sample memory.",
              "Mostly found second-hand or in older labs today",
            ],
            [
              "Digital storage (DSO)",
              "Samples the signal, stores it in memory and draws it on an LCD. Can freeze, measure and save captures.",
              "The standard bench scope for hobbyists, students and repair work",
            ],
            [
              "Mixed-signal (MSO)",
              "A DSO with extra digital logic channels alongside the analog ones.",
              "Debugging microcontroller buses and digital logic alongside analog signals",
            ],
            [
              "Handheld",
              "Battery-powered, portable scopes, from pocket units to rugged field instruments.",
              "Quick checks away from the bench, low-frequency signals, field service",
            ],
            [
              "PC / USB",
              "A capture box that uses a computer for the display and controls.",
              "Saving bench space; capability varies widely between models",
            ],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Within digital bench scopes the range is wide. The{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={linkCls}>
            Siglent SDS1104X-E
          </Link>{" "}
          is a 4-channel, 100MHz model; the{" "}
          <Link href="/oscilloscopes/hantek-dso2d10-review" className={linkCls}>
            Hantek DSO2D10
          </Link>{" "}
          is a 2-channel, 100MHz scope with a built-in waveform generator. At the other extreme, the
          pocket-sized{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-review" className={linkCls}>
            FNIRSI DSO152
          </Link>{" "}
          has a single channel and 200kHz of bandwidth: enough for audio-range and slow signals, but
          not for fast digital work.
        </p>
        <div className="mt-6">
          <ProductStrip
            title="Examples of each type"
            items={[
              {
                name: "FNIRSI DSO152",
                image: fnirsi.image,
                alt: "FNIRSI DSO152 pocket-sized single-channel handheld oscilloscope",
                href: "/oscilloscopes/fnirsi-dso152-review",
                note: "Handheld: pocket-sized, 1 channel, 200kHz bandwidth, 2.5 MSa/s.",
              },
              {
                name: "Rigol DS1054Z",
                image: rigol.image,
                alt: "Rigol DS1054Z four-channel digital benchtop oscilloscope with a 7-inch display",
                href: "/oscilloscopes/rigol-ds1054z-review",
                note: "Bench DSO: 4 channels, 50MHz, 1 GSa/s, 7-inch display.",
              },
              {
                name: "Siglent SDS1104X-E",
                image: siglent.image,
                alt: "Siglent SDS1104X-E four-channel digital benchtop oscilloscope",
                href: "/oscilloscopes/siglent-sds1104x-e-review",
                note: "Bench DSO: 4 channels, 100MHz, 1 GSa/s.",
              },
            ]}
          />
        </div>
      </section>

      <section>
        <h2 id="specs-that-matter" className="text-xl font-semibold mb-3">The specs that matter</h2>
        <p className="text-muted leading-7 mb-4">
          Four numbers do most of the work when comparing scopes:
        </p>
        <ul className="space-y-3 text-muted leading-7 list-disc pl-5">
          <li>
            <strong className="text-foreground">Bandwidth</strong> (MHz): the frequency at which a
            sine wave is shown at about 70.7% of its true amplitude (the -3 dB point). A common rule
            of thumb is to choose 3 to 5 times the highest frequency you need to see.{" "}
            <Link href="/oscilloscopes/what-is-oscilloscope-bandwidth" className={linkCls}>
              More on bandwidth
            </Link>
            .
          </li>
          <li>
            <strong className="text-foreground">Sample rate</strong> (MSa/s or GSa/s): how many
            times per second the scope measures the voltage. On many scopes the headline figure is
            shared between active channels, so check your model&apos;s datasheet.{" "}
            <Link href="/oscilloscopes/what-does-gsa-s-mean" className={linkCls}>
              What GSa/s means
            </Link>
            .
          </li>
          <li>
            <strong className="text-foreground">Channels</strong>: how many signals you can view at
            once. Two is enough to compare an input and an output; four helps with digital timing
            and multi-rail power supplies.
          </li>
          <li>
            <strong className="text-foreground">Memory depth</strong>: how many samples a single
            capture can hold. Deeper memory lets the scope keep a high sample rate over a longer
            time window.
          </li>
        </ul>
        <p className="text-muted leading-7 mt-5 mb-4">
          Bandwidth is where scopes differ most. The four models mentioned on this page cover a
          500-to-1 range: the FNIRSI DSO152&apos;s 200kHz is 250 times lower than the Rigol
          DS1054Z&apos;s 50MHz, and 500 times lower than the 100MHz of the Siglent SDS1104X-E and
          Hantek DSO2D10.
        </p>
        <Figure
          caption={
            <>
              Rated bandwidth of the four example scopes. Applying the 3-to-5-times rule, 200kHz
              suits signals up to roughly 40 to 67kHz, while 100MHz suits signals up to roughly 20 to
              33MHz.
            </>
          }
        >
          <BarChart
            log
            items={[
              { label: "FNIRSI DSO152", value: 200e3, display: "200 kHz" },
              { label: "Rigol DS1054Z", value: 50e6, display: "50 MHz" },
              { label: "Siglent SDS1104X-E", value: 100e6, display: "100 MHz" },
              { label: "Hantek DSO2D10", value: 100e6, display: "100 MHz" },
            ]}
          />
        </Figure>
        <div className="mt-5">
          <KeyIdea title="Rule of thumb">
            Bandwidth decides which frequencies the scope can show accurately; sample rate decides
            how finely it records them. You need enough of both. The{" "}
            <Link href="/oscilloscopes/oscilloscope-buying-guide" className={linkCls}>
              oscilloscope buying guide
            </Link>{" "}
            covers how much of each a beginner actually needs.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 id="what-scopes-are-used-for" className="text-xl font-semibold mb-3">What oscilloscopes are used for</h2>
        <p className="text-muted leading-7 mb-4">
          Scopes show up anywhere the timing or shape of a signal matters, not just its average
          value. Common jobs include:
        </p>
        <ul className="space-y-2 text-muted leading-7 list-disc pl-5">
          <li>Checking a microcontroller&apos;s PWM output, clock or serial data (UART, I2C, SPI) during a project.</li>
          <li>Looking for ripple and noise on a power supply rail that a meter reads as a steady value.</li>
          <li>Following an audio signal through an amplifier to see where it distorts or clips.</li>
          <li>Repair work: confirming whether a stage of a circuit is producing the signal it should.</li>
          <li>Learning electronics: seeing capacitors charge, filters roll off and oscillators start.</li>
        </ul>
      </section>

      <section>
        <h2 id="problems-a-scope-solves" className="text-xl font-semibold mb-3">Problems a scope helps you solve</h2>
        <p className="text-muted leading-7 mb-4">
          Most people go looking for an oscilloscope because a meter reading looked fine but the
          circuit still misbehaved. These are common cases where the trace shows the cause and a
          meter can&apos;t:
        </p>
        <DataTable
          head={["Problem", "Likely cause a scope can show", "How to check on the scope", "Next step"]}
          rows={[
            [
              "LED or motor driven by PWM flickers or runs rough",
              "Wrong PWM frequency or duty cycle, or missing pulses",
              "Trigger on the PWM pin and read period and pulse width",
              "Fix the timer setting in code, then re-measure duty cycle",
            ],
            [
              "Board resets at random although the meter reads a steady 5 V",
              "Short dips on the supply rail when a load switches on",
              "Single-shot trigger on a falling edge just below the rail voltage",
              "Add bulk capacitance or a stronger supply; check wiring resistance",
            ],
            [
              "Audio amplifier sounds harsh at high volume",
              "Clipping: the tops of the waveform are flattened",
              "Feed a sine wave in and watch the output with two channels",
              "Lower the gain, or find the stage whose supply limit causes the clipping",
            ],
            [
              "Serial device (UART, I2C) not responding",
              "No data on the line, wrong baud rate, or slow, rounded edges",
              "Probe the data line, trigger on the first edge, measure bit width",
              "Correct the baud rate or the pull-up resistor value",
            ],
            [
              "Switching power supply runs hot or whines",
              "Large ripple or ringing on the output or switch node",
              "AC-couple the output and measure ripple peak to peak",
              "Check the output capacitors; low-voltage side only unless properly isolated",
            ],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For the last row, our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" className={linkCls}>
            measuring ripple voltage with an oscilloscope
          </Link>{" "}
          walks through the settings, and{" "}
          <Link href="/oscilloscopes/how-to-measure-pwm-duty-cycle-with-an-oscilloscope" className={linkCls}>
            measuring PWM duty cycle
          </Link>{" "}
          covers the first. A 9600-baud UART line, as a worked example, has bits 1 ÷ 9600 ≈ 104 µs
          wide, so at 100 µs/div each bit spans about one division.
        </p>
      </section>

      <Callout title="One safety point to know before you buy">
        On a mains-powered bench scope, the probe&apos;s ground clip is normally connected to mains
        earth through the power cord. Clipping it to a point that isn&apos;t at earth potential,
        such as anywhere on a mains-connected, non-isolated circuit, creates a short through the
        ground lead that can cause damage, fire or injury. Never defeat the scope&apos;s earth
        connection to get around this. Mains work calls for an isolation transformer on the device
        under test, a differential probe, or an isolated-channel or handheld scope rated for the
        job, and standard 1x/10x probes are not for mains unless their rating explicitly covers it.
        Low-voltage hobby circuits powered by batteries or USB supplies are the usual place to
        start.
      </Callout>

      <section>
        <h2 id="do-you-need-one" className="text-xl font-semibold mb-3">Do you need one?</h2>
        <p className="text-muted leading-7">
          If you mostly check batteries, continuity and outlet voltages, a multimeter covers it,
          and our{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={linkCls}>
            multimeter guide
          </Link>{" "}
          is the better starting point. If you build or repair circuits with anything that switches,
          oscillates or communicates, such as Arduino projects, audio gear or switching power
          supplies, a scope turns guesswork into something you can see. Most people who own a
          scope also keep a multimeter on the bench; the two tools answer different questions. When
          you are ready to choose one, start with our{" "}
          <Link href="/oscilloscopes/best-beginner-oscilloscopes" className={linkCls}>
            beginner oscilloscope picks
          </Link>
          , then learn{" "}
          <Link href="/oscilloscopes/how-to-compensate-an-oscilloscope-probe" className={linkCls}>
            how to compensate the probe
          </Link>{" "}
          before your first measurement.
        </p>
      </section>
    </HowToShell>
  );
}
