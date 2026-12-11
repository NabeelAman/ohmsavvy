import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Rigol DHO804 per Rigol's DHO800 data sheet (checked 2026-10-26/2026-11-07, as cited on rigol-dho804-vs-rigol-ds1054z and
// rigol-dho804-vs-rigol-dho802): 70 MHz, 5 ns typical rise, 4 analog channels (no EXT listed), 12-bit, 1.25 GSa/s / 625 /
// 312.5 MSa/s, 25 / 10 / 5 Mpts, 30,000 wfms/s vector and 1,000,000 UltraAcquire, 500 uV/div (magnified 1 mV/div),
// CAT I 300 Vrms, decode Parallel, RS232/UART, I2C, SPI, CAN, 7-inch 1024 x 600 touchscreen, HDMI, USB-C 15 V 3 A (45 W
// max), 1.78 kg; no generator or logic channels. Owner-tested (handsOnTested); no measurements are published here.
// Siglent SDS1202X-E per siglentna.com SDS1000X-E series page and data sheet (checked 2026-10-24/26, as cited on
// siglent-sds1104x-e-vs-siglent-sds1202x-e and rigol-ds1054z-vs-siglent-sds1202x-e): 200 MHz, 2 channels + EXT trigger
// input, 1 GSa/s (1 ch) / 500 MSa/s (2 ch), 14 Mpts (1 ch) / 7 Mpts per channel, 8-bit, 500 uV/div to 10 V/div,
// 100,000 wfm/s (400,000 sequence), 7-inch 800 x 480, IIC/SPI/UART/RS232/CAN/LIN trigger and decode, 100-240 V AC;
// MSO, AWG, Bode plot and Wi-Fi for the four-channel models only. Rise time not in our sources: 1.75 ns is the 0.35 / BW
// estimate. Displayed-edge, 3-5x range and samples-per-cycle figures are arithmetic; jobs are illustrative.
const path = "/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e";
const rigol = picks.find((p) => p.name === "Rigol DHO804")!;
const siglent = picks.find((p) => p.name === "Siglent SDS1202X-E")!;

