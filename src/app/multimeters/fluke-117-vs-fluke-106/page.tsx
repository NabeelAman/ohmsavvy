// Specs per Fluke, checked 2026-10-26:
// - Fluke 117: product page https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117 and the
//   114/115/116/117 datasheet (https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf):
//   True RMS; DC V ±(0.5% + 2); AC V ±(1.0% + 3) at 45-500 Hz; input >10 MΩ DC, >5 MΩ AC; AutoVolt LoZ about 3 kΩ,
//   ±(2.0% + 3); VoltAlert NCV; 6.000 A and 10.00 A ±(1.5% + 3); resistance 600.0 Ω to 40.00 MΩ ±(0.9% + 1); capacitance
//   1 nF to 9,999 µF ±(1.9% + 2); frequency to 50 kHz; 6,000 counts, 4 updates/s, 33-segment bar graph; Min/Max/Avg;
//   continuity beeps below 20 Ω; one 9V, 400 h typical; 167 × 84 × 46 mm; 550 g; CAT III 600V; 3-year warranty.
// - Fluke 106: product page https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-106
//   DC V 6.000/60.00/600.0 V ±(0.5% + 3); AC V (40-500 Hz) ±(1.0% + 3); AC mV 600.0 mV ±(3.0% + 3); DC and AC (40-200 Hz)
//   current 4.000 A / 10.00 A ±(1.5% + 3); resistance 400.0 Ω to 40.00 MΩ, ±(0.5% + 2) on 4 kΩ to 4 MΩ; capacitance
//   50.00 nF to 1000 µF; 6000 counts, 3 updates/s; 2 × AAA, 200 h minimum; 142 × 69 × 28 mm; 200 g; IP 40; CAT III 600V;
//   positioned for work "where true-rms accuracy isn't needed". The current US page doesn't state the warranty; the
//   Pick note (Fluke 106/107 users manual) lists no diode test, frequency or duty cycle on the 106.
// Waveform arithmetic (form factor 1.11, triangle-wave RMS) uses standard textbook values, not Fluke figures.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-117-vs-fluke-106";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke 106",
  description:
    "Fluke 117 vs Fluke 106: True RMS with NCV, AutoVolt and LoZ for electricians, against Fluke's lightest budget pocket meter. Specs, charts and a verdict.",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-fluke-106",
});

const link = "text-accent hover:underline";

