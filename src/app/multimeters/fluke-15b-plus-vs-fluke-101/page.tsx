// Fluke 15B+ per https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-15b-plus (checked 2026-10-26):
// DC V 4/40/400/1000 V +/-(0.5%+3); AC V 40-500 Hz +/-(1.0%+3); current 400.0 uA / 4000 uA / 40.00 mA / 400.0 mA /
// 4.000 A / 10.00 A, +/-(1.5%+3), AC 40-400 Hz; resistance 400.0 ohm to 40.00 Mohm; capacitance 40 nF to 1000 uF;
// diode 2.000 V; input >10 Mohm; 4000 counts, 3 updates/s; backlight; CAT III 600 V, 1000 V max to earth; 2 x AA,
// at least 500 h; fuses 440 mA and 11 A, 1000 V; 183 x 91 x 49.5 mm; 455 g; IP40; True RMS not claimed.
// Fluke 101 per https://www.fluke.com/en-in/product/electrical-testing/digital-multimeters/fluke-101 (checked 2026-10-26):
// DC V 6/60/600 V +/-(0.5%+3); AC V 600 mV to 600 V, 40-500 Hz; resistance 400.0 ohm to 40.00 Mohm; capacitance ranges
// to 1000 uF (another Fluke document gives 100 uF, stated on the page); frequency 10 Hz-100 kHz; duty cycle 0.1-99.9%;
// diode and continuity; CAT III 600 V; 2 x AAA; 130 x 65 x 27 mm; 160 g; IP40; 1 m drop; 1-year warranty.
// Counts (6,000), battery life (200 h) and two input jacks per the Pick (Fluke 101 datasheet and users manual).
// 101 drop test at −10 °C per the en-in page as cited on /multimeters/fluke-107-vs-fluke-101. Rewritten 2026-12-11 around
// student lab use; resistor, capacitor and supply values are illustrative and accuracy figures are spec arithmetic.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-15b-plus-vs-fluke-101";

export const metadata = buildMetadata({
  title: "Fluke 15B+ vs Fluke 101",
  description:
    "Fluke 15B+ vs Fluke 101 for students: current ranges for DC circuit labs, or frequency and duty cycle for 555 timer and digital labs. Pick by your course.",
  image: picks.find((p) => p.name === "Fluke 15B+")!.image,
  path: "/multimeters/fluke-15b-plus-vs-fluke-101",
});

const link = "text-accent hover:underline";

