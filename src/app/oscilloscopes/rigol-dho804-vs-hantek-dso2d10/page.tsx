// Rigol DHO804 per Rigol's DHO800 data sheet (linked from rigolna.com/products/digital-oscilloscopes/dho800/, checked
// 2026-10-26 and 2026-11-07, as cited on rigol-dho804-vs-rigol-ds1054z and rigol-dho804-vs-rigol-dho802): 70 MHz, 5 ns
// typical rise time, 4 analog channels with no EXT input listed, 12-bit, 1.25 GSa/s (1 ch) / 625 MSa/s (2 ch) /
// 312.5 MSa/s (3-4 ch), 25 / 10 / 5 Mpts, 30,000 wfms/s vector and 1,000,000 wfms/s UltraAcquire, 500,000-frame
// recording, 500 uV/div (magnified 1 mV/div) to 10 V/div, CAT I 300 Vrms / 400 Vpk max input, standard decode Parallel,
// RS232/UART, I2C, SPI, CAN, 7-inch 1024 x 600 capacitive touchscreen, HDMI 1.4, LAN, USB-C DC 15 V 3 A (45 W max),
// 265.35 x 161.75 x 77.38 mm, 1.78 kg, four 150 MHz passive probes standard. Owner-tested (handsOnTested); no
// measurements from that unit are published here.
// Hantek DSO2D10 per hantek.com/products/detail/17182 (checked 2026-10-24 and 2026-11-08, as cited on
// rigol-ds1054z-vs-hantek-dso2d10, hantek-dso2d15-vs-hantek-dso2d10 and hantek-dso2d10-review): 100 MHz, 3.5 ns rise time
// at the BNC, 2 channels plus an external trigger input, 1 GSa/s (1 ch) / 500 MSa/s (2 ch), 8 / 4 Mpts, 8-bit with a
// high-resolution mode up to 12-bit, 2 mV/div to 10 V/div, 300 V CAT II (10X probe), UART/RS232, I2C, SPI, CAN, LIN
// trigger and decode, 7-inch 800 x 480, mains under 30 W, 1900 g, 318 x 110 x 150 mm; generator 1 channel, sine to
// 25 MHz, square/pulse/arbitrary to 10 MHz, 10 mV-7 Vpp high-Z. Waveform update rate not stated by Hantek.
// Samples-per-cycle, aggregate-rate and record-time figures below are arithmetic on these specs; job examples are illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/rigol-dho804-vs-hantek-dso2d10";

