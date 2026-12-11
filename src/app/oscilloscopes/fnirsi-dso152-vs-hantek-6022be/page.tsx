import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// FNIRSI DSO152: 2.8-inch 320 × 240 LCD, 1000mAh lithium battery (about 4 hours), USB-C charging 5V/1A,
// AC/DC coupling, 10mV/div–20V/div, 10µs/div–50s/div, Auto/Normal/Single trigger, ±40V (x1) / ±400V (x10),
// 99 × 68.3 × 19.5 mm, 100 g per https://www.fnirsi.com/products/dso-152 (checked 2026-10-24).
// Hantek 6022BE: 1 MΩ / 25 pF, DC coupling, 20 mV–5 V/div, rising/falling edge trigger (Auto/Normal/Single),
// X-Y mode, FFT and +, −, ×, ÷ math, cursors, 205 × 120 × 35 mm, Windows software (Win10/8/7/NT/XP/Vista listed),
// memory not clearly assigned to this model per https://hantek.com/products/detail/31 (checked 2026-10-24).
// Hantek 6022BE timebase 4 ns to 5 ks, 23 measurement functions and pass/fail, SDK with LabVIEW/VB/VC examples, no
// protocol decoding stated, per the same Hantek page as cited on hantek-6022be-vs-hantek-1008c (checked 2026-11-07).
// Rise-time figures on this page use the standard approximation t_r ≈ 0.35 / bandwidth; they are derived, not maker specs.

const path = "/oscilloscopes/fnirsi-dso152-vs-hantek-6022be";
const fnirsi = picks.find((p) => p.name === "FNIRSI DSO152")!;
const hantek = picks.find((p) => p.name === "Hantek 6022BE")!;

