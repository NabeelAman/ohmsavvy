// Specs per Fluke, checked 2026-11-28 (as recorded on the Picks in src/lib/multimeter-catalog.ts):
// - Fluke 325: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-325 True RMS; AC 40.00 / 400.0 A,
//   ±(2% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; DC 40.00 / 400.0 A ±(2% + 5); AC V 600.0 V ±(1.5% + 5); DC V 600.0 V
//   ±(1.0% + 5); resistance to 40.00 kΩ; continuity ≤30 Ω; capacitance to 1000 µF; frequency 5.0-500.0 Hz; temperature
//   -10.0 to 400.0 °C with Type K probe; max wire 30 mm (600 MCM); backlight, hold, Min/Max; CAT III 600V / CAT IV 300V;
//   2 × AAA; 207 × 75 × 34 mm; 283 g; two-year warranty; TL75 leads and soft case. Display counts, battery life, auto power
//   off, LoZ and AutoHold not stated on the page. Amazon B0091EXB2A buyable 2026-11-28.
// - Fluke 375 FC: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-375-fc True RMS; AC jaw 600.0 A,
//   0.1 A resolution, ±(2% + 5) 10-100 Hz, ±(2.5% + 5) 100-500 Hz; DC 600.0 A ±(2% + 5); iFlex (optional, not included)
//   AC to 2500 A, ±(3% + 5) 5-500 Hz; AC V 1000 V ±(1.5% + 5) 20-500 Hz; DC V 1000 V ±(1% + 5); mV DC 500.0 mV ±(1% + 5);
//   resistance 60 kΩ ±(1% + 5); capacitance 1000 µF ±(1% + 4); frequency 5.0-500.0 Hz ±(0.5% + 5); Min/Max/Avg and inrush;
//   VFD low-pass filter; jaw opening 34 mm; Fluke Connect over Bluetooth, ShareLive video calls; CAT III 1000V / CAT IV
//   600V; IP30 (non-operating); 2 × AA; 249 × 85 × 45 mm; 395 g; three-year warranty; TL75 leads and soft case. No
//   temperature function; display counts, backlight, LoZ, auto power off and battery life not stated on the page. The
//   buttons labelled INRUSH, MIN MAX, "LOG 2sec" and a backlight key are read from the Amazon main photo of B017OVC1U4.
//   Amazon B017OVC1U4 buyable 2026-11-28.
// The inrush curve is an illustrative shape, not a measurement; the 6x figure is a commonly cited rule of thumb, hedged.
// No prices on the page. Neither clamp is hands-on tested by OhmSavvy.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-325-vs-fluke-375-fc";

const all = getAllPicks("multimeters");
const fluke325 = all.find((p) => p.name === "Fluke 325")!;
const fluke375 = all.find((p) => p.name === "Fluke 375 FC")!;

export const metadata = buildMetadata({
  title: "Fluke 325 vs Fluke 375 FC",
  description:
    "Fluke 325 vs Fluke 375 FC: a compact 400 A AC/DC clamp with temperature against a 600 A, 1000 V clamp with inrush and Fluke Connect. Specs and verdict.",
  image: fluke375.image,
  path: "/multimeters/fluke-325-vs-fluke-375-fc",
});

const link = "text-accent hover:underline";

