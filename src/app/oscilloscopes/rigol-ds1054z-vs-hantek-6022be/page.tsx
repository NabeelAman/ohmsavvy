import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Rigol DS1054Z extras per the DS1000Z datasheet DSA20100-2020-09
// (https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf):
// 8-bit (12-bit high-res mode), 7-inch 800x480, up to 30,000 wfm/s, 1 GSa/s (1 ch) / 500 MSa/s (2 ch) / 250 MSa/s (3-4 ch),
// decode Parallel, RS232/UART, I2C, SPI, USB host/device + LAN, 100-240 V AC 50 W max, no generator, no digital channels.
// Conflict: https://www.rigol.com/intl/products/oscilloscope/DS1000Z.html says 12M standard / 24M optional memory and
// lists bus triggering/decoding as options; the datasheet lists 24 Mpts and decoding with no option label (via
// research/verified-facts.md, checked 2026-10-24).
// Hantek 6022BE input 1 MOhm / 25 pF, DC coupling only, 20 mV-5 V/div, rising/falling edge trigger (Auto/Normal/Single),
// X-Y mode, FFT and + - x / math, USB 2.0 bus power, 205 x 120 x 35 mm, Windows software (Win10/8/7/NT/XP/Vista listed),
// memory row ambiguous per https://hantek.com/products/detail/31 (research file hantek-6022be.json, checked 2026-10-24).

const path = "/oscilloscopes/rigol-ds1054z-vs-hantek-6022be";

export const metadata = buildMetadata({
  title: "DS1054Z vs Hantek 6022BE for Beginners",
  description:
    "Rigol DS1054Z vs Hantek 6022BE for beginners: a 4-channel 50MHz bench scope with its own screen against a 2-channel 20MHz USB scope for Windows PCs.",
  path: "/oscilloscopes/rigol-ds1054z-vs-hantek-6022be",
});

const link = "text-accent hover:underline";

// A 7 MHz sine (the 6022BE's ≈7MHz comfortable limit) over two periods, sampled at each scope's rate.
const SIG_HZ = 7e6;
const SPAN_S = 2 / SIG_HZ;

function SamplePanel({ y0, rate, label, perCycle }: { y0: number; rate: number; label: string; perCycle: string }) {
  const x0 = 12;
  const w = 316;
  const amp = 26;
  const mid = y0 + 44;
  const px = (t: number) => x0 + (t / SPAN_S) * w;
  const py = (t: number) => mid - amp * Math.sin(2 * Math.PI * SIG_HZ * t);
  const curve = Array.from({ length: 121 }, (_, i) => {
    const t = (SPAN_S * i) / 120;
    return `${px(t).toFixed(1)},${py(t).toFixed(1)}`;
  }).join(" ");
  const n = Math.floor(SPAN_S * rate);
  const samples = Array.from({ length: n + 1 }, (_, i) => i / rate);
  const joined = samples.map((t) => `${px(t).toFixed(1)},${py(t).toFixed(1)}`).join(" ");
  return (
    <g>
      <text x={x0} y={y0 + 10} fontSize="9.5" fontWeight="700" className="fill-foreground">
        {label}
      </text>
      <text x={x0 + w} y={y0 + 10} fontSize="9" textAnchor="end" className="fill-accent">
        {perCycle}
      </text>
      <line x1={x0} x2={x0 + w} y1={mid} y2={mid} className="stroke-border" strokeWidth="0.6" />
      <polyline points={curve} className="stroke-muted" strokeWidth="1" strokeDasharray="3 2" fill="none" />
      <polyline points={joined} className="stroke-accent" strokeWidth="1.4" fill="none" />
      {samples.map((t) => (
        <circle key={t} cx={px(t)} cy={py(t)} r="2" className="fill-accent" />
      ))}
    </g>
  );
}

