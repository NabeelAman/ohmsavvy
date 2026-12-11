import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS1104X-U per Siglent's SDS1000X-U data sheet, https://siglentna.com/download/19383/, and
// https://siglentna.com/digital-oscilloscopes/sds1000x-u/ (both checked 2026-11-07): 100 MHz, 4 channels, 1 GSa/s one
// channel / 500 MSa/s two / 250 MSa/s four, 14 Mpts max, 8-bit, 1 mV/div to 10 V/div, 3.5 ns typical rise time,
// 100,000 wfm/s normal and 400,000 sequence, up to 80,000 segments and 80,000-frame history, 128 kpts FFT, standard
// IIC/SPI/UART/CAN/LIN trigger and decode, 7-inch 800 x 480, 400 Vpk max input, 100-240 Vrms, 50 W max,
// 312 x 132.6 x 151 mm, 2.6 kg, four PP510 probes. Memory split (14 Mpts one channel, 7 Mpts with two to four) per
// https://siglentna.com/application-note/differences_xe_vs_xu/ (checked 2026-11-07).
// Rigol DS1054Z per Rigol's DS1000Z data sheet,
// https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf
// (checked 2026-11-07): 50 MHz, 7 ns calculated rise time, 1 GSa/s / 500 MSa/s / 250 MSa/s, 24 / 12 / 6 Mpts,
// 8-bit, 1 mV/div to 10 V/div, 30,000 wfms/s, 60,000-frame recording, decode Parallel/RS232-UART/I2C/SPI, 7-inch
// 800 x 480, 100-240 V, 50 W max, 313.1 x 160.8 x 122.4 mm, 3.2 kg. Conflict: Rigol's product page lists 12 Mpts
// standard and decode as options (as cited on /oscilloscopes/rigol-dho804-vs-rigol-ds1054z).
// Amazon: SDS1104X-U B08PD3WKCZ and DS1054Z B012938E76 in stock at ZIP 10001 (checked 2026-11-08).
// DS1054Z is owner-tested (handsOnTested); no measurements from that unit are published here.

const path = "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z";
const xu = picks.find((p) => p.name === "Siglent SDS1104X-U")!;
const ds1054z = picks.find((p) => p.name === "Rigol DS1054Z")!;

export const metadata = buildMetadata({
  title: "Siglent SDS1104X-U vs Rigol DS1054Z Compared",
  description:
    "Siglent SDS1104X-U vs Rigol DS1054Z: two 8-bit four-channel budget scopes with the same 250 MSa/s on four channels. 100 MHz vs 50 MHz, update rate, decode.",
  path: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z",
  image: xu.image,
});

const link = "text-accent hover:underline";

