// Hantek DSO5102P per this site's Pick (100 MHz, 2 channels, 1 GSa/s real-time, 8-bit, 7-inch 800 x 480, mains; record
// length 24K in Hantek's datasheet vs 40K on the product page; no serial decoding, generator or logic channels listed)
// and https://www.hantek.com/products/detail/26 (DSO5000P series, checked 2026-11-08) as cited on
// /oscilloscopes/hantek-dso2c10-vs-hantek-dso5102p: rise time 3.5 ns typical; triggers edge, video, pulse, slope,
// overtime, alternative; trigger sources CH1, CH2, EXT, EXT/5, AC line; 6-digit trigger frequency counter; 32
// measurements; math + - x / and 1024-point FFT; 1 MOhm || 20 pF; CAT I and CAT II 300 Vrms (10X), CAT III 150 Vrms
// (1X); 2 mV/div-10 V/div; 2 ns/div-80 s/div; under 30 W; 385 x 200 x 245 mm; 2.08 kg without packing.
// Rigol DHO804 per this site's Pick and Rigol's DHO800 data sheet as cited on /oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804
// (checked 2026-11-07): 70 MHz, 5 ns typical rise, 4 channels, 12-bit, 1.25 GSa/s / 625 MSa/s / 312.5 MSa/s,
// 25 / 10 / 5 Mpts, 30,000 wfms/s and 1,000,000 UltraAcquire, 500 uV/div (magnified 1 mV/div) to 10 V/div, decode
// Parallel/RS232-UART/I2C/SPI/CAN, 7-inch 1024 x 600 touchscreen, HDMI, USB-C 15 V 3 A (45 W max),
// 265.35 x 161.75 x 77.38 mm, 1.78 kg. No EXT trigger input listed (per /oscilloscopes/rigol-dho804-vs-rigol-dho802).
// Vertical screen of +/-4 div per the DHO800 datasheet; Hantek's division count isn't in our sources, so 8 divisions is
// used as an illustrative assumption for both in the resolution arithmetic. No DHO804 CAT rating is in our sources.
// The DHO804 is owner-tested (handsOnTested); no measurements from that unit are published here.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/hantek-dso5102p-vs-rigol-dho804";

