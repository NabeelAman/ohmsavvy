import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, ScopeScreen } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Hantek DSO2C10 and DSO2D10: shared 8 Mpts (1 ch) / 4 Mpts (2 ch) memory, 8-bit with 12-bit high-resolution mode, UART/RS232, I2C, SPI,
// CAN and LIN trigger and decode, 7-inch 800 × 480, under 30 W, 1900 g series weight; generator row "1CH" for DSO2D10 and "-" for DSO2C10;
// generator 200 MSa/s, 12-bit, 25 MHz, sine/square/ramp/Exp/noise/DC, Arb1–Arb4, 4 KSa length, 10 mV–7 Vpp high impedance,
// 5 mV–3.5 Vpp into 50 Ω, 50 Ω output impedance, per http://www.hantek.com/products/detail/17182 (checked 2026-10-24).
// Also per the same page (checked 2026-11-08, as cited on hantek-dso2d15-vs-hantek-dso2d10): generator sine to 25 MHz,
// square/pulse/arbitrary to 10 MHz, triangle to 1 MHz; external trigger input on the generator models; 1900 g.
// The ±3.5 V (high-Z) / ±1.75 V (50 Ω) DC offset figures are carried over from this page's earlier version.
// Points-per-cycle, amplitude-step and offset arithmetic below are calculations; job examples are illustrative.

const path = "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10";

const c10 = picks.find((p) => p.name === "Hantek DSO2C10")!;
const d10 = picks.find((p) => p.name === "Hantek DSO2D10")!;

