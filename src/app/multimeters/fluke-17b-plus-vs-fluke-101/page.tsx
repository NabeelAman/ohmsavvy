// Specs per Fluke, checked 2026-10-26:
// - Fluke 17B+ product page spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-17b-plus
//   (4.000/40.00/400.0/1000 V, DC ±(0.5% + 3), AC 40–500 Hz ±(1.0% + 3); 400.0 µA to 10.00 A AC/DC ±(1.5% + 3);
//   fuses 440 mA and 11 A; resistance 400.0 Ω to 40.00 MΩ; capacitance 40.00 nF to 1000 µF; frequency 10 Hz–100 kHz;
//   duty 1–99%; temperature −55 to 400 °C; 4,000 counts, backlight; 2 × AA, 500 h minimum; 183 × 91 × 49.5 mm, 455 g).
// - Fluke 101 product page (Fluke India): https://www.fluke.com/en-in/product/electrical-testing/digital-multimeters/fluke-101
//   (AC 600.0 mV to 600.0 V, DC 6.000/60.00/600.0 V ±(0.5% + 3); resistance 400.0 Ω to 40.00 MΩ with the same accuracy
//   bands as the 17B+; capacitance table to 1000.0 µF but general specs say 100.0 µF; frequency 10 Hz–100 kHz;
//   duty cycle 0.1% to 99.9%; diode and continuity; 2 × AAA, life not stated; 130 × 65 × 27 mm, 160 g; CAT III 600 V;
//   1-year warranty; 1 m drop test at −10 °C). Display counts, jacks and US availability per this site's Fluke 101 Pick.
// - 17B+ MIN MAX and relative mode per the 15B+/17B+/18B+ users manual as cited on /multimeters/fluke-17b-plus-vs-fluke-15b-plus
//   (MIN MAX not on resistance, capacitance, frequency, duty cycle or diode; relative not on frequency, resistance,
//   continuity, duty cycle or diode; 30 V hazardous-voltage LED; continuity beeps below 70 Ω).
// Rewritten 2026-12-11 around appliance repair. Element resistances are Ohm's-law arithmetic on illustrative nameplate
// ratings, and the accuracy figures are arithmetic on the published specs above, not measurements.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-17b-plus-vs-fluke-101";

export const metadata = buildMetadata({
  title: "Fluke 17B+ vs Fluke 101",
  description:
    "Fluke 17B+ vs Fluke 101 for appliance repair: a temperature probe, mA ranges and 1,000 µF capacitance against a 160 g Fluke that reads no current at all.",
  image: picks.find((p) => p.name === "Fluke 17B+")!.image,
  path: "/multimeters/fluke-17b-plus-vs-fluke-101",
});

const link = "text-accent hover:underline";