export const metadata = buildMetadata({
  title: "Hantek DSO5102P vs Rigol DHO804: Value",
  description:
    "Hantek DSO5102P vs Rigol DHO804: 8-bit, 100 MHz and mains power against 12-bit, 70 MHz and USB-C. Resolution maths, triggers, bench space and which to buy.",
  path: "/oscilloscopes/hantek-dso5102p-vs-rigol-dho804",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Hantek DSO5102P vs Rigol DHO804",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "The Rigol DHO804 is the better value for almost everyone: 12-bit resolution, four channels, millions of points of memory and standard decoding in a 77 mm-deep box that runs from USB-C. The Hantek DSO5102P makes sense only if you specifically want its 100 MHz bandwidth, its external and AC-line trigger inputs, and a conventional mains benchtop at a lower price.",
  a: {
    pick: picks.find((p) => p.name === "Hantek DSO5102P")!,
    imageAlt: "Hantek DSO5102P two-input benchtop oscilloscope, front view",
    chooseIf: [
      "You trigger from a generator's sync output and want both channels free for signals, using the EXT input",
      "You chase mains-synchronous hum or flicker and want an AC-line trigger source",
      "You look at edges near 5 to 10 ns, where 3.5 ns typical rise time beats 5 ns",
      "You find it at a clear discount and two channels with no decoding are enough",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Rigol DHO804")!,
    imageAlt: "Rigol DHO804 touchscreen oscilloscope with four inputs",
    chooseIf: [
      "You need to see small details on top of a large signal, where 12-bit beats 8-bit",
      "You decode UART, I2C, SPI or CAN on microcontroller projects",
      "You want a scope that runs from a USB-C supply and fits a shallow shelf",
      "You want the hands-on tested pick of this pair",
    ],
  },
  extraSpecs: [
    { label: "Vertical resolution", a: "8-bit (256 levels)", b: "12-bit (4,096 levels)" },
    { label: "Rise time", a: "3.5 ns typical", b: "5 ns typical" },
    { label: "Record length", a: "24K (datasheet) or 40K (product page); Hantek's sources disagree", b: "25 Mpts (1 ch); 10 Mpts (2 ch); 5 Mpts (4 ch)" },
    { label: "Most sensitive range", a: "2 mV/div", b: "500 µV/div (1 mV/div magnified)" },
    { label: "Trigger sources", a: "CH1, CH2, EXT, EXT/5, AC line", b: "Analog channels; no EXT input listed" },
    { label: "Serial decoding", a: "None listed", b: "Standard: UART, I2C, SPI, CAN, parallel" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 1024 × 600 capacitive touchscreen; HDMI out" },
    { label: "Power", a: "Mains, under 30 W", b: "USB-C, 15 V 3 A (45 W max)" },
    { label: "Size and weight", a: "385 × 200 × 245 mm; 2.08 kg", b: "265 × 162 × 77 mm; 1.78 kg" },
    { label: "Safety rating", a: "CAT II 300 Vrms (10X); CAT III 150 Vrms (1X)", b: "Not stated in our sources" },
  ],
  differences: [
    "Resolution: 12-bit on the Rigol (4,096 levels) against 8-bit on the Hantek (256), a 16-fold finer vertical step at the same setting.",
    "Bandwidth and edges: 100 MHz and 3.5 ns typical rise time on the Hantek against 70 MHz and 5 ns on the Rigol, the Hantek's one clear speed lead.",
    "Channels: four on the Rigol, two on the Hantek, which instead adds an EXT trigger input and an AC-line trigger source.",
    "Memory: 25 Mpts on one Rigol channel against 24K or 40K on the Hantek (Hantek's own sources disagree), more than 600 times deeper.",
    "Decoding: UART, I2C, SPI, CAN and parallel standard on the Rigol; Hantek lists none.",
    "Footprint and power: 77 mm deep and 1.78 kg on USB-C for the Rigol, against 245 mm deep and 2.08 kg on mains for the Hantek.",
    "The DHO804 carries our Hands-on Tested badge; the DSO5102P is desk research from Hantek's published specs.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What 12 bits buys over 8 bits</h2>
        <p className="text-muted leading-7 mb-4">
          An 8-bit scope divides its full vertical range into 256 steps; a 12-bit scope divides it into 4,096. The
          size of one step depends on the volts-per-division setting. Assuming a screen 8 divisions tall (Rigol
          states ±4 divisions for the DHO800; Hantek&apos;s figure isn&apos;t in our sources), the arithmetic below
          shows the smallest change each scope can register.
        </p>
        <DataTable
          head={["Setting (illustrative)", "Full screen", "8-bit step (DSO5102P)", "12-bit step (DHO804)"]}
          rows={[
            ["10 mV/div", "80 mV", "≈ 0.31 mV", "≈ 0.02 mV"],
            ["100 mV/div", "0.8 V", "≈ 3.1 mV", "≈ 0.2 mV"],
            ["1 V/div", "8 V", "≈ 31 mV", "≈ 2 mV"],
          ]}
        />
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Figure caption={<>Distinct vertical levels across the screen: 4,096 against 256.</>}>
            <BarChart
              items={[
                { label: "Rigol DHO804 (12-bit)", value: 4096, display: "4,096 levels", highlight: true },
                { label: "Hantek DSO5102P (8-bit)", value: 256, display: "256 levels" },
              ]}
            />
          </Figure>
          <Figure caption={<>Smallest step at 1 V/div on an assumed 8-division screen, in millivolts.</>}>
            <BarChart
              items={[
                { label: "Hantek DSO5102P", value: 31, display: "≈ 31 mV" },
                { label: "Rigol DHO804", value: 2, display: "≈ 2 mV", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          When the signal is small and you can turn the sensitivity up, 8 bits is often enough: the Hantek reaches
          2 mV/div, so a few millivolts of noise still spans many steps. The gap shows when a small detail rides on
          a large signal and you can&apos;t zoom in without clipping the rest. That is the case on audio waveforms,
          DC-coupled supply rails and sensor outputs with an offset. Our explainer on{" "}
          <Link href="/oscilloscopes/how-to-measure-noise-floor-with-an-oscilloscope" className={link}>
            measuring a scope&apos;s noise floor
          </Link>{" "}
          covers the other half of the story: resolution only helps if the front end&apos;s own noise is lower
          than the step.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>An audio-amplifier builder looking for crossover distortion:</strong> the Rigol. The kink
            is a few millivolts on a waveform several volts tall, below an 8-bit step at the setting that fits
            the whole wave.
          </li>
          <li>
            <strong>A repair tech with a function generator on the bench:</strong> the Hantek can trigger from
            the generator&apos;s sync output via EXT and keep both channels for the circuit; the Rigol uses one of
            its four inputs for that instead, which still leaves three.
          </li>
          <li>
            <strong>Someone chasing 60 Hz hum or lamp flicker:</strong> the Hantek&apos;s AC-line trigger locks
            the display to the mains cycle without a probe on the mains.
          </li>
          <li>
            <strong>An embedded developer with a small desk:</strong> the Rigol. Decode is standard, it is 77 mm
            deep, and it runs from a USB-C supply.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Crossover distortion on a 4 V audio sine</h3>
        <p className="text-muted leading-7 mb-4">
          Feed a class-AB amplifier a 1 kHz tone and look at a 4 V peak-to-peak output with a small step of
          about 20 mV where the waveform crosses zero (illustrative). To see the whole sine you need about
          1 V/div. On the Hantek one step is about 31 mV, bigger than the defect, so the kink is lost in
          quantization. On the Rigol one step is about 2 mV, so the 20 mV step spans roughly ten levels and
          shows as a visible flat spot. The Rigol wins clearly.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Locking onto mains-synchronous flicker</h3>
        <p className="text-muted leading-7 mb-4">
          An LED lamp flickers on a dimmer and you want to see its driver current waveform against the mains
          cycle. Set the Hantek&apos;s trigger source to AC line: the display locks to the mains frequency while
          both channels stay on the low-voltage side of the driver. The DHO804 lists no line trigger in our
          sources, so you would trigger on the signal itself or use a spare channel on a safely isolated
          reference. This is a real Hantek advantage, if a niche one. See{" "}
          <Link href="/oscilloscopes/how-to-stop-an-oscilloscope-waveform-from-drifting" className={link}>
            stopping a waveform from drifting
          </Link>{" "}
          for trigger setup.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A 400kHz I2C bus on a sensor board</h3>
        <p className="text-muted leading-7 mb-4">
          Fast-mode I2C runs at 400kHz, a 2.5 µs clock period, well inside both scopes&apos; bandwidth. The
          difference is what you can read. The DHO804 decodes I2C as standard, so addresses and data bytes appear
          under the trace, and 25 Mpts (10 Mpts with two channels on) holds many transactions at a high rate. The
          Hantek shows SDA and SCL but no decode, and its 24K–40K record holds only a short slice at full speed.
          The Rigol is the practical tool.
        </p>
        <KeyIdea title="Bandwidth is the Hantek's only speed win">
          On paper 100 MHz beats 70 MHz, and the Hantek&apos;s 3.5 ns typical rise time beats the Rigol&apos;s
          5 ns. In root-sum-square terms a true 10 ns edge reads about 10.6 ns on the Hantek and 11.2 ns on the
          Rigol. That matters on fast edges, but most hobby signals are far slower. See{" "}
          <Link href="/oscilloscopes/what-is-oscilloscope-bandwidth" className={link}>
            what oscilloscope bandwidth is
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Pick", "Deciding spec"]}
          rows={[
            ["Audio distortion or small detail on a big signal", "Rigol DHO804", "12-bit: ≈2 mV steps at 1 V/div against ≈31 mV"],
            ["Triggering from a generator's sync output", "Hantek DSO5102P", "EXT and EXT/5 inputs keep both channels free"],
            ["Mains-synchronous hum or flicker", "Hantek DSO5102P", "AC-line trigger source"],
            ["Decoding I2C, SPI, UART or CAN", "Rigol DHO804", "Standard decode; none listed on the Hantek"],
            ["Edges near 5–10 ns", "Hantek DSO5102P", "3.5 ns typical rise time against 5 ns"],
            ["Shallow shelf or portable bench", "Rigol DHO804", "77 mm deep, 1.78 kg, USB-C power"],
            ["Watching three or four signals", "Rigol DHO804", "Four channels against two"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Ratings, power and what we couldn&apos;t verify</h2>
        <p className="text-muted leading-7 mb-4">
          Hantek publishes CAT I and CAT II 300 Vrms with a 10X probe and CAT III 150 Vrms at 1X for the
          DSO5102P. Our Rigol sources don&apos;t state a CAT rating for the DHO804, nor whether its ground floats
          when powered from a battery, so assume it is earth-referenced like any bench scope. Hantek&apos;s own
          record-length figures disagree (24K in the datasheet, 40K on the product page). Hantek also lists math, a
          1024-point FFT, 32 automatic measurements, pass/fail testing and a 6-digit trigger frequency counter;
          our verified DHO804 data doesn&apos;t cover those functions, so we don&apos;t score them. The DHO804 is covered in
          our{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-rigol-ds1054z" className={link}>
            DHO804 vs DS1054Z
          </Link>{" "}
          comparison and the{" "}
          <Link href="/oscilloscopes/best-beginner-oscilloscopes" className={link}>
            beginner roundup
          </Link>
          .
        </p>
        <Callout title="Line trigger is not a mains probe">
          The Hantek&apos;s AC-line trigger takes its timing from the scope&apos;s own power input, so you never
          need to connect a probe to mains for it. Don&apos;t clip either scope&apos;s ground lead into a lamp
          driver or dimmer circuit that is mains-referenced: the ground lead connects to earth and will short the
          live side. Measure such circuits through a rated differential probe or an isolation transformer, or have
          a qualified electrician do it.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "The Rigol DHO804 is the better buy for most people: 12-bit resolution, four channels, deep memory, standard decoding and a compact USB-C body, and it is the hands-on tested pick here. The Hantek DSO5102P is worth it only at a clear discount, and mainly for buyers who value its 100 MHz bandwidth, EXT input and AC-line trigger over everything else.",
  faqs: [
    {
      question: "Can 12-bit resolution show distortion that an 8-bit scope misses?",
      answer:
        "Yes, when the distortion is small compared with the whole waveform. Assuming an 8-division screen at 1 V/div, an 8-bit scope like the DSO5102P resolves about 31 mV per step, while the 12-bit DHO804 resolves about 2 mV. A 20 mV kink on a 4 V audio sine disappears on the first and spans about ten steps on the second.",
    },
    {
      question: "How do I trigger from a function generator's sync output on each scope?",
      answer:
        "On the Hantek DSO5102P, connect the sync output to the EXT input (or EXT/5 for larger levels) and select it as the trigger source, leaving CH1 and CH2 for the circuit. The DHO804 has no EXT input in our sources, so feed the sync signal into one of its four channels and trigger on that, which still leaves three inputs for measurement.",
    },
    {
      question: "Is the Hantek DSO5102P faster on edges than the DHO804?",
      answer:
        "Slightly. Hantek lists a 3.5 ns typical rise time and Rigol 5 ns for the DHO804. Using the root-sum-square approximation, a true 10 ns edge reads about 10.6 ns on the Hantek and 11.2 ns on the Rigol. For edges slower than about 20 ns, typical of hobby microcontroller signals, the difference is a few percent at most.",
    },
    {
      question: "Which one takes up less bench space?",
      answer:
        "The Rigol DHO804 by a wide margin. Rigol lists 265 × 162 × 77 mm and 1.78 kg; Hantek lists 385 × 200 × 245 mm and 2.08 kg for the DSO5102P. The Hantek is more than three times as deep, which matters on a shallow shelf. The Rigol also runs from a USB-C supply rather than a mains cord.",
    },
    {
      question: "What safety rating does the Hantek DSO5102P carry?",
      answer:
        "Hantek lists CAT I and CAT II at 300 Vrms with a 10X probe, and CAT III at 150 Vrms with the probe at 1X. CAT II covers circuits plugged into outlets, not panels or feeders. The rating isn't permission to clip the earthed ground lead onto a live conductor; use a differential probe for mains-referenced measurements.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DHO804 vs Rigol DS1054Z", href: "/oscilloscopes/rigol-dho804-vs-rigol-ds1054z" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Hantek DSO5102P vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso5102p-vs-hantek-dso2d10" },
    { label: "Siglent SDS1104X-E vs Hantek DSO5102P", href: "/oscilloscopes/siglent-sds1104x-e-vs-hantek-dso5102p" },
    { label: "Rigol DS1054Z vs Hantek DSO5102P", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso5102p" },
    { label: "Rigol DHO804 vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e" },
    { label: "How to measure noise floor", href: "/oscilloscopes/how-to-measure-noise-floor-with-an-oscilloscope" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function HantekDso5102pVsRigolDho804Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
