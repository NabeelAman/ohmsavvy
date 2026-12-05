import Image from "next/image";
import { productImageSrc, skipOptimizer } from "@/lib/images";
import { ContentLinks } from "@/components/ContentLinks";
import Link from "@/components/AppLink";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { BarChart, Callout, DataTable, Figure, KeyIdea, StepHeading } from "@/components/HowTo";

export const metadata = buildMetadata({
  title: "Oscilloscope Buying Guide",
  description: "What bandwidth, sample rate, channel count, and memory depth actually mean for a beginner, so the spec sheet makes sense before you buy.",
  path: "/oscilloscopes/oscilloscope-buying-guide",
});

const featured = ["Rigol DS1054Z", "FNIRSI DSO152", "Siglent SDS1104X-E"].map(
  (name) => picks.find((p) => p.name === name)!
);

const faqs = [
  {
    q: "What should I look for when buying an oscilloscope?",
    a: "Check four specs against your fastest signal: bandwidth of 3 to 5 times its frequency, a per-channel sample rate of at least 5 times the bandwidth, enough channels to view related signals together, and memory depth for the time window you need at full speed. Then weigh the display, included probes, trigger types and serial decoding. Price and extras come last.",
  },
  {
    q: "Is a 12-bit oscilloscope worth it for a beginner?",
    a: "It helps when you look at small changes on a larger signal, such as ripple on a supply rail. An 8-bit scope splits its vertical range into 256 steps and a 12-bit scope into 4,096, so at 8 V full scale one step is about 31 mV versus about 2 mV. For logic signals and general learning, 8 bits is fine; for power-supply and audio work, 12 bits is a real advantage.",
  },
  {
    q: "Which oscilloscope should I buy?",
    a: "For a first scope, prioritize bandwidth at least 5–10x your highest signal frequency, at least 2 channels, and enough memory depth to not drop samples at a useful time window. The Rigol DS1054Z covers general electronics, Arduino and automotive work at that level and is our top-rated beginner pick; see the full comparison below for options matched to narrower budgets or specific work.",
  },
  {
    q: "What oscilloscope do I need?",
    a: "It depends on what you're measuring, not a single \"best\" model. Digital logic and microcontroller work rarely needs more than 50–100 MHz bandwidth; audio and power-supply debugging needs less; RF or fast digital signals (USB, HDMI) need much more. Match bandwidth, sample rate and channel count to your actual signals first, then compare models at that spec level.",
  },
  {
    q: "How much bandwidth does a beginner oscilloscope need?",
    a: "Most hobbyist and repair work — Arduino projects, automotive sensors, audio circuits, power supplies — fits comfortably within 50–100 MHz. Reserve higher bandwidth for fast digital buses or RF work. Buying far more bandwidth than your signals need mostly adds cost, not usefulness.",
  },
  {
    q: "Is 2 channels enough on an oscilloscope?",
    a: "For basic single-signal debugging, yes. But comparing an input against an output, checking phase between two signals, or debugging a communication bus (which needs two or more lines viewed together) all require at least 2 channels used simultaneously, and many real debugging sessions end up wanting a third. If your budget allows it, 4 channels leaves more headroom.",
  },
  {
    q: "Should I buy a portable or bench oscilloscope?",
    a: "A bench scope gives more capability per dollar since it doesn't need to budget for battery life or a compact case — the right default for a fixed workspace. A portable or pocket scope trades some of that capability for genuine field use: automotive diagnostics away from a bench, or quick checks where a full bench instrument isn't practical.",
  },
];

