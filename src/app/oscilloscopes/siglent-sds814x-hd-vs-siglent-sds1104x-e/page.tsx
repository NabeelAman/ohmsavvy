import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS814X HD per Siglent's SDS800X HD data sheet, https://siglentna.com/download/42432/, and
// https://siglentna.com/digital-oscilloscopes/sds800x-hd-digital-storage-oscilloscope/ (both checked 2026-11-07):
// 100 MHz, 4 channels, 12-bit ADC, ENOB 8.4-bit typical (24.99 MHz input, 20 mV/div, 50 ohm), noise floor 70 uVrms
// typical at 1 mV/div full bandwidth, 2 GSa/s one channel / 1 GSa/s two / 500 MSa/s four, 50 / 25 / 10 Mpts per
// channel, 80,000 wfm/s normal and 500,000 wfm/s sequence (70 and 100 MHz models), 3.5 ns typical rise time,
// 0.5 mV/div to 10 V/div, 7-inch 1024 x 600 capacitive touchscreen, standard I2C/SPI/UART/CAN/LIN trigger and decode,
// 2 Mpts FFT, 80,000-frame history, Bode plot, optional 16 digital channels (SLA1016), optional 25 MHz USB AWG
// (SAG1021I), 100-240 Vrms, 80 W max, 312 x 151 x 132.6 mm, 2.6 kg net, PP510 probe per channel.
// Siglent SDS1104X-E per https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/
// (checked 2026-11-07): 100 MHz, 4 channels, 1 GSa/s, 7 Mpts/ch (14 Mpts/ch interleaved), 100,000 wfm/s normal and
// 400,000 sequence, 7-inch 800 x 480, 500 uV/div to 10 V/div, free IIC/SPI/UART/RS232/CAN/LIN decode, 1 Mpt FFT,
// 80,000-frame history, optional 16-channel MSO, Bode plot controlling an external SDG/SAG generator, PP510 probes.
// Channel-pair memory rules and 500 MSa/s with four channels per https://siglentna.com/application-note/differences_xe_vs_xu/
// (checked 2026-11-07). 8-bit resolution and 100-240 V AC, 50 W max per Siglent's SDS1000X-E data sheet
// https://siglentna.com/download/22005/ (as cited on /oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e).
// Amazon: SDS814X HD B0CZJSPQCB and SDS1104X-E B0771N1ZF9 in stock at ZIP 10001 (checked 2026-11-08).
// SDS1104X-E is owner-tested (handsOnTested); no measurements from that unit are published here.

const path = "/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e";
const hd = picks.find((p) => p.name === "Siglent SDS814X HD")!;
const xe = picks.find((p) => p.name === "Siglent SDS1104X-E")!;

export const metadata = buildMetadata({
  title: "Siglent SDS814X HD vs SDS1104X-E: 12 or 8-bit",
  description:
    "Siglent SDS814X HD vs SDS1104X-E: Siglent's 12-bit touchscreen model against its proven 8-bit four-channel scope. Memory, sample rate and ENOB, with a verdict.",
  path: "/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e",
  image: hd.image,
});

const link = "text-accent hover:underline";

