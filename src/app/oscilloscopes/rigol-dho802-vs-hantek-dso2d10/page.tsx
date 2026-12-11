// Rigol DHO802 per Rigol's DHO800 data sheet (linked from rigolna.com/products/digital-oscilloscopes/dho800/, checked
// 2026-11-07/08, as cited on rigol-dho804-vs-rigol-dho802 and rigol-ds1202z-e-vs-rigol-dho802): 70 MHz, 5 ns typical
// rise time, 2 + EXT channels, 12-bit, 1.25 GSa/s single / 625 MSa/s both, 25 / 10 Mpts, 30,000 wfms/s vector and
// 1,000,000 wfms/s UltraAcquire, 500,000-frame recording, 500 uV/div (magnified 1 mV/div setting) to 10 V/div,
// CAT I 300 Vrms / 400 Vpk max input, standard decode Parallel, RS232/UART, I2C, SPI, CAN, 7-inch 1024 x 600 capacitive
// touchscreen, HDMI, LAN, USB-C DC 15 V 3 A (45 W max), 265.35 x 161.75 x 77.38 mm, 1.78 kg, two 150 MHz passive probes.
// Hantek DSO2D10 per hantek.com/products/detail/17182 (checked 2026-10-24 and 2026-11-08, as cited on
// rigol-ds1054z-vs-hantek-dso2d10, hantek-dso2d15-vs-hantek-dso2d10 and hantek-dso2d10-review): 100 MHz, 3.5 ns rise time
// at the BNC, 2 channels plus an external trigger input, 1 GSa/s (1 ch) / 500 MSa/s (2 ch), 8 Mpts (1 ch) / 4 Mpts (2 ch),
// 8-bit with a high-resolution mode up to 12-bit, 2 mV/div to 10 V/div, 300 V CAT II max input (10X probe), UART/RS232,
// I2C, SPI, CAN and LIN trigger and decode, 7-inch 800 x 480, mains, under 30 W, 1900 g, 318 x 110 x 150 mm, Hantek notes
// bandwidth falls to 6 MHz with a 1X probe; generator 1 channel, 200 MSa/s, 12-bit, sine to 25 MHz, square/pulse/arbitrary
// to 10 MHz, 10 mV-7 Vpp into high impedance, 5 mV-3.5 Vpp into 50 ohm. Waveform update rate not stated by Hantek.
// Step sizes, record times and filter values below are arithmetic on these specs or labeled illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, ScopeScreen } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

const path = "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10";

