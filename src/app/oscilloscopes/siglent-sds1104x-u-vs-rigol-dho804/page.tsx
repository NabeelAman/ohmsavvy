import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS1104X-U per Siglent's SDS1000X-U data sheet, https://siglentna.com/download/19383/, and
// https://siglentna.com/digital-oscilloscopes/sds1000x-u/ (both checked 2026-11-07): 100 MHz, 4 channels, 1 GSa/s /
// 500 MSa/s / 250 MSa/s (1 / 2 / 4 channels), 14 Mpts max (7 Mpts each with two to four channels per
// https://siglentna.com/application-note/differences_xe_vs_xu/), 8-bit, 1 mV/div to 10 V/div, 3.5 ns typical rise,
// 100,000 wfm/s normal and 400,000 sequence, 80,000-frame history, standard IIC/SPI/UART/CAN/LIN decode, 7-inch
// 800 x 480, 100-240 Vrms, 50 W max, 312 x 132.6 x 151 mm, 2.6 kg.
// Rigol DHO804 per Rigol's DHO800 data sheet,
// https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf
// (checked 2026-11-07): 70 MHz, 5 ns typical rise, 4 channels, 12-bit, 1.25 GSa/s / 625 MSa/s / 312.5 MSa/s,
// 25 / 10 / 5 Mpts, 30,000 wfms/s vector and 1,000,000 UltraAcquire, 500,000-frame recording, 500 uV/div (magnified
// 1 mV/div) to 10 V/div, decode Parallel/RS232-UART/I2C/SPI/CAN, 7-inch 1024 x 600 touchscreen, HDMI 1.4,
// USB-C 15 V 3 A (45 W max), 265.35 x 161.75 x 77.38 mm, 1.78 kg.
// Amazon: SDS1104X-U B08PD3WKCZ and DHO804 B0CGHQHQN7 in stock at ZIP 10001 (checked 2026-11-08).
// DHO804 is owner-tested (handsOnTested); no measurements from that unit are published here.

const path = "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804";
const xu = picks.find((p) => p.name === "Siglent SDS1104X-U")!;
const dho804 = picks.find((p) => p.name === "Rigol DHO804")!;

export const metadata = buildMetadata({
  title: "Siglent SDS1104X-U vs Rigol DHO804 for Hobbyists",
  description:
    "Siglent SDS1104X-U vs Rigol DHO804: 100 MHz 8-bit mains scope against a 70 MHz 12-bit USB-C touchscreen. Why the Rigol samples faster with four channels on.",
  path: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804",
  image: dho804.image,
});

const link = "text-accent hover:underline";

