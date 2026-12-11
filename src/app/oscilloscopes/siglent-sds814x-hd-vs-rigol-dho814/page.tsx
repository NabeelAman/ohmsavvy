import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Siglent SDS814X HD: 100MHz, 4 channels, 12-bit, 2 GSa/s, 50 Mpts per channel, 7" 1024x600 capacitive touchscreen,
// 16 digital channels with optional SLA1016 probe. Per siglentna.com/digital-oscilloscopes/sds800x-hd-digital-
// storage-oscilloscope (checked 2026-10-25), matching this site's SDS814X HD Pick.
// Further SDS814X HD figures per Siglent's SDS800X HD data sheet, https://siglentna.com/download/42432/, as cited on
// /oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e (checked 2026-11-07): 3.5 ns typical rise, ENOB 8.4-bit
// typical, 70 uVrms typical noise floor at 1 mV/div, 2 GSa/s / 1 GSa/s / 500 MSa/s (1 / 2 / 4 channels), 50 / 25 / 10
// Mpts per channel, 80,000 wfm/s normal and 500,000 sequence, 0.5 mV/div to 10 V/div, standard I2C/SPI/UART/CAN/LIN
// trigger and decode, 2 Mpts FFT, Bode plot, optional SAG1021I USB AWG (1 channel, 25 MHz, isolated output),
// 100-240 Vrms 80 W max, 312 x 151 x 132.6 mm, 2.6 kg, PP510 probe per channel. HDMI not listed in the figures we used.
// Rigol DHO814: 100MHz, 4 channels, 12-bit, 1.25 GSa/s, 25 Mpts, up to 1 Mwfms/s (UltraAcquire), 7" 1024x600
// touchscreen. Matching this site's existing DHO814 Pick.
// Further DHO814 figures per Rigol's DHO800 data sheet, as cited on /oscilloscopes/siglent-sds1104x-e-vs-rigol-dho814
// (checked 2026-11-07): 3.5 ns typical rise, 1.25 GSa/s / 625 MSa/s / 312.5 MSa/s, 25 / 10 / 5 Mpts, 30,000 wfms/s
// vector and 1,000,000 UltraAcquire, 500 uV/div to 10 V/div, decode Parallel/RS232-UART/I2C/SPI/CAN, HDMI, USB-C 15 V
// 3 A (45 W max), 1.78 kg; no digital channels or generator control. Rigol's noise floor and ENOB are not in the figures
// we used. Record times below are arithmetic (memory / sample rate).

const path = "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814";

const sds814xhd = picks.find((p) => p.name === "Siglent SDS814X HD")!;
const dho814 = picks.find((p) => p.name === "Rigol DHO814")!;

export const metadata = buildMetadata({
  title: "Siglent SDS814X HD vs Rigol DHO814 Compared",
  description:
    "Siglent SDS814X HD vs Rigol DHO814: two 100 MHz 12-bit touchscreens. One is a fuller bench lab with Bode plot and logic, the other a 1.78 kg USB-C scope.",
  path: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814",
  image: sds814xhd.image,
});

const link = "text-accent hover:underline";

/**
 * Four-channel sample spacing on a 16 ns slice (500 MSa/s = 2 ns, 312.5 MSa/s = 3.2 ns), then the four-channel
 * full-rate record (memory per channel / sample rate).
 */