/** Input jacks and their fuses: four on the 15B+, two on the 101. Schematic, not the real panel layout. */
function InputJacksDiagram() {
  const jack = (cx: number, cy: number, label: string, sub: string, accent: boolean) => (
    <g key={`${cx}-${cy}`}>
      <circle cx={cx} cy={cy} r="15" className={accent ? "fill-accent/15 stroke-accent" : "fill-surface stroke-foreground"} strokeWidth="2" />
      <circle cx={cx} cy={cy} r="5" className={accent ? "fill-accent" : "fill-foreground"} />
      <text x={cx} y={cy + 30} fontSize="9.5" fontWeight="600" textAnchor="middle" className="fill-foreground">
        {label}
      </text>
      <text x={cx} y={cy + 42} fontSize="8.5" textAnchor="middle" className="fill-muted">
        {sub}
      </text>
    </g>
  );
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Schematic of the input jacks: the Fluke 15B+ has four, a 10 A jack behind an 11 A fuse, a mA and µA jack behind a 440 mA fuse, COM and a volts-ohms jack; the Fluke 101 has only COM and a volts-ohms-hertz jack, so it has no current path"
    >
      <rect x="6" y="6" width="210" height="110" rx="10" className="fill-surface stroke-border" strokeWidth="1.2" />
      <text x="16" y="24" fontSize="10.5" fontWeight="700" className="fill-foreground">Fluke 15B+: four jacks</text>
      {jack(40, 52, "A", "11 A fuse", true)}
      {jack(88, 52, "mA µA", "440 mA fuse", true)}
      {jack(136, 52, "COM", "common", false)}
      {jack(184, 52, "V Ω", "volts, ohms", false)}
      <rect x="226" y="6" width="108" height="110" rx="10" className="fill-surface stroke-border" strokeWidth="1.2" />
      <text x="236" y="24" fontSize="10.5" fontWeight="700" className="fill-foreground">Fluke 101: two</text>
      {jack(254, 52, "COM", "common", false)}
      {jack(304, 52, "V Ω Hz", "no current", false)}
      <text x="6" y="140" fontSize="9.5" className="fill-foreground">
        Shaded jacks carry current through the meter and are protected by a fuse.
      </text>
      <text x="6" y="156" fontSize="9.5" className="fill-foreground">
        With no current jack, the 101 has no fuse to blow and no amps function.
      </text>
      <text x="6" y="180" fontSize="8.5" className="fill-muted">
        Schematic only: jack order and spacing are not the real panel layout.
      </text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 15B+ vs Fluke 101",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For a student, pick by the course. The Fluke 15B+ suits DC circuits and physics labs, because Ohm's-law and Kirchhoff experiments need current, and it reads from microamps to 10A. The Fluke 101 suits digital and signals courses, because it reads frequency and duty cycle, which the 15B+ cannot, and it fits in a pencil case at 160 g. Each meter is missing exactly what the other has.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 15B+")!,
    imageAlt: "Fluke 15B+ digital multimeter, front view",
    chooseIf: [
      "Your lab sheets ask you to measure branch currents and check Kirchhoff's current law",
      "You are a physics or electrical-technology student measuring current in series circuits",
      "You want a meter sold by Fluke US, rather than an import, for a school purchase order",
      "You want the backlit display for dim lab benches",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 101")!,
    imageAlt: "Fluke 101 compact digital multimeter, front view",
    chooseIf: [
      "Your course builds 555 timers, oscillators and PWM circuits, where frequency and duty cycle are the result",
      "You carry the meter between classes every day and want 160 g and 27 mm thick",
      "You want a meter Fluke drop-tests at 1 m, for a backpack life",
    ],
  },
  extraSpecs: [
    { label: "Current", a: "µA, mA and A ranges to 10A AC/DC", b: "None" },
    { label: "Frequency / duty cycle", a: "No / No", b: "To 100 kHz / 0.1–99.9%" },
    { label: "Display", a: "4,000 counts, backlit", b: "6,000 counts" },
    { label: "Max voltage", a: "1000V AC/DC", b: "600V AC/DC" },
    { label: "Capacitance", a: "Up to 1,000 µF", b: "Fluke sources conflict: 100 µF or 1,000 µF" },
    { label: "Diode / continuity", a: "Yes / Yes", b: "Yes / Yes" },
    { label: "Size / weight", a: "183 × 91 × 49.5 mm, 455 g", b: "130 × 65 × 27 mm, 160 g" },
    { label: "Battery", a: "2 × AA, 500 h minimum", b: "2 × AAA, 200 h minimum" },
    { label: "Warranty", a: "1 year (users manual)", b: "1 year" },
    { label: "Sold by Fluke US", a: "Yes", b: "No (third-party import on Amazon)" },
  ],
  differences: [
    "Current: the 15B+ has 400.0 µA, 4000 µA, 40.00 mA, 400.0 mA, 4.000 A and 10.00 A ranges; the 101 has two jacks and measures no current.",
    "Frequency: the 101 reads 10 Hz to 100 kHz and duty cycle to 0.1% resolution; Fluke lists neither function for the 15B+.",
    "Display: 6,000 counts on the 101, so 5 V logic levels keep a millivolt digit; 4,000 counts with a backlight on the 15B+.",
    "Identical: ±(0.5% + 3) DC volts, resistance from 400.0 Ω to 40.00 MΩ, diode test, continuity and a one-year warranty.",
    "Capacitance: the 15B+ reads 40 nF to 1,000 µF; Fluke's 101 documents disagree on whether its top is 100 µF or 1,000 µF.",
    "Size: the 101 weighs 160 g in a 130 × 65 × 27 mm case; the 15B+ weighs 455 g at 183 × 91 × 49.5 mm.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Match the meter to your syllabus</h2>
        <p className="text-muted leading-7 mb-4">
          Introductory electronics courses usually run in two halves: DC circuit analysis first, then signals,
          timing and digital logic. The 15B+ covers the first half completely and the second only partly. The 101 is
          the reverse. Here is how common lab exercises fall.
        </p>
        <DataTable
          head={["Lab exercise", "What you measure", "Fluke 15B+", "Fluke 101"]}
          rows={[
            ["Ohm's law with resistors", "V, I and R", "All three", "V and R; I only indirectly"],
            ["Series and parallel networks", "Branch currents", "Yes", "No"],
            ["Kirchhoff's current law", "Currents into a node", "Yes", "No"],
            ["Diode forward voltage", "Diode test", "Yes, 2.000 V range", "Yes"],
            ["RC time constant parts check", "Capacitance", "Yes, to 1,000 µF", "Yes, range caveat above 100 µF"],
            ["555 timer astable", "Frequency and duty cycle", "No", "Yes"],
            ["PWM motor or LED dimmer", "Duty cycle", "No", "Yes"],
          ]}
        />
        <Figure caption={<>Input jacks and fuses, schematic: the 101&apos;s two jacks leave no route for current.</>}>
          <InputJacksDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Lab 1: Ohm&apos;s law, measured directly and indirectly</h2>
        <p className="text-muted leading-7 mb-4">
          Put an illustrative 1 kΩ resistor across a 5.00 V supply and Ohm&apos;s law predicts 5.00 mA. With the 15B+
          you open the circuit, plug the red lead into the mA jack and read it on the 40.00 mA range: ±(1.5% of 5.00
          mA + 3 counts) is 0.075 + 0.03, about ±0.11 mA.
        </p>
        <p className="text-muted leading-7 mb-4">
          The 101 can&apos;t do that, but there is a standard workaround: put a known resistor in series and measure the
          voltage across it. With an illustrative 100 Ω, 1% resistor, 5 mA produces 0.500 V. The 101 reads that on its
          6.000 V range with ±(0.5% + 3), about ±0.0055 V or 1.1%; add the resistor&apos;s 1% and the inferred current is
          good to about ±2.1%.
        </p>
        <Figure
          caption={
            <>
              Worked arithmetic, not a measurement: the uncertainty on an illustrative 5 mA current, in mA, read directly
              by the 15B+ or inferred by the 101 from a 100 Ω, 1% series resistor.
            </>
          }
        >
          <BarChart
            items={[
              { label: "15B+ direct, 40.00 mA range", value: 0.105, display: "±0.11 mA", highlight: true },
              { label: "101 via 100 Ω resistor", value: 0.105, display: "±0.11 mA" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The numbers tie, but the method doesn&apos;t. The added 100 Ω changes the circuit: with 1.1 kΩ in total, the
          current falls to about 4.55 mA. Every inferred reading needs that correction, and for a Kirchhoff lab with
          five branches you would need five extra resistors. That is why a DC circuits course points to the 15B+.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Lab 2: a 555 timer, where the 101 wins</h2>
        <p className="text-muted leading-7 mb-4">
          The classic astable 555 sets its frequency with two resistors and a capacitor: f ≈ 1.44 ÷ ((R1 + 2·R2) × C),
          and the high time fraction is (R1 + R2) ÷ (R1 + 2·R2). With illustrative values of R1 = 1 kΩ, R2 = 10 kΩ and
          C = 1 µF, that predicts about 68.6 Hz at 52.4% duty.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>Before building, measure both resistors and the capacitor. Either meter can do this; a 1 µF part is well inside both capacitance ranges.</li>
          <li>Recalculate the expected frequency from the measured values, not the printed ones.</li>
          <li>Power the circuit and put the 101 on the output pin, set to frequency. Compare with your prediction.</li>
          <li>Switch to duty cycle and compare with the predicted 52.4%. The 101 resolves duty to 0.1%.</li>
          <li>Change C and repeat. Keep the frequency above 10 Hz, the bottom of the 101&apos;s frequency range.</li>
        </ol>
        <p className="text-muted leading-7">
          On the 15B+ you can complete step 1 and confirm the supply voltage, but steps 3 and 4 are the whole point of
          the lab, and Fluke lists frequency and duty cycle as unavailable on it.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Logic levels, backpacks and buying through a school</h2>
        <p className="text-muted leading-7 mb-4">
          On digital circuits, the 101&apos;s 6,000 counts keep a 5 V rail on its 6.000 V range with 1 mV steps, where the
          15B+ moves up to its 40.00 V range and 10 mV steps. At 3.3 V both are on a 1 mV range. That helps when you
          compare a logic-high level with a datasheet threshold.
        </p>
        <p className="text-muted leading-7 mb-4">
          Portability is the 101&apos;s other strength. At 160 g it weighs about a third as much as the 15B+, and Fluke
          drop-tests it at 1 m at −10 °C; the 15B+&apos;s spec tab gives no drop rating. The 15B+ answers with a backlight,
          AA cells rated for at least 500 hours, and Fluke US distribution. For a school purchase order, note that the 101 reaches the US only as a
          third-party import.
        </p>
        <KeyIdea title="If your program covers both halves">
          A meter that does current and frequency avoids the compromise. The Fluke 17B+ adds frequency, duty cycle and
          temperature to the 15B+&apos;s case; see{" "}
          <Link href="/multimeters/fluke-17b-plus-vs-fluke-15b-plus" className={link}>
            Fluke 17B+ vs 15B+
          </Link>
          . In a pocket body, the Fluke 107 adds 4 A and 10 A ranges to the 101&apos;s functions; see{" "}
          <Link href="/multimeters/fluke-107-vs-fluke-101" className={link}>
            Fluke 107 vs 101
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 15B+ vs 101 for students: which should you buy?</h2>
        <DataTable
          head={["Student", "Better fit", "Deciding spec"]}
          rows={[
            ["First-year DC circuits course", "Fluke 15B+", "Six current ranges from 400.0 µA"],
            ["Physics lab with series current readings", "Fluke 15B+", "Direct mA readings, no shunt maths"],
            ["Digital electronics and 555 timer labs", "Fluke 101", "Frequency to 100 kHz and duty cycle"],
            ["Robotics club with PWM motor drivers", "Fluke 101", "Duty cycle at 0.1% resolution"],
            ["Electrical-trades pre-apprentice", "Fluke 15B+", "Current ranges and a 1000 V reading (CAT II)"],
            ["Carries the meter all day", "Fluke 101", "160 g, 1 m drop test"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For more first-meter options, see our{" "}
          <Link href="/multimeters/best-multimeter-for-beginners" className={link}>
            best multimeter for beginners
          </Link>
          . The{" "}
          <Link href="/multimeters/fluke-15b-plus-review" className={link}>
            Fluke 15B+ review
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/fluke-101-review" className={link}>
            Fluke 101 review
          </Link>{" "}
          cover each meter in full.
        </p>
      </section>

      <Callout title="Safety: lab benches versus wall outlets">
        Student lab work at 5 V to 15 V carries little shock risk, but the meter habits you build there carry over to
        mains. Return the red lead to the V/Ω jack after every current reading on the 15B+, because a lead left in the
        mA jack across a supply opens the 440 mA fuse. Both meters are CAT III 600V; measure mains only under your
        instructor&apos;s supervision.
      </Callout>
    </>
  ),
  bottomLine:
    "For a DC circuits or physics course, buy the 15B+: direct current readings from microamps to 10A save you from shunt arithmetic in every lab. For a digital or signals course, the 101's frequency and duty-cycle functions and 160 g body make it the better tool, provided you accept a US import listing and plan around its lack of current ranges.",
  faqs: [
    {
      question: "Is the Fluke 15B+ or 101 better for an engineering student?",
      answer:
        "It depends on the course. Circuit analysis labs revolve around current, which only the 15B+ can measure. Digital, timing and signals labs revolve around frequency and duty cycle, which only the 101 can read. If you can afford one meter that does both, the 17B+ or the 107 covers more of a full degree.",
    },
    {
      question: "Can I measure current with the Fluke 101 using a resistor?",
      answer:
        "Yes, indirectly. Place a known resistor in series, read the voltage across it and divide by the resistance. With a 1% resistor and a reading of several hundred millivolts, the result can be good to about 2%. Remember that the extra resistor reduces the circuit's current, so account for it in your calculations.",
    },
    {
      question: "Can the Fluke 15B+ measure a 555 timer's output frequency?",
      answer:
        "No. Fluke's 15B+/17B+ datasheet lists frequency and duty cycle as unavailable on the 15B+. It can check the timer's resistors, capacitor and supply voltage, but not the output. The Fluke 101 reads frequency from 10 Hz to 100 kHz and duty cycle, which is what a 555 lab asks for.",
    },
    {
      question: "Which meter survives a student backpack better?",
      answer:
        "On paper, the 101. Fluke drop-tests it at 1 m at −10 °C, and at 130 × 65 × 27 mm it fits a pencil case. The 15B+'s spec tab gives no drop rating, though it shares the 17B+'s full-size case. Both are IP 40, so neither is protected against spilled drinks.",
    },
    {
      question: "Will lab current experiments blow the Fluke 15B+'s fuse?",
      answer:
        "Not if you stay within the range. The µA and mA jack is fused at 440 mA, so typical lab currents of a few milliamps are no problem. The fuse opens if you connect that jack straight across a power supply or exceed about 400 mA. For unknown currents, start on the 10.00 A range and work down.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 15B+ review", href: "/multimeters/fluke-15b-plus-review" },
    { label: "Fluke 101 review", href: "/multimeters/fluke-101-review" },
    { label: "Fluke 107 vs Fluke 101", href: "/multimeters/fluke-107-vs-fluke-101" },
    { label: "Fluke 17B+ vs Fluke 15B+", href: "/multimeters/fluke-17b-plus-vs-fluke-15b-plus" },
    { label: "Fluke 15B+ vs Fluke 107", href: "/multimeters/fluke-15b-plus-vs-fluke-107" },
    { label: "Best multimeter for beginners", href: "/multimeters/best-multimeter-for-beginners" },
  ],
};

export default function Fluke15BPlusVsFluke101Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
