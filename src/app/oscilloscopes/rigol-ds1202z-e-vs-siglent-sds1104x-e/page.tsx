// Rigol DS1202Z-E (ASIN B0H1J12LDJ) per the official Amazon listing title and bullets (manufacturer RIGOL TECHNOLOGIES
// CO., LTD.; checked 2026-10-24 and 2026-11-24): 200 MHz, 2 channels, 1 GSa/s, up to 24 Mpts, up to 30,000 wfm/s, 17.8 cm
// (7-inch) display. Per Rigol's DS1000Z-E datasheet linked from rigolna.com/products/digital-oscilloscopes/1000z/, as cited
// on /oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e (checked 2026-10-26): 24 Mpts with 1 channel / 12 Mpts with 2;
// RS232/UART, I2C and SPI triggers; parallel, RS232/UART, I2C and SPI decoding on 2 buses, standard (no option code);
// 800 × 480 display. Two-channel sample rate is not broken out in the sources we used.
// Siglent SDS1104X-E (ASIN B0771N1ZF9) per the Pick (100 MHz, 4 channels, 1 GSa/s, 500 MSa/s per channel with all on) and
// https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/, as cited on
// /oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e (checked 2026-10-26): 7 Mpts/ch, 14 Mpts interleaved; 100,000 wfm/s,
// 400,000 wfm/s in sequence mode; 7-inch 800 × 480; free I2C, SPI, UART/RS232, CAN, LIN trigger and decode; 80,000-frame
// history; LAN and web control; 1 Mpt FFT; optional 16-channel MSO. 8-bit per Siglent's SDS1000X-E data sheet.
// The SDS1104X-E is hands-on tested by the owner (handsOnTested: true); no measurements are published here.
// Amazon availability at ZIP 10001 with Chrome, 2026-11-24: both show #add-to-cart-button (DS1202Z-E "Only 9 left in stock").
// Rise times use the standard 0.35 / bandwidth approximation and are labeled as estimates.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1104x-e";
const rigol = picks.find((p) => p.name === "Rigol DS1202Z-E")!;
const siglent = picks.find((p) => p.name === "Siglent SDS1104X-E")!;

export const metadata = buildMetadata({
  title: "Rigol DS1202Z-E vs Siglent SDS1104X-E",
  description:
    "Rigol DS1202Z-E vs Siglent SDS1104X-E: 200 MHz on two channels or 100 MHz on four? Rise time, decoding, capture rate and which scope suits your bench.",
  path: "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1104x-e",
  image: siglent.image,
});

const link = "text-accent hover:underline";

/**
 * An SPI bus has four lines. The two-channel DS1202Z-E can watch any two at once; the four-channel SDS1104X-E can
 * watch all four, so chip select, clock and both data lines line up in one capture.
 */
