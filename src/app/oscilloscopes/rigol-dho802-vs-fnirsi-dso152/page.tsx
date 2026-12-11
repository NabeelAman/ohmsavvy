import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// Rigol DHO802 per the Pick and Rigol's DHO800 data sheet (linked from rigolna.com/products/digital-oscilloscopes/dho800/,
// checked 2026-11-07, as cited on rigol-dho802-vs-hantek-dso2d10): 70 MHz, 5 ns typical rise time, 2 + EXT channels,
// 12-bit, 1.25 GSa/s single / 625 MSa/s both, 25 / 10 Mpts, 500,000-frame recording, 500 uV/div (magnified 1 mV/div)
// to 10 V/div, CAT I 300 Vrms / 400 Vpk max input, standard decode Parallel, RS232/UART, I2C, SPI, CAN, 7-inch
// 1024 x 600 touchscreen, HDMI, LAN, USB-C DC 15 V 3 A (45 W max), 265.35 x 161.75 x 77.38 mm, 1.78 kg, two 150 MHz probes.
// FNIRSI DSO152: 200 kHz, 1 channel, 2.5 MSa/s per the Pick. 2.8-inch 320 x 240 LCD, 1000mAh battery (about 4 hours),
// USB-C charging 5V/1A, AC/DC coupling, 10mV/div to 20V/div, 10us/div to 50s/div, Auto/Normal/Single trigger,
// 40V (x1) / 400V (x10) max input, 99 x 68.3 x 19.5 mm, 100 g per https://www.fnirsi.com/products/dso-152 (checked
// 2026-10-24). No CAT rating is stated by FNIRSI. Neither product is hands-on tested; this page is desk research.

const path = "/oscilloscopes/rigol-dho802-vs-fnirsi-dso152";