/** Both meters drawn to the same scale from Fluke's published dimensions, front and side views. */
function ScaleOutlineDiagram() {
  const s = 0.62; // px per mm
  const meters = [
    { name: "Fluke 117", h: 167, w: 84, d: 46, g: "550 g", x: 20, fill: "fill-[#f0b429]/30" },
    { name: "Fluke 106", h: 142, w: 69, d: 28, g: "200 g", x: 185, fill: "fill-[#f0b429]/15" },
  ];
  const base = 130;
  return (
    <svg
      viewBox="0 0 340 175"
      className="w-full h-auto"
      role="img"
      aria-label="Scale drawing from Fluke's dimensions: the Fluke 117 is 167 by 84 by 46 millimeters and 550 grams, the Fluke 106 is 142 by 69 by 28 millimeters and 200 grams, so the 106 is shorter, narrower and only about 60 percent as thick"
    >
      {meters.map((m) => (
        <g key={m.name}>
          <text x={m.x} y="14" fontSize="10" fontWeight="700" className="fill-foreground">
            {m.name}
          </text>
          <rect x={m.x} y={base - m.h * s + 10} width={m.w * s} height={m.h * s} rx="7" className={`${m.fill} stroke-foreground`} strokeWidth="1.3" />
          <rect x={m.x + m.w * s + 12} y={base - m.h * s + 10} width={m.d * s} height={m.h * s} rx="5" className={`${m.fill} stroke-foreground`} strokeWidth="1.3" />
          <text x={m.x + (m.w * s) / 2} y={base + 24} fontSize="8.5" textAnchor="middle" className="fill-muted">
            {m.w} mm wide
          </text>
          <text x={m.x + m.w * s + 12 + (m.d * s) / 2} y={base + 24} fontSize="8.5" textAnchor="middle" className="fill-muted">
            {m.d} mm
          </text>
          <text x={m.x + m.w * s + m.d * s + 20} y={base - (m.h * s) / 2 + 10} fontSize="8.5" className="fill-muted">
            {m.h} mm
          </text>
          <text x={m.x + m.w * s + m.d * s + 20} y={base - (m.h * s) / 2 + 22} fontSize="8.5" fontWeight="700" className="fill-foreground">
            {m.g}
          </text>
        </g>
      ))}
      <text x="170" y="170" fontSize="8.5" textAnchor="middle" className="fill-muted">
        Front and side views at one scale, from Fluke&apos;s published dimensions
      </text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 117 vs Fluke 106",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Make the Fluke 117 your main meter if you open electrical boxes; keep a Fluke 106 as the 200 g backup that lives in a glovebox or kitchen drawer. On easy signals they are close: the same 6,000-count display, CAT III 600V and DC accuracy within one count. What the 106 leaves out is everything that helps you prove a conductor is dead, plus True RMS, diode test and frequency.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 True RMS electrician's multimeter, front view",
    chooseIf: [
      "You replace switches, receptacles or fixtures and want VoltAlert before the leads touch anything",
      "You work in older buildings where a LoZ input separates induced voltage from a real feed",
      "You test diodes, start capacitors above 1,000 µF or signal frequency",
      "You want a 33-segment bar graph and Min/Max/Average for readings that move",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 106")!,
    imageAlt: "Fluke 106 pocket multimeter, front view",
    chooseIf: [
      "You want a 200 g, 28 mm-thick Fluke that fits a glovebox or shirt pocket",
      "Your checks are car batteries, AA and 9V cells, fuses and continuity",
      "You already own a full-size meter and want a cheap spare that reads the same 6,000 counts",
      "You want resistance accuracy of ±(0.5% + 2) on the middle ranges, tighter than the 117 on paper",
    ],
  },
  extraSpecs: [
    { label: "True RMS", a: "Yes", b: "No" },
    { label: "Non-contact voltage (VoltAlert)", a: "Yes", b: "No" },
    { label: "Low-impedance AutoVolt input", a: "Yes, about 3 kΩ", b: "No" },
    { label: "Display", a: "6,000 counts + 33-segment bar graph", b: "6,000 counts" },
    { label: "DC volts accuracy", a: "±(0.5% + 2)", b: "±(0.5% + 3)" },
    { label: "Current ranges", a: "6A and 10A AC/DC", b: "4A and 10A AC/DC" },
    { label: "Capacitance", a: "Up to 9,999 µF", b: "Up to 1,000 µF" },
    { label: "Frequency", a: "Up to 50 kHz", b: "No" },
    { label: "Diode test", a: "Yes", b: "No" },
    { label: "Min/Max", a: "Min/Max/Average", b: "Not listed" },
    { label: "Size / weight", a: "167 × 84 × 46 mm, 550 g", b: "142 × 69 × 28 mm, 200 g" },
    { label: "Battery", a: "One 9V, about 400 h typical", b: "2 × AAA, 200 h minimum" },
    { label: "Warranty", a: "3 years", b: "Not stated on Fluke's current US page" },
  ],
  differences: [
    "Size: 200 g and 28 mm thick for the 106, against 550 g and 46 mm for the 117, nearly three times the weight.",
    "Proving dead: VoltAlert, AutoVolt and a roughly 3 kΩ LoZ input are on the 117 only.",
    "AC readings: the 117 computes True RMS, the 106 averages, and Fluke positions the 106 for work where True RMS isn't needed.",
    "Functions: the 117 adds diode test, frequency to 50 kHz and capacitance to 9,999 µF; the 106 stops at 1,000 µF.",
    "Shared limits: both use a 6,000-count display, are CAT III 600V and have no mA or µA input (6 A/10 A on the 117, 4 A/10 A on the 106).",
    "Display speed: 4 readings a second plus a 32-per-second bar graph on the 117, against 3 a second on the 106.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Electrician features: what the extra money buys</h2>
        <DataTable
          head={["Feature", "What it does", "117", "106"]}
          rows={[
            ["True RMS", "Correct AC readings on distorted waveforms", "Yes", "No"],
            ["VoltAlert", "Senses a live conductor without contact", "Yes", "No"],
            ["AutoVolt", "Picks AC or DC voltage automatically", "Yes", "No"],
            ["LoZ mode", "Loads the circuit to collapse ghost voltage", "Yes", "No"],
            ["Bar graph", "Shows trends and fluctuations", "33 segments", "No"],
            ["Min/Max/Avg", "Catches sags and peaks while you watch elsewhere", "Yes", "Not listed"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The 117 column describes a meter the owner has bought and used, hence its Hands-on Tested badge. OhmSavvy
          has not tested the 106, so its column comes from Fluke&apos;s product page and users manual only.
        </p>
        <div className="mt-4">
          <KeyIdea title="Why LoZ matters on building wiring">
            A disconnected wire running beside a live one can show a phantom voltage on a high-impedance meter.
            The 117&apos;s LoZ mode drains that induced voltage so a dead circuit reads dead. The 106 has no such
            mode, so treat any unexpected reading with suspicion. More on this in{" "}
            <Link href="/multimeters/how-to-test-electrical-wires-with-a-multimeter" className={link}>
              how to test electrical wires
            </Link>
            .
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs 106 spec by spec</h2>
        <DataTable
          head={["Spec", "Fluke 117", "Fluke 106"]}
          rows={[
            ["DC volts", "600.0 mV to 600.0 V, ±(0.5% + 2)", "6.000 to 600.0 V, ±(0.5% + 3)"],
            ["AC volts", "±(1.0% + 3), 45–500 Hz, True RMS", "±(1.0% + 3), 40–500 Hz, average-responding"],
            ["AC/DC current", "6.000 A and 10.00 A, ±(1.5% + 3)", "4.000 A and 10.00 A, ±(1.5% + 3)"],
            ["Resistance", "Up to 40.00 MΩ; ±(0.9% + 1)", "Up to 40.00 MΩ; ±(0.5% + 2) from 4 kΩ to 4 MΩ"],
            ["Capacitance", "1 nF to 9,999 µF; ±(1.9% + 2)", "50.00 nF to 1,000 µF"],
            ["Continuity", "Beeps below 20 Ω", "Yes"],
            ["Display updates", "4 per second, bar graph 32 per second", "3 per second"],
            ["Battery", "One 9V, 400 h typical", "2 × AAA, 200 h minimum"],
            ["Ingress rating", "Not stated", "IP 40"],
          ]}
        />
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Display updates per second, per Fluke: the 117&apos;s bar graph refreshes eight times faster than its digits.</>}>
            <BarChart
              items={[
                { label: "117 bar graph", value: 32, display: "32 / s", highlight: true },
                { label: "117 digits", value: 4, display: "4 / s" },
                { label: "106 digits", value: 3, display: "3 / s" },
              ]}
            />
          </Figure>
          <Figure caption={<>Resistance accuracy, % of reading, on mid ranges. Lower is better; here the 106 is tighter.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 0.9, display: "0.9% + 1" },
                { label: "Fluke 106", value: 0.5, display: "0.5% + 2", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Thickness in millimeters. The 106 slips into a shirt pocket; the 117 rides in a holster.</>}>
            <BarChart
              items={[
                { label: "Fluke 117", value: 46, display: "46 mm" },
                { label: "Fluke 106", value: 28, display: "28 mm", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          At a clean 120 V outlet the two land within the same band: 1.0% × 120 + 3 × 0.1 gives ±1.5 V on either
          meter&apos;s 600.0 V range. Where the 117 pulls ahead is speed: its bar graph tracks a drifting reading 32
          times a second, which helps when you watch a voltage sag or hunt an intermittent connection.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">How much bigger is the 117?</h2>
        <Figure caption={<>Both meters at one scale, front and side, from Fluke&apos;s published dimensions.</>}>
          <ScaleOutlineDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The 117&apos;s extra 18 mm of thickness and 350 g come with the full-size 110 Series case and its 9V battery. That
          size carries the bar graph, the VoltAlert sensor and the extra dial positions, and it is meant to ride on a belt
          or in a tool bag. The 106 is built to vanish into a pocket or a
          glovebox until it&apos;s needed.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four jobs, and where the pocket meter stops</h2>
        <h3 className="text-lg font-semibold mb-2">A car that won&apos;t crank on a cold morning</h3>
        <p className="text-muted leading-7 mb-4">
          Both meters read battery voltage on their 60.00 V DC range in 0.01 V steps. At an illustrative 12.40 V, the
          106&apos;s ±(0.5% + 3) works out to ±0.09 V and the 117&apos;s ±(0.5% + 2) to ±0.08 V, a difference no one
          will notice when deciding whether a battery needs charging. This is the 106&apos;s home turf, and it rides in
          the glovebox where a 550 g meter wouldn&apos;t.
        </p>
        <h3 className="text-lg font-semibold mb-2">A dryer that runs but won&apos;t heat</h3>
        <p className="text-muted leading-7 mb-4">
          Unplug it and check the thermal fuse and element for continuity, then measure the element&apos;s resistance.
          Both meters handle this; the 117&apos;s beeper triggers below 20 Ω, and the 106 has a beeper too, though
          Fluke&apos;s page doesn&apos;t give its threshold.
        </p>
        <h3 className="text-lg font-semibold mb-2">Swapping a ceiling fixture in an older house</h3>
        <p className="text-muted leading-7 mb-4">
          Here the gap shows. With the 117, VoltAlert gives a no-contact check, then AutoVolt on the conductors
          tells induced voltage from a real feed. The 106 shows a high-impedance reading only, so a dead conductor
          beside a live one can look live, and it can&apos;t warn you before contact. A 106 owner should carry a
          separate non-contact tester for this job. The voltage-divider math is on our{" "}
          <Link href="/multimeters/fluke-117-vs-klein-mm400" className={link}>
            Fluke 117 vs Klein MM400
          </Link>{" "}
          page.
        </p>
        <h3 className="text-lg font-semibold mb-2">A furnace blower on a variable-speed motor</h3>
        <p className="text-muted leading-7 mb-4">
          Electronically commutated motors draw distorted current, so the 106&apos;s averaging input can misread it
          while the 117&apos;s True RMS input reads it correctly. The arithmetic of that error is worked through on{" "}
          <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>
            Fluke 115 vs Klein MM400
          </Link>
          , and the 117 behaves like the 115 there. On a plain resistive heater circuit, the 106 is fine.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 117 vs 106: which should you buy?</h2>
        <DataTable
          head={["You are…", "Better fit", "Why"]}
          rows={[
            ["Electrician on branch circuits and panels", "Fluke 117", "NCV, LoZ and True RMS for real-world wiring"],
            ["Homeowner replacing switches and outlets", "Fluke 117", "VoltAlert and LoZ help confirm a circuit is dead"],
            ["Homeowner checking batteries and fuses", "Fluke 106", "Light, simple and accurate on DC"],
            ["HVAC tech on drives and ECM motors", "Fluke 117", "True RMS on distorted waveforms"],
            ["Glovebox or kitchen-drawer backup", "Fluke 106", "200 g and 28 mm thick"],
            ["Electronics hobbyist", "Neither ideal", "No mA or µA ranges; the 106 lacks diode test"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want the 117&apos;s accuracy without the electrician features, the{" "}
          <Link href="/multimeters/fluke-115-vs-fluke-117" className={link}>
            Fluke 115 vs Fluke 117
          </Link>{" "}
          comparison covers the cheaper sibling. For a pocket meter with diode test and frequency, see{" "}
          <Link href="/multimeters/fluke-106-vs-fluke-107" className={link}>
            Fluke 106 vs Fluke 107
          </Link>
          .
        </p>
      </section>

      <Callout title="Safety: a pocket meter is not a voltage detector">
        Without VoltAlert or LoZ, the 106 can&apos;t warn you about a live cable before you touch it, and it can show a
        convincing ghost voltage on a dead one. Whichever meter you use, test it on a known live outlet, check your
        circuit, then test the known live source again before touching conductors. Both meters are CAT III 600V; neither is
        rated for the service entrance or meter base. If a reading doesn&apos;t make sense, stop and call a licensed
        electrician.
      </Callout>
    </>
  ),
  bottomLine:
    "Buy the Fluke 117 if you work on building wiring: VoltAlert, LoZ and True RMS are what a pocket meter gives up, and they matter most when you need to know a circuit is dead. The Fluke 106 makes a good spare for batteries, fuses and appliance continuity, at 200 g and 28 mm thick.",
  faqs: [
    {
      question: "Is the Fluke 106 a good backup for someone who owns a 117?",
      answer:
        "Yes, for the jobs a backup usually does. It shares the 117's 6,000-count display, CAT III 600V rating and nearly identical DC volts accuracy, at 200 g instead of 550 g. Keep it in the car or a drawer for batteries, fuses and continuity. Don't let it stand in for the 117 on live building wiring, where it has no VoltAlert or LoZ.",
    },
    {
      question: "Can the Fluke 106 test a start capacitor?",
      answer:
        "Only if the capacitor is 1,000 µF or smaller, the top of the 106's capacitance range. Many motor start capacitors fall inside that, but some larger ones and power-supply electrolytics don't. The 117 reads up to 9,999 µF at ±(1.9% + 2). On either meter, discharge the capacitor safely before connecting the leads.",
    },
    {
      question: "Can either meter measure milliamps?",
      answer:
        "Only coarsely. The 117 has 6 A and 10 A ranges and the 106 offers 4 A and 10 A, both with 1 mA steps at best. Neither has a dedicated mA or µA input, so standby draw or flame-sensor signals need a meter such as the Fluke 17B+ or 87V.",
    },
    {
      question: "Which is easier to read on a changing signal, the 117 or the 106?",
      answer:
        "The 117. Its digits update 4 times a second and its 33-segment bar graph 32 times a second, so a flickering connection or a sagging supply shows as movement you can follow. The 106 updates 3 times a second with no bar graph. For steady readings like a battery or an outlet, the difference doesn't matter.",
    },
    {
      question: "Should a homeowner swapping light fixtures buy the 117 or the 106?",
      answer:
        "The 117, or the 106 plus a separate non-contact voltage tester. Fixture work means confirming a circuit is dead in a box that may hold other live cables, and the 117's VoltAlert and LoZ input are built for that. For a few battery and fuse checks a year, the 106 on its own will do.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 117 vs Fluke 107", href: "/multimeters/fluke-117-vs-fluke-107" },
    { label: "Fluke 117 vs Fluke 101", href: "/multimeters/fluke-117-vs-fluke-101" },
    { label: "Fluke 106 vs Fluke 107", href: "/multimeters/fluke-106-vs-fluke-107" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
  ],
};

export default function Fluke117VsFluke106Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
