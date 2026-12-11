import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Hantek DSO2D10 per https://www.hantek.com/products/detail/17182 (checked 2026-10-24, research/verified-facts.md):
// 100MHz, 2 channels, 1 GSa/s (1 ch) / 500 MSa/s (2 ch), 8 Mpts (1 ch) / 4 Mpts (2 ch), 8-bit with 12-bit high-res
// mode, standard trigger and decode UART/RS232, I2C, SPI, CAN, LIN, 7-inch 800x480, AC power < 30 W, 1-channel
// 25 MHz generator. Waveform update rate not stated by Hantek.
// Siglent SDS1104X-E per https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/
// and the SDS1000X-E data sheet https://siglentna.com/download/22005/ (checked 2026-10-24): 100MHz, 4 channels,
// 1 GSa/s (500 MSa/s per channel with all on), 7 Mpts/CH non-interleaved / 14 Mpts/CH interleaved, 100,000 wfm/s
// (400,000 in sequence mode), standard serial trigger and decode I2C, SPI, UART/RS232, CAN, LIN, 8-bit, 7-inch 800x480,
// 100-240 V AC 50 W max; MSO (16 digital ch) and USB AWG are options for the 4-channel models.
// Also: SDS1104X-E 500 uV/div, 80,000-frame history, dropout trigger in its trigger list, Bode plot for four-channel models,
// SAG1021I listed as an accessory without a per-model split (per siglent-sds1104x-e-vs-siglent-sds1202x-e and
// rigol-dho914s-vs-siglent-sds1104x-e source notes). DSO2D10 2 mV/div, external trigger input, 3.5 ns rise at the BNC, sine
// to 25 MHz and square/arbitrary to 10 MHz per hantek.com/products/detail/17182 as cited on hantek-dso2d15-vs-hantek-dso2d10.
// SDS1104X-E is owner-tested (handsOnTested); no measurements are published here. Record-time figures are memory ÷ rate.

const path = "/oscilloscopes/hantek-dso2d10-vs-siglent-sds1104x-e";

export const metadata = buildMetadata({
  title: "Hantek DSO2D10 vs Siglent SDS1104X-E",
  description:
    "Hantek DSO2D10 vs Siglent SDS1104X-E: both 100MHz and 1 GSa/s, but 2 channels plus a built-in generator against 4 channels. Which suits your bench?",
  path: "/oscilloscopes/hantek-dso2d10-vs-siglent-sds1104x-e",
});

const link = "text-accent hover:underline";

