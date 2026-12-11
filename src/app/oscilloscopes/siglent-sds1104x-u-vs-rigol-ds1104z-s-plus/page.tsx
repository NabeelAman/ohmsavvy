import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS1104X-U: 100MHz, 4 channels, 1 GSa/s, up to 14 Mpts, 100,000 wfm/s (400,000 sequence mode), 7"
// 800x480, standard I2C/SPI/UART/CAN/LIN decode. Per siglentna.com/digital-oscilloscopes/sds1000x-u (checked
// 2026-10-25), matching this site's SDS1104X-U Pick.
// Further SDS1104X-U figures per Siglent's SDS1000X-U data sheet (https://siglentna.com/download/19383/) and
// https://siglentna.com/application-note/differences_xe_vs_xu/, as cited on
// /oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z (checked 2026-11-07): 1 GSa/s / 500 MSa/s / 250 MSa/s (1 / 2 / 4
// channels), 14 Mpts one channel / 7 Mpts with two to four, 3.5 ns typical rise, 80,000-frame history and segments,
// 128 kpts FFT, 400 Vpk max input, 100-240 Vrms 50 W max, 312 x 132.6 x 151 mm, 2.6 kg, four PP510 probes. Bode plot,
// external generator control and the 16-channel MSO option are X-E only per the same application note.
// Rigol DS1104Z-S Plus: 100MHz, 4 channels, 1 GSa/s (1 ch)/250 MSa/s (4 ch), 8-bit, built-in 2-channel 25MHz/200
// MSa/s/14-bit generator, 7" 800x480, up to 30,000 wfm/s, memory/decode details conflict between Rigol's own
// sources. Matching this site's existing DS1104Z-S Plus Pick.
// Further DS1104Z-S Plus figures per the MSO1000Z/DS1000Z data sheet and rigolna.com/products/digital-oscilloscopes/1000z/
// as cited on /oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e (checked 2026-10-24): memory 24 / 12 / 6 Mpts
// (1 / 2 / 3-4 channels) in the data sheet, 12 Mpts standard / 24 Mpts optional on the series page; decode RS232/UART,
// I2C and SPI (series page: optional); 100-240 V, 50 W max. Rigol's sources used here give no weight or rise time.

const path = "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1104z-s-plus";

const sds1104xu = picks.find((p) => p.name === "Siglent SDS1104X-U")!;
const ds1104zsPlus = picks.find((p) => p.name === "Rigol DS1104Z-S Plus")!;

export const metadata = buildMetadata({
  title: "SDS1104X-U vs DS1104Z-S Plus: Differences",
  description:
    "Siglent SDS1104X-U vs Rigol DS1104Z-S Plus: CAN/LIN decode and 100,000 wfm/s capture against a built-in two-channel 25 MHz generator. Which bench fits you.",
  path: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1104z-s-plus",
  image: sds1104xu.image,
});

const link = "text-accent hover:underline";

/**
 * Acquisition windows versus dead time (not to scale): a faster capture rate leaves shorter gaps, so a rare
 * glitch is more likely to land inside a capture.
 */
