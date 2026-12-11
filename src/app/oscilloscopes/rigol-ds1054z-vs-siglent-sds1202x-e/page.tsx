import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// DS1054Z memory/display/decoding per https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf (DSA20100-2020-09) and https://www.rigol.com/intl/products/oscilloscope/DS1000Z.html (checked 2026-10-24).
// The two Rigol sources conflict on memory (datasheet: 24 Mpts standard; product page: 12 Mpts standard, 24 Mpts optional) and the product page calls bus decoding an option; the page says so.
// SDS1202X-E 8-bit resolution and four-channel-only MSO option per Siglent's SDS1000X-E data sheet, https://siglentna.com/download/22005/ (checked 2026-10-24).
// DS1054Z 7 ns calculated rise time and 1 / 2 / 4-channel sample rates (1 GSa/s / 500 MSa/s / 250 MSa/s) per the DS1000Z
// data sheet as cited on /oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z (checked 2026-11-07). SDS1202X-E rise time
// is not in our sources; the 1.75 ns figure is the standard 0.35 / bandwidth estimate and is labeled as one.
// Rise-time and CAN examples are illustrative engineering arithmetic, not measurements. The DS1054Z is owner-tested
// (handsOnTested); no results from that unit are published here.
const path = "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1202x-e";

export const metadata = buildMetadata({
  title: "DS1054Z vs SDS1202X-E: Channels or Bandwidth?",
  description:
    "Rigol DS1054Z vs Siglent SDS1202X-E: four 50 MHz inputs or two 200 MHz inputs with CAN and LIN decode. Rise-time maths, bus work and which scope to buy.",
  path: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1202x-e",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DS1054Z vs Siglent SDS1202X-E",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Pick the Siglent SDS1202X-E if your work is about fast edges or vehicle and industrial buses, and the Rigol DS1054Z if it is about timing between several slower signals. The Siglent's 200 MHz bandwidth and standard CAN and LIN decode suit gate drives and car networks; the Rigol's four 50 MHz inputs suit power sequencing and full SPI buses, and it is the hands-on tested pick of the two.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DS1054Z")!,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z oscilloscope, four-input front panel",
    chooseIf: [
      "You bring up boards with three or four supply rails and need them in one capture",
      "You read SPI with clock, data and chip select on screen together",
      "Your fastest edges are slower than about 20 ns, so a 7 ns scope rise time adds little",
      "You want the scope in this pair that carries our Hands-on Tested badge",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Siglent SDS1202X-E")!,
    imageAlt: "Siglent SDS1202X-E two-input 200 MHz oscilloscope",
    chooseIf: [
      "You measure MOSFET gate and switch-node edges in the 5 to 15 ns range",
      "You work on cars, e-bikes or machines and want CAN and LIN decode included",
      "You check HF radio signals or clocks above 15 MHz",
      "Your jobs need two traces, for example CAN_H against CAN_L, and never three",
    ],
  },
  extraSpecs: [
    { label: "Sample rate, all channels on", a: "250 MSa/s per channel (3–4 channels)", b: "500 MSa/s per channel (2 channels)" },
    { label: "Scope rise time", a: "7 ns (Rigol, calculated)", b: "About 1.75 ns (0.35 ÷ 200 MHz estimate; not stated by Siglent in our sources)" },
    { label: "Memory", a: "12 Mpts standard, 24 Mpts optional (Rigol sources differ)", b: "14 Mpts (1 ch); 7 Mpts (2 ch)" },
    { label: "Serial decoding", a: "Parallel, RS232/UART, I2C, SPI; listed as an option", b: "Standard: I2C, SPI, UART, CAN, LIN" },
    { label: "Waveform capture rate", a: "Up to 30,000 wfm/s", b: "100,000 wfm/s (400,000 sequence)" },
    { label: "Vertical resolution", a: "8-bit", b: "8-bit" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Logic channels", a: "None (Rigol's logic probe is for DS1000Z Plus models)", b: "None (Siglent's MSO option is four-channel X-E only)" },
  ],
  differences: [
    "Bandwidth: 200 MHz against 50 MHz. The Siglent shows clean sine shapes to roughly 40–67 MHz, the Rigol to roughly 10–17 MHz.",
    "Inputs: four analog channels on the Rigol, two on the Siglent, and neither can add logic channels.",
    "Edge speed: Rigol states a 7 ns calculated rise time for the DS1054Z; the 0.35 ÷ bandwidth estimate puts the Siglent near 1.75 ns, four times faster.",
    "Bus decode: the Siglent includes I2C, SPI, UART, CAN and LIN. Rigol lists Parallel, RS232/UART, I2C and SPI for the DS1054Z, with no CAN or LIN, and its product page calls decode an option.",
    "Update rate: 100,000 wfm/s (400,000 in sequence mode) on the Siglent against 30,000 wfm/s on the Rigol.",
    "Per-channel sampling with everything on: 500 MSa/s on both Siglent inputs, 250 MSa/s on three or four Rigol inputs. Both reach 1 GSa/s on one channel.",
    "Identical: 8-bit vertical resolution and a 7-inch 800 × 480 screen. The Rigol has our Hands-on Tested badge and a 4.8 rating against the Siglent's 4.5.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">How much each scope blurs a fast edge</h2>
        <p className="text-muted leading-7 mb-4">
          Every scope has its own rise time, and it stacks onto the signal&apos;s. A widely used approximation
          combines them as the square root of the sum of squares: displayed rise time ≈ √(signal² + scope²). With
          Rigol&apos;s 7 ns figure and the Siglent&apos;s estimated 1.75 ns, the arithmetic for a few edge speeds
          looks like this.
        </p>
        <DataTable
          head={["True edge (illustrative)", "Shown on DS1054Z", "Error", "Shown on SDS1202X-E", "Error"]}
          rows={[
            ["5 ns", "≈ 8.6 ns", "+72%", "≈ 5.3 ns", "+6%"],
            ["10 ns", "≈ 12.2 ns", "+22%", "≈ 10.2 ns", "+2%"],
            ["20 ns", "≈ 21.2 ns", "+6%", "≈ 20.1 ns", "under 1%"],
            ["50 ns", "≈ 50.5 ns", "+1%", "≈ 50.0 ns", "negligible"],
          ]}
        />
        <div className="mt-4">
          <Figure caption={<>Rise-time error on a 10 ns edge, from the root-sum-square estimate above. Illustrative arithmetic, not a measurement.</>}>
            <BarChart
              items={[
                { label: "DS1054Z (7 ns scope)", value: 22, display: "+22%" },
                { label: "SDS1202X-E (≈1.75 ns scope)", value: 2, display: "+2%", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The pattern is the useful part. Once an edge is about three times slower than the scope&apos;s own rise
          time, the error drops to around 5%, which is fine for most hobby work. So the DS1054Z is accurate on
          edges of roughly 20 ns and slower: microcontroller pins driving long wires, I2C, UART and most PWM. The
          SDS1202X-E stays accurate down to about 5 ns, where modern MOSFET drivers and fast logic live. Our guide
          to{" "}
          <Link href="/oscilloscopes/how-to-measure-rise-time-with-oscilloscope-cursors" className={link}>
            measuring rise time with cursors
          </Link>{" "}
          shows the measurement itself.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>A power-electronics hobbyist building a synchronous buck converter:</strong> the Siglent.
            The interesting detail is in gate edges and switch-node ringing, and two inputs cover gate and switch
            node.
          </li>
          <li>
            <strong>A car or e-bike tinkerer:</strong> the Siglent. CAN and LIN decode are included, and a CAN
            bus is a two-wire pair that fits two inputs exactly.
          </li>
          <li>
            <strong>An FPGA or single-board-computer developer:</strong> the Rigol. Board bring-up means
            checking that three or four rails and a reset line come up in order, a job done in milliseconds where
            50 MHz is plenty.
          </li>
          <li>
            <strong>A teacher equipping a school lab:</strong> the Rigol. Four inputs let students compare a
            filter&apos;s input and output plus two test points at once, and the DS1054Z is widely documented.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A MOSFET gate edge that might be too slow</h3>
        <p className="text-muted leading-7 mb-4">
          You suspect a gate driver is switching slowly and heating the MOSFET. Probe gate to source on a
          low-voltage, earth-referenced test board, trigger on the rising edge and read the 10–90% time. If the
          true edge is 10 ns (illustrative), the DS1054Z shows about 12 ns and the SDS1202X-E about 10 ns. That
          22% error could send you chasing a fault that doesn&apos;t exist. Ringing after the edge is filtered
          further by the Rigol&apos;s 50 MHz front end. This job belongs to the Siglent; see also{" "}
          <Link href="/oscilloscopes/how-to-measure-ringing-on-a-mosfet-gate-signal-with-an-oscilloscope" className={link}>
            measuring ringing on a MOSFET gate
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Reading a 500 kbit/s CAN bus</h3>
        <p className="text-muted leading-7 mb-4">
          Many vehicle CAN networks run at 500 kbit/s, so each bit lasts 2 µs. Bandwidth isn&apos;t the issue;
          both scopes resolve 2 µs bits easily. Decode is. The SDS1202X-E includes CAN trigger and decode, so you
          can put CAN_H on channel 1, CAN_L on channel 2, trigger on a frame ID and read the data bytes on screen.
          The DS1054Z&apos;s decode list in Rigol&apos;s data sheet stops at Parallel, UART, I2C and SPI, so on the
          Rigol you would count bits by hand across a frame of up to a hundred or so bits. Clear win for the
          Siglent.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Four rails powering up in order</h3>
        <p className="text-muted leading-7 mb-4">
          A dev board needs 5 V, then 3.3 V, then 1.8 V, then 1.2 V within about 10 ms (illustrative). On the
          DS1054Z, put one rail on each input, set 2 ms/div and single-trigger on the 5 V rise: one capture shows
          the whole order. With four inputs on, each samples at 250 MSa/s, far more than millisecond ramps need.
          On the SDS1202X-E you capture two rails at a time and keep the 5 V rail on one input as a common
          reference across three captures. It works if the sequence repeats identically; an intermittent fault
          may not show up the same way twice. This one is the Rigol&apos;s.
        </p>
        <KeyIdea title="When neither one is right">
          If your list includes both fast edges and three-plus signals, these two force a compromise. A
          four-channel 100 MHz scope such as the SDS1104X-E covers both moderately; see{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" className={link}>
            Rigol DS1054Z vs Siglent SDS1104X-E
          </Link>{" "}
          or{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" className={link}>
            SDS1104X-E vs SDS1202X-E
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Project", "Better fit", "Spec that settles it"]}
          rows={[
            ["Synchronous buck or half-bridge driver", "Siglent SDS1202X-E", "About 1.75 ns estimated rise time against 7 ns"],
            ["Car, e-bike or industrial CAN/LIN network", "Siglent SDS1202X-E", "CAN and LIN decode standard; not listed for the DS1054Z"],
            ["Board bring-up with four supply rails", "Rigol DS1054Z", "Four inputs in a single capture"],
            ["SPI flash or display with chip select", "Rigol DS1054Z", "Three lines need three inputs"],
            ["HF radio or a 25 MHz crystal oscillator", "Siglent SDS1202X-E", "Comfortable to roughly 40–67 MHz"],
            ["Classroom filter and amplifier labs", "Rigol DS1054Z", "Four inputs for input, output and test points"],
            ["Hunting a rare glitch on one line", "Siglent SDS1202X-E", "100,000 wfm/s against 30,000"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Two caveats before you buy</h2>
        <p className="text-muted leading-7 mb-4">
          First, Rigol&apos;s own documents disagree about the DS1054Z: the 2020 data sheet lists 24 Mpts and
          decoding in its spec table, while the product page says 12 Mpts standard with 24 Mpts and bus decode as
          options. Ask the seller which you are getting. Second, the SDS1202X-E is a fixed two-input instrument:
          Siglent keeps the MSO, AWG, Bode plot and Wi-Fi options for its four-channel X-E models. The DS1054Z is
          covered in our{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-review" className={link}>
            DS1054Z review
          </Link>
          ; the Siglent is desk research from Siglent&apos;s published specifications, and both appear in the{" "}
          <Link href="/oscilloscopes/oscilloscope-buying-guide" className={link}>
            oscilloscope buying guide
          </Link>
          .
        </p>
        <Callout title="Gate drives often sit on high-voltage boards">
          The gate-edge example above assumes a low-voltage board whose ground is earth-referenced. On an
          offline supply or a motor drive running from rectified mains, the MOSFET source can sit hundreds of
          volts from earth, and an earthed scope&apos;s ground lead would short it. Use a differential probe rated
          for the voltage, power the board from an isolation transformer, or leave mains-side debugging to a
          qualified technician.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Siglent SDS1202X-E if the hard part of your work is edge speed or CAN and LIN traffic: its estimated 1.75 ns rise time and included decode cover both, as long as two inputs are enough. Buy the Rigol DS1054Z if the hard part is seeing three or four slower signals in one capture; it is also the hands-on tested pick of the two.",
  faqs: [
    {
      question: "Can the Rigol DS1054Z decode CAN bus like the SDS1202X-E?",
      answer:
        "Not according to Rigol's DS1000Z data sheet, which lists Parallel, RS232/UART, I2C and SPI decoding and no CAN or LIN. You can still view a CAN frame on the DS1054Z and read bits by hand, since 50 MHz is far more than a 500 kbit/s bus needs. The SDS1202X-E includes CAN and LIN trigger and decode as standard.",
    },
    {
      question: "How much does each scope add to a rise-time measurement?",
      answer:
        "Using the common root-sum-square approximation, the DS1054Z's 7 ns calculated rise time turns a true 10 ns edge into about 12.2 ns on screen, a 22% overstatement. The SDS1202X-E, at an estimated 1.75 ns from its 200 MHz bandwidth, shows about 10.2 ns. For edges slower than about 20 ns the difference shrinks to a few percent.",
    },
    {
      question: "Can I check four power rails with the two-channel SDS1202X-E?",
      answer:
        "Only in pieces. Keep one rail, usually the first to rise, on channel 1 as a timing reference and move the second probe to each other rail across repeat captures. That works when the sequence repeats the same way every time. For an intermittent fault, the DS1054Z's four inputs catch every rail in the single power-up where it goes wrong.",
    },
    {
      question: "Which is better for a ham radio hobbyist?",
      answer:
        "The SDS1202X-E. The HF amateur bands run up to about 30 MHz, beyond the DS1054Z's comfortable range of roughly 10 to 17 MHz at the 3 to 5 times rule. The Siglent's 200 MHz keeps signals to roughly 40 to 67 MHz at true amplitude. For audio and low-frequency IF stages, either scope is enough.",
    },
    {
      question: "What does the SDS1202X-E's 400,000 wfm/s sequence mode do?",
      answer:
        "It splits memory into many short segments and captures one per trigger, re-arming with very little dead time between them. Siglent rates that at up to 400,000 waveforms per second, against 100,000 in normal mode. It suits bursts of packets or pulses with long gaps in between, where you only care about the events. The DS1054Z's listed figure is 30,000 wfm/s.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "Siglent SDS1104X-E vs Siglent SDS1202X-E", href: "/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" },
    { label: "Rigol DS1202Z-E vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e" },
    { label: "Rigol DHO804 vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e" },
    { label: "Siglent SDS1202X-E vs Hantek DSO2D10", href: "/oscilloscopes/siglent-sds1202x-e-vs-hantek-dso2d10" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "How to measure rise time with cursors", href: "/oscilloscopes/how-to-measure-rise-time-with-oscilloscope-cursors" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function RigolDs1054zVsSiglentSds1202xePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
