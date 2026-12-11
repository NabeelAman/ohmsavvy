// Rigol DS1054Z: 50 MHz, 4 channels, 1 GSa/s single channel (250 MSa/s with 3-4 on), 7-inch display per this site's
// Pick (rigolna.com and the DS1000Z datasheet). Per Rigol's DS1000Z data sheet as cited on
// /oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1054z (checked 2026-11-07): 7 ns calculated rise time, 1 mV/div to
// 10 V/div, 30,000 wfms/s, decode Parallel/RS232-UART/I2C/SPI, 7-inch 800 x 480, 100-240 V AC, 50 W max,
// 313.1 x 160.8 x 122.4 mm, 3.2 kg. Rigol's product page lists bus decode as an option (sources differ).
// FNIRSI DSO152: 200 kHz, 1 channel, 2.5 MSa/s per this site's Pick. 2.8-inch 320 x 240 LCD, 1000mAh lithium battery
// (about 4 hours), USB-C charging 5V/1A, AC/DC coupling, 10mV/div to 20V/div, 10us/div to 50s/div, Auto/Normal/Single
// trigger, 40V (x1) / 400V (x10) max input, 99 x 68.3 x 19.5 mm, 100 g per https://www.fnirsi.com/products/dso-152,
// as cited on /oscilloscopes/miniware-ds213-vs-fnirsi-dso152 (checked 2026-10-24). No CAT rating is stated by FNIRSI.
// The DS1054Z is owner-tested (handsOnTested); no measurements from that unit are published here.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152";

