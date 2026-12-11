// Specs per Fluke, checked 2026-10-26:
// - Fluke 17B+ product page spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-17b-plus
//   (4.000/40.00/400.0/1000 V, DC ±(0.5% + 3), AC 40–500 Hz ±(1.0% + 3); 400.0 mV DC and AC; 400.0 µA to 10.00 A AC/DC
//   ±(1.5% + 3), AC current 40–400 Hz; fuses 440 mA and 11 A; capacitance 40.00 nF to 1000 µF; frequency 10 Hz–100 kHz
//   ±(0.1% + 3); duty 1–99%; temperature −55 to 400 °C, 2% ±1 °C (50–400 °C), ±2 °C (0–50 °C), 9% ±2 °C (−55–0 °C);
//   4,000 counts, 3 updates/s, backlight; 2 × AA, 500 h minimum; 183 × 91 × 49.5 mm, 455 g; IP 40).
// - Fluke 107 product page spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-107
//   (6.000/60.00/600.0 V, DC ±(0.5% + 3), AC ±(1.0% + 3); 600.0 mV AC; 4.000 A and 10.00 A AC/DC ±(1.5% + 3),
//   AC current 40–200 Hz; one 11 A fuse; capacitance 50.00 nF to 1000 µF; frequency 10 Hz–100 kHz ±(0.1% + 3);
//   duty 1–99%; diode 2.000 V; 6,000 counts, backlit; 2 × AAA, 200 h minimum; 142 × 69 × 28 mm, 200 g; 1 m drop;
//   2-year warranty in the box contents; "not a true-RMS" per Fluke's Q&A).
// Worked accuracy figures below are arithmetic on those published specs, not measurements.
// Rewritten 2026-12-11 around residential HVAC service. Relative mode on temperature and MIN MAX on volts per the
// 15B+/17B+/18B+ users manual as cited on /multimeters/fluke-17b-plus-vs-fluke-15b-plus. Temperatures and flame-sensor
// currents in the text are illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MULTIMETER_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-17b-plus-vs-fluke-107";

export const metadata = buildMetadata({
  title: "Fluke 17B+ vs Fluke 107",
  description:
    "Fluke 17B+ vs Fluke 107 for HVAC service: flame-sensor microamps, a temperature probe and relative mode, or a 200 g drop-rated Fluke with the same duty cycle.",
  image: picks.find((p) => p.name === "Fluke 17B+")!.image,
  path: "/multimeters/fluke-17b-plus-vs-fluke-107",
});

const link = "text-accent hover:underline";

const SHARED = ["AC/DC volts", "Amps (4 A, 10 A)", "Ohms to 40 MΩ", "Continuity", "Diode test", "Capacitance", "Frequency", "Duty cycle"];
const ONLY_17B = ["Temperature", "µA and mA", "MIN MAX", "Relative", "DC millivolts", "1000 V reading"];
const ONLY_107 = ["6,000 counts", "200 g body", "1 m drop rating"];

