import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// PicoScope 2206B extra facts (32 MS capture memory shared between active channels; 250 MS streaming with PicoScope 7;
// ETS 5 GS/s; AC/DC coupling; ±20 mV to ±20 V ranges; 1 MΩ ±1% || 16 pF; ±100 V overvoltage protection; 7 ns calculated rise
// time; generator 0.03 Hz–1 MHz, AWG 20 MS/s, 32 kS, 12-bit, ±2 V; serial decoding incl. CAN, I2C, SPI, UART, LIN, FlexRay;
// spectrum analyzer; mask testing; PicoScope 7 on Windows, macOS and Linux; 5-year warranty) per
// https://www.picotech.com/download/datasheets/picoscope-2000-series-data-sheet-en.pdf (checked 2026-10-24).
// Hantek 6022BE extra facts (1 MΩ / 25 pF, DC coupling, 20 mV–5 V/div, edge trigger, X-Y, FFT and + − × ÷ math,
// Windows 10/8/7/Vista/XP; memory not clearly assigned to this model) per https://hantek.com/products/detail/31 (checked 2026-10-24).

const path = "/oscilloscopes/picoscope-2206b-vs-hantek-6022be";

const pico = picks.find((p) => p.name === "PicoScope 2206B")!;
const hantek = picks.find((p) => p.name === "Hantek 6022BE")!;

export const metadata = buildMetadata({
  title: "PicoScope 2206B vs Hantek 6022BE",
  description:
    "PicoScope 2206B vs Hantek 6022BE: a 50 MHz USB scope with 32 MS of memory and an AWG against a 20 MHz budget PC scope. Charts, use cases and FAQs.",
  path: "/oscilloscopes/picoscope-2206b-vs-hantek-6022be",
});

const link = "text-accent hover:underline";

/**
 * The same 20 MHz sine (two cycles, 100 ns) sampled at the Hantek's 48 MS/s and at the PicoScope's two-channel
 * 250 MS/s. Sample spacing is 1 / rate: about 20.8 ns against 4 ns. The joined dots are what the software draws.
 */
function SampleSpacingDiagram() {
  const W = 320;
  const rowH = 74;
  const x0 = 14;
  const span = 290; // px for 100 ns
  const amp = 22;
  const rows = [
    { label: "Hantek 6022BE, 48 MS/s: a sample every ≈20.8 ns", stepNs: 1000 / 48, accent: false },
    { label: "PicoScope 2206B, 250 MS/s (2 ch): a sample every 4 ns", stepNs: 4, accent: true },
  ];
  const sig = (tNs: number) => Math.sin((2 * Math.PI * tNs) / 50); // 20 MHz = 50 ns period
  return (
    <svg
      viewBox={`0 0 ${W} ${rowH * 2 + 24}`}
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: a 20 MHz sine sampled at 48 MS/s gets about five points across two cycles and the joined points form a jagged shape, while at 250 MS/s it gets 25 points and the drawn trace follows the real sine"
    >
      {rows.map((r, i) => {
        const cy = 40 + i * rowH;
        const truePts = Array.from({ length: 201 }, (_, k) => {
          const t = (k / 200) * 100;
          return `${(x0 + (t / 100) * span).toFixed(1)},${(cy - amp * sig(t)).toFixed(1)}`;
        }).join(" ");
        const n = Math.floor(100 / r.stepNs);
        const dots = Array.from({ length: n + 1 }, (_, k) => {
          const t = k * r.stepNs;
          return { x: x0 + (t / 100) * span, y: cy - amp * sig(t) };
        });
        return (
          <g key={r.label}>
            <text x={x0} y={cy - amp - 8} fontSize="9.5" className={r.accent ? "fill-accent" : "fill-foreground"}>
              {r.label}
            </text>
            <line x1={x0} x2={x0 + span} y1={cy} y2={cy} className="stroke-border" strokeWidth="0.8" />
            <polyline points={truePts} fill="none" className="stroke-muted" strokeOpacity="0.45" strokeWidth="1.2" />
            <polyline
              points={dots.map((d) => `${d.x.toFixed(1)},${d.y.toFixed(1)}`).join(" ")}
              fill="none"
              className={r.accent ? "stroke-accent" : "stroke-foreground"}
              strokeWidth="1.5"
            />
            {dots.map((d, k) => (
              <circle key={k} cx={d.x} cy={d.y} r="2.4" className={r.accent ? "fill-accent" : "fill-foreground"} />
            ))}
          </g>
        );
      })}
      <text x={x0} y={rowH * 2 + 18} fontSize="9" className="fill-muted">
        Faint line: the real 20 MHz signal over 100 ns. Dots and solid line: what each scope can draw.
      </text>
    </svg>
  );
}


