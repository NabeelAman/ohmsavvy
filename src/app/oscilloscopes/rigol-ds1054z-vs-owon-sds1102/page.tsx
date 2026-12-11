// Rigol DS1054Z: 50 MHz, 4 channels, 1 GSa/s single channel (250 MSa/s with 3-4 on), 7-inch display per this site's
// Pick (rigolna.com and the DS1000Z datasheet). Per Rigol's DS1000Z data sheet as cited on
// /oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z (checked 2026-11-07): 7 ns calculated rise time,
// 1 GSa/s / 500 MSa/s / 250 MSa/s (1 / 2 / 4 channels), 24 / 12 / 6 Mpts, 1 mV/div to 10 V/div, 30,000 wfms/s,
// decode Parallel/RS232-UART/I2C/SPI, 7-inch 800 x 480, 313.1 x 160.8 x 122.4 mm, 3.2 kg. Conflict: Rigol's product
// page lists 12 Mpts standard (24 Mpts optional) and decode as options; the page says so.
// OWON SDS1102: 100 MHz, 2 ch, 1 GSa/s real time, 8-bit, 7-inch 800 x 480, 10K record length, edge and video triggers,
// no generator, logic channels or serial decoding, 301 x 152 x 70 mm, about 1.1 kg per OWON's SDS1000 series product
// page and technical specification (as verified for this site's Pick, 2026-10-24). Per the Amazon listing
// https://www.amazon.com/dp/B0781CXRP5 (checked 2026-11-07), as cited on /oscilloscopes/fnirsi-1014d-vs-owon-sds1102:
// horizontal scale 5 ns/div-1000 s/div, DC/AC/GND coupling, 5 mV/div-5 V/div, Auto/Normal/Single trigger modes,
// math + - x / invert FFT, 30 auto-measurement options, SCPI and LabVIEW supported, item weight 2.2 lb (OWON says
// about 1.1 kg). OWON's sources don't give a per-channel sample-rate split or a rise time.
// The DS1054Z is owner-tested (handsOnTested); no measurements from that unit are published here.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/rigol-ds1054z-vs-owon-sds1102";