function SpiChannelsDiagram() {
  const lines = [
    { name: "CS", y: 44, d: "M110 44 H130 V58 H330 V44 H360" },
    { name: "SCLK", y: 82, d: "M110 96 H140 V82 H160 V96 H180 V82 H200 V96 H220 V82 H240 V96 H260 V82 H280 V96 H300 V82 H320 V96 H360" },
    { name: "MOSI", y: 120, d: "M110 134 H140 V120 H180 V134 H220 V120 H260 V134 H300 V120 H320 V134 H360" },
    { name: "MISO", y: 158, d: "M110 172 H160 V158 H200 V172 H240 V158 H280 V172 H360" },
  ];
  return (
    <svg
      viewBox="0 0 400 205"
      className="w-full h-auto"
      role="img"
      aria-label="SPI bus timing with four lines: chip select, clock, MOSI and MISO. The Rigol DS1202Z-E's two channels can show any two of them, for example the clock and MOSI. The Siglent SDS1104X-E's four channels can show all four at once, so a whole transaction, including the reply on MISO, appears in one capture."
    >
      {lines.map((l, i) => (
        <g key={l.name}>
          <text x="10" y={l.y + 11} fontSize="9.5" fontWeight="700" className="fill-foreground">{l.name}</text>
          <path d={l.d} className={`fill-none ${i === 1 || i === 2 ? "stroke-accent" : "stroke-muted"}`} strokeWidth="1.6" />
          <rect x="58" y={l.y + 1} width="22" height="13" rx="2" className="fill-accent/30 stroke-accent" strokeWidth="1" />
          <text x="69" y={l.y + 11} fontSize="8" textAnchor="middle" className="fill-foreground">S{i + 1}</text>
          {(i === 1 || i === 2) && (
            <>
              <rect x="84" y={l.y + 1} width="22" height="13" rx="2" className="fill-surface stroke-foreground" strokeWidth="1" />
              <text x="95" y={l.y + 11} fontSize="8" textAnchor="middle" className="fill-foreground">R{i}</text>
            </>
          )}
        </g>
      ))}
      <text x="200" y="198" fontSize="8.5" textAnchor="middle" className="fill-muted">S = Siglent channel (4), R = Rigol channel (2)</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DS1202Z-E vs Siglent SDS1104X-E",
  path,
  published: "2026-11-24",
  updated: "2026-12-11",
  intro:
    "For a bench that will grow, the Siglent SDS1104X-E is the safer buy: four inputs, an optional 16-channel logic add-on, LAN and browser control, and CAN and LIN decode included, and it is the hands-on tested model of the two. The Rigol DS1202Z-E is the better tool only if your problem is raw speed on two signals: 200 MHz, an estimated 1.75 ns rise time and 24 Mpts of memory.",
  a: {
    pick: rigol,
    imageAlt: "Rigol DS1202Z-E bench oscilloscope, 200 MHz with two inputs",
    chooseIf: [
      "You check MCU or FPGA clocks of 25 to 50 MHz and want their edges, not just their frequency",
      "Every job you do fits two probes, such as a clock against its data or an amplifier's input and output",
      "You want 24 Mpts on one channel for long single captures",
      "You already run a DS1000Z-series Rigol and want the same menus with more bandwidth",
    ],
  },
  b: {
    pick: siglent,
    imageAlt: "Siglent SDS1104X-E bench oscilloscope, 100 MHz with four inputs",
    chooseIf: [
      "You debug full SPI buses, three-phase drives or several supply rails at once",
      "You expect to need logic channels later, through the optional 16-channel MSO",
      "You want to view and control the scope from a PC over LAN",
      "You want the hands-on tested pick, with CAN and LIN decode included",
    ],
  },
  extraSpecs: [
    { label: "Sample rate, all channels on", a: "Not broken out in our sources", b: "500 MSa/s per channel" },
    { label: "Memory depth", a: "24 Mpts (1 ch); 12 Mpts (2 ch)", b: "14 Mpts interleaved; 7 Mpts per channel" },
    { label: "Capture rate", a: "Up to 30,000 wfm/s", b: "100,000 wfm/s; 400,000 in sequence mode" },
    { label: "Decode, included", a: "Parallel, UART/RS232, I2C, SPI (2 buses)", b: "I2C, SPI, UART/RS232, CAN, LIN" },
    { label: "Estimated rise time (0.35 / BW)", a: "About 1.75 ns", b: "About 3.5 ns" },
    { label: "History frames", a: "Not stated in our sources", b: "Up to 80,000" },
    { label: "FFT", a: "Not stated in our sources", b: "1 Mpt" },
    { label: "Remote control", a: "Not stated in our sources", b: "LAN, web browser" },
    { label: "Logic channels", a: "None", b: "Optional 16-channel MSO" },
    { label: "Vertical resolution", a: "8-bit", b: "8-bit" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
  ],
  differences: [
    "Bandwidth: 200 MHz against 100 MHz, so the Rigol's estimated rise time (about 1.75 ns) is half the Siglent's (about 3.5 ns).",
    "Inputs and expansion: two fixed inputs on the Rigol; four on the Siglent, plus an optional 16-channel MSO for logic signals.",
    "Connectivity: Siglent lists LAN and web-browser control; our Rigol sources don't state the DS1202Z-E's remote options.",
    "Capture rate and history: 100,000 wfm/s (400,000 in sequence mode) and up to 80,000 history frames on the Siglent, against up to 30,000 wfm/s on the Rigol.",
    "Decode: both include UART, I2C and SPI. The Siglent adds CAN and LIN; the Rigol adds parallel.",
    "Memory: 24 Mpts on one Rigol channel and 12 Mpts on two, against 14 Mpts interleaved and 7 Mpts per channel on the Siglent.",
    "Identical: 1 GSa/s with one channel on, 8-bit resolution and a 7-inch 800 × 480 screen. The SDS1104X-E carries our Hands-on Tested badge; the DS1202Z-E is desk research.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Speed now or room to grow</h2>
        <p className="text-muted leading-7 mb-4">
          Most comparisons of a two-channel and a four-channel scope stop at the channel count. This pair also
          differs in what each can become. The DS1202Z-E is a finished instrument: two inputs, no logic option,
          and no remote control listed in our sources. The SDS1104X-E starts with four inputs and can add 16
          logic channels and be driven over a network. Against that, the Rigol has twice the bandwidth today.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Signals on screen at once, analog plus the optional logic channels.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-E with MSO option", value: 20, display: "4 + 16 = 20", highlight: true },
                { label: "SDS1104X-E as shipped", value: 4, display: "4" },
                { label: "Rigol DS1202Z-E", value: 2, display: "2" },
              ]}
            />
          </Figure>
          <Figure caption={<>Estimated rise time the scope adds (0.35 ÷ bandwidth), in nanoseconds; lower is faster.</>}>
            <BarChart
              items={[
                { label: "Siglent SDS1104X-E", value: 3.5, display: "≈ 3.5 ns" },
                { label: "Rigol DS1202Z-E", value: 1.75, display: "≈ 1.75 ns", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Which matters more depends on the bench. A shop or teaching lab that will meet new kinds of jobs for
          years gets more from expansion. A designer who already knows the work is fast and two-signal gets more
          from the bandwidth. The rise-time estimate is the standard approximation, not a figure either maker
          gives for these models; see{" "}
          <Link href="/oscilloscopes/how-to-measure-rise-time-with-oscilloscope-cursors" className={link}>
            measuring rise time with cursors
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>A university or maker-space lab:</strong> the Siglent. Four inputs serve more experiments,
            browser control lets an instructor show a scope on a projector, and the MSO option covers digital
            courses later.
          </li>
          <li>
            <strong>An FPGA designer checking fast clock edges:</strong> the Rigol. A 50 MHz clock&apos;s third
            harmonic at 150 MHz is inside its 200 MHz passband.
          </li>
          <li>
            <strong>A repair shop that documents waveforms for customers:</strong> the Siglent, whose LAN
            connection lets you grab screens and control it from a PC.
          </li>
          <li>
            <strong>An audio or RF hobbyist working on two-port circuits:</strong> the Rigol, if input against
            output covers every job and the extra bandwidth will get used.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A full SPI exchange with an SD card</h3>
        <p className="text-muted leading-7 mb-4">
          An SD card in SPI mode uses chip select, clock, MOSI and MISO, and a failed read often shows up in how
          the reply on MISO lines up with the command on MOSI. The SDS1104X-E puts all four lines on screen at
          500 MSa/s each and decodes SPI. The DS1202Z-E sees two lines at a time: capture clock and MOSI, move a
          probe to MISO and repeat. That works if the card fails the same way every time and falls apart if it
          fails once in fifty reads. The Siglent is the right tool.
        </p>
        <Figure
          caption={
            <>
              One SPI transfer. The DS1202Z-E can watch two of the four lines at once; the SDS1104X-E can watch all four,
              including the reply on MISO.
            </>
          }
        >
          <SpiChannelsDiagram />
        </Figure>
        <h3 className="text-lg font-semibold mb-2 mt-4">2. Edge quality on a 50 MHz FPGA clock</h3>
        <p className="text-muted leading-7 mb-4">
          A 50 MHz clock has a 20 ns period. Its square shape comes from odd harmonics at 150 MHz and 250 MHz. The
          Rigol&apos;s 200 MHz front end passes the 150 MHz third harmonic, so you see recognizable edges and can
          judge overshoot; on one channel at 1 GSa/s it takes 20 samples per cycle. The Siglent&apos;s 100 MHz
          passes only the fundamental, so the clock looks nearly sinusoidal. Frequency and duty cycle read fine on
          both; edge quality needs the Rigol.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. An 8-bit parallel display bus</h3>
        <p className="text-muted leading-7 mb-4">
          A character LCD in 8-bit mode uses eight data lines plus register-select and enable, ten signals in all.
          Rigol lists parallel decode on the DS1202Z-E, but with two analog inputs and no logic channels you
          can&apos;t connect a wide bus at once. The SDS1104X-E with the optional 16-channel MSO can take all ten
          lines on logic channels and keep its four analog inputs for the supply and contrast voltage. Without the
          option, neither scope handles this job well; a separate logic analyzer is the cheaper fix.
        </p>
        <KeyIdea title="History frames turn a glitch into a record">
          The SDS1104X-E keeps up to 80,000 past triggers in its history, and its 100,000 wfm/s capture rate
          leaves less blind time between them. After an intermittent fault you can scroll back to the frame where
          it happened instead of waiting for it to recur. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-segmented-memory-for-intermittent-faults" className={link}>
            segmented memory for intermittent faults
          </Link>{" "}
          explains the workflow.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Bench or job", "Better fit", "Deciding spec"]}
          rows={[
            ["SD card, flash or display on SPI", "Siglent SDS1104X-E", "All four lines in one capture, 500 MSa/s each"],
            ["Edges of a 25–50 MHz clock", "Rigol DS1202Z-E", "200 MHz passes the third harmonic"],
            ["Teaching lab or maker space", "Siglent SDS1104X-E", "Four inputs, LAN and browser control, MSO option"],
            ["Wide parallel bus plus analog rails", "Siglent SDS1104X-E (with MSO)", "16 logic channels plus 4 analog"],
            ["CAN or LIN on a vehicle or machine", "Siglent SDS1104X-E", "CAN and LIN decode included"],
            ["Long single capture on one channel", "Rigol DS1202Z-E", "24 Mpts against 14 Mpts"],
            ["Amplifier input against output", "Either", "Two inputs are enough"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Sources, testing and a safety note</h2>
        <p className="text-muted leading-7 mb-4">
          The SDS1104X-E is one of the scopes our owner has bought and tested; see the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            Siglent SDS1104X-E review
          </Link>
          . The DS1202Z-E figures come from Rigol&apos;s DS1000Z-E datasheet and the official Amazon listing, which
          don&apos;t break out its two-channel sample rate, history depth or remote interfaces. For the same Rigol
          against a two-channel Siglent, see{" "}
          <Link href="/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e" className={link}>
            DS1202Z-E vs SDS1202X-E
          </Link>
          .
        </p>
        <Callout title="FPGA and SPI boards are low voltage; their power bricks aren't">
          The jobs above are on low-voltage logic, where clipping the ground lead to board ground is safe. The
          adapter or open-frame supply feeding the board is a different matter: its primary side is at mains
          potential, and an earthed scope&apos;s ground lead there causes a short. Probe only the secondary side
          of a supply, use a rated differential probe for anything else, and leave mains-side faults to a
          qualified technician.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Siglent SDS1104X-E for a bench that will take on new kinds of work: four inputs, an optional 16-channel MSO, LAN control and CAN and LIN decode, and it is the one we have tested hands-on. Buy the Rigol DS1202Z-E if your jobs are two-signal and fast, where 200 MHz and 24 Mpts on one channel do more than extra inputs would.",
  chooseNeitherIf:
    "You need 200 MHz and four channels in one instrument. Neither scope offers both, so budget for a four-channel 200 MHz model, a clear step up in price from either.",
  faqs: [
    {
      question: "Can I add logic channels to either scope?",
      answer:
        "Only to the Siglent. Siglent lists an optional 16-channel MSO for the SDS1104X-E, which adds digital inputs alongside its four analog channels, useful for parallel buses and multi-line state machines. The DS1202Z-E has no logic option in our sources; its two analog inputs are all it will ever have, so wide digital buses need a separate logic analyzer.",
    },
    {
      question: "Can the SDS1104X-E be controlled from a web browser?",
      answer:
        "Yes. Siglent lists LAN connectivity and web-browser control for the SDS1104X-E, so you can view the screen and change settings from a PC on the same network, handy for teaching or for saving waveforms into a report. Our sources for the Rigol DS1202Z-E don't state its remote-control options, so check Rigol's datasheet if you need that.",
    },
    {
      question: "Which scope shows a 50 MHz clock more accurately?",
      answer:
        "The Rigol DS1202Z-E. A 50 MHz square wave's third harmonic sits at 150 MHz, inside the Rigol's 200 MHz bandwidth but outside the Siglent's 100 MHz, so the Siglent draws it closer to a sine. Both measure its frequency and duty cycle correctly. Below about 20 to 30 MHz, both show clean edges.",
    },
    {
      question: "Does the SDS1104X-E keep 500 MSa/s with all four channels on?",
      answer:
        "Yes. Siglent gives the SDS1104X-E 1 GSa/s on one channel and 500 MSa/s per channel with all four on, which is 5 samples per cycle at its 100 MHz limit. Our sources for the DS1202Z-E give its 1 GSa/s headline but don't break out the rate with both channels on, so the two-channel comparison can't be made exactly.",
    },
    {
      question: "What is the 80,000-frame history on the SDS1104X-E for?",
      answer:
        "It stores recent triggered captures so you can scroll back through them after the fact. If a glitch appears once in thousands of triggers, you stop the scope and step back to the frame that shows it, rather than waiting for a repeat. Our sources don't state a comparable history depth for the Rigol DS1202Z-E.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Rigol DS1202Z-E vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1054Z vs Rigol DS1202Z-E", href: "/oscilloscopes/rigol-ds1054z-vs-rigol-ds1202z-e" },
    { label: "FNIRSI 1014D vs Rigol DS1202Z-E", href: "/oscilloscopes/fnirsi-1014d-vs-rigol-ds1202z-e" },
    { label: "Rigol DHO914S vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-dho914s-vs-siglent-sds1104x-e" },
    { label: "50MHz vs 100MHz oscilloscope", href: "/oscilloscopes/50mhz-vs-100mhz-oscilloscope" },
    { label: "What is oscilloscope bandwidth?", href: "/oscilloscopes/what-is-oscilloscope-bandwidth" },
  ],
};

export default function RigolDs1202zEVsSiglentSds1104xEPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
