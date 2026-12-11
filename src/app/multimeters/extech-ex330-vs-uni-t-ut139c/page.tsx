// Extech EX330 per https://www.extech.com/products/EX330 (checked 2026-10-26): 4000-count LCD; AC/DC voltage 0.1 mV to 600 V;
// AC/DC current 0.1 uA to 10 A; resistance 0.1 ohm to 40 Mohm; capacitance 0.001 nF to 200 uF; frequency 0.001 Hz to 10 MHz;
// duty cycle 0.1 to 99.9%; Type K -20 to 750 C; NCV 100 to 600 VAC; CAT II 1000V, CAT III 600V; CE, UL;
// 147 x 76 x 42 mm, 260 g; 2 x AAA; 2-year warranty. No accuracy figures and no True RMS claim on the page.
// UNI-T UT139C per https://meters.uni-trend.com/product/ut139-series/ (checked 2026-10-26): 6000 counts; DCV 600 V +/-(0.5%+2);
// ACV 600 V +/-(0.8%+3), True RMS, 45 Hz-1 kHz; DCA 10 A +/-(0.7%+2); ACA 10 A +/-(1%+3); resistance 60 Mohm +/-(0.8%+2);
// capacitance 99.99 mF +/-(4%+5); frequency 10 Hz-10 MHz; temperature -40 to 1000 C; duty cycle; auto/manual ranging; NCV;
// MAX/MIN/REL, hold, backlight; CAT III 600V; two 1.5 V R6 batteries; 170 x 80 x 48 mm; 354 g; temperature probe included.
// LoZ is listed for the UT139E/S, not the UT139C.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MULTIMETER_TOPICS } from "@/lib/sources";

const path = "/multimeters/extech-ex330-vs-uni-t-ut139c";

export const metadata = buildMetadata({
  title: "Extech EX330 vs UNI-T UT139C",
  description:
    "Extech EX330 vs UNI-T UT139C: a 4,000-count compact meter with no True RMS claim against a 6,000-count True RMS budget meter. Specs, charts and who needs which.",
  path: "/multimeters/extech-ex330-vs-uni-t-ut139c",
});

const link = "text-accent hover:underline";

/**
 * A clean sine next to a phase-cut (dimmer) waveform. An average-responding meter scales the
 * rectified average by 1.11, which is only right for the sine.
 */