/** Motor start: a brief inrush peak several times the running current, then a settled level. Illustrative shape. */
function InrushDiagram() {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const x = 40 + t * 280;
    let amps: number;
    if (t < 0.05) amps = 0;
    else {
      const k = (t - 0.05) / 0.95;
      amps = 1 + 5 * Math.exp(-k * 9);
    }
    const y = 160 - amps * 20;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg
      viewBox="0 0 340 200"
      className="w-full h-auto"
      role="img"
      aria-label="Graph: when a motor starts, current jumps to an inrush peak around six times its running current for a fraction of a second, then settles; an inrush mode captures the peak, while a normal reading shows only the settled running current"
    >
      <text x="170" y="16" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-foreground">
        Motor start-up current (illustrative)
      </text>
      <line x1="40" x2="40" y1="30" y2="160" className="stroke-border" strokeWidth="1" />
      <line x1="40" x2="324" y1="160" y2="160" className="stroke-border" strokeWidth="1" />
      <text x="34" y="44" fontSize="9" textAnchor="end" className="fill-muted">6×</text>
      <text x="34" y="144" fontSize="9" textAnchor="end" className="fill-muted">1×</text>
      <line x1="40" x2="324" y1="140" y2="140" className="stroke-border" strokeWidth="0.6" strokeDasharray="3 3" />
      <polyline points={pts.join(" ")} fill="none" className="stroke-accent" strokeWidth="2.2" />
      <text x="70" y="36" fontSize="9.5" className="fill-accent">inrush peak: 375 FC INRUSH mode</text>
      <text x="200" y="132" fontSize="9.5" className="fill-foreground">running current</text>
      <text x="182" y="182" fontSize="9.5" textAnchor="middle" className="fill-muted">time after switch-on →</text>
      <text x="182" y="196" fontSize="9" textAnchor="middle" className="fill-muted">fraction of a second to a few seconds</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 325 vs Fluke 375 FC",
  path,
  published: "2026-11-28",
  intro:
    "The Fluke 325 vs Fluke 375 FC question is light-commercial versus industrial. Both are True RMS clamps that read AC and DC current and have Min/Max. The 325 clamps 400 A, reads 600 V, adds temperature and weighs 283 g. The 375 FC clamps 600 A, reads 1000 V, is rated CAT IV 600V, captures inrush, filters drive outputs, logs to a phone over Fluke Connect and accepts an optional iFlex probe for 2500 A AC, but it has no temperature input.",
  a: {
    pick: fluke325,
    imageAlt: "Fluke 325 True RMS clamp meter reading 325.0 A DC",
    chooseIf: [
      "Your work is residential and light commercial, on 120/240 V systems within 600 V",
      "You service HVAC and want contact temperature from the included Type K probe",
      "You want a compact, 283 g clamp that runs on two AAA cells",
    ],
  },
  b: {
    pick: fluke375,
    imageAlt: "Fluke 375 FC True RMS wireless clamp meter reading 600.0 A AC",
    chooseIf: [
      "You work on 277/480 V systems, commercial panels, motor control centers or PV arrays up to 1000 V",
      "You size motor circuits and need to capture starting inrush current",
      "You want readings logged on a phone, or may later add an iFlex probe for big conductors",
    ],
  },
  extraSpecs: [
    { label: "AC current (jaw)", a: "400.0 A, ±(2% + 5) at 45–65 Hz", b: "600.0 A, ±(2% + 5) at 10–100 Hz" },
    { label: "DC current", a: "400.0 A, ±(2% + 5)", b: "600.0 A, ±(2% + 5)" },
    { label: "iFlex input", a: "No", b: "Optional probe, AC to 2500 A, ±(3% + 5)" },
    { label: "AC / DC volts", a: "600 V / 600 V", b: "1000 V / 1000 V, plus 500 mV DC" },
    { label: "Resistance / capacitance", a: "40 kΩ / 1000 µF", b: "60 kΩ / 1000 µF" },
    { label: "Frequency", a: "5–500 Hz", b: "5–500 Hz" },
    { label: "Temperature", a: "-10 to 400 °C, probe included", b: "No" },
    { label: "Inrush / Min/Max", a: "No / Min/Max", b: "Yes / Min/Max/Avg" },
    { label: "VFD low-pass filter", a: "Not listed", b: "Yes" },
    { label: "Wireless", a: "No", b: "Fluke Connect (Bluetooth)" },
    { label: "Jaw", a: "30 mm max conductor", b: "34 mm opening" },
    { label: "Safety rating", a: "CAT III 600V / CAT IV 300V", b: "CAT III 1000V / CAT IV 600V" },
    { label: "Batteries / weight", a: "2 × AAA, 283 g", b: "2 × AA, 395 g" },
    { label: "Warranty", a: "2 years", b: "3 years" },
  ],
  differences: [
    "The 375 FC clamps 600 A AC/DC against 400 A, and an optional iFlex probe takes it to 2500 A AC.",
    "The 375 FC reads 1000 V AC/DC and is rated CAT III 1000V / CAT IV 600V; the 325 stops at 600 V and CAT IV 300V.",
    "Only the 375 FC captures inrush, has a VFD low-pass filter, reads millivolts and logs over Fluke Connect.",
    "Only the 325 measures temperature, with a Type K probe in the box.",
    "The 325 is smaller and lighter: 207 × 75 × 34 mm and 283 g against 249 × 85 × 45 mm and 395 g.",
    "Fluke's warranty is two years on the 325 and three on the 375 FC.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Range and safety rating: the real dividing line</h2>
        <p className="text-muted leading-7 mb-4">
          Most of the feature list follows from one decision Fluke made: the 325 is built for 600 V systems and the
          375 FC for 1000 V. That sets the safety rating, the body size and who each clamp is for. On a 120/240 V home
          the 325 has plenty of margin. On a 277/480 V building service, the 325&apos;s CAT IV 300V rating doesn&apos;t
          cover the service entrance, and 480 V line-to-line leaves little room under its 600 V ceiling; the 375 FC&apos;s
          CAT IV 600V and 1000 V ranges do.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Maximum jaw current in amps (the 375 FC reaches 2500 A AC with the optional iFlex).</>}>
            <BarChart
              items={[
                { label: "Fluke 325", value: 400, display: "400 A" },
                { label: "Fluke 375 FC", value: 600, display: "600 A", highlight: true },
              ]}
            />
          </Figure>
          <Figure caption={<>Maximum measured voltage, AC or DC.</>}>
            <BarChart
              items={[
                { label: "Fluke 325", value: 600, display: "600 V" },
                { label: "Fluke 375 FC", value: 1000, display: "1000 V", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          Accuracy on current is the same ±(2% + 5 counts) on both at mains frequency. At 100 A that is ±2 A plus five
          counts, so about ±2.5 A on the 375 FC&apos;s 0.1 A resolution. The 325 has a separate 40.00 A range, which
          helps on small loads: a 6.00 A reading is good to about ±0.17 A there. DC voltage is ±(1.0% + 5) on the 325
          and ±(1% + 5) on the 375 FC, effectively identical, while AC voltage is ±(1.5% + 5) on both.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Inrush, Min/Max/Avg and data logging</h2>
        <p className="text-muted leading-7 mb-4">
          Both clamps record Min/Max, which catches the highest and lowest reading while you watch a load. The 375 FC
          adds a dedicated INRUSH button and averaging. Inrush matters because a motor or compressor can draw several
          times its running current for a fraction of a second at start-up; a figure around six times is a common rule
          of thumb for across-the-line motor starts, though it varies by motor. A standard reading updates too slowly
          to show that peak, which is what nuisance breaker trips on start-up come down to.
        </p>
        <Figure caption={<>Illustrative shape: the start-up peak a normal reading misses and an inrush mode captures.</>}>
          <InrushDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Data logging is the other split. The 375 FC sends readings to a phone over Bluetooth with the Fluke Connect
          app, and its keypad shows a LOG function, so you can leave it clamped on a circuit and review the trend later,
          or share a live reading on a ShareLive video call. The 325 has no wireless link and no logging, just hold and
          Min/Max on the meter. If you document readings for customers or chase intermittent overloads, that
          difference alone can decide it.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Auto V/LoZ, AutoHold, display and battery life</h2>
        <p className="text-muted leading-7 mb-4">
          Several features buyers ask about aren&apos;t on Fluke&apos;s product pages for either clamp. Fluke doesn&apos;t
          list a LoZ (low-impedance) voltage mode or AutoHold for the 325 or the 375 FC, so don&apos;t buy either for
          ghost-voltage work; a meter like the Fluke 117 does that. Neither page states display counts, auto-ranging
          behavior, auto power-off timing or battery life. What is stated: the 325 has a backlight and runs on two AAA
          cells; the 375 FC runs on two AA cells, and its keypad in the Amazon photo shows a backlight key. Both come
          with TL75 test leads and a soft case.
        </p>
        <p className="text-muted leading-7 mb-4">
          Jaw shape differs. The 325 takes a conductor up to 30 mm (600 MCM) in a slim body. The 375 FC opens to 34 mm,
          and for conductors that won&apos;t fit, crowded panels or bus bars, the optional iFlex flexible probe loops
          around them and reads AC current to 2500 A at ±(3% + 5). The 375 FC also filters drive outputs with a VFD
          low-pass filter, which steadies voltage and current readings on variable-frequency drives.
        </p>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Residential service calls", "Fluke 325", "Compact, 600 V, AC/DC amps and temperature"],
            ["HVAC: superheat and supply air temps", "Fluke 325", "Type K probe included; the 375 FC has no temperature"],
            ["Motor and compressor starting current", "Fluke 375 FC", "Dedicated inrush capture"],
            ["277/480 V commercial and industrial panels", "Fluke 375 FC", "1000 V, CAT IV 600V"],
            ["Variable-frequency drive outputs", "Fluke 375 FC", "VFD low-pass filter"],
            ["Large feeders and bus bars", "Fluke 375 FC", "Optional iFlex to 2500 A"],
            ["Recording readings for reports", "Fluke 375 FC", "Fluke Connect logging"],
          ]}
        />
        <div className="mt-4">
          <KeyIdea title="Want inrush and iFlex in the box?">
            The 375 FC&apos;s iFlex probe is optional. The 376 FC ships with one and raises the jaw to 999.9 A; see{" "}
            <Link href="/multimeters/fluke-376-fc-vs-fluke-902-fc" className={link}>
              Fluke 376 FC vs Fluke 902 FC
            </Link>
            . For the step below the 325, read{" "}
            <Link href="/multimeters/fluke-323-vs-fluke-325" className={link}>
              Fluke 323 vs Fluke 325
            </Link>
            .
          </KeyIdea>
        </div>
        <div className="mt-4">
          <Callout title="Rate the clamp for the system">
            Use a clamp only within its rated voltage and category. The 325&apos;s CAT IV 300V rating doesn&apos;t cover a
            480 V service entrance; the 375 FC&apos;s CAT IV 600V does. Wear PPE suited to the panel&apos;s arc-flash
            rating, keep fingers behind the jaw barrier, never clamp bare live conductors, and leave service-entrance
            work to a licensed electrician.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Choose the Fluke 325 for residential, HVAC and light-commercial work within 600 V: it reads AC and DC amps, adds temperature, and is compact and light. Choose the Fluke 375 FC for 277/480 V and industrial work: 600 A, 1000 V, CAT IV 600V, inrush, a VFD filter, Fluke Connect logging and an iFlex option, at the cost of temperature and size.",
  faqs: [
    {
      question: "Are clamp meters better than multimeters?",
      answer:
        "For current, usually yes: a clamp like the 325 or 375 FC reads hundreds of amps without opening the circuit, where a multimeter's leads stop around 10 A. For small currents, precise DC voltage and electronics work, a multimeter is better. Both of these clamps also read voltage, resistance and capacitance through test leads.",
    },
    {
      question: "How do I choose the best Fluke clamp meter for my work?",
      answer:
        "Start with voltage and category: 600 V and CAT IV 300V clamps like the 323 and 325 suit homes and light commercial; 1000 V, CAT IV 600V clamps like the 375 FC and 376 FC suit industrial work. Then add the functions you need: DC amps, temperature, microamps for HVAC, inrush, or wireless logging.",
    },
    {
      question: "Does the Fluke 375 FC measure temperature?",
      answer:
        "No. Fluke's spec table lists only operating and storage temperature for the 375 FC, not a temperature measurement function. If you need contact temperature on the clamp, the Fluke 325 includes a Type K thermocouple and reads -10 to 400 °C, and the HVAC-focused Fluke 902 FC also measures temperature.",
    },
    {
      question: "Is the iFlex probe included with the Fluke 375 FC?",
      answer:
        "No. Fluke lists the iFlex flexible probe as optional for the 375 FC. With it, the clamp reads AC current to 2500 A at ±(3% + 5) on conductors too large or awkward for the 34 mm jaw. The Fluke 376 FC is the model that ships with an iFlex probe.",
    },
    {
      question: "Does the Fluke 325 have a LoZ mode?",
      answer:
        "Fluke's 325 product page doesn't list a LoZ or Auto-V function, and neither does the 375 FC page. If you need to separate ghost voltage from real voltage, use a meter that lists LoZ, such as the Fluke 117 or 114, alongside the clamp.",
    },
  ],
  roundup: { label: "Read the clamp meter buying guide", href: "/multimeters/clamp-meter-buying-guide" },
  related: [
    { label: "Fluke 323 vs Fluke 325", href: "/multimeters/fluke-323-vs-fluke-325" },
    { label: "Fluke 376 FC vs Fluke 902 FC", href: "/multimeters/fluke-376-fc-vs-fluke-902-fc" },
    { label: "How to measure AC current with a clamp meter", href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter" },
    { label: "Best multimeters for solar panel testing", href: "/multimeters/best-multimeters-for-solar-panel-testing" },
    { label: "CAT III vs CAT IV multimeters", href: "/multimeters/cat-iii-vs-cat-iv-multimeter" },
  ],
};

export default function Fluke325VsFluke375FcPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