export const metadata = buildMetadata({
  title: "Rigol DS1054Z vs OWON SDS1102 Compared",
  description:
    "Rigol DS1054Z vs OWON SDS1102: millions of points of memory against 10K, four channels against two. How long each can record, and which bench scope to buy.",
  path: "/oscilloscopes/rigol-ds1054z-vs-owon-sds1102",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DS1054Z vs OWON SDS1102",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "For most buyers the Rigol DS1054Z is the better bench scope, because its memory is measured in millions of points where the OWON SDS1102 holds 10K, and it has four channels to the OWON's two. The OWON earns a look only if you need its 100MHz bandwidth on two channels, or a bench scope that is 70 mm deep and about 1.1 kg.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DS1054Z")!,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z benchtop oscilloscope with four probe inputs",
    chooseIf: [
      "You capture one-off events, such as a power-up sequence or a burst of serial data",
      "You want to zoom into a long capture afterwards without losing fine detail",
      "You need three or four traces at once, for example SPI's clock, data and chip select",
      "You want bus decoding and the hands-on tested pick of this pair",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "OWON SDS1102")!,
    imageAlt: "OWON SDS1102 slim two-channel bench oscilloscope",
    chooseIf: [
      "Your signals are repetitive, so a short 10K record refreshes fine",
      "You probe clocks between about 10 and 30MHz, where 100MHz bandwidth keeps edges square",
      "Shelf or desk depth is tight: OWON lists 70 mm deep against the Rigol's 122 mm",
    ],
  },
  extraSpecs: [
    { label: "Record length", a: "24 / 12 / 6 Mpts with 1 / 2 / 4 channels (data sheet); 12 Mpts standard per product page", b: "10K points" },
    { label: "Sample rate per channel", a: "1 GSa/s (1 ch), 500 MSa/s (2 ch), 250 MSa/s (3–4 ch)", b: "1 GSa/s real-time; per-channel split not stated" },
    { label: "Vertical range", a: "1 mV/div to 10 V/div", b: "5 mV/div to 5 V/div (Amazon listing)" },
    { label: "Trigger types", a: "Not listed in our sources", b: "Edge and video" },
    { label: "Serial decode", a: "Parallel, UART, I2C, SPI (option per product page)", b: "None" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Size and weight", a: "313 × 161 × 122 mm; 3.2 kg", b: "301 × 152 × 70 mm; about 1.1 kg (Amazon lists 2.2 lb)" },
    { label: "Usable sine range, 3–5× headroom", a: "Roughly 10–17MHz", b: "Roughly 20–33MHz" },
  ],
  differences: [
    "Memory: OWON lists a 10K-point record; Rigol's data sheet gives the DS1054Z 24 Mpts with one channel, 12 Mpts with two and 6 Mpts with four (its product page says 12 Mpts standard). That is at least 600 times deeper.",
    "Channels: four on the Rigol, two on the OWON.",
    "Bandwidth: 100MHz on the OWON against 50MHz on the Rigol, so the OWON keeps faster clocks square.",
    "Sample rate: both quote 1 GSa/s. The Rigol drops to 500 MSa/s with two channels and 250 MSa/s with three or four; OWON doesn't publish its split.",
    "Triggering and decode: OWON lists edge and video triggers only and no decoding; the Rigol lists Parallel, UART, I2C and SPI decode, an option per Rigol's product page.",
    "Size: identical 7-inch 800 × 480 screens, but the OWON is 70 mm deep and about 1.1 kg against 122 mm and 3.2 kg.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The capture window: what 10K points really means</h2>
        <p className="text-muted leading-7 mb-4">
          Record length decides how much time a scope can store at a given sample rate. The arithmetic is simple:
          capture time equals points divided by sample rate. At 1 GSa/s the OWON&apos;s 10K points last
          10 µs. The Rigol&apos;s 12 Mpts last 12 ms, and the 24 Mpts in Rigol&apos;s data sheet last 24 ms.
          Ask either scope for a longer window and it has to slow its sampling to fit.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Time stored at 1 GSa/s, log scale. The Rigol figures depend on which Rigol source you trust.</>}>
            <BarChart
              log
              items={[
                { label: "Rigol, 24 Mpts (data sheet)", value: 24_000, display: "24 ms", highlight: true },
                { label: "Rigol, 12 Mpts (product page)", value: 12_000, display: "12 ms" },
                { label: "OWON SDS1102, 10K", value: 10, display: "10 µs" },
              ]}
            />
          </Figure>
          <Figure caption={<>Sample rate left over for a 50 ms window (points ÷ 50 ms), log scale.</>}>
            <BarChart
              log
              items={[
                { label: "Rigol, 24 Mpts", value: 480_000_000, display: "480 MSa/s", highlight: true },
                { label: "Rigol, 12 Mpts", value: 240_000_000, display: "240 MSa/s" },
                { label: "OWON, 10K", value: 200_000, display: "200 kSa/s" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          On repetitive signals such as a clock or a PWM output, this gap barely shows: the scope redraws a short
          window thousands of times and you see a steady trace. It matters when the event happens once. Then the
          memory decides whether the record still has the fine detail you need when you zoom in. Our explainer on{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            oscilloscope memory depth
          </Link>{" "}
          walks through the same trade with more examples.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>A maker chasing a board that resets at power-up:</strong> the Rigol. You need one long
            capture of the supply ramp and the reset line together, with enough points to see a short dip.
          </li>
          <li>
            <strong>A firmware developer reading SPI or UART traffic:</strong> the Rigol. Four channels cover a
            full SPI bus, and decode turns the waveform into bytes.
          </li>
          <li>
            <strong>A radio or clock hobbyist checking oscillators near 20MHz:</strong> the OWON. Its 100MHz
            bandwidth keeps a 20MHz square wave&apos;s edges sharper than the Rigol&apos;s 50MHz can.
          </li>
          <li>
            <strong>A student with a shelf, not a bench:</strong> the OWON fits where a 122 mm-deep scope
            won&apos;t, as long as two channels and repetitive signals cover your coursework.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three captures worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A brief dip during a 50 ms power-up</h3>
        <p className="text-muted leading-7 mb-4">
          Suppose a 3.3 V rail takes about 50 ms to come up and dips for 20 ns partway through (illustrative
          numbers). To see the whole ramp, set the timebase so the screen spans 50 ms and use a single trigger.
          The OWON must spread 10K points over 50 ms, which leaves 200 kSa/s, one sample every 5 µs. A 20 ns dip
          falls between samples and vanishes. The Rigol, with both channels on, has 12 Mpts (data sheet) over the
          same 50 ms, or 240 MSa/s, a sample about every 4.2 ns, so the dip appears as several points. Our guide
          to{" "}
          <Link href="/oscilloscopes/how-to-measure-power-supply-startup-time-with-an-oscilloscope" className={link}>
            measuring power-supply startup time
          </Link>{" "}
          shows the trigger setup.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A 20-byte UART message at 115,200 baud</h3>
        <p className="text-muted leading-7 mb-4">
          Each byte takes 10 bit times (start, eight data, stop) at about 8.7 µs per bit, so 20 bytes last about
          1.74 ms. Fitting 2 ms into the OWON&apos;s 10K points gives 5 MSa/s, roughly 43 samples per bit: the bits
          are readable, but you decode them by eye, byte by byte. The Rigol holds the same window at full rate
          and, with decode enabled, prints the characters under the trace. The OWON can show the message; the
          Rigol tells you what it says. See{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope-to-diagnose-a-uart-communication-problem" className={link}>
            diagnosing a UART problem with a scope
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A 20MHz oscillator&apos;s edges</h3>
        <p className="text-muted leading-7 mb-4">
          A 20MHz square wave has a 50 ns period. Its shape depends on harmonics at three and five times the
          fundamental, 60MHz and 100MHz. The Rigol&apos;s 50MHz front end passes the fundamental but not those
          harmonics, so the wave looks closer to a sine. The OWON&apos;s 100MHz keeps the third harmonic and
          shows recognizable edges. Rigol states a 7 ns calculated rise time; OWON doesn&apos;t publish one,
          though the standard 0.35 ÷ bandwidth estimate gives about 3.5 ns. This is the OWON&apos;s job.
        </p>
        <KeyIdea title="Repetitive versus single-shot">
          A short record is a small handicap on signals that repeat and a big one on signals that don&apos;t.
          Before you choose, list your typical jobs and mark which are one-off events: start-up, faults, a
          button press, a single packet. If most are, memory should outrank bandwidth in your decision.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your job", "Better fit", "Deciding spec"]}
          rows={[
            ["Catching a glitch during a long power-up", "Rigol DS1054Z", "Millions of points against 10K"],
            ["Reading UART or I2C traffic as text", "Rigol DS1054Z", "Bus decode listed; the OWON has none"],
            ["Watching SPI clock, data and chip select together", "Rigol DS1054Z", "Four channels"],
            ["Checking a 15–25MHz clock's edge shape", "OWON SDS1102", "100MHz against 50MHz"],
            ["Viewing a steady audio tone or PWM signal", "Either", "Repetitive signals don't need deep memory"],
            ["A scope for a narrow shelf", "OWON SDS1102", "70 mm deep, about 1.1 kg"],
            ["Small ripple on a supply rail", "Rigol DS1054Z", "1 mV/div against 5 mV/div"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the specs come from, and the gaps</h2>
        <p className="text-muted leading-7 mb-4">
          Two caveats apply. Rigol&apos;s own documents disagree on the DS1054Z&apos;s memory: the data sheet lists
          24 Mpts and decoding in the spec table, the product page says 12 Mpts standard with 24 Mpts and decoding
          as options. Our worked examples use the lower figure where it matters. On the OWON side, OWON lists
          about 1.1 kg while the Amazon listing gives 2.2 lb, and the listing&apos;s photos show an SDS1022 rather
          than an SDS1102, so check the model on arrival. The Rigol carries our Hands-on Tested badge; the OWON is
          desk research from OWON&apos;s specifications.
        </p>
        <Callout title="Both are earthed bench scopes">
          Both scopes run from mains, and on mains-powered scopes the probe ground lead normally connects to
          protective earth. Keep that lead on circuit ground of low-voltage, earth-referenced or isolated
          circuits. For anything on the line side of a power supply, use an isolation transformer on the device
          under test or a differential probe, and if you&apos;re unsure, leave it to a qualified technician. See{" "}
          <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>
            connecting a probe correctly
          </Link>
          .
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "The Rigol DS1054Z is the stronger all-round choice: deep memory for one-off events, four channels and listed bus decode, and it carries our Hands-on Tested badge. The OWON SDS1102 fits a narrower set of buyers who probe faster repetitive signals on two channels and want 100MHz in a slim 1.1 kg body.",
  faqs: [
    {
      question: "Why does the OWON SDS1102 lower its sample rate on slow timebases?",
      answer:
        "Because its 10K-point record has to cover the whole screen. If the screen spans 10 ms, 10K points means one sample per microsecond, or 1 MSa/s, far below the 1 GSa/s headline. Every scope does this, but deeper memory delays it: the DS1054Z can spread millions of points over the same 10 ms and keep its full rate.",
    },
    {
      question: "Can the OWON SDS1102 trigger on a pulse width or a runt pulse?",
      answer:
        "Not according to OWON's specifications, which list edge and video triggers only, with Auto, Normal and Single modes. Edge triggering handles most repetitive signals, but catching an occasional short pulse or an under-height runt needs those advanced trigger types. Our guide on triggering on a runt pulse explains what they do and how to work around their absence.",
    },
    {
      question: "How much lighter is the OWON SDS1102 than the Rigol DS1054Z?",
      answer:
        "OWON lists the SDS1102 at about 1.1 kg, while Amazon's listing gives 2.2 lb (about 1 kg), so the sources differ slightly. Rigol's data sheet gives the DS1054Z 3.2 kg, roughly three times as much. The OWON is also 70 mm deep against the Rigol's 122 mm, with the same 7-inch screen.",
    },
    {
      question: "Which one shows smaller signals?",
      answer:
        "The Rigol DS1054Z. Its most sensitive setting is 1 mV per division, against 5 mV per division on the OWON SDS1102 per its Amazon listing. A 10 mV ripple waveform fills ten divisions on the Rigol and two on the OWON. For power-supply ripple, sensor outputs and audio preamps, that fivefold difference makes small details easier to read.",
    },
    {
      question: "Which is better for an ESP32 project with a fast SPI display?",
      answer:
        "Usually the Rigol DS1054Z. A display bus needs clock, data and chip select visible together, which takes three channels, and the Rigol has four. Its 50MHz bandwidth handles SPI clocks of a few megahertz cleanly. For clocks of 10MHz or more, edges get soft on the Rigol; the OWON keeps them sharper but shows only two lines.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "Oscilloscope memory depth explained", href: "/oscilloscopes/oscilloscope-memory-depth-explained" },
    { label: "How to trigger on a runt pulse", href: "/oscilloscopes/how-to-trigger-an-oscilloscope-on-a-runt-pulse" },
    { label: "FNIRSI 1014D vs OWON SDS1102", href: "/oscilloscopes/fnirsi-1014d-vs-owon-sds1102" },
    { label: "HANMATEK DOS1102 vs OWON SDS1102", href: "/oscilloscopes/hanmatek-dos1102-vs-owon-sds1102" },
    { label: "OWON SDS1102 vs Hantek DSO2C10", href: "/oscilloscopes/owon-sds1102-vs-hantek-dso2c10" },
    { label: "Rigol DS1054Z vs OWON VDS1022I", href: "/oscilloscopes/rigol-ds1054z-vs-owon-vds1022i" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "Rigol DHO804 vs Rigol DS1054Z", href: "/oscilloscopes/rigol-dho804-vs-rigol-ds1054z" },
  ],
};

export default function RigolDs1054zVsOwonSds1102Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