function WaveformDiagram() {
  const sine = Array.from({ length: 61 }, (_, i) => {
    const x = 14 + i * 2.4;
    const y = 70 - 42 * Math.sin((i / 60) * 2 * Math.PI);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  const cut = Array.from({ length: 61 }, (_, i) => {
    const phase = (i / 60) * 2 * Math.PI;
    const inHalf = phase % Math.PI;
    const on = inHalf > Math.PI / 2;
    const x = 186 + i * 2.4;
    const y = on ? 70 - 42 * Math.sin(phase) : 70;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg
      viewBox="0 0 340 160"
      className="w-full h-auto"
      role="img"
      aria-label="Two AC waveforms. Left: a clean sine wave, which both True RMS and average-responding meters read correctly. Right: a phase-cut dimmer waveform where only the second half of each half-cycle conducts, which an average-responding meter misreads because its fixed 1.11 scaling factor only fits a sine."
    >
      <line x1="10" y1="70" x2="164" y2="70" className="stroke-border" strokeWidth="1" />
      <line x1="182" y1="70" x2="336" y2="70" className="stroke-border" strokeWidth="1" />
      <path d={sine} className="fill-none stroke-accent" strokeWidth="2" />
      <path d={cut} className="fill-none stroke-foreground" strokeWidth="2" />
      <text x="87" y="132" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">Clean sine</text>
      <text x="87" y="146" fontSize="9" textAnchor="middle" className="fill-muted">Both meter types read it right</text>
      <text x="259" y="132" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">Phase-cut (dimmer)</text>
      <text x="259" y="146" fontSize="9" textAnchor="middle" className="fill-muted">Only True RMS stays accurate</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MULTIMETER_TOPICS,
  category: "multimeters",
  heading: "Extech EX330 vs UNI-T UT139C",
  path,
  published: "2026-10-26",
  updated: "2026-12-11",
  intro:
    "Pick the UNI-T UT139C as a first and only budget meter: it is True RMS, shows 6,000 counts, locks ranges manually and publishes its accuracy. Pick the Extech EX330 when carry size or tiny currents decide it: it weighs 260 g, fits a jacket pocket and resolves 0.1 µA. Both are CAT III 600V with built-in NCV, temperature, frequency and duty cycle.",
  a: {
    pick: picks.find((p) => p.name === "Extech EX330")!,
    reviewHref: "/multimeters/extech-ex330-review",
    imageAlt: "Extech EX330 compact auto-ranging multimeter with NCV, front view",
    chooseIf: [
      "You want a meter small enough for a jacket pocket or glovebox: 147 × 76 × 42 mm, 260 g",
      "You chase standby drain on gadgets and need Extech's published 0.1 µA current resolution",
      "You read frequency down to 0.001 Hz, below the UT139C's 10 Hz floor",
      "You want the CAT II 1000V rating for appliance and equipment circuits up to 1000 V",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "UNI-T UT139C")!,
    reviewHref: "/multimeters/uni-t-ut139c-review",
    imageAlt: "UNI-T UT139C True RMS 6,000-count multimeter, front view",
    chooseIf: [
      "You measure AC on dimmers, LED drivers or drives, where its True RMS input (45 Hz–1 kHz) matters",
      "You check 4.2 V lithium cells and 5 V rails, where 6,000 counts keep 1 mV steps",
      "You check freezers or outdoor equipment below -20 °C (it reads to -40 °C)",
      "You want MAX/MIN/REL and a stated accuracy, such as ±(0.5% + 2) on DC volts",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "4,000 counts", b: "6,000 counts, backlit" },
    { label: "Ranging", a: "Auto", b: "Auto and manual" },
    { label: "DC volts accuracy", a: "Not stated on Extech's page", b: "±(0.5% + 2)" },
    { label: "AC volts accuracy", a: "Not stated on Extech's page", b: "±(0.8% + 3), 45 Hz–1 kHz" },
    { label: "Current", a: "0.1 µA to 10 A AC/DC", b: "10 A range AC/DC" },
    { label: "Resistance", a: "To 40 MΩ", b: "To 60 MΩ" },
    { label: "Capacitance", a: "To 200 µF", b: "To 99.99 mF" },
    { label: "Frequency", a: "To 10 MHz", b: "10 Hz to 10 MHz" },
    { label: "Temperature", a: "-20 to 750 °C (Type K)", b: "-40 to 1000 °C (probe included)" },
    { label: "NCV", a: "100 to 600 V AC", b: "Yes" },
    { label: "Other CAT rating", a: "CAT II 1000V", b: "None listed beyond CAT III 600V" },
    { label: "Size / weight", a: "147 × 76 × 42 mm, 260 g", b: "170 × 80 × 48 mm, 354 g" },
    { label: "Batteries", a: "2 × AAA", b: "2 × AA (R6)" },
    { label: "Warranty", a: "2 years", b: "Not stated" },
  ],
  differences: [
    "AC response: UNI-T lists the UT139C as True RMS from 45 Hz to 1 kHz; Extech makes no True RMS claim for the EX330.",
    "Display: 6,000 counts on the UT139C against 4,000 on the EX330, so readings between 4 and 6 on a range keep an extra digit.",
    "Size: the EX330 is 147 × 76 × 42 mm and 260 g; the UT139C is 170 × 80 × 48 mm and 354 g.",
    "Small currents: Extech publishes 0.1 µA resolution; UNI-T's table lists only a 10 A current range for the UT139C.",
    "Temperature: -20 to 750 °C on the EX330 against -40 to 1000 °C on the UT139C, which includes a probe.",
    "Capacitance: up to 200 µF on the EX330 against 99.99 mF on the UT139C. Both are CAT III 600V; only the EX330 adds CAT II 1000V.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">EX330 vs UT139C spec by spec</h2>
        <p className="text-muted leading-7 mb-4">
          Read the two function lists and they nearly match: volts, amps, ohms, capacitance, frequency, duty cycle,
          temperature, continuity, diodes and NCV on both. The split is in the numbers behind each function, and in
          which maker prints them. UNI-T publishes an accuracy table; Extech lists ranges only.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Coldest Type K reading, °C, per each maker: only the UT139C reaches a chest-freezer temperature.</>}>
            <BarChart
              items={[
                { label: "Extech EX330", value: 20, display: "-20 °C" },
                { label: "UNI-T UT139C", value: 40, display: "-40 °C", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Carry weight in grams, per each maker: the EX330 is 94 g lighter.</>}>
            <BarChart
              items={[
                { label: "Extech EX330", value: 260, display: "260 g", highlight: true },
                { label: "UNI-T UT139C", value: 354, display: "354 g" },
              ]}
            />
          </Figure>
          <Figure caption={<>Top capacitance range in µF, log scale. The UT139C reads about 500 times higher.</>}>
            <BarChart
              log
              items={[
                { label: "Extech EX330", value: 200, display: "200 µF" },
                { label: "UNI-T UT139C", value: 99990, display: "99.99 mF", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Highest Type K temperature reading, °C, per each maker.</>}>
            <BarChart
              items={[
                { label: "Extech EX330", value: 750, display: "750 °C" },
                { label: "UNI-T UT139C", value: 1000, display: "1,000 °C", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four checks that split these meters</h2>
        <h3 className="text-lg font-semibold mb-2">Is this 18650 cell fully charged?</h3>
        <p className="text-muted leading-7 mb-4">
          A full lithium-ion cell sits near 4.2 V. A 4,000-count meter typically tops out at 3.999 on its lowest volts
          range, so an illustrative 4.182 V cell pushes the EX330 up a range, where it shows 4.18 in 10 mV steps. The
          UT139C stays on its 6 V range and shows 4.182; UNI-T&apos;s ±(0.5% + 2) puts that within about ±0.023 V.
          When you sort cells by a few millivolts, that extra digit is the whole job. The range steps are typical
          arithmetic for each count, not a published range table.
        </p>
        <h3 className="text-lg font-semibold mb-2">What is draining this remote&apos;s batteries?</h3>
        <p className="text-muted leading-7 mb-4">
          Put the meter in series with the battery and read the sleep current. Extech publishes current resolution
          down to 0.1 µA for the EX330, so a few microamps of standby draw shows as a real number. UNI-T&apos;s table
          lists only the UT139C&apos;s 10 A current range, and we couldn&apos;t confirm a microamp range, so for this
          job the EX330 is the safer pick.
        </p>
        <h3 className="text-lg font-semibold mb-2">Is the garage freezer holding temperature?</h3>
        <p className="text-muted leading-7 mb-4">
          A chest freezer often runs around -18 °C, and colder in a deep-freeze setting. The EX330&apos;s Type K range
          starts at -20 °C, which leaves little margin, while the UT139C reads down to -40 °C and ships with its
          probe. At the hot end, the UT139C also reaches 1000 °C against 750 °C.
        </p>
        <h3 className="text-lg font-semibold mb-2">Why does the LED dimmer circuit read oddly?</h3>
        <p className="text-muted leading-7 mb-4">
          A phase-cut dimmer chops the sine wave, and a meter without True RMS scales its reading for a sine that
          is no longer there. The UT139C computes True RMS over 45 Hz to 1 kHz; the EX330&apos;s reading on that
          circuit is approximate.
        </p>
        <Figure caption={<>A clean sine and a phase-cut dimmer waveform. The fixed 1.11 factor only fits the left one.</>}>
          <WaveformDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The size of that error, with the arithmetic, is worked through on{" "}
          <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>
            Fluke 115 vs Klein MM400
          </Link>
          . For more meters with the same feature at this price level, see the{" "}
          <Link href="/multimeters/best-true-rms-multimeters-under-100" className={link}>
            best budget True RMS multimeters
          </Link>
          .
        </p>
        <div className="mt-4">
          <KeyIdea title="What Extech doesn't publish">
            Extech&apos;s EX330 page lists ranges, display counts and safety ratings but no accuracy figures and no True
            RMS statement. We mark those cells &quot;Not stated&quot; instead of borrowing figures from other Extech models.
            The UT139C&apos;s accuracy numbers come straight from UNI-T&apos;s series table.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Extech EX330 vs UNI-T UT139C: which should you buy?</h2>
        <DataTable
          head={["You are…", "Better fit", "Why"]}
          rows={[
            ["Homeowner checking outlets and breakers", "Either", "Both are CAT III 600V with NCV; mains is a clean sine"],
            ["Installing dimmers or LED lighting", "UNI-T UT139C", "True RMS reads phase-cut waveforms correctly"],
            ["HVAC tech checking run capacitors", "UNI-T UT139C", "Capacitance far beyond 200 µF and higher temperature range"],
            ["Sorting lithium cells or checking 5 V rails", "UNI-T UT139C", "6,000 counts keep a 1 mV digit up to 5.999 V"],
            ["Chasing standby drain on remotes and gadgets", "Extech EX330", "Published 0.1 µA current resolution"],
            ["Freezer and cold-room temperatures", "UNI-T UT139C", "Type K down to -40 °C, probe included"],
            ["Wants a glovebox or jacket-pocket meter", "Extech EX330", "Smaller and 94 g lighter"],
            ["First and only meter", "UNI-T UT139C", "True RMS, manual ranging and published accuracy"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Both suit household work; our{" "}
          <Link href="/multimeters/best-multimeter-for-home-use" className={link}>
            best multimeter for home use
          </Link>{" "}
          guide ranks them against other picks, and the{" "}
          <Link href="/multimeters/multimeter-buying-guide" className={link}>
            multimeter buying guide
          </Link>{" "}
          explains counts, CAT ratings and True RMS in more depth.
        </p>
      </section>

      <Callout title="Safety: NCV finds voltage, it doesn't prove a wire is dead">
        The non-contact detectors on both meters sense the AC field around a live conductor, and they can stay silent on
        shielded cable, through thick insulation or on DC. Before touching a conductor, confirm with the test leads on a
        known live source, test the circuit, then re-check the known source. Both meters stop at CAT III 600V, so keep
        them away from the service drop and meter base; that work belongs to an electrician or the utility.
      </Callout>
    </>
  ),
  bottomLine:
    "For most buyers the UNI-T UT139C is the stronger budget meter: True RMS, 6,000 counts, manual ranging, a wider temperature range and published accuracy. The Extech EX330 wins when the meter has to live in a pocket or glovebox, or when you need its published 0.1 µA resolution for standby-current work.",
  faqs: [
    {
      question: "Which is better for testing 18650 and other lithium cells?",
      answer:
        "The UT139C. With 6,000 counts it keeps a 4.2 V cell on its lowest volts range and shows millivolts, and UNI-T states ±(0.5% + 2) on DC volts. The EX330's 4,000 counts typically push a full cell up a range to 10 mV steps, and Extech doesn't publish an accuracy figure on its product page.",
    },
    {
      question: "Can the UNI-T UT139C measure standby current like the EX330?",
      answer:
        "We can't confirm it. UNI-T's searchable table for the UT139 series lists only the 10 A current range, and the UT139C manual on its site is a scanned document. Extech publishes 0.1 µA resolution for the EX330, so for sleep-current or remote-drain checks, the EX330 is the meter with a published answer.",
    },
    {
      question: "Does the UNI-T UT139C have LoZ?",
      answer:
        "No. UNI-T lists a low-impedance AC voltage function for the UT139E and UT139S in the same series, not the UT139C, and the EX330 has none either. Without LoZ, a disconnected wire beside a live one can show phantom voltage on both meters, so confirm suspect readings with a known load or a meter that has LoZ.",
    },
    {
      question: "Can either meter test a motor-run capacitor?",
      answer:
        "Both can on small capacitors. Typical motor-run capacitors fall in the single to double-digit microfarad range, inside both meters' limits. The difference shows on large start or filter capacitors: Extech's range stops at 200 µF, while UNI-T's reaches 99.99 mF. Always discharge a capacitor safely before measuring it.",
    },
    {
      question: "Which is better for automotive work, the EX330 or the UT139C?",
      answer:
        "Both read battery voltage, continuity, duty cycle and frequency, which covers most basic car checks. The UT139C's MAX/MIN mode helps catch the voltage dip while cranking. The EX330's small size suits a glovebox, and its microamp resolution helps track down a parasitic drain on small circuits. Neither has RPM or dwell modes.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Extech EX330 review", href: "/multimeters/extech-ex330-review" },
    { label: "UNI-T UT139C review", href: "/multimeters/uni-t-ut139c-review" },
    { label: "Best budget True RMS multimeters", href: "/multimeters/best-true-rms-multimeters-under-100" },
    { label: "Best multimeter for home & DIY", href: "/multimeters/best-multimeter-for-home-use" },
    { label: "Multimeter buying guide", href: "/multimeters/multimeter-buying-guide" },
  ],
};

export default function ExtechEx330VsUniTUt139cPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