export const metadata = buildMetadata({
  title: "Rigol DHO804 vs Hantek DSO2D10: Which to Buy?",
  description:
    "Rigol DHO804 vs Hantek DSO2D10: four 12-bit channels at 70 MHz against two 100 MHz channels with a built-in generator. Charts and who each one suits.",
  path: "/oscilloscopes/rigol-dho804-vs-hantek-dso2d10",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DHO804 vs Hantek DSO2D10",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Count the signals you need to see at the same instant. If the answer is three or four, such as an SPI bus, a set of power rails or a motor's Hall sensors, buy the Rigol DHO804: four 12-bit channels in one capture. If two is always enough and you'd rather have a test-signal source than extra inputs, the Hantek DSO2D10 gives you two 100 MHz channels plus a built-in 25 MHz generator.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DHO804")!,
    imageAlt: "Rigol DHO804 12-bit four-channel oscilloscope, front panel",
    chooseIf: [
      "You debug SPI or parallel buses where chip select, clock and both data lines must line up in one capture",
      "You check power-up order on three or more rails plus a reset or enable line",
      "You work on brushless motors and want all three Hall sensors and a phase voltage on screen together",
      "You want the scope that carries our Hands-on Tested badge",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hantek DSO2D10")!,
    reviewHref: "/oscilloscopes/hantek-dso2d10-review",
    imageAlt: "Hantek DSO2D10 oscilloscope with built-in waveform generator",
    chooseIf: [
      "Your measurements are input-versus-output pairs, and the input could come from the built-in generator",
      "You want an external trigger input as well as two analog channels",
      "You need LIN decode for automotive body electronics",
      "You want 100 MHz and a 3.5 ns rise time for sharper logic edges",
    ],
  },
  extraSpecs: [
    { label: "Analog inputs", a: "4 (no EXT input listed)", b: "2 + external trigger" },
    { label: "Sample rate per channel, all inputs on", a: "312.5 MSa/s (4 ch)", b: "500 MSa/s (2 ch)" },
    { label: "Memory, 1 / 2 / 4 channels", a: "25 / 10 / 5 Mpts", b: "8 / 4 Mpts / not applicable" },
    { label: "Vertical resolution", a: "12-bit", b: "8-bit; high-res mode up to 12-bit" },
    { label: "Rise time", a: "5 ns typical", b: "3.5 ns at the BNC" },
    { label: "Waveform rate", a: "30,000 wfms/s; 1,000,000 UltraAcquire", b: "Not stated" },
    { label: "Display", a: "7-inch 1024 × 600 capacitive touchscreen", b: "7-inch 800 × 480" },
    { label: "Built-in generator", a: "None", b: "1 ch: sine to 25 MHz, square/arbitrary to 10 MHz" },
    { label: "Serial decoding", a: "Parallel, UART, I2C, SPI, CAN", b: "UART, I2C, SPI, CAN, LIN" },
    { label: "Probes in the box", a: "4 × 150 MHz passive", b: "Not stated" },
    { label: "Power, weight", a: "USB-C 15 V 3 A (45 W max); 1.78 kg", b: "Mains, under 30 W; 1.9 kg" },
  ],
  differences: [
    "Inputs: four analog channels on the DHO804, two plus an external trigger on the DSO2D10. Everything else on this page follows from that.",
    "A test-signal output exists only on the Hantek, whose generator reaches 25 MHz for sine waves and 10 MHz for square and arbitrary shapes; Rigol lists none for the DHO804.",
    "Per-channel speed with every input on: 312.5 MSa/s across four channels on the Rigol, 500 MSa/s across two on the Hantek. Combined, that is 1.25 GSa/s against 1 GSa/s.",
    "Edge speed favors the Hantek: Hantek rates the DSO2D10 at 100 MHz with a 3.5 ns rise time at the BNC, Rigol rates the DHO804 at 70 MHz with 5 ns typical.",
    "Every DHO804 capture is 12-bit; the DSO2D10 digitizes at 8 bits and needs its high-res mode to approach 12.",
    "Memory per channel: 25, 10 and 5 Mpts with one, two and four channels on the Rigol; 8 and 4 Mpts on the Hantek.",
    "The DHO804 is hands-on tested by OhmSavvy's owner; the DSO2D10 is desk research against Hantek's published specifications.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The four-channel question, in numbers</h2>
        <p className="text-muted leading-7 mb-4">
          Rigol pays for its extra inputs by splitting one sample budget. Turn on more channels and each one gets a
          smaller share, and the same happens to memory. Hantek splits its budget the same way, but only ever into
          two. The chart shows what each channel gets at every setting both scopes support.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Sample rate each channel receives as you switch inputs on.</>}>
            <BarChart
              items={[
                { label: "DHO804, 1 ch", value: 1250, display: "1.25 GSa/s", highlight: true },
                { label: "DSO2D10, 1 ch", value: 1000, display: "1 GSa/s" },
                { label: "DHO804, 2 ch", value: 625, display: "625 MSa/s each", highlight: true },
                { label: "DSO2D10, 2 ch", value: 500, display: "500 MSa/s each" },
                { label: "DHO804, 4 ch", value: 312.5, display: "312.5 MSa/s each", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Signals captured in one acquisition, analog plus external trigger.</>}>
            <DataTable
              head={["", "DHO804", "DSO2D10"]}
              rows={[
                ["Analog channels", "4", "2"],
                ["External trigger input", "Not listed", "Yes"],
                ["Signal it can generate", "None", "1 (to 25 MHz sine)"],
                ["Samples per cycle at rated bandwidth, all inputs on", "4.5 (312.5 ÷ 70)", "5 (500 ÷ 100)"],
                ["Record per channel, all inputs on", "5 Mpts", "4 Mpts"],
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The 312.5 MSa/s figure sounds low until you put a real signal against it. A 10 MHz SPI clock (illustrative)
          gets about 31 samples per cycle, far more than the two-per-cycle Nyquist floor, so four-channel bus work
          is well inside the DHO804&apos;s comfort zone. The only time it gets tight is when you want 50 MHz-plus
          detail on all four channels at once, and at that point both scopes are near their rated limits anyway.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: an SPI flash chip that reads back garbage</h2>
        <p className="text-muted leading-7 mb-4">
          SPI has four lines: chip select (CS), clock (SCLK), controller-out (MOSI) and controller-in (MISO). A
          typical fault is the chip select going high a clock or two before the last byte ends, which only shows when
          CS and the data are on screen together.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>On the DHO804, probe all four lines and trigger on CS falling.</li>
          <li>Turn on SPI decode so MOSI and MISO appear as hex bytes under the traces.</li>
          <li>Zoom to the end of the frame and check that CS rises only after the final SCLK edge.</li>
          <li>Compare the MISO bytes with what the datasheet says the chip should return.</li>
        </ol>
        <p className="text-muted leading-7">
          On the DSO2D10 you see two of those lines per capture. You can trigger on CS with the external input in
          some setups, but you still swap the probes between MOSI and MISO and assume the fault repeats identically.
          Intermittent bus faults often don&apos;t, which is why channel count matters more here than the
          Hantek&apos;s 30 MHz of extra bandwidth.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: power-up order on a single-board computer</h2>
        <p className="text-muted leading-7 mb-4">
          Many processor boards expect their rails in a set order, say 5 V, then 3.3 V, then 1.8 V, with a reset
          line releasing last (an illustrative sequence; check your board&apos;s datasheet). Four signals, one event:
          you get one look per power cycle.
        </p>
        <p className="text-muted leading-7 mb-4">
          With all four channels on, the DHO804 holds 5 Mpts per channel. At its full 312.5 MSa/s that is
          5,000,000 ÷ 312,500,000 = 16 ms of record, and at an illustrative 1 MSa/s it is 5 s, plenty for a
          sequence that typically plays out over milliseconds. The 12-bit converter also shows small dips and
          overshoots on each rail without zooming in. The DSO2D10 can do two rails per power cycle, so a four-signal
          sequence takes two runs and a guess that the timing didn&apos;t shift between them. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-power-supply-startup-time-with-an-oscilloscope" className={link}>
            measuring power-supply startup time
          </Link>{" "}
          covers the single-shot trigger setup.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: a test bench for amplifier and filter work</h2>
        <p className="text-muted leading-7 mb-4">
          Swap the project and the verdict swaps too. To check a headphone amplifier&apos;s gain, you need a clean
          sine going in and two probes: input and output. Set the DSO2D10&apos;s generator to an illustrative
          100 mV, 1 kHz sine, read both channels and divide: an output of 1 Vpp means a gain of 10, or 20 dB. The
          DHO804 would measure the same two traces and leave two channels idle, and it still needs an external
          generator for the input. For this kind of bench, the Hantek is the complete kit and the Rigol is half of one.
        </p>
        <KeyIdea title="A quick way to decide">
          List your last five projects and the signals you wanted to see together. If any needed more than two, the
          DHO804 saves you repeat captures every time. If all of them were in-and-out pairs, the DSO2D10&apos;s
          generator is worth more to you than two inputs you wouldn&apos;t use.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Project", "Better fit", "Deciding spec"]}
          rows={[
            ["SPI flash, displays, SD cards", "Rigol DHO804", "Four lines in one capture"],
            ["Rail sequencing on a processor board", "Rigol DHO804", "4 channels, 5 Mpts each"],
            ["Brushless motor Hall sensors plus one phase", "Rigol DHO804", "Three Halls and a phase need four inputs"],
            ["Amplifier gain and filter cutoff tests", "Hantek DSO2D10", "Built-in sine source; two inputs suffice"],
            ["Car door or seat module on LIN", "Hantek DSO2D10", "LIN decode listed"],
            ["Fast single-edge timing on logic", "Hantek DSO2D10", "100 MHz, 3.5 ns"],
            ["Running from a USB-C PD power source", "Rigol DHO804", "15 V, 3 A over USB-C"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you like the Rigol&apos;s 12-bit screen but two channels are enough, the{" "}
          <Link href="/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" className={link}>
            DHO802 vs DSO2D10
          </Link>{" "}
          comparison is the closer match, and{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-rigol-dho802" className={link}>
            DHO804 vs DHO802
          </Link>{" "}
          shows exactly what the two extra inputs cost.
        </p>
        <div className="mt-4">
          <Callout title="Motor and battery-pack projects">
            E-bike and drone packs can deliver very high currents, and a scope&apos;s probe ground connects to its
            power source&apos;s ground and, through a mains charger or a connected PC, possibly to earth. Clipping
            that ground onto the wrong node of a motor controller can short the pack through the scope. Reference all
            four probes to the controller&apos;s battery negative, disconnect chargers, and use isolated or
            differential probes for anything floating or mains-fed.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "The Rigol DHO804 is the right buy when your problems involve three or four signals at once: buses, rail sequences and motor sensors, captured together at 12 bits. The Hantek DSO2D10 suits a bench built around in-and-out testing, where its generator does a job the DHO804 can't and two channels are all you ever use.",
  faqs: [
    {
      question: "Is the DHO804 still quick enough when all four channels are running?",
      answer:
        "For most hobby and repair work, yes. Each channel gets 312.5 MSa/s, which is about 4.5 samples per cycle at the scope's 70 MHz rating and about 31 per cycle on an illustrative 10 MHz clock. Bus signals, PWM and supply rails sit far below that. Only very fast edges on all four inputs at once push it.",
    },
    {
      question: "Can I add a signal generator to the DHO804 later?",
      answer:
        "Not inside the scope: Rigol lists no built-in generator for the DHO800 series models we cover. You can pair it with any separate function generator, which also gives you a second output if the generator has two. That costs more desk space than the DSO2D10's built-in output but isn't limited to its 25 MHz sine and 10 MHz square ceiling.",
    },
    {
      question: "Does the DHO804 have an external trigger input like the DSO2D10?",
      answer:
        "Rigol lists four analog inputs for the DHO804 and no separate EXT input. In practice one of the four channels can act as the trigger source, so you still watch three signals while syncing on a fourth. The DSO2D10 has a dedicated external trigger input, which effectively gives it three signal connections.",
    },
    {
      question: "Can the DHO804 run from a power bank?",
      answer:
        "Rigol specifies USB-C power at DC 15 V, 3 A, 45 W maximum. A power bank or charger has to supply the 15 V USB Power Delivery level at 3 A for that to work, so check the bank's output list before relying on it. The DSO2D10 runs from mains and draws under 30 W, per Hantek.",
    },
    {
      question: "Has OhmSavvy tested both of these scopes?",
      answer:
        "Only the DHO804. It carries our Hands-on Tested badge because the site owner bought and uses one, though we don't publish bench measurements from that unit on this page. The DSO2D10 assessment is desk research against Hantek's published specification table, and its rating reflects that.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "Rigol DHO802 vs Hantek DSO2D10", href: "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Rigol DHO804 vs Rigol DS1054Z", href: "/oscilloscopes/rigol-dho804-vs-rigol-ds1054z" },
    { label: "Rigol DS1054Z vs Hantek DSO2D10", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" },
    { label: "Power-supply startup time", href: "/oscilloscopes/how-to-measure-power-supply-startup-time-with-an-oscilloscope" },
  ],
};

export default function RigolDho804VsHantekDso2d10Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