/** 250 MSa/s sample points on a 10 MHz and a 40 MHz sine: the same dots on both scopes, different front-end loss. */
function SamplesDiagram() {
  const wave = (cycles: number, y0: number, amp: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 300; i++) {
      const x = 40 + i;
      const y = y0 - amp * Math.sin((i / 300) * cycles * 2 * Math.PI);
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const dots = (cycles: number, y0: number, amp: number, n: number) =>
    Array.from({ length: n + 1 }, (_, k) => {
      const i = (k / n) * 300;
      return { x: 40 + i, y: y0 - amp * Math.sin((i / 300) * cycles * 2 * Math.PI) };
    });
  return (
    <svg
      viewBox="0 0 400 210"
      className="w-full h-auto"
      role="img"
      aria-label="Siglent SDS1104X-U vs Rigol DS1054Z sampling diagram: with four channels on, both sample at 250 MSa/s, giving 25 samples per cycle of a 10 MHz sine and about 6 per cycle of a 40 MHz sine; at 40 MHz the 50 MHz DS1054Z front end already shrinks the signal while the 100 MHz SDS1104X-U passes it nearly full size."
    >
      <text x="40" y="18" fontSize="9.5" fontWeight="700" className="fill-foreground">10 MHz at 250 MSa/s: 25 samples per cycle</text>
      <path d={wave(1, 55, 25)} className="fill-none stroke-foreground" strokeWidth="1.2" />
      {dots(1, 55, 25, 25).map((d) => (
        <circle key={`a${d.x}`} cx={d.x} cy={d.y} r="2.2" className="fill-accent" />
      ))}
      <text x="40" y="112" fontSize="9.5" fontWeight="700" className="fill-foreground">40 MHz at 250 MSa/s: about 6 samples per cycle</text>
      <path d={wave(4, 152, 25)} className="fill-none stroke-accent" strokeWidth="1.4" />
      <path d={wave(4, 152, 17)} className="fill-none stroke-muted" strokeWidth="1.2" strokeDasharray="3 2" />
      {dots(4, 152, 25, 25).map((d) => (
        <circle key={`b${d.x}`} cx={d.x} cy={d.y} r="2.2" className="fill-accent" />
      ))}
      <text x="40" y="198" fontSize="8.5" className="fill-accent">Solid: near full size (100 MHz front end)</text>
      <text x="230" y="198" fontSize="8.5" className="fill-muted">Dashed: shrunk (50 MHz front end)</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS1104X-U vs Rigol DS1054Z: Budget Four-Channel Scopes",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "These are near-twins: four 8-bit channels, the same 1 GSa/s, 500 MSa/s and 250 MSa/s steps, and the same 7-inch 800 × 480 screen. Pick the Siglent SDS1104X-U if your signals reach past about 10 MHz or you need CAN and LIN decode; pick the Rigol DS1054Z if you work at Arduino speeds and want deeper memory with one or two channels on, plus the hands-on tested model.",
  a: {
    pick: xu,
    imageAlt: "Siglent SDS1104X-U 100 MHz four-input oscilloscope, front view",
    chooseIf: [
      "You probe SPI or clocks in the 15 to 30 MHz range on STM32, ESP32 or FPGA boards",
      "You want CAN and LIN trigger and decode in the box, plus I2C, SPI and UART",
      "You leave a mask test running overnight to catch a rare fault",
      "You move the scope often and prefer 2.6 kg to 3.2 kg",
    ],
  },
  b: {
    pick: ds1054z,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z 50 MHz four-input oscilloscope, front view",
    chooseIf: [
      "Your signals stay below about 10 MHz: AVR Arduinos, audio, PWM, UART and I2C",
      "You often run one or two channels and want 24 or 12 Mpts behind them (Rigol data sheet)",
      "You learn from tutorials and courses made for this model",
      "You want the scope our owner has tested",
    ],
  },
  extraSpecs: [
    { label: "Sample rate with 1, 2 or 4 inputs on", a: "1 GSa/s, 500 MSa/s, 250 MSa/s", b: "1 GSa/s, 500 MSa/s, 250 MSa/s" },
    { label: "Memory with 1, 2 or 4 inputs on", a: "14 Mpts, 7 Mpts, 7 Mpts", b: "24, 12, 6 Mpts (data sheet; product page: 12 Mpts standard)" },
    { label: "Rise time", a: "3.5 ns typical", b: "7 ns calculated" },
    { label: "Vertical resolution and range", a: "8-bit; 1 mV/div to 10 V/div", b: "8-bit; 1 mV/div to 10 V/div" },
    { label: "Waveform rate", a: "100,000 wfm/s; 400,000 sequence", b: "30,000 wfms/s" },
    { label: "Segments / frames", a: "Up to 80,000", b: "Up to 60,000" },
    { label: "Decode", a: "I2C, SPI, UART, CAN, LIN (standard)", b: "Parallel, RS232/UART, I2C, SPI (option per product page)" },
    { label: "FFT", a: "128 kpts", b: "Not stated in our sources" },
    { label: "Weight and size", a: "2.6 kg (312 × 133 × 151 mm)", b: "3.2 kg (313 × 161 × 122 mm)" },
    { label: "Power", a: "100–240 V AC, 50 W max", b: "100–240 V AC, 50 W max" },
    { label: "Display", a: "7-inch, 800 × 480, intensity graded; not touch", b: "7-inch, 800 × 480, intensity graded; not touch" },
  ],
  differences: [
    "Bandwidth and edges: 100 MHz and 3.5 ns typical rise time on the Siglent; 50 MHz and a calculated 7 ns on the Rigol.",
    "Identical sampling: 1 GSa/s with one input, 500 MSa/s with two, 250 MSa/s with four, on both.",
    "Memory flips with channel count: the Rigol has more with one or two inputs on (24 and 12 Mpts per its data sheet against 14 and 7), the Siglent slightly more with four (7 Mpts against 6).",
    "Update rate: 100,000 wfm/s normal and 400,000 in sequence mode on the Siglent; 30,000 on the Rigol. Segment counts are 80,000 against 60,000.",
    "Decode: CAN and LIN plus I2C, SPI and UART are standard on the Siglent. Rigol lists Parallel, UART, I2C and SPI, and its product page calls decoding an option.",
    "Weight: 2.6 kg against 3.2 kg. Identical vertical range (1 mV/div to 10 V/div), screen and 50 W mains supply.",
    "The DS1054Z carries our Hands-on Tested badge; the SDS1104X-U is desk research from Siglent's data sheet and application note.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Capture time depends on how many inputs you use</h2>
        <p className="text-muted leading-7 mb-4">
          Because both scopes share one sample-rate ladder, memory decides how long each can record at full speed.
          Divide points by sample rate and the winner changes with the number of channels switched on. Rigol
          figures use its data sheet; the product page&apos;s 12 Mpts standard figure would halve the one-channel
          time.
        </p>
        <DataTable
          head={["Inputs on", "Sample rate (both)", "SDS1104X-U record", "DS1054Z record"]}
          rows={[
            ["1", "1 GSa/s", "14 Mpts = 14 ms", "24 Mpts = 24 ms"],
            ["2", "500 MSa/s", "7 Mpts = 14 ms", "12 Mpts = 24 ms"],
            ["4", "250 MSa/s", "7 Mpts = 28 ms", "6 Mpts = 24 ms"],
          ]}
        />
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Figure caption={<>Milliseconds stored at full rate with two inputs on.</>}>
            <BarChart
              items={[
                { label: "Rigol DS1054Z", value: 24, display: "24 ms", highlight: true },
                { label: "Siglent SDS1104X-U", value: 14, display: "14 ms" },
              ]}
            />
          </Figure>
          <Figure caption={<>Milliseconds stored at full rate with all four inputs on.</>}>
            <BarChart
              items={[
                { label: "Siglent SDS1104X-U", value: 28, display: "28 ms", highlight: true },
                { label: "Rigol DS1054Z", value: 24, display: "24 ms" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          So the DS1054Z is the better long-record scope for two-signal work such as a UART pair or an
          amplifier&apos;s input and output, and the X-U edges ahead only with all four inputs busy. The Siglent
          gets its 7 Mpts per channel from one memory module shared across channels, per its own application
          note.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>An embedded developer on 32-bit boards:</strong> the Siglent. SPI at 20 MHz or faster needs
            the 100 MHz front end to keep clock edges readable.
          </li>
          <li>
            <strong>A robotics builder with CAN-connected motor controllers:</strong> the Siglent, for standard
            CAN decode.
          </li>
          <li>
            <strong>A student following a DS1054Z video course:</strong> the Rigol. The menus on screen match the
            ones in the lessons, and its Pick lists strong community support and documentation.
          </li>
          <li>
            <strong>An audio builder comparing input and output:</strong> the Rigol, whose 12 Mpts with two
            inputs on hold 24 ms at full rate against the Siglent&apos;s 14 ms.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Hall sensors and a phase current on a BLDC motor</h3>
        <p className="text-muted leading-7 mb-4">
          Put hall A, B and C on three inputs and a current probe on the fourth. Both scopes now sample each at
          250 MSa/s, far more than hall edges and a 20 kHz PWM ripple need (illustrative). The Siglent records 28
          ms per capture and the Rigol 24 ms, a few electrical revolutions either way. This is a genuine tie:
          pick on the other differences.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A 20 MHz SPI clock on an STM32</h3>
        <p className="text-muted leading-7 mb-4">
          Clock, MOSI and chip select take three inputs, so both drop to 250 MSa/s, 12.5 samples per 20 MHz cycle.
          The samples are enough on both; the front end is not. A square clock&apos;s third harmonic sits at 60 MHz,
          inside the Siglent&apos;s 100 MHz and outside the Rigol&apos;s 50 MHz, so on the DS1054Z the clock looks
          close to a sine and edge timing against MOSI gets vague. The diagram below shows the effect at 40 MHz.
        </p>
        <Figure
          caption={
            <>
              With four channels on, both sample at 250 MSa/s, so the dots are identical. What differs is the front end:
              at 40 MHz the 50 MHz DS1054Z already attenuates the signal. Illustrative shapes, not captures.
            </>
          }
        >
          <SamplesDiagram />
        </Figure>
        <h3 className="text-lg font-semibold mb-2">3. A fault that appears once a night</h3>
        <p className="text-muted leading-7 mb-4 mt-4">
          Siglent lists a hardware pass/fail (mask) test on the X-U that makes up to 40,000 decisions a second:
          draw a tolerance mask around a good waveform, set the scope to stop on the first failure, and leave it
          overnight. Its sequence mode also stores up to 80,000 segments, and the history keeps up to 80,000 frames
          to scroll back through. The DS1054Z records up to 60,000 frames; our Rigol sources
          don&apos;t describe a pass/fail mode, so you would rely on triggering and frame recording. See{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-segmented-memory-for-intermittent-faults" className={link}>
            using segmented memory for intermittent faults
          </Link>
          .
        </p>
        <KeyIdea title="Bandwidth beyond 50 MHz needs channels switched off">
          With four inputs on, both run at 250 MSa/s, which gives only 2.5 samples per cycle at 100 MHz. The
          X-U&apos;s real advantage with a full screen of traces lies roughly between 15 and 40 MHz. Above that,
          turn unused channels off to restore 500 MSa/s or 1 GSa/s.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your work", "Pick", "Deciding spec"]}
          rows={[
            ["AVR Arduino, audio and PWM", "Rigol DS1054Z", "50 MHz is enough; deeper two-channel memory"],
            ["SPI at 20 MHz on a 32-bit board", "Siglent SDS1104X-U", "100 MHz keeps the clock's third harmonic"],
            ["CAN-connected motor controllers or a car", "Siglent SDS1104X-U", "CAN and LIN decode standard"],
            ["Leaving a mask test running overnight", "Siglent SDS1104X-U", "Hardware pass/fail, up to 40,000 decisions/s"],
            ["Long two-channel captures", "Rigol DS1054Z", "12 Mpts = 24 ms at 500 MSa/s, against 14 ms"],
            ["Four-channel BLDC hall and current work", "Either", "Same 250 MSa/s; 28 ms against 24 ms"],
            ["Learning from DS1054Z tutorials", "Rigol DS1054Z", "Menus match the course"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What the X-U leaves out, and input limits</h2>
        <p className="text-muted leading-7 mb-4">
          Siglent&apos;s own application note lists what the X-U drops against the SDS1104X-E: one converter
          instead of two (250 against 500 MSa/s with four inputs on), one memory module, a 1 mV/div floor instead
          of 500 µV/div, no Bode plot, no logic option, no web control and a 128 kpts FFT instead of 1 Mpt. On
          those points it matches the DS1054Z rather than beating it. If they matter, compare{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" className={link}>
            SDS1104X-U vs SDS1104X-E
          </Link>
          . Rigol&apos;s documents also disagree on whether DS1054Z memory and decode are standard, so check the
          options screen on the unit you receive; the{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-review" className={link}>
            DS1054Z review
          </Link>{" "}
          has more.
        </p>
        <Callout title="Motor drives float well above earth">
          Siglent lists a 400 Vpk maximum input for the X-U and Rigol rates the DS1054Z CAT I 300 Vrms, and both
          tie probe grounds to earth. On a BLDC or inverter powered from rectified mains, the phase outputs and
          the drive&apos;s negative rail are not at earth potential, so never clip a ground lead there. Use rated
          differential probes, run the drive from an isolated low-voltage supply while debugging, or leave
          mains-powered drives to a qualified technician.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Siglent SDS1104X-U if your signals run past 10 MHz or you need CAN, LIN or an overnight mask test: 100 MHz and 100,000 wfm/s in a 2.6 kg case. Buy the Rigol DS1054Z if you work at Arduino and audio speeds, often use one or two channels and want 24 or 12 Mpts behind them; it is also the scope our owner has tested.",
  chooseNeitherIf:
    "You need to resolve millivolt detail on top of larger signals. Both are 8-bit with 256 levels; a 12-bit scope such as the Rigol DHO804 or Siglent SDS814X HD divides the screen into 4,096.",
  faqs: [
    {
      question: "Which holds the longer capture with all four channels on?",
      answer:
        "The Siglent SDS1104X-U, narrowly. Both sample at 250 MSa/s per channel with four inputs on. Siglent gives 7 Mpts per channel, which lasts 28 ms; Rigol's data sheet gives the DS1054Z 6 Mpts, which lasts 24 ms. With one or two inputs on the order flips, and the Rigol records about 24 ms against the Siglent's 14 ms.",
    },
    {
      question: "Does the SDS1104X-U have a pass/fail mask test?",
      answer:
        "Yes. Siglent lists a hardware pass/fail function that makes up to 40,000 decisions per second. You build a mask around a known-good waveform and the scope flags or stops on any capture that crosses it, which suits overnight runs hunting a rare fault. Our Rigol sources for the DS1054Z don't describe a comparable mode.",
    },
    {
      question: "How much lighter is the SDS1104X-U than the DS1054Z?",
      answer:
        "About 0.6 kg: Siglent lists 2.6 kg and Rigol's data sheet 3.2 kg. The footprints are similar, 312 mm wide for the Siglent against 313 mm for the Rigol, though the Rigol is shallower at about 122 mm. Both run from 100–240 V AC and draw up to 50 W, so neither is a field instrument.",
    },
    {
      question: "Do they have the same volts-per-division range?",
      answer:
        "Yes. Both makers list 1 mV/div to 10 V/div with 8-bit conversion, so small-signal sensitivity is identical. Siglent's application note says the SDS1104X-E goes down to 500 µV/div, a step the X-U lacks. If you need more vertical detail than either offers, a 12-bit scope is the bigger improvement than a finer volts-per-division setting.",
    },
    {
      question: "Should a beginner following YouTube tutorials pick the DS1054Z?",
      answer:
        "If the tutorials use a DS1054Z, it makes life easier: the soft-key menus and screens match what you watch, and the Pick lists strong community support and documentation as a strength. The SDS1104X-U is no harder to learn, and Siglent adds 10 one-button shortcut keys, but you will translate menu paths as you follow along.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "Siglent SDS1104X-U vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-U vs Rigol DHO804", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804" },
    { label: "SDS1104X-U vs DS1104Z-S Plus", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1104z-s-plus" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1054Z vs Rigol DHO814", href: "/oscilloscopes/rigol-ds1054z-vs-rigol-dho814" },
    { label: "Segmented memory for intermittent faults", href: "/oscilloscopes/how-to-use-oscilloscope-segmented-memory-for-intermittent-faults" },
  ],
};

export default function SiglentSds1104xUVsRigolDs1054zPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
