import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  ProductStrip,
  SamplingChart,
  StepHeading,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-beginner-oscilloscopes/page";

const description =
  "Analog vs digital oscilloscopes: analog draws the signal live with no sampling or memory, while digital samples and stores it — with a real aliasing trade-off.";

export const metadata = buildMetadata({
  title: "Analog vs Digital Oscilloscopes",
  description,
  path: "/oscilloscopes/analog-vs-digital-oscilloscope",
});

const link = "text-accent hover:underline";

const rigol = picks.find((p) => p.name === "Rigol DS1054Z")!;
const siglent = picks.find((p) => p.name === "Siglent SDS1104X-E")!;
const fnirsi = picks.find((p) => p.name === "FNIRSI DSO152")!;

export default function AnalogVsDigitalOscilloscopePage() {
  return (
    <HowToShell
      title="Analog vs Digital Oscilloscopes"
      description={description}
      path="/oscilloscopes/analog-vs-digital-oscilloscope"
      category="oscilloscopes"
      published="2026-10-21"
      intro={
        <>
          An analog oscilloscope draws the signal live by steering an electron beam across a glowing
          screen, with no sampling or memory, while a digital oscilloscope samples the signal, stores
          it and redraws it from that data. For almost every buyer today a digital scope is the better
          choice, because it can freeze, measure and save a capture; analog scopes are now mostly
          second-hand instruments with a few niche strengths. That one architectural difference, beam
          versus samples, is behind almost every practical trade-off between the two.
        </>
      }
      toc={[
        { id: "how-analog-works", label: "What is an analog oscilloscope?" },
        { id: "how-digital-works", label: "What is a digital oscilloscope?" },
        { id: "sample-moments", label: "Continuous beam vs. discrete sample moments" },
        { id: "the-aliasing-trade-off", label: "The aliasing trade-off, unique to digital" },
        { id: "storage-crt-history", label: "Analog's one attempt at “freezing” a capture" },
        { id: "side-by-side", label: "Side-by-side comparison" },
        { id: "where-analog-still-has-an-edge", label: "Where analog still has a genuine edge" },
        { id: "which-fits-your-job", label: "Which fits your situation" },
        { id: "checking-used-analog", label: "Checking a used analog scope" },
        { id: "which-should-you-buy", label: "Which should you actually buy today" },
      ]}
      faq={[
        {
          q: "What is the difference between an analog and a digital oscilloscope?",
          a: "An analog oscilloscope uses the input voltage to deflect an electron beam on a CRT, so the trace is drawn live with no sampling or memory. A digital oscilloscope samples the voltage with an analog-to-digital converter, stores the samples and draws them on an LCD. Digital adds frozen captures, automatic measurements and saving; analog avoids aliasing and shows signal variation as natural brightness differences.",
        },
        {
          q: "Is an analogue oscilloscope the same as an analog oscilloscope?",
          a: "Yes. Analogue is the British spelling and analog the American spelling of the same instrument: a CRT scope that draws the signal directly with an electron beam. Search results, manuals and listings use both words. Everything on this page applies to either spelling, including the advice to check calibration, the CRT and the switches before buying a used unit.",
        },
        {
          q: "Can a digital scope ever fully replace what an analog scope shows?",
          a: "For the vast majority of modern work, yes — digital scopes have closed most of the practical gap, including emulating analog-style intensity grading through \"digital phosphor\" display modes. The one thing digital fundamentally can't offer is a true, zero-sampling real-time display with no aliasing risk whatsoever, though at sufficient sample rates this is rarely a practical limitation.",
        },
        {
          q: "Are analog oscilloscopes still manufactured new?",
          a: "They're now rare in new production — most current scope lineups from major manufacturers are entirely digital. Analog scopes you'll encounter today are mostly older used units, still functional and useful for certain teaching or legacy applications, but not where most buyers should look for a primary scope.",
        },
        {
          q: "What does \"digital phosphor\" mode actually do?",
          a: "It's a digital scope feature that emulates the analog CRT's intensity-grading behavior, varying trace brightness or color based on how often each point on the display is hit across many acquisitions. This recovers much of the \"frequency of occurrence\" information an analog scope's phosphor naturally shows, while keeping digital's storage and measurement advantages.",
        },
        {
          q: "Is aliasing something I need to worry about on a modern digital scope?",
          a: "Rarely, as long as the scope's sample rate is comfortably higher than the frequency content of what you're measuring — a common rule of thumb is at least 5-10x the highest frequency of interest. It becomes a real concern mainly when probing signals near or above a scope's rated sample rate, or when using overly aggressive memory-saving settings that reduce the effective sample rate.",
        },
        {
          q: "Is a cheap used analog oscilloscope a good first scope for a beginner?",
          a: "It can teach the basics of triggering and timebase, but it is usually a poor first buy. Old units often need recalibration, worn switches and tired CRTs are common, and you lose single-shot capture, cursors and automatic measurements that make learning faster. An entry-level digital bench scope does everything the analog one does for hobby signals, plus storage and screenshots.",
        },
      ]}
      next={[
        {
          href: "/oscilloscopes/what-is-an-oscilloscope",
          title: "What Is an Oscilloscope?",
          desc: "The full range of oscilloscope types, including mixed-signal, handheld, and PC-based scopes.",
        },
        {
          href: "/oscilloscopes/oscilloscope-buying-guide",
          title: "Oscilloscope Buying Guide",
          desc: "Bandwidth, sample rate, and channel count explained for a modern digital scope purchase.",
        },
      ]}
    >
      <section>
        <h2 id="how-analog-works" className="text-xl font-semibold mb-3">What is an analog oscilloscope, and how does it work?</h2>
        <p className="text-muted leading-7 mb-4">
          An analog oscilloscope (spelled &quot;analogue&quot; in British English) is a scope that
          displays the input voltage directly on a cathode-ray tube, without converting it to
          numbers first. Inside are four main blocks: a vertical amplifier that scales the input to
          the volts-per-division setting, a timebase that generates a steady left-to-right sweep, a
          trigger circuit that starts each sweep at the same point on the signal, and the CRT itself.
        </p>
        <p className="text-muted leading-7">
          An analog scope steers an electron beam directly: the input signal&apos;s voltage deflects the
          beam vertically while a timebase circuit sweeps it horizontally, striking a phosphor-coated
          screen that glows briefly where the beam hits. There is no sampling, no analog-to-digital
          conversion, and no memory — what you see is the signal driving the display in true real time,
          with the phosphor&apos;s brief persistence being the only thing that makes a repeating waveform
          appear as a continuous trace rather than a single moving dot.
        </p>
      </section>

      <section>
        <h2 id="how-digital-works" className="text-xl font-semibold mb-3">What is a digital oscilloscope, and how does it work?</h2>
        <p className="text-muted leading-7 mb-4">
          A digital oscilloscope, usually called a DSO (digital storage oscilloscope), measures the
          input voltage at regular intervals with an analog-to-digital converter and shows the
          result on an LCD. Two numbers describe that conversion: the sample rate, such as the 1
          GSa/s (one billion samples per second) of the Rigol DS1054Z and Siglent SDS1104X-E, and the
          vertical resolution, usually 8 bits (256 levels) on entry-level bench scopes and 12 bits
          (4,096 levels) on models such as the Rigol DHO804. Mixed-signal scopes (MSOs) and
          handheld and USB scopes are all digital too.
        </p>
        <p className="text-muted leading-7">
          A digital scope&apos;s front end samples the incoming signal at discrete moments in time (the
          sample rate), converts each sample to a digital value, stores a sequence of them in memory,
          and draws the waveform on an LCD by connecting those stored points. This is what enables
          freezing a capture, taking automatic measurements, exporting data, and single-shot triggering
          — all of which depend on actually having the waveform stored as data, not just displayed live.
        </p>
      </section>

      <section id="sample-moments">
        <h2 className="text-xl font-semibold mb-3">Continuous beam vs. discrete sample moments</h2>
        <p className="text-muted leading-7 mb-4">
          Visualized over time, the difference is literal: an analog beam traces every instant of the
          signal continuously, while a digital scope only knows the signal&apos;s value at the specific
          moments it samples, filling in the gaps between those moments when it redraws the trace.
        </p>
        <Figure
          caption={
            <>
              An analog beam (smooth curve) tracks the signal at every instant. A digital scope only
              captures the signal&apos;s value at discrete sample moments (dots), reconstructing the rest.
            </>
          }
        >
          <svg viewBox="0 0 300 110" className="w-full h-auto" role="img" aria-label="Diagram comparing a continuous analog trace to discrete digital sample moments">
            <polyline
              fill="none"
              className="stroke-foreground"
              strokeWidth="2"
              points={Array.from({ length: 121 }, (_, i) => `${(i * 2.5).toFixed(1)},${(30 - 20 * Math.sin((i / 120) * 4 * Math.PI)).toFixed(1)}`).join(" ")}
            />
            <text x="10" y="10" fontSize="9" className="fill-foreground">Analog: continuous beam</text>
            <polyline
              fill="none"
              className="stroke-accent"
              strokeWidth="1.5"
              strokeDasharray="3 2"
              points={Array.from({ length: 121 }, (_, i) => `${(i * 2.5).toFixed(1)},${(90 - 20 * Math.sin((i / 120) * 4 * Math.PI)).toFixed(1)}`).join(" ")}
            />
            {Array.from({ length: 13 }, (_, i) => {
              const t = (i / 12) * 300;
              const y = 90 - 20 * Math.sin((t / 300) * 4 * Math.PI);
              return <circle key={i} cx={t} cy={y} r="3" className="fill-accent" />;
            })}
            <text x="10" y="70" fontSize="9" className="fill-accent">Digital: discrete samples, line fitted between</text>
          </svg>
        </Figure>
      </section>

      <section>
        <h2 id="the-aliasing-trade-off" className="text-xl font-semibold mb-3">The aliasing trade-off, unique to digital</h2>
        <p className="text-muted leading-7 mb-4">
          Sampling introduces a risk analog scopes simply don&apos;t have: if the sample rate isn&apos;t
          high enough relative to the signal&apos;s frequency content, the reconstructed waveform can
          show a false, lower-frequency pattern that was never actually present — a phenomenon called
          aliasing. An analog scope, with no sampling step, can&apos;t alias in this way, since the beam
          tracks the actual instantaneous signal continuously.
        </p>
        <Figure
          caption={
            <>
              Too few samples per cycle (yellow trace) can reconstruct a false, slower-looking wave than
              the real signal (faint green) actually is — a digital-only risk that a continuously-driven
              analog beam never has.
            </>
          }
        >
          <SamplingChart cycles={8} samples={9} label="Undersampled signal showing aliasing on a digital scope" />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          How much of a risk this is depends on samples per cycle, which is simply the sample rate
          divided by the signal frequency. Take a 100 kHz signal as a worked example. The pocket
          FNIRSI DSO152 samples at 2.5 MSa/s, so it gets 2,500,000 ÷ 100,000 = 25 samples per cycle:
          enough for a recognizable sine, but a sharp square-wave edge falls between samples. A
          bench scope at 1 GSa/s gets 10,000 samples per cycle of the same signal. With all four
          channels on, the Rigol DS1054Z drops to 250 MSa/s, which still gives 2,500.
        </p>
        <Figure
          caption={
            <>
              Samples per cycle of a 100 kHz signal at each scope&apos;s published sample rate
              (sample rate ÷ 100,000). An analog scope has no sample rate, so this figure does not
              apply to it. Sample rates per the makers&apos; datasheets.
            </>
          }
        >
          <BarChart
            log
            items={[
              { label: "FNIRSI DSO152 (2.5 MSa/s)", value: 25, display: "25 per cycle" },
              { label: "Rigol DS1054Z, 4 ch on (250 MSa/s)", value: 2500, display: "2,500 per cycle" },
              { label: "Siglent SDS1104X-E, 4 ch on (500 MSa/s)", value: 5000, display: "5,000 per cycle" },
              { label: "Bench DSO, 1 ch (1 GSa/s)", value: 10000, display: "10,000 per cycle", highlight: true },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="side-by-side" className="text-xl font-semibold mb-3">Side-by-side comparison</h2>
        <DataTable
          head={["", "Analog (CRT)", "Digital (DSO)"]}
          rows={[
            ["Display method", "Electron beam driven live by the signal", "Sampled, stored, then redrawn from memory"],
            ["Freeze / single-shot capture", "Not possible on standard analog scopes", "Standard feature"],
            ["Automatic measurements, cursors", "Not available", "Standard feature"],
            ["Aliasing risk", "None — no sampling takes place", "Possible if sample rate is too low for the signal"],
            ["Intensity grading (occurrence frequency)", "Natural, built into the phosphor's behavior", "Emulated via \"digital phosphor\" display modes"],
            ["Availability new", "Rare — mostly discontinued", "Standard across all current scope lineups"],
          ]}
        />
      </section>

      <section id="storage-crt-history">
        <KeyIdea title="Analog's one attempt at &quot;freezing&quot; a capture">
          Before digital storage existed, a small number of specialized analog instruments —
          &quot;storage oscilloscopes&quot; — used a special mesh and phosphor inside the CRT that
          could hold a captured trace glowing for an extended time after the beam had moved on,
          specifically to let engineers study a one-off or slow-moving event without it vanishing
          instantly. It was a genuinely clever analog workaround for the same problem digital memory
          solves outright, though it never offered anything like exporting data or taking automatic
          measurements.
        </KeyIdea>
      </section>

      <section id="where-analog-still-has-an-edge">
        <Callout title="Where analog still has a genuine edge">
          A true analog display has zero sampling delay and zero aliasing risk by its very nature, and
          its natural intensity grading can make rare glitches or jitter visually obvious as a faint
          trace against a brighter main waveform. These are real, physics-based advantages — just
          increasingly narrow ones as digital scopes&apos; sample rates and digital phosphor emulation
          have improved.
        </Callout>
      </section>

      <section>
        <h2 id="which-fits-your-job" className="text-xl font-semibold mb-3">Analog or digital: which fits your situation?</h2>
        <p className="text-muted leading-7 mb-4">
          Most of the time the answer is digital, but the reason depends on the job. This table
          matches common situations to the type that solves them and the setting or feature that
          matters:
        </p>
        <DataTable
          head={["Your situation", "Better fit", "Why", "What to check"]}
          rows={[
            ["You need to catch a one-off glitch or power-up event", "Digital", "Single-shot capture holds the event on screen; a standard analog scope shows it for a split second", "Single trigger mode and enough memory depth for the time window"],
            ["You want numbers: frequency, rise time, duty cycle", "Digital", "Automatic measurements and cursors read them from the stored data", "Measurement list in the datasheet"],
            ["You need screenshots or data for a report or forum post", "Digital", "Captures save to USB or a PC", "USB storage or LAN/USB connection"],
            ["You want to see rare jitter or noise as a faint trace behind the main waveform", "Either", "Analog shows it naturally; many digital scopes emulate it with intensity grading", "Persistence or intensity-grading display mode"],
            ["You teach or learn how a classic CRT scope works", "Analog", "The controls map directly onto the hardware", "Working CRT and a recent calibration"],
            ["You are on a tight budget and found a cheap used analog unit", "Usually digital", "An entry-level DSO adds storage and measurements without age-related faults", "Run the checks below before paying for any used analog scope"],
          ]}
        />
      </section>

      <section>
        <h2 id="checking-used-analog" className="text-xl font-semibold mb-3">How to check a used analog oscilloscope before you buy</h2>
        <p className="text-muted leading-7 mb-4">
          If you are still tempted by a second-hand analog unit, a few minutes with the scope
          powered on will show the faults that usually come with age. You need nothing more than a
          probe; the scope&apos;s own calibration output provides the test signal.
        </p>
        <StepHeading n={1} id="used-step-trace">Check the trace appears and focuses</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Switch on, give the CRT a minute to warm up, set the trigger to Auto and find the trace
          with the vertical position knob. Turn the focus and intensity controls: a healthy tube
          gives a thin, sharp line. A trace that stays fuzzy, very dim at full intensity or shows a
          burned spot in the middle of the screen points to a worn CRT, which is rarely worth
          repairing.
        </p>
        <StepHeading n={2} id="used-step-cal">Measure the calibration signal</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Connect the probe to the CAL terminal, which on many analog scopes outputs a square wave
          of about 1 kHz at a fixed amplitude printed beside it. Count divisions: if the panel says
          0.5 V and the trace is 5 divisions tall at 0.1 V/div (5 × 0.1 = 0.5 V), the vertical gain is
          right. If one cycle spans 5 divisions at 0.2 ms/div (5 × 0.2 = 1 ms, so 1 kHz), the
          timebase is right too. Errors of more than a few percent mean it needs calibration.
        </p>
        <StepHeading n={3} id="used-step-switches">Turn every switch through every position</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Rotary switches for V/div and time/div get dirty with age. Click through each position
          and watch for the trace jumping, vanishing or changing size at the wrong step. Do the same
          on both channels and on the AC/GND/DC coupling switches.
        </p>
        <StepHeading n={4} id="used-step-trigger">Confirm the trigger locks</StepHeading>
        <p className="text-muted leading-7 mb-4">
          With the calibration square wave on screen, switch to Normal trigger and turn the level
          knob slowly. The trace should lock solidly while the level sits inside the signal and
          disappear once it leaves. A trace that never holds still points to a faulty trigger
          circuit, which makes the scope frustrating to use.
        </p>
        <StepHeading n={5} id="used-step-bandwidth">Read the bandwidth on the front panel</StepHeading>
        <p className="text-muted leading-7">
          Most analog scopes print their rated bandwidth on the front, often in the tens of
          megahertz. Apply the usual 3-to-5-times rule: a 20 MHz analog scope suits signals up to
          roughly 4 to 7 MHz. If that is below what you need, a{" "}
          <Link href="/oscilloscopes/50mhz-vs-100mhz-oscilloscope" className={link}>
            50 MHz or 100 MHz digital scope
          </Link>{" "}
          is the more useful buy.
        </p>
      </section>

      <Callout title="Safety: never open an analog scope's case">
        A CRT oscilloscope runs its tube from an internal supply of several thousand volts, and
        the tube and its capacitors can hold a dangerous charge long after the scope is unplugged.
        Don&apos;t remove the cover to clean or repair it yourself; take a scope that needs internal
        work to a qualified electronics repair technician. The probe ground clip on any
        mains-powered scope, analog or digital, is tied to earth, so keep first measurements to
        battery- or USB-powered circuits and never clip it onto a non-isolated mains circuit.
      </Callout>

      <section>
        <h2 id="which-should-you-buy" className="text-xl font-semibold mb-3">Which should you actually buy today?</h2>
        <p className="text-muted leading-7">
          For virtually all modern hobbyist, repair, and professional work, a digital scope is the
          practical choice — the storage, measurement, and triggering flexibility it offers outweighs
          analog&apos;s narrow advantages for nearly everyone. See our{" "}
          <Link href="/oscilloscopes/oscilloscope-buying-guide" className={link}>
            buying guide
          </Link>{" "}
          for what to check on a digital scope, and{" "}
          <Link href="/oscilloscopes/what-is-an-oscilloscope" className={link}>
            what is an oscilloscope
          </Link>{" "}
          for how the other types (mixed-signal, handheld, PC-based) fit in alongside this core
          analog-vs-digital distinction.
        </p>
        <div className="mt-6">
          <ProductStrip
            title="Digital scopes worth considering"
            items={[
              {
                name: "Rigol DS1054Z",
                image: rigol.image,
                alt: "Rigol DS1054Z four-channel digital benchtop oscilloscope with a 7-inch display",
                href: "/oscilloscopes/rigol-ds1054z-review",
                note: "4 channels, 50MHz, 1 GSa/s — well above most hobby signals.",
              },
              {
                name: "Siglent SDS1104X-E",
                image: siglent.image,
                alt: "Siglent SDS1104X-E four-channel digital benchtop oscilloscope",
                href: "/oscilloscopes/siglent-sds1104x-e-review",
                note: "Bench scope: 4 channels, 100MHz, 1 GSa/s.",
              },
              {
                name: "FNIRSI DSO152",
                image: fnirsi.image,
                alt: "FNIRSI DSO152 pocket-sized single-channel handheld oscilloscope",
                href: "/oscilloscopes/fnirsi-dso152-review",
                note: "Pocket-sized digital scope for quick, low-frequency checks.",
              },
            ]}
          />
        </div>
      </section>
    </HowToShell>
  );
}