const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "PicoScope 2206B vs Hantek 6022BE",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Buy the PicoScope 2206B if your laptop scope has to debug microcontroller projects: its 32 MS buffer, serial decoders and built-in AWG turn a bus fault into a readable capture. Buy the Hantek 6022BE only if you want to watch audio, timer and slow PWM waveforms on a Windows PC for the least money. The deciding factor is what happens after the trigger: the Pico keeps recording at 250 MS/s or more for tens of milliseconds, while Hantek doesn't clearly state how much the 6022BE can hold.",
  a: {
    pick: pico,
    imageAlt: "PicoScope 2206B two-channel USB oscilloscope",
    chooseIf: [
      "You need to see a whole I2C, SPI or UART exchange decoded into bytes, not just a few edges",
      "You want to stimulate a circuit from the same USB box: the AWG runs from 0.03 Hz to 1 MHz",
      "You chase rare events and want 64 ms of full-rate capture after each trigger",
      "You check supply ripple and need AC coupling down to the ±20 mV range",
    ],
  },
  b: {
    pick: hantek,
    imageAlt: "Hantek 6022BE USB PC oscilloscope",
    chooseIf: [
      "Your signals stay in the audio and low-kilohertz range, such as tones, 555 timers and fan PWM",
      "You already own a function generator, so a built-in source adds nothing",
      "You only run Windows and are content with an edge trigger, cursors, FFT and X-Y",
      "You want a second, disposable scope for a classroom kit or a car glovebox",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "None: PicoScope 7 on your computer", b: "None: Hantek's own Windows program" },
    { label: "Vertical resolution", a: "8-bit (enhanced to 12-bit in software)", b: "8-bit" },
    { label: "Memory", a: "32 MS capture (shared between channels)", b: "Not clearly stated by Hantek" },
    { label: "Input coupling", a: "AC or DC", b: "DC only" },
    { label: "Input impedance", a: "1 MΩ ±1% || 16 pF", b: "1 MΩ || 25 pF" },
    { label: "Signal generator", a: "Function generator + AWG, 0.03 Hz to 1 MHz, ±2 V", b: "None" },
    { label: "Serial decoding", a: "CAN, I2C, SPI, UART, LIN, FlexRay and more", b: "None listed" },
    { label: "Software OS", a: "Windows, macOS, Linux", b: "Windows (10, 8, 7, Vista, XP listed)" },
    { label: "Warranty", a: "5 years", b: "Not stated by Hantek" },
  ],
  differences: [
    "Bandwidth is 50 MHz on the PicoScope and 20 MHz on the Hantek, so the Pico's front end passes 2.5 times the frequency.",
    "Sampling: Pico states 500 MS/s with one channel and 250 MS/s with both; Hantek gives a single 48 MS/s maximum and doesn't say what each channel gets with two on.",
    "Capture memory is 32 MS on the 2206B, enough for 64 ms at full speed; Hantek publishes no buffer figure it clearly ties to the 6022BE.",
    "Only the PicoScope has a signal source: a function generator plus a 12-bit, 20 MS/s arbitrary waveform generator up to 1 MHz.",
    "PicoScope 7 adds serial decoding, a spectrum analyzer and mask testing; the 6022BE software lists an edge trigger, FFT, four math functions and X-Y.",
    "Input coupling: AC or DC on the Pico, DC only on the Hantek. Both are 8-bit, two-channel and powered from the USB port.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The numbers that decide a debugging session</h2>
        <p className="text-muted leading-7 mb-4">
          On paper both are small boxes with two BNC sockets and a USB lead. In use, three figures decide whether you
          leave the bench with an answer: how fast each scope samples, how long it can keep sampling after the
          trigger, and whether the software turns those samples into something you can read. Bandwidth matters less
          than you might think on this pair, because the Hantek runs short of samples before it runs short of
          bandwidth.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Gap between samples in nanoseconds (1 ÷ sample rate); shorter gaps catch narrower glitches.</>}>
            <BarChart
              items={[
                { label: "PicoScope 2206B, one channel", value: 2, display: "2 ns", highlight: true },
                { label: "PicoScope 2206B, both channels", value: 4, display: "4 ns" },
                { label: "Hantek 6022BE, quoted maximum", value: 20.8, display: "≈20.8 ns" },
              ]}
            />
          </Figure>
          <Figure caption={<>How many points land on one cycle of a sine at each scope&apos;s rated bandwidth.</>}>
            <BarChart
              items={[
                { label: "2206B at 50 MHz, one channel", value: 10, display: "10 points", highlight: true },
                { label: "2206B at 50 MHz, both channels", value: 5, display: "5 points" },
                { label: "6022BE at 20 MHz", value: 2.4, display: "2.4 points" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Two points per cycle is the Nyquist floor: below it a sine can&apos;t be reconstructed at all, and close to
          it the scope can report a frequency but not a shape. The 6022BE sits at 2.4 points at its own 20 MHz
          rating, so treat it as a low-megahertz instrument. The PicoScope keeps five or more points per cycle all
          the way to 50 MHz, and Pico also lists 5 GS/s equivalent-time sampling for repetitive signals. For the
          theory, see{" "}
          <Link href="/oscilloscopes/oscilloscope-sample-rate-explained" className={link}>
            oscilloscope sample rate explained
          </Link>
          .
        </p>
        <div className="mt-4">
          <Figure
            caption={
              <>
                A 20 MHz sine drawn by each scope. The Hantek&apos;s sample clock leaves about five points across two
                cycles; the PicoScope, with both channels running, places 25.
              </>
            }
          >
            <SampleSpacingDiagram />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four debugging jobs on a laptop bench</h2>
        <h3 className="text-lg font-semibold mb-2">1. A sensor that answers wrongly over I2C</h3>
        <p className="text-muted leading-7 mb-4">
          Say an Arduino polls a sensor at 400 kHz and occasionally reads garbage. Illustrative arithmetic: each bit
          lasts 2.5 µs, a byte plus its acknowledge is 9 bits, so a 40-byte read takes about 900 µs. On the
          PicoScope with SDA and SCL on both channels at 250 MS/s, that read is roughly 225,000 samples per channel,
          a small slice of the 32 MS buffer, and PicoScope 7 lays the decoded addresses and data bytes under the
          waveform. You can trigger on the start condition and scroll through the whole transfer looking for the
          missing acknowledge. The 6022BE can show that the lines toggle, but Hantek lists no decoder and no
          protocol trigger, so you would count 360 bits by eye with cursors, and Hantek doesn&apos;t state the
          two-channel sample rate you would be counting from.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A board that resets once in a while</h3>
        <p className="text-muted leading-7 mb-4">
          Put channel A on the 3.3 V rail and channel B on the reset pin, then trigger on the reset edge. What you
          need is the rail&apos;s behavior in the milliseconds before the reset. With both channels running, the
          2206B has 16 MS per channel; at 250 MS/s that is 64 ms of history at 4 ns resolution, so a brief dip of a
          few hundred nanoseconds still lands on dozens of samples. Without a stated buffer size for the 6022BE, we
          can&apos;t say how much pre-trigger history it keeps, and at about 20.8 ns between samples a sub-100 ns dip
          could fall between two points entirely.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Ripple on a 12 V adapter</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative case: 30 mV peak-to-peak of ripple on a 12 V output. The PicoScope&apos;s AC coupling strips
          the 12 V, and its most sensitive range, ±20 mV, holds the ±15 mV swing. The Hantek is DC-coupled only, so
          the 12 V level and the ripple arrive together; at its 20 mV/div setting the trace is far off screen, and at
          a setting that fits 12 V the ripple is a few pixels tall. The usual workaround is a blocking capacitor in
          series with the probe, which adds a component you have to size and trust. Our{" "}
          <Link href="/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" className={link}>
            ripple measurement guide
          </Link>{" "}
          covers that method.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. Checking an op-amp buffer&apos;s step response</h3>
        <p className="text-muted leading-7 mb-4">
          Set the 2206B&apos;s generator to a 100 kHz square wave at ±1 V, feed it into the buffer, and watch input on
          channel A and output on channel B. Any overshoot, slew limiting or ringing on the output shows against the
          clean input in one capture, with no second instrument on the bench. Pico&apos;s 7 ns calculated rise time
          is short enough to resolve the edge of a typical hobby op-amp. The 6022BE can display the same test, but
          only with an external generator wired in, since it has no output.
        </p>
        <KeyIdea title="What 12-bit enhancement does and doesn't buy">
          The 2206B&apos;s converter is 8-bit. Pico&apos;s resolution enhancement combines neighboring samples in
          software to approach 12-bit detail, which helps on slow or noisy signals, but averaging of this kind narrows
          the usable bandwidth. For a fine look at millivolt ripple, AC coupling and the lowest range do more than the
          enhancement does.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["If you are...", "Buy", "Deciding spec"]}
          rows={[
            ["A student learning what a 555 timer output looks like", "Hantek 6022BE", "Audio-range signals need little more than 48 MS/s"],
            ["A maker debugging I2C sensors or SPI displays", "PicoScope 2206B", "Decoded bytes in PicoScope 7"],
            ["Hunting an intermittent reset or brown-out", "PicoScope 2206B", "64 ms of full-rate capture per trigger"],
            ["Testing amplifiers or filters with no generator at home", "PicoScope 2206B", "AWG and function generator to 1 MHz"],
            ["Reading a hobby car project's CAN traffic", "PicoScope 2206B", "CAN listed among the decoders"],
            ["Looking at ripple on a 12 V or 24 V rail", "PicoScope 2206B", "AC coupling; the 6022BE is DC-only"],
            ["Equipping a classroom with several basic scopes", "Hantek 6022BE", "Lowest outlay per seat; Windows PCs only"],
          ]}
        />
        <Callout title="Your laptop becomes part of the measurement">
          Neither maker&apos;s specs we checked list an isolated USB link, so each ground clip is tied to the
          laptop&apos;s ground and, through a plugged-in charger or desktop PC, possibly to mains earth. Pico protects
          the 2206B inputs to ±100 V, but that is survival, not a measuring range: its largest range is ±20 V, and the
          Hantek&apos;s largest setting is 5 V/div. Keep both on low-voltage electronics, and run the laptop on battery
          when probing anything whose ground you are unsure of. For mains-side circuits use a rated differential
          probe; our{" "}
          <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>
            probe connection guide
          </Link>{" "}
          explains why.
        </Callout>
        <p className="text-muted leading-7 mt-4">
          If you want Pico software for less, the cheaper{" "}
          <Link href="/oscilloscopes/picoscope-2204a-vs-hantek-6022be" className={link}>
            PicoScope 2204A vs Hantek 6022BE
          </Link>{" "}
          comparison covers the 10 MHz model against the same Hantek. Another low-cost USB option is weighed in{" "}
          <Link href="/oscilloscopes/owon-vds1022i-vs-hantek-6022be" className={link}>
            OWON VDS1022I vs Hantek 6022BE
          </Link>
          , and if a standalone screen suits you better, read{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-hantek-6022be" className={link}>
            Rigol DS1054Z vs Hantek 6022BE
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "The PicoScope 2206B is the one to buy if you debug embedded projects: 32 MS of memory, serial decoding, AC coupling and a 1 MHz AWG make it a small PC-based lab with a 5-year warranty. The Hantek 6022BE is a budget window onto slow waveforms on a Windows PC, worth it only when audio, timers and PWM are all you plan to look at.",
  faqs: [
    {
      question: "How long can the PicoScope 2206B record at its full sample rate?",
      answer:
        "Capture time is memory divided by sample rate. With one channel at 500 MS/s, the 32 MS buffer holds 64 ms. With two channels at 250 MS/s, each gets 16 MS, which is again 64 ms. Longer windows are possible at lower rates, and Pico's datasheet also lists USB streaming in PicoScope 7 for slow, continuous recordings.",
    },
    {
      question: "Can the Hantek 6022BE sample both channels at 48 MS/s?",
      answer:
        "Hantek's spec table gives 48 MS/s as a maximum and doesn't say how it divides when both channels are on, so we can't confirm a two-channel figure. If simultaneous two-channel timing matters, such as clock against data on a serial bus, the PicoScope 2206B states its rate plainly: 250 MS/s on each of two channels.",
    },
    {
      question: "Can the PicoScope 2206B read a car's CAN bus?",
      answer:
        "Pico's datasheet lists CAN among the PicoScope 7 serial decoders, and CAN signals in a 12 V vehicle sit well inside the 2206B's ±20 V range. Clip the ground to chassis, power the laptop from its battery, and stay away from ignition and injector circuits, whose spikes exceed what a general-purpose USB scope should see.",
    },
    {
      question: "Do I need to buy a signal generator to use with the Hantek 6022BE?",
      answer:
        "Only if you want to test circuits that need an input, such as filters, amplifiers or comparators. The 6022BE has no output, so any stimulus comes from a separate generator or from the circuit itself. The PicoScope 2206B builds one in: standard shapes and arbitrary waveforms from 0.03 Hz to 1 MHz at up to ±2 V.",
    },
    {
      question: "What does 5 GS/s ETS mean on the PicoScope 2206B?",
      answer:
        "Equivalent-time sampling builds one picture from many repeats of the same signal, shifting the sampling point slightly each time. It lets the 2206B show fine detail on a stable, repetitive waveform such as a clock. It doesn't help with one-off events like a glitch or a single serial packet, which need the real-time 500 MS/s rate.",
    },
    {
      question: "Is the 6022BE a sensible stepping stone before a PicoScope?",
      answer:
        "Only if you're unsure you'll keep using a scope at all. Its Windows-only software, missing decoders and DC-only input mean that someone who moves on to sensors and buses usually ends up buying again. If microcontroller work is the reason you want a scope, going straight to the 2206B avoids paying twice.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "PicoScope 2204A vs Hantek 6022BE", href: "/oscilloscopes/picoscope-2204a-vs-hantek-6022be" },
    { label: "PicoScope 2204A vs Digilent Analog Discovery 3", href: "/oscilloscopes/picoscope-2204a-vs-digilent-analog-discovery-3" },
    { label: "OWON VDS1022I vs Hantek 6022BE", href: "/oscilloscopes/owon-vds1022i-vs-hantek-6022be" },
    { label: "Hantek 6022BE vs Hantek DSO2D10", href: "/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" },
    { label: "Rigol DS1054Z vs Hantek 6022BE", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-6022be" },
    { label: "FNIRSI DSO152 vs Hantek 6022BE", href: "/oscilloscopes/fnirsi-dso152-vs-hantek-6022be" },
    { label: "Oscilloscope memory depth explained", href: "/oscilloscopes/oscilloscope-memory-depth-explained" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function PicoScope2206bVsHantek6022bePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