function FourChannelWindowDiagram() {
  const sdsDots = Array.from({ length: 9 }, (_, i) => 40 + 30 * i);
  const dhoDots = Array.from({ length: 6 }, (_, i) => 40 + 48 * i);
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram with all four channels on: over 16 nanoseconds the SDS814X HD takes a sample every 2 ns and the DHO814 every 3.2 ns; memory divided by sample rate gives a 20 ms full-rate record on the SDS814X HD and 16 ms on the DHO814"
    >
      <text x="40" y="22" fontSize="9.5" className="fill-accent">SDS814X HD, 4 ch: a sample every 2 ns (500 MSa/s)</text>
      <line x1="40" y1="38" x2="280" y2="38" className="stroke-border" strokeWidth="1" />
      {sdsDots.map((x) => (
        <circle key={x} cx={x} cy="38" r="4" className="fill-accent" />
      ))}
      <text x="40" y="62" fontSize="9.5" className="fill-foreground">DHO814, 4 ch: a sample every 3.2 ns (312.5 MSa/s)</text>
      <line x1="40" y1="78" x2="280" y2="78" className="stroke-border" strokeWidth="1" />
      {dhoDots.map((x) => (
        <circle key={x} cx={x} cy="78" r="4" className="fill-foreground" />
      ))}
      <line x1="40" y1="94" x2="280" y2="94" className="stroke-muted" strokeWidth="1" />
      {[0, 4, 8, 12, 16].map((ns, i) => (
        <g key={ns}>
          <line x1={40 + 60 * i} y1="91" x2={40 + 60 * i} y2="97" className="stroke-muted" strokeWidth="1" />
          <text x={40 + 60 * i} y="108" fontSize="8.5" textAnchor="middle" className="fill-muted">
            {ns === 16 ? "16 ns" : ns}
          </text>
        </g>
      ))}
      <text x="40" y="132" fontSize="9.5" fontWeight="700" className="fill-foreground">Four-channel full-rate record = memory ÷ rate</text>
      <text x="40" y="150" fontSize="9" className="fill-accent">10 Mpts ÷ 500 MSa/s = 20 ms</text>
      <rect x="40" y="155" width="240" height="10" rx="3" className="fill-accent" />
      <text x="40" y="181" fontSize="9" className="fill-foreground">5 Mpts ÷ 312.5 MSa/s = 16 ms</text>
      <rect x="40" y="186" width="192" height="10" rx="3" className="fill-muted" />
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS814X HD vs Rigol DHO814 for Electronics Labs",
  path,
  published: "2026-10-25",
  updated: "2026-12-11",
  intro:
    "If the scope will live on one bench and do everything there, buy the Siglent SDS814X HD: it samples faster with all four channels on, adds Bode plot, LIN decode and logic and generator options, and publishes its noise floor. If the scope moves between benches, sites or a classroom, buy the Rigol DHO814, which weighs 1.78 kg against 2.6 kg, runs from USB-C at 45 W max and has HDMI out. Both are 100 MHz, four-channel, 12-bit touchscreen scopes.",
  a: {
    pick: sds814xhd,
    imageAlt: "Siglent SDS814X HD four-channel 100 MHz 12-bit oscilloscope, front panel",
    chooseIf: [
      "You run all four channels and want 500 MSa/s and 10 Mpts each, against 312.5 MSa/s and 5 Mpts",
      "You plot filter or amplifier responses with Bode plot and may add the 25 MHz SAG1021I generator",
      "You need LIN decode for vehicle body electronics, or 16 logic inputs via the SLA1016",
      "You want a published noise floor (70 µVrms at 1 mV/div) to judge low-level measurements",
    ],
  },
  b: {
    pick: dho814,
    imageAlt: "Rigol DHO814 four-channel 100 MHz 12-bit oscilloscope, front panel",
    chooseIf: [
      "You carry the scope between sites: 1.78 kg and USB-C power at 15 V, 3 A",
      "You present or record work and want HDMI out to a monitor or projector",
      "You hunt bursts of glitches and value the 1,000,000 wfms/s UltraAcquire mode",
      "You decode parallel buses as well as UART, I2C, SPI and CAN",
    ],
  },
  extraSpecs: [
    { label: "Bandwidth / rise time", a: "100MHz / 3.5 ns typical", b: "100MHz / 3.5 ns typical" },
    { label: "Vertical resolution", a: "12-bit (ENOB 8.4 typical)", b: "12-bit (ENOB not stated in our sources)" },
    { label: "Sample rate, 1 / 2 / 4 channels", a: "2 GSa/s / 1 GSa/s / 500 MSa/s", b: "1.25 GSa/s / 625 MSa/s / 312.5 MSa/s" },
    { label: "Memory, 1 / 2 / 4 channels", a: "50 / 25 / 10 Mpts", b: "25 / 10 / 5 Mpts" },
    { label: "Waveform capture rate", a: "80,000 wfm/s; 500,000 sequence", b: "30,000 wfms/s vector; 1,000,000 UltraAcquire" },
    { label: "Noise floor", a: "70 µVrms typical at 1 mV/div", b: "Not stated in our sources" },
    { label: "Most sensitive scale", a: "0.5 mV/div", b: "500 µV/div" },
    { label: "Standard decode", a: "I2C, SPI, UART, CAN, LIN", b: "Parallel, RS232/UART, I2C, SPI, CAN" },
    { label: "Bode plot / generator", a: "Bode plot; optional SAG1021I 25 MHz USB AWG", b: "None listed" },
    { label: "Digital channels", a: "16, with optional SLA1016 probe", b: "None listed" },
    { label: "Video out", a: "Not stated in our sources", b: "HDMI" },
    { label: "Power", a: "100-240 Vrms, 80 W max", b: "USB-C 15 V 3 A, 45 W max" },
    { label: "Size / weight", a: "312 × 151 × 132.6 mm, 2.6 kg", b: "1.78 kg (dimensions not used here)" },
  ],
  differences: [
    "Four-channel sampling: 500 MSa/s per channel on the SDS814X HD against 312.5 MSa/s on the DHO814; with one channel it is 2 GSa/s against 1.25 GSa/s.",
    "Memory at every channel count is about double on the Siglent: 50 / 25 / 10 Mpts against 25 / 10 / 5 Mpts.",
    "Portability: the DHO814 weighs 1.78 kg and runs from USB-C at 45 W max; the SDS814X HD weighs 2.6 kg and needs mains at up to 80 W.",
    "Lab extras on the Siglent only: Bode plot, an optional 25 MHz USB generator and optional 16 logic channels.",
    "Decode lists differ at the edges: LIN on the Siglent, parallel on the Rigol; both decode UART, I2C, SPI and CAN.",
    "Capture modes: 80,000 wfm/s normal on the Siglent against 30,000 on the Rigol, but 1,000,000 in Rigol's UltraAcquire against 500,000 in Siglent's sequence mode.",
    "Identical: 100 MHz, 3.5 ns typical rise time, 12-bit converters, a 0.5 mV/div most sensitive scale and a 7-inch 1024 × 600 touchscreen.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">A full bench instrument against a portable one</h2>
        <p className="text-muted leading-7 mb-4">
          Both makers use the same recipe for the front end: 100 MHz, a 3.5 ns typical rise time, a 12-bit
          converter and a 7-inch 1024 × 600 touchscreen. So the edges you see and the vertical detail you get are
          on the same footing. The split is everything around that core. Siglent built a heavier mains instrument
          with more acquisition hardware and more lab functions. Rigol built a lighter scope that runs from a
          USB-C supply and plugs into a monitor.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Per-channel memory with all four channels on: 10 Mpts against 5 Mpts.</>}>
            <BarChart
              items={[
                { label: "SDS814X HD, 4 ch", value: 10, display: "10 Mpts", highlight: true },
                { label: "DHO814, 4 ch", value: 5, display: "5 Mpts" },
              ]}
            />
          </Figure>
          <Figure caption={<>Maximum power draw from each maker: USB-C at 45 W against mains at 80 W.</>}>
            <BarChart
              items={[
                { label: "SDS814X HD (mains)", value: 80, display: "80 W max" },
                { label: "DHO814 (USB-C)", value: 45, display: "45 W max", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The four-channel case, where the hardware gap shows</h2>
        <p className="text-muted leading-7 mb-4">
          Headline figures are single-channel maxima, but a four-channel scope earns its keep with all inputs on.
          There the SDS814X HD drops to 500 MSa/s and 10 Mpts per channel, and the DHO814 to 312.5 MSa/s and
          5 Mpts. Divide memory by rate and the Siglent records 20 ms at full speed against the Rigol&apos;s 16 ms,
          while placing samples 2 ns apart rather than 3.2 ns.
        </p>
        <Figure
          caption={
            <>
              Top: four-channel sample spacing over 16 ns. Bottom: four-channel full-rate record. Arithmetic from the
              data sheets, not a capture.
            </>
          }
        >
          <FourChannelWindowDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Take an illustrative motor-controller power-up: a 24 V bus, a 5 V logic rail, a gate-drive enable and a
          fault line, all on screen at once. If the fault fires 18 ms after the bus starts to rise, the Siglent
          still holds it at full rate and the Rigol must slow its sampling to fit it in. At slower time bases
          both scopes lower their rate anyway, so this matters most in the 10 ms to 30 ms window.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A field visit to a machine with a CAN fault</h3>
        <p className="text-muted leading-7 mb-4">
          Both scopes decode CAN, so the protocol isn&apos;t the issue. Getting there is. The DHO814 at 1.78 kg can
          run from a USB-C supply able to deliver 15 V at 3 A, so it can work beside a machine with no free outlet.
          The SDS814X HD at 2.6 kg needs a mains socket for its 80 W supply. For service calls the Rigol is the
          practical choice; if the network is LIN rather than CAN, only the Siglent decodes it.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Characterizing an audio tone-control stage</h3>
        <p className="text-muted leading-7 mb-4">
          The SDS814X HD lists Bode plot and an optional SAG1021I USB generator with an isolated 25 MHz output. Wire
          the generator to the input, channels 1 and 2 to input and output, and the scope sweeps and plots gain and
          phase. Siglent also publishes a 70 µVrms typical noise floor at 1 mV/div, so you know how small a residual
          you can trust. The DHO814 has neither a generator nor Bode plot in Rigol&apos;s data sheet, so the same job
          needs a separate generator and a manual sweep.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A teaching lab with a projector</h3>
        <p className="text-muted leading-7 mb-4">
          An instructor wants the class to see the screen. The DHO814&apos;s HDMI output goes straight to a projector
          or monitor. HDMI isn&apos;t in the SDS814X HD figures we used, so plan on another way to share its screen.
          For student benches doing filter labs, though, the Siglent&apos;s Bode plot saves an hour of tabulating
          readings.
        </p>
        <KeyIdea title="12 bits on both, but only one publishes its noise">
          Both converters are 12-bit, which sets the step size. How much of that detail survives depends on noise,
          which Siglent states (ENOB 8.4 bits typical, 70 µVrms at 1 mV/div) and the Rigol data sheet text we used
          does not. That doesn&apos;t make the Rigol noisier; it means you can&apos;t compare the two from published
          figures. See{" "}
          <Link href="/oscilloscopes/how-to-measure-noise-floor-with-an-oscilloscope" className={link}>
            how to measure a scope&apos;s noise floor
          </Link>{" "}
          to check your own unit.
        </KeyIdea>
        <div className="mt-4">
          <Callout title="Portable power, same probe rules">
            A USB-C supply doesn&apos;t make the DHO814 safe to clip anywhere. Its probe grounds are common to each
            other and may reach earth through the charger; the SDS814X HD&apos;s reach earth through its mains cord.
            On machinery with a 230 V or 480 V supply, measure only on low-voltage control circuits with standard
            probes, and use a rated differential probe, or a qualified electrician, for anything on the power side.
          </Callout>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Better fit", "Deciding spec"]}
          rows={[
            ["Service calls and field work", "Rigol DHO814", "1.78 kg, USB-C at 45 W max"],
            ["Four-channel captures of 10-30 ms events", "Siglent SDS814X HD", "10 Mpts at 500 MSa/s per channel vs 5 at 312.5"],
            ["Filter, amplifier or loop response", "Siglent SDS814X HD", "Bode plot plus the optional SAG1021I generator"],
            ["Classroom demos on a projector", "Rigol DHO814", "HDMI output"],
            ["Vehicle LIN networks", "Siglent SDS814X HD", "LIN decode; Rigol's list stops at CAN"],
            ["Parallel buses without a logic probe", "Rigol DHO814", "Parallel decode listed as standard"],
            ["More than four digital lines", "Siglent SDS814X HD", "Optional SLA1016 adds 16 channels"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For the 8-bit alternative from each maker, see{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" className={link}>
            SDS814X HD vs SDS1104X-E
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-rigol-dho814" className={link}>
            Rigol DS1054Z vs DHO814
          </Link>
          . If you want the Rigol&apos;s form factor with logic inputs, read{" "}
          <Link href="/oscilloscopes/rigol-dho814-vs-rigol-dho914" className={link}>
            Rigol DHO814 vs DHO914
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Siglent SDS814X HD for a fixed bench that does it all: double the memory at every channel count, 500 MSa/s with four channels on, Bode plot, LIN decode and logic and generator options. Buy the Rigol DHO814 for a scope that travels or teaches: the same 100 MHz 12-bit core in 1.78 kg, on USB-C power, with HDMI out.",
  faqs: [
    {
      question: "Which one is easier to take to a job site?",
      answer:
        "The Rigol DHO814. Rigol's data sheet lists 1.78 kg and USB Type-C power at 15 V and 3 A, 45 W max, so a USB-C PD supply that offers 15 V can run it. Siglent lists the SDS814X HD at 2.6 kg, 312 × 151 × 132.6 mm, on 100-240 V mains at up to 80 W. Neither has an internal battery in the figures we used.",
    },
    {
      question: "Is 50 Mpts against 25 Mpts the real memory difference?",
      answer:
        "Only with one channel on. The gap holds as you add channels: 25 Mpts against 10 Mpts with two, and 10 Mpts against 5 Mpts with four. Because the Siglent also samples faster, its record time at full rate is only modestly longer, 20 ms against 16 ms with four channels. The bigger memory mostly shows when you zoom into long captures.",
    },
    {
      question: "Which captures rare glitches better?",
      answer:
        "It depends on the mode. In normal live viewing the SDS814X HD lists 80,000 waveforms a second against 30,000 for the DHO814's vector mode, so it re-arms faster. In their special capture modes Rigol's UltraAcquire lists 1,000,000 against Siglent's 500,000 in sequence mode. Both also keep a history of past captures to scroll back through.",
    },
    {
      question: "Does 12-bit on both mean the same vertical detail?",
      answer:
        "Same step size, but the usable detail depends on noise too. Siglent states an effective resolution of 8.4 bits typical and a 70 µVrms noise floor at 1 mV/div for the SDS814X HD. Those figures aren't in the Rigol data sheet text we used, so the two can't be ranked on noise from published numbers. Both reach a 0.5 mV/div most sensitive scale.",
    },
    {
      question: "Which is better for a university teaching lab?",
      answer:
        "For lab benches where students characterize circuits, the SDS814X HD's Bode plot, optional generator and logic inputs cover more experiments with one instrument. For the instructor's demo scope, the DHO814's HDMI output and lighter body suit a projector cart. Many labs would reasonably pick the Siglent for student stations and the Rigol for the front of the room.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS814X HD vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS814X HD vs Rigol DHO924S", href: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho924s" },
    { label: "Rigol DHO814 vs Rigol DHO914", href: "/oscilloscopes/rigol-dho814-vs-rigol-dho914" },
    { label: "Rigol DS1054Z vs Rigol DHO814", href: "/oscilloscopes/rigol-ds1054z-vs-rigol-dho814" },
    { label: "How to measure noise floor with an oscilloscope", href: "/oscilloscopes/how-to-measure-noise-floor-with-an-oscilloscope" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function SiglentSds814xHdVsRigolDho814Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