/** Overlap diagram: what both meters do, and what only one does. */
function OverlapDiagram() {
  return (
    <svg
      viewBox="0 0 380 230"
      className="w-full h-auto"
      role="img"
      aria-label="Overlap diagram: the Fluke 17B+ and Fluke 107 share volts, 4 A and 10 A current, resistance, continuity, diode, capacitance, frequency and duty cycle; only the 17B+ has temperature, microamp and milliamp ranges, MIN MAX, relative mode, DC millivolts and a 1000 V reading; only the 107 has 6,000 counts, a 200 g body and a 1 m drop rating"
    >
      <ellipse cx="140" cy="118" rx="128" ry="100" className="fill-accent/10 stroke-accent" strokeWidth="1.5" />
      <ellipse cx="240" cy="118" rx="128" ry="100" className="fill-accent/5 stroke-foreground" strokeWidth="1.5" />
      <text x="70" y="14" fontSize="11" fontWeight="700" className="fill-accent">Fluke 17B+</text>
      <text x="268" y="14" fontSize="11" fontWeight="700" className="fill-foreground">Fluke 107</text>
      {ONLY_17B.map((t, i) => (
        <text key={t} x="58" y={72 + i * 16} fontSize="9.5" textAnchor="middle" className="fill-foreground">
          {t}
        </text>
      ))}
      {SHARED.map((t, i) => (
        <text key={t} x="190" y={62 + i * 16} fontSize="9.5" textAnchor="middle" className="fill-foreground">
          {t}
        </text>
      ))}
      {ONLY_107.map((t, i) => (
        <text key={t} x="322" y={100 + i * 16} fontSize="9.5" textAnchor="middle" className="fill-foreground">
          {t}
        </text>
      ))}
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: MULTIMETER_TOPICS,
  category: "multimeters",
  heading: "Fluke 17B+ vs Fluke 107",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For residential HVAC service, the Fluke 17B+ is the better buy: its Type K probe reads supply and return air, relative mode turns that into a temperature split, and its 400.0 µA range reads a furnace flame sensor. The Fluke 107 matches it on capacitance, frequency and duty cycle for run capacitors and ECM blower signals, so it works well as the 200 g meter you carry up a ladder, but it can't do temperature or microamps.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 17B+")!,
    imageAlt: "Fluke 17B+ digital multimeter, front view",
    chooseIf: [
      "You check furnace flame-sensor current, which sits in the microamp range",
      "You measure supply and return air temperatures and want the split shown directly",
      "You want MIN MAX to catch a sustained voltage sag while a compressor starts",
      "You service both heating and cooling and want one meter for the whole call",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 107")!,
    imageAlt: "Fluke 107 palm-sized digital multimeter, front view",
    chooseIf: [
      "Your work is mostly capacitor, contactor-coil and 24 V control checks on condensers",
      "You read ECM blower PWM signals and want duty cycle in a pocket meter",
      "You climb to rooftop units and want a 200 g meter Fluke rates for a 1 m drop",
    ],
  },
  extraSpecs: [
    { label: "Display", a: "4,000 counts, backlit", b: "6,000 counts, backlit" },
    { label: "Max voltage", a: "1000V AC/DC", b: "600V AC/DC" },
    { label: "Safety rating detail", a: "CAT III 600V; 1000V max to earth", b: "CAT III 600V" },
    { label: "Current ranges", a: "400.0 µA to 10.00 A AC/DC", b: "4.000 A and 10.00 A AC/DC only" },
    { label: "Millivolts", a: "400.0 mV AC and DC", b: "600.0 mV AC" },
    { label: "Frequency / duty cycle", a: "10 Hz to 100 kHz / 1–99%", b: "10 Hz to 100 kHz / 1–99%" },
    { label: "Temperature", a: "−55 °C to 400 °C, probe included", b: "No" },
    { label: "MIN MAX / relative", a: "Yes / Yes", b: "Not stated / Not stated" },
    { label: "Drop rating", a: "Not stated", b: "1 m" },
    { label: "Size / weight", a: "183 × 91 × 49.5 mm, 455 g", b: "142 × 69 × 28 mm, 200 g" },
    { label: "Battery", a: "2 × AA, 500 h minimum", b: "2 × AAA, 200 h minimum" },
  ],
  differences: [
    "Microamps: the 17B+ has a 400.0 µA range with 0.1 µA steps; the 107's smallest current range is 4.000 A, with 1 mA steps.",
    "Temperature: a Type K probe ships with the 17B+ and covers −55 °C to 400 °C; the 107 cannot read temperature at all.",
    "Recording: the 17B+ can hold highs and lows (MIN MAX) or zero a reference (relative); Fluke lists neither for the 107.",
    "Identical: frequency 10 Hz to 100 kHz at ±(0.1% + 3) and duty cycle 1% to 99% on both, plus diode test, continuity and capacitance to 1,000 µF.",
    "Display: 6,000 counts on the 107 against 4,000 on the 17B+.",
    "Build: the 107 is 200 g and 28 mm thick with a 1 m drop rating and a two-year warranty; the 17B+ is 455 g and lists no drop rating.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the two meters overlap on an HVAC call</h2>
        <p className="text-muted leading-7 mb-4">
          The 107 is unusual among pocket meters because it keeps frequency, duty cycle, capacitance and diode test.
          That covers a surprising share of condenser and air-handler work. The gaps are temperature and small current,
          and both sit on the heating side of the trade as much as the cooling side.
        </p>
        <Figure caption={<>Functions both meters share, and those only one of them offers, per Fluke&apos;s spec tabs.</>}>
          <OverlapDiagram />
        </Figure>
        <DataTable
          head={["HVAC task", "Function", "Fluke 17B+", "Fluke 107"]}
          rows={[
            ["Run capacitor µF check", "Capacitance", "Yes, to 1,000 µF", "Yes, to 1,000 µF"],
            ["24 V thermostat and contactor coil voltage", "AC volts", "40.00 V range", "60.00 V range"],
            ["ECM blower PWM command", "Duty cycle", "1–99%", "1–99%"],
            ["Flame sensor signal", "DC microamps", "400.0 µA range", "No"],
            ["Supply and return air", "Temperature", "Type K probe included", "No"],
            ["Temperature split", "Relative mode on temperature", "Yes", "No"],
            ["Voltage sag at compressor start", "MIN MAX on AC volts", "Yes", "No"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Furnace flame sensors: microamps or nothing</h2>
        <p className="text-muted leading-7 mb-4">
          A gas furnace proves its flame by passing a tiny DC current through the flame to a sensor rod. That signal
          is in the low microamps, and the furnace maker&apos;s literature gives the minimum it needs. Reading it means
          putting a meter in series with the sensor lead on a microamp range.
        </p>
        <Figure
          caption={
            <>
              The finest current step each meter can show, in microamps, on a log scale. The 17B+&apos;s 400.0 µA
              range resolves 10,000 times finer than the 107&apos;s 4.000 A range.
            </>
          }
        >
          <BarChart
            log
            items={[
              { label: "17B+ (400.0 µA range)", value: 0.1, display: "0.1 µA", highlight: true },
              { label: "107 (4.000 A range)", value: 1000, display: "1,000 µA (1 mA)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Worked through on an illustrative 4.0 µA reading: Fluke&apos;s ±(1.5% + 3) spec gives 0.06 µA plus three
          0.1 µA counts, about ±0.36 µA, which is plenty to compare against a maker&apos;s minimum. The 107 would show
          0.000 A. If flame sensing is a regular job, see our{" "}
          <Link href="/multimeters/best-multimeters-for-measuring-microamps" className={link}>
            best multimeters for measuring microamps
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-measure-microamps-with-a-multimeter" className={link}>
            how to measure microamps
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Reading a temperature split with relative mode</h2>
        <p className="text-muted leading-7 mb-4">
          A common first look at a cooling system is the temperature split: return air minus supply air across the
          indoor coil. The 17B+ does this with its supplied probe and relative mode, which Fluke&apos;s manual allows on
          temperature.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>Let the system run for several minutes so the readings settle.</li>
          <li>Put the probe in the return grille and wait for a steady figure, for example 24.0 °C (illustrative).</li>
          <li>Press relative. The display zeroes and now shows the difference from that reference.</li>
          <li>Move the probe into a supply register close to the air handler. An illustrative −11.5 °C is your split.</li>
          <li>Compare it with the equipment maker&apos;s expected range before drawing conclusions about charge or airflow.</li>
        </ol>
        <p className="text-muted leading-7">
          Both readings fall in the 17B+&apos;s 0 to 50 °C band, where Fluke specifies ±2 °C for the meter alone. Any
          fixed offset in the probe affects both readings the same way, so it largely cancels in the difference,
          though Fluke doesn&apos;t publish a separate accuracy for relative readings. The 107 has no temperature input,
          so this job needs a separate thermometer. Our{" "}
          <Link href="/multimeters/how-to-use-a-multimeter-for-hvac" className={link}>
            multimeter guide for HVAC
          </Link>{" "}
          covers the electrical checks that usually follow.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Where the 107 holds its own</h2>
        <p className="text-muted leading-7 mb-4">
          Run capacitors are a routine condenser check, and both meters read capacitance to 1,000 µF, so
          the 107 tests them as well as the 17B+. It also reads ECM blower command signals: both meters share the
          same 10 Hz to 100 kHz frequency range at ±(0.1% + 3) and 1% to 99% duty cycle. On a 24 V control circuit the
          two show the same 10 mV step, since 24 V lands on the 17B+&apos;s 40.00 V range and the 107&apos;s 60.00 V range.
        </p>
        <p className="text-muted leading-7">
          The physical differences favor the 107 on rooftops and in attics. It weighs 200 g against 455 g, is 28 mm
          thick, and Fluke rates it for a 1 m drop and gives it a two-year warranty. Both are IP 40, so neither is meant
          for rain. For capacitor procedure, see{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            how to test a fan motor capacitor
          </Link>
          .
        </p>
        <div className="mt-4">
          <KeyIdea title="MIN MAX catches sags, not spikes">
            On the 17B+, MIN MAX on AC volts can record how far supply voltage falls while a compressor pulls its
            starting current. Fluke doesn&apos;t publish the capture speed, so treat it as a check for sustained dips over
            a second or more, not for very brief transients. The 107 has no recording mode.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 17B+ vs 107 for HVAC: which should you buy?</h2>
        <DataTable
          head={["Your HVAC work", "Better fit", "Deciding spec"]}
          rows={[
            ["Residential heating and cooling, one meter", "17B+", "Microamps plus temperature in one case"],
            ["Gas furnace no-heat calls", "17B+", "400.0 µA range for flame-sensor current"],
            ["Cooling startups and temperature splits", "17B+", "Type K probe with relative mode"],
            ["Condenser capacitor swaps on a route", "107", "Same 1,000 µF capacitance at 200 g"],
            ["Rooftop units and attic air handlers", "107", "1 m drop rating, 28 mm thick"],
            ["Variable-speed blower diagnostics", "Either", "Identical frequency and duty-cycle specs"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Neither is True RMS, which matters on variable-speed drives and inverter compressors. If those are a large
          part of your work, our{" "}
          <Link href="/multimeters/best-multimeter-for-hvac-technicians" className={link}>
            HVAC multimeter guide
          </Link>{" "}
          covers True RMS options. The{" "}
          <Link href="/multimeters/fluke-107-review" className={link}>
            Fluke 107 review
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/fluke-17b-plus-review" className={link}>
            Fluke 17B+ review
          </Link>{" "}
          cover each meter in full.
        </p>
      </section>

      <Callout title="Safety at the condenser and furnace">
        Open the disconnect and confirm it dead with a meter you have just checked on a live source before touching
        capacitor or contactor terminals, and discharge the capacitor first. Flame-sensor current is read with the
        furnace firing, so follow the furnace maker&apos;s procedure and keep clear of the burner. Both meters are rated
        CAT III 600V, and reading 1000 V on the 17B+ is permitted only in CAT II locations.
      </Callout>
    </>
  ),
  bottomLine:
    "An HVAC technician who handles heating calls should buy the 17B+: the microamp range for flame sensors and the probe with relative mode for temperature splits are jobs the 107 can't do. The 107 is a capable, tougher pocket meter for capacitor, control-voltage and blower-signal checks, best as a second meter or for a cooling-only route.",
  faqs: [
    {
      question: "Can the Fluke 107 test a furnace flame sensor?",
      answer:
        "No. Flame-sensor signals are a few microamps of DC, and the 107's smallest current range is 4.000 A, where one count is 1 mA. It would read zero. The 17B+ has a 400.0 µA range with 0.1 µA resolution on a 440 mA fused input, which is the right tool for that check.",
    },
    {
      question: "Can the Fluke 17B+ measure the temperature split across an evaporator coil?",
      answer:
        "Yes. Read return air with the supplied Type K probe, press relative to zero the display, then move the probe to a supply register and the meter shows the difference directly. Fluke's manual allows relative mode on temperature. Compare the result with the equipment maker's expected range rather than a generic figure.",
    },
    {
      question: "Is the Fluke 107 good enough for testing AC run capacitors?",
      answer:
        "Yes. Fluke lists capacitance from 50.00 nF to 1,000 µF on the 107, which covers fan and compressor run capacitors. The 17B+ reads 40.00 nF to 1,000 µF, so for this job the two are effectively equal. Open the disconnect and discharge the capacitor before connecting either meter.",
    },
    {
      question: "Will either meter read an ECM blower motor's PWM signal?",
      answer:
        "Both will. The 17B+ and the 107 read frequency from 10 Hz to 100 kHz at ±(0.1% + 3) and duty cycle from 1% to 99%, so either can show the command signal a control board sends to a variable-speed blower. Neither is True RMS, so don't rely on either for the motor's own AC current or voltage.",
    },
    {
      question: "Which meter shows a voltage dip when the compressor starts?",
      answer:
        "The 17B+, using MIN MAX on AC volts, which records the lowest and highest readings while you watch the start. Fluke doesn't publish how fast MIN MAX captures, so treat it as a check for sustained sags rather than brief spikes. The 107 only shows the live reading, so a short dip can be missed.",
    },
    {
      question: "Is the Fluke 107 rugged enough for rooftop HVAC work?",
      answer:
        "It is the tougher of the two on paper: Fluke rates the 107 for a 1 m drop and gives it a two-year warranty, while the 17B+'s spec tab lists no drop rating. Both are IP 40, which means no protection against water, so keep either one out of rain and condensate on a roof.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 17B+ review", href: "/multimeters/fluke-17b-plus-review" },
    { label: "Fluke 107 review", href: "/multimeters/fluke-107-review" },
    { label: "Fluke 17B+ vs Fluke 106", href: "/multimeters/fluke-17b-plus-vs-fluke-106" },
    { label: "Fluke 106 vs Fluke 107", href: "/multimeters/fluke-106-vs-fluke-107" },
    { label: "Best multimeter for HVAC technicians", href: "/multimeters/best-multimeter-for-hvac-technicians" },
    { label: "How to use a multimeter for HVAC", href: "/multimeters/how-to-use-a-multimeter-for-hvac" },
  ],
};

export default function Fluke17BPlusVsFluke107Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
