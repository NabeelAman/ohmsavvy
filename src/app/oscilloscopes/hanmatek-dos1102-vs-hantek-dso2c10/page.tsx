import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// HANMATEK DOS1102: 2 ns/div-1000 s/div, 20 mV/div-5 V/div, 1 MOhm +/-2% || 20 pF, 400 V max input (DC+AC pk-pk), edge and video triggers
// (auto/normal/single), 30 auto measurements, math + - x / and FFT, 16 stored waveforms, USB 2.0 device plus USB flash disk, DC 5 V 2 A,
// 301 x 152 x 70 mm, about 1.1 kg, per the DOS1102 user manual section 5 (linked from https://hanmatek.com/pages/manuals-center); no serial
// decoding per the FAQ on https://hanmatek.com/products/hanmatek-dos1102-110mhz-2ch-oscilloscope; the DOS1102S adds a 10 MHz signal source per
// https://hanmatek.com/ (checked 2026-10-24). That maker FAQ also carries copy-pasted figures (250 MSa/s, 12,000 pts, 3.5-inch) that contradict the
// manual and are ignored. Sample rate: Amazon title "500 MS/s x2", front badge and maker page "1GSa/s", manual 500 MS/s per channel.
// Hantek DSO2C10: rise time 3.5 ns typical, 8-bit with 12-bit high-res mode, 8 Mpts (1 ch) / 4 Mpts (2 ch), triggers edge, pulse, video, slope,
// overtime, window, pattern, interval, under-amplitude, UART, LIN, CAN, SPI, I2C; decode RS232/UART, I2C, SPI, CAN, LIN; 32 auto measurements
// with statistics; 2 DVMs; 6-digit hardware frequency counter; SCPI; USB host/device; 1 MOhm || 13 pF; mains 100-240 VAC, under 30 W;
// 318 x 110 x 150 mm; 1900 g, per http://www.hantek.com/products/detail/17182 (checked 2026-10-24). Conflict: the Amazon listing (B09GY871QK)
// mentions arbitrary waveform output, but Hantek's table shows no generator on the DSO2C10.

const path = "/oscilloscopes/hanmatek-dos1102-vs-hantek-dso2c10";

const dos = picks.find((p) => p.name === "HANMATEK DOS1102")!;
const c10 = picks.find((p) => p.name === "Hantek DSO2C10")!;