export const metadata = buildMetadata({
  title: "DHO804 vs SDS1202X-E: Home Lab Buying Guide",
  description:
    "Rigol DHO804 vs Siglent SDS1202X-E for a home lab: four 70 MHz 12-bit channels against two 200 MHz channels with a 100,000 wfm/s update rate.",
  path: "/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e",
  image: rigol.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DHO804 vs Siglent SDS1202X-E for a Home Lab",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "This is width against speed. The Rigol DHO804 watches four signals at once with 12-bit detail, up to 70 MHz. The Siglent SDS1202X-E watches two, but at 200 MHz, almost three times the bandwidth. Buy the Siglent if your hard problems are fast edges on one or two nodes, such as switching-regulator ringing or 40 MHz-plus clocks. Buy the Rigol if they involve several slower signals together.",
  a: {
    pick: rigol,
    imageAlt: "Rigol DHO804 12-bit four-channel oscilloscope, front panel",
    chooseIf: [
      "Your faults involve three or four related signals: a bus with its chip select, a rail sequence, a motor's Hall sensors",
      "Your fastest signals stay below roughly 20 MHz, inside a 70 MHz scope's comfortable range",
      "You care about amplitude detail on slow signals, where 12 bits beat 8",
      "You want the scope our owner has tested, in a 1.78 kg USB-C body",
    ],
  },
  b: {
    pick: siglent,
    imageAlt: "Siglent SDS1202X-E two-channel 200 MHz oscilloscope, front panel",
    chooseIf: [
      "You look at the switch node of a buck or boost converter and need to see its edges and ringing honestly",
      "You work with clocks of 40 to 60 MHz, which only a 200 MHz scope covers comfortably",
      "You want an external trigger input so both channels stay free for signals",
      "You decode LIN as well as CAN on vehicle or industrial modules",
    ],
  },
  extraSpecs: [
    { label: "Analog inputs", a: "4", b: "2 + external trigger" },
    { label: "Bandwidth, rise time", a: "70 MHz; 5 ns typical", b: "200 MHz; ≈ 1.75 ns (0.35 ÷ BW estimate)" },
    { label: "Sample rate, 1 channel / all on", a: "1.25 GSa/s / 312.5 MSa/s (4 ch)", b: "1 GSa/s / 500 MSa/s (2 ch)" },
    { label: "Memory", a: "25 Mpts (1 ch); 5 Mpts (4 ch)", b: "14 Mpts (1 ch); 7 Mpts per channel (2 ch)" },
    { label: "Vertical resolution", a: "12-bit", b: "8-bit" },
    { label: "Most sensitive scale", a: "500 µV/div (magnified 1 mV/div)", b: "500 µV/div" },
    { label: "Waveform update rate", a: "30,000 wfms/s; 1,000,000 UltraAcquire", b: "100,000 wfm/s (400,000 in sequence mode)" },
    { label: "Serial decoding", a: "UART, I2C, SPI, CAN, parallel", b: "I2C, SPI, UART, CAN, LIN (trigger and decode)" },
    { label: "Display", a: "7-inch 1024 × 600 capacitive touchscreen, HDMI", b: "7-inch 800 × 480" },
    { label: "Options", a: "No generator or logic channels listed", b: "MSO, AWG and Bode plot are four-channel-model options only" },
    { label: "Power", a: "USB-C 15 V 3 A (45 W max)", b: "Mains, 100–240 V AC" },
  ],
  differences: [
    "Channels: four on the DHO804, two plus an external trigger input on the SDS1202X-E.",
    "Bandwidth: 200 MHz against 70 MHz. By the 0.35 ÷ bandwidth estimate the Siglent's rise time is about 1.75 ns, against Rigol's 5 ns typical.",
    "Per-channel sampling with every input on: 500 MSa/s across two on the Siglent, 312.5 MSa/s across four on the Rigol.",
    "Resolution: 12-bit on the Rigol, 8-bit on the Siglent per its data sheet. Both reach 500 µV/div.",
    "Update rate: 100,000 wfm/s normal on the Siglent; 30,000 vector and 1,000,000 UltraAcquire on the Rigol.",
    "Neither has a built-in generator; Siglent reserves its MSO, AWG and Bode options for four-channel models, so the SDS1202X-E stays a two-channel scope.",
    "The DHO804 is hands-on tested by our owner; the SDS1202X-E is desk research.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Width or speed: the numbers</h2>
        <p className="text-muted leading-7 mb-4">
          The three-to-five-times rule says a scope shows a signal faithfully when its bandwidth is three to five
          times the signal&apos;s frequency. Apply it to each scope and you get the range of signals each one handles
          comfortably. Then multiply by the number of channels each can show at once.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Comfortable signal range by the 3–5× rule: bandwidth ÷ 5 to bandwidth ÷ 3.</>}>
            <BarChart
              items={[
                { label: "SDS1202X-E (200 MHz)", value: 67, display: "≈ 40–67 MHz", highlight: true },
                { label: "DHO804 (70 MHz)", value: 23, display: "≈ 14–23 MHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Signals on screen together, and the per-channel rate each gets.</>}>
            <DataTable
              head={["", "DHO804", "SDS1202X-E"]}
              rows={[
                ["Analog traces at once", "4", "2"],
                ["Rate per trace, all on", "312.5 MSa/s", "500 MSa/s"],
                ["Record per trace, all on", "5 Mpts", "7 Mpts"],
                ["Extra trigger-only input", "Not listed", "EXT"],
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The chart shows how lopsided the speed gap is: the Siglent&apos;s comfortable range starts above where the
          Rigol&apos;s ends. For an Arduino, an ESP32 or most sensor buses that gap is irrelevant, because those signals
          sit well under 20 MHz. It becomes the whole story the moment you probe a fast edge.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: ringing on a buck converter&apos;s switch node</h2>
        <p className="text-muted leading-7 mb-4">
          A small synchronous buck converter can switch its node in a few nanoseconds and ring afterward. Say the
          real edge takes 3 ns (illustrative). A scope adds its own rise time, and the usual estimate for what you see
          is the square root of the two squared and summed:
        </p>
        <DataTable
          head={["Scope", "Scope rise time", "Displayed edge", "Error"]}
          rows={[
            ["Siglent SDS1202X-E", "≈ 1.75 ns (estimate)", "√(9 + 3.1) ≈ 3.5 ns", "≈ +16%"],
            ["Rigol DHO804", "5 ns (typical)", "√(9 + 25) ≈ 5.8 ns", "≈ +94%"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          On the DHO804 the edge looks nearly twice as slow as it is, and fast ringing after it is smoothed away, so
          you could miss an overshoot that stresses the MOSFETs. The SDS1202X-E shows the edge close to true. Two
          channels are usually enough for this job: switch node on CH1, output ripple or a gate signal on CH2. Our
          guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-a-switching-power-supply-waveform-with-an-oscilloscope" className={link}>
            measuring a switching power supply waveform
          </Link>{" "}
          covers the short ground spring you need, since a long ground lead adds ringing of its own.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: a brushless motor controller with three Hall sensors</h2>
        <p className="text-muted leading-7 mb-4">
          Now a job where speed barely matters. A three-phase brushless motor controller reads three Hall sensors
          and switches three phases. Commutation faults usually show as one Hall edge arriving at the wrong moment
          relative to the others, at frequencies in the hundreds of hertz to a few kilohertz (illustrative).
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>On the DHO804, put Hall A, B and C on CH1–CH3 and one phase voltage, through a suitable attenuating probe, on CH4.</li>
          <li>Trigger on Hall A rising and check that the six Hall states step through in order.</li>
          <li>Look at where the phase switches relative to each Hall edge; a late or early switch points to the fault.</li>
        </ol>
        <p className="text-muted leading-7">
          The SDS1202X-E sees two of those four signals per capture. Its EXT input can trigger on a third, but the
          sequence itself needs all three Halls drawn together. At these frequencies the Rigol&apos;s 70 MHz is vast
          overkill and its four inputs are what count, plus 12 bits if you also want to read the current-sense
          voltage on a shunt.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: a 50 MHz clock on an FPGA board</h2>
        <p className="text-muted leading-7 mb-4">
          An FPGA development board running from a 50 MHz oscillator (illustrative) puts its fundamental inside the
          SDS1202X-E&apos;s comfortable range, and inside the DHO804&apos;s 70 MHz rating but far beyond its comfortable 14–23 MHz. On the
          Rigol the clock would appear close to a sine with reduced amplitude, since its harmonics at 150 MHz and
          above are filtered out. The Siglent shows a rounded square with visible edges, and with both channels on it
          still takes 10 samples per cycle (500 ÷ 50). If you are moving into FPGA or faster microcontroller work, that
          is a strong reason to give up two channels.
        </p>
        <KeyIdea title="Which problem do you have more often?">
          Fast single nodes, such as switch nodes, oscillators and high-speed clocks, need the SDS1202X-E&apos;s
          200 MHz. Several slow signals in a timing relationship, such as buses, sequences and sensors, need the
          DHO804&apos;s four channels. Most hobby benches meet the second kind more often.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Project", "Better fit", "Deciding spec"]}
          rows={[
            ["Buck or boost switch-node edges and ringing", "Siglent SDS1202X-E", "200 MHz, ≈ 1.75 ns rise (estimate)"],
            ["FPGA or 40–60 MHz clocks", "Siglent SDS1202X-E", "Comfortable to roughly 40–67 MHz"],
            ["Brushless motor Halls plus a phase", "Rigol DHO804", "Four inputs in one capture"],
            ["SPI with chip select and both data lines", "Rigol DHO804", "Four inputs at 312.5 MSa/s each"],
            ["Sensor drift and millivolt noise", "Rigol DHO804", "12-bit vs 8-bit"],
            ["Car modules on LIN", "Siglent SDS1202X-E", "LIN trigger and decode listed"],
            ["Bench that moves or runs from USB-C PD", "Rigol DHO804", "1.78 kg, USB-C 15 V"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want the Siglent&apos;s speed with four channels, the SDS1104X-E trades 200 MHz for 100 MHz; see{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" className={link}>
            SDS1104X-E vs SDS1202X-E
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" className={link}>
            DHO804 vs SDS1104X-E
          </Link>
          . For 12 bits at 100 MHz on four channels, see{" "}
          <Link href="/oscilloscopes/rigol-dho814-vs-rigol-dho804" className={link}>
            DHO814 vs DHO804
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Off-line supplies are a different job">
            The buck converter example above is a low-voltage DC-to-DC stage. The switch node of a supply that runs
            directly from the mains sits at mains potential and is not something either scope can probe with a
            standard passive probe and ground clip. Rigol rates the DHO804&apos;s inputs CAT I, and the
            SDS1202X-E&apos;s grounds are earthed through its power cord. Use a high-voltage differential probe, or
            leave off-line supply repair to a qualified technician.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Siglent SDS1202X-E if your toughest measurements are fast edges and clocks on one or two nodes: 200 MHz, a 100,000 wfm/s update rate and an external trigger make it the faster two-channel scope. Choose the Rigol DHO804 if your problems involve several slower signals at once: four 12-bit channels, a touchscreen and a 1.78 kg USB-C body, and it is the one our owner has tested.",
  faqs: [
    {
      question: "Is 200 MHz overkill for a hobby bench?",
      answer:
        "For microcontroller buses, audio and sensors, yes: those signals sit far below 20 MHz, where a 70 MHz scope is already comfortable. It stops being overkill when you probe switching-regulator edges, oscillators above about 25 MHz or FPGA clocks. If those are on your list, the SDS1202X-E's extra bandwidth will matter more than two extra channels.",
    },
    {
      question: "Can the SDS1202X-E be upgraded with logic channels or a generator?",
      answer:
        "Not according to Siglent's SDS1000X-E sources. The 16-channel MSO probe, the USB AWG module, Bode plot and Wi-Fi are listed for the four-channel models, so the SDS1202X-E stays a two-channel analog scope. The DHO804 doesn't offer a generator or logic channels either, so plan on a separate instrument with either.",
    },
    {
      question: "What does the SDS1202X-E's external trigger input add?",
      answer:
        "It lets a third signal, such as a frame sync or a PWM carrier, start the capture without using CH1 or CH2. The EXT signal isn't drawn as a trace or decoded. On a two-channel scope that keeps both analog inputs for the signals you actually want to see. Rigol lists four analog inputs and no separate EXT input for the DHO804.",
    },
    {
      question: "Which is better for measuring a switching power supply?",
      answer:
        "For edges, ringing and dead time on a low-voltage converter's switch node, the SDS1202X-E: its 200 MHz shows nanosecond edges far closer to true. For slow ripple on the output, the DHO804's 12-bit converter draws the waveform with finer steps. Both reach 500 µV/div. Off-line, mains-side measurements need a differential probe on either scope.",
    },
    {
      question: "Has OhmSavvy tested both of these scopes?",
      answer:
        "Only the DHO804, which carries our Hands-on Tested badge because the site owner bought and uses one; we don't publish bench measurements from it on this page. The SDS1202X-E assessment is desk research against Siglent's data sheet and series page. Its rise-time figure here is the standard 0.35 ÷ bandwidth estimate, not a Siglent number.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DHO804 vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-E vs Siglent SDS1202X-E", href: "/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" },
    { label: "Rigol DS1054Z vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1202x-e" },
    { label: "Rigol DHO814 vs Rigol DHO804", href: "/oscilloscopes/rigol-dho814-vs-rigol-dho804" },
    { label: "Siglent SDS1202X-E vs Hantek DSO2D10", href: "/oscilloscopes/siglent-sds1202x-e-vs-hantek-dso2d10" },
    { label: "Measuring a switching supply waveform", href: "/oscilloscopes/how-to-measure-a-switching-power-supply-waveform-with-an-oscilloscope" },
  ],
};

export default function RigolDho804VsSiglentSds1202xePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
