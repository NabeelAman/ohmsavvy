import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// FNIRSI DSO152: 200 kHz, 1 channel, 2.5 MSa/s per the Pick. 2.8-inch 320 x 240 LCD, 1000mAh battery (about 4 hours),
// USB-C charging 5V/1A, AC/DC coupling, 10mV/div to 20V/div, 10us/div to 50s/div, Auto/Normal/Single trigger,
// 40V (x1) / 400V (x10) max input, 99 x 68.3 x 19.5 mm, 100 g per https://www.fnirsi.com/products/dso-152 (checked
// 2026-10-24, as cited on rigol-dho802-vs-fnirsi-dso152). No CAT rating is stated by FNIRSI.
// Hantek DSO2D10 per https://www.hantek.com/products/detail/17182 (checked 2026-10-24 and 2026-11-08, as cited on
// hantek-dso2d10-review and hantek-dso2d15-vs-hantek-dso2d10): 100 MHz, 3.5 ns rise time, 2 channels plus external
// trigger, 1 GSa/s (1 ch) / 500 MSa/s (2 ch), 8 Mpts (1 ch) / 4 Mpts (2 ch), 8-bit with a 12-bit high-resolution mode,
// 2 mV/div to 10 V/div, 1 MOhm || 13 pF, 300 V CAT II, UART/RS232, I2C, SPI, CAN and LIN trigger and decode, 7-inch
// 800 x 480, mains powered, under 30 W, 1900 g, 318 x 110 x 150 mm, "bandwidth reduced to 6MHz when using a 1X probe";
// generator 1 channel, 25 MHz, 200 MSa/s, 12-bit, sine/square/ramp/Exp/noise/DC plus Arb1-Arb4 (4 KSa), 10 mV to
// 7 Vpp into high impedance, 5 mV to 3.5 Vpp into 50 ohm. Neither product is hands-on tested; desk research only.

const path = "/oscilloscopes/fnirsi-dso152-vs-hantek-dso2d10";

const fnirsi = picks.find((p) => p.name === "FNIRSI DSO152")!;
const hantek = picks.find((p) => p.name === "Hantek DSO2D10")!;

