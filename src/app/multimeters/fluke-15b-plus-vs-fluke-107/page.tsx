// Specs per Fluke, checked 2026-10-26:
// - Fluke 15B+ product page: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-15b-plus
//   DC/AC V 4.000 / 40.00 / 400.0 / 1000 V, DC ±(0.5% + 3), AC (40-500 Hz) ±(1.0% + 3); 400.0 mV ranges; current 400.0 µA,
//   4000 µA, 40.00 mA, 400.0 mA, 4.000 A, 10.00 A, all ±(1.5% + 3), AC 40-400 Hz; resistance 400.0 Ω to 40.00 MΩ;
//   capacitance 40.00 nF to 1000 µF; diode 2.000 V ±10%; 4000 counts, 3 updates/s; white backlight; data hold;
//   2 × AA, 500 h minimum; 183 × 91 × 49.5 mm; 455 g; fuses 440 mA and 11 A, 1000 V; IP 40; CAT III 600 V; 1000 V maximum
//   between any terminal and earth. The page gives no drop rating, warranty or True RMS claim. CAT II 1000V and "no
//   frequency or duty cycle" per the Pick note (Fluke 15B+/17B+ datasheet and users manual).
// - Fluke 107 product page: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-107
//   DC/AC V 6.000 / 60.00 / 600.0 V, DC ±(0.5% + 3), AC ±(1.0% + 3); current 4.000 A / 10.00 A ±(1.5% + 3), AC 40-200 Hz;
//   capacitance 50.00 nF to 1000 µF; frequency 10 Hz to 100 kHz ±(0.1% + 3); duty cycle 1-99%; 6000 counts; backlit;
//   2 × AAA, 200 h minimum; 142 × 69 × 28 mm; 200 g; 11 A fuse; IP 40; 1 m drop; CAT III 600 V; 2-year warranty;
//   "not a true-RMS" (page FAQ).
// - Added 2026-12-05: Fluke 101 130 × 65 × 27 mm, 160 g, 2 × AAA, no current input (fluke.com en-in 101 page and 101
//   datasheet, as cited on /multimeters/fluke-107-vs-fluke-101); Fluke 115 True RMS, 6 A / 10 A, 550 g, 3-year warranty
//   (Fluke 110 Series datasheet). Displayed readings in the current table are range/resolution arithmetic.
// Rewritten 2026-12-11 around automotive use. Drain currents, duty-cycle readings and battery figures are illustrative;
// accuracy figures are arithmetic on the published specs above.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MULTIMETER_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-15b-plus-vs-fluke-107";

export const metadata = buildMetadata({
  title: "Fluke 15B+ vs Fluke 107",
  description:
    "Fluke 15B+ vs Fluke 107 for car electrics: milliamp ranges for parasitic drain tests, or frequency and duty cycle for PWM fans and sensors in a 200 g body.",
  image: picks.find((p) => p.name === "Fluke 15B+")!.image,
  path: "/multimeters/fluke-15b-plus-vs-fluke-107",
});

const link = "text-accent hover:underline";

