// Specs per Fluke, checked 2026-10-27:
// - Fluke 1587 FC product page and spec tab: https://www.fluke.com/en-us/product/electrical-testing/insulation-testers/fluke-1587-fc
//   Insulation test 50/100/250/500/1000 V (+20%/-0%); ranges 0.01-50.0 MΩ (50 V), 0.01-100 MΩ (100 V),
//   0.1-250 MΩ (250 V), 0.1-500 MΩ (500 V), 0.1-600 MΩ plus 0.6-2.0 GΩ (1000 V); 1 mA test current at 50 kΩ, 100 kΩ,
//   250 kΩ, 500 kΩ and 1 MΩ respectively; accuracy ±(3% + 5) at 50/100 V, ±(1.5% + 5) at 250-1000 V,
//   ±(10% + 3) for 0.6-2.0 GΩ; short-circuit current 1 mA nominal; auto discharge <0.5 s for C = 1 µF or less;
//   max capacitive load 1 µF; "Inhibit test if terminal voltage > 30 V prior to initialization of test"; PI/DAR
//   timed ratio tests with TrendIt graphs over Fluke Connect, app memory and temperature compensation; remote probe.
//   Meter: DC V 6 V to 1000 V ±(0.09% + 2), 10 MΩ input; DC mV 600 mV ±(0.1% + 1); AC V ±(1% + 3) 50-60 Hz,
//   ±(2% + 3) to 5 kHz; low-pass filter; current 60 mA and 400 mA AC/DC only (DC ±(0.2% + 2), AC ±(1.5% + 2)),
//   600 mA for 2 min max overload, 0.44 A 1000 V fuse; resistance 600 Ω-6 MΩ ±(0.9% + 2), 50 MΩ ±(1.5% + 3);
//   capacitance to 9999 µF ±(1.2% + 2); frequency to 99.99 kHz ±(0.1% + 1); temperature -40 to 537 °C ±(1% + 10)
//   with K-type thermocouple included; continuity tone below about 25 Ω; CAT IV 600V / CAT III 1000V; IP40
//   (non-operating); 4 x AA, at least 1000 insulation tests; 550 g; 5.0 x 10.0 x 20.3 cm; operating -20 to 55 °C;
//   three-year warranty. Included-items list says soft case, feature text says hard case (conflict stated on page).
// - Fluke 1587 FC/1577 technical data (6000-count display):
//   https://media.fluke.com/ad0b1bcb-5f5e-431c-9a0f-b10600757414_original%20file.pdf
// - Amazon listing B017OVC2UI (bare 1587 FC): item weight 1645 g conflicts with Fluke's 550 g; we use Fluke.
// - Fluke 87V product page and spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-87v
//   DC V ±(0.05% + 1); AC V ±(0.7% + 2) True RMS, low-pass filter (3 dB at 1 kHz); 10 A (20 A for 30 s), DC A
//   ±(0.2% + 2), 0.01 µA DC resolution; resistance ±(0.2% + 1) to 50 MΩ; capacitance to 9,999 µF; frequency to
//   200 kHz ±(0.005% + 1); temperature -200 to 1090 °C excl. probe (80BK included); 6000 counts, 19,999 hi-res;
//   250 µs peak capture; CAT IV 600V / CAT III 1000V; IP30; 355 g (624 g with holster); 9V, ~400 h; lifetime
//   warranty. No insulation test function.
// PI (10-minute ÷ 1-minute reading) and DAR (60-second ÷ 30-second reading) definitions and the "PI of 2.0 or more"
// guideline (commonly cited from IEEE 43 for most motor insulation classes) are standard engineering values, hedged.
// Fluke 87V Pick (best-multimeters): 32-segment analog bar graph; hands-on tested by the owner (no test findings
// are published on this page). Fluke 1587 FC Pick (multimeter-catalog): rating 4.6, desk research.
// Uncertainty figures in the 24 V example are arithmetic from the published ±(% of reading + counts) specs, assuming
// both 6,000-count meters autorange to a 60.00 V range (0.01 V per count); labeled illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, FlowDiagram, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-1587-fc-vs-fluke-87v";

const all = getAllPicks("multimeters");