export const metadata = buildMetadata({
  title: "FNIRSI DSO152 vs Hantek DSO2D10: Which to Buy?",
  description:
    "FNIRSI DSO152 vs Hantek DSO2D10: a 100 g battery pocket scope for slow signals, or a 100MHz bench scope with a 25 MHz generator and bus decoding. Worked jobs.",
  path: "/oscilloscopes/fnirsi-dso152-vs-hantek-dso2d10",
  image: fnirsi.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "FNIRSI DSO152 vs Hantek DSO2D10",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Buy the Hantek DSO2D10 if you are setting up a first electronics bench: it is a two-channel 100MHz scope, a 25 MHz signal generator and a serial-bus decoder in one mains-powered box. Buy the FNIRSI DSO152 if you need a 100 g, battery-run scope for audio and slow signals in a toolbag or a car. The deciding question is whether the scope stays on a desk next to your projects or travels to the problem.",
  a: {
    pick: fnirsi,
    reviewHref: "/oscilloscopes/fnirsi-dso152-review",
    imageAlt: "FNIRSI DSO152 pocket digital oscilloscope",
    chooseIf: [
      "You work on cars, bikes or boats and want a scope that runs about four hours on its own battery",
      "You check ripple on 12 V systems, where its AC coupling and 10 mV/div range are enough",
      "Your signals are audio, servo pulses or slow PWM, below roughly 40 kHz",
      "You want a scope that weighs 100 g, not a 1.9 kg bench box",
    ],
  },
  b: {
    pick: hantek,
    reviewHref: "/oscilloscopes/hantek-dso2d10-review",
    imageAlt: "Hantek DSO2D10 oscilloscope with built-in waveform generator",
    chooseIf: [
      "You want to practice on known signals: its generator outputs sine, square, ramp, noise and four arbitrary waveforms",
      "You debug I2C, SPI, UART, CAN or LIN and want the bytes decoded under the trace",
      "You need two channels to compare a filter's input and output, or a clock against data",
      "You look at small signals: Hantek lists 2 mV/div and a 12-bit high-resolution mode",
    ],
  },
  extraSpecs: [
    { label: "Form factor", a: "Pocket handheld, 99 × 68.3 × 19.5 mm, 100 g", b: "Benchtop, 318 × 110 × 150 mm, 1,900 g" },
    { label: "Screen", a: "2.8-inch, 320 × 240", b: "7-inch, 800 × 480" },
    { label: "Vertical range", a: "10 mV/div to 20 V/div", b: "2 mV/div to 10 V/div" },
    { label: "Memory", a: "Not stated by FNIRSI", b: "8 Mpts (1 ch); 4 Mpts (2 ch)" },
    { label: "Signal generator", a: "None listed", b: "1 channel, 25 MHz, 12-bit, with 4 arbitrary slots" },
    { label: "Serial decoding", a: "None listed", b: "UART/RS232, I2C, SPI, CAN, LIN" },
    { label: "Power", a: "1,000 mAh battery (about 4 hours), USB-C charging", b: "Mains, under 30 W" },
    { label: "Input rating", a: "40 V (×1) / 400 V (×10); no CAT rating stated", b: "300 V CAT II" },
  ],
  differences: [
    "Bandwidth is 200kHz on the FNIRSI and 100MHz on the Hantek with a 10X probe; Hantek notes it falls to 6MHz with a 1X probe, still 30 times the FNIRSI.",
    "Sampling: 2.5 MSa/s on the FNIRSI against 1 GSa/s on one Hantek channel, or 500 MSa/s on each of two.",
    "One input on the FNIRSI, two plus an external trigger on the Hantek.",
    "Only the Hantek has a signal source (one channel, sine to 25 MHz, 12-bit) and serial decoding (UART, I2C, SPI, CAN, LIN).",
    "The FNIRSI weighs 100 g and runs on its battery; the Hantek weighs 1,900 g and plugs into the wall.",
    "Sensitivity: the Hantek's settings reach 2 mV/div against the FNIRSI's 10 mV/div, and the Hantek adds a 12-bit high-resolution mode.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Desk instrument or toolbag instrument</h2>
        <p className="text-muted leading-7 mb-4">
          The spec gap here is enormous, but it isn&apos;t the most useful way to choose. The Hantek is built to sit
          next to a breadboard, plugged in, with a 7-inch screen, a signal source and a decoder. The FNIRSI is built
          to be dropped into a pocket and used where there is no outlet. Ask where you will be standing when you need
          a scope, then check that the one you pick can see the signals you care about.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Usable bandwidth by probe setting, log scale. Hantek states the 1X-probe figure itself.</>}>
            <BarChart
              log
              items={[
                { label: "DSO2D10 with a 10X probe", value: 100_000_000, display: "100MHz", highlight: true },
                { label: "DSO2D10 with a 1X probe", value: 6_000_000, display: "6MHz" },
                { label: "DSO152", value: 200_000, display: "200kHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Weight in grams. The pocket scope is about one-nineteenth of the bench scope.</>}>
            <BarChart
              items={[
                { label: "Hantek DSO2D10", value: 1900, display: "1,900 g" },
                { label: "FNIRSI DSO152", value: 100, display: "100 g", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The first chart carries a practical lesson. A 1X probe adds enough capacitance to cut the Hantek to 6MHz,
          so switch the probe and the scope&apos;s channel setting to 10X for anything fast. Our{" "}
          <Link href="/oscilloscopes/how-to-compensate-an-oscilloscope-probe" className={link}>
            probe compensation guide
          </Link>{" "}
          covers setting a 10X probe up properly. On the FNIRSI the ×1 setting is often the right one, since its
          200kHz front end is the limit either way and ×1 keeps the 10 mV/div range at its most sensitive.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four jobs and which scope handles them</h2>
        <h3 className="text-lg font-semibold mb-2">1. Learning what the controls do</h3>
        <p className="text-muted leading-7 mb-4">
          Connect the Hantek&apos;s generator output to channel 1 and set a 1 kHz sine at 2 Vpp. With a 10-division
          screen, 200 µs per division shows two cycles, and 0.5 V per division makes the wave four divisions tall.
          Switch to square, ramp and noise and watch what changes; then load a shape into one of the four arbitrary
          slots. You always know the right answer, so every wrong setting is obvious. The FNIRSI teaches the same
          controls only once a circuit gives it something to look at. Our{" "}
          <Link href="/oscilloscopes/how-to-set-volts-per-division-on-an-oscilloscope" className={link}>
            volts-per-division guide
          </Link>{" "}
          explains the vertical setting step by step.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Charging-system ripple on a motorcycle</h3>
        <p className="text-muted leading-7 mb-4">
          Here the pocket scope wins outright. Clip the FNIRSI across the battery, select AC coupling to strip the
          roughly 12–14 V DC level, and set 10 mV/div or the next step up. Illustrative reading: a healthy regulator
          shows a small, even ripple, while a failed rectifier diode shows a repeating gap in the pattern. The
          frequency rises with engine speed but stays far inside 200kHz. The Hantek could show it in more detail, but
          it needs a mains outlet and weighs 1.9 kg.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. An I2C sensor that returns garbage</h3>
        <p className="text-muted leading-7 mb-4">
          On the Hantek, put SCL on channel 1 and SDA on channel 2, choose the I2C decoder and trigger on the start
          condition. With both channels at 500 MSa/s and 4 Mpts each, one capture holds 8 ms, about 3,200 bit times
          at 400kHz: enough for several complete transactions with addresses and data shown as values. A missing
          acknowledge or a corrupted byte stands out in the decode. The FNIRSI has one input and no decoder, and a
          400kHz clock is well past its comfortable range.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. Millivolt noise on a sensor output</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative case: 5 mV of noise on a 2.5 V analog sensor. At the Hantek&apos;s 2 mV/div the noise spans
          about two and a half divisions, and its 12-bit high-resolution mode smooths the trace further. At the
          FNIRSI&apos;s 10 mV/div the same noise covers half a division, visible but hard to judge.
        </p>
        <KeyIdea title="Neither one is wrong; they are different tools">
          Plenty of people end up owning both: a bench scope with a generator for building and debugging, and a pocket
          scope that lives in the car or toolbox. If you can only have one, decide by where most of your problems turn
          up.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["You are…", "Pick", "Deciding spec"]}
          rows={[
            ["Setting up a first home electronics bench", "Hantek DSO2D10", "Scope, generator and decoder in one box"],
            ["Fixing vehicles or boats away from an outlet", "FNIRSI DSO152", "Battery power, 100 g"],
            ["A student practicing scope controls", "Hantek DSO2D10", "Built-in generator provides known signals"],
            ["Debugging Arduino or ESP32 sensor buses", "Hantek DSO2D10", "Two channels with I2C, SPI and UART decoding"],
            ["Checking audio signals in a PA rack", "FNIRSI DSO152", "Audio sits well inside 200kHz; fits in a pocket"],
            ["Measuring millivolt noise and ripple on a bench", "Hantek DSO2D10", "2 mV/div and a 12-bit high-resolution mode"],
            ["Wanting the smallest outlay to try a scope", "FNIRSI DSO152", "The budget pick of the pair"],
          ]}
        />
        <Callout title="Ratings, probes and mains">
          Hantek rates the DSO2D10 at 300 V CAT II (with a 10X probe), the category for equipment plugged into outlets, but its probe grounds
          connect to the scope&apos;s earthed chassis through the power cord, so never clip one to a live conductor.
          FNIRSI quotes 40 V with a ×1 probe and 400 V with ×10 for the DSO152 and states no CAT rating, so keep it on
          battery and low-voltage circuits. For mains-side waveforms on either, use a rated differential probe, and
          call an electrician for faults in building wiring.
        </Callout>
        <p className="text-muted leading-7 mt-4">
          For more on each, read the{" "}
          <Link href="/oscilloscopes/hantek-dso2d10-review" className={link}>
            Hantek DSO2D10 review
          </Link>{" "}
          and the{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-review" className={link}>
            FNIRSI DSO152 review
          </Link>
          . If you want four channels instead of a generator, compare{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" className={link}>
            Rigol DS1054Z vs Hantek DSO2D10
          </Link>
          ; for a pocket tool that adds a generator, see{" "}
          <Link href="/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" className={link}>
            FNIRSI DSO-TC3 vs FNIRSI DSO152
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "For a first bench at home, the Hantek DSO2D10 is the better buy: 100MHz on two channels, a 25 MHz generator for practice and testing, and serial decoding in one box. The FNIRSI DSO152 earns its place as a 100 g battery scope for vehicles, audio racks and quick checks where a mains-powered 1.9 kg bench scope can't follow.",
  faqs: [
    {
      question: "Can the Hantek DSO2D10 run from a battery or a car?",
      answer:
        "Hantek lists it as mains-powered, drawing under 30 W, and our sources state no internal battery. Running it in a vehicle would mean an inverter, with the grounding questions that brings. The FNIRSI DSO152 is the battery option: FNIRSI rates its 1,000 mAh cell at about four hours and charges it over USB-C.",
    },
    {
      question: "Can the DSO2D10's generator output custom waveforms?",
      answer:
        "Yes. Besides sine, square, ramp, exponential, noise and DC, Hantek lists Arb1 to Arb4, each holding 4 KSa, played out at 200 MSa/s and 12 bits. Into a high-impedance input the amplitude can be set up to 7 Vpp; a 50 Ω load halves that ceiling to 3.5 Vpp. The FNIRSI DSO152 has no generator listed at all.",
    },
    {
      question: "Is 10 mV/div on the FNIRSI DSO152 sensitive enough for ripple checks?",
      answer:
        "For ripple of tens of millivolts, yes, especially with its AC coupling removing the DC level. Below about 10 mV the trace occupies less than one division and becomes hard to read. The Hantek DSO2D10 goes down to 2 mV/div and offers a 12-bit high-resolution mode for small signals on a bench.",
    },
    {
      question: "How much desk space does the Hantek DSO2D10 need?",
      answer:
        "Hantek lists it at 318 × 110 × 150 mm and 1,900 g, so allow for that footprint plus room for probe leads and the power cord. The FNIRSI DSO152, at 99 × 68.3 × 19.5 mm, needs no bench space at all.",
    },
    {
      question: "Which scope is better for a car mechanic?",
      answer:
        "For quick checks in the vehicle, the DSO152: it runs on its battery and its single channel covers charging ripple and slow sensor signals. For deeper diagnosis on a bench, such as comparing two sensor signals or decoding CAN, the DSO2D10 lists CAN and LIN decoding and two channels, but it needs mains power.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
    { label: "Rigol DS1054Z vs Hantek DSO2D10", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" },
    { label: "Hantek DSO2D10 vs Siglent SDS1104X-E", href: "/oscilloscopes/hantek-dso2d10-vs-siglent-sds1104x-e" },
    { label: "Hantek 6022BE vs Hantek DSO2D10", href: "/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" },
    { label: "FNIRSI DSO-TC3 vs FNIRSI DSO152", href: "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" },
    { label: "Rigol DHO802 vs FNIRSI DSO152", href: "/oscilloscopes/rigol-dho802-vs-fnirsi-dso152" },
    { label: "Best oscilloscopes for automotive diagnostics", href: "/oscilloscopes/best-oscilloscopes-for-automotive-diagnostics" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function FnirsiDso152VsHantekDso2d10Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