export const metadata = buildMetadata({
  title: "Rigol DHO802 vs Hantek DSO2D10 for a Home Lab",
  description:
    "Rigol DHO802 vs Hantek DSO2D10 for a home lab: two 12-bit channels and a touchscreen against two 100 MHz channels with a built-in waveform generator.",
  path: "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DHO802 vs Hantek DSO2D10",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Both are two-channel bench scopes, so the choice is about what each does with those two inputs. Pick the Rigol DHO802 if you mostly look at small signals, such as supply ripple, sensor outputs and audio noise, where its native 12-bit converter, 500 µV/div floor and 10 Mpts per channel pay off. Pick the Hantek DSO2D10 if your bench has no signal source: its built-in 25 MHz generator lets one box both stimulate a circuit and measure the result.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DHO802")!,
    imageAlt: "Rigol DHO802 12-bit two-channel oscilloscope, front panel",
    chooseIf: [
      "You measure millivolt-level ripple or sensor noise and want 12 bits without switching into a special mode",
      "You want to capture long serial bursts: 10 Mpts per channel with both on, against 4 Mpts on the Hantek",
      "You chase rare glitches and want Rigol's 1,000,000 wfms/s UltraAcquire mode",
      "You already own a function generator, or never need one",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hantek DSO2D10")!,
    reviewHref: "/oscilloscopes/hantek-dso2d10-review",
    imageAlt: "Hantek DSO2D10 oscilloscope with built-in waveform generator",
    chooseIf: [
      "You want to plot a filter or amplifier response without buying a separate signal generator",
      "Your test signals fit the generator: sine to 25 MHz, square or arbitrary to 10 MHz, up to 7 Vpp",
      "You work on automotive or industrial buses and want LIN decode alongside CAN, which the DHO802 doesn't list",
      "You care about edge detail: 100 MHz and a 3.5 ns rise time against 70 MHz and 5 ns",
    ],
  },
  extraSpecs: [
    { label: "Inputs", a: "2 + external trigger", b: "2 + external trigger" },
    { label: "Sample rate, both channels on", a: "625 MSa/s per channel", b: "500 MSa/s per channel" },
    { label: "Memory, 1 / 2 channels", a: "25 / 10 Mpts", b: "8 / 4 Mpts" },
    { label: "Vertical resolution", a: "12-bit", b: "8-bit; high-res mode up to 12-bit" },
    { label: "Most sensitive scale", a: "500 µV/div (magnified 1 mV/div)", b: "2 mV/div" },
    { label: "Rise time", a: "5 ns typical", b: "3.5 ns at the BNC" },
    { label: "Waveform rate", a: "30,000 wfms/s; 1,000,000 UltraAcquire", b: "Not stated" },
    { label: "Display", a: "7-inch 1024 × 600 capacitive touchscreen", b: "7-inch 800 × 480" },
    { label: "Built-in generator", a: "None", b: "1 ch: sine to 25 MHz, square/arbitrary to 10 MHz" },
    { label: "Serial decoding", a: "Parallel, UART, I2C, SPI, CAN", b: "UART, I2C, SPI, CAN, LIN" },
    { label: "Power, size, weight", a: "USB-C 15 V; 265 × 162 × 77 mm; 1.78 kg", b: "Mains, under 30 W; 318 × 110 × 150 mm; 1.9 kg" },
  ],
  differences: [
    "Generator: the Hantek has one output (sine to 25 MHz, square and arbitrary to 10 MHz, 10 mV to 7 Vpp into high impedance); the DHO802 has none.",
    "Resolution: the DHO802 digitizes at 12 bits all the time; the DSO2D10 is 8-bit with a high-resolution mode that reaches up to 12 bits.",
    "Memory with both channels on: 10 Mpts per channel on the Rigol against 4 Mpts on the Hantek, so the Rigol holds 2.5 times the record.",
    "Speed: 100 MHz and 3.5 ns on the Hantek against 70 MHz and 5 ns on the Rigol; with both channels on the Rigol samples faster, 625 against 500 MSa/s.",
    "Sensitivity: the DHO802 reaches 500 µV/div (a magnified 1 mV/div setting); the DSO2D10's most sensitive scale is 2 mV/div.",
    "Decoders overlap on UART, I2C, SPI and CAN; Rigol adds parallel, Hantek adds LIN.",
    "Neither carries our Hands-on Tested badge; both are assessed as desk research against Rigol's and Hantek's published specifications.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Same two inputs, two different benches</h2>
        <p className="text-muted leading-7 mb-4">
          A two-channel scope is the usual first instrument for a home lab, and both of these sit in that slot. What
          separates them is the job each was built around. The DSO2D10 is a stimulus-and-response tool: it makes a
          test signal and watches what the circuit does to it. The DHO802 is a capture-and-inspect tool: it sees
          smaller detail, holds longer records and refreshes its display much faster when hunting for a rare event.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Record length per channel with both inputs running, from each maker&apos;s spec table.</>}>
            <BarChart
              items={[
                { label: "DHO802, 2 ch on", value: 10, display: "10 Mpts", highlight: true },
                { label: "DSO2D10, 2 ch on", value: 4, display: "4 Mpts" },
                { label: "DHO802, 1 ch on", value: 25, display: "25 Mpts" },
                { label: "DSO2D10, 1 ch on", value: 8, display: "8 Mpts" },
              ]}
            />
          </Figure>
          <Figure
            caption={
              <>
                Calculated vertical step at 10 mV/div over 8 divisions (80 mV full scale). The Hantek figure is its
                native 8-bit mode.
              </>
            }
          >
            <BarChart
              items={[
                { label: "DHO802, 12-bit", value: 0.0195, display: "≈ 0.02 mV per level", highlight: true },
                { label: "DSO2D10, 8-bit", value: 0.3125, display: "≈ 0.31 mV per level" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The step-size arithmetic is simple: full scale divided by 2 to the power of the bit count. 80 mV ÷ 4,096 is
          about 0.02 mV for the Rigol; 80 mV ÷ 256 is about 0.31 mV for the Hantek in its normal mode. The Hantek&apos;s
          high-resolution mode narrows that gap. On 8-bit scopes in general, such modes reach their extra bits by
          combining neighboring samples, which trades away some sample rate and noise bandwidth, so it suits slow
          signals better than fast edges. Our{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            memory depth explainer
          </Link>{" "}
          covers why the record-length chart matters as much as the headline sample rate.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: a frequency-response test on a filter</h2>
        <p className="text-muted leading-7 mb-4">
          Take an illustrative RC low-pass filter built from a 1.6 kΩ resistor and a 100 nF capacitor. Its cutoff is
          1 ÷ (2π × 1,600 × 0.0000001), close to 1 kHz. To confirm it you feed in a sine, watch the output and find the
          frequency where the output falls to 0.707 of the input, the −3 dB point, with a 45° phase lag.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>Set the DSO2D10&apos;s generator to a 1 Vpp sine at 100 Hz and wire it to the filter input and CH1.</li>
          <li>Put CH2 on the filter output. At 100 Hz both traces should be nearly the same height.</li>
          <li>Step the generator up through 500 Hz, 1 kHz and 2 kHz, reading CH2&apos;s peak-to-peak each time.</li>
          <li>At about 1 kHz CH2 should read roughly 0.71 Vpp and trail CH1 by about an eighth of a cycle.</li>
        </ol>
        <Figure
          caption={
            <>
              Illustrative screen at the cutoff frequency: CH1 is the generator signal, CH2 the filter output at about
              71% of the amplitude, lagging 45°.
            </>
          }
        >
          <ScopeScreen
            wave="sine"
            cycles={2}
            amplitude={2.4}
            offset={1.2}
            second={{ wave: "sine", cycles: 2, amplitude: 1.7, offset: -1.8, shift: 0.625, label: "CH2 output" }}
            labels={{ left: "CH1 from built-in gen", right: "illustrative" }}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The Hantek does all of that alone. The DHO802 measures the same two traces at least as well, but step 1 needs
          a separate generator on the bench. If that would be your next purchase anyway, the cost and desk-space sums
          tip toward the Hantek. The generator&apos;s limits matter too: it is a single output, so it can&apos;t make
          two phase-related signals, and its square and arbitrary waves stop at 10 MHz even though the sine reaches
          25 MHz.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: millivolt ripple on a 12 V adapter</h2>
        <p className="text-muted leading-7 mb-4">
          Now the opposite kind of task. Say a 12 V wall adapter feeding an audio preamp is suspected of putting a
          small switching ripple on its output, a few millivolts riding on 12 V (illustrative). You AC-couple the
          channel to strip off the 12 V and zoom the vertical scale right down.
        </p>
        <p className="text-muted leading-7 mb-4">
          At 10 mV/div an illustrative 2 mV ripple spans about 100 of the DHO802&apos;s levels and about 6 of the
          Hantek&apos;s native 8-bit levels. On the Rigol the waveform shape is visible, so you can tell a clean
          switching sawtooth from random noise. On the Hantek in normal mode it looks like a staircase; its
          high-resolution mode helps, but the Rigol needs no mode change and can go further, to 500 µV/div, where
          the Hantek stops at 2 mV/div. For the measurement itself, our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" className={link}>
            measuring ripple voltage
          </Link>{" "}
          walks through probe grounding and bandwidth limits.
        </p>
        <KeyIdea title="The deciding question">
          Do you more often need to make a signal or to see a faint one? Making signals points to the DSO2D10.
          Seeing faint ones, and holding long records of them, points to the DHO802.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: a long UART boot log</h2>
        <p className="text-muted leading-7 mb-4">
          Record time is memory divided by sample rate. With both channels running at full speed the DHO802 holds
          10 Mpts ÷ 625 MSa/s = 16 ms, and the DSO2D10 holds 4 Mpts ÷ 500 MSa/s = 8 ms. Both scopes slow their
          sample rate on longer timebases, so the useful comparison is the ratio: at any shared sample rate the Rigol
          keeps 2.5 times as much. At an illustrative 10 MSa/s that is 1 s against 0.4 s.
        </p>
        <p className="text-muted leading-7 mb-4">
          A 115,200-baud UART byte with start and stop bits is 10 bits of 8.68 µs, about 87 µs. One second holds
          roughly 11,500 bytes; 0.4 s holds about 4,600. If a microcontroller prints a long boot message and fails
          near the end, the deeper record is the difference between one capture and several. Both scopes decode UART,
          so the bytes appear as text either way; see{" "}
          <Link href="/oscilloscopes/how-to-use-an-oscilloscope-to-diagnose-a-uart-communication-problem" className={link}>
            diagnosing a UART problem
          </Link>{" "}
          for the trigger setup.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Better fit", "Deciding spec"]}
          rows={[
            ["No signal generator, building filters or amps", "Hantek DSO2D10", "Built-in 25 MHz sine output"],
            ["Supply ripple and sensor noise in the millivolts", "Rigol DHO802", "Native 12-bit; 500 µV/div"],
            ["Long serial captures on both channels", "Rigol DHO802", "10 Mpts vs 4 Mpts per channel"],
            ["Car or industrial LIN bus", "Hantek DSO2D10", "LIN decode listed; DHO802 lists CAN but not LIN"],
            ["Rare glitch that shows once in thousands of cycles", "Rigol DHO802", "1,000,000 wfms/s UltraAcquire"],
            ["Sharpest edges on fast logic", "Hantek DSO2D10", "100 MHz, 3.5 ns rise time"],
            ["Showing traces on a monitor or to a club", "Rigol DHO802", "HDMI output, 1024 × 600 screen"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If neither profile fits because you need to watch three or four signals at once, look at the four-channel{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-hantek-dso2d10" className={link}>
            Rigol DHO804 against the same Hantek
          </Link>
          . If you want the Hantek without the generator, the{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" className={link}>
            DSO2C10 vs DSO2D10
          </Link>{" "}
          page explains what you give up.
        </p>
        <div className="mt-4">
          <Callout title="Valve amps and wall adapters">
            Audio projects bring hidden high voltage: a valve amplifier&apos;s supply can sit at several hundred volts
            DC, and the primary side of a wall adapter is live mains. The DHO802 is rated CAT I 300 Vrms and the
            DSO2D10 300 V CAT II with a 10X probe; neither rating makes it safe to clip a grounded probe onto those
            nodes. Measure only the low-voltage side, use a differential probe for anything mains-referenced, and
            leave mains repairs to a qualified technician.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Hantek DSO2D10 if a signal generator is missing from your bench: one box handles filter, amplifier and sensor tests, with 100 MHz to spare. Choose the Rigol DHO802 if your work is about seeing small, long or rare things, where native 12-bit resolution, 10 Mpts per channel and UltraAcquire do more every day than a built-in output would.",
  faqs: [
    {
      question: "Does the DSO2D10's high-resolution mode make it equal to the DHO802's 12 bits?",
      answer:
        "Not quite. Hantek lists the DSO2D10 as 8-bit with a high-resolution mode up to 12 bits. On 8-bit scopes, modes like this generally build the extra bits by combining samples, which gives up some sample rate and bandwidth. The DHO802 is 12-bit at its full rate, so it keeps that detail on faster signals and with both channels running.",
    },
    {
      question: "Can the Hantek DSO2D10's generator drive a 50 Ω input?",
      answer:
        "Yes, within limits. Hantek specifies 5 mV to 3.5 Vpp into 50 Ω and 10 mV to 7 Vpp into a high-impedance load, from a 50 Ω output. That covers most filter, audio and logic-input tests. It can't supply power to a load, so drive a buffer or the circuit's own input stage rather than a speaker or a motor.",
    },
    {
      question: "Can the DHO802 or the DSO2D10 trigger from a third, external signal?",
      answer:
        "Yes. Rigol lists the DHO802's channels as 2 + EXT, and Hantek lists an external trigger input on its generator-equipped DSO2000 models, which includes the DSO2D10. An external trigger lets you sync on a third signal, such as a frame or reset line, without spending one of the two analog channels on it.",
    },
    {
      question: "Which is smaller and lighter on a crowded desk?",
      answer:
        "The DHO802 is lighter at 1.78 kg against 1.9 kg, and much slimmer at 77 mm deep against the Hantek's 150 mm by Hantek's dimensions. The DSO2D10 is narrower (318 × 110 × 150 mm) but replaces a separate generator, which saves more desk space overall if you would otherwise own both instruments.",
    },
    {
      question: "Why does Hantek mention 6 MHz when the DSO2D10 is a 100 MHz scope?",
      answer:
        "Hantek notes that bandwidth drops to 6 MHz with the probe switched to 1X. That is normal for passive probes: the 1X setting adds much more capacitance than 10X. Keep the probe on 10X for anything fast, and save 1X for very small, slow signals. The same rule applies to the DHO802's probes.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "Rigol DHO804 vs Hantek DSO2D10", href: "/oscilloscopes/rigol-dho804-vs-hantek-dso2d10" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Hantek DSO2C10 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" },
    { label: "Best oscilloscope for a home electronics lab", href: "/oscilloscopes/best-oscilloscope-for-home-electronics-lab" },
    { label: "How to measure ripple voltage", href: "/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" },
  ],
};

export default function RigolDho802VsHantekDso2d10Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