/** Job map: signal frequency across, signal size down. Each scope's strong zone shaded. */
function JobMapDiagram() {
  const jobs = [
    { x: 70, y: 150, l: "1 mV supply ripple" },
    { x: 95, y: 115, l: "Audio noise" },
    { x: 170, y: 140, l: "Sensor output" },
    { x: 200, y: 60, l: "I2C / UART" },
    { x: 300, y: 55, l: "20 MHz SPI clock" },
    { x: 330, y: 85, l: "Fast edges" },
  ];
  return (
    <svg
      viewBox="0 0 400 210"
      className="w-full h-auto"
      role="img"
      aria-label="Siglent SDS1104X-U vs Rigol DHO804 job map: small, slow signals such as millivolt ripple, audio noise and sensor outputs fall in the Rigol DHO804's 12-bit zone; fast, large signals such as a 20 MHz SPI clock and fast edges fall in the Siglent SDS1104X-U's 100 MHz zone; I2C and UART suit either."
    >
      <rect x="40" y="95" width="180" height="85" rx="6" className="fill-accent/15 stroke-accent" strokeWidth="1" />
      <text x="48" y="110" fontSize="8.5" className="fill-accent">DHO804 zone: 12-bit detail</text>
      <rect x="230" y="30" width="150" height="80" rx="6" className="fill-foreground/10 stroke-foreground" strokeWidth="1" />
      <text x="238" y="44" fontSize="8.5" className="fill-foreground">SDS1104X-U zone: 100 MHz</text>
      {jobs.map((j) => (
        <g key={j.l}>
          <circle cx={j.x} cy={j.y} r="3" className="fill-foreground" />
          <text x={j.x + 6} y={j.y + 3} fontSize="8" className="fill-muted">{j.l}</text>
        </g>
      ))}
      <line x1="30" y1="190" x2="385" y2="190" className="stroke-muted" strokeWidth="1" />
      <text x="385" y="204" fontSize="8.5" textAnchor="end" className="fill-muted">faster signals →</text>
      <line x1="30" y1="20" x2="30" y2="190" className="stroke-muted" strokeWidth="1" />
      <text x="34" y="200" fontSize="8.5" className="fill-muted">smaller signals ↓</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS1104X-U vs Rigol DHO804: Which Four-Channel Scope?",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "Both give you four channels, so decide by what you hunt. Fast edges and rare glitches favor the Siglent SDS1104X-U, with 100 MHz, a 3.5 ns rise time and 100,000 wfm/s in normal mode. Small signals and a crowded desk favor the Rigol DHO804, with 12 bits, 312.5 MSa/s per channel with all four on, and a 1.78 kg USB-C body.",
  a: {
    pick: xu,
    imageAlt: "Siglent SDS1104X-U four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "You time logic edges of a few nanoseconds, where 3.5 ns of scope rise time adds less error than 5 ns",
      "You leave a persistence display running to catch a fault that shows once in thousands of cycles",
      "You want the longer four-channel record: 7 Mpts per channel against 5 Mpts",
      "You service vehicles or industrial gear and need LIN decode next to CAN",
    ],
  },
  b: {
    pick: dho804,
    imageAlt: "Rigol DHO804 four-channel 70 MHz 12-bit touchscreen oscilloscope, front panel",
    chooseIf: [
      "You look at millivolt ripple and sensor noise, where 4,096 levels beat 256",
      "You need the 500 µV/div magnified scale for signals the Siglent's 1 mV/div floor can't spread out",
      "You move the scope between desks or run it from a USB-C PD source",
      "You want the four-channel scope our owner has tested",
    ],
  },
  extraSpecs: [
    { label: "Vertical resolution", a: "8-bit", b: "12-bit" },
    { label: "Rise time", a: "3.5 ns typical", b: "5 ns typical" },
    { label: "Sample rate, 1 / 2 / 4 channels", a: "1 GSa/s / 500 MSa/s / 250 MSa/s", b: "1.25 GSa/s / 625 MSa/s / 312.5 MSa/s" },
    { label: "Memory, 1 / 2 / 4 channels", a: "14 / 7 / 7 Mpts", b: "25 / 10 / 5 Mpts" },
    { label: "Most sensitive scale", a: "1 mV/div", b: "500 µV/div (magnified 1 mV/div)" },
    { label: "Waveform rate", a: "100,000 wfm/s; 400,000 sequence", b: "30,000 wfms/s; 1,000,000 UltraAcquire" },
    { label: "History / frame recording", a: "80,000 frames", b: "500,000 frames" },
    { label: "Standard decode", a: "I2C, SPI, UART, CAN, LIN", b: "Parallel, RS232/UART, I2C, SPI, CAN" },
    { label: "Display", a: "7-inch 800 × 480, buttons", b: "7-inch 1024 × 600 touchscreen, HDMI out" },
    { label: "Power", a: "100–240 V AC, 50 W max", b: "USB-C 15 V 3 A, 45 W max" },
    { label: "Size and weight", a: "312 × 151 × 133 mm; 2.6 kg", b: "265 × 162 × 77 mm; 1.78 kg" },
  ],
  differences: [
    "Bandwidth and rise time: 100 MHz and 3.5 ns on the Siglent, 70 MHz and 5 ns on the Rigol.",
    "Resolution: 8-bit (256 levels) on the X-U against 12-bit (4,096 levels) on the DHO804.",
    "Sample rate with four channels on: 312.5 MSa/s on the DHO804 against 250 MSa/s on the X-U, whose single converter is shared by all four inputs.",
    "Record length with four channels on goes the other way: 7 Mpts per channel on the Siglent, 5 Mpts on the Rigol.",
    "Capture rate: 100,000 wfm/s in normal mode on the X-U against 30,000 in Rigol's vector mode; Rigol's UltraAcquire mode lists 1,000,000.",
    "Decoders: both cover I2C, SPI, UART and CAN; LIN is Siglent-only and parallel is Rigol-only.",
    "The DHO804 carries our Hands-on Tested badge; the SDS1104X-U is assessed from Siglent's data sheet.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the four-channel numbers cross over</h2>
        <p className="text-muted leading-7 mb-4">
          Most comparisons stop at one channel. These two only make sense with all four switched on, because that is
          why you would buy either. At that setting each scope wins one half of the acquisition budget: the Rigol
          samples more often, the Siglent remembers for longer.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Per-channel sampling with every input in use.</>}>
            <BarChart
              items={[
                { label: "DHO804, 4 ch on", value: 312.5, display: "312.5 MSa/s", highlight: true },
                { label: "SDS1104X-U, 4 ch on", value: 250, display: "250 MSa/s" },
              ]}
            />
          </Figure>
          <Figure caption={<>Longest full-speed record per channel, four channels on: memory ÷ sample rate.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-U: 7 Mpts ÷ 250 MSa/s", value: 28, display: "28 ms", highlight: true },
                { label: "DHO804: 5 Mpts ÷ 312.5 MSa/s", value: 16, display: "16 ms" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Read the two charts together. On a 20 µs window, such as one SPI transaction, both scopes stay at full
          speed and the Rigol&apos;s extra samples sharpen every trace. On a 50 ms window, such as a whole boot
          sequence on four pins, both must slow down, and the Siglent&apos;s 40% larger memory per channel lets it
          keep a higher rate than the Rigol over the same span. The{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            memory depth explainer
          </Link>{" "}
          shows how scopes trade the two automatically.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: timing a fast logic edge</h2>
        <p className="text-muted leading-7 mb-4">
          A scope adds its own rise time to everything it shows. The usual approximation is that the displayed rise
          time is the square root of the signal&apos;s rise time squared plus the scope&apos;s rise time squared.
          Take an illustrative 5 ns edge from a fast microcontroller pin:
        </p>
        <DataTable
          head={["", "Scope rise time", "Displayed edge", "Error"]}
          rows={[
            ["Siglent SDS1104X-U", "3.5 ns", "√(25 + 12.25) ≈ 6.1 ns", "≈ +22%"],
            ["Rigol DHO804", "5 ns", "√(25 + 25) ≈ 7.1 ns", "≈ +41%"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Neither number is wrong for spotting a slow or ringing edge, but if you need to check a setup-and-hold
          margin on a clocked bus, the Siglent&apos;s figure sits closer to the truth. For slower edges the gap
          shrinks quickly: on a 20 ns edge both scopes add only a few percent. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-rise-time-with-oscilloscope-cursors" className={link}>
            measuring rise time with cursors
          </Link>{" "}
          covers the measurement.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: catching a glitch that shows once a minute</h2>
        <p className="text-muted leading-7 mb-4">
          Between captures a scope is processing, not watching. A rough estimate of the share of time it is actually
          looking is capture rate × screen window. At an illustrative 20 ns/div (a 200 ns window): 100,000 wfm/s ×
          200 ns = 2% for the Siglent in normal mode, and 30,000 × 200 ns = 0.6% for the Rigol in vector mode. On
          those terms the X-U sees a one-off event about three times as often. Rigol&apos;s UltraAcquire mode lists
          1,000,000 wfms/s, which on the same arithmetic would be 20%, so the DHO804 closes the gap when you switch
          to that mode for a hunt. Siglent&apos;s sequence mode lists 400,000.
        </p>
        <p className="text-muted leading-7">
          Once the glitch is caught, replay matters: Rigol lists 500,000 frames of recording against the
          Siglent&apos;s 80,000-frame history, so the DHO804 can look back over more stored triggers. The approach
          for both is on{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" className={link}>
            using persistence to find intermittent glitches
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: four sensor outputs on a robot</h2>
        <p className="text-muted leading-7 mb-4">
          Now flip to small, slow signals: say four analog sensor outputs on a robot arm, each carrying a few
          millivolts of noise you want to trace back to a motor driver (illustrative). At 5 mV/div over 8 divisions
          the Rigol&apos;s step is 40 mV ÷ 4,096 ≈ 0.01 mV and the Siglent&apos;s is 40 mV ÷ 256 ≈ 0.16 mV, so on
          the X-U a 0.5 mV disturbance spans about three levels and on the DHO804 about fifty. The Rigol can also go
          to a magnified 500 µV/div, where the Siglent stops at 1 mV/div. Bandwidth barely matters here; resolution
          decides it.
        </p>
        <Figure
          caption={
            <>
              A rough map of jobs: slow, small signals favor the DHO804&apos;s 12 bits; fast signals favor the
              SDS1104X-U&apos;s 100 MHz. Placement is illustrative.
            </>
          }
        >
          <JobMapDiagram />
        </Figure>
        <div className="mt-4">
          <KeyIdea title="Two scopes, two kinds of fault">
            Timing faults (late edges, rare glitches, bus errors at speed) point to the SDS1104X-U. Amplitude faults
            (noise, ripple, drift, coupling between channels) point to the DHO804. Most hobby benches see more of the
            second kind, which is why the Rigol suits more first-time four-channel buyers.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Work you do most", "Pick", "Deciding spec"]}
          rows={[
            ["Clocked logic with tight timing margins", "Siglent SDS1104X-U", "3.5 ns rise time, 100 MHz"],
            ["Leaving persistence on to catch rare faults", "Siglent SDS1104X-U", "100,000 wfm/s in normal mode"],
            ["Four-pin boot or power sequences over tens of ms", "Siglent SDS1104X-U", "7 Mpts per channel with four on"],
            ["Sensor noise and supply ripple on several rails", "Rigol DHO804", "12-bit, 500 µV/div magnified"],
            ["Replaying hundreds of thousands of stored triggers", "Rigol DHO804", "500,000-frame recording"],
            ["Shared desk, workshop cart or off-grid bench", "Rigol DHO804", "1.78 kg, USB-C 15 V input"],
            ["Car body modules on LIN", "Siglent SDS1104X-U", "LIN decode standard"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For the DHO804 against Siglent&apos;s two-converter X-E model, see{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" className={link}>
            Rigol DHO804 vs SDS1104X-E
          </Link>
          ; for the X-U against its own sibling, see{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" className={link}>
            SDS1104X-U vs SDS1104X-E
          </Link>
          . If you want 12 bits and 100 MHz together, the{" "}
          <Link href="/oscilloscopes/rigol-dho814-vs-rigol-dho804" className={link}>
            DHO814 vs DHO804
          </Link>{" "}
          page covers Rigol&apos;s step up.
        </p>
        <div className="mt-4">
          <Callout title="Four probes, one shared ground">
            Neither maker lists isolated channels, and on non-isolated bench scopes like these all probe grounds are joined inside the instrument. Clip two of them
            to points at different potentials, such as the high and low side of a motor driver&apos;s shunt, and you
            short that difference through the scope. Ground every probe to the same node, measure across components
            with two channels and math, and use a differential probe on anything mains-powered.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Siglent SDS1104X-U if your faults are about timing: 100 MHz, 3.5 ns edges, 100,000 wfm/s and a longer four-channel record make it the better hunter of fast and rare events. Choose the Rigol DHO804 if your faults are about amplitude, or the scope has to move: 12 bits, a 500 µV/div floor and a 1.78 kg USB-C body, and it is the model our owner has tested.",
  chooseNeitherIf:
    "You want a built-in signal generator or logic inputs on the same screen. Neither offers them; the Rigol DHO914S adds both to the 12-bit DHO platform.",
  faqs: [
    {
      question: "How does the X-U's single converter affect four-channel work against the DHO804?",
      answer:
        "Per Siglent's note on the X-U and X-E differences, the X-U digitizes all four inputs with one converter. Its 1 GSa/s is split among the channels you switch on: 500 MSa/s each with two and 250 MSa/s each with three or four. The DHO804 splits a larger 1.25 GSa/s budget, which is why it keeps 312.5 MSa/s per channel.",
    },
    {
      question: "Is 70 MHz enough for Arduino, ESP32 and Raspberry Pi work?",
      answer:
        "For most of it, yes. By the three-to-five-times rule the DHO804 is comfortable on signals up to roughly 14 to 23 MHz, which covers I2C, UART, PWM and typical SPI. The SDS1104X-U's 100 MHz stretches that to roughly 20 to 33 MHz, useful if you run SPI displays or flash chips at the higher end of their clock range.",
    },
    {
      question: "Which one is easier to move between rooms?",
      answer:
        "The DHO804. Rigol lists 1.78 kg and a 77 mm depth, and it runs from a 15 V, 3 A USB-C supply. Siglent lists the SDS1104X-U at 2.6 kg and 312 × 151 × 133 mm with a mains cord. Neither has a battery, so you still need a power source where you set it down.",
    },
    {
      question: "Can either scope decode two serial buses at the same time?",
      answer:
        "Rigol's DHO800 data sheet lists up to four decoders running at once on the series. Our Siglent sources don't state a simultaneous decoder count for the SDS1104X-U, so check its user manual first. With four inputs you can wire an I2C bus and a UART line together on either scope; Siglent adds LIN to its standard list and Rigol adds parallel.",
    },
    {
      question: "Which is the better choice for car electronics?",
      answer:
        "The SDS1104X-U, mainly for decoding: Siglent lists both CAN and LIN as standard, and body modules such as doors and seats often use LIN. The DHO804 decodes CAN but not LIN. Either way, keep probes off ignition coils and injector circuits unless you use an attenuator rated for them, since those spikes can exceed both scopes' input ratings.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DHO804 vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-U vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" },
    { label: "Rigol DHO814 vs Rigol DHO804", href: "/oscilloscopes/rigol-dho814-vs-rigol-dho804" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Using persistence to find glitches", href: "/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" },
  ],
};

export default function SiglentSds1104xUVsRigolDho804Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