export const metadata = buildMetadata({
  title: "Hantek DSO2C10 vs DSO2D10: Generator or Not?",
  description:
    "Hantek DSO2C10 vs Hantek DSO2D10: one 100 MHz two-channel scope, sold with or without a 25 MHz signal generator. What the extra output does and who needs it.",
  path: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10",
  image: c10.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Hantek DSO2C10 vs Hantek DSO2D10",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Buy the DSO2D10 only if you will feed signals into circuits; otherwise the DSO2C10 is the same scope for less. Hantek's DSO2000 table gives both 100 MHz, two channels, 1 GSa/s, 8 Mpts and five serial decoders. The D model adds one generator output (sine to 25 MHz, square and arbitrary to 10 MHz), and Hantek ties the external trigger input to the generator models too.",
  a: {
    pick: c10,
    imageAlt: "Hantek DSO2C10 two-channel 100 MHz digital storage oscilloscope, front view",
    chooseIf: [
      "You debug firmware by watching buses the board already drives: I2C, SPI, UART, CAN or LIN",
      "You fix gear that makes its own signals, such as power supplies, motor drivers and PWM controllers",
      "You already own a function generator, or a spare microcontroller can make your test pulses",
    ],
  },
  b: {
    pick: d10,
    reviewHref: "/oscilloscopes/hantek-dso2d10-review",
    imageAlt: "Hantek DSO2D10 two-channel oscilloscope with built-in waveform generator, front view",
    chooseIf: [
      "You write firmware that reads sensors and want to fake a sensor signal without the real hardware",
      "You build or repair audio and analog stages and need a sine to push through them",
      "You want an external trigger input, which Hantek lists only on its generator-equipped models",
    ],
  },
  extraSpecs: [
    { label: "Built-in generator", a: "None", b: "1 channel, 200 MSa/s, 12-bit" },
    { label: "Generator frequency limits", a: "Not applicable", b: "Sine 25 MHz; square, pulse, arbitrary 10 MHz; triangle 1 MHz" },
    {
      label: "Generator waveforms",
      a: "Not applicable",
      b: "Sine, square, ramp, exponential, noise, DC; 4 arbitrary slots (4 KSa each)",
    },
    { label: "Generator output", a: "Not applicable", b: "10 mV–7 Vpp (high impedance); 5 mV–3.5 Vpp (50 Ω)" },
    { label: "External trigger input", a: "Not listed (Hantek ties it to generator models)", b: "Yes" },
    { label: "Bandwidth, channels", a: "100 MHz, 2", b: "100 MHz, 2" },
    { label: "Memory depth", a: "8 Mpts (1 ch); 4 Mpts (2 ch)", b: "8 Mpts (1 ch); 4 Mpts (2 ch)" },
    { label: "Vertical resolution", a: "8-bit; high-res mode up to 12-bit", b: "8-bit; high-res mode up to 12-bit" },
    { label: "Serial trigger and decode", a: "UART/RS232, I2C, SPI, CAN, LIN", b: "UART/RS232, I2C, SPI, CAN, LIN" },
    { label: "Display, power, weight", a: "7-inch 800 × 480; mains, under 30 W; 1.9 kg", b: "7-inch 800 × 480; mains, under 30 W; 1.9 kg" },
  ],
  differences: [
    "Generator: one output on the DSO2D10, none on the DSO2C10. The generator row is where Hantek's table splits the two models.",
    "Generator ceilings depend on the shape: 25 MHz for sine, 10 MHz for square, pulse and arbitrary, 1 MHz for triangle.",
    "External trigger: Hantek lists the EXT input on its generator models, so the DSO2D10 has one and the DSO2C10 shouldn't be expected to.",
    "Scope side identical: 100 MHz, 1 GSa/s on one channel and 500 MSa/s on two, 8 and 4 Mpts, 8-bit with a high-res mode up to 12-bit.",
    "Decoding identical: UART/RS232, I2C, SPI, CAN and LIN trigger and decode on both.",
    "The DSO2C10's panel still shows WAVE GEN and GEN OUT markings from the shared chassis; Hantek's table shows a dash for its generator.",
    "Both are desk research in our roundup at a 4.3 rating; neither carries our Hands-on Tested badge.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What the generator can and can&apos;t make</h2>
        <p className="text-muted leading-7 mb-4">
          Since the two scopes acquire identically, the whole decision rests on the DSO2D10&apos;s output. Its
          headline 25 MHz applies to sine waves only. Shapes with sharp corners top out lower, which matters if you
          bought it to clock a digital circuit.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Highest frequency Hantek lists for each DSO2D10 output shape. Log scale.</>}>
            <BarChart
              log
              items={[
                { label: "Sine", value: 25, display: "25 MHz", highlight: true },
                { label: "Square / pulse", value: 10, display: "10 MHz" },
                { label: "Arbitrary", value: 10, display: "10 MHz" },
                { label: "Triangle", value: 1, display: "1 MHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Generator points per cycle at each ceiling, from its 200 MSa/s output rate.</>}>
            <DataTable
              head={["Output", "Points per cycle"]}
              rows={[
                ["25 MHz sine", "8 (200 ÷ 25)"],
                ["10 MHz square", "20 (200 ÷ 10)"],
                ["1 MHz triangle", "200 (200 ÷ 1)"],
                ["Amplitude step, 7 Vpp at 12-bit", "≈ 1.7 mV (7 V ÷ 4,096)"],
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Eight points per cycle is enough to rebuild a smooth sine after output filtering, which is the general
          reason sine ranges run higher than square ranges on generators of this type. For the jobs most buyers have
          in mind, audio tones, sensor pulses, PWM at a few kilohertz, the output has room to spare.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: faking a wheel-speed sensor for firmware</h2>
        <p className="text-muted leading-7 mb-4">
          Suppose you are writing code that reads a Hall-effect speed sensor on a 3.3 V microcontroller pin, and the
          real wheel isn&apos;t on the bench yet (illustrative). The DSO2D10 can stand in for it:
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>Choose square wave, 200 Hz, amplitude 3.3 Vpp into high impedance.</li>
          <li>Set a +1.65 V DC offset so the output swings 0 V to 3.3 V instead of −1.65 V to +1.65 V. Hantek lists ±3.5 V of offset into high impedance, so this fits.</li>
          <li>Connect the output to the input pin and CH1; put CH2 on a debug pin your code toggles on each detected edge.</li>
          <li>Sweep the frequency up and watch for the point where CH2 stops keeping pace with CH1.</li>
        </ol>
        <p className="text-muted leading-7">
          To mimic a dirtier sensor, load a hand-drawn pulse into one of the four 4 KSa arbitrary slots, with a slow
          rising edge or a bounce. The DSO2C10 can watch the same pins and decode the result, but it can&apos;t make
          the input, so you would need a second board or a separate generator. Always check the offset before
          connecting: a forgotten 0 V offset swings the pin 1.65 V below ground, outside most microcontrollers&apos;
          ratings.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: finding where a preamp starts to clip</h2>
        <p className="text-muted leading-7 mb-4">
          Take an illustrative op-amp preamp with a gain of 10 running from a 9 V battery, whose output can swing
          only about ±4 V. Feed a 1 kHz sine from the DSO2D10 to the input and CH1, put CH2 on the output, and raise
          the amplitude. At 0.5 Vpp in, you expect 5 Vpp out with clean peaks. Near 0.8 Vpp in, the expected 8 Vpp
          output reaches the ±4 V limit and the peaks flatten. The 12-bit generator steps its amplitude in about
          1.7 mV increments at full scale, fine enough to find that point closely.
        </p>
        <p className="text-muted leading-7">
          The same test on a DSO2C10 needs another signal source. A phone headphone jack or a microcontroller&apos;s
          PWM can make a tone, but neither gives you a calibrated amplitude to read back, which is the whole point.
          Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-frequency-with-an-oscilloscope" className={link}>
            measuring frequency with an oscilloscope
          </Link>{" "}
          covers reading the traces either way.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: debugging a CAN link on a robot</h2>
        <p className="text-muted leading-7 mb-4">
          Here the circuit makes all the signals. You probe CAN-H and CAN-L, set the trigger on a frame ID, and read
          the decoded bytes. Both scopes list the same CAN and LIN trigger and decode, the same 1 GSa/s and the same
          memory, so the DSO2D10&apos;s generator sits unused through the whole session. For a buyer whose work looks
          like this most weeks, the DSO2C10 is the sensible choice. Our{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope-to-diagnose-a-uart-communication-problem" className={link}>
            UART troubleshooting guide
          </Link>{" "}
          shows the same decode-and-trigger approach on a simpler bus.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 items-start">
          <Figure
            caption={
              <>
                Illustration: the DSO2D10 driving a low-pass stage. CH1 is the generator&apos;s sine at the input;
                CH2 is the smaller, delayed output above the cutoff.
              </>
            }
          >
            <ScopeScreen
              wave="sine"
              cycles={3}
              amplitude={2.2}
              offset={1.4}
              second={{ wave: "sine", cycles: 3, amplitude: 1, offset: -1.6, shift: 0.6, label: "CH2 stage out" }}
              labels={{ left: "CH1 gen out", right: "illustrative" }}
            />
          </Figure>
          <KeyIdea title="Count your stimulus jobs">
            Look back at your last ten bench sessions. If fewer than two needed a signal you had to supply, the
            DSO2C10 covers you. If several did, the DSO2D10 pays for itself the first time you skip buying a
            separate generator.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your work", "Better fit", "Deciding factor"]}
          rows={[
            ["Bus decoding on running boards", "Hantek DSO2C10", "Identical decoders; no generator needed"],
            ["Firmware that reads sensors not yet built", "Hantek DSO2D10", "Square and arbitrary outputs fake the input"],
            ["Audio preamps and filters", "Hantek DSO2D10", "Calibrated sine to 25 MHz, 10 mV to 7 Vpp"],
            ["Power-supply ripple and startup", "Hantek DSO2C10", "Circuit supplies the signal"],
            ["Syncing on a third signal via EXT", "Hantek DSO2D10", "External trigger listed on generator models"],
            ["Bench already has a function generator", "Hantek DSO2C10", "A second source adds little"],
            ["Clocking digital logic above 10 MHz", "Neither", "Square output stops at 10 MHz"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If two channels already feel tight, see{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-hantek-dso2d10" className={link}>
            Rigol DHO804 vs Hantek DSO2D10
          </Link>{" "}
          for a four-channel alternative. The faster sibling of the generator model is covered on{" "}
          <Link href="/oscilloscopes/hantek-dso2d15-vs-hantek-dso2d10" className={link}>
            Hantek DSO2D15 vs DSO2D10
          </Link>
          , and the DSO2C10 against a portable rival on{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" className={link}>
            Hantek DSO2C10 vs FNIRSI 1014D
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Don't back-feed the generator">
            The DSO2D10&apos;s output is a 50 Ω signal source, not a power supply. Connecting it to a node that is
            already driven, such as a powered supply rail or another output, can damage the generator or the
            circuit. And like any mains-powered bench scope, its probe grounds and generator ground are normally
            earthed, so keep both off mains-referenced nodes and use a differential probe there.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "The DSO2C10 and DSO2D10 are the same 100 MHz, two-channel scope with the same decoders. Pay for the DSO2D10 if you will regularly fake sensor inputs, drive audio stages or want the external trigger input; choose the DSO2C10 if your scope will mostly watch and decode signals your circuits already make.",
  faqs: [
    {
      question: "Does the Hantek DSO2C10 have an external trigger input?",
      answer:
        "Hantek's DSO2000 spec table lists the external trigger input on the generator-equipped models, so don't count on one on the DSO2C10. If you need to start a capture from a third signal, such as a reset or frame sync, while both channels watch other lines, that points to the DSO2D10.",
    },
    {
      question: "Can I safely connect the DSO2D10's generator to a 3.3 V microcontroller pin?",
      answer:
        "Yes, if you set it up first. Choose 3.3 Vpp into high impedance and add a +1.65 V DC offset so the output swings 0 to 3.3 V. Without the offset, a 3.3 Vpp wave swings 1.65 V below ground, which most microcontroller inputs aren't rated for. Check the settings on CH1 before connecting to the pin.",
    },
    {
      question: "Why does the DSO2D10's square wave stop at 10 MHz when the sine reaches 25 MHz?",
      answer:
        "Hantek lists 25 MHz for sine and 10 MHz for square, pulse and arbitrary output. Sharp edges need many points per cycle: at the generator's 200 MSa/s a 10 MHz square gets 20 points, while a sine can be rebuilt smoothly from fewer. Plan on 10 MHz as the ceiling for clock-like test signals.",
    },
    {
      question: "Is a DSO2C10 plus a separate function generator better than one DSO2D10?",
      answer:
        "It can be, if you need two outputs, higher frequencies or a generator you can move around the bench independently. The DSO2D10's single output suits one-signal tests and saves a second power cord and footprint. If your stimulus needs are occasional, one DSO2D10 is simpler; if they are central to your work, a dedicated generator is more flexible.",
    },
    {
      question: "Why does the DSO2C10 show WAVE GEN markings if it has no generator?",
      answer:
        "Both models share a chassis and front panel, so the markings carry over. Hantek's specification table shows a dash in the generator row for the DSO2C10, and that is the source to trust. If a listing describes a signal output on a DSO2C10, treat it as an error rather than a feature.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "Hantek DSO2D15 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2d15-vs-hantek-dso2d10" },
    { label: "Hantek DSO2C10 vs FNIRSI 1014D", href: "/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" },
    { label: "Hantek 6022BE vs Hantek DSO2D10", href: "/oscilloscopes/hantek-6022be-vs-hantek-dso2d10" },
    { label: "Rigol DHO802 vs Hantek DSO2D10", href: "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function HantekDso2c10VsHantekDso2d10Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