/** Two bench setups: the Hantek drives the circuit from its own generator; the Siglent probes four bus lines. */
function SetupDiagram() {
  const lines = ["CS", "SCK", "MOSI", "MISO"];
  return (
    <svg
      viewBox="0 0 340 250"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of two bench setups. Top: the Hantek DSO2D10's generator output drives a filter under test, with channel 1 on the filter input and channel 2 on its output, using both channels. Bottom: the Siglent SDS1104X-E has its four channels on the chip select, clock, MOSI and MISO lines of an SPI bus between a microcontroller and a sensor."
    >
      <text x="6" y="14" fontSize="10" fontWeight="700" className="fill-foreground">
        Hantek DSO2D10: stimulus and response
      </text>
      <rect x="8" y="26" width="84" height="56" rx="6" className="fill-surface stroke-accent" strokeWidth="1.4" />
      <text x="50" y="44" fontSize="9" textAnchor="middle" className="fill-foreground">DSO2D10</text>
      <text x="50" y="58" fontSize="8.5" textAnchor="middle" className="fill-accent">GEN OUT</text>
      <text x="50" y="70" fontSize="8" textAnchor="middle" className="fill-muted">CH1  CH2</text>
      <rect x="170" y="34" width="70" height="40" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.2" />
      <text x="205" y="58" fontSize="9" textAnchor="middle" className="fill-foreground">Filter</text>
      <path d="M92 52 H170" className="stroke-accent" strokeWidth="2" fill="none" />
      <text x="130" y="47" fontSize="8" textAnchor="middle" className="fill-accent">25 MHz max</text>
      <path d="M150 52 V96 H38 V82" className="stroke-muted" strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
      <text x="96" y="107" fontSize="8" textAnchor="middle" className="fill-muted">CH1 probe: input</text>
      <path d="M240 54 H290 V118 H62 V82" className="stroke-muted" strokeWidth="1.2" strokeDasharray="3 2" fill="none" />
      <text x="292" y="48" fontSize="8" textAnchor="middle" className="fill-muted">output</text>
      <text x="200" y="129" fontSize="8" textAnchor="middle" className="fill-muted">CH2 probe: output (both channels now in use)</text>

      <line x1="6" y1="140" x2="334" y2="140" className="stroke-border" strokeWidth="0.8" />

      <text x="6" y="157" fontSize="10" fontWeight="700" className="fill-foreground">
        Siglent SDS1104X-E: four lines on one trigger
      </text>
      <rect x="8" y="168" width="70" height="64" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.2" />
      <text x="43" y="204" fontSize="9" textAnchor="middle" className="fill-foreground">MCU</text>
      <rect x="262" y="168" width="70" height="64" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.2" />
      <text x="297" y="204" fontSize="9" textAnchor="middle" className="fill-foreground">Sensor</text>
      {lines.map((l, i) => {
        const y = 177 + i * 15;
        const px = 120 + i * 32;
        return (
          <g key={l}>
            <line x1="78" y1={y} x2="262" y2={y} className="stroke-foreground" strokeWidth="1.3" />
            <text x="84" y={y - 2.5} fontSize="7.5" className="fill-muted">{l}</text>
            <circle cx={px} cy={y} r="3" className="fill-accent" />
            <line x1={px} y1={y} x2={px} y2="246" className="stroke-accent" strokeWidth="0.9" strokeDasharray="2 2" />
          </g>
        );
      })}
      <text x="226" y="245" fontSize="8" className="fill-accent">← probes CH1–CH4</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Hantek DSO2D10 vs Siglent SDS1104X-E",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "These two match on speed: both are 100 MHz scopes that give every active channel 500 MSa/s. So the decision is inputs against outputs. The Siglent SDS1104X-E gives you four inputs at that rate plus a faster display update, and our owner has tested it. The Hantek DSO2D10 gives you two inputs and a built-in signal generator, which suits a bench that tests circuits by driving them.",
  a: {
    pick: picks.find((p) => p.name === "Hantek DSO2D10")!,
    reviewHref: "/oscilloscopes/hantek-dso2d10-review",
    imageAlt: "Hantek DSO2D10 oscilloscope with built-in waveform generator",
    chooseIf: [
      "Most of your tests start with a signal you supply: a tone into an amplifier, a sweep into a filter, a pulse into a sensor input",
      "You'd rather have the generator built in now than buy Siglent's USB AWG module later",
      "Two traces plus an external trigger cover every capture you make",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Siglent SDS1104X-E")!,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E 4-channel digital oscilloscope",
    chooseIf: [
      "Your firmware talks to sensors over I2C or SPI and you want the bus, an interrupt and a reset line in one capture",
      "You hunt intermittent faults with persistence and want Siglent's 100,000 wfm/s update rate",
      "You need finer vertical scales: 500 µV/div against the Hantek's 2 mV/div",
    ],
  },
  extraSpecs: [
    { label: "Inputs", a: "2 + external trigger", b: "4" },
    { label: "Sample rate, every channel on", a: "500 MSa/s per channel (2 ch)", b: "500 MSa/s per channel (4 ch)" },
    { label: "Memory depth", a: "8 Mpts (1 ch), 4 Mpts (2 ch)", b: "14 Mpts interleaved, 7 Mpts per channel" },
    { label: "Waveform update rate", a: "Not stated by Hantek", b: "100,000 wfm/s (400,000 in sequence mode)" },
    { label: "Most sensitive scale", a: "2 mV/div", b: "500 µV/div" },
    { label: "Vertical resolution", a: "8-bit, high-res mode up to 12-bit", b: "8-bit" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Serial trigger and decode", a: "UART/RS232, I2C, SPI, CAN, LIN (standard)", b: "I2C, SPI, UART/RS232, CAN, LIN (standard)" },
    { label: "Signal generator", a: "Built in: 1 ch, sine to 25 MHz, square to 10 MHz", b: "None built in (USB AWG module is an option)" },
    { label: "Digital channels", a: "None", b: "16 with the MSO option" },
    { label: "Power", a: "AC, under 30 W", b: "100–240 V AC, 50 W max" },
    { label: "Hands-on tested by OhmSavvy", a: "No", b: "Yes" },
  ],
  differences: [
    "Bandwidth, maximum sample rate, screen size and resolution are the same: 100 MHz, 1 GSa/s, 7-inch 800 × 480, both 8-bit converters (the Hantek adds a high-res mode).",
    "With every input on, each channel gets 500 MSa/s on both. The Siglent simply has twice as many channels at that rate.",
    "Only the Hantek has a built-in generator (sine to 25 MHz, square and arbitrary to 10 MHz); Siglent offers a USB AWG module as an option.",
    "Memory per channel with all inputs on: 7 Mpts on the Siglent against 4 Mpts on the Hantek.",
    "Siglent lists 100,000 wfm/s (400,000 in sequence mode); Hantek doesn't publish an update rate.",
    "Both decode the same five buses as standard: UART/RS232, I2C, SPI, CAN and LIN.",
    "The SDS1104X-E carries our Hands-on Tested badge; the DSO2D10 is desk research.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Identical speed, different bench</h2>
        <p className="text-muted leading-7 mb-4">
          Many scope comparisons hinge on bandwidth or sample rate. This one can&apos;t, because the two match on
          the front-end numbers. What changes is how many signals you can see, how many you can make, and how fast
          the display refreshes when you leave it running.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Signal connections on each scope: inputs you can watch and outputs you can drive.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-E inputs", value: 4, display: "4 analog", highlight: true },
                { label: "DSO2D10 inputs", value: 2, display: "2 analog + EXT" },
                { label: "DSO2D10 outputs", value: 1, display: "1 generator", highlight: true },
                { label: "SDS1104X-E outputs", value: 0.05, display: "0 built in (AWG option)" },
              ]}
            />
          </Figure>
          <Figure caption={<>Longest full-speed record per channel with every input on: memory ÷ 500 MSa/s.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-E: 7 Mpts", value: 14, display: "14 ms on each of 4", highlight: true },
                { label: "DSO2D10: 4 Mpts", value: 8, display: "8 ms on each of 2" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The second chart matters more than it first appears. With all inputs running, the Siglent records four
          channels for 14 ms each at full speed, against two channels for 8 ms on the Hantek, so it captures
          3.5 times as many channel-milliseconds per trigger. For a boot sequence or a burst of bus traffic, that is
          the difference between one capture and several.
        </p>
        <Figure
          caption={
            <>
              The two benches each scope is built for: the Hantek drives a circuit and watches both sides; the Siglent
              watches four lines of a bus.
            </>
          }
        >
          <SetupDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: an I2C sensor that hangs after a few minutes</h2>
        <p className="text-muted leading-7 mb-4">
          A common microcontroller fault: an accelerometer on I2C works at power-up, then the bus locks with SDA held
          low (illustrative). You want SDA, SCL, the sensor&apos;s interrupt pin and the board&apos;s reset line on one
          screen when it happens.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>On the SDS1104X-E, put SDA and SCL on CH1 and CH2, the interrupt on CH3 and reset on CH4.</li>
          <li>Turn on I2C decode, and use the dropout trigger from Siglent&apos;s trigger list to fire when SDA stops toggling.</li>
          <li>Use the history buffer to step back through earlier triggers and see what the last good transaction was.</li>
          <li>Check whether the interrupt fired mid-transaction, a classic cause of a stuck bus.</li>
        </ol>
        <p className="text-muted leading-7">
          The DSO2D10 decodes I2C too, but its two channels are taken by SDA and SCL, leaving the interrupt and reset
          unseen. You can use its external trigger input on one of them, which helps time the capture but doesn&apos;t
          draw that line. For four-signal timing problems the Siglent finds the cause in fewer runs.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: measuring an active filter&apos;s cutoff</h2>
        <p className="text-muted leading-7 mb-4">
          Now a job that starts with a stimulus. An illustrative second-order low-pass filter for an audio project is
          designed for a 3.4 kHz cutoff. The DSO2D10 handles the full test alone: generator to the filter input and
          CH1, CH2 on the output, then step from 1 kHz to 10 kHz and note where the output falls to 0.707 of the
          input. At 2 Vpp in, that is about 1.41 Vpp out.
        </p>
        <p className="text-muted leading-7 mb-4">
          The SDS1104X-E can do the same measurement, and with Siglent&apos;s options it can do more: the USB AWG
          module adds a source, and Bode plot, which Siglent lists for its four-channel models, can sweep and draw the
          whole response curve. That route means buying an accessory, though, and Siglent&apos;s series page lists
          the SAG1021I generator without spelling out which models take it, so confirm compatibility first. Out of
          the box, only the Hantek can run this test without a second instrument.
        </p>
        <KeyIdea title="Built-in now or add-on later">
          The Hantek&apos;s generator is part of the purchase. The Siglent treats generation as an upgrade on a
          four-channel scope. If you need a source on day one and two channels are enough, the Hantek is the
          simpler buy; if you need four channels on day one, the Siglent with an optional AWG gets you both, at a
          higher total cost.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: hum and crackle in a guitar amp&apos;s preamp</h2>
        <p className="text-muted leading-7 mb-4">
          Crackle that appears once every few seconds is a capture-rate problem. With persistence on, a scope that
          redraws more often paints a rare spike sooner. Siglent lists 100,000 wfm/s for the SDS1104X-E; Hantek
          doesn&apos;t publish a figure for the DSO2D10, so we can&apos;t claim parity. The Siglent&apos;s 500 µV/div
          scale also helps on a quiet preamp stage, where the Hantek bottoms out at 2 mV/div. For the method, see{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" className={link}>
            using persistence to find intermittent glitches
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Bench task", "Better fit", "Deciding spec"]}
          rows={[
            ["I2C or SPI sensor plus interrupt and reset", "Siglent SDS1104X-E", "Four inputs at 500 MSa/s each"],
            ["Filter, amplifier or sensor-input testing", "Hantek DSO2D10", "Built-in source, no add-on needed"],
            ["Rare crackle or glitch with persistence", "Siglent SDS1104X-E", "100,000 wfm/s published"],
            ["Quiet preamp or sensor signals", "Siglent SDS1104X-E", "500 µV/div vs 2 mV/div"],
            ["Faking a sensor for firmware development", "Hantek DSO2D10", "Square and arbitrary outputs to 10 MHz"],
            ["Later adding 16 logic channels", "Siglent SDS1104X-E", "MSO option for four-channel models"],
            ["Smaller power draw on a shared outlet", "Hantek DSO2D10", "Under 30 W vs 50 W max"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want the Hantek without its generator, see{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" className={link}>
            DSO2C10 vs DSO2D10
          </Link>
          . For four channels with a two-output generator built in, the{" "}
          <Link href="/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" className={link}>
            DS1104Z-S Plus vs SDS1104X-E
          </Link>{" "}
          page compares that route. Both scopes have full write-ups: the{" "}
          <Link href="/oscilloscopes/hantek-dso2d10-review" className={link}>
            DSO2D10 review
          </Link>{" "}
          and the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            SDS1104X-E review
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Valve amps and mains-powered scopes">
            Both scopes run from the mains, so their probe grounds connect to earth. A valve amplifier&apos;s supply
            rails can sit at several hundred volts and its chassis may not be where you expect ground to be. Probe
            only with the amp unplugged and its capacitors discharged unless you know the circuit, keep the probe
            ground on signal ground, and use a differential probe or a qualified amp technician for anything near the
            power section.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Same speed, different benches. Buy the Siglent SDS1104X-E if you need to see three or four signals together, catch rare events with a fast update rate or work at sub-millivolt scales; it is also the one our owner has tested. Buy the Hantek DSO2D10 if most of your tests begin with a signal you supply and two channels are enough, since its built-in generator saves a second instrument.",
  faqs: [
    {
      question: "If both are 100 MHz, will they show a fast signal the same way?",
      answer:
        "Close to it. Both are rated 100 MHz and both give each active channel 500 MSa/s with every input on, so a single fast edge should look broadly similar. Differences come from memory, update rate and probe setup rather than bandwidth. Hantek quotes a 3.5 ns rise time at the BNC; our Siglent sources don't state one for the SDS1104X-E.",
    },
    {
      question: "Can I add a signal generator to the SDS1104X-E?",
      answer:
        "Siglent offers a USB arbitrary waveform generator module for its SDS1000X-E four-channel models, and lists Bode plot for them too. Siglent's series page shows the SAG1021I as an accessory without splitting it by model, so check compatibility with Siglent before buying. The DSO2D10's generator is already built in.",
    },
    {
      question: "Does the DSO2D10's high-res mode beat the SDS1104X-E's 8 bits?",
      answer:
        "For slow signals it can show finer steps, since Hantek lists the mode at up to 12 bits. Modes like this generally combine samples to gain resolution, so they suit low-frequency work. The SDS1104X-E has no equivalent in our sources but goes to 500 µV/div, a finer scale than the Hantek's 2 mV/div, which helps on small signals in a different way.",
    },
    {
      question: "Which uses less power on the bench?",
      answer:
        "Hantek lists the DSO2D10 at under 30 W, and Siglent lists the SDS1104X-E at 50 W maximum from 100 to 240 V AC. Neither runs from batteries in our sources. The difference rarely matters on a home bench, but it can on a shared power strip or a small inverter in a van or workshop.",
    },
    {
      question: "Which is the safer first scope for someone learning electronics?",
      answer:
        "The SDS1104X-E, for most learners: four channels cover more lessons, it carries our Hands-on Tested badge, and Siglent's interface is well regarded. The DSO2D10 suits a learner whose course or projects are analog-heavy, such as filters and amplifiers, because the built-in generator lets them run those experiments without buying anything else.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Hantek DSO2C10 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" },
    { label: "Rigol DS1104Z-S Plus vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1054Z vs Hantek DSO2D10", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
  ],
};

export default function HantekDso2d10VsSiglentSds1104xePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