export const metadata = buildMetadata({
  title: "Rigol DHO802 vs FNIRSI DSO152: Bench vs Pocket",
  description:
    "Rigol DHO802 vs FNIRSI DSO152: a 12-bit two-channel bench scope that decodes serial buses, or a 100 g pocket scope for slow signals in the field. Worked cases.",
  path: "/oscilloscopes/rigol-dho802-vs-fnirsi-dso152",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DHO802 vs FNIRSI DSO152",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Buy the Rigol DHO802 if you debug Arduino, ESP32 or Raspberry Pi projects at a desk: two 12-bit channels at 70 MHz and built-in UART, I2C, SPI and CAN decoding turn bus faults into readable bytes. Buy the FNIRSI DSO152 only as a 100 g, battery-powered glance tool for audio-range signals away from the bench. The two rarely compete head to head; the real question is which you need first.",
  a: {
    pick: picks.find((p) => p.name === "Rigol DHO802")!,
    imageAlt: "Rigol DHO802 12-bit two-channel oscilloscope, front panel",
    chooseIf: [
      "You want serial data at 115,200 baud and faster decoded into bytes, not counted by eye",
      "You chase an ESP32 brown-out and need the rail and the reset pin on screen together",
      "You look at millivolt ripple: Rigol lists settings down to 500 µV/div and a 12-bit converter",
      "You teach or stream and want the screen on a monitor over HDMI",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "FNIRSI DSO152")!,
    reviewHref: "/oscilloscopes/fnirsi-dso152-review",
    imageAlt: "FNIRSI DSO152 pocket digital oscilloscope",
    chooseIf: [
      "You check speaker lines, sensor outputs or servo pulses in places a 1.78 kg bench scope won't go",
      "You want about four hours on its 1,000 mAh battery with no power supply to carry",
      "Your signals stay below roughly 40 kHz and one channel is enough",
      "You want a cheap spare that lives in the tool bag even after you own a bench scope",
    ],
  },
  extraSpecs: [
    { label: "Form factor", a: "Bench scope, 7-inch 1024 × 600 touchscreen", b: "Pocket scope, 2.8-inch 320 × 240 LCD" },
    { label: "Sample rate, all channels on", a: "625 MSa/s per channel (2 ch)", b: "2.5 MSa/s (its only channel)" },
    { label: "Vertical range", a: "500 µV/div (magnified) to 10 V/div", b: "10 mV/div to 20 V/div" },
    { label: "Serial decoding", a: "Parallel, UART/RS232, I2C, SPI, CAN", b: "None listed" },
    { label: "Max input", a: "CAT I 300 Vrms / 400 Vpk", b: "40 V (×1 probe) / 400 V (×10); no CAT rating stated" },
    { label: "Power", a: "USB-C DC 15 V 3 A (45 W max)", b: "1,000 mAh battery (about 4 hours), USB-C charging" },
    { label: "Size / weight", a: "265.35 × 161.75 × 77.38 mm, 1.78 kg", b: "99 × 68.3 × 19.5 mm, 100 g" },
  ],
  differences: [
    "Bandwidth: 70 MHz against 200 kHz, 350 times higher, so only the DHO802 shows microcontroller clocks and bus edges with a true shape.",
    "Sampling: the DHO802 takes 1.25 GSa/s on one channel and 625 MSa/s on each of two; the DSO152 takes 2.5 MSa/s.",
    "Channels: two plus an external trigger input on the Rigol, one on the FNIRSI.",
    "The DHO802 is 12-bit with 25 Mpts of memory (10 Mpts per channel on two) and decodes parallel, UART, I2C, SPI and CAN as standard; the DSO152 lists no decoding.",
    "The DSO152 weighs 100 g and runs about four hours on its battery; the DHO802 weighs 1.78 kg and needs a 15 V, 3 A USB-C supply.",
    "Sensitivity: the Rigol's settings reach 500 µV/div (a magnified setting) against the FNIRSI's 10 mV/div, its most sensitive setting.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Serial data is where the gap shows</h2>
        <p className="text-muted leading-7 mb-4">
          Most hobby debugging today means a microcontroller talking to something over a serial line. That makes UART
          a fair test of both scopes. At 115,200 baud each bit lasts 1 ÷ 115,200, about 8.7 µs. The chart counts how
          many samples each scope puts on one of those bits.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Samples landing on one 8.7 µs bit at 115,200 baud, log scale (sample rate × bit time).</>}>
            <BarChart
              log
              items={[
                { label: "DHO802, one channel on", value: 10_850, display: "≈10,850", highlight: true },
                { label: "DHO802, both channels on", value: 5_425, display: "≈5,425" },
                { label: "DSO152", value: 21.7, display: "≈22" },
              ]}
            />
          </Figure>
          <Figure caption={<>Weight in kilograms: the bench scope is nearly 18 times heavier than the pocket one.</>}>
            <BarChart
              items={[
                { label: "Rigol DHO802", value: 1.78, display: "1.78 kg" },
                { label: "FNIRSI DSO152", value: 0.1, display: "0.10 kg", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Twenty-two samples a bit is enough to tell a 1 from a 0, so the DSO152 can show that a 115,200-baud line is
          active. It runs into two other limits first. Its fastest time base is 10 µs per division, so a single bit
          fills less than one division and a whole 10-bit character is about 87 µs, most of the screen. And it lists
          no decoder, so reading a message means translating bit patterns by hand. The DHO802 decodes the line,
          shows the bytes under the trace and, with 10 Mpts per channel at 625 MSa/s, keeps about 16 ms of both
          channels per capture.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four situations, step by step</h2>
        <h3 className="text-lg font-semibold mb-2">1. Garbled characters on a serial monitor</h3>
        <p className="text-muted leading-7 mb-4">
          Put channel 1 on the TX pin, set the DHO802&apos;s UART decoder to 115,200 baud and trigger on the start
          bit. Garbled text usually means a baud mismatch or a noisy line, and both show up directly: the decoded
          bytes come out wrong, or the edges look slow and ringing. With channel 2 on RX you see the reply in the same
          capture. Illustrative arithmetic for capture length: 16 ms at 115,200 baud is roughly 1,840 bit times, about
          184 characters at 10 bits each, enough for several lines of a debug log. The DSO152 can only confirm that
          pulses are present on one pin at a time.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. An ESP32 that resets when Wi-Fi starts</h3>
        <p className="text-muted leading-7 mb-4">
          A common suspect is the 3.3 V rail sagging during a current burst. On the DHO802, put the rail on channel 1,
          the enable or reset pin on channel 2, and trigger on the reset edge. You see how far the rail dipped and how
          long before the reset it happened. Rigol&apos;s 500,000-frame recording also lets you keep a string of such
          events and step back through them. The DSO152 has one input, so it can show the dip or the reset, never the
          two together, and at 2.5 MSa/s a dip shorter than a microsecond gets only two or three samples.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Checking a speaker line inside a cabinet</h3>
        <p className="text-muted leading-7 mb-4">
          Here the pocket scope earns its keep. A music signal stays below about 20 kHz, inside the DSO152&apos;s
          comfortable range of roughly 40–65 kHz by the 3–5× rule. Its battery means no extension lead into the
          cabinet, and at 100 g it can hang off the probe lead. Watch for flat-topped peaks, the sign of clipping. The
          DHO802 shows the same thing more precisely, but it means carrying 1.78 kg and a USB-C supply to the
          cabinet.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. Showing a class what PWM looks like</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative setup: an Arduino driving an LED at the familiar 490 Hz PWM rate of its analogWrite pins, with the
          duty cycle stepped from 10% to 90%. Both scopes can display it. Only the DHO802 can put it on a classroom
          screen, through its HDMI output, with a second trace showing the filtered voltage across a capacitor. Our
          guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-pwm-duty-cycle-with-an-oscilloscope" className={link}>
            measuring PWM duty cycle
          </Link>{" "}
          walks through the settings.
        </p>
        <KeyIdea title="What the DHO802's 12 bits add on a small signal">
          Assuming eight vertical divisions, at 1 mV/div the screen spans 8 mV. A 12-bit converter splits that into
          4,096 levels of about 0.002 mV each. FNIRSI doesn&apos;t state the DSO152&apos;s resolution, but its most
          sensitive setting is 10 mV/div, so a few millivolts of ripple occupies a fraction of one division before
          resolution even comes into it.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["You are…", "Pick", "Deciding spec"]}
          rows={[
            ["An Arduino or ESP32 builder with a desk to work at", "Rigol DHO802", "Standard UART, I2C, SPI and CAN decoding"],
            ["Debugging resets and brown-outs", "Rigol DHO802", "Two channels and 25 Mpts of memory"],
            ["A car-audio or PA tech checking lines on site", "FNIRSI DSO152", "100 g, about four hours of battery"],
            ["A teacher showing waveforms to a room", "Rigol DHO802", "HDMI output"],
            ["Curious about scopes, not yet committed", "FNIRSI DSO152", "Lowest-cost way to see a waveform"],
            ["Measuring millivolt noise on a sensor", "Rigol DHO802", "12-bit and 500 µV/div magnified setting"],
            ["Already owning a bench scope, wanting a carry tool", "FNIRSI DSO152", "Fits in a pocket; nothing to plug in"],
          ]}
        />
        <Callout title="What the input ratings allow">
          Rigol rates the DHO802&apos;s inputs CAT I, 300 Vrms and 400 Vpk. CAT I covers circuits not connected to
          mains, so even the bench scope is not for direct measurement on household wiring. FNIRSI quotes 40 V with a
          ×1 probe and 400 V with ×10 for the DSO152 but states no CAT rating at all. Keep both on low-voltage
          electronics, use a rated differential probe for anything mains-side, and leave household wiring faults to a
          licensed electrician.
        </Callout>
        <p className="text-muted leading-7 mt-4">
          Staying pocket-sized? See{" "}
          <Link href="/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" className={link}>
            FNIRSI DSO-TC3 vs FNIRSI DSO152
          </Link>
          . Want the DHO802 against another bench scope? Read{" "}
          <Link href="/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" className={link}>
            Rigol DHO802 vs Hantek DSO2D10
          </Link>{" "}
          if a built-in generator matters, or{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-rigol-dho802" className={link}>
            Rigol DHO804 vs Rigol DHO802
          </Link>{" "}
          if you might need four channels.
        </p>
      </section>
    </>
  ),
  bottomLine:
    "For anyone debugging microcontroller projects at a desk, the Rigol DHO802 is the scope to buy: 70 MHz on two 12-bit channels, deep memory and standard serial decoding make bus faults readable. The FNIRSI DSO152 is a 100 g battery tool for audio-range checks in the field, best owned alongside a bench scope rather than instead of one.",
  faqs: [
    {
      question: "Can the FNIRSI DSO152 read a 115,200-baud serial line?",
      answer:
        "It can show that the line is active: at 2.5 MSa/s each 8.7 µs bit gets about 22 samples. It can't decode the bytes, since FNIRSI lists no decoder, and its fastest 10 µs/div time base makes a single bit narrower than one division. The DHO802 decodes UART as standard and shows the characters under the waveform.",
    },
    {
      question: "How much serial traffic can the DHO802 hold in one capture?",
      answer:
        "With both channels on, Rigol lists 10 Mpts per channel at 625 MSa/s, which is 16 ms. At 115,200 baud that is about 1,840 bit times, or roughly 184 characters of 10 bits. With one channel on, 25 Mpts at 1.25 GSa/s gives 20 ms. Slower sample rates stretch the window further when you need longer captures.",
    },
    {
      question: "Is the DSO152 still useful once I own a DHO802?",
      answer:
        "Yes, as a carry tool. At 100 g with about four hours of battery, it goes where a 1.78 kg bench scope and its USB-C supply are awkward: inside a cabinet, under a car dashboard or up a ladder. For anything faster than audio, or needing two channels, you'd go back to the DHO802.",
    },
    {
      question: "Is the DSO152 safe on 5 V and 12 V circuits?",
      answer:
        "Those voltages sit well inside the 40 V limit FNIRSI quotes with a ×1 probe, so battery packs, USB power, Arduino boards and 12 V car accessories are within range. FNIRSI states no CAT rating, so the DSO152 should not be used on mains wiring, and its 400 V figure with a ×10 probe is not a safety rating.",
    },
    {
      question: "Does either scope include a signal generator?",
      answer:
        "No. The DHO802 has no built-in generator or logic channels, and none is listed for the DSO152. To test a filter or amplifier you need a separate source. If a generator in the same box matters to you, the Hantek DSO2D10 includes one, which our DHO802 vs DSO2D10 comparison covers.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
    { label: "Rigol DHO802 vs Hantek DSO2D10", href: "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Rigol DHO802 vs Rigol DS1054Z", href: "/oscilloscopes/rigol-dho802-vs-rigol-ds1054z" },
    { label: "FNIRSI DSO-TC3 vs FNIRSI DSO152", href: "/oscilloscopes/fnirsi-dso-tc3-vs-fnirsi-dso152" },
    { label: "Rigol DS1054Z vs FNIRSI DSO152", href: "/oscilloscopes/rigol-ds1054z-vs-fnirsi-dso152" },
    { label: "How to use an oscilloscope to diagnose a UART problem", href: "/oscilloscopes/how-to-use-an-oscilloscope-to-diagnose-a-uart-communication-problem" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function RigolDho802VsFnirsiDso152Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