export const metadata = buildMetadata({
  title: "Fluke 1587 FC vs 87V: Which Tester Do You Need?",
  description:
    "Fluke 1587 FC vs Fluke 87V for motor and drive work: which to buy first, what each does on a live and a locked-out motor, and where the 87V's precision shows.",
  image: all.find((p) => p.name === "Fluke 1587 FC")!.image,
  path: "/multimeters/fluke-1587-fc-vs-fluke-87v",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 1587 FC vs Fluke 87V: Which Tester Do You Need?",
  path,
  published: "2026-10-27",
  updated: "2026-12-11",
  intro:
    "If you troubleshoot motors and drives while they run, buy the Fluke 87V first: tighter accuracy, a 10 A input, 250 µs peak capture and 200 kHz frequency cover the live half of the job. If your work is proving a motor or cable fit to energize, buy the Fluke 1587 FC first: it adds a 50–1000 V insulation test with PI/DAR that no ordinary meter can stand in for, at the cost of having no 10 A jack. Plenty of maintenance techs end up carrying both, because each one covers the half of a motor call the other can't.",
  a: {
    pick: all.find((p) => p.name === "Fluke 1587 FC")!,
    imageAlt: "Fluke 1587 FC insulation multimeter with its insulation test button and rotary dial, front view",
    chooseIf: [
      "Your shop rewinds or overhauls motors and signs them off with a megohm reading",
      "You commission new feeders and want a 500 V or 1000 V test on record before first energization",
      "You want PI/DAR results saved to Fluke Connect so this year's test sits beside last year's",
      "Running current on your jobs is read with a clamp anyway, so the missing 10 A jack doesn't hurt",
    ],
  },
  b: {
    pick: all.find((p) => p.name === "Fluke 87V")!,
    reviewHref: "/multimeters/fluke-87v-review",
    imageAlt: "Fluke 87V True RMS industrial digital multimeter, front view",
    chooseIf: [
      "You chase nuisance trips and dropouts, where 250 µs peak capture catches what a normal reading misses",
      "You read small-motor or control-transformer current in series, up to 10 A (20 A for 30 s)",
      "You set up controls where ±(0.05% + 1) DC accuracy and a 19,999-count mode matter",
      "Someone else on the crew owns the megger, so you only need the live-circuit tool",
    ],
  },
  extraSpecs: [
    { label: "Insulation test", a: "50, 100, 250, 500, 1000 V; 0.01 MΩ to 2 GΩ", b: "No" },
    { label: "PI / DAR", a: "Yes, timed ratio tests", b: "No" },
    { label: "Live-circuit protection on IR test", a: "Won't start if > 30 V on the terminals", b: "Not applicable" },
    { label: "Wireless logging", a: "Fluke Connect: app memory, TrendIt graphs", b: "None" },
    { label: "DC volts accuracy", a: "±(0.09% + 2), 6 V to 1000 V", b: "±(0.05% + 1)" },
    { label: "AC volts accuracy", a: "±(1% + 3) at 50–60 Hz", b: "±(0.7% + 2)" },
    { label: "Current", a: "60 mA and 400 mA only; no 10 A input", b: "To 10 A (20 A for 30 s); 0.01 µA DC resolution" },
    { label: "Resistance", a: "To 50 MΩ, ±(0.9% + 2) to 6 MΩ", b: "To 50 MΩ, ±(0.2% + 1)" },
    { label: "Frequency", a: "To 99.99 kHz", b: "To 200 kHz" },
    { label: "Peak capture", a: "Not listed", b: "250 µs" },
    { label: "Temperature", a: "-40 to 537 °C (K-type included)", b: "-200 to 1090 °C, excl. probe (80BK included)" },
    { label: "Display", a: "6,000 counts", b: "6,000 counts; 19,999 hi-res" },
    { label: "IP rating", a: "IP40 (non-operating)", b: "IP30" },
    { label: "Weight", a: "550 g (Amazon lists 1645 g)", b: "355 g (624 g with holster)" },
    { label: "Battery", a: "4 × AA; at least 1000 insulation tests", b: "9V, ~400 h" },
    { label: "Case", a: "Fluke says both soft case and hard case", b: "Holster with tilt-leg" },
    { label: "Warranty", a: "3 years", b: "Lifetime" },
  ],
  differences: [
    "Only the 1587 FC can test insulation: it applies 50, 100, 250, 500 or 1000 V DC and reads up to 2 GΩ. The 87V's ohms range stops at 50 MΩ and runs at a low test voltage.",
    "Current is the 87V's territory: 10 A continuous, 20 A for 30 seconds and 0.01 µA DC resolution, against the 1587 FC's 60 mA and 400 mA ranges behind a 0.44 A fuse.",
    "DC volts: ±(0.05% + 1) on the 87V against ±(0.09% + 2) on the 1587 FC. AC volts at 50–60 Hz: ±(0.7% + 2) against ±(1% + 3).",
    "Intermittents: the 87V lists 250 µs peak capture and a 19,999-count hi-res mode; Fluke lists neither for the 1587 FC.",
    "Records: the 1587 FC saves readings and PI/DAR trends to the Fluke Connect app; the 87V has no logging or wireless link.",
    "Identical where it counts for drives: both are CAT IV 600V / CAT III 1000V, both have a low-pass filter, and both read capacitance to 9,999 µF.",
    "Ownership: a lifetime warranty and 355 g for the 87V; three years and 550 g for the 1587 FC.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">One motor call, two halves</h2>
        <p className="text-muted leading-7 mb-4">
          Take a common call: a conveyor motor on a VFD keeps tripping. The work splits cleanly at the moment you
          lock out the disconnect. Before that point every check is on live equipment, and that&apos;s where the 87V
          earns its place. After it, the question becomes whether the winding and feeder insulation can take
          voltage again, and only the 1587 FC can answer it.
        </p>
        <FlowDiagram
          steps={[
            { label: "Live: drive output", sub: "Low-pass filter on either meter" },
            { label: "Live: catch the dropout", sub: "87V peak capture, 250 µs" },
            { label: "Lock out, prove dead", sub: "Disconnect open, tagged" },
            { label: "Dead: megohm test", sub: "1587 FC at 500 V, winding to frame" },
            { label: "Record and compare", sub: "1587 FC to Fluke Connect" },
          ]}
        />
        <DataTable
          head={["Step on the call", "Fluke 87V", "Fluke 1587 FC"]}
          rows={[
            ["Read drive output voltage", "Yes, low-pass filter (3 dB at 1 kHz)", "Yes, low-pass filter"],
            ["Catch a brief voltage sag or spike", "250 µs peak capture", "Not listed"],
            ["Check the control transformer's load current", "Up to 10 A in series", "Only up to 400 mA"],
            ["Test winding-to-frame insulation", "No: 50 MΩ ohms at low voltage", "500 V or 1000 V, to 2 GΩ"],
            ["Run a PI or DAR ratio", "No", "Yes, timed by the meter"],
            ["Save the result for next year", "Write it down", "Fluke Connect, TrendIt graphs"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Neither meter reads a large motor&apos;s running current in series; that job belongs to a clamp. Our{" "}
          <Link href="/multimeters/clamp-meter-buying-guide" className={link}>
            clamp meter buying guide
          </Link>{" "}
          covers the options that pair with either tool.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the 87V&apos;s tighter specs show up</h2>
        <p className="text-muted leading-7 mb-4">
          Both meters are 6,000-count True RMS instruments, so on the face of it they look alike. The accuracy
          specs tell them apart. Take an illustrative 24.00 V DC control supply, read on a 60.00 V range where
          one count is 0.01 V:
        </p>
        <ul className="list-disc pl-6 text-muted leading-7 mb-4 space-y-1">
          <li>87V: 0.05% of 24.00 V is 0.012 V, plus 1 count (0.01 V), for a worst case of about ±0.022 V.</li>
          <li>1587 FC: 0.09% of 24.00 V is 0.0216 V, plus 2 counts (0.02 V), for about ±0.042 V.</li>
        </ul>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Worst-case uncertainty on an illustrative 24.00 V reading, worked from each spec sheet. Smaller is tighter.</>}>
            <BarChart
              items={[
                { label: "Fluke 87V", value: 22, display: "±0.022 V", highlight: true },
                { label: "Fluke 1587 FC", value: 42, display: "±0.042 V" },
              ]}
            />
          </Figure>
          <Figure caption={<>Highest resistance each tool will show, log scale. The 1587 FC&apos;s figure is at its 1000 V test level.</>}>
            <BarChart
              log
              items={[
                { label: "87V ohms function", value: 50, display: "50 MΩ" },
                { label: "1587 FC at 500 V", value: 500, display: "500 MΩ" },
                { label: "1587 FC at 1000 V", value: 2000, display: "2 GΩ", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Is ±0.04 V a problem on a 24 V supply? Rarely. It matters more on the jobs the 87V was built for: trimming
          a setpoint, logging a slow drift with the 19,999-count mode, or checking a sensor whose output tolerance is
          a fraction of a percent. Frequency follows the same pattern, ±(0.005% + 1) to 200 kHz on the 87V against
          ±(0.1% + 1) to 99.99 kHz. For a 60 Hz drive output either is far more than enough. The 87V is our
          hands-on tested pick; its full write-up is in the{" "}
          <Link href="/multimeters/fluke-87v-review" className={link}>
            Fluke 87V review
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What the 1587 FC adds that the 87V can&apos;t fake</h2>
        <p className="text-muted leading-7 mb-4">
          The second chart is the whole argument. An 87V reading &quot;OL&quot; on a winding tells you nothing beyond
          50 MΩ at a few volts. The 1587 FC pushes a real test voltage through the insulation: Ohm&apos;s law says
          500 V across 500 MΩ drives just 1 µA, and the meter turns that tiny current into a megohm figure. It
          also refuses to start if it sees more than 30 V on its terminals and discharges the circuit afterward,
          which Fluke quotes as under 0.5 s for 1 µF or less.
        </p>
        <p className="text-muted leading-7 mb-4">
          The timed ratio tests are what make the 1587 FC a maintenance tool rather than a go/no-go checker. We
          explain how PI and DAR work, and the IEEE 43 guideline behind them, in the{" "}
          <Link href="/multimeters/fluke-1587-fc-vs-fluke-179" className={link}>
            Fluke 1587 FC vs Fluke 179
          </Link>{" "}
          comparison and the{" "}
          <Link href="/multimeters/fluke-1587-fc-review" className={link}>
            Fluke 1587 FC review
          </Link>
          , so we won&apos;t repeat it here. For this pair, the practical point is simple: if nobody on your crew can
          run a 500 V test and file the result, the 87V can&apos;t fill that gap, however good it is.
        </p>
        <KeyIdea title="Two listing conflicts to know about">
          Fluke&apos;s 1587 FC page names a soft case in the box list and a hard case in its feature text, and Amazon
          lists the bare meter at 1645 g where Fluke says 550 g. We use Fluke&apos;s weight. Check the exact listing
          before you count on a hard case.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">If you can only buy one this year</h2>
        <p className="text-muted leading-7 mb-4">
          <strong>Industrial maintenance electrician on drives and controls:</strong> the 87V. Most of your faults
          show up with power on, peak capture catches intermittent sags, and the lifetime warranty suits a tool that
          lives in the bag every day. Borrow or rent a megger for the occasional insulation check.
        </p>
        <p className="text-muted leading-7 mb-4">
          <strong>Motor repair or rewind shop:</strong> the 1587 FC. Every motor that leaves the shop needs an
          insulation result, and saving PI/DAR runs to Fluke Connect gives you a record per job. The 400 mA current
          ceiling barely matters on a test bench where motors are run up on a clamp.
        </p>
        <p className="text-muted leading-7 mb-4">
          <strong>Electrical contractor commissioning new runs:</strong> the 1587 FC, for the 500 V or 1000 V test on
          each new feeder before it&apos;s energized, with everyday volts and continuity on the same tool.
        </p>
        <p className="text-muted leading-7">
          <strong>Apprentice building a first professional kit:</strong> the 87V, then a clamp. Insulation testing is
          usually a supervised task on your first jobs, and the 87V will still be your main meter in ten years.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 1587 FC or 87V: which should you buy?</h2>
        <DataTable
          head={["If your week looks like", "Buy first", "Spec that settles it"]}
          rows={[
            ["Nuisance trips on drive-fed motors", "Fluke 87V", "250 µs peak capture and low-pass filter"],
            ["Signing off rewound motors", "Fluke 1587 FC", "500/1000 V insulation test and PI/DAR"],
            ["Energizing new feeders after install", "Fluke 1587 FC", "Insulation test to 2 GΩ before first power"],
            ["Small-motor and transformer current", "Fluke 87V", "10 A input; the 1587 FC stops at 400 mA"],
            ["Calibrating controls and sensors", "Fluke 87V", "±(0.05% + 1) DC and 19,999-count mode"],
            ["Yearly PM with trend records", "Fluke 1587 FC", "Fluke Connect saves each test"],
            ["A meter for the next decade", "Fluke 87V", "Lifetime warranty vs 3 years"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If the 87V&apos;s live-circuit role is what you need but the bag gets wet, look at{" "}
          <Link href="/multimeters/fluke-1587-fc-vs-fluke-87v-max" className={link}>
            Fluke 1587 FC vs 87V MAX
          </Link>
          . If you want logging without the insulation tester, see{" "}
          <Link href="/multimeters/fluke-87v-vs-fluke-289" className={link}>
            Fluke 87V vs Fluke 289
          </Link>
          , and for a megohm meter without the app, the{" "}
          <Link href="/multimeters/fluke-1577-vs-fluke-87v" className={link}>
            Fluke 1577 vs 87V
          </Link>{" "}
          comparison.
        </p>
      </section>

      <Callout title="Two tools, two different hazards">
        With the 87V you are measuring someone else&apos;s energy: a drive&apos;s DC bus and output can bite even with the
        motor stopped, so stay within its CAT IV 600V / CAT III 1000V rating and use rated leads. With the 1587 FC you
        create the hazard yourself, up to 1000 V DC, and it can destroy a VFD if the drive is still connected. Lock
        out, prove dead, lift the motor leads from the drive before you press the test button, and confirm zero volts
        once the test ends. Service-entrance or utility equipment is a job for a qualified electrician.
      </Callout>
    </>
  ),
  bottomLine:
    "The 87V is the better first buy for anyone whose faults appear with the power on: tighter accuracy, a 10 A input, peak capture and a lifetime warranty. The 1587 FC is the better first buy for anyone who must prove insulation before energizing, because no multimeter can substitute for its 500 V and 1000 V tests. For motor work, owning both is the honest answer.",
  faqs: [
    {
      question: "Should I buy the Fluke 1587 FC or the 87V first?",
      answer:
        "Buy for the half of the job you do most. If your faults show up on running equipment, the 87V's peak capture, 10 A input and tighter accuracy pay off daily. If you sign off motors or new cable runs, the 1587 FC's insulation test is the tool you can't borrow from a multimeter. Many motor technicians end up owning both.",
    },
    {
      question: "Can the Fluke 1587 FC measure VFD output voltage like the 87V?",
      answer:
        "Yes. Fluke lists a low-pass filter on both meters, which strips the drive's switching noise so the reading tracks the fundamental voltage the motor sees. The 87V's filter is specified at 3 dB at 1 kHz. Its AC accuracy is also tighter, ±(0.7% + 2) against ±(1% + 3) at 50–60 Hz, but for a drive check both will do the job.",
    },
    {
      question: "Will an insulation test damage a variable-frequency drive?",
      answer:
        "It can. A 500 V or 1000 V test voltage applied to a drive's output terminals can damage its power electronics, which is why the motor leads are lifted from the drive before testing the motor and cable. The 1587 FC won't start if it sees over 30 V, but that guards against live circuits, not connected electronics.",
    },
    {
      question: "Which has better battery life, the 1587 FC or the 87V?",
      answer:
        "They're rated differently. Fluke quotes about 400 hours from the 87V's single 9V battery, and at least 1000 insulation tests from the 1587 FC's four AA cells. Fluke doesn't publish a meter-mode hour figure for the 1587 FC, so the two ratings can't be compared directly.",
    },
    {
      question: "Why is the Fluke 1587 FC heavier than the 87V?",
      answer:
        "It carries the insulation tester's high-voltage source and four AA cells. Fluke lists 550 g for the 1587 FC against 355 g for the bare 87V, or 624 g with the 87V's holster. Amazon's listing gives the 1587 FC 1645 g, which conflicts with Fluke; we use Fluke's figure, the maker's own specification.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 87V review", href: "/multimeters/fluke-87v-review" },
    { label: "Fluke 1587 FC review", href: "/multimeters/fluke-1587-fc-review" },
    { label: "Fluke 1587 FC vs Fluke 179", href: "/multimeters/fluke-1587-fc-vs-fluke-179" },
    { label: "Fluke 87V vs Fluke 87V MAX", href: "/multimeters/fluke-87v-vs-fluke-87v-max" },
    { label: "How to check a motor winding for a short", href: "/multimeters/how-to-check-a-motor-winding-for-a-short-with-a-multimeter" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
  ],
};

export default function Fluke1587FcVsFluke87vPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