export const metadata = buildMetadata({
  title: "Rigol DS1054Z vs FNIRSI DSO152: Which to Buy?",
  description:
    "Rigol DS1054Z vs FNIRSI DSO152: a 3.2 kg mains bench scope against a 100 g battery pocket scope. Where each works, what it can see, and which to buy first.",
  path: "/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DS1054Z vs FNIRSI DSO152",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Buy the Rigol DS1054Z if you will debug circuits on a bench; buy the FNIRSI DSO152 if you mostly need to glance at slow signals away from one. The deciding factor is where you measure: the Rigol is a 3.2 kg, mains-powered, four-channel 50MHz instrument, while the FNIRSI is a 100 g, battery-powered, single-channel 200kHz scope that fits in a shirt pocket.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DS1054Z")!,
    reviewHref: "/oscilloscopes/rigol-ds1054z-review",
    imageAlt: "Rigol DS1054Z four-input benchtop oscilloscope, front panel",
    chooseIf: [
      "You have a fixed bench with an outlet and plan to debug microcontroller boards there",
      "You need to see clock and data, or input and output, on the same screen",
      "You work with millivolt-level ripple and noise, where its 1 mV/div range helps",
      "You want bus decoding of UART, I2C or SPI rather than counting bits by eye",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "FNIRSI DSO152")!,
    reviewHref: "/oscilloscopes/fnirsi-dso152-review",
    imageAlt: "FNIRSI DSO152 handheld scope with 2.8-inch screen",
    chooseIf: [
      "You check servos, sensors or audio signals on machines, cars or stage gear far from an outlet",
      "You want a scope that weighs 100 g and charges from a USB-C phone charger",
      "Your signals stay below about 40kHz and one trace at a time is enough",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "100–240 V AC mains, 50 W max", b: "1000 mAh battery, about 4 hours; USB-C 5 V charging" },
    { label: "Screen", a: "7-inch, 800 × 480", b: "2.8-inch, 320 × 240" },
    { label: "Size and weight", a: "313 × 161 × 122 mm; 3.2 kg", b: "99 × 68 × 20 mm; 100 g" },
    { label: "Vertical range", a: "1 mV/div to 10 V/div", b: "10 mV/div to 20 V/div" },
    { label: "Timebase", a: "Not stated in our sources", b: "10 µs/div to 50 s/div" },
    { label: "Max input", a: "Not stated in our sources", b: "40 V (×1 probe), 400 V (×10 probe)" },
    { label: "Serial decode", a: "Parallel, UART, I2C, SPI (option per Rigol's product page)", b: "None" },
    { label: "Sine range at 3–5× headroom", a: "About 10–17MHz", b: "About 40–65kHz" },
  ],
  differences: [
    "Portability: the FNIRSI weighs 100 g and runs about 4 hours on its 1000 mAh battery; the Rigol weighs 3.2 kg, 32 times as much, and needs a 100–240 V outlet.",
    "Bandwidth: 50MHz against 200kHz, a 250-fold gap. The Rigol shows clean shapes to roughly 10–17MHz; the FNIRSI to roughly 40–65kHz.",
    "Channels: four on the Rigol, one on the FNIRSI, so the FNIRSI can't show timing between two signals.",
    "Sample rate: 1 GSa/s on one Rigol channel (250 MSa/s each with three or four on) against 2.5 MSa/s, at least 100 times slower.",
    "Sensitivity: the Rigol goes down to 1 mV/div, the FNIRSI to 10 mV/div, so small ripple fills ten times more of the Rigol's screen.",
    "Screen: 800 × 480 pixels on 7 inches against 320 × 240 on 2.8 inches, five times the pixel count.",
    "Decoding: the Rigol lists Parallel, UART, I2C and SPI decode (an option per Rigol's product page); the FNIRSI has none.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Bench-bound or bag-ready: the physical gap</h2>
        <p className="text-muted leading-7 mb-4">
          Most scope comparisons are about speed. This one starts with where the instrument can go. The DS1054Z is
          a desk fixture: 313 × 161 × 122 mm, 3.2 kg, and a power cord. The DSO152 is 99 × 68 × 20 mm and 100 g,
          about the size of a deck of cards, with a battery FNIRSI rates at about 4 hours and USB-C charging at
          5 V. That decides more purchases than bandwidth does.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Carry weight in grams, log scale: the Rigol is 32 times heavier.</>}>
            <BarChart
              log
              items={[
                { label: "Rigol DS1054Z", value: 3200, display: "3,200 g" },
                { label: "FNIRSI DSO152", value: 100, display: "100 g", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Screen pixels: 384,000 on the Rigol against 76,800 on the FNIRSI.</>}>
            <BarChart
              items={[
                { label: "Rigol DS1054Z (800 × 480)", value: 384000, display: "384,000 px", highlight: true },
                { label: "FNIRSI DSO152 (320 × 240)", value: 76800, display: "76,800 px" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The trade is plain. Everything that makes the FNIRSI easy to carry also limits what it shows: one trace on
          a 2.8-inch screen, a fastest timebase of 10 µs per division and a 200kHz front end. Everything that makes
          the Rigol capable, four traces, 1 GSa/s and a 7-inch screen, ties it to a bench and an outlet. Neither is
          a cut-down version of the other.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Who should pick which</h2>
        <ul className="list-disc pl-6 space-y-2 text-muted leading-7">
          <li>
            <strong>An electronics student with a desk and an Arduino kit:</strong> the Rigol. Lab exercises on
            filters, PWM and serial buses all want two or more channels, and its 50MHz covers every hobby
            microcontroller clock you will probe at the pins.
          </li>
          <li>
            <strong>A robotics club member fixing servos in a workshop:</strong> the FNIRSI. A hobby servo pulse
            repeats every 20 ms, far inside 200kHz, and the scope rides in the parts box.
          </li>
          <li>
            <strong>A guitar-pedal or audio builder:</strong> either works for the audio band, which tops out
            around 20kHz. The Rigol wins if you want input and output overlaid to see gain and clipping together.
          </li>
          <li>
            <strong>Someone repairing switching power supplies:</strong> the Rigol. Switching frequencies in the
            tens or hundreds of kilohertz sit at or past the FNIRSI&apos;s limit, and ripple in the millivolts needs
            its 1 mV/div range.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A twitching servo on a robot arm</h3>
        <p className="text-muted leading-7 mb-4">
          A hobby servo expects a pulse of roughly 1 to 2 ms every 20 ms (typical values, not a product spec). Set
          the FNIRSI to 5 ms/div and the 20 ms frame spans four divisions, with the pulse a narrow step at the
          start. If the width jumps between frames while the arm twitches, the controller is at fault, not the
          servo. The FNIRSI handles this comfortably and goes where the robot is. The Rigol shows the same thing,
          but you have to bring the robot to the bench.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Hum on a small amplifier&apos;s power rail</h3>
        <p className="text-muted leading-7 mb-4">
          Say the rail carries 20 mV of ripple at 120 Hz (illustrative; full-wave rectified US mains ripples at
          twice 60 Hz). On the FNIRSI&apos;s most sensitive setting, 10 mV/div, that is a two-division wiggle.
          On the Rigol at 5 mV/div it fills four divisions, and at 2 mV/div ten, so you can see its shape and judge
          whether a filter capacitor is drying out. Use AC coupling on either to strip the DC level. The Rigol is
          the better tool here; the FNIRSI tells you ripple exists but not much more.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. An I2C sensor that stops responding</h3>
        <p className="text-muted leading-7 mb-4">
          Standard-mode I2C runs its clock at 100kHz, a 10 µs period. At the FNIRSI&apos;s fastest timebase of
          10 µs/div you get one clock cycle per division, and the 200kHz front end rounds each edge. Worse, I2C
          needs SDA and SCL side by side to read an address or spot a missing acknowledge, and the FNIRSI shows
          one line. The Rigol puts both lines on screen at 500 MSa/s each (Rigol&apos;s two-channel figure), and its I2C decode prints the address bytes. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-a-logic-signal-with-an-oscilloscope-probe" className={link}>
            measuring a logic signal with a scope probe
          </Link>{" "}
          covers the probing side.
        </p>
        <KeyIdea title="Timebase is a second ceiling">
          Bandwidth gets the attention, but the FNIRSI&apos;s 10 µs/div fastest timebase also sets a limit. To see
          the shape of one cycle you want it to span a few divisions, so with 10 µs/div the practical ceiling for
          shape work is a signal whose period is several tens of microseconds, roughly 20 to 40kHz. That lines up
          with its 3–5× bandwidth range. For the theory, see{" "}
          <Link href="/oscilloscopes/what-is-oscilloscope-bandwidth" className={link}>
            what oscilloscope bandwidth is
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Situation", "Pick", "Deciding spec"]}
          rows={[
            ["Checking servo pulses in a workshop or on a field robot", "FNIRSI DSO152", "100 g, battery; a 20 ms frame is far inside 200kHz"],
            ["Debugging I2C or SPI on a breadboard", "Rigol DS1054Z", "Two or more channels plus bus decode"],
            ["Judging millivolt ripple on a supply rail", "Rigol DS1054Z", "1 mV/div against 10 mV/div"],
            ["Learning what volts/div and timebase do, on a tight budget", "FNIRSI DSO152", "Far cheaper; audio and slow signals are enough to learn on"],
            ["Overlaying an amplifier's input and output", "Rigol DS1054Z", "Four channels on a 7-inch screen"],
            ["Keeping a scope in a car or tool bag", "FNIRSI DSO152", "99 × 68 × 20 mm with USB-C charging"],
            ["Probing a switching regulator's switch node", "Rigol DS1054Z", "50MHz and 1 GSa/s; the FNIRSI tops out at 200kHz"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Voltage limits in the field</h2>
        <p className="text-muted leading-7 mb-4">
          Portability invites probing things you wouldn&apos;t bring to a bench: car wiring, tube amps, appliance
          boards. FNIRSI gives the DSO152 a 40 V input limit with the probe at ×1 and 400 V at ×10, and states no
          CAT rating, so treat it as a low-voltage tool. The Rigol is earthed through its power cord, which brings
          its own hazard. Our guide on{" "}
          <Link href="/oscilloscopes/how-to-avoid-overdriving-an-oscilloscope" className={link}>
            avoiding overdriving an oscilloscope
          </Link>{" "}
          explains input limits in more depth.
        </p>
        <Callout title="Away from the bench, check the voltage first">
          Measure an unknown circuit with a multimeter before you clip on either scope. A tube amplifier&apos;s
          supply or anything on the mains side of an appliance can exceed the FNIRSI&apos;s ratings, and a
          battery-powered scope gives no warning before damage. On the Rigol, never attach the ground lead to a
          point that isn&apos;t at earth potential; the earthed chassis turns it into a short. For mains-side work,
          use a differential probe or ask a qualified technician.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Owning both</h2>
        <p className="text-muted leading-7">
          Because they don&apos;t overlap much, many people end up with a bench scope and a pocket scope. If you
          already own the Rigol, the FNIRSI is a cheap companion for quick checks on things that can&apos;t come to
          the bench. If you own the FNIRSI and keep running into its single channel, the bench step is the Rigol or
          a 100MHz scope such as the one in{" "}
          <Link href="/oscilloscopes/fnirsi-dso152-vs-siglent-sds1104x-e" className={link}>
            FNIRSI DSO152 vs Siglent SDS1104X-E
          </Link>
          . For other pocket-scope options, see{" "}
          <Link href="/oscilloscopes/miniware-ds213-vs-fnirsi-dso152" className={link}>
            MINIWARE DS213 vs FNIRSI DSO152
          </Link>
          ; for other bench options, see the{" "}
          <Link href="/oscilloscopes/oscilloscope-buying-guide" className={link}>
            oscilloscope buying guide
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Rigol DS1054Z if your measuring happens at a desk: four 50MHz channels, 1 mV/div sensitivity and bus decode make it the tool for debugging boards, and it is the hands-on tested pick in this pair. Choose the FNIRSI DSO152 if you need a 100 g, battery-powered scope for slow signals in the field, or as a cheap companion to a bench scope you already own.",
  faqs: [
    {
      question: "Which one can I use away from a wall outlet?",
      answer:
        "Only the FNIRSI DSO152. It runs from a 1000 mAh lithium battery that FNIRSI rates at about 4 hours and charges over USB-C at 5 V, so a phone power bank tops it up. The Rigol DS1054Z takes 100–240 V AC and draws up to 50 W, so away from the bench you would need an inverter or a portable power station.",
    },
    {
      question: "What is the smallest signal each scope can show clearly?",
      answer:
        "The Rigol DS1054Z goes down to 1 mV per division and the FNIRSI DSO152 to 10 mV per division. A 5 mV noise spike fills five divisions on the Rigol but half a division on the FNIRSI, where it is hard to tell from the trace thickness. For ripple, sensor outputs and audio preamp signals, that tenfold sensitivity gap matters as much as bandwidth.",
    },
    {
      question: "Is the FNIRSI DSO152 screen big enough to read a waveform?",
      answer:
        "For one slow trace, yes. Its 2.8-inch, 320 × 240 screen shows a square wave or servo pulse well enough to judge shape and timing. It gets cramped when you want to read fine detail or compare cycles. The Rigol's 7-inch, 800 × 480 display has five times the pixels and room for four traces with readouts beside them.",
    },
    {
      question: "Can the FNIRSI DSO152 check a car's 12 V circuits?",
      answer:
        "Low-voltage sensor and signal wiring, yes, within its 40 V limit at ×1 or 400 V at ×10 as FNIRSI states. It is battery-powered, so there is no earth loop through the car. Keep it off ignition coil primaries, which can spike to hundreds of volts, and note FNIRSI publishes no CAT rating. Its 200kHz bandwidth suits slow crank or throttle sensors, not CAN bus.",
    },
    {
      question: "Why is the FNIRSI DSO152 limited to 10 µs per division?",
      answer:
        "That is its fastest timebase per FNIRSI, and it matches the front end. At 2.5 MSa/s it takes only 25 samples in 10 µs, so a faster sweep would have little to draw. In practice it means one cycle of a 100kHz signal per division, too compressed to judge edges. The Rigol samples at up to 1 GSa/s, so it can spread nanosecond detail across the screen.",
    },
    {
      question: "Can the Rigol DS1054Z decode serial data that the FNIRSI only shows as pulses?",
      answer:
        "Yes. The DS1000Z datasheet includes Parallel, RS232/UART, I2C and SPI decoders, which print bytes and addresses under the trace, though Rigol's product page calls decoding an option, so check what your unit includes. The FNIRSI DSO152 has no decoding, and its single channel can't show an I2C clock and data line together, so you would be counting bits by hand.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1054Z review", href: "/oscilloscopes/rigol-ds1054z-review" },
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
    { label: "MINIWARE DS213 vs FNIRSI DSO152", href: "/oscilloscopes/miniware-ds213-vs-fnirsi-dso152" },
    { label: "FNIRSI DSO152 vs Siglent SDS1104X-E", href: "/oscilloscopes/fnirsi-dso152-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1054Z vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" },
    { label: "Rigol DHO802 vs FNIRSI DSO152", href: "/oscilloscopes/rigol-dho802-vs-fnirsi-dso152" },
    { label: "How to measure ripple voltage", href: "/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function RigolDs1054zVsFnirsiDso152Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
