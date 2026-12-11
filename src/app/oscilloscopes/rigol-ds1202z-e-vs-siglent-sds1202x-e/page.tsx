import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Rigol DS1202Z-E: 200MHz, 2 channels, 1 GSa/s, 24 Mpts max memory, up to 30,000 wfm/s. Per the official Amazon
// listing title/bullets (B0H1J12LDJ, manufacturer RIGOL TECHNOLOGIES CO., LTD., checked 2026-10-24), matching this
// site's existing DS1202Z-E Pick.
// Siglent SDS1202X-E: 200MHz, 2 channels, 1 GSa/s (1 ch), 500 MSa/s (2 ch), 14 Mpts (1 ch), 100,000 wfm/s (400,000
// in sequence mode), 7" 800x480, standard I2C/SPI/UART/CAN/LIN trigger and decode. Per siglentna.com (checked
// 2026-10-24), matching this site's existing SDS1202X-E Pick.
// Rigol DS1202Z-E memory 24 Mpts (1 ch) / 12 Mpts (2 ch); RS232/UART, I2C and SPI triggers; decoding types parallel,
// RS232/UART, I2C, SPI on 2 buses, all in the spec table with no option code. Per Rigol's DS1000Z-E datasheet, linked
// from rigolna.com/products/digital-oscilloscopes/1000z/ (checked 2026-10-26). SDS1202X-E 7 Mpts per channel with
// both on, per this site's SDS1202X-E Pick.

const path = "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e";

const ds1202ze = picks.find((p) => p.name === "Rigol DS1202Z-E")!;
const sds1202xe = picks.find((p) => p.name === "Siglent SDS1202X-E")!;

export const metadata = buildMetadata({
  title: "DS1202Z-E vs SDS1202X-E: Which Is Better?",
  description:
    "Rigol DS1202Z-E vs Siglent SDS1202X-E: both 200 MHz two-channel scopes, but Siglent's faster capture rate and CAN/LIN decode against Rigol's deeper memory.",
  path: "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e",
  image: sds1202xe.image,
});

const link = "text-accent hover:underline";