export const metadata = buildMetadata({
  title: "DOS1102 vs DSO2C10: Which Bench Scope?",
  description:
    "HANMATEK DOS1102 vs Hantek DSO2C10: a light 110 MHz bench scope with 10K memory against a 100 MHz scope with 8 Mpts and UART, I2C, SPI and CAN decoding.",
  path: "/oscilloscopes/hanmatek-dos1102-vs-hantek-dso2c10",
  image: dos.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "HANMATEK DOS1102 vs Hantek DSO2C10",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Pick the Hantek DSO2C10 if the signals you chase happen once, or travel as bytes on a bus: its 8 Mpts of memory, 14 trigger types and UART, I2C, SPI, CAN and LIN decoding are built for that. Pick the HANMATEK DOS1102 if your work is repeating analog waveforms and you value a light 1.1 kg scope that runs from a 5 V adapter. On bandwidth, channels and screen the two are close to identical; on memory and triggering they are not.",
  a: {
    pick: dos,
    imageAlt: "HANMATEK DOS1102 two-channel 110 MHz benchtop oscilloscope, front view",
    chooseIf: [
      "Your bench work is audio stages, PWM outputs, oscillators and filter responses that repeat every cycle",
      "You want a scope you can carry to a makerspace or run from a 5 V 2 A supply",
      "You measure motor or solenoid current through a clamp or shunt and want the built-in mA/V to kA/V scaling",
      "You would rather learn on edge triggering and 30 automatic measurements than on a long menu of trigger types",
    ],
  },
  b: {
    pick: c10,
    imageAlt: "Hantek DSO2C10 two-channel 100 MHz digital storage oscilloscope, front view",
    chooseIf: [
      "You build microcontroller projects and want the bytes on an I2C, SPI or UART line printed on screen",
      "You work on CAN or LIN networks in vehicles, robots or industrial kit",
      "You need to catch a single event, such as a regulator start-up or a brown-out, without losing resolution",
      "You want pulse-width, runt (under-amplitude) or window triggers to stop on a fault automatically",
    ],
  },
  extraSpecs: [
    { label: "Record length", a: "10K points", b: "8 Mpts (1 ch); 4 Mpts (2 ch)" },
    { label: "Rise time", a: "3 ns or less (typical)", b: "3.5 ns (typical)" },
    { label: "Vertical resolution", a: "Not stated by HANMATEK", b: "8-bit; high-res mode up to 12-bit" },
    { label: "Trigger types", a: "Edge, video", b: "Edge, pulse, video, slope, overtime, window, pattern, interval, under-amplitude, serial" },
    { label: "Serial decoding", a: "None (per HANMATEK's FAQ)", b: "UART/RS232, I2C, SPI, CAN, LIN" },
    { label: "Automatic measurements", a: "30", b: "32, with statistics" },
    { label: "Frequency counter", a: "6-digit hardware counter, 2 Hz to 20 MHz (per Amazon listing)", b: "6-digit hardware counter" },
    { label: "Signal generator", a: "None (the DOS1102S has one)", b: "None (despite WAVE GEN labels on the panel)" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Input", a: "1 MΩ ‖ 20 pF; 400 V max (DC + AC pk-pk)", b: "1 MΩ ‖ 13 pF" },
    { label: "Remote control", a: "SCPI and LabVIEW support (per Amazon listing)", b: "SCPI over USB" },
    { label: "Power", a: "DC 5 V 2 A adapter", b: "Mains AC, under 30 W" },
    { label: "Size; weight", a: "301 × 152 × 70 mm; about 1.1 kg", b: "318 × 110 × 150 mm; 1.9 kg" },
  ],
  differences: [
    "Record length: 10K points on the DOS1102 against 8 Mpts (one channel) or 4 Mpts (two channels) on the DSO2C10, a factor of 400 even with both channels running.",
    "Triggering: two trigger types on the DOS1102 (edge and video) against 14 on the DSO2C10, including pulse width, under-amplitude, window, pattern and five serial buses.",
    "Decoding: the DSO2C10 decodes UART/RS232, I2C, SPI, CAN and LIN; HANMATEK's FAQ says the DOS1102 has no protocol decoding.",
    "Sample rate: identical at 500 MS/s per channel with both channels on. With one channel the DSO2C10 reaches 1 GSa/s; the DOS1102's manual keeps 500 MS/s per channel.",
    "Analog front end: 110 MHz and 3 ns or less rise time on the DOS1102 against 100 MHz and 3.5 ns, a gap few hobby signals will reveal.",
    "Weight and power: about 1.1 kg on a 5 V 2 A adapter against 1.9 kg on mains, with the same 7-inch 800 × 480 screen on both.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The memory gap, in numbers you can use</h2>
        <p className="text-muted leading-7 mb-4">
          A scope&apos;s real sample rate on any timebase is its record length divided by the time across the screen,
          capped by the converter&apos;s maximum. That makes record length the spec that decides how much detail
          survives when you zoom out to see a whole event. The charts below put that arithmetic on a 10 ms window, about
          the length of a short serial message or a regulator start-up.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Sample rate left when 10 ms fills the screen (record ÷ 10 ms), log scale. Our arithmetic from the makers&apos; memory figures.</>}>
            <BarChart
              log
              items={[
                { label: "DSO2C10, 1 channel (8 Mpts)", value: 800, display: "800 MSa/s", highlight: true },
                { label: "DSO2C10, 2 channels (4 Mpts)", value: 400, display: "400 MSa/s" },
                { label: "DOS1102 (10K)", value: 1, display: "1 MSa/s" },
              ]}
            />
          </Figure>
          <Figure caption={<>Trigger types each maker lists. The DSO2C10&apos;s count includes five serial-bus triggers.</>}>
            <BarChart
              items={[
                { label: "Hantek DSO2C10", value: 14, display: "14 types", highlight: true },
                { label: "HANMATEK DOS1102", value: 2, display: "2 types" },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          At 1 MSa/s the DOS1102 places one sample every microsecond, so a spike or an edge shorter than that can fall
          between samples and vanish. The DSO2C10 at 400 MSa/s places one every 2.5 ns across the same 10 ms, so you can
          capture once and then zoom into any part of it afterwards. On a short timebase the gap closes: at full speed
          the DOS1102&apos;s 10K points cover 10,000 ÷ 500 MS/s = 20 µs, plenty for a repeating waveform. More on the
          principle in{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            oscilloscope memory depth explained
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four bench jobs, and which scope handles each</h2>
        <h3 className="text-lg font-semibold mb-2">An ESP32 that won&apos;t read its I2C temperature sensor</h3>
        <p className="text-muted leading-7 mb-4">
          Put channel 1 on SDA and channel 2 on SCL. On the DSO2C10, set the I2C trigger to the sensor&apos;s address and
          the decoder shows whether the sensor sends an ACK and what bytes come back. At 100kHz one transaction of a few
          bytes lasts well under a millisecond, which 4 Mpts covers at full rate. On the DOS1102 you trigger on the first
          falling SDA edge and count clock pulses yourself, nine per byte including the ACK bit. It works, slowly, for
          one transaction at a time. <strong>DSO2C10.</strong>
        </p>
        <h3 className="text-lg font-semibold mb-2">A 3.3 V rail that sometimes resets the board at power-on</h3>
        <p className="text-muted leading-7 mb-4">
          This is a single event: you get one look per power cycle. Set a single-shot trigger on the rising rail and a
          timebase of around 1 ms/div. The DSO2C10 keeps hundreds of MSa/s across the whole ramp, so a dip of a few
          microseconds when the processor starts drawing current shows up. With 10K points over the same 10 ms, the
          DOS1102 samples at about 1 MSa/s and can miss a dip that short. The DSO2C10&apos;s under-amplitude trigger can
          also wait for a rail that fails to reach its level. <strong>DSO2C10.</strong> See{" "}
          <Link href="/oscilloscopes/how-to-measure-power-supply-startup-time-with-an-oscilloscope" className={link}>
            measuring power-supply start-up time
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">Finding where a guitar preamp starts to clip</h3>
        <p className="text-muted leading-7 mb-4">
          A 1 kHz test tone repeats every millisecond, so short memory is no handicap: the scope retriggers and redraws.
          Put the input on channel 1 and the output on channel 2, raise the level and watch for the flat tops. The
          DOS1102&apos;s FFT shows the harmonics growing as clipping begins. Either scope does the job; the
          DOS1102 does it from a lighter box. <strong>Either; DOS1102 on value.</strong> Method in{" "}
          <Link href="/oscilloscopes/how-to-find-signal-clipping-on-an-oscilloscope" className={link}>
            how to find signal clipping
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">Measuring a DC motor&apos;s inrush current</h3>
        <p className="text-muted leading-7 mb-4">
          With a current clamp or shunt on the input, the DOS1102&apos;s current scaling (100.0 mA/V to 1 kA/V, per its
          Amazon listing) lets the screen read amps directly instead of volts. The inrush is a one-off surge lasting tens
          of milliseconds (illustrative), so record length matters again if you want detail on the commutation spikes
          inside it. <strong>DOS1102 for a quick reading; DSO2C10 for the detail.</strong>
        </p>
        <KeyIdea title="Decoding saves time, not just effort">
          A 20-character UART message at 9600 baud is a little over 20 ms of bits. Reading it by hand means finding each
          start bit and adding up eight data bits, around 200 bit decisions. The DSO2C10 prints the characters under the
          trace. If you debug serial links weekly, that difference outweighs every other line in the spec table.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Who you are", "Better fit", "Deciding spec"]}
          rows={[
            ["Electronics student on a shared lab bench", "HANMATEK DOS1102", "Two triggers and 30 measurements are quick to learn"],
            ["Maker debugging sensors on I2C or SPI", "Hantek DSO2C10", "Serial trigger and decode"],
            ["Robotics team with a CAN-connected motor controller", "Hantek DSO2C10", "CAN trigger and decode are listed"],
            ["Audio hobbyist building pedals and amps", "HANMATEK DOS1102", "Repetitive signals; FFT and math included"],
            ["Repair tech chasing intermittent resets", "Hantek DSO2C10", "Deep memory plus under-amplitude and window triggers"],
            ["Someone with a 5 V supply in a van or a cramped desk", "HANMATEK DOS1102", "5 V 2 A adapter, about 1.1 kg"],
            ["Checking a 10 MHz clock edge", "Either", "Both clear 100 MHz with roughly 3 ns rise time"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Small print worth reading first</h2>
        <p className="text-muted leading-7 mb-4">
          HANMATEK&apos;s sample-rate figures disagree with each other. The Amazon title says 500 MS/s ×2, the front
          badge and the shop page say 1 GSa/s, and the manual explains 500 MS/s per channel, summing to 1 GS/s. Plan on
          500 MS/s. HANMATEK also doesn&apos;t publish the DOS1102&apos;s converter resolution, so we can&apos;t compare
          it with the DSO2C10&apos;s 8 bits (12 in high-resolution mode).
        </p>
        <p className="text-muted leading-7 mb-4">
          On Hantek&apos;s side, the DSO2C10 shares its front panel with the generator-equipped DSO2D10, so it carries
          WAVE GEN and GEN OUT labels, and the Amazon listing mentions waveform output. Hantek&apos;s own table lists no
          generator for this model. If you need a signal source in the same box, read{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" className={link}>
            Hantek DSO2C10 vs DSO2D10
          </Link>{" "}
          or, for a cheaper two-in-one,{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" className={link}>
            Hantek DSO2C10 vs FNIRSI 1014D
          </Link>
          . To see the DOS1102 against another low-cost bench model, there is{" "}
          <Link href="/oscilloscopes/hanmatek-dos1102-vs-owon-sds1102" className={link}>
            HANMATEK DOS1102 vs OWON SDS1102
          </Link>
          .
        </p>
        <Callout title="A 5 V adapter doesn't make the probe ground safe">
          It is tempting to think a scope on a small DC adapter floats like a handheld. HANMATEK doesn&apos;t say how the
          DOS1102&apos;s probe ground relates to its adapter, so assume it can be tied to earth through whatever powers
          it, and the mains-powered DSO2C10 certainly is. On the motor and inverter jobs above, keep the ground clip on
          the low-voltage side. The DOS1102&apos;s 400 V input figure is a damage limit, not a safety rating; for
          anything on the line side, use a differential probe.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "The Hantek DSO2C10 is the better buy for anyone who debugs microcontrollers, buses or one-off faults: 400 times the record length, 14 trigger types and five serial decoders are worth far more than the DOS1102's extra 10 MHz. The HANMATEK DOS1102 suits a learner or analog hobbyist who wants a light, simple two-channel scope on a 5 V adapter and won't miss deep memory.",
  faqs: [
    {
      question: "Can the HANMATEK DOS1102 capture a single event like a power-up?",
      answer:
        "Yes, it has a single trigger mode, but its 10K record limits detail. Over a 10 ms window it can sample at only about 1 MSa/s, one point per microsecond, so faster glitches inside the event may not appear. The DSO2C10 keeps 400 to 800 MSa/s across the same window thanks to its 4 to 8 Mpts of memory.",
    },
    {
      question: "Does the Hantek DSO2C10 have a high-resolution mode?",
      answer:
        "Hantek lists an 8-bit converter with a high-resolution mode of up to 12 bits on the DSO2C10. High-resolution modes typically average neighboring samples, which lowers noise and adds vertical detail at the cost of some effective bandwidth. HANMATEK doesn't state the DOS1102's resolution at all, so a direct comparison isn't possible.",
    },
    {
      question: "Can I control either scope from a computer?",
      answer:
        "Both support SCPI commands. Hantek lists SCPI and USB host and device ports for the DSO2C10. The DOS1102's Amazon listing mentions SCPI and LabVIEW support, and its manual lists a USB device port plus saving to a USB flash drive. Check that your software supports the specific model before relying on remote capture.",
    },
    {
      question: "Which is better for automotive CAN bus work?",
      answer:
        "The Hantek DSO2C10, because Hantek lists CAN and LIN triggering and decoding. The DOS1102 can display CAN_H and CAN_L as waveforms, but with no CAN trigger it can't stop on a particular frame, and with 10K points it can't hold many frames at a useful sample rate. For engine sensors alone, a dedicated automotive scope may suit better.",
    },
    {
      question: "Do both scopes have a frequency counter?",
      answer:
        "Yes. Hantek lists a 6-digit hardware frequency counter on the DSO2C10, and the DOS1102's Amazon listing gives a 6-digit hardware frequency meter from 2 Hz to 20 MHz. A hardware counter gives a steadier frequency reading than one computed from the on-screen samples, which helps when trimming an oscillator.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2C10 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" },
    { label: "Hantek DSO2C10 vs FNIRSI 1014D", href: "/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" },
    { label: "HANMATEK DOS1102 vs OWON SDS1102", href: "/oscilloscopes/hanmatek-dos1102-vs-owon-sds1102" },
    { label: "HANMATEK DOS1102 vs FNIRSI 1014D", href: "/oscilloscopes/hanmatek-dos1102-vs-fnirsi-1014d" },
    { label: "OWON SDS1102 vs Hantek DSO2C10", href: "/oscilloscopes/owon-sds1102-vs-hantek-dso2c10" },
    { label: "Oscilloscope memory depth explained", href: "/oscilloscopes/oscilloscope-memory-depth-explained" },
    { label: "Best oscilloscope for Arduino projects", href: "/oscilloscopes/best-oscilloscope-for-arduino-projects" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
  ],
};

export default function HanmatekDos1102VsHantekDso2c10Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
