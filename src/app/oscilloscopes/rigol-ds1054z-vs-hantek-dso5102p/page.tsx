import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// DS1054Z memory/display/decoding per https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf (DSA20100-2020-09) and https://www.rigol.com/intl/products/oscilloscope/DS1000Z.html (checked 2026-10-24).
// The two Rigol sources conflict on memory (datasheet: 24 Mpts standard; product page: 12 Mpts standard, 24 Mpts optional) and the product page calls bus decoding an option; the page says so.
// DS1054Z 1 / 2 / 4-channel sample rates (1 GSa/s / 500 MSa/s / 250 MSa/s) and 7 ns calculated rise time per the DS1000Z
// data sheet as cited on /oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z (checked 2026-11-07).
// Hantek DSO5102P per this site's Pick and https://www.hantek.com/products/detail/26 (checked 2026-11-08) as cited on
// /oscilloscopes/hantek-dso2c10-vs-hantek-dso5102p: 3.5 ns typical rise time, 1 GS/s real-time (no per-channel split
// stated), record length 40K (24K in the datasheet per the Pick), triggers edge/video/pulse/slope/overtime/alternative,
// trigger sources CH1, CH2, EXT, EXT/5, AC line, 6-digit trigger frequency counter, 32 measurements, math and FFT.
// Arduino figures (Uno 16 MHz clock, default PWM about 490 Hz / 980 Hz, servo frame 20 ms) are standard board
// behavior used as illustrative examples, not scope specs. The DS1054Z is owner-tested; no results are published here.
const path = "/oscilloscopes/rigol-ds1054z-vs-hantek-dso5102p";