/** Same 7 MHz sine, sampled at 48 MS/s (Hantek maximum) and 250 MSa/s (Rigol with all four channels on). */
function SamplingDiagram() {
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: two cycles of a 7 MHz sine wave. Sampled at the Hantek 6022BE's 48 MS/s, only about 7 points land on each cycle and joining them gives a jagged outline. Sampled at the Rigol DS1054Z's 250 MSa/s with four channels on, about 36 points per cycle trace the sine closely."
    >
      <SamplePanel y0={2} rate={48e6} label="Hantek 6022BE, 48 MS/s" perCycle="≈6.9 samples per cycle" />
      <SamplePanel y0={102} rate={250e6} label="Rigol DS1054Z, 250 MSa/s (4 ch on)" perCycle="≈36 samples per cycle" />
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DS1054Z vs Hantek 6022BE for Beginners",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Most beginners should buy the Rigol DS1054Z: it is a self-contained four-channel, 50MHz bench scope with its own 7-inch screen, and it is the one of the two our owner has bought and tested (it carries our Hands-on Tested badge). The Hantek 6022BE makes sense only as a low-cost trial on a Windows laptop. The deciding factor is the first project that needs more than two signals at once, such as an SPI display: the Rigol shows the whole bus in one capture, while the Hantek shows half of it.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DS1054Z")!,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z four-channel digital bench oscilloscope",
    chooseIf: [
      "You will wire SPI displays or SD cards and want chip select, clock and both data lines in one capture",
      "You want physical timebase and volts-per-division knobs to learn on, with no laptop in the way",
      "You expect to look at MHz edges, where 250 MSa/s per channel with four on still leaves room",
      "You'd rather buy the scope our owner has hands-on tested",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hantek 6022BE")!,
    imageAlt: "Hantek 6022BE two-channel USB oscilloscope for Windows PCs",
    chooseIf: [
      "You aren't sure electronics will stick and want the cheapest way to see a waveform",
      "Your laptop runs Windows and you have no room on the desk for a second screen",
      "Your first projects are LED PWM, servo pulses and 9,600-baud serial, all slow signals",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "Built-in 7-inch, 800 × 480", b: "None: uses Hantek's Windows software" },
    { label: "Power", a: "100–240 V AC, 50 W max", b: "USB 2.0 bus power" },
    { label: "Sample rate, 2 channels on", a: "500 MSa/s", b: "Not stated by Hantek" },
    { label: "ADC resolution", a: "8-bit (12-bit high-resolution mode)", b: "8-bit" },
    { label: "Memory depth", a: "Rigol conflicts: 12M standard / 24M optional (product page), 24 Mpts (datasheet)", b: "Hantek's table shows a 1M buffer without clearly tying it to the 6022BE" },
    { label: "Serial decoding", a: "Parallel, UART/RS232, I2C, SPI (option per product page; no option label in datasheet)", b: "Not stated by Hantek" },
    { label: "Input coupling", a: "Not in our extracted data", b: "DC only" },
    { label: "Signal generator", a: "None", b: "None" },
    { label: "Size", a: "Benchtop (dimensions not in our data)", b: "205 × 120 × 35 mm" },
  ],
  differences: [
    "Four inputs on the Rigol, two on the Hantek: only the DS1054Z fits a four-wire bus such as SPI on one screen.",
    "Bandwidth is 50MHz on the Rigol and 20MHz on the Hantek, two and a half times as much.",
    "The Rigol samples at 1 GSa/s with one channel, 500 MSa/s with two and 250 MSa/s with three or four; Hantek quotes one 48 MS/s maximum.",
    "The DS1054Z works on its own with a 7-inch screen and knobs; the 6022BE does nothing until a Windows PC runs Hantek's software.",
    "Rigol's datasheet lists UART, I2C, SPI and parallel decoding, though its product page calls decoding optional; Hantek lists none.",
    "Neither scope has a signal generator. The Hantek is DC-coupled only and powered over USB; the Rigol plugs into the mains and draws up to 50 W.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The first project that needs four wires</h2>
        <p className="text-muted leading-7 mb-4">
          A beginner&apos;s first month rarely stresses either scope. Blinking an LED, dimming it with PWM, watching a
          servo pulse: two channels and 48 MS/s cover all of it. The split comes with the first SPI device, usually a
          small display or an SD card module. SPI uses four lines, and when it fails you want to see all four on one
          trigger, because the fault is often in how they line up.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Samples on each 250 ns period of an illustrative 4 MHz SPI clock (sample rate × 250 ns).</>}>
            <BarChart
              items={[
                { label: "DS1054Z, all four lines on", value: 62.5, display: "62.5 samples", highlight: true },
                { label: "6022BE at its quoted maximum", value: 12, display: "12 samples" },
              ]}
            />
          </Figure>
          <Figure caption={<>Bus lines each scope can capture on a single trigger.</>}>
            <BarChart
              items={[
                { label: "Rigol DS1054Z", value: 4, display: "CS, SCK, MOSI, MISO", highlight: true },
                { label: "Hantek 6022BE", value: 2, display: "Any two of the four" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Work it through. A 4 MHz square clock has odd harmonics at 12, 20 and 28 MHz. The 6022BE&apos;s 20MHz front
          end passes the third and loses the fifth at its −3 dB point, so the clock arrives with rounded corners, and
          12 samples a period leave little to judge edges by. Two channels means probing clock and MOSI, then moving
          the probes to chip select and MISO and capturing again, with no guarantee the second capture shows the same
          transaction. The DS1054Z passes the clock up to roughly its 11th harmonic, takes 62.5 samples per period on
          every line with all four running, and Rigol&apos;s datasheet lists SPI decoding to turn the result into
          bytes. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-a-logic-signal-with-an-oscilloscope-probe" className={link}>
            measuring logic signals
          </Link>{" "}
          covers probing the lines.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three beginner jobs where the cheap scope is enough</h2>
        <h3 className="text-lg font-semibold mb-2">LED dimming with PWM</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative: an Arduino analogWrite pin at about 490 Hz, a period of roughly 2 ms. At 48 MS/s that period
          holds nearly 100,000 samples, far more than you need to measure duty cycle with cursors. Step the value from
          64 to 192 and watch the high time grow from about 25% to 75% of each period. Either scope teaches this
          lesson; our{" "}
          <Link href="/oscilloscopes/how-to-measure-pwm-duty-cycle-with-an-oscilloscope" className={link}>
            PWM duty cycle guide
          </Link>{" "}
          has the steps.
        </p>
        <h3 className="text-lg font-semibold mb-2">A hobby servo&apos;s control pulse</h3>
        <p className="text-muted leading-7 mb-4">
          Servos typically expect a pulse of about 1 to 2 ms every 20 ms. Even at the Hantek&apos;s sample spacing of
          about 20.8 ns, a 1.5 ms pulse is resolved to better than 0.002%. Put the pulse on one channel and the
          servo&apos;s supply on the other to see whether the supply sags when the motor moves; two channels are exactly
          enough.
        </p>
        <h3 className="text-lg font-semibold mb-2">A 9,600-baud serial message</h3>
        <p className="text-muted leading-7 mb-4">
          Each bit lasts about 104 µs, so a character of 10 bits is about 1 ms. You can read the bits by eye on either
          scope. The Rigol&apos;s listed UART decoding saves the counting once messages get longer.
        </p>
        <div className="mt-4">
          <Figure
            caption={
              <>
                Two cycles of a 7 MHz sine (dashed) and the points each scope captures, with the Rigol at its slowest
                four-channel rate. Joining the dots shows how little the Hantek has to work with at that frequency.
              </>
            }
          >
            <SamplingDiagram />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          That diagram marks where the cheap scope stops. A 7 MHz cycle lasts about 143 ns: the Hantek lands roughly
          seven samples on it, the Rigol about 36 even with every channel switched on. Software can redraw a smooth
          sine from seven points, but not the overshoot or ringing on a real logic edge.
        </p>
        <KeyIdea title="Learning on knobs versus a mouse">
          Both scopes teach the same core settings: volts per division, time per division and the trigger. On the
          DS1054Z each one is a physical control, so turning the timebase and watching the trace stretch builds the
          habit quickly. On the 6022BE those settings live in software menus on a laptop, which works but costs a
          little speed, and the instrument disappears whenever the laptop sleeps or the USB cable is pulled.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["You are…", "Pick", "Deciding spec"]}
          rows={[
            ["A student setting up a permanent desk", "Rigol DS1054Z", "Standalone screen and front-panel controls"],
            ["Planning SPI displays, SD cards or motor drivers", "Rigol DS1054Z", "Four channels and 50MHz"],
            ["Only trying scopes out, on a minimal budget", "Hantek 6022BE", "Lowest cost; borrows your laptop's screen"],
            ["Using a Mac or Chromebook", "Rigol DS1054Z", "No computer needed; Hantek software is Windows-only"],
            ["Working from a laptop bag, no desk space", "Hantek 6022BE", "205 × 120 × 35 mm, USB-powered"],
            ["Wanting decoded UART or I2C bytes", "Rigol DS1054Z", "Decoding listed in Rigol's datasheet"],
          ]}
        />
        <Callout title="A beginner's two grounding mistakes">
          The DS1054Z&apos;s probe ground is tied to mains earth through its power cord, so clipping it to anything
          on the mains side of a power supply shorts that point through the scope. The 6022BE&apos;s ground is your
          laptop&apos;s ground, and Hantek lists no USB isolation, so the same mistake can hurt the laptop. Start on
          battery, USB and bench-supply circuits, and read{" "}
          <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>
            how to connect a probe correctly
          </Link>{" "}
          before probing anything mains-powered.
        </Callout>
        <p className="text-muted leading-7 mt-4">
          For the full picture on the Rigol, read the{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-review" className={link}>
            Rigol DS1054Z review
          </Link>
          . For the 6022BE against a better-specified USB scope, see{" "}
          <Link href="/oscilloscopes/picoscope-2206b-vs-hantek-6022be" className={link}>
            PicoScope 2206B vs Hantek 6022BE
          </Link>
          , and for Hantek&apos;s own bench step-up, see{" "}
          <Link href="/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" className={link}>
            Hantek 6022BE vs Hantek DSO2D10
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Rigol DS1054Z if you are serious about learning electronics: four channels, 50MHz and its own screen carry you from LED PWM to full SPI buses without an upgrade. Buy the Hantek 6022BE only as a low-cost trial on a Windows laptop, knowing that the first four-wire bus or MHz edge will send you shopping again.",
  chooseNeitherIf:
    "You need to measure a floating or mains-referenced point: the DS1054Z's probe ground ties to mains earth and Hantek lists no USB isolation for the 6022BE, so that job needs a differential probe whichever scope you own.",
  faqs: [
    {
      question: "Can I see a whole SPI bus on the Hantek 6022BE?",
      answer:
        "Not in one capture. SPI uses chip select, clock, MOSI and MISO, and the 6022BE has two inputs, so you capture two lines, move the probes and capture again. Because the second capture may show a different transaction, timing faults between lines are hard to pin down. The four-channel DS1054Z records all four lines on one trigger.",
    },
    {
      question: "Is the Hantek 6022BE's 20MHz as useful as it sounds?",
      answer:
        "Less so. Its 48 MS/s maximum puts only about seven samples on each cycle of a 7MHz signal and 2.4 at 20MHz, so detailed shapes stop well below the rated bandwidth. Treat it as a low-megahertz scope. The DS1054Z keeps 250 MSa/s per channel even with all four inputs running.",
    },
    {
      question: "How much power and space does each need?",
      answer:
        "The DS1054Z is a mains-powered benchtop unit drawing up to 50 W, with a 7-inch screen of its own, so it needs a permanent spot on a desk. The 6022BE measures 205 × 120 × 35 mm and runs from a laptop's USB port, so it packs away in a bag, but it needs the laptop open beside it to work.",
    },
    {
      question: "Does the DS1054Z decode I2C and SPI out of the box?",
      answer:
        "Rigol's own documents disagree. The DS1000Z datasheet lists parallel, UART/RS232, I2C and SPI decoding with no option label, while Rigol's product page describes bus triggering and decoding as options. Confirm with the seller before buying if decoding matters. Hantek lists no protocol decoding for the 6022BE at all.",
    },
    {
      question: "Is this comparison based on hands-on testing?",
      answer:
        "Partly. Our owner has bought and tested the DS1054Z, which is why it shows the Hands-on Tested badge. The Hantek 6022BE assessment is desk research from Hantek's published specifications, so every figure for it on this page comes from those specs, not from our own measurements.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "PicoScope 2206B vs Hantek 6022BE", href: "/oscilloscopes/picoscope-2206b-vs-hantek-6022be" },
    { label: "Hantek 6022BE vs Hantek DSO2D10", href: "/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" },
    { label: "Rigol DS1054Z vs OWON VDS1022I", href: "/oscilloscopes/rigol-ds1054z-vs-owon-vds1022i" },
    { label: "Rigol DS1054Z vs FNIRSI DSO152", href: "/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "OWON VDS1022I vs Hantek 6022BE", href: "/oscilloscopes/owon-vds1022i-vs-hantek-6022be" },
    { label: "Best oscilloscope for Arduino projects", href: "/oscilloscopes/best-oscilloscope-for-arduino-projects" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function RigolDs1054zVsHantek6022bePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