/** Measuring current means breaking the circuit and routing it through a current jack. The 101 has none. */
function SeriesCurrentDiagram() {
  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: to read the current of a low-voltage appliance part, the supply wire is opened and the Fluke 17B+ is inserted in series through its fused mA or A jack and COM; the Fluke 101 has only COM and a volts-ohms jack, so it has no way into the current path"
    >
      <rect x="14" y="60" width="44" height="70" rx="6" className="fill-surface stroke-foreground" strokeWidth="1.5" />
      <text x="36" y="92" fontSize="10" textAnchor="middle" className="fill-foreground">12 V</text>
      <text x="36" y="105" fontSize="9" textAnchor="middle" className="fill-muted">supply</text>
      <path d="M36 60 V30 H130" className="stroke-foreground fill-none" strokeWidth="1.6" />
      <path d="M200 30 H300 V70" className="stroke-foreground fill-none" strokeWidth="1.6" />
      <rect x="276" y="70" width="48" height="50" rx="6" className="fill-accent/10 stroke-accent" strokeWidth="1.5" />
      <text x="300" y="99" fontSize="10" textAnchor="middle" className="fill-accent">fan</text>
      <path d="M300 120 V160 H36 V130" className="stroke-foreground fill-none" strokeWidth="1.6" />
      <circle cx="140" cy="30" r="5" className="fill-surface stroke-foreground" strokeWidth="1.5" />
      <circle cx="190" cy="30" r="5" className="fill-surface stroke-foreground" strokeWidth="1.5" />
      <text x="165" y="18" fontSize="9" textAnchor="middle" className="fill-muted">wire opened</text>
      <path d="M140 35 V62 M190 35 V62" className="stroke-accent" strokeWidth="1.4" strokeDasharray="3 2" />
      <rect x="118" y="62" width="94" height="70" rx="8" className="fill-surface stroke-accent" strokeWidth="1.8" />
      <text x="165" y="80" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-accent">Fluke 17B+</text>
      <text x="140" y="98" fontSize="9" textAnchor="middle" className="fill-foreground">mA / A</text>
      <text x="190" y="98" fontSize="9" textAnchor="middle" className="fill-foreground">COM</text>
      <text x="165" y="120" fontSize="8.5" textAnchor="middle" className="fill-muted">in series: reads mA</text>
      <text x="165" y="180" fontSize="9" textAnchor="middle" className="fill-muted">
        Fluke 101: COM and V/Ω jacks only, no current path.
      </text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 17B+ vs Fluke 101",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For appliance repair, the Fluke 17B+ is the meter to buy: it reads temperature with the supplied Type K probe, measures current from microamps to 10A, and is consistently specified to 1,000 µF for start and run capacitors. The Fluke 101 handles the resistance and continuity half of the job just as accurately, but with no current jacks and no temperature input it is a pocket checker for a second technician or a parts counter, not a diagnostic meter.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 17B+")!,
    imageAlt: "Fluke 17B+ digital multimeter, front view",
    chooseIf: [
      "You diagnose refrigerators and freezers and need compartment or coil temperatures alongside sensor resistance",
      "You check low-voltage DC fans, LED boards or control circuits in milliamps",
      "You test compressor start capacitors that may sit above 100 µF",
      "You want MIN MAX to catch the coldest and warmest readings across a defrost cycle",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 101")!,
    imageAlt: "Fluke 101 compact digital multimeter, front view",
    chooseIf: [
      "Your appliance work is element, thermal-fuse, door-switch and wiring checks: ohms and continuity only",
      "You want a 160 g meter that rides in a shirt pocket on every call, as a backup to a main meter",
      "You read 5 V control-board rails often and like the 6,000-count display's extra digit",
    ],
  },
  extraSpecs: [
    { label: "Input jacks", a: "Current inputs fused at 440 mA and 11 A", b: "Two: COM and one shared input" },
    { label: "Current", a: "400 µA to 10A AC/DC", b: "None" },
    { label: "Display", a: "4,000 counts", b: "6,000 counts" },
    { label: "Volts ranges", a: "4.000 V to 1000 V", b: "6.000 V to 600.0 V" },
    { label: "DC volts accuracy", a: "±(0.5% + 3)", b: "±(0.5% + 3)" },
    { label: "Capacitance", a: "Up to 1,000 µF", b: "Fluke sources conflict: 100 µF or 1,000 µF" },
    { label: "Frequency / duty cycle", a: "To 100 kHz / 1–99%", b: "To 100 kHz / 0.1–99.9% per Fluke's 101 page" },
    { label: "Temperature", a: "−55 °C to 400 °C, probe included", b: "No" },
    { label: "Battery", a: "2 × AA, 500 h minimum", b: "2 × AAA, life not stated" },
    { label: "Size / weight", a: "183 × 91 × 49.5 mm, 455 g", b: "130 × 65 × 27 mm, 160 g" },
    { label: "Drop rating", a: "Not stated", b: "1 m, tested at −10 °C" },
    { label: "Warranty", a: "1 year (users manual)", b: "1 year" },
    { label: "US availability", a: "Sold on fluke.com US", b: "Not on fluke.com US; Amazon listing is a third-party import" },
  ],
  differences: [
    "Current: the 17B+ reads 400 µA to 10A AC and DC through jacks fused at 440 mA and 11 A; the 101 has two jacks and no current function.",
    "Temperature: the 17B+ reads −55 °C to 400 °C with a Type K probe in the box; the 101 has no thermocouple input.",
    "Capacitance: the 17B+ is listed to 1,000 µF everywhere; Fluke's 101 documents disagree between 100 µF and 1,000 µF.",
    "Resistance: identical, 400.0 Ω to 40.00 MΩ on both, with the same published accuracy bands, so element and fuse checks come out the same.",
    "Display: 6,000 counts on the 101 against 4,000 on the 17B+, with the same ±(0.5% + 3) DC volts spec.",
    "Size: 160 g and 27 mm thick for the 101, against 455 g and 49.5 mm for the 17B+.",
    "Recording: the 17B+ has MIN MAX and relative mode on volts, current and temperature; the 101 has neither.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What an appliance call actually asks of a meter</h2>
        <p className="text-muted leading-7 mb-4">
          Most appliance faults come down to four questions. Is the part getting voltage? Is the part itself open or
          shorted? Is the system reaching the right temperature? Is a motor or capacitor doing its job? The 101
          answers the first two as well as the 17B+ does. The last two are where it runs out of functions.
        </p>
        <DataTable
          head={["Appliance check", "Function needed", "Fluke 17B+", "Fluke 101"]}
          rows={[
            ["Bake or dryer element open?", "Ohms, 400.0 Ω range", "Yes", "Yes"],
            ["Thermal fuse or door switch", "Continuity", "Yes", "Yes"],
            ["Supply at the terminal block", "AC volts", "To 1000 V (CAT II), 600 V CAT III", "To 600 V, CAT III"],
            ["Fresh-food or freezer temperature", "Type K temperature", "Yes, probe included", "No"],
            ["Defrost thermistor vs a chart", "Ohms plus a temperature reference", "Both on one meter", "Ohms only"],
            ["DC fan or LED board draw", "mA current", "Yes", "No"],
            ["Compressor start capacitor", "Capacitance to several hundred µF", "Yes, to 1,000 µF", "Uncertain above 100 µF"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The pattern is clear from the table. The 101 is a full partner on &quot;is it broken&quot; checks of passive
          parts. The 17B+ is the one that can tell you whether the appliance is performing, because performance is
          measured in degrees, milliamps and microfarads.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Heating elements: where both meters tie</h2>
        <p className="text-muted leading-7 mb-4">
          An element&apos;s expected cold resistance falls out of its nameplate by Ohm&apos;s law: R = V² ÷ P. That
          gives you a target before you unbolt anything. The ratings below are illustrative examples, not specific
          models; use the figure stamped on the part you are testing.
        </p>
        <Figure
          caption={
            <>
              Expected cold resistance from R = V² ÷ P for three illustrative element ratings, in ohms. Every value lands
              on the 400.0 Ω range of both meters.
            </>
          }
        >
          <BarChart
            items={[
              { label: "120 V, 600 W defrost heater", value: 24, display: "24.0 Ω" },
              { label: "240 V, 2,500 W bake element", value: 23.04, display: "23.0 Ω" },
              { label: "240 V, 5,400 W dryer element", value: 10.67, display: "10.7 Ω", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Both meters read these on a 400.0 Ω range with 0.1 Ω steps and the same ±(0.5% + 3) spec. On the 23.0 Ω
          bake element that works out to 0.115 Ω plus 0.3 Ω, about ±0.4 Ω on either meter. An open element reads OL and
          a healthy one lands near the calculated value, so the 101 is every bit as decisive here. Expect a hot element
          to read higher than its cold figure; test it after it has cooled.
        </p>
        <p className="text-muted leading-7">
          One caution on low readings: lead and probe-tip resistance add a few tenths of an ohm to every reading, and
          neither meter can subtract it. Fluke&apos;s users manual excludes resistance from the 17B+&apos;s relative
          mode. Touch the probe tips together first, note the figure, and take it off the element reading by hand.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three refrigeration jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. A refrigerator that runs warm</h3>
        <p className="text-muted leading-7 mb-4">
          Put the 17B+&apos;s Type K probe in a glass of water on the middle shelf, switch to temperature and leave it.
          Switch on MIN MAX and the meter keeps the highest and lowest readings while you check door gaskets and the
          condenser fan. With the 101 you need a separate thermometer, because it has no temperature input at all.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. A defrost thermistor that may have drifted</h3>
        <p className="text-muted leading-7 mb-4">
          Thermistors are checked against the maker&apos;s resistance-versus-temperature chart, which means you need both
          numbers. On the 17B+ you read the probe taped beside the sensor, then switch to ohms on the unplugged
          thermistor leads. Suppose (illustrative) the chart lists about 16 kΩ at 0 °C and you read 30 kΩ at that
          temperature: the sensor is suspect. The 101 reads the resistance just as well but leaves you guessing the
          temperature.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A compressor that hums but won&apos;t start</h3>
        <p className="text-muted leading-7 mb-4">
          With power off and the capacitor safely discharged, read its microfarads against the label. Run capacitors
          usually sit in the single to double digits and suit either meter. Start capacitors are often far larger; an
          illustrative 189 µF part is comfortably inside the 17B+&apos;s 1,000 µF top range, but above the 100 µF
          ceiling that one Fluke document gives for the 101. Our{" "}
          <Link href="/multimeters/how-to-test-a-start-capacitor-with-a-multimeter" className={link}>
            start capacitor test guide
          </Link>{" "}
          walks through the discharge and reading steps.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Low-voltage current: the 17B+&apos;s quiet advantage</h2>
        <p className="text-muted leading-7 mb-4">
          Modern refrigerators, range hoods and dishwashers carry DC fans, LED light boards and control circuits fed
          from a small power supply. A fan that spins slowly or an LED strip that flickers is often diagnosed by its
          draw. The 17B+ goes in series on its 40.00 mA or 400.0 mA range through the 440 mA fused jack; the 101 has
          nowhere to plug the lead.
        </p>
        <Figure caption={<>Reading a 12 V fan&apos;s draw: the wire is opened and the 17B+ completes the circuit.</>}>
          <SeriesCurrentDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Keep in-line current to low-voltage circuits. For a mains motor such as a washer drive or a compressor, put a
          clamp meter on one conductor instead of routing appliance current through test leads; see{" "}
          <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className={link}>
            how to measure AC current with a clamp meter
          </Link>
          . If a washer is tripping its breaker rather than failing quietly, our{" "}
          <Link href="/multimeters/washing-machine-keeps-tripping-the-breaker" className={link}>
            washing machine breaker guide
          </Link>{" "}
          covers the insulation and heater checks.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 17B+ vs 101: which should you buy?</h2>
        <DataTable
          head={["Your situation", "Better fit", "Deciding spec"]}
          rows={[
            ["Independent appliance tech, one meter in the bag", "17B+", "Temperature, mA and 1,000 µF in one case"],
            ["Refrigeration-heavy route", "17B+", "Type K probe plus MIN MAX on temperature"],
            ["Parts counter verifying returned elements", "101", "Ohms accuracy matches the 17B+ at 160 g"],
            ["Helper who only checks continuity and supply", "101", "Two jacks: nothing to set up wrongly"],
            ["Control boards with 5 V logic rails", "Either; 101 shows one more digit", "6,000 counts vs 4,000"],
            ["Start and run capacitor checks", "17B+", "Consistent 1,000 µF top range"],
          ]}
        />
        <div className="mt-4">
          <KeyIdea title="A sensible pairing">
            One workable setup: a 17B+ as the diagnostic meter in the bag and a 101 in the van door for quick continuity checks. If you
            want current in a pocket-size body instead, the{" "}
            <Link href="/multimeters/fluke-107-vs-fluke-101" className={link}>
              Fluke 107 vs 101
            </Link>{" "}
            comparison covers that step, and the{" "}
            <Link href="/multimeters/fluke-17b-plus-review" className={link}>
              Fluke 17B+ review
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/fluke-101-review" className={link}>
              Fluke 101 review
            </Link>{" "}
            go deeper on each.
          </KeyIdea>
        </div>
      </section>

      <Callout title="Safety: appliances store energy after you unplug them">
        Unplug the appliance or switch off its breaker before any resistance, continuity or capacitance reading, and
        discharge motor capacitors before touching their terminals. Leave microwave ovens to trained technicians: their
        high-voltage capacitor and transformer are outside what either meter is meant for. Both meters are CAT III 600V;
        the 17B+&apos;s 1000 V figure is a CAT II rating, not a reason to probe higher-energy circuits.
      </Callout>
    </>
  ),
  bottomLine:
    "If you repair appliances for a living or for your own household, buy the 17B+: temperature, milliamp current and a full 1,000 µF capacitance range cover the performance checks the 101 can't make. The 101 earns a place only as a featherweight second meter for element, fuse and continuity checks, bought knowing its US listing is an import.",
  faqs: [
    {
      question: "Can the Fluke 17B+ check a refrigerator thermistor?",
      answer:
        "Yes, and it is the better meter for it. You read the sensor's resistance on the ohms ranges and use the supplied Type K probe to log the temperature right beside it, then compare both against the appliance maker's resistance chart. The 101 reads the resistance equally well but gives you no temperature to compare it with.",
    },
    {
      question: "Is the Fluke 101 enough for testing oven and dryer elements?",
      answer:
        "Yes. Element testing is a resistance check, and Fluke publishes the same 400.0 Ω to 40.00 MΩ ranges and accuracy bands for the 101 as for the 17B+. An open element reads OL on both. Work out the expected value from the nameplate with R = V² ÷ P and test with the appliance unplugged and cool.",
    },
    {
      question: "Can I measure a washing machine motor's current with the 17B+?",
      answer:
        "Technically the 10.00 A range, fused at 11 A, can carry it, but routing a mains motor's current through test leads means opening a live appliance circuit. A clamp meter around one conductor does the same job without breaking the circuit. Keep the 17B+'s in-line current ranges for low-voltage parts such as DC fans and LED boards.",
    },
    {
      question: "Will the Fluke 101 measure a compressor start capacitor?",
      answer:
        "Possibly not. Fluke's 101 range table runs to 1,000 µF, but its general specifications state 100 µF, and start capacitors are often rated above that. The 17B+ is listed at 1,000 µF in every Fluke document we checked, so it is the safer choice for start capacitors. Discharge any capacitor before measuring it.",
    },
    {
      question: "Can MIN MAX on the 17B+ record a freezer's temperature swing?",
      answer:
        "Yes. Fluke's manual allows MIN MAX on temperature, so you can leave the probe in the compartment and the meter holds the lowest and highest readings it sees. That shows whether the cabinet recovers after a defrost. MIN MAX doesn't work on resistance or capacitance, and the 101 has no MIN MAX at all.",
    },
    {
      question: "Which meter is easier for an apprentice appliance tech to learn on?",
      answer:
        "The 17B+, because it covers every function the apprentice will meet and teaches the series-current habit with properly fused jacks. The 101's two-jack design is simpler and impossible to misconnect for current, which suits a helper doing continuity checks, but a trainee will outgrow it the first time a job calls for milliamps or degrees.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 17B+ review", href: "/multimeters/fluke-17b-plus-review" },
    { label: "Fluke 101 review", href: "/multimeters/fluke-101-review" },
    { label: "Fluke 107 vs Fluke 101", href: "/multimeters/fluke-107-vs-fluke-101" },
    { label: "Fluke 17B+ vs Fluke 15B+", href: "/multimeters/fluke-17b-plus-vs-fluke-15b-plus" },
    { label: "How to test a start capacitor", href: "/multimeters/how-to-test-a-start-capacitor-with-a-multimeter" },
    { label: "How to measure temperature with a multimeter", href: "/multimeters/how-to-measure-temperature-with-a-multimeter" },
  ],
};

export default function Fluke17BPlusVsFluke101Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