function DeadTimeDiagram() {
  const fast = Array.from({ length: 13 }, (_, i) => 20 + 24 * i);
  const slow = Array.from({ length: 7 }, (_, i) => 20 + 48 * i);
  const glitchX = 147;
  return (
    <svg
      viewBox="0 0 340 168"
      className="w-full h-auto"
      role="img"
      aria-label="Illustrative timeline: the SDS1104X-U captures waveforms with short dead-time gaps between them and catches a brief glitch, while the DS1104Z-S Plus leaves longer gaps and the same glitch falls into dead time and is missed"
    >
      <text x="20" y="18" fontSize="9.5" className="fill-accent">SDS1104X-U: up to 100,000 captures per second</text>
      {fast.map((x) => (
        <rect key={x} x={x} y="26" width="14" height="22" rx="2" className="fill-accent" />
      ))}
      <line x1="20" y1="48" x2="320" y2="48" className="stroke-border" strokeWidth="1" />
      <text x="20" y="80" fontSize="9.5" className="fill-foreground">DS1104Z-S Plus: up to 30,000 captures per second</text>
      {slow.map((x) => (
        <rect key={x} x={x} y="88" width="14" height="22" rx="2" className="fill-muted" />
      ))}
      <line x1="20" y1="110" x2="320" y2="110" className="stroke-border" strokeWidth="1" />
      <line x1={glitchX} y1="22" x2={glitchX} y2="118" stroke="#e5484d" strokeWidth="2" strokeDasharray="3 2" />
      <text x={glitchX + 6} y="60" fontSize="8.5" fill="#e5484d">caught</text>
      <text x={glitchX + 6} y="122" fontSize="8.5" fill="#e5484d">missed: fell in dead time</text>
      <rect x="20" y="138" width="10" height="10" rx="2" className="fill-accent" />
      <text x="35" y="147" fontSize="8.5" className="fill-muted">capture window</text>
      <rect x="120" y="138" width="10" height="10" rx="2" className="fill-none stroke-border" />
      <text x="135" y="147" fontSize="8.5" className="fill-muted">gap = dead time</text>
      <line x1="230" y1="138" x2="230" y2="150" stroke="#e5484d" strokeWidth="2" strokeDasharray="3 2" />
      <text x="236" y="147" fontSize="8.5" className="fill-muted">one-off glitch</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS1104X-U vs Rigol DS1104Z-S Plus: Key Differences",
  path,
  published: "2026-10-25",
  updated: "2026-12-11",
  intro:
    "Pick the Rigol DS1104Z-S Plus if your bench has to create test signals as well as watch them: its two-channel 25 MHz generator saves buying a second instrument. Pick the Siglent SDS1104X-U if your work is finding faults in finished circuits, because it captures up to 100,000 waveforms a second against 30,000 and decodes CAN and LIN, which Rigol's sources don't list at all.",
  a: {
    pick: sds1104xu,
    imageAlt: "Siglent SDS1104X-U four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "You service car modules, e-bikes or industrial gear where CAN or LIN traffic needs decoding",
      "You chase a reset or dropout that shows up once a minute, and want 100,000 wfm/s plus an 80,000-frame history",
      "You already own a function generator, or your circuits make their own signals",
      "You want serial decode included without checking which licenses ship with your unit",
    ],
  },
  b: {
    pick: ds1104zsPlus,
    imageAlt: "Rigol DS1104Z-S Plus four-channel 100 MHz oscilloscope with built-in signal generator, front panel",
    chooseIf: [
      "You design filters, amplifiers or sensor front ends and need a sine or square to drive them",
      "You want two independent sources, for example a clock and a data line into a logic circuit",
      "You may add 16 logic channels later with Rigol's RPL1116 kit",
      "Your buses are UART, I2C or SPI only, so missing CAN/LIN decode costs you nothing",
    ],
  },
  extraSpecs: [
    { label: "Bandwidth", a: "100MHz (3.5 ns typical rise)", b: "100MHz (rise time not stated)" },
    { label: "Channels", a: "4", b: "4" },
    { label: "Sample rate, 1 / 2 / 4 channels", a: "1 GSa/s / 500 MSa/s / 250 MSa/s", b: "1 GSa/s / 500 MSa/s / 250 MSa/s" },
    { label: "Memory depth", a: "14 Mpts (1 ch), 7 Mpts (2-4 ch)", b: "24 / 12 / 6 Mpts per data sheet; 12 Mpts standard per series page" },
    { label: "Waveform capture rate", a: "100,000 wfm/s (400,000 sequence mode)", b: "Up to 30,000 wfm/s" },
    { label: "History / segments", a: "80,000 frames", b: "Not stated in our sources" },
    { label: "Built-in signal generator", a: "None", b: "2-channel, 25MHz, 200 MSa/s, 14-bit" },
    { label: "Serial decode", a: "I2C, SPI, UART, CAN, LIN (standard)", b: "RS232/UART, I2C, SPI (optional per series page)" },
    { label: "Logic analyzer option", a: "None (Siglent lists the MSO option for the X-E only)", b: "16-channel with separate RPL1116 kit" },
    { label: "Display", a: "7-inch 800 × 480", b: "7-inch 800 × 480" },
    { label: "Power", a: "100-240 Vrms, 50 W max", b: "100-240 V, 50 W max" },
    { label: "Size / weight", a: "312 × 132.6 × 151 mm, 2.6 kg", b: "Not stated in our sources" },
  ],
  differences: [
    "Signal source: the DS1104Z-S Plus has two 25 MHz generator channels at 200 MSa/s and 14-bit; the SDS1104X-U has no generator and, per Siglent, no external generator control either.",
    "Capture rate: 100,000 wfm/s on the SDS1104X-U (400,000 in sequence mode) against 30,000 wfm/s on the DS1104Z-S Plus, about 3.3 times more triggers per second in normal mode.",
    "Bus decode: the SDS1104X-U decodes CAN and LIN as well as I2C, SPI and UART; Rigol lists RS232/UART, I2C and SPI only, and its series page calls decoding optional.",
    "Sample rate is identical: 1 GSa/s on one channel, 500 MSa/s on two and 250 MSa/s with all four on.",
    "Memory with four channels on: 7 Mpts per channel on the Siglent against 6 Mpts per Rigol's data sheet; on one channel Rigol's data sheet claims 24 Mpts against the Siglent's 14 Mpts.",
    "Expansion: only the Rigol takes 16 logic channels (RPL1116 kit, sold separately).",
    "Screen and power are the same class: both use a 7-inch 800 × 480 display and draw up to 50 W from mains.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Stimulus or capture: the real split between these two</h2>
        <p className="text-muted leading-7 mb-4">
          On paper the acquisition hardware is a near tie. Both run 100 MHz on four channels, both sample at 1 GSa/s
          with one channel and fall to 250 MSa/s with four, and both draw on a 7-inch 800 × 480 panel. What you
          actually pay for differs. Rigol puts part of the box into a signal source. Siglent puts it into a faster
          trigger-and-display engine and a broader decode list.
        </p>
        <p className="text-muted leading-7 mb-4">
          That makes this a question about your workflow more than about specs. A designer who builds a circuit and
          then needs to feed it a known input wants the generator. A repair or field technician who receives a
          misbehaving board and needs to see what it is already doing wants capture rate and decode.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Triggers per second, published maxima: the Siglent re-arms about 3.3 times as often in normal mode.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-U, sequence", value: 400_000, display: "400,000 wfm/s", highlight: true },
                { label: "SDS1104X-U, normal", value: 100_000, display: "100,000 wfm/s" },
                { label: "DS1104Z-S Plus", value: 30_000, display: "30,000 wfm/s" },
              ]}
            />
          </Figure>
          <Figure caption={<>Signal sources in the box: two 25 MHz outputs on the Rigol, none on the Siglent.</>}>
            <BarChart
              items={[
                { label: "DS1104Z-S Plus outputs", value: 2, display: "2 × 25 MHz", highlight: true },
                { label: "SDS1104X-U outputs", value: 0, display: "0" },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How long each scope can record at full speed</h2>
        <p className="text-muted leading-7 mb-4">
          Record time at full sample rate is memory divided by sample rate. It decides how much of a slow event,
          such as a power-up sequence or a burst of bus traffic, fits in one capture before the scope has to lower
          its sample rate. Rigol&apos;s two sources disagree on memory, so the table shows both readings.
        </p>
        <DataTable
          head={["Channels on", "SDS1104X-U", "DS1104Z-S Plus (data sheet)", "DS1104Z-S Plus (12 Mpts standard)"]}
          rows={[
            ["1 at 1 GSa/s", "14 Mpts → 14 ms", "24 Mpts → 24 ms", "12 Mpts → 12 ms"],
            ["2 at 500 MSa/s", "7 Mpts → 14 ms", "12 Mpts → 24 ms", "Not stated per channel"],
            ["4 at 250 MSa/s", "7 Mpts → 28 ms", "6 Mpts → 24 ms", "Not stated per channel"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Read the four-channel row first, since that is how most people run a four-channel scope. There the Siglent
          holds slightly more, 28 ms against 24 ms. On one or two channels the Rigol&apos;s data-sheet figure wins
          clearly, but only if your unit really ships with 24 Mpts. If memory matters to you, ask the seller which
          configuration the listing includes before you order; our{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            memory depth explainer
          </Link>{" "}
          covers why the figure shrinks per channel.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Finding the corner frequency of an RC filter</h3>
        <p className="text-muted leading-7 mb-4">
          Say you built a low-pass filter from a 1.6 kΩ resistor and a 10 nF capacitor (illustrative values). The
          expected corner is 1 / (2π × 1,600 × 10 nF), about 9.9 kHz. On the DS1104Z-S Plus you set generator
          channel 1 to a 1 V sine, put scope channel 1 on the filter input and channel 2 on the output, then step the
          frequency until the output amplitude reads 0.707 of the input. That is the −3 dB point. Everything stays
          on one bench and one screen. With the SDS1104X-U you need a separate generator for the same test, and
          Siglent&apos;s application note reserves on-screen Bode plots and generator control for the X-E line, so
          you sweep and read by hand either way.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Decoding a LIN window-lift module</h3>
        <p className="text-muted leading-7 mb-4">
          LIN runs at up to 20 kbit/s (a standard bus figure), so each bit lasts at least 50 µs and bandwidth is no
          issue for either scope. The difference is decode. The SDS1104X-U lists LIN and CAN trigger and decode as
          standard, so you can trigger on a specific frame ID and read the bytes off the screen. Rigol&apos;s sources
          list only RS232/UART, I2C and SPI for the DS1104Z-S Plus, which leaves you counting bits from the waveform.
          For anyone working on vehicle body electronics, that settles it for the Siglent.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A board that resets once every few minutes</h3>
        <p className="text-muted leading-7 mb-4">
          Here the honest answer depends on whether you know what to trigger on. If the reset pin goes low on each
          event, set a single falling-edge trigger on it with the supply rail on another channel, and both scopes
          will freeze the moment it happens. Capture rate barely matters. If you don&apos;t yet know the cause and
          are watching the rail with persistence on, waiting for a sag to show itself, the Siglent&apos;s shorter
          dead time and its 80,000-frame history, which lets you scroll back through past triggers, give it the
          edge.
        </p>
        <Figure caption={<>Illustrative, not to scale: each block is one capture; anything in a gap is never drawn.</>}>
          <DeadTimeDiagram />
        </Figure>
        <div className="mt-4">
          <KeyIdea title="Capture rate is a ceiling, not a constant">
            Both figures are maxima. Turning on decode, math or long memory slows either scope down. Treat the
            100,000 vs 30,000 gap as a sign of how each engine is built, not as a number you will see on every
            setting. Our guide to{" "}
            <Link href="/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" className={link}>
              finding intermittent glitches with persistence
            </Link>{" "}
            shows the settings that keep the rate high.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your bench", "Better fit", "Deciding spec"]}
          rows={[
            ["Audio, filter or sensor design that needs an input signal", "Rigol DS1104Z-S Plus", "Two 25 MHz, 14-bit generator outputs"],
            ["Car body modules, CAN or LIN networks", "Siglent SDS1104X-U", "CAN and LIN decode as standard"],
            ["Intermittent fault with no obvious trigger point", "Siglent SDS1104X-U", "100,000 wfm/s and 80,000-frame history"],
            ["Arduino or Raspberry Pi projects on I2C and SPI", "Either", "Both list I2C and SPI decode (Rigol's may be optional)"],
            ["Logic-heavy work: parallel buses, many GPIO lines", "Rigol DS1104Z-S Plus", "RPL1116 kit adds 16 logic channels"],
            ["Four-channel captures of slow sequences", "Siglent SDS1104X-U, narrowly", "7 Mpts vs 6 Mpts per channel with four on"],
            ["You already own a bench generator", "Siglent SDS1104X-U", "The Rigol's main extra would sit unused"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For a third option that combines a Siglent X-series engine with Bode plot support, see{" "}
          <Link href="/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" className={link}>
            Rigol DS1104Z-S Plus vs Siglent SDS1104X-E
          </Link>
          . If you are weighing the X-U against a 12-bit touchscreen instead, read{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804" className={link}>
            SDS1104X-U vs Rigol DHO804
          </Link>
          .
        </p>
        <Callout title="Where the ground clip goes on a vehicle bus">
          Both scopes are mains-powered, so every probe ground clip is tied to earth through the power cord. On a
          car, clip ground to chassis or the module&apos;s ground pin, never to CAN-L, LIN or any signal line, or you
          short that line to earth through the scope. Probe CAN-H and CAN-L on two channels against ground rather
          than clipping across them.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Rigol DS1104Z-S Plus if you build circuits that need a known input, since two 25 MHz generator channels replace a second instrument. Buy the Siglent SDS1104X-U if you diagnose existing hardware: CAN and LIN decode are standard and it captures about 3.3 times as many waveforms per second, while sampling and screen are otherwise identical.",
  faqs: [
    {
      question: "Do I need a separate function generator if I buy the SDS1104X-U?",
      answer:
        "Only if your work involves feeding a circuit a test signal, such as sweeping a filter or injecting a tone into an amplifier. The SDS1104X-U has no generator output, and Siglent's own X-E versus X-U note says it can't control an external generator for Bode plots either. If your boards produce their own signals, as most repair and firmware work does, you won't miss it.",
    },
    {
      question: "Is the Rigol generator good enough for audio amplifier testing?",
      answer:
        "For audio, yes. Its two channels reach 25 MHz at 200 MSa/s with 14-bit resolution, more than a thousand times the 20 kHz audio band. You can drive a sine into the amplifier, view input and output on two scope channels and compare amplitude and phase. For distortion measurements well below the scope's 8-bit resolution, a dedicated audio analyzer is the right tool.",
    },
    {
      question: "What does the SDS1104X-U's 80,000-frame history do?",
      answer:
        "It keeps past triggered captures in memory so you can stop the scope and step back through them. If a rare glitch flashed past while you looked away, you can scroll through earlier frames and find it, with a timestamp for each. The same memory also serves segmented capture of bursts. Rigol's sources we used don't state a history depth for the DS1104Z-S Plus.",
    },
    {
      question: "Which is the better pick for a school or makerspace bench?",
      answer:
        "It depends on the curriculum. If students build and characterize circuits, the DS1104Z-S Plus saves buying a generator for every station, and its two outputs cover most lab exercises. If the space focuses on robotics, vehicles or embedded firmware, the SDS1104X-U's standard CAN and LIN decode and faster capture are more useful day to day, and there are no decode options to track.",
    },
    {
      question: "How heavy is the SDS1104X-U, and does Rigol publish a weight?",
      answer:
        "Siglent's data sheet lists the SDS1104X-U at 312 × 132.6 × 151 mm and 2.6 kg, with four PP510 probes in the box. The Rigol sources we used for the DS1104Z-S Plus don't give a weight or dimensions, so we can't compare them directly. Both are full mains benchtops drawing up to 50 W, not portable instruments.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1104Z-S Plus vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-U vs Rigol DHO804", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804" },
    { label: "Siglent SDS1104X-U vs Rigol DS1054Z", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z" },
    { label: "Best oscilloscopes for automotive diagnostics", href: "/oscilloscopes/best-oscilloscopes-for-automotive-diagnostics" },
    { label: "Oscilloscope memory depth explained", href: "/oscilloscopes/oscilloscope-memory-depth-explained" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function SiglentSds1104xUVsRigolDs1104zSPlusPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
