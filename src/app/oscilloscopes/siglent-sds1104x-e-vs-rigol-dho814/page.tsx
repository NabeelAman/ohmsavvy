import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS1104X-E per https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/
// (checked 2026-11-07): 100 MHz, 4 channels, 1 GSa/s, 7 Mpts/ch (14 Mpts/ch interleaved), 100,000 wfm/s normal and
// 400,000 wfm/s sequence, 7-inch 800 x 480 TFT-LCD, 500 uV/div to 10 V/div, free IIC/SPI/UART/RS232/CAN/LIN trigger and
// decode, 80,000-frame history, 1 Mpt FFT, optional 16-channel MSO, Bode plot driving an external Siglent SDG/SAG
// generator and web-browser control on 4-channel models. 500 MSa/s with all four channels on per Siglent's application
// note https://siglentna.com/application-note/differences_xe_vs_xu/ (checked 2026-11-07). 8-bit resolution and
// 100-240 V AC, 50 W max per Siglent's SDS1000X-E data sheet https://siglentna.com/download/22005/ (as cited on
// /oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e, checked 2026-10-24); no HDMI in its I/O list (same page).
// Rise time not on the series page; the 0.35 / bandwidth estimate is labeled as an estimate.
// Rigol DHO814 per Rigol's DHO800 data sheet,
// https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf
// (checked 2026-11-07): 100 MHz, 3.5 ns typical, 12-bit, 1.25 GSa/s / 625 MSa/s / 312.5 MSa/s, 25 / 10 / 5 Mpts,
// 30,000 wfms/s vector and 1,000,000 UltraAcquire, 500 uV/div to 10 V/div, decode Parallel/RS232-UART/I2C/SPI/CAN,
// 7-inch 1024 x 600 touchscreen, HDMI, USB-C 15 V 3 A, 1.78 kg; no digital channels or generator control.
// Amazon: SDS1104X-E B0771N1ZF9 and DHO814 B0H1HVQRBF in stock at ZIP 10001 (checked 2026-11-08).
// SDS1104X-E is owner-tested (handsOnTested); no measurements from that unit are published here.
// Quantization steps below are arithmetic (8 divisions x V/div / 2^bits), not measurements.

const path = "/oscilloscopes/siglent-sds1104x-e-vs-rigol-dho814";
const sds = picks.find((p) => p.name === "Siglent SDS1104X-E")!;
const dho814 = picks.find((p) => p.name === "Rigol DHO814")!;

export const metadata = buildMetadata({
  title: "Siglent SDS1104X-E vs Rigol DHO814: 8 or 12-bit",
  description:
    "Siglent SDS1104X-E vs Rigol DHO814: 500 MSa/s on four channels and a logic option against 12-bit detail on a USB-C touchscreen. Worked switching and SPI cases.",
  path: "/oscilloscopes/siglent-sds1104x-e-vs-rigol-dho814",
  image: sds.image,
});

const link = "text-accent hover:underline";

/**
 * Quantization at 2 V/div, the scale a 12 V switching edge forces: 16 V full screen over 256 levels (8-bit) against
 * 4,096 levels (12-bit). An illustrative 150 mV ring after the edge spans about 2 steps against about 38.
 */