/** Current coverage on a log axis: where each meter's finest resolution starts, against typical currents. */
function CurrentLadderDiagram() {
  // log10(A): -7 (0.1 µA) to 1 (10 A) mapped onto x = 30..320
  const x = (exp: number) => 30 + ((exp + 7) / 8) * 290;
  const ticks = [
    { e: -7, t: "0.1 µA" },
    { e: -6, t: "1 µA" },
    { e: -5, t: "10 µA" },
    { e: -4, t: "100 µA" },
    { e: -3, t: "1 mA" },
    { e: -2, t: "10 mA" },
    { e: -1, t: "100 mA" },
    { e: 0, t: "1 A" },
    { e: 1, t: "10 A" },
  ];
  return (
    <svg
      viewBox="0 0 340 190"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram on a logarithmic current axis from 0.1 microamp to 10 amps: the Fluke 15B+ resolves from 0.1 microamp on its 400 microamp range up to 10 amps, while the Fluke 107 resolves only from 1 milliamp on its 4 amp range, so standby and sensor currents in the microamp range are invisible to the 107"
    >
      <text x="30" y="20" fontSize="9.5" fontWeight="700" className="fill-foreground">
        Fluke 15B+: 0.1 µA steps up to 10 A
      </text>
      <rect x={x(-7)} y="26" width={x(1) - x(-7)} height="16" rx="4" className="fill-accent" />
      <text x="30" y="64" fontSize="9.5" fontWeight="700" className="fill-foreground">
        Fluke 107: 1 mA steps up to 10 A
      </text>
      <rect x={x(-3)} y="70" width={x(1) - x(-3)} height="16" rx="4" className="fill-foreground/70" />
      <rect x={x(-7)} y="70" width={x(-3) - x(-7)} height="16" rx="4" className="fill-none stroke-border" strokeDasharray="3 3" />
      <text x={(x(-7) + x(-3)) / 2} y="82" fontSize="8.5" textAnchor="middle" className="fill-muted">
        reads 0.000 A here
      </text>
      <line x1="30" x2="320" y1="104" y2="104" className="stroke-border" />
      {ticks.map((k) => (
        <g key={k.e}>
          <line x1={x(k.e)} x2={x(k.e)} y1="101" y2="107" className="stroke-border" />
          <text x={x(k.e)} y="118" fontSize="7.5" textAnchor="middle" className="fill-muted">
            {k.t}
          </text>
        </g>
      ))}
      <text x="30" y="140" fontSize="8.5" className="fill-muted">Typical currents (approximate, vary by device):</text>
      <text x={x(-5)} y="156" fontSize="8.5" textAnchor="middle" className="fill-foreground">sleep current</text>
      <text x={x(-1.7)} y="156" fontSize="8.5" textAnchor="middle" className="fill-foreground">LED, small board</text>
      <text x={x(0.4)} y="156" fontSize="8.5" textAnchor="middle" className="fill-foreground">motors</text>
      <text x={x(-1.75)} y="172" fontSize="8.5" textAnchor="middle" className="fill-foreground">4–20 mA loops</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MULTIMETER_TOPICS,
  category: "multimeters",
  heading: "Fluke 15B+ vs Fluke 107",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For car and truck work, the choice depends on which electrical problem you chase most. The Fluke 15B+ is the battery-drain meter: its 400.0 mA range reads a parked car's draw to 0.1 mA, where the 107 only resolves 1 mA. The Fluke 107 is the sensor-and-actuator meter: it reads frequency and duty cycle, which the 15B+ cannot, in a 200 g body Fluke rates for a 1 m drop.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 15B+")!,
    imageAlt: "Fluke 15B+ digital multimeter, front view",
    chooseIf: [
      "Batteries keep going flat overnight and you need to measure key-off drain in milliamps",
      "You pull fuses one by one during a drain test and want readings fine enough to see a 2 mA change",
      "You also work on accessory wiring, dash cams or trailer lights that draw under an amp",
      "You want AA cells rated for at least 500 hours in a meter that lives in the garage",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 107")!,
    imageAlt: "Fluke 107 palm-sized digital multimeter, front view",
    chooseIf: [
      "You check PWM-controlled fans, pumps and solenoids, where duty cycle tells you what the module is commanding",
      "You read frequency-output sensors and want a meter that shows hertz",
      "You keep a meter in the vehicle and want 200 g, a 1 m drop rating and a two-year warranty",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "4,000 counts, backlit", b: "6,000 counts, backlit" },
    { label: "Max voltage", a: "1000V AC/DC", b: "600V AC/DC" },
    { label: "Current", a: "400.0 µA to 10.00 A in six ranges", b: "4.000 A and 10.00 A" },
    { label: "Best current resolution", a: "0.1 µA", b: "1 mA" },
    { label: "Frequency / duty cycle", a: "No / No", b: "Yes / Yes" },
    { label: "Capacitance", a: "40.00 nF to 1,000 µF", b: "50.00 nF to 1,000 µF" },
    { label: "Diode / continuity", a: "Yes / Yes", b: "Yes / Yes" },
    { label: "Current fuses", a: "440 mA and 11 A, 1000V", b: "11 A, 1000V" },
    { label: "Drop rating", a: "Not stated", b: "1 m" },
    { label: "Size / weight", a: "183 × 91 × 49.5 mm, 455 g", b: "142 × 69 × 28 mm, 200 g" },
    { label: "Battery", a: "2 × AA, 500 h minimum", b: "2 × AAA, 200 h minimum" },
  ],
  differences: [
    "Milliamps: the 15B+ has 40.00 mA and 400.0 mA ranges (plus two µA ranges) on a 440 mA fuse; the 107's lowest current range is 4.000 A.",
    "Frequency and duty cycle: the 107 reads 10 Hz to 100 kHz at ±(0.1% + 3) and 1% to 99% duty; Fluke's datasheet lists neither for the 15B+.",
    "Identical for battery and charging checks: ±(0.5% + 3) DC volts, so a 12.6 V reading carries about ±0.09 V on either meter.",
    "Both have diode test and continuity, so either can check an alternator diode or a relay coil circuit.",
    "Display: 6,000 counts on the 107, 4,000 on the 15B+.",
    "Build: the 107 is 200 g, 28 mm thick, drop-rated to 1 m and warrantied for two years; the 15B+ is 455 g with no drop rating stated and one year in its manual.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two automotive problems, two different meters</h2>
        <p className="text-muted leading-7 mb-4">
          Most electrical faults a DIY mechanic meets fall into two groups. Static faults, such as a battery that
          dies overnight, are about small currents measured with the car parked. Dynamic faults, such as a cooling fan
          that never reaches full speed, are about signals a module sends while the engine runs. The 15B+ is built
          for the first group; the 107 for the second.
        </p>
        <DataTable
          head={["Garage job", "Function", "Fluke 15B+", "Fluke 107"]}
          rows={[
            ["Key-off parasitic drain", "DC mA", "40.00 / 400.0 mA ranges", "4.000 A range only"],
            ["Battery resting voltage", "DC volts", "40.00 V range, 0.01 V", "60.00 V range, 0.01 V"],
            ["Charging voltage at idle", "DC volts", "Same as above", "Same as above"],
            ["Alternator diode check", "Diode test", "Yes", "Yes"],
            ["PWM fan or pump command", "Duty cycle", "No", "1% to 99%"],
            ["Frequency-output sensor", "Frequency", "No", "10 Hz to 100 kHz"],
            ["Relay coil resistance", "Ohms", "Yes", "Yes"],
          ]}
        />
        <Figure caption={<>Where each meter can resolve current, on a log scale from microamps to amps.</>}>
          <CurrentLadderDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The drain test, worked on both meters</h2>
        <p className="text-muted leading-7 mb-4">
          With the car locked and its modules asleep, connect the meter in series between the negative battery post
          and its cable, then read the current. Suppose the meter settles at an illustrative 35 mA. On the 15B+&apos;s
          400.0 mA range that reading carries ±(1.5% + 3 counts): 0.525 mA plus 0.3 mA, about ±0.8 mA. On the
          107&apos;s 4.000 A range it shows 0.035 A with 0.525 mA plus 3 mA, about ±3.5 mA.
        </p>
        <Figure
          caption={
            <>
              Worked arithmetic, not a measurement: spec uncertainty on an illustrative 35 mA key-off drain, in mA.
            </>
          }
        >
          <BarChart
            items={[
              { label: "15B+ on 400.0 mA", value: 0.83, display: "±0.8 mA", highlight: true },
              { label: "107 on 4.000 A", value: 3.53, display: "±3.5 mA" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          That gap matters when you pull fuses one at a time looking for the culprit. A glovebox light or a module that
          won&apos;t sleep might account for only a few milliamps. On the 15B+ the drop from 35.0 to 31.2 mA is plain to
          see; on the 107 it is a change from 0.035 to 0.031 A, inside the meter&apos;s own uncertainty. For a sense of
          scale, an illustrative 35 mA running for 24 hours removes 0.84 Ah, so a parked car can lose a large share of
          a small battery in a few weeks.
        </p>
        <p className="text-muted leading-7">
          A practical caution for the 15B+: opening a door or pressing the key fob can wake modules that briefly draw
          more than its 440 mA fuse allows. Start on the A jack with the 10.00 A range, wait for the car to sleep, and
          only then move to the mA input. Our{" "}
          <Link href="/multimeters/how-to-measure-parasitic-battery-drain" className={link}>
            parasitic drain guide
          </Link>{" "}
          gives the full sequence.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Reading what a module commands: the 107&apos;s edge</h2>
        <p className="text-muted leading-7 mb-4">
          Many cooling fans, fuel pumps and purge solenoids are driven by pulse-width modulation: the module switches
          the supply on and off rapidly, and the fraction of time it is on sets the speed or flow. A plain voltmeter
          averages that into a single number that is hard to interpret. The 107&apos;s duty-cycle function shows the
          on-time directly.
        </p>
        <p className="text-muted leading-7 mb-4">
          An illustrative check: the fan should run at half speed with the engine warm, but feels slow. The 107 on
          the fan control wire shows 22% duty. That points to the module&apos;s command, not a seized motor, and sends
          you to the temperature sensor input or the module itself. The 15B+ can confirm that voltage is present but
          cannot show the duty cycle at all, because Fluke lists frequency and duty cycle as unavailable on it.
        </p>
        <KeyIdea title="Frequency sensors and the 10 Hz floor">
          The 107&apos;s frequency function starts at 10 Hz, so a sensor that only pulses slowly, such as a wheel
          sensor at walking pace, will read below its range. Spin the wheel or raise engine speed so the signal is
          comfortably above 10 Hz before reading it. Our{" "}
          <Link href="/multimeters/how-to-use-an-automotive-multimeter" className={link}>
            automotive multimeter guide
          </Link>{" "}
          covers sensor checks in more depth.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where they tie: batteries, charging and diodes</h2>
        <p className="text-muted leading-7 mb-4">
          For the most common car-electrical checks there is nothing to choose. A 12.6 V resting battery lands on the
          15B+&apos;s 40.00 V range and the 107&apos;s 60.00 V range, both with 0.01 V steps, and both carry ±(0.5% + 3):
          0.063 V plus 0.03 V, about ±0.09 V. Charging voltage at idle reads the same way. Both meters have a diode
          test for checking a rectifier diode on the bench, and both read relay coil resistance; see{" "}
          <Link href="/multimeters/how-to-check-a-car-alternator-diode-with-a-multimeter" className={link}>
            how to check an alternator diode
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-test-an-automotive-relay-with-a-multimeter" className={link}>
            how to test an automotive relay
          </Link>
          .
        </p>
        <p className="text-muted leading-7">
          The 15B+&apos;s 1000 V reading has no use on a conventional 12 V or 24 V vehicle. Hybrid and EV high-voltage
          systems need insulated tools, training and the manufacturer&apos;s service procedure, whichever meter you own.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 15B+ vs 107 in the garage: which should you buy?</h2>
        <DataTable
          head={["Your automotive work", "Better fit", "Deciding spec"]}
          rows={[
            ["Chasing a dead-overnight battery", "Fluke 15B+", "400.0 mA range with 0.1 mA steps"],
            ["Wiring a dash cam or trailer lights to a fuse tap", "Fluke 15B+", "Reads accessory draw in mA"],
            ["Diagnosing PWM fans, pumps and solenoids", "Fluke 107", "Duty cycle 1% to 99%"],
            ["Checking frequency-output sensors", "Fluke 107", "Frequency 10 Hz to 100 kHz"],
            ["Battery, charging and diode checks", "Either", "Same DC volts spec; both have diode test"],
            ["A meter that lives in the vehicle", "Fluke 107", "200 g, 1 m drop, two-year warranty"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want both the milliamp ranges and frequency, the Fluke 17B+ adds frequency, duty cycle and temperature
          to the 15B+&apos;s case; see{" "}
          <Link href="/multimeters/fluke-17b-plus-vs-fluke-15b-plus" className={link}>
            Fluke 17B+ vs 15B+
          </Link>
          . Our{" "}
          <Link href="/multimeters/best-multimeter-for-automotive" className={link}>
            best multimeter for automotive work
          </Link>{" "}
          guide lists other options.
        </p>
      </section>

      <Callout title="Safety around a car battery">
        A 12 V battery can deliver hundreds of amps into a short, so never put either meter&apos;s current input across
        the battery posts: that blows the fuse at best. Keep the meter in series only, through the correct jack. Remove
        rings and watches, keep sparks away from a battery that has been charging, and wear eye protection when you
        work near the terminals.
      </Callout>
    </>
  ),
  bottomLine:
    "Buy the 15B+ if flat batteries and accessory wiring are your main automotive jobs: its milliamp ranges read a key-off drain to 0.1 mA. Buy the 107 if you diagnose engine-running faults on PWM actuators and frequency sensors, where its duty-cycle and frequency functions do what the 15B+ can't, in a tougher, smaller body.",
  faqs: [
    {
      question: "Can the Fluke 107 find a parasitic battery drain?",
      answer:
        "Roughly. It can only use its 4.000 A range, which shows 1 mA steps and carries a three-count error of 3 mA, so a 35 mA drain reads 0.035 A with about ±3.5 mA. That shows a large drain but makes small changes hard to see while pulling fuses. The 15B+'s 400.0 mA range reads to 0.1 mA.",
    },
    {
      question: "Which meter reads a PWM cooling fan's duty cycle?",
      answer:
        "Only the Fluke 107. It measures duty cycle from 1% to 99% and frequency from 10 Hz to 100 kHz, so it shows what the engine module is commanding. Fluke's 15B+/17B+ datasheet lists frequency and duty cycle as unavailable on the 15B+; the 17B+ is the version of that meter that adds them.",
    },
    {
      question: "Will the 15B+'s 440 mA fuse blow during a drain test?",
      answer:
        "It can if you start on the mA input while the car is awake. Opening a door or unlocking can make modules draw more than 440 mA for a moment. Begin on the 10.00 A range through the A jack, let the vehicle go to sleep, then move to the mA input. That habit protects the fuse.",
    },
    {
      question: "Is the Fluke 107 accurate enough to judge a 12 V battery's charge?",
      answer:
        "Yes. A 12.6 V reading sits on its 60.00 V range with 0.01 V resolution and ±(0.5% + 3), about ±0.09 V. The 15B+ gives the same figure on its 40.00 V range. Let the battery rest with the engine off before reading, since surface charge after driving inflates the number.",
    },
    {
      question: "Do I need True RMS for car diagnostics with these meters?",
      answer:
        "Rarely. Battery, charging, drain and sensor checks are DC measurements, where True RMS plays no part. Neither the 15B+ nor the 107 is described by Fluke as True RMS. It matters for AC mains loads and drives; on a 12 V vehicle the bigger gaps are milliamp ranges on the 107 and duty cycle on the 15B+.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 15B+ review", href: "/multimeters/fluke-15b-plus-review" },
    { label: "Fluke 107 review", href: "/multimeters/fluke-107-review" },
    { label: "Fluke 15B+ vs Fluke 106", href: "/multimeters/fluke-15b-plus-vs-fluke-106" },
    { label: "Fluke 17B+ vs Fluke 107", href: "/multimeters/fluke-17b-plus-vs-fluke-107" },
    { label: "How to measure parasitic battery drain", href: "/multimeters/how-to-measure-parasitic-battery-drain" },
    { label: "Best multimeter for automotive work", href: "/multimeters/best-multimeter-for-automotive" },
  ],
};

export default function Fluke15BPlusVsFluke107Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