export const metadata = buildMetadata({
  title: "FNIRSI DSO152 vs Hantek 6022BE",
  description:
    "FNIRSI DSO152 vs Hantek 6022BE: a battery pocket scope with its own screen against a 20 MHz two-channel USB scope for a Windows PC. Which to buy?",
  path: "/oscilloscopes/fnirsi-dso152-vs-hantek-6022be",
  image: fnirsi.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "FNIRSI DSO152 vs Hantek 6022BE",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Buy the Hantek 6022BE if your first scope will live beside a Windows laptop and you want to see two signals at once; buy the FNIRSI DSO152 if you want a scope that works on its own, in a pocket, on battery. The deciding question isn't bandwidth so much as where the trace appears: on the DSO152's own 2.8-inch screen, or in Hantek's software on your PC.",
  a: {
    pick: fnirsi,
    reviewHref: "/oscilloscopes/fnirsi-dso152-review",
    imageAlt: "FNIRSI DSO152 pocket digital oscilloscope",
    chooseIf: [
      "Your bench is a car seat, a garage shelf or a loft hatch with no laptop in reach",
      "You plan to look at the ripple on wall adapters and battery packs, where its AC coupling strips off the DC",
      "Your computer is a Mac, a Chromebook or a Linux box, none of which Hantek lists for the 6022BE",
      "You want a 100 g tool that is ready the moment you press the power button",
    ],
  },
  b: {
    pick: hantek,
    imageAlt: "Hantek 6022BE two-channel USB PC oscilloscope",
    chooseIf: [
      "You learn electronics at a Windows desk and want the trace on a full-size laptop display",
      "You want to watch a microcontroller's TX and RX lines, or an input and an output, at the same moment",
      "Your projects reach a few MHz, such as a 1 MHz crystal or a 400kHz I2C bus",
      "You like to script or log measurements, using Hantek's SDK with LabVIEW, VB and VC examples",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "Built-in 2.8-inch, 320 × 240", b: "None: Hantek software on a Windows PC" },
    { label: "Power", a: "1000mAh battery, about 4 hours; USB-C charging", b: "USB 2.0 bus power from the PC" },
    { label: "Input coupling", a: "AC/DC", b: "DC only" },
    { label: "Vertical range", a: "10mV/div to 20V/div", b: "20 mV/div to 5 V/div" },
    { label: "Timebase", a: "10µs/div to 50s/div", b: "4 ns to 5 ks (per Hantek)" },
    { label: "Trigger modes", a: "Auto, Normal, Single", b: "Auto, Normal, Single; rising or falling edge" },
    { label: "Maximum input", a: "±40V with x1, ±400V with x10", b: "Diode-clamp protection; no voltage figure stated" },
    { label: "Size", a: "99 × 68.3 × 19.5 mm, 100 g", b: "205 × 120 × 35 mm (weight not stated by Hantek)" },
    { label: "Approximate rise time (0.35 ÷ bandwidth)", a: "About 1.75 µs", b: "About 17.5 ns" },
  ],
  differences: [
    "Where the trace appears: the DSO152 has a 2.8-inch, 320 × 240 screen and a 1000mAh battery rated for about 4 hours; the 6022BE has no screen or battery and shows its traces in Hantek's Windows software.",
    "Bandwidth: 20 MHz against 200kHz, a factor of 100. That puts the 6022BE's approximate rise time near 17.5 ns and the DSO152's near 1.75 µs.",
    "Sample rate: 48 MS/s maximum against 2.5 MSa/s, about 19 times more. Hantek doesn't give a figure for both channels running together.",
    "Channels: two on the 6022BE, one on the DSO152, so only the Hantek can show timing between two signals.",
    "Coupling and sensitivity: the DSO152 has AC and DC coupling and goes down to 10mV/div; the 6022BE is DC-coupled only and starts at 20 mV/div.",
    "Software tools: Hantek lists X-Y mode, FFT, four-function math, cursors, 23 automatic measurements and pass/fail for the 6022BE. Neither maker lists protocol decoding.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The numbers that decide this pair</h2>
        <p className="text-muted leading-7 mb-4">
          Bandwidth and sample rate tell you which signals each scope can follow. Rise time, worked out from bandwidth
          with the usual 0.35 rule, tells you how sharp an edge can look on screen: no scope draws a step faster than its
          own front end allows. All three gaps are wide enough that a log scale is the only fair way to draw them.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Fastest edge each front end can draw (0.35 ÷ bandwidth), log scale. Lower is better: the 6022BE resolves edges about 100 times sharper.</>}>
            <BarChart
              log
              items={[
                { label: "FNIRSI DSO152", value: 1750, display: "≈1.75 µs" },
                { label: "Hantek 6022BE", value: 17.5, display: "≈17.5 ns", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Samples landing inside one 115200-baud UART bit (8.68 µs), log scale, at each scope&apos;s top sample rate.</>}>
            <BarChart
              log
              items={[
                { label: "Hantek 6022BE", value: 417, display: "≈417 samples", highlight: true },
                { label: "FNIRSI DSO152", value: 21.7, display: "≈21.7 samples" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The second chart holds a surprise. Twenty-odd samples per bit is plenty to read a serial byte by eye, so the
          DSO152 can display a 115200-baud UART line even though its 200kHz bandwidth softens every edge into a slope of
          roughly 1.75 µs, about a fifth of the bit width. The 6022BE draws the same line with crisp edges and, more
          usefully, can show TX and RX together. Where the DSO152 runs out is anything faster: a 1 MHz clock has a
          1 µs period, shorter than its own rise time. For the theory behind these sums, see{" "}
          <Link href="/oscilloscopes/oscilloscope-sample-rate-explained" className={link}>
            oscilloscope sample rate explained
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/how-to-measure-rise-time-with-oscilloscope-cursors" className={link}>
            measuring rise time with cursors
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three first-week jobs, worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Is this 9 V wall adapter noisy?</h3>
        <p className="text-muted leading-7 mb-4">
          Say the adapter carries about 80 mV of ripple at 120 Hz (illustrative figures for a cheap unregulated supply).
          On the DSO152, switch to AC coupling, set 10mV/div or 20mV/div and a few milliseconds per division: the 9 V
          disappears and two or three ripple cycles fill the screen. On the 6022BE, which is DC-coupled only, the 9 V
          stays in the trace. At its most sensitive 20 mV/div that is 9 ÷ 0.02 = 450 divisions above zero, so you must
          zoom out until the 80 mV ripple is a thin smear, or add a blocking capacitor in series with the probe.{" "}
          <strong>Winner: DSO152.</strong> The full method is in{" "}
          <Link href="/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" className={link}>
            how to measure ripple voltage
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Why won&apos;t my Arduino talk to this sensor?</h3>
        <p className="text-muted leading-7 mb-4">
          Serial faults are about two lines and their timing. With the 6022BE, put channel 1 on TX and channel 2 on
          RX, trigger on the falling start bit and you can see whether the sensor answers at all, and how long it waits.
          At 9600 baud each bit lasts about 104 µs; at 115200 baud about 8.68 µs. Both are easy for 48 MS/s. The DSO152
          can check that TX is toggling and at roughly the right baud rate, but with one channel it can&apos;t show the
          reply against the request. <strong>Winner: 6022BE.</strong> See{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope-to-diagnose-a-uart-communication-problem" className={link}>
            diagnosing a UART problem with a scope
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Does the crank sensor on my lawn tractor still pulse?</h3>
        <p className="text-muted leading-7 mb-4">
          Small-engine and car sensors switch at tens to a few thousand hertz, well inside both scopes. The job is
          getting to the engine. The DSO152 fits in a shirt pocket at 99 × 68.3 × 19.5 mm and runs from its own battery,
          so you clip on, crank and watch. The 6022BE needs a laptop balanced on the mower deck and a USB cable to it.{" "}
          <strong>Winner: DSO152</strong>, unless you need to compare two sensors, in which case the Hantek&apos;s second
          channel is worth the clutter.
        </p>
        <KeyIdea title="Why 20 MHz doesn't mean 20 MHz waveforms">
          At 48 MS/s the 6022BE takes 2.4 samples per cycle of a 20 MHz sine, just above the Nyquist minimum of two.
          That proves a signal is there but can&apos;t show its shape. With a working target of around ten samples per
          cycle, plan on clean waveforms up to roughly 5 MHz on one channel, and treat the rest of the rated band as
          detection only. That margin is still about 100 times the DSO152&apos;s.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Pick", "The spec that settles it"]}
          rows={[
            ["Repairing guitar pedals or small audio amps at a desk", "Hantek 6022BE", "Two channels show input against output"],
            ["Keeping a scope in the car's glovebox", "FNIRSI DSO152", "100 g, own screen, about 4 hours of battery"],
            ["Learning on a MacBook", "FNIRSI DSO152", "Hantek lists Windows versions only"],
            ["Checking a 16 MHz or 1 MHz clock on a dev board", "Hantek 6022BE", "1 MHz is clean; 16 MHz is detection only. The DSO152 can't follow either"],
            ["Hunting noise on a battery pack or USB charger", "FNIRSI DSO152", "AC coupling and 10mV/div"],
            ["Drawing a Lissajous figure in a physics class", "Hantek 6022BE", "X-Y mode needs two inputs"],
            ["Logging a slow sensor overnight", "Hantek 6022BE", "Timebase to 5 ks per Hantek, with the PC doing the storage"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What each one will frustrate you with</h2>
        <p className="text-muted leading-7 mb-4">
          <strong>DSO152:</strong> the screen is 320 × 240 pixels, so reading fine detail means changing the scale rather
          than squinting. Its fastest timebase is 10µs/div, which limits how far you can stretch a short pulse. One input
          also means every timing question, such as &quot;does the output follow the input?&quot;, becomes guesswork.
        </p>
        <p className="text-muted leading-7 mb-4">
          <strong>6022BE:</strong> it is only as portable as your laptop, and it depends on Hantek&apos;s Windows
          software continuing to run on your machine. Hantek doesn&apos;t clearly assign a memory depth to this model,
          so long captures at high sample rates are an unknown. And because it is DC-coupled only, small signals sitting
          on a large DC level need extra work, as job 1 showed.
        </p>
        <p className="text-muted leading-7">
          If both sets of limits sound like deal-breakers, the next step up is a standalone two-channel bench scope:{" "}
          <Link href="/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" className={link}>
            Hantek 6022BE vs Hantek DSO2D10
          </Link>{" "}
          covers that jump from the PC side, and{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-vs-hantek-dso2d10" className={link}>
            FNIRSI DSO152 vs Hantek DSO2D10
          </Link>{" "}
          from the pocket side.
        </p>
        <div className="mt-4">
          <Callout title="Your laptop becomes part of the ground path">
            With the 6022BE, the probe&apos;s ground clip connects through the USB cable to your laptop, and from there to
            mains earth whenever the charger has an earth pin or the PC is a desktop. Hantek lists diode-clamp input
            protection but no voltage rating, and no USB isolation. Keep it on low-voltage circuits, run the laptop on
            battery when you can, and never clip ground onto anything mains-connected. The DSO152 on battery floats, but
            FNIRSI&apos;s ±400V (x10) figure is an input range, not a safety rating. More in{" "}
            <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>
              connecting a probe correctly
            </Link>
            .
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "For a learner who sits at a Windows laptop, the Hantek 6022BE is the more capable instrument: two channels, 100 times the bandwidth and the PC's big screen, as long as you accept DC-only inputs and a tether. The FNIRSI DSO152 wins wherever the work moves away from a desk or onto a non-Windows computer, and for supply ripple thanks to AC coupling.",
  faqs: [
    {
      question: "Can the FNIRSI DSO152 read a 115200-baud serial signal?",
      answer:
        "It can show it. A 115200-baud bit lasts about 8.68 µs, and at 2.5 MSa/s the DSO152 takes about 21 samples per bit, enough to read ones and zeros by eye. Edges will look sloped because its 200kHz bandwidth gives a rise time near 1.75 µs. It can't decode the bytes, and with one channel it can't show TX and RX together.",
    },
    {
      question: "Does the Hantek 6022BE need drivers or special software?",
      answer:
        "Yes. The 6022BE has no controls of its own, so everything runs through Hantek's PC software and driver, which Hantek lists for Windows 10, 8, 7, NT, XP and Vista. Hantek also offers an SDK with LabVIEW, VB and VC examples for people who want to write their own capture programs. The DSO152 needs no software at all.",
    },
    {
      question: "Can I see a 16 MHz Arduino clock on either scope?",
      answer:
        "Only as a rough presence check, and only on the 6022BE. At 48 MS/s it gets three samples per 16 MHz cycle, so it will confirm that something is oscillating near that frequency without showing a clean square wave. The DSO152's 200kHz bandwidth is about 80 times too low for a 16 MHz clock, so its trace would be flat or meaningless.",
    },
    {
      question: "How long does the DSO152 run compared with a USB scope on a laptop?",
      answer:
        "FNIRSI rates the DSO152's 1000mAh battery for about 4 hours and charges it over USB-C at 5V/1A. The 6022BE has no battery: it takes its power from the laptop's USB port, so its runtime is whatever your laptop has left, and it adds load to that battery while it runs.",
    },
    {
      question: "Is 10mV/div on the DSO152 more sensitive than the 6022BE?",
      answer:
        "On paper, yes. The DSO152's most sensitive setting is 10mV/div against 20 mV/div on the 6022BE, so a small signal fills twice as many divisions. Combined with AC coupling, that makes the FNIRSI easier for millivolt-level ripple. Sensitivity isn't the same as accuracy, though: Hantek quotes ±3% DC accuracy for the 6022BE, and FNIRSI's page doesn't give an accuracy figure.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
    { label: "Hantek 6022BE vs Hantek DSO2D10", href: "/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" },
    { label: "FNIRSI DSO152 vs Hantek DSO2D10", href: "/oscilloscopes/fnirsi-dso152-vs-hantek-dso2d10" },
    { label: "OWON VDS1022I vs Hantek 6022BE", href: "/oscilloscopes/owon-vds1022i-vs-hantek-6022be" },
    { label: "FNIRSI DSO-TC3 vs FNIRSI DSO152", href: "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" },
    { label: "Best oscilloscope for Arduino projects", href: "/oscilloscopes/best-oscilloscope-for-arduino-projects" },
    { label: "How to measure ripple voltage", href: "/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" },
    { label: "Oscilloscope sample rate explained", href: "/oscilloscopes/oscilloscope-sample-rate-explained" },
  ],
};

export default function FnirsiDso152VsHantek6022bePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