/** Illustrative dead-time timeline: 2 µs windows every ~33 µs (30,000 wfm/s) vs every 10 µs (100,000 wfm/s). */
function DeadTimeDiagram() {
  const W = 340;
  const L = 102;
  const pw = W - L - 10;
  const x = (us: number) => L + (us / 100) * pw;
  const win = 2;
  const glitch = 41;
  const rows = [
    { label: "Rigol, 30k wfm/s", y: 44, starts: [0, 100 / 3, 200 / 3], accent: false },
    { label: "Siglent, 100k wfm/s", y: 86, starts: Array.from({ length: 10 }, (_, i) => i * 10), accent: true },
  ];
  return (
    <svg
      viewBox={`0 0 ${W} 150`}
      className="w-full h-auto"
      role="img"
      aria-label="Illustrative 100 microsecond timeline. The Rigol DS1202Z-E captures a 2 microsecond window about every 33 microseconds, three windows in total; the Siglent SDS1202X-E captures one every 10 microseconds, ten windows. A glitch at about 41 microseconds falls inside a Siglent window but in the Rigol's dead time"
    >
      {rows.map((r) => (
        <g key={r.label}>
          <text x="4" y={r.y + 4} fontSize="9.5" className="fill-foreground">{r.label}</text>
          <rect x={x(0)} y={r.y - 8} width={pw} height="16" rx="2" className="fill-muted/15" />
          {r.starts.map((s) => (
            <rect key={s} x={x(s)} y={r.y - 8} width={x(s + win) - x(s)} height="16" className={r.accent ? "fill-accent" : "fill-foreground"} />
          ))}
        </g>
      ))}
      <line x1={x(glitch)} x2={x(glitch)} y1="22" y2="104" className="stroke-accent" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x={x(glitch) + 4} y="20" fontSize="9" className="fill-accent">rare glitch</text>
      <text x={x(glitch) + 4} y="62" fontSize="8.5" className="fill-muted">missed: dead time</text>
      <text x={x(glitch) + 4} y="104" fontSize="8.5" className="fill-accent">caught</text>
      {[0, 25, 50, 75, 100].map((t, i) => (
        <text key={t} x={x(t)} y="122" fontSize="9" textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"} className="fill-muted">
          {t} µs
        </text>
      ))}
      <text x="4" y="142" fontSize="8.5" className="fill-muted">Solid: capturing (2 µs, illustrative) · shaded: processing, blind</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DS1202Z-E vs Siglent SDS1202X-E: Which Is Better?",
  path,
  published: "2026-10-25",
  updated: "2026-12-11",
  intro:
    "Choose the Siglent SDS1202X-E if you hunt rare glitches or work on CAN and LIN buses; choose the Rigol DS1202Z-E if you capture long single events and want the most memory. Bandwidth, channel count and screen are identical at 200 MHz, two inputs and 7 inches, so the decision rests on 100,000 against 30,000 waveforms per second versus 24 against 14 Mpts.",
  a: {
    pick: ds1202ze,
    imageAlt: "Rigol DS1202Z-E 200 MHz bench oscilloscope with two inputs",
    chooseIf: [
      "You record one long event, such as a motor start or a supply brown-out, and zoom in afterwards",
      "You want 24 Mpts on one channel, about 70% more than the Siglent's 14 Mpts",
      "You already use a DS1000Z-series Rigol and want the same menus at 200 MHz",
      "Your buses are UART, I2C and SPI, which it triggers on and decodes as standard",
    ],
  },
  b: {
    pick: sds1202xe,
    imageAlt: "Siglent SDS1202X-E 200 MHz bench oscilloscope with two inputs",
    chooseIf: [
      "You hunt an intermittent glitch and want the scope blind for less of the time",
      "You work on vehicle or industrial networks that need CAN and LIN decode",
      "You capture bursts of short events, where 400,000 wfm/s sequence mode helps",
      "You want a published 500 MSa/s figure per channel with both inputs on",
    ],
  },
  extraSpecs: [
    { label: "Bandwidth", a: "200MHz", b: "200MHz" },
    { label: "Channels", a: "2", b: "2" },
    { label: "Sample rate, 1 channel", a: "1 GSa/s", b: "1 GSa/s" },
    { label: "Sample rate, 2 channels", a: "Not stated in our sources", b: "500 MSa/s" },
    { label: "Memory depth", a: "24 Mpts (1 ch); 12 Mpts (2 ch)", b: "14 Mpts (1 ch); 7 Mpts per channel (2 ch)" },
    { label: "Waveform capture rate", a: "Up to 30,000 wfm/s", b: "100,000 wfm/s (400,000 in sequence mode)" },
    { label: "Serial trigger", a: "RS232/UART, I2C, SPI", b: "I2C, SPI, UART, CAN, LIN (standard)" },
    { label: "Serial decode", a: "Parallel, RS232/UART, I2C, SPI (2 buses)", b: "I2C, SPI, UART, CAN, LIN (standard)" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Expandability", a: "Shares DS1000Z-E platform with the 100MHz DS1102Z-E", b: "MSO/AWG/Bode/Wi-Fi options on 4-channel X-E models only" },
  ],
  differences: [
    "Capture rate: Siglent lists 100,000 wfm/s (400,000 in sequence mode); Rigol lists up to 30,000 wfm/s, so the Siglent re-arms more than three times as often.",
    "Memory: Rigol's datasheet gives 24 Mpts with one channel and 12 Mpts with two; Siglent gives 14 Mpts and 7 Mpts per channel.",
    "Bus coverage: both trigger on and decode UART, I2C and SPI as standard. Siglent adds CAN and LIN; Rigol adds parallel decode.",
    "Two-channel sample rate: Siglent publishes 500 MSa/s per channel with both on; our Rigol sources don't break that figure out.",
    "Identical: 200 MHz bandwidth, two inputs, 1 GSa/s on one channel and a 7-inch 800 × 480 screen.",
    "Neither takes logic channels or a generator: Siglent keeps MSO, AWG, Bode plot and Wi-Fi for its four-channel X-E models.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The two numbers that actually differ</h2>
        <p className="text-muted leading-7 mb-4">
          Put the spec sheets side by side and almost every line matches. Two don&apos;t, and they pull in opposite
          directions: the Siglent redraws far more often, the Rigol stores more per capture.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Rated waveforms per second. The Siglent&apos;s normal mode is about 3.3 times the Rigol&apos;s figure.</>}>
            <BarChart
              items={[
                { label: "SDS1202X-E, sequence mode", value: 400_000, display: "400,000 wfm/s", highlight: true },
                { label: "SDS1202X-E, normal", value: 100_000, display: "100,000 wfm/s" },
                { label: "DS1202Z-E", value: 30_000, display: "30,000 wfm/s" },
              ]}
            />
          </Figure>
          <Figure caption={<>Points stored per capture, one input and both inputs on.</>}>
            <BarChart
              items={[
                { label: "DS1202Z-E, 1 ch", value: 24, display: "24 Mpts", highlight: true },
                { label: "SDS1202X-E, 1 ch", value: 14, display: "14 Mpts" },
                { label: "DS1202Z-E, 2 ch", value: 12, display: "12 Mpts each" },
                { label: "SDS1202X-E, 2 ch", value: 7, display: "7 Mpts each" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Memory turns into time once you fix a sample rate. At 1 GSa/s on one input, the Rigol&apos;s 24 Mpts hold
          24 ms and the Siglent&apos;s 14 Mpts hold 14 ms. With both inputs on, the Siglent samples each at 500 MSa/s,
          so its 7 Mpts per channel still cover 14 ms. Rigol doesn&apos;t publish its two-channel rate in our
          sources, so we can&apos;t convert its 12 Mpts into a time with the same confidence. For the general idea,
          see{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            oscilloscope memory depth explained
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Dead time: why capture rate decides who sees the glitch</h2>
        <p className="text-muted leading-7 mb-4">
          A digital scope records a window, then processes and draws it before it can arm again, and anything that
          happens in that gap goes unseen. The maximum capture rate sets how short the full cycle can get: about
          one acquisition every 33 µs at 30,000 wfm/s, and one every 10 µs at 100,000 wfm/s.
        </p>
        <Figure
          caption={
            <>
              Illustrative 100 µs timeline, assuming a 2 µs capture window and each scope at its maximum rated capture
              rate. The glitch at about 41 µs lands inside a Siglent window and in the Rigol&apos;s dead time. Real
              rates depend on timebase and settings.
            </>
          }
        >
          <DeadTimeDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          With that assumed 2 µs window, the Rigol is live for about 2 ÷ 33 ≈ 6% of the time and the Siglent for
          about 2 ÷ 10 = 20%. A random glitch is therefore roughly three times as likely to land in a Siglent capture
          on any cycle. Neither scope becomes a gap-free recorder, which is why{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" className={link}>
            persistence
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-segmented-memory-for-intermittent-faults" className={link}>
            segmented memory
          </Link>{" "}
          matter as much as the headline rate.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>An automotive or e-bike electronics tinkerer:</strong> the Siglent, for CAN and LIN trigger
            and decode on a two-wire bus that fits its two inputs.
          </li>
          <li>
            <strong>A test engineer chasing a clock glitch that appears every few minutes:</strong> the Siglent.
            More live time per second shortens the wait.
          </li>
          <li>
            <strong>A motor-control or power hobbyist recording start-up events:</strong> the Rigol. One long
            capture at a high rate, examined afterwards, is where 24 Mpts pays off.
          </li>
          <li>
            <strong>A DS1054Z or DS1102Z-E owner adding a faster second scope:</strong> the Rigol shares the
            DS1000Z-E platform, so the menus will already be familiar.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A body-control module that drops off the CAN bus</h3>
        <p className="text-muted leading-7 mb-4">
          Probe CAN_H on channel 1 and CAN_L on channel 2, referenced to the module&apos;s ground. At a typical
          500 kbit/s each bit lasts 2 µs, trivial for either scope&apos;s 200 MHz. On the Siglent, set a CAN trigger
          on the module&apos;s frame ID and let decode list the frames, so you can see whether its messages stop or
          turn into error frames. The DS1202Z-E has no CAN decode or trigger in Rigol&apos;s datasheet, so you would
          read bits by eye. The Siglent is the clear choice.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A 20 ms motor start with a short spike</h3>
        <p className="text-muted leading-7 mb-4">
          You want the whole 20 ms inrush on one channel, through a current probe or shunt, and need to zoom later
          on a spike that lasts about 50 ns (illustrative). At 1 GSa/s the Rigol&apos;s 24 Mpts cover 24 ms, so the
          whole start fits at full rate: the spike is about 50 samples wide. The Siglent&apos;s 14 Mpts cover only
          14 ms at 1 GSa/s; to fit 20 ms it must drop to roughly 700 MSa/s (14 Mpts ÷ 20 ms), so the spike gets
          about 35 samples. Both see it, the Rigol with more margin. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-capture-a-power-supply-transient-with-an-oscilloscope" className={link}>
            capturing a power-supply transient
          </Link>{" "}
          shows the trigger setup.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A runt pulse on a 10 MHz clock, once in a while</h3>
        <p className="text-muted leading-7 mb-4">
          With persistence on and a short timebase, the scope stacks every capture on the screen. In one minute
          the Siglent can draw up to about 6 million waveforms (100,000 × 60) and the Rigol up to about 1.8 million
          (30,000 × 60). If the runt appears once in every few million clock cycles, the Siglent is more likely to
          show it within the first minute. Here the faster capture rate is the deciding spec.
        </p>
        <KeyIdea title="Find it, then measure it">
          The two strengths fit two stages of debugging. Capture rate helps you find a fault you can&apos;t
          predict; memory helps you study a fault you can trigger on. If you expect more of the first, take the
          Siglent; if you mostly know what you&apos;re triggering on, the Rigol&apos;s memory gives more detail per
          capture.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Buyer or job", "Better fit", "Why"]}
          rows={[
            ["CAN or LIN networks in vehicles and machines", "Siglent SDS1202X-E", "CAN and LIN trigger and decode included"],
            ["UART, I2C or SPI only", "Either", "Both trigger on and decode these as standard"],
            ["An intermittent glitch you can't predict", "Siglent SDS1202X-E", "100,000 wfm/s, 400,000 in sequence mode"],
            ["One long event at full sample rate", "Rigol DS1202Z-E", "24 Mpts: 24 ms at 1 GSa/s against 14 ms"],
            ["Bursts of short packets with gaps", "Siglent SDS1202X-E", "Sequence mode re-arms with little dead time"],
            ["Second scope beside a DS1000Z-series Rigol", "Rigol DS1202Z-E", "Same DS1000Z-E platform and menus"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you would trade 200 MHz for more inputs, compare{" "}
          <Link href="/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1104x-e" className={link}>
            Rigol DS1202Z-E vs Siglent SDS1104X-E
          </Link>
          ; for the 100 MHz version of this Rigol, see{" "}
          <Link href="/oscilloscopes/rigol-ds1102z-e-vs-rigol-ds1202z-e" className={link}>
            DS1102Z-E vs DS1202Z-E
          </Link>
          . Both scopes here are desk research from each maker&apos;s published specs and appear in the{" "}
          <Link href="/oscilloscopes/best-beginner-oscilloscopes" className={link}>
            beginner oscilloscope roundup
          </Link>
          .
        </p>
        <Callout title="Vehicle work: stay on the 12 V side">
          A car&apos;s 12 V network is low voltage, but two things change that. If the scope is plugged into an
          earthed outlet while a battery charger is connected, ground leads can create unexpected current paths, so
          clip ground only to chassis or module ground. And on hybrid and electric vehicles, never probe the orange
          high-voltage cabling or its components: that is hundreds of volts DC and a job for a trained EV
          technician with insulated tools.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "These two tie on bandwidth, inputs and screen, so pick by the kind of fault you chase. The Siglent SDS1202X-E finds rare glitches faster and adds CAN and LIN decode; the Rigol DS1202Z-E holds 24 Mpts for long single captures and shares the menus of Rigol's DS1000Z family.",
  faqs: [
    {
      question: "Which one holds a longer capture at full sample rate?",
      answer:
        "The Rigol DS1202Z-E. With one input at 1 GSa/s, its 24 Mpts last 24 ms against 14 ms for the Siglent SDS1202X-E's 14 Mpts. With both inputs on, the Siglent's 7 Mpts per channel at 500 MSa/s still cover 14 ms; Rigol's two-channel sample rate isn't in our sources, so its 12 Mpts can't be turned into a time as precisely.",
    },
    {
      question: "Does the Rigol DS1202Z-E have serial decode?",
      answer:
        "Yes. Rigol's DS1000Z-E datasheet lists parallel, RS232/UART, I2C and SPI decoding on up to two buses, with RS232/UART, I2C and SPI triggers, and gives no option code for them. What it lacks next to the Siglent SDS1202X-E is CAN and LIN, so for vehicle or industrial bus work the Siglent is the better fit.",
    },
    {
      question: "What sample rate does each scope reach with both channels on?",
      answer:
        "Siglent publishes 500 MSa/s per channel for the SDS1202X-E with both inputs on, 2.5 samples per cycle at its 200 MHz limit, so fine detail near full bandwidth relies on interpolation. Our Rigol sources give the DS1202Z-E's 1 GSa/s headline but don't break out the two-channel figure, so check Rigol's datasheet if two-channel timing at full speed matters.",
    },
    {
      question: "Is 200 MHz overkill for a hobbyist?",
      answer:
        "Often, yes. By the 3 to 5 times rule, 200 MHz shows sine shapes to roughly 40 to 67 MHz, and the 0.35 ÷ bandwidth estimate puts each scope's rise time near 1.75 ns. That suits fast logic, switching supplies and RF work. If your signals are Arduino-speed, the 100 MHz DS1102Z-E on the same Rigol platform is the cheaper option.",
    },
    {
      question: "What is waveform capture rate and why does it matter?",
      answer:
        "It is how many acquisitions a scope can record and display per second. Between acquisitions the scope is blind, so a higher rate means less dead time and a better chance of catching a rare glitch. The Siglent SDS1202X-E is rated 100,000 wfm/s (400,000 in sequence mode) and the Rigol DS1202Z-E 30,000 wfm/s, both maximums that vary with timebase.",
    },
    {
      question: "Can either of these grow into a four-channel scope later?",
      answer:
        "No. Both are fixed two-channel models, and neither can add logic channels. Siglent's four-channel X-E siblings offer MSO, AWG, Bode plot and Wi-Fi options that the SDS1202X-E can't take, so getting those features means buying a different scope. If you expect to need more inputs, start with a four-channel model instead.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1202Z-E vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1102Z-E vs Rigol DS1202Z-E", href: "/oscilloscopes/rigol-ds1102z-e-vs-rigol-ds1202z-e" },
    { label: "Rigol DS1054Z vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1202x-e" },
    { label: "Rigol DHO924S vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-dho924s-vs-siglent-sds1202x-e" },
    { label: "Rigol DS1202Z-E vs Rigol DHO802", href: "/oscilloscopes/rigol-ds1202z-e-vs-rigol-dho802" },
    { label: "Using persistence to find glitches", href: "/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" },
    { label: "Best oscilloscopes for automotive diagnostics", href: "/oscilloscopes/best-oscilloscopes-for-automotive-diagnostics" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function RigolDs1202zEVsSiglentSds1202xEPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