/** How each scope's memory per channel depends on which channels are on. */
function MemoryMapDiagram() {
  const rows = [
    { y: 60, label: "CH1 only", xe: "14 Mpts", hd: "50 Mpts" },
    { y: 88, label: "CH1 + CH3", xe: "14 Mpts each", hd: "25 Mpts each" },
    { y: 116, label: "CH1 + CH2", xe: "7 Mpts each", hd: "25 Mpts each" },
    { y: 144, label: "All four", xe: "7 Mpts each", hd: "10 Mpts each" },
  ];
  return (
    <svg
      viewBox="0 0 400 190"
      className="w-full h-auto"
      role="img"
      aria-label="Siglent SDS814X HD vs SDS1104X-E memory map: the SDS1104X-E has two memory modules, one per channel pair, so CH1 plus CH3 keeps 14 Mpts each while CH1 plus CH2 drops to 7 Mpts each; the SDS814X HD simply gives 50, 25 or 10 Mpts per channel with one, two or four channels on."
    >
      <text x="20" y="22" fontSize="9.5" fontWeight="700" className="fill-foreground">Channels on</text>
      <text x="200" y="22" fontSize="9.5" fontWeight="700" textAnchor="middle" className="fill-foreground">SDS1104X-E</text>
      <text x="325" y="22" fontSize="9.5" fontWeight="700" textAnchor="middle" className="fill-accent">SDS814X HD</text>
      <text x="200" y="36" fontSize="8" textAnchor="middle" className="fill-muted">pairs: CH1/CH2 and CH3/CH4</text>
      {rows.map((r) => (
        <g key={r.label}>
          <rect x="15" y={r.y - 14} width="370" height="22" rx="3" className="fill-surface stroke-border" strokeWidth="1" />
          <text x="22" y={r.y + 1} fontSize="9" className="fill-foreground">{r.label}</text>
          <text x="200" y={r.y + 1} fontSize="9" textAnchor="middle" className="fill-foreground">{r.xe}</text>
          <text x="325" y={r.y + 1} fontSize="9" textAnchor="middle" className="fill-accent">{r.hd}</text>
        </g>
      ))}
      <text x="200" y="178" fontSize="8.5" textAnchor="middle" className="fill-muted">Spread probes across pairs on the SDS1104X-E to keep 14 Mpts</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS814X HD vs SDS1104X-E: Is 12-bit Worth the Step?",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "Step up to the SDS814X HD if you work at volts-per-division settings of a few millivolts and above with small detail you need to see, or capture long single events: its 12-bit converter and up to 50 Mpts change what those jobs show. Stay with the SDS1104X-E if your work is four-channel digital timing, where both scopes run 500 MSa/s per channel and the X-E updates the screen faster. Same maker, same probes, same 100 MHz.",
  a: {
    pick: hd,
    imageAlt: "Siglent SDS814X HD four-channel 100 MHz 12-bit touchscreen oscilloscope",
    chooseIf: [
      "You read detail at 10 mV/div to 1 V/div, where 8-bit steps grow larger than the HD's published noise",
      "You record one-off events such as brownouts, and want 25 ms at 2 GSa/s rather than 14 ms at 1 GSa/s",
      "You'd rather drag cursors and zoom on a 1024 × 600 touchscreen",
      "You might add the SLA1016 logic probe or the SAG1021I USB generator later",
    ],
  },
  b: {
    pick: xe,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "Your work is clocks, chip selects and serial buses, where 8 bits shows every edge",
      "You watch for glitches with persistence and want 100,000 wfm/s rather than 80,000",
      "You like physical buttons and knobs for every function",
      "You want RS232 listed alongside UART in the decode menu, and the scope our owner has tested",
    ],
  },
  extraSpecs: [
    { label: "Converter resolution", a: "12-bit (ENOB 8.4-bit typical)", b: "8-bit" },
    { label: "Sample rate, 1 / 2 / 4 channels", a: "2 GSa/s / 1 GSa/s / 500 MSa/s", b: "1 GSa/s max; 500 MSa/s with all four on" },
    { label: "Memory per channel", a: "50 / 25 / 10 Mpts (1 / 2 / 4 ch)", b: "14 Mpts (one per pair) or 7 Mpts" },
    { label: "Waveform rate", a: "80,000 wfm/s; 500,000 sequence", b: "100,000 wfm/s; 400,000 sequence" },
    { label: "Noise floor", a: "70 µVrms typical at 1 mV/div", b: "Not stated in our sources" },
    { label: "Most sensitive scale", a: "0.5 mV/div", b: "500 µV/div" },
    { label: "Display", a: "7-inch 1024 × 600 touchscreen", b: "7-inch 800 × 480, buttons" },
    { label: "FFT", a: "2 Mpts", b: "1 Mpt" },
    { label: "Standard decode", a: "I2C, SPI, UART, CAN, LIN", b: "I2C, SPI, UART, RS232, CAN, LIN" },
    { label: "Options", a: "16-ch logic (SLA1016), USB AWG (SAG1021I), power analysis", b: "16-ch MSO, Bode with Siglent SDG/SAG generator" },
    { label: "Power", a: "100–240 V AC, 80 W max; 2.6 kg", b: "100–240 V AC, 50 W max" },
  ],
  differences: [
    "Resolution: 12-bit on the SDS814X HD against 8-bit. Siglent publishes an ENOB of 8.4 bits typical for the HD at a 24.99 MHz test signal, the honest measure of how much of the 12 bits survives at speed.",
    "Single-channel sample rate doubles to 2 GSa/s on the HD. With four channels on, both run at 500 MSa/s per channel.",
    "Memory: up to 50 Mpts on one channel and 10 Mpts each with four on, against 14 Mpts and 7 Mpts on the SDS1104X-E.",
    "Normal-mode update rate favors the SDS1104X-E: 100,000 wfm/s against 80,000. In sequence mode the HD leads, 500,000 against 400,000.",
    "Display: a 1024 × 600 capacitive touchscreen on the HD against an 800 × 480 button-driven screen on the X-E, both 7-inch.",
    "Shared: 100 MHz, PP510 probes, 80,000-frame history, a 16-channel logic option, Bode plot and standard serial decode.",
    "The SDS1104X-E carries our Hands-on Tested badge; the SDS814X HD assessment is desk research against Siglent's data sheet.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Where 12 bits pays off, scale by scale</h2>
        <p className="text-muted leading-7 mb-4">
          A 12-bit label doesn&apos;t help equally at every setting. Each converter splits eight vertical divisions
          into 256 or 4,096 levels, so the step size depends on the volts-per-division you choose. What decides
          whether the finer step is visible is noise. Siglent publishes one yardstick for the HD: 70 µVrms typical
          at 1 mV/div and full bandwidth. The table uses that figure as a reference point. It is not a noise
          figure for the X-E, which Siglent doesn&apos;t state in the sources we used.
        </p>
        <DataTable
          head={["Scale", "8-bit step (SDS1104X-E)", "12-bit step (SDS814X HD)", "What it means"]}
          rows={[
            ["1 mV/div", "about 31 µV", "about 2 µV", "Both steps sit below 70 µVrms of noise: little visible gain"],
            ["10 mV/div", "about 0.31 mV", "about 20 µV", "The 8-bit step is now larger than the noise: 12 bits starts to show"],
            ["100 mV/div", "about 3.1 mV", "about 0.2 mV", "Clear gain for ripple or ringing on a few-volt signal"],
            ["1 V/div", "about 31 mV", "about 2 mV", "Large gain for small detail on 5-24 V signals"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The pattern is the useful part. At the most sensitive ranges both scopes are limited by noise rather than
          by bits, so a tiny isolated signal doesn&apos;t justify the HD on its own. As soon as the scale is set by
          something larger, such as a supply rail, a motor voltage or an audio waveform at line level, the 8-bit
          step grows past the noise and the HD draws detail the X-E rounds away. Steps here are arithmetic
          (8 × V/div ÷ 2<sup>n</sup>), not measurements.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Figure caption={<>Step size at 100 mV/div, log scale: about 16 times finer on the HD.</>}>
            <BarChart
              log
              items={[
                { label: "SDS1104X-E (8-bit)", value: 3.1, display: "3.1 mV" },
                { label: "SDS814X HD (12-bit)", value: 0.2, display: "0.2 mV", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Full-rate record on one channel: memory ÷ sample rate.</>}>
            <BarChart
              items={[
                { label: "SDS814X HD (50 Mpts, 2 GSa/s)", value: 25, display: "25 ms", highlight: true },
                { label: "SDS1104X-E (14 Mpts, 1 GSa/s)", value: 14, display: "14 ms" },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs, two winners and a tie</h2>
        <h3 className="text-lg font-semibold mb-2">A brownout on a 5 V rail: the HD</h3>
        <p className="text-muted leading-7 mb-4">
          A board resets when a motor starts. You put one probe on the 5 V rail at 1 V/div and trigger on a dip.
          On the HD each step is about 2 mV, so a 50 mV sag (illustrative) spans some 25 steps and its shape is
          clear; on the X-E each step is about 31 mV and the same sag is one or two steps. The HD also holds
          25 ms at its full 2 GSa/s on one channel against 14 ms at 1 GSa/s, so more of the motor&apos;s inrush fits
          in one capture.
        </p>
        <h3 className="text-lg font-semibold mb-2">An SPI flash read on four channels: the X-E, narrowly</h3>
        <p className="text-muted leading-7 mb-4">
          With clock, chip select, MOSI and MISO connected, both scopes sample at 500 MSa/s per channel, so edge
          placement is identical. Both decode SPI as standard. The X-E updates at up to 100,000 waveforms a second
          against the HD&apos;s 80,000, which helps when you watch with persistence for a rare corrupt byte. The
          HD&apos;s 10 Mpts per channel against 7 Mpts is a small offset. For pure timing work the X-E is all you need.
        </p>
        <h3 className="text-lg font-semibold mb-2">A filter&apos;s frequency response: a tie</h3>
        <p className="text-muted leading-7 mb-4">
          Both list Bode plot. The X-E drives an external Siglent SDG or SAG generator; the HD lists the optional
          SAG1021I USB generator. Either way you get a gain and phase plot without tabulating readings by hand.
        </p>
        <Figure
          caption={
            <>
              Memory per channel by which channels are on. The X-E rewards spreading probes across its two channel
              pairs; the HD only cares how many are on.
            </>
          }
        >
          <MemoryMapDiagram />
        </Figure>
        <div className="mt-4">
          <KeyIdea title="An X-E habit that the HD doesn't need">
            On the SDS1104X-E, Siglent&apos;s application note ties memory to channel pairs: CH1 with CH3 keeps
            14 Mpts each, while CH1 with CH2 drops to 7 Mpts. The HD gives 25 Mpts each to any two channels, so
            moving to it removes one thing to remember when you wire up probes.
          </KeyIdea>
        </div>
        <div className="mt-4">
          <Callout title="A brownout hunt can lead to the mains side">
            If the dip traces back to the supply itself, stop at its low-voltage output. Both scopes earth their probe
            grounds through the power cord, so a ground clip on the primary of an offline supply shorts it through
            the instrument. Use a differential probe there, and have a qualified technician repair anything wired to
            the building supply.
          </Callout>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Siglent SDS814X HD vs SDS1104X-E: which should you buy?</h2>
        <DataTable
          head={["Your situation", "Pick", "Deciding spec"]}
          rows={[
            ["Small detail on 5 V to 24 V rails", "Siglent SDS814X HD", "About 2 mV steps at 1 V/div against 31 mV"],
            ["One-shot captures of slow events", "Siglent SDS814X HD", "50 Mpts at 2 GSa/s on one channel"],
            ["Four-channel bus and timing work", "Siglent SDS1104X-E", "Same 500 MSa/s, faster normal update"],
            ["Persistence glitch hunting", "Siglent SDS1104X-E", "100,000 wfm/s against 80,000"],
            ["Tiny isolated signals at 1 mV/div", "Either", "Noise, not bits, limits both at this scale"],
            ["Filter and amplifier response", "Either", "Both list Bode plot with a Siglent generator"],
            ["You prefer knobs to a touchscreen", "Siglent SDS1104X-E", "Button-driven 800 × 480 interface"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The X-E is the scope our owner tested; this page uses Siglent&apos;s published figures only. Siglent also
          lists mouse and keyboard support and web control over LAN for the HD. For the HD against Rigol&apos;s
          12-bit models, see{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814" className={link}>
            SDS814X HD vs Rigol DHO814
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho924s" className={link}>
            SDS814X HD vs Rigol DHO924S
          </Link>
          ; the X-E on its own is in the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            Siglent SDS1104X-E review
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "The SDS814X HD earns its 12 bits where the scale is set by a large signal and the detail is small, and its 50 Mpts at 2 GSa/s suit one-shot captures. The SDS1104X-E matches it at 500 MSa/s with four channels on and updates faster, so for digital timing and bus work it remains the sensible Siglent, and it is the one our owner has tested.",
  chooseNeitherIf:
    "You need more than 100 MHz. Siglent's SDS824X HD and the SDS1204X-E are the 200 MHz models in each line; neither is compared here.",
  faqs: [
    {
      question: "Is the SDS814X HD a replacement for the SDS1104X-E?",
      answer:
        "Siglent sells both, and the SDS1104X-E was still in stock on Amazon when we checked. The HD is the newer design with 12 bits, deeper memory and a touchscreen. Siglent doesn't describe it as a replacement on the pages we used, so treat them as two current options at different price points.",
    },
    {
      question: "What does ENOB 8.4 bits mean for the SDS814X HD?",
      answer:
        "Effective number of bits measures how much real resolution survives noise and distortion. Siglent lists 8.4 bits typical with a 24.99 MHz input at 20 mV/div. On slower signals more of the 12 bits are usable, which is where the HD's detail advantage over an 8-bit scope shows most. Siglent doesn't publish an ENOB for the SDS1104X-E in the sources we used.",
    },
    {
      question: "Should I sell my SDS1104X-E to buy the SDS814X HD?",
      answer:
        "Only if your work has moved toward analog detail: supply rails, motor drives, sensors or audio at line level. For firmware and bus debugging the X-E already samples four channels at the same 500 MSa/s and updates faster. Since both use PP510 probes, some owners keep the X-E for digital work and add the HD for analog measurements rather than replacing one.",
    },
    {
      question: "Does the HD's 80,000 wfm/s make it worse at catching glitches?",
      answer:
        "Slightly, in normal mode: the X-E lists 100,000 waveforms a second, so it re-arms about 25% more often. In sequence mode the order flips, 500,000 on the HD against 400,000 on the X-E. Both keep an 80,000-frame history. If you trigger directly on the fault, as with a runt or pulse-width trigger, the difference rarely matters.",
    },
    {
      question: "Which one is better for a beginner?",
      answer:
        "Both are reasonable. The SDS1104X-E has more third-party learning material and a straightforward button layout. The SDS814X HD's touchscreen and larger memory are easier to grow into. If you expect to measure supplies, motors and sensors rather than just microcontroller pins, the HD's 12 bits will matter sooner than you think.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Siglent SDS814X HD vs Rigol DHO814", href: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814" },
    { label: "Siglent SDS814X HD vs Rigol DHO924S", href: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho924s" },
    { label: "Siglent SDS1104X-U vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-E vs Rigol DHO814", href: "/oscilloscopes/siglent-sds1104x-e-vs-rigol-dho814" },
    { label: "How to measure the amplitude of a noisy signal", href: "/oscilloscopes/how-to-measure-the-amplitude-of-a-noisy-signal-with-an-oscilloscope" },
  ],
};

export default function SiglentSds814xHdVsSiglentSds1104xEPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