export const metadata = buildMetadata({
  title: "DS1054Z vs DSO5102P for Arduino Projects",
  description:
    "Rigol DS1054Z vs Hantek DSO5102P for Arduino: four inputs and deep memory, or two inputs with an EXT trigger and pulse triggers. SPI, stepper and servo jobs.",
  path: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso5102p",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DS1054Z vs Hantek DSO5102P for Arduino",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "For Arduino work the Rigol DS1054Z is the better scope, because sketches that use SPI, steppers or several sensors need more than two pins on screen, and it holds millions of points where the Hantek DSO5102P holds 24K to 40K. The Hantek suits makers who mostly probe two pins and like to trigger smartly instead: it has an EXT trigger input and pulse-width triggering.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DS1054Z")!,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z four-input scope for microcontroller debugging",
    chooseIf: [
      "You use SPI parts (SD cards, TFT displays, radios) and want CS, SCK, MOSI and MISO together",
      "You drive steppers and need STEP, DIR and ENABLE in one capture",
      "You want long captures, seconds of servo or sensor activity, without losing detail",
      "You want decoded bytes and the hands-on tested pick of the two",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hantek DSO5102P")!,
    imageAlt: "Hantek DSO5102P bench scope with two inputs and EXT trigger",
    chooseIf: [
      "You mostly check two pins: I2C's SDA and SCL, a UART pair, or a PWM pin and its load",
      "You like to toggle a spare Arduino pin in code and trigger on it through the EXT input",
      "You want pulse-width triggering to catch an out-of-range servo pulse",
      "You find it clearly cheaper and don't need bus decoding",
    ],
  },
  extraSpecs: [
    { label: "Sample rate per channel", a: "1 GSa/s (1 ch), 500 MSa/s (2 ch), 250 MSa/s (3–4 ch)", b: "1 GSa/s real-time (Hantek gives no per-channel figure)" },
    { label: "Record length", a: "12 Mpts standard, 24 Mpts optional (Rigol sources differ)", b: "24K (datasheet) or 40K (product page)" },
    { label: "Trigger sources", a: "Analog inputs; others not listed in our sources", b: "CH1, CH2, EXT, EXT/5, AC line" },
    { label: "Trigger types", a: "Not listed in our sources", b: "Edge, pulse width, video, slope, overtime, alternative" },
    { label: "Serial decoding", a: "Parallel, RS232/UART, I2C, SPI; listed as an option", b: "None listed" },
    { label: "Rise time", a: "7 ns (calculated)", b: "3.5 ns typical" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "OhmSavvy assessment", a: "Hands-on Tested badge", b: "Desk research from Hantek's specs" },
  ],
  differences: [
    "Inputs: four on the DS1054Z, two on the DSO5102P, which adds a separate EXT trigger input (and EXT/5 for larger levels).",
    "Memory: Rigol's sources give 12 to 24 Mpts; Hantek's give 24K or 40K. That is at least 300 times deeper on the Rigol.",
    "Decoding: Rigol lists Parallel, RS232/UART, I2C and SPI decode (an option per its product page); Hantek lists none.",
    "Triggers: Hantek lists pulse-width, slope, overtime and alternative triggers plus a 6-digit trigger frequency counter; our Rigol sources don't list its trigger types.",
    "Bandwidth: 100 MHz and 3.5 ns typical rise time on the Hantek against 50 MHz and 7 ns on the Rigol. A 16 MHz Uno is comfortably inside both.",
    "Identical: 1 GSa/s headline sample rate and a 7-inch 800 × 480 screen. The Rigol drops to 250 MSa/s per channel with three or four on.",
    "The DS1054Z carries our Hands-on Tested badge and a 4.8 rating; the DSO5102P is rated 4.2 from desk research.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Count your pins first</h2>
        <p className="text-muted leading-7 mb-4">
          An Arduino Uno runs at 16 MHz and its signals rarely need more than a few megahertz of scope bandwidth,
          so both of these have plenty. What separates them on a maker&apos;s bench is how many pins each common job
          involves, and whether the scope can show them in a single capture.
        </p>
        <DataTable
          head={["Arduino job", "Lines to watch", "DS1054Z", "DSO5102P"]}
          rows={[
            ["Hobby servo", "1 (signal)", "One capture", "One capture"],
            ["PWM pin and MOSFET drain", "2", "One capture", "One capture"],
            ["I2C sensor", "2 (SDA, SCL)", "One capture + decode", "One capture, no decode"],
            ["Stepper driver", "3 (STEP, DIR, ENABLE)", "One capture", "Two captures"],
            ["SPI SD card or display", "4 (CS, SCK, MOSI, MISO)", "One capture + decode", "Two or more captures"],
          ]}
        />
        <div className="mt-4">
          <Figure caption={<>Analog inputs available for Arduino pins at once. The Hantek&apos;s EXT input triggers but doesn&apos;t display.</>}>
            <BarChart
              items={[
                { label: "Rigol DS1054Z", value: 4, display: "4 pins on screen", highlight: true },
                { label: "Hantek DSO5102P", value: 2, display: "2 pins + EXT trigger" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Splitting a job across captures only works when the event repeats exactly. Boot sequences, intermittent
          faults and one-off sensor reads don&apos;t, which is why channel count matters more than bandwidth for
          microcontroller debugging. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-a-logic-signal-with-an-oscilloscope-probe" className={link}>
            probing logic signals
          </Link>{" "}
          covers ground leads and probe settings for 5 V and 3.3 V boards.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>A 3D-printer or CNC builder:</strong> the Rigol. Stepper STEP, DIR and ENABLE plus an
            endstop make four lines, and you want them in one capture when a move goes wrong.
          </li>
          <li>
            <strong>A maker building SPI display or SD-card projects:</strong> the Rigol, for all four SPI
            lines and decoded bytes.
          </li>
          <li>
            <strong>A hobbyist who debugs by toggling a spare pin in code:</strong> the Hantek. Wire the debug
            pin to EXT, trigger on it, and both channels stay free for the signals you care about.
          </li>
          <li>
            <strong>A robotics hobbyist tuning servos and motor PWM:</strong> either; the Hantek&apos;s pulse-width
            trigger is handy for catching a bad servo pulse, the Rigol&apos;s deep memory for long recordings.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three Arduino jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A stepper that skips steps</h3>
        <p className="text-muted leading-7 mb-4">
          At 200 full steps per revolution with 1/16 microstepping, 60 rpm needs 3,200 step pulses per second, one
          every 312.5 µs (illustrative). Put STEP, DIR and ENABLE on three Rigol inputs and trigger on DIR
          changing. You can then see whether STEP pulses arrive before the driver&apos;s direction setup time has
          passed, a classic cause of lost steps. With three inputs on, the Rigol samples each at 250 MSa/s, far
          more than needed. The Hantek can show STEP against DIR, or STEP against ENABLE, but not all three in the
          same move.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. One bad servo pulse in a 2-second window</h3>
        <p className="text-muted leading-7 mb-4">
          A servo frame repeats every 20 ms with a pulse of about 1 to 2 ms. Suppose the arm jerks occasionally.
          Approach A is to record a long window: over 2 seconds, the Hantek&apos;s 40K points give 20 kSa/s, one
          sample every 50 µs, too coarse to measure pulse width precisely. The Rigol&apos;s 12 Mpts give 6 MSa/s,
          one sample every 0.17 µs. Approach B is to trigger only on the bad pulse: the Hantek lists pulse-width
          triggering, so set it to fire on pulses wider than, say, 2.1 ms, and it waits for the fault. Each scope
          has a way through; the Hantek&apos;s needs less memory.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Marking a moment in your sketch</h3>
        <p className="text-muted leading-7 mb-4">
          Add <code>digitalWrite(7, HIGH)</code> just before the code you want to time and{" "}
          <code>LOW</code> after it. On the Hantek, wire pin 7 to EXT and trigger on its rising edge: both
          channels are free to watch, for example, an analog sensor and its output. On the Rigol, pin 7 takes one
          of four inputs, leaving three. The pulse width of pin 7 also tells you how long the code took; see{" "}
          <Link href="/oscilloscopes/how-to-measure-pulse-width-with-an-oscilloscope" className={link}>
            measuring pulse width
          </Link>
          .
        </p>
        <KeyIdea title="Default Arduino PWM is slow for both scopes">
          On an Uno, analogWrite() runs at about 490 Hz on most PWM pins and about 980 Hz on pins 5 and 6, a
          period of roughly 2 ms or 1 ms. Either scope resolves that with room to spare, and the Hantek&apos;s
          32 automatic measurements and 6-digit trigger counter read its frequency directly. Bandwidth only starts
          to matter on 32-bit boards with fast SPI or very sharp edges.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your Arduino project", "Better fit", "Deciding spec"]}
          rows={[
            ["3D printer, CNC or stepper robot", "Rigol DS1054Z", "STEP, DIR, ENABLE and an endstop on four inputs"],
            ["SD card, TFT or radio module on SPI", "Rigol DS1054Z", "All four SPI lines plus SPI decode"],
            ["Timing a section of code with a debug pin", "Hantek DSO5102P", "EXT trigger keeps both inputs free"],
            ["Catching an occasional bad servo pulse", "Hantek DSO5102P", "Pulse-width trigger"],
            ["Recording seconds of sensor activity", "Rigol DS1054Z", "12–24 Mpts against 24K–40K"],
            ["I2C sensor that won't answer", "Rigol DS1054Z", "I2C decode prints the address and ACK"],
            ["Checking PWM frequency and duty cycle", "Either", "490 Hz and 980 Hz are trivial for both"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Before you plug into a project</h2>
        <p className="text-muted leading-7 mb-4">
          Rigol&apos;s own documents disagree on the DS1054Z: the data sheet lists 24 Mpts and decoding in its spec
          table, the product page says 12 Mpts standard with 24 Mpts and bus decode as options, so confirm what your
          unit includes. Hantek&apos;s DSO5102P record length is 24K in its datasheet and 40K on its product page;
          the examples above use the larger figure. For the next step up on a microcontroller bench, see{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" className={link}>
            Rigol DS1054Z vs Siglent SDS1104X-E
          </Link>{" "}
          and our{" "}
          <Link href="/oscilloscopes/best-oscilloscope-for-arduino-projects" className={link}>
            best oscilloscopes for Arduino projects
          </Link>
          .
        </p>
        <Callout title="USB-powered boards and earthed scopes">
          Both scopes connect probe ground to earth through their power cords. An Arduino powered from a laptop on
          its charger is usually earth-referenced too, so clip ground only to the board&apos;s GND pin and never to
          a motor supply&apos;s positive rail or a mains-side relay contact. If your project switches mains through a
          relay, measure only on the low-voltage coil side, and get an electrician to check the mains wiring.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "For most Arduino makers the Rigol DS1054Z is the right scope: four inputs cover SPI and stepper jobs, its memory holds seconds of activity at useful resolution, it decodes the common buses, and it is our hands-on tested pick. The Hantek DSO5102P suits a two-pin workflow built around its EXT input and pulse-width trigger, and only at a clear discount.",
  faqs: [
    {
      question: "Can I trigger the Hantek DSO5102P from a spare Arduino pin?",
      answer:
        "Yes. Hantek lists EXT and EXT/5 among the DSO5102P's trigger sources, so you can wire a debug pin to the EXT input, toggle it in your sketch and trigger on its edge. Both analog channels stay free for the signals you're studying. On the DS1054Z the same trick works, but the debug pin occupies one of its four inputs.",
    },
    {
      question: "Do I need a logic analyzer instead of a scope for Arduino?",
      answer:
        "Not for most hobby work. A logic analyzer shows many digital lines as highs and lows, but it can't show voltage levels, slow edges, noise or ringing, which cause many real faults. Neither of these scopes has logic channels. The DS1054Z's four inputs and serial decode cover a lot of what makers buy a logic analyzer for.",
    },
    {
      question: "Will the Hantek's 100 MHz help with an ESP32 or Teensy?",
      answer:
        "Sometimes. Faster 32-bit boards can run SPI at tens of megahertz with sharp edges. Hantek lists a 3.5 ns typical rise time for the DSO5102P against Rigol's 7 ns calculated figure, so the Hantek shows those edges more faithfully. For I2C, UART, PWM and SPI at a few megahertz, the DS1054Z's 50 MHz is enough and its extra inputs matter more.",
    },
    {
      question: "Can either scope catch a servo glitch that happens once a minute?",
      answer:
        "The Hantek DSO5102P is set up for it: its listed pulse-width trigger can wait for a pulse outside the normal 1 to 2 ms range and capture only that frame. On the DS1054Z, our verified sources don't list its trigger types, so rely on a single-shot edge trigger with deep memory, or check Rigol's data sheet for pulse triggering.",
    },
    {
      question: "How long can each scope record an Arduino signal at 1 MSa/s?",
      answer:
        "Divide memory by sample rate. At 1 MSa/s, enough for most Uno signals, the Hantek's 40K points last 40 ms, about two servo frames. The DS1054Z's 12 Mpts last 12 seconds, and 24 Mpts per Rigol's data sheet 24 seconds. That headroom lets you record a whole sketch event and zoom in later.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "Best oscilloscope for Arduino projects", href: "/oscilloscopes/best-oscilloscope-for-arduino-projects" },
    { label: "Hantek DSO5102P vs Rigol DHO804", href: "/oscilloscopes/hantek-dso5102p-vs-rigol-dho804" },
    { label: "Rigol DS1102Z-E vs Hantek DSO5102P", href: "/oscilloscopes/rigol-ds1102z-e-vs-hantek-dso5102p" },
    { label: "Hantek DSO5102P vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso5102p-vs-hantek-dso2d10" },
    { label: "Rigol DS1054Z vs Hantek DSO2D10", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" },
    { label: "How to measure PWM duty cycle", href: "/oscilloscopes/how-to-measure-pwm-duty-cycle-with-an-oscilloscope" },
    { label: "How to measure pulse width", href: "/oscilloscopes/how-to-measure-pulse-width-with-an-oscilloscope" },
  ],
};

export default function RigolDs1054zVsHantekDso5102pPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
