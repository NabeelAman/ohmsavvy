import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea, ScopeScreen } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// All product facts per the FNIRSI 1014D and FNIRSI DSO-TC3 Picks in best-beginner-oscilloscopes (fnirsi.com spec
// table, the DSO-TC3 manual V1.9 and FNIRSI's Amazon listings, checked 2026-10-24). FNIRSI's 1014D page says both 12
// and 14 standard generator signals; its spec table and Amazon say 14.
const path = "/oscilloscopes/fnirsi-1014d-vs-fnirsi-dso-tc3";

export const metadata = buildMetadata({
  title: "FNIRSI 1014D vs DSO-TC3: Which Fits You?",
  description:
    "FNIRSI 1014D vs FNIRSI DSO-TC3: a 100MHz two-channel bench scope for microcontroller builds, or a 500kHz pocket tester for salvaged parts and audio repairs.",
  path: "/oscilloscopes/fnirsi-1014d-vs-fnirsi-dso-tc3",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "FNIRSI 1014D vs FNIRSI DSO-TC3",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Get the FNIRSI 1014D if you build things with microcontrollers, serial buses or switching regulators; get the DSO-TC3 if you mostly repair audio gear and sort salvaged parts. The deciding factor is the fastest signal you need to see: the 1014D's 100MHz front end handles megahertz clocks on two channels, while the DSO-TC3's 500kHz input is a slow-signal scope bundled with a component tester that the 1014D doesn't have.",
  a: {
    pick: picks.find((p) => p.name === "FNIRSI 1014D")!,
    imageAlt: "FNIRSI 1014D two-channel benchtop oscilloscope with built-in signal generator",
    chooseIf: [
      "Your projects run an ESP32, Arduino or Raspberry Pi Pico and you need to see clock and data together",
      "You want to inject sine tests up to 10MHz into a filter and watch the result on channel 2",
      "You plan to look at switching-regulator waveforms, using the 100X probe in the Amazon kit where voltages are high",
      "A 7-inch screen with FFT and roll mode matters more than portability",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "FNIRSI DSO-TC3")!,
    imageAlt: "FNIRSI DSO-TC3 pocket oscilloscope, component tester and signal generator",
    chooseIf: [
      "You pull transistors, MOSFETs and capacitors from old boards and need to know which still work",
      "You fix guitar pedals and small amplifiers, where signals stay in the audio band",
      "You want a tool that runs on its own battery and charges from USB-C",
      "You want one cheap box that teaches scope, generator and component basics together",
    ],
  },
  extraSpecs: [
    { label: "Form factor", a: "Benchtop", b: "Pocket-sized, fold-out stand" },
    { label: "Display", a: "7-inch, 800 × 480", b: "2.4-inch" },
    { label: "Signal generator", a: "1-channel DDS: sine to 10MHz, other waveforms to 2MHz, 2.5 Vpp", b: "6 waveforms, up to 100kHz" },
    { label: "Component tester", a: "Not listed", b: "Transistors, MOSFETs, diodes, C, R, L" },
    { label: "Power", a: "5 V adapter", b: "Built-in rechargeable battery, USB-C charging" },
    { label: "Vertical resolution", a: "8-bit", b: "Not stated by FNIRSI" },
    { label: "Memory", a: "Quoted by FNIRSI as \"240Kbit\"", b: "Not stated by FNIRSI" },
    { label: "Probes (Amazon kit)", a: "Two 1X/10X probes plus a 100X high-voltage probe", b: "Not stated in our data" },
  ],
  differences: [
    "The 1014D's 100MHz bandwidth is 200 times the DSO-TC3's 500kHz, so only the 1014D shows megahertz edges with a believable shape.",
    "It samples at 1 GSa/s against 10 MSa/s, though FNIRSI doesn't say what each 1014D channel gets with both running.",
    "Two inputs on the 1014D, one on the DSO-TC3: only the bench scope can line up cause and effect, such as SCL against SDA.",
    "The 1014D's generator reaches 10MHz on sine and 2MHz on its other waveforms at 2.5 Vpp; the DSO-TC3's six waveforms stop at 100kHz.",
    "The DSO-TC3 tests transistors, MOSFETs, diodes, capacitors, resistors and inductors; no component tester is listed for the 1014D.",
    "Battery and USB-C charging on the DSO-TC3; a 5 V adapter on the 1014D, which in turn has the 7-inch 800 × 480 screen against 2.4 inches.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Builder or fixer: the split in one table</h2>
        <p className="text-muted leading-7 mb-4">
          Both boxes come from FNIRSI and both include a signal source, which is why they get compared. Their scope
          halves are not in the same class, though. The clearest way to see the gap is to ask how much of a square
          wave each one can actually pass. A square wave is a sum of odd harmonics (3×, 5×, 7× its frequency and so
          on), and the edges only look sharp when many of them get through. The table counts the harmonics that sit
          below each rated bandwidth.
        </p>
        <DataTable
          head={["Square wave", "Highest odd harmonic under 500kHz (DSO-TC3)", "Highest odd harmonic under 100MHz (1014D)"]}
          rows={[
            ["10kHz (audio test tone)", "49th", "Thousands: effectively all"],
            ["100kHz (slow PWM, I2C standard mode)", "5th, right at the −3 dB point", "999th"],
            ["400kHz (I2C fast mode clock)", "Only the fundamental", "249th"],
            ["1MHz (slow SPI clock)", "None: the fundamental itself is above 500kHz", "99th"],
            ["10MHz (fast SPI, MCU clock output)", "None", "9th"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Read the table this way: from about the fifth harmonic up, a square wave looks square. The DSO-TC3 gets
          there for signals up to roughly 100kHz, which covers audio, timers and slow PWM. The 1014D gets there up to
          around 20MHz, which covers nearly everything a hobby microcontroller does. Sample rate tells the same
          story: 10 MSa/s puts 20 points on each cycle at 500kHz, and 1 GSa/s puts 10 points on each cycle at 100MHz.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Figure caption={<>Illustration, not a capture: a 400kHz I2C clock on a front end with plenty of bandwidth, as on the 1014D.</>}>
            <ScopeScreen wave="square" cycles={3} amplitude={2.5} labels={{ left: "1014D", right: "illustrative" }} />
          </Figure>
          <Figure caption={<>Illustration, not a capture: the same clock with its harmonics cut off, as on the DSO-TC3. Frequency is readable; edge timing is not.</>}>
            <ScopeScreen wave="square-under" cycles={3} amplitude={2.5} labels={{ left: "DSO-TC3", right: "illustrative" }} />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four jobs, worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Bringing a salvaged amplifier board back to life</h3>
        <p className="text-muted leading-7 mb-4">
          With the board unpowered, lift the suspect transistors and electrolytics and put each in the DSO-TC3&apos;s
          tester, which checks transistors, MOSFETs and diodes and measures capacitance, so a dead output transistor or a capacitor far below its
          marking shows up in seconds. Then power the board, feed a 1kHz sine from the DSO-TC3&apos;s generator into
          the input and move the probe stage by stage to find where the signal stops or clips. At 1kHz the
          DSO-TC3&apos;s bandwidth is no limit at all. The 1014D does the signal-tracing half just as well, with two
          channels to compare input and output, but without a component tester you need a separate tool for the parts.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Checking a 555 timer against the formula</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative values: R1 = 1kΩ, R2 = 10kΩ, C = 10nF in the standard astable circuit. The textbook frequency is
          1.44 ÷ ((R1 + 2 × R2) × C) = 1.44 ÷ (21kΩ × 10nF), about 6.9kHz. Either scope shows that, and the
          table above says even the DSO-TC3 passes its 49th harmonic at 10kHz, so the edges look clean. This is the
          kind of beginner exercise where the pocket box is all you need.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. An I2C sensor that won&apos;t answer</h3>
        <p className="text-muted leading-7 mb-4">
          At 400kHz the DSO-TC3 passes only the fundamental of the clock, so SCL appears as a rounded wave, and with a
          single input you can&apos;t see SDA against it. You can confirm the bus is toggling, not much more. On the
          1014D, put SCL on channel 1 and SDA on channel 2, trigger on the falling edge of SDA while SCL is high (the
          start condition), and you can see whether the address goes out and whether the ninth-clock acknowledge
          comes back. FNIRSI lists no serial decoder for the 1014D, so you read the bits by eye. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-a-logic-signal-with-an-oscilloscope-probe" className={link}>
            measuring a logic signal with a scope probe
          </Link>{" "}
          covers probe setup.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. Looking at a filter above the audio band</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative: an RC low-pass with a corner near 160kHz. The DSO-TC3&apos;s generator tops out at 100kHz, below
          the corner, so you never see the roll-off. The 1014D&apos;s sine reaches 10MHz: send it into the filter and
          channel 1, take the output on channel 2, step the frequency up and note where the output falls to about 70%
          of the input. That point is the corner frequency.
        </p>
        <KeyIdea title="What FNIRSI leaves unstated">
          Neither unit is fully specified. For the 1014D, memory is quoted only as &quot;240Kbit&quot; and the
          two-channel sample rate isn&apos;t given; for the DSO-TC3, neither ADC resolution nor memory depth is
          published. Treat both as tools for seeing waveform shape and frequency, not for long captures or precise
          amplitude work.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-4">
          <Figure caption={<>Rated bandwidth on a log scale: 100MHz for the bench unit, 500kHz for the pocket unit.</>}>
            <BarChart
              log
              items={[
                { label: "1014D", value: 100_000_000, display: "100MHz", highlight: true },
                { label: "DSO-TC3", value: 500_000, display: "500kHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Top generator frequency on a log scale, by waveform where FNIRSI splits it.</>}>
            <BarChart
              log
              items={[
                { label: "1014D sine output", value: 10_000_000, display: "10MHz", highlight: true },
                { label: "1014D square, triangle and others", value: 2_000_000, display: "2MHz" },
                { label: "DSO-TC3, all six waveforms", value: 100_000, display: "100kHz" },
              ]}
            />
          </Figure>
        </div>
        <DataTable
          head={["You are…", "Pick", "Deciding spec"]}
          rows={[
            ["A maker wiring sensors to an ESP32 or Arduino", "FNIRSI 1014D", "Two channels and 100MHz for buses"],
            ["A hobbyist sorting a drawer of pulled parts", "FNIRSI DSO-TC3", "Built-in component tester"],
            ["Repairing guitar pedals at a kitchen table", "FNIRSI DSO-TC3", "Audio-band scope on battery power"],
            ["Testing filters or preamps beyond 100kHz", "FNIRSI 1014D", "Sine generator to 10MHz"],
            ["Probing a buck converter's switch node", "FNIRSI 1014D", "Bandwidth for fast edges; 100X probe in the kit"],
            ["Buying a first tool to learn what a scope does", "FNIRSI DSO-TC3", "Cheapest way to get scope, source and tester"],
            ["Wanting one tool to grow with for years", "FNIRSI 1014D", "Bench-class bandwidth and screen"],
          ]}
        />
        <Callout title="Parts first, then power">
          Use the DSO-TC3&apos;s component tester only on parts that are out of circuit or on a board that is
          unplugged, and discharge large capacitors first: a charged supply capacitor can damage the tester and give
          you a nasty jolt. On the 1014D, the 100X probe is what lets the input see higher voltages, but its ground
          clip still ties to the scope&apos;s ground, and neither unit&apos;s isolation rating is in our verified data.
          Mains-side work needs a differential probe; see{" "}
          <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>
            how to connect an oscilloscope probe correctly
          </Link>
          .
        </Callout>
        <p className="text-muted leading-7 mt-4">
          Weighing the DSO-TC3 against FNIRSI&apos;s scope-only pocket model? See{" "}
          <Link href="/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" className={link}>
            FNIRSI DSO-TC3 vs FNIRSI DSO152
          </Link>
          . For the 1014D against a 12-bit bench scope, read{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-fnirsi-1014d" className={link}>
            Rigol DHO804 vs FNIRSI 1014D
          </Link>
          , and for FNIRSI&apos;s handheld three-in-one, see{" "}
          <Link href="/oscilloscopes/fnirsi-2c53t-vs-fnirsi-1014d" className={link}>
            FNIRSI 2C53T vs FNIRSI 1014D
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Choose the FNIRSI 1014D if you build microcontroller, bus or power projects: two 100MHz channels, a 7-inch screen and a 10MHz sine generator, with loosely documented memory as the catch. Choose the DSO-TC3 if your bench is about fixing audio gear and testing salvaged parts, where its component tester, battery and pocket size matter more than bandwidth.",
  faqs: [
    {
      question: "Can the FNIRSI DSO-TC3 replace a separate transistor tester?",
      answer:
        "For hobby use, largely yes. FNIRSI lists testing of transistors, MOSFETs, diodes, capacitance, resistance and inductance, which covers the common part types on a hobby bench. Test parts out of circuit, since other components on a board skew the reading. The 1014D has no such function listed, so pair it with a separate tester if you need one.",
    },
    {
      question: "Can the FNIRSI 1014D decode I2C or UART?",
      answer:
        "FNIRSI's spec list for the 1014D mentions FFT, X-Y mode, roll mode and USB export, but no serial decoding. You can still read slow buses by eye: put clock and data on the two channels, trigger on the start of a frame and count bits with the time base. For decoded bytes on screen you need a scope that lists protocol decoding.",
    },
    {
      question: "Is 500kHz enough for repairing audio equipment?",
      answer:
        "Yes. The audible range ends around 20kHz, so the DSO-TC3's 500kHz bandwidth passes audio signals and their first several harmonics, which is what you need to spot clipping or crossover distortion on a waveform. Where it falls short is the switching supplies found in many modern amplifiers, which often run far faster than the audio itself.",
    },
    {
      question: "Why does the 1014D come with a 100X probe?",
      answer:
        "A 100X probe divides the voltage by 100 before it reaches the input, which extends the range for higher-voltage circuits such as the primary side of some supplies. It doesn't isolate the ground. FNIRSI's Amazon kit pairs it with two 1X/10X probes for everyday low-voltage work. The DSO-TC3's probe kit isn't stated in our data.",
    },
    {
      question: "Should a beginner start with the DSO-TC3 and upgrade to the 1014D later?",
      answer:
        "That path works if your first projects are audio, timers and component checks, and the DSO-TC3 stays useful afterward as a tester. If you already know you'll work with microcontrollers, starting on the 1014D saves buying twice, because the pocket unit's single 500kHz channel can't follow digital buses.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "FNIRSI DSO-TC3 vs FNIRSI DSO152", href: "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" },
    { label: "Rigol DHO804 vs FNIRSI 1014D", href: "/oscilloscopes/rigol-dho804-vs-fnirsi-1014d" },
    { label: "FNIRSI 2C53T vs FNIRSI 1014D", href: "/oscilloscopes/fnirsi-2c53t-vs-fnirsi-1014d" },
    { label: "Hantek DSO2C10 vs FNIRSI 1014D", href: "/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" },
    { label: "Best oscilloscope for Arduino projects", href: "/oscilloscopes/best-oscilloscope-for-arduino-projects" },
    { label: "What is oscilloscope bandwidth?", href: "/oscilloscopes/what-is-oscilloscope-bandwidth" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function Fnirsi1014dVsFnirsiDsoTc3Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