function SwitchNodeStepDiagram() {
  const coarse = [0, 0, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
  const pts = (scale: number, yBase: number, arr: number[]) =>
    `M40 ${yBase - arr[0] * scale} ` +
    arr.map((v, i) => `V${yBase - v * scale} H${40 + (i + 1) * 18}`).join(" ");
  return (
    <svg
      viewBox="0 0 400 230"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: a 12 V switching edge viewed at 2 V per division. On the 8-bit SDS1104X-E each step is 62.5 mV, so a 150 mV ring after the edge shows as one or two flat steps; on the 12-bit DHO814 each step is about 3.9 mV, so the same ring is drawn as a smooth decaying wiggle."
    >
      <text x="40" y="18" fontSize="10" fontWeight="700" className="fill-foreground">8-bit at 2 V/div: 16 V ÷ 256 = 62.5 mV per step</text>
      <path d={pts(10, 100, coarse)} className="fill-none stroke-muted" strokeWidth="1.8" />
      <text x="370" y="40" fontSize="8.5" textAnchor="end" className="fill-muted">ring hidden in 2 steps</text>
      <text x="40" y="130" fontSize="10" fontWeight="700" className="fill-foreground">12-bit at 2 V/div: 16 V ÷ 4,096 ≈ 3.9 mV per step</text>
      <path
        d="M40 210 H76 V150 q6 -8 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 H364"
        className="fill-none stroke-accent"
        strokeWidth="1.8"
      />
      <text x="370" y="144" fontSize="8.5" textAnchor="end" className="fill-accent">ring drawn in about 38 steps</text>
      <text x="200" y="226" fontSize="8.5" textAnchor="middle" className="fill-muted">Illustrative 150 mV ring on a 12 V edge; arithmetic, not a capture</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS1104X-E vs Rigol DHO814: Speed or Resolution?",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "For mixed-signal embedded work, where four fast lines and maybe a logic analyzer matter, buy the Siglent SDS1104X-E: it keeps 500 MSa/s on every channel and has a 16-channel MSO option. For power electronics, where small ringing and ripple ride on 12 V or 24 V edges, buy the Rigol DHO814, whose 12-bit converter draws 16 times finer steps at the same 100 MHz bandwidth.",
  a: {
    pick: sds,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "You probe SPI or parallel lines on all four channels and want 500 MSa/s each, not 312.5",
      "You expect to add 16 logic inputs later through Siglent's MSO option",
      "You own or plan to buy a Siglent SDG generator and want on-screen Bode plots",
      "You need LIN decode as well as CAN, I2C, SPI and UART",
    ],
  },
  b: {
    pick: dho814,
    imageAlt: "Rigol DHO814 four-channel 100 MHz 12-bit touchscreen oscilloscope, front panel",
    chooseIf: [
      "You debug buck, boost or motor-drive stages and need to see ringing on the switch node",
      "You want to mirror the screen on a monitor over HDMI for a class or a video",
      "Your bench moves: 1.78 kg and USB-C power at 15 V, 3 A",
      "You capture long single-channel events and want 25 Mpts rather than 14 Mpts",
    ],
  },
  extraSpecs: [
    { label: "Vertical resolution", a: "8-bit (256 levels)", b: "12-bit (4,096 levels)" },
    { label: "Sample rate, 1 / 4 channels", a: "1 GSa/s / 500 MSa/s", b: "1.25 GSa/s / 312.5 MSa/s" },
    { label: "Memory", a: "7 Mpts/ch; 14 Mpts/ch interleaved", b: "25 / 10 / 5 Mpts (1 / 2 / 4 ch)" },
    { label: "Waveform rate", a: "100,000 wfm/s; 400,000 sequence", b: "30,000 wfms/s vector; 1,000,000 UltraAcquire" },
    { label: "Rise time", a: "About 3.5 ns (0.35 ÷ BW estimate)", b: "3.5 ns typical (Rigol)" },
    { label: "Most sensitive scale", a: "500 µV/div", b: "500 µV/div" },
    { label: "Display", a: "7-inch 800 × 480, buttons and knobs", b: "7-inch 1024 × 600 touchscreen" },
    { label: "Standard decode", a: "I2C, SPI, UART, RS232, CAN, LIN", b: "Parallel, RS232/UART, I2C, SPI, CAN" },
    { label: "Logic channels", a: "16-channel MSO option", b: "None listed" },
    { label: "Bode plot", a: "Yes, driving an external Siglent generator", b: "Not listed" },
    { label: "Video out", a: "None listed", b: "HDMI" },
    { label: "Power / weight", a: "100–240 V AC, 50 W max / not stated in our sources", b: "USB-C 15 V 3 A, 45 W max / 1.78 kg" },
  ],
  differences: [
    "Converter: 8-bit on the SDS1104X-E against 12-bit on the DHO814. At 2 V/div that is a 62.5 mV step against about 3.9 mV.",
    "Four channels on: 500 MSa/s each on the Siglent, 312.5 MSa/s each on the Rigol. With one channel the Rigol leads, 1.25 GSa/s against 1 GSa/s.",
    "Memory: up to 25 Mpts on the Rigol with one channel, 5 Mpts each with four; the Siglent holds 7 Mpts per channel, 14 Mpts interleaved.",
    "Live update rate: 100,000 wfm/s on the Siglent against 30,000 wfms/s in the Rigol's vector mode; special capture modes list 400,000 (sequence) and 1,000,000 (UltraAcquire).",
    "Expansion: only the Siglent offers a 16-channel logic option and Bode plot control of an external generator.",
    "Identical: 100 MHz bandwidth, a rise time around 3.5 ns, a 500 µV/div most sensitive scale and four analog channels.",
    "The SDS1104X-E carries our Hands-on Tested badge; the DHO814 assessment is desk research against Rigol's data sheet.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two benches, two answers</h2>
        <p className="text-muted leading-7 mb-4">
          Bandwidth and rise time are a tie, so neither scope sees faster edges than the other. What differs is how
          each spends its acquisition budget. Siglent splits two converters across the channel pairs, which keeps
          the per-channel rate high when all four inputs are busy. Rigol spends its budget on 12-bit depth and a
          bigger memory, and shares 1.25 GSa/s across however many channels you switch on.
        </p>
        <p className="text-muted leading-7 mb-4">
          That maps neatly onto two kinds of bench. A firmware or robotics bench probes clocks, chip selects and
          data lines, and cares about timing. A power bench probes gate drives, switch nodes and output rails, and
          cares about small detail on big swings.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Time between samples with four channels running: shorter is finer timing.</>}>
            <BarChart
              items={[
                { label: "Rigol DHO814 (312.5 MSa/s)", value: 3.2, display: "3.2 ns" },
                { label: "Siglent SDS1104X-E (500 MSa/s)", value: 2, display: "2.0 ns", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Smallest voltage step at 2 V/div (16 V full screen), log scale: smaller is finer detail.</>}>
            <BarChart
              log
              items={[
                { label: "Siglent SDS1104X-E (8-bit)", value: 62.5, display: "62.5 mV" },
                { label: "Rigol DHO814 (12-bit)", value: 3.9, display: "3.9 mV", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: ringing on a 12 V buck converter switch node</h2>
        <p className="text-muted leading-7 mb-4">
          To see the whole edge of a 12 V switch node you need about 2 V/div, which puts 16 V across the eight
          vertical divisions. Now divide by the converter&apos;s levels. The SDS1104X-E has 256, so each step is
          16 V ÷ 256 = 62.5 mV. The DHO814 has 4,096, so each step is about 3.9 mV.
        </p>
        <p className="text-muted leading-7 mb-4">
          Suppose the edge rings by 150 mV before settling (an illustrative figure). On the Siglent that ring
          occupies two steps and looks like a flat shelf. On the Rigol it spans about 38 steps and you can count the
          cycles, read the ring frequency with cursors and judge whether a snubber is helping. You can&apos;t fix
          this on the 8-bit scope by zooming in vertically, because the edge you also need to see would leave the
          screen.
        </p>
        <Figure caption={<>The same 150 mV ring at 2 V/div: a shelf on 8 bits, a decaying wiggle on 12 bits. Arithmetic, not a capture.</>}>
          <SwitchNodeStepDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Our walkthrough on{" "}
          <Link href="/oscilloscopes/how-to-measure-ringing-on-a-mosfet-gate-signal-with-an-oscilloscope" className={link}>
            measuring ringing on a MOSFET gate
          </Link>{" "}
          covers probe grounding for this job, which matters as much as the converter.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: a four-wire SPI bus to a display</h2>
        <p className="text-muted leading-7 mb-4">
          Put SCLK, MOSI, MISO and CS on the four channels. With an illustrative 10 MHz clock the period is 100 ns.
          The SDS1104X-E samples every 2 ns, about 50 points per clock cycle; the DHO814 samples every 3.2 ns, about
          31 points. Both decode SPI as standard and both draw the bus cleanly at this speed.
        </p>
        <p className="text-muted leading-7 mb-4">
          The gap opens when you want to measure setup and hold time between MOSI and the clock edge. Your
          timing resolution is roughly one sample interval, so the Siglent places an edge to within about 2 ns and
          the Rigol to within about 3.2 ns. At a 25 MHz clock (40 ns period) that difference starts to eat into the
          margins you are checking. Add a fifth or sixth line, such as an interrupt and a reset, and only the
          Siglent can follow, through its optional 16-channel MSO.
        </p>
        <KeyIdea title="Nyquist is met on both; edge placement is not equal">
          312.5 MSa/s is still more than three times 100 MHz, so the DHO814 doesn&apos;t alias inside its bandwidth.
          The difference is how precisely each scope places an edge in time, and that favors the shorter sample
          interval. See{" "}
          <Link href="/oscilloscopes/oscilloscope-sample-rate-explained" className={link}>
            sample rate explained
          </Link>{" "}
          for the reconstruction details.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: four rails during power-up</h2>
        <p className="text-muted leading-7 mb-4">
          Watching 12 V, 5 V, 3.3 V and 1.8 V rails come up in order is a classic four-channel job. Memory decides
          how long you can record at full rate. The DHO814 holds 5 Mpts per channel at 312.5 MSa/s, a 16 ms window.
          The SDS1104X-E holds 7 Mpts at 500 MSa/s, a 14 ms window. Most power-up sequences take longer than that,
          so both scopes will lower their sample rate on a slower time base, and both remain far above what a
          millisecond-scale ramp needs. Here the deciding factor is the 12-bit trace: small overshoot on the 1.8 V
          rail is clearer on the Rigol while the 12 V rail stays on screen.
        </p>
        <Callout title="Probing a supply that plugs into the wall">
          The SDS1104X-E is mains-powered and its probe grounds are tied to earth; treat the DHO814 the same way, since its
          ground can reach earth through the USB-C supply. On the low-voltage output side of an isolated adapter that is fine. Never clip a ground
          lead anywhere on the primary side of an offline supply: use a differential probe, and leave repairs inside
          mains equipment to a qualified technician.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your bench", "Pick", "Deciding spec"]}
          rows={[
            ["Buck, boost or class-D switching stages", "Rigol DHO814", "3.9 mV steps at 2 V/div against 62.5 mV"],
            ["SPI, parallel or GPIO timing on four lines", "Siglent SDS1104X-E", "2 ns sample spacing with four on, against 3.2 ns"],
            ["More than four digital lines at once", "Siglent SDS1104X-E", "Optional 16-channel MSO; Rigol lists none"],
            ["Filter or amplifier frequency response", "Siglent SDS1104X-E", "Bode plot with an external Siglent generator"],
            ["Teaching or recording with a big screen", "Rigol DHO814", "HDMI output and a 1024 × 600 touchscreen"],
            ["Car body electronics on LIN", "Siglent SDS1104X-E", "LIN decode is on its list, not on Rigol's"],
            ["Long single-channel captures", "Rigol DHO814", "25 Mpts against 14 Mpts interleaved"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The SDS1104X-E is the scope here with our Hands-on Tested badge; this page quotes only Siglent&apos;s and
          Rigol&apos;s published figures, not bench results. Read the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            Siglent SDS1104X-E review
          </Link>{" "}
          for the full write-up. If you like the DHO814 but want logic inputs, see{" "}
          <Link href="/oscilloscopes/rigol-dho814-vs-rigol-dho914" className={link}>
            Rigol DHO814 vs DHO914
          </Link>
          ; for Siglent&apos;s own 12-bit answer, see{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" className={link}>
            SDS814X HD vs SDS1104X-E
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "The Siglent SDS1104X-E suits a mixed-signal bench: 500 MSa/s on all four channels, LIN and CAN decode, Bode plot and a 16-channel logic option. The Rigol DHO814 suits a power-electronics bench: its 12-bit converter shows ringing and ripple on large edges in 16 times finer steps, with 25 Mpts, HDMI and USB-C power.",
  chooseNeitherIf:
    "You need more than 100 MHz. Both top out there; for faster clocks and edges look at a 200 MHz or 250 MHz model such as the Rigol DHO924S.",
  faqs: [
    {
      question: "Which is better for switching power supply work?",
      answer:
        "The Rigol DHO814 on paper. Switching work means viewing a large edge and small detail together, and its 12-bit converter gives about 3.9 mV steps at 2 V/div against 62.5 mV on the 8-bit Siglent. Bandwidth is the same 100 MHz on both. The Siglent still helps if you also need Bode plots of the control loop with a Siglent generator.",
    },
    {
      question: "Does the DHO814's 1,000,000 wfm/s beat the SDS1104X-E's 100,000?",
      answer:
        "Not like for like. Rigol's 1,000,000 figure is for its UltraAcquire mode, and Siglent's nearest equivalent is 400,000 in sequence mode; both are special capture modes. For the ordinary live display the numbers are 30,000 wfms/s on the Rigol and 100,000 wfm/s on the Siglent. So the Siglent is faster in everyday viewing and the Rigol faster in its special capture mode.",
    },
    {
      question: "Can I connect either scope to an external monitor?",
      answer:
        "The DHO814 has an HDMI output in Rigol's data sheet, so you can mirror its screen on a monitor or projector. Siglent's SDS1000X-E data sheet lists no HDMI port; it offers USB and LAN, and the four-channel models support web-browser control, which can show the screen on a computer over the network instead.",
    },
    {
      question: "Will 312.5 MSa/s per channel cause aliasing on a 100 MHz signal?",
      answer:
        "No. The Nyquist limit at 312.5 MSa/s is about 156 MHz, above the DHO814's 100 MHz bandwidth, so in-band signals don't alias. You get roughly three samples per cycle at 100 MHz and rely on sin(x)/x interpolation to draw the sine. The cost is coarser edge timing compared with the Siglent's 500 MSa/s, not false frequencies.",
    },
    {
      question: "Which is the better choice for an electrical engineering student?",
      answer:
        "It depends on the coursework. Circuits and power electronics labs favor the DHO814's 12-bit detail, touchscreen and HDMI for sharing results. Digital design and embedded systems courses favor the SDS1104X-E's four fast channels, broader decode list and logic option. Both cover the 100 MHz signals typical of student projects, and both have standard serial decode.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Rigol DHO814 vs Rigol DHO914", href: "/oscilloscopes/rigol-dho814-vs-rigol-dho914" },
    { label: "Siglent SDS814X HD vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS814X HD vs Rigol DHO814", href: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814" },
    { label: "Best oscilloscopes for power supply testing", href: "/oscilloscopes/best-oscilloscopes-for-power-supply-testing" },
    { label: "Oscilloscope bandwidth for switching power supplies", href: "/oscilloscopes/oscilloscope-bandwidth-for-switching-power-supplies" },
    { label: "Oscilloscope sample rate explained", href: "/oscilloscopes/oscilloscope-sample-rate-explained" },
  ],
};

export default function SiglentSds1104xEVsRigolDho814Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