export default function OscilloscopeBuyingGuidePage() {
  return (
    <>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Eyebrow>BUYING GUIDE</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">Oscilloscope Buying Guide</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        When buying an oscilloscope, start from the fastest signal you will measure: choose bandwidth
        3 to 5 times its frequency, a per-channel sample rate at least 5 times that bandwidth, and
        enough channels to see related signals together. For most beginners that points to a 50 to
        100 MHz, four-channel digital bench scope; a pocket scope only makes sense for slow signals
        or field work.
      </p>
      <p className="mt-4 text-muted leading-7">
        An oscilloscope&apos;s spec sheet is denser than a multimeter&apos;s or soldering iron&apos;s — bandwidth,
        sample rate, channel count, and memory depth all interact with each other, and getting one
        badly mismatched to your work means either overpaying or genuinely not being able to see
        what you need to see. This guide breaks those terms down before you compare models in our{" "}
        <Link href="/oscilloscopes/best-beginner-oscilloscopes" className="text-accent hover:underline">
          Best Oscilloscopes for Beginners
        </Link>{" "}
        comparison.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        {featured.map((p) => (
          <div key={p.name} className="rounded-lg border border-border bg-surface-raised overflow-hidden">
            <div className="h-1.5 bg-accent" />
            {p.image ? (
              <div className="relative h-32 bg-surface">
                <Image src={productImageSrc(p.image, 160)} unoptimized={skipOptimizer(p.image)} alt={p.name} fill sizes="160px" loading="eager" className="object-contain p-3" />
              </div>
            ) : (
              <div className="relative h-32">
                <PhotoPlaceholder category="oscilloscopes" size="sm" />
              </div>
            )}
            <div className="p-3">
              <p className="text-xs text-muted uppercase tracking-wide">{p.badge}</p>
              <p className="font-medium text-sm mt-0.5">{p.name}</p>
              <Button href={p.ctaHref} className="mt-2 w-full">
                Check price →
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-10">
        <section>
          <h2 id="how-to-choose" className="text-xl font-semibold mb-3">How to choose an oscilloscope in six steps</h2>
          <p className="text-muted leading-7 mb-4">
            Choosing an oscilloscope goes faster if you work from your signals to the spec sheet,
            not the other way round. Run through these steps with a real project in mind; the
            sections further down explain each spec in more depth.
          </p>
          <StepHeading n={1} id="choose-step-signal">Write down the fastest signal you expect to measure</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Note its frequency, and for digital signals its edge speed. A 16 MHz microcontroller
            clock, a 400 kHz I2C bus, a 20 kHz audio signal and a 100 kHz switching regulator are
            typical hobby examples. If you are not sure yet, plan for the microcontroller clock,
            because it is usually the fastest thing on a hobby bench.
          </p>
          <StepHeading n={2} id="choose-step-bandwidth">Multiply by 3 to 5 to get the bandwidth</StepHeading>
          <p className="text-muted leading-7 mb-4">
            For the 16 MHz clock: 16 × 3 = 48 MHz and 16 × 5 = 80 MHz, so a 50 MHz scope is the
            minimum and a 70 to 100 MHz scope shows its edges more faithfully. For the 20 kHz audio
            signal, 60 to 100 kHz is enough, which is why a pocket scope with 200 kHz of bandwidth
            can handle audio but not the clock. Our{" "}
            <Link href="/oscilloscopes/50mhz-vs-100mhz-oscilloscope" className="text-accent hover:underline">
              50 MHz vs 100 MHz comparison
            </Link>{" "}
            covers the most common decision at this step.
          </p>
          <StepHeading n={3} id="choose-step-sample-rate">Check the sample rate with all the channels you will use</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Look for the per-channel figure in the datasheet, not just the headline. Aim for at
            least five samples per cycle at the scope&apos;s bandwidth: a 100 MHz scope needs 500
            MSa/s or more on each channel you plan to use at once. Our{" "}
            <Link href="/oscilloscopes/oscilloscope-sample-rate-explained" className="text-accent hover:underline">
              sample rate explainer
            </Link>{" "}
            shows why the headline number shrinks as you switch channels on.
          </p>
          <StepHeading n={4} id="choose-step-channels">Count the signals you need to see together</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Input against output is two channels. An SPI bus (clock, data out, data in, chip select)
            is four. A three-rail power supply sequence is three. Buy for the largest number you
            can foresee, because adding channels later means buying another scope.
          </p>
          <StepHeading n={5} id="choose-step-memory">Work out the time window you need at full speed</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Memory depth ÷ sample rate gives the longest capture at that rate. At 1 GSa/s, 24 Mpts
            lasts 24,000,000 ÷ 1,000,000,000 = 24 ms, while 1 Kpts lasts just 1 µs. If you need to
            capture a whole serial message or a power-up sequence, deep memory matters more than an
            extra few megahertz of bandwidth. See{" "}
            <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className="text-accent hover:underline">
              memory depth explained
            </Link>
            .
          </p>
          <StepHeading n={6} id="choose-step-form">Pick bench, handheld or USB, then compare models</StepHeading>
          <p className="text-muted leading-7">
            With bandwidth, sample rate, channels and memory fixed, choose the form factor that fits
            where you work, and only then compare individual models in our{" "}
            <Link href="/oscilloscopes/best-beginner-oscilloscopes" className="text-accent hover:underline">
              beginner oscilloscope comparison
            </Link>
            . Treat extras such as a built-in generator, serial decoding or a touchscreen as
            tie-breakers.
          </p>
        </section>

        <section>
          <h2 id="match-scope-to-work" className="text-xl font-semibold mb-3">Match the scope to the work you do</h2>
          <p className="text-muted leading-7 mb-4">
            The most common buying mistake is a mismatch between the scope and the job. This table
            starts from what you plan to do and shows where the six steps above usually land. The
            example scopes are from our roundup; specs per each maker&apos;s datasheet.
          </p>
          <DataTable
            head={["Your work", "Fastest typical signal", "Bandwidth to look for", "Channels", "Example scope"]}
            rows={[
              ["Audio, guitar pedals, slow sensors", "Up to about 20 kHz", "100 kHz or more", "1–2", "FNIRSI DSO152 (200 kHz, 1 ch)"],
              ["Arduino and microcontroller projects", "16 MHz clock, PWM, I2C/UART", "50–100 MHz", "2–4", "Rigol DS1054Z (50 MHz, 4 ch)"],
              ["Electronics repair and power supplies", "Switching edges, ripple", "70–100 MHz, 12-bit helps for ripple", "2–4", "Rigol DHO804 (70 MHz, 4 ch, 12-bit)"],
              ["Faster digital and switching work", "Sharp edges of a few ns", "100–200 MHz", "2–4", "Siglent SDS1104X-E (100 MHz, 4 ch)"],
              ["Car diagnostics away from the bench", "Sensor and injector signals", "Tens of MHz, battery powered", "2", "A handheld two-channel scope"],
            ]}
          />
          <div className="mt-5">
            <KeyIdea title="Buy for your signals, not the spec sheet">
              Bandwidth beyond 5 times your fastest signal, and features you will never switch on,
              add cost without letting you see more. A scope that is matched to your work on
              bandwidth, per-channel sample rate, channels and memory depth will feel capable for
              years.
            </KeyIdea>
          </div>
          <div className="mt-5">
            <Callout title="Plan for safe measurements before you buy">
              On a mains-powered bench scope, every channel&apos;s probe ground is tied to earth
              through the power cord, so clipping a ground lead onto a non-isolated mains circuit
              creates a short that can cause damage, fire or injury. If you plan to work on
              mains-powered equipment, budget for a differential probe or an isolation transformer
              for the device under test, or choose an isolated-channel scope rated for the job, and
              check the CAT rating of the probes. When in doubt, leave mains-side repairs to a
              qualified technician or electrician.
            </Callout>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Bandwidth: the most important number, and the most misunderstood</h2>
          <p className="text-muted leading-7">
            Bandwidth is the frequency at which an oscilloscope&apos;s measured amplitude starts
            rolling off — practically, the point past which the scope begins understating the true
            size of a signal. As a working rule of thumb, your scope&apos;s bandwidth should be
            roughly 3-5x the highest frequency component you actually need to see clearly, not
            just the nominal frequency of your signal — a clean-looking square wave, for instance,
            contains higher-frequency harmonics that shape its edges, and a bandwidth-limited scope
            will round those edges off even if the fundamental frequency is well within spec.
          </p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4">
              <svg viewBox="0 0 160 70" className="w-full h-auto text-muted" role="img" aria-label="Square wave with sharp edges, as shown by a scope with adequate bandwidth">
                <path d="M5 50 L5 15 L55 15 L55 50 L75 50 L75 15 L125 15 L125 50 L145 50 L145 15 L155 15" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <p className="mt-2 text-xs text-muted leading-5 text-center">
                Adequate bandwidth: sharp edges stay sharp.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4">
              <svg viewBox="0 0 160 70" className="w-full h-auto text-muted" role="img" aria-label="The same square wave with rounded edges, as shown by a scope with too little bandwidth">
                <path d="M5 50 C 20 50, 30 15, 55 15 C 70 15, 80 50, 75 50 C 90 50, 105 15, 125 15 C 140 15, 150 50, 155 50" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <p className="mt-2 text-xs text-muted leading-5 text-center">
                Under-specced bandwidth: the same signal&apos;s edges round off.
              </p>
            </div>
          </div>
          <p className="mt-3 text-muted leading-7">
            For general electronics, microcontroller, and audio-range work, 50-100MHz covers the
            overwhelming majority of hobbyist and most professional bench needs. RF work, high-speed
            digital signals, and fast switching power supply design push well past that and need
            dedicated higher-bandwidth instruments.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Sample rate and the Nyquist problem</h2>
          <p className="text-muted leading-7">
            Sample rate (commonly shown as GSa/s — giga-samples per second) is how many discrete
            voltage measurements the scope takes per second to reconstruct the waveform on screen.
            By the Nyquist-Shannon sampling theorem, you need a sample rate of at least twice the
            highest frequency you&apos;re measuring just to detect that it exists at all — in practice,
            scope manufacturers and working engineers generally aim for 5-10x oversampling to get
            an accurately-shaped waveform, not just a technically-detected one. A high bandwidth
            paired with an inadequate sample rate is a real mismatch some budget scopes have — check
            both numbers together, not just whichever one is advertised more prominently.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">How many channels do you actually need?</h2>
          <p className="text-muted leading-7">
            A single-channel scope can only show you one signal at a time, which makes even basic
            comparisons (a clock line against a data line, an input against an output) impossible
            without constantly reconnecting probes. Two channels cover a meaningful amount of
            real debugging work. Four channels give genuine long-term flexibility — enough to
            watch a full set of related signals simultaneously (e.g. all four lines of an SPI bus)
            — and is worth the extra cost for anyone expecting their projects to grow in
            complexity rather than stay simple indefinitely.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Memory depth: how long a capture actually lasts</h2>
          <p className="text-muted leading-7">
            Memory depth (shown in points or Mpts) determines how long a single captured waveform
            can be at a given sample rate before the scope runs out of storage and has to either
            slow its effective sample rate or stop recording. A scope with a high sample rate but
            shallow memory depth can only sustain that high sample rate for a very short time
            window — useful for a fast, repetitive signal, but limiting if you need to capture a
            longer, less predictable event (an intermittent glitch, a slow protocol transaction) at
            full resolution. Deeper memory lets you capture longer time windows without sacrificing
            sample rate.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Triggering: the feature that makes a scope usable, not just capable</h2>
          <p className="text-muted leading-7">
            Triggering tells the scope exactly when to start capturing — without it, a repetitive
            waveform would appear to drift or smear across the screen instead of holding still.
            Basic edge triggering (start capture when a signal crosses a set voltage, rising or
            falling) covers most general work. More advanced trigger types — pulse-width, pattern,
            or protocol-specific triggers (for I2C, SPI, UART/CAN) — let you isolate a single rare
            event or a specific bus transaction out of continuous activity, which matters a great
            deal for real embedded debugging and far less for simple signal viewing.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Built-in waveform/function generator: convenience, not a core spec</h2>
          <p className="text-muted leading-7">
            Some scopes include a built-in arbitrary waveform or function generator, letting a
            single unit both produce and observe a test signal — genuinely useful for bench space
            and for quick signal-injection testing without a separate instrument. It&apos;s a
            real convenience, but it&apos;s additive to the scope&apos;s core measurement
            capability, not a substitute for adequate bandwidth, sample rate, or channel count —
            don&apos;t let a built-in generator compensate for a scope that&apos;s otherwise
            under-specced for your actual signal work.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Display, probes, and the parts people overlook</h2>
          <p className="text-muted leading-7">
            A larger, higher-resolution display genuinely helps when reading fine waveform detail
            or navigating menus — don&apos;t underweight this on a spec sheet that&apos;s otherwise
            dominated by bandwidth and sample rate numbers. Check what probes are actually
            included: a scope bundled with low-bandwidth or uncompensated probes effectively caps
            your real-world bandwidth below the scope&apos;s own rating, since the probe is part of
            the measurement chain, not just a cable. Compensating a probe (a quick adjustment using
            the scope&apos;s built-in calibration signal) is a basic setup step worth doing on day
            one, not an advanced technique to learn later.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Vertical resolution: the spec hiding behind bandwidth</h2>
          <p className="text-muted leading-7">
            Vertical resolution — how finely the scope divides the voltage axis, usually 8-bit on
            budget and mid-range scopes, 10-12 bit on higher-end models — determines how much
            fine detail you can actually see in a signal&apos;s amplitude, independent of
            bandwidth or sample rate. An 8-bit scope divides its vertical range into 256 discrete
            steps; a 12-bit scope divides the same range into 4,096 steps. For general digital and
            analog work this rarely matters, but for seeing small amplitude variations riding on
            top of a larger signal — ripple on a power supply rail, for instance — higher vertical
            resolution reveals detail an 8-bit scope would simply flatten out.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Putting the numbers side by side</h2>
          <p className="text-muted leading-7 mb-4">
            Here is how those specs look on five scopes from our roundup, taken from each
            maker&apos;s datasheet. Note the two sample-rate figures where a maker publishes them:
            the headline number usually applies with one channel on, and it is shared out when you
            switch on more channels.
          </p>
          <DataTable
            head={["Scope", "Bandwidth", "Channels", "Sample rate"]}
            rows={[
              ["FNIRSI DSO152", "200 kHz", "1", "2.5 MSa/s"],
              ["Rigol DS1054Z", "50 MHz", "4", "1 GSa/s (250 MSa/s with 3–4 ch on)"],
              ["Rigol DHO804", "70 MHz", "4", "1.25 GSa/s (312.5 MSa/s with 4 ch)"],
              ["Siglent SDS1104X-E", "100 MHz", "4", "1 GSa/s (500 MSa/s per ch, all on)"],
              ["Siglent SDS1202X-E", "200 MHz", "2", "1 GSa/s (500 MSa/s with 2 ch)"],
            ]}
          />
          <p className="mt-4 text-muted leading-7 mb-4">
            Bandwidth translates into the fastest edge a scope can show. A widely used
            approximation for a single-pole front end is rise time ≈ 0.35 ÷ bandwidth, so 50 MHz
            gives about 0.35 ÷ 50,000,000 = 7 ns and 200 MHz about 1.75 ns. If the edge you&apos;re
            measuring is faster than the scope&apos;s own rise time, the screen shows the
            scope&apos;s limit rather than the signal. The chart puts the five scopes on one
            scale.
          </p>
          <Figure caption="Rated bandwidth on a log scale, with the approximate fastest rise time each can display (0.35 ÷ bandwidth). Bandwidths per maker datasheets; rise times calculated.">
            <BarChart
              log
              items={[
                { label: "FNIRSI DSO152", value: 0.2, display: "0.2 MHz · ~1.75 µs" },
                { label: "Rigol DS1054Z", value: 50, display: "50 MHz · ~7 ns" },
                { label: "Rigol DHO804", value: 70, display: "70 MHz · ~5 ns" },
                { label: "Siglent SDS1104X-E", value: 100, display: "100 MHz · ~3.5 ns", highlight: true },
                { label: "Siglent SDS1202X-E", value: 200, display: "200 MHz · ~1.75 ns" },
              ]}
            />
          </Figure>
          <p className="mt-4 text-muted leading-7 mb-4">
            The per-channel sample rate matters as much. With all four channels on, the DS1054Z
            drops to 250 MSa/s, which is five samples per cycle of a 50 MHz sine: right at the
            bottom of the 5–10x oversampling range mentioned above. The SDS1104X-E keeps 500 MSa/s
            per channel with all four on, so it holds more margin on its 100 MHz bandwidth when
            you&apos;re watching a whole bus at once.
          </p>
          <p className="text-muted leading-7 mb-4">
            Vertical resolution is easiest to judge as the size of one step. Spread across a screen
            of eight vertical divisions at 1 V per division (8 V full scale), the arithmetic is:
          </p>
          {/* Rigol DS1054Z 8-bit per the DS1000Z datasheet (https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf); DHO804 12-bit per rigolna.com DHO800 datasheet. */}
          <DataTable
            head={["ADC", "Levels", "Step at 8 V full scale", "Example scope"]}
            mono={[1, 2]}
            rows={[
              ["8-bit", "256", "8 ÷ 256 ≈ 31 mV", "Rigol DS1054Z"],
              ["12-bit", "4,096", "8 ÷ 4,096 ≈ 2 mV", "Rigol DHO804"],
            ]}
          />
          <p className="mt-4 text-muted leading-7">
            A 20 mV ripple on a 5 V rail viewed at that setting is smaller than one 8-bit step, so
            it barely registers; the 12-bit scope draws it with about ten levels. You can narrow
            the gap on an 8-bit scope by AC-coupling and zooming in on the ripple, which is the
            usual workaround, but a 12-bit front end makes that kind of measurement easier.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Portable/handheld vs. bench oscilloscopes</h2>
          <p className="text-muted leading-7">
            A bench oscilloscope assumes mains power and a fixed workspace — typically more
            capability per dollar, since the design doesn&apos;t need to budget for battery life
            or a compact enclosure. A handheld or pocket oscilloscope trades some of that capability
            for genuine portability — useful for field diagnostics, automotive work away from a
            bench, or quick checks where carrying a full bench instrument isn&apos;t practical.
            Neither is objectively better; the right choice depends entirely on whether your actual
            work happens at a fixed bench or needs to travel with you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Common mistakes buyers make</h2>
          <ul className="mt-1 space-y-2 text-muted leading-7 list-disc pl-5">
            <li>
              Buying based on bandwidth alone and ignoring whether the sample rate and memory
              depth actually support using that bandwidth meaningfully.
            </li>
            <li>
              Assuming 2 channels will always be enough, then immediately needing a third when
              debugging a real multi-signal problem.
            </li>
            <li>
              Treating a built-in waveform generator as a reason to accept lower core
              specs elsewhere.
            </li>
            <li>
              Never compensating the included probes, then attributing the resulting signal
              distortion to the scope itself.
            </li>
          </ul>
        </section>

        <section className="scroll-mt-28" id="faq">
          <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
          <div className="divide-y divide-border rounded-lg border border-border">
            {faqs.map((f) => (
              <div key={f.q} className="p-5">
                <h3 className="font-medium">{f.q}</h3>
                <p className="mt-2 text-muted leading-7">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Where to go next</h2>
          <p className="text-muted leading-7">
            With bandwidth, sample rate, channels, and memory depth in context, the spec columns in
            our{" "}
            <Link href="/oscilloscopes/best-beginner-oscilloscopes" className="text-accent hover:underline">
              full oscilloscope comparison
            </Link>{" "}
            should read as real trade-offs rather than a wall of numbers. Every spec there is
            checked against the manufacturer&apos;s own datasheet or official listing — see{" "}
            <Link href="/about" className="text-accent hover:underline">
              how we verify products
            </Link>{" "}
            for the full methodology.
          </p>
        </section>
      </div>
    </article>
    <ContentLinks category="oscilloscopes" current="/oscilloscopes/oscilloscope-buying-guide" />
    </>
  );
}
