// Specs per Fluke, checked 2026-11-28:
// - Fluke 376 FC: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-376-fc (as on the Pick in
//   src/lib/multimeter-catalog.ts): True RMS; AC jaw 999.9 A, ±(2% + 5) 10-100 Hz, ±(2.5% + 5) 100-500 Hz; DC 999.9 A
//   ±(2% + 5); iFlex AC to 2500 A, ±(3% + 5) 5-500 Hz, probe included (18 in or 36 in by model), 7.5 mm probe diameter,
//   1.8 m cable; AC V 1000 V ±(1% + 5); DC V 1000 V ±(1% + 5); mV DC 500.0 mV; resistance 60 kΩ ±(1% + 5); capacitance
//   1000 µF ±(1% + 4); frequency 5.0-500.0 Hz; inrush and Min/Max/Avg; low-pass (VFD) filter; jaw opening 34 mm; Fluke
//   Connect (Bluetooth); CAT III 1000V / CAT IV 600V; IP30 (non-operating); 2 × AA; 249 × 85 × 45 mm; 395 g; TL75 leads,
//   TPAK magnetic strap, soft case. Warranty, temperature, display counts and battery life not stated on the page.
//   Amazon B017OVC2QM buyable 2026-11-28.
// - Fluke 902 FC: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-902-fc spec table: True RMS;
//   AC 600.0 A, ±(2.0% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; no DC amps; DC µA 200 µA, 0.1 µA, ±(1% + 5); AC V 600.0 V
//   ±(1.5% + 5); DC V 600.0 V ±(1.5% + 5); resistance 600 Ω / 6 kΩ / 60 kΩ ±(1% + 5); continuity ≤30 Ω; capacitance
//   100.0 / 1000 µF ±(1% + 4); contact temperature -40 to 400 °C ±(1% + 8) in the spec table but -10 to 400 °C in the
//   overview (conflict stated on the page); backlit display; Min/Max; Fluke Connect with ShareLive; CAT III 600V / CAT IV
//   300V; IP30 (non-operating); 2 × AA; 230 × 83.7 × 45.4 mm; 419 g; TL75 leads, 80BK temperature probe, soft case.
//   Inrush, jaw opening and warranty not stated on the page. Amazon B01BENTS7M buyable 2026-11-28.
// Hall-effect DC sensing and the analog/digital clamp history are standard background. The flame-sensor figures (a few
// µA typical, roughly 1 µA or less suggesting a weak signal) are commonly cited service guidance, hedged on the page;
// always follow the furnace maker's specification. No prices. Neither clamp is hands-on tested by OhmSavvy.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-376-fc-vs-fluke-902-fc";

const all = getAllPicks("multimeters");
const fluke376 = all.find((p) => p.name === "Fluke 376 FC")!;
const fluke902 = all.find((p) => p.name === "Fluke 902 FC")!;

export const metadata = buildMetadata({
  title: "Fluke 376 FC vs Fluke 902 FC",
  description:
    "Fluke 376 FC vs 902 FC: a 999.9 A AC/DC clamp with iFlex to 2500 A against an HVAC clamp with a 200 µA flame-sensor range and temperature. Which to buy.",
  image: fluke376.image,
  path: "/multimeters/fluke-376-fc-vs-fluke-902-fc",
});

const link = "text-accent hover:underline";

/** Two ways the meters connect: iFlex coil around a big conductor (376 FC), test leads in series with a flame rod (902 FC). */
function ConnectionDiagram() {
  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: on the left the Fluke 376 FC's flexible iFlex coil wraps around a large bus bar to read AC current up to 2500 amps; on the right the Fluke 902 FC's test leads are placed in series with a furnace flame sensor wire to read a few microamps of DC current"
    >
      <text x="85" y="16" fontSize="10.5" fontWeight="600" textAnchor="middle" className="fill-foreground">376 FC: iFlex loop</text>
      <text x="255" y="16" fontSize="10.5" fontWeight="600" textAnchor="middle" className="fill-foreground">902 FC: µA in series</text>
      <rect x="66" y="30" width="38" height="120" rx="3" className="fill-surface stroke-foreground" strokeWidth="1.5" />
      <text x="85" y="94" fontSize="9" textAnchor="middle" className="fill-foreground">bus</text>
      <ellipse cx="85" cy="90" rx="48" ry="16" fill="none" className="stroke-accent" strokeWidth="3" />
      <line x1="133" x2="150" y1="90" y2="150" className="stroke-accent" strokeWidth="2" />
      <rect x="20" y="166" width="130" height="50" rx="6" className="fill-surface stroke-accent" strokeWidth="1.2" />
      <text x="85" y="184" fontSize="9.5" textAnchor="middle" className="fill-foreground">AC current to 2500 A</text>
      <text x="85" y="200" fontSize="9.5" textAnchor="middle" className="fill-muted">±(3% + 5), 5–500 Hz</text>
      <rect x="196" y="40" width="44" height="22" rx="4" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="218" y="55" fontSize="9" textAnchor="middle" className="fill-foreground">control</text>
      <rect x="272" y="40" width="52" height="22" rx="4" className="fill-surface stroke-border" strokeWidth="1" />
      <text x="298" y="55" fontSize="9" textAnchor="middle" className="fill-foreground">flame rod</text>
      <line x1="218" x2="218" y1="62" y2="100" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="298" x2="298" y1="62" y2="100" className="stroke-foreground" strokeWidth="1.5" />
      <rect x="226" y="92" width="64" height="40" rx="6" className="fill-surface stroke-accent" strokeWidth="1.2" />
      <text x="258" y="110" fontSize="9" textAnchor="middle" className="fill-foreground">meter</text>
      <text x="258" y="124" fontSize="9" textAnchor="middle" className="fill-accent">µA DC</text>
      <line x1="218" x2="226" y1="100" y2="100" className="stroke-foreground" strokeWidth="1.5" />
      <line x1="290" x2="298" y1="100" y2="100" className="stroke-foreground" strokeWidth="1.5" />
      <rect x="190" y="166" width="140" height="50" rx="6" className="fill-surface stroke-accent" strokeWidth="1.2" />
      <text x="260" y="184" fontSize="9.5" textAnchor="middle" className="fill-foreground">200 µA range, 0.1 µA</text>
      <text x="260" y="200" fontSize="9.5" textAnchor="middle" className="fill-muted">±(1% + 5)</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 376 FC vs Fluke 902 FC",
  path,
  published: "2026-11-28",
  intro:
    "Fluke 376 FC vs Fluke 902 FC is less a head-to-head than a choice of trade. Both are True RMS clamps with capacitance, Min/Max and Fluke Connect wireless. The 376 FC is an electrician's high-current clamp: 999.9 A AC/DC in the jaw, an included iFlex probe for AC to 2500 A, 1000 V and CAT IV 600V. The 902 FC is an HVAC technician's clamp: 600 A AC, a 200 µA DC range for flame sensors and contact temperature, within 600 V.",
  a: {
    pick: fluke376,
    imageAlt: "Fluke 376 FC True RMS clamp meter reading 999.9 A AC",
    chooseIf: [
      "You measure feeders, switchgear, large motors or PV arrays where currents run to hundreds or thousands of amps",
      "You need DC amps through the jaw, for battery systems, DC drives or solar",
      "You work on 277/480 V or up to 1000 V systems and need CAT IV 600V",
    ],
  },
  b: {
    pick: fluke902,
    imageAlt: "Fluke 902 FC True RMS HVAC clamp meter, front view",
    chooseIf: [
      "You service furnaces and need to read flame-sensor microamps without a second meter",
      "You want contact temperature for superheat, subcooling and supply/return air with the included probe",
      "Your work is residential and light-commercial HVAC within 600 V",
    ],
  },
  extraSpecs: [
    { label: "AC current (jaw)", a: "999.9 A, ±(2% + 5) at 10–100 Hz", b: "600.0 A, ±(2.0% + 5) at 45–65 Hz" },
    { label: "DC current", a: "999.9 A, ±(2% + 5)", b: "No DC amps; 200 µA DC range, ±(1% + 5)" },
    { label: "iFlex", a: "Included, AC to 2500 A", b: "No" },
    { label: "AC / DC volts", a: "1000 V, ±(1% + 5) / ±(1% + 5)", b: "600 V, ±(1.5% + 5) / ±(1.5% + 5)" },
    { label: "Resistance", a: "60 kΩ, ±(1% + 5)", b: "60 kΩ, ±(1% + 5)" },
    { label: "Capacitance", a: "1000 µF, ±(1% + 4)", b: "1000 µF, ±(1% + 4)" },
    { label: "Temperature", a: "No", b: "-40 to 400 °C per spec table (-10 °C in overview), 80BK probe" },
    { label: "Inrush / Min/Max", a: "Yes / Min/Max/Avg", b: "Not listed / Min/Max" },
    { label: "VFD low-pass filter", a: "Yes", b: "Not listed" },
    { label: "Wireless", a: "Fluke Connect", b: "Fluke Connect" },
    { label: "Safety rating", a: "CAT III 1000V / CAT IV 600V", b: "CAT III 600V / CAT IV 300V" },
    { label: "Size / weight", a: "249 × 85 × 45 mm, 395 g", b: "230 × 83.7 × 45.4 mm, 419 g" },
    { label: "Batteries", a: "2 × AA", b: "2 × AA" },
  ],
  differences: [
    "The 376 FC reads DC amps to 999.9 A through the jaw; the 902 FC reads no DC amps, only DC microamps to 200 µA through the leads.",
    "The 376 FC's jaw reaches 999.9 A and its included iFlex probe 2500 A AC; the 902 FC's jaw stops at 600 A.",
    "Only the 902 FC measures contact temperature, with an 80BK probe in the box.",
    "The 376 FC reads to 1000 V and is rated CAT IV 600V; the 902 FC stops at 600 V and CAT IV 300V.",
    "Only the 376 FC lists inrush capture and a VFD low-pass filter.",
    "Both read resistance to 60 kΩ and capacitance to 1000 µF at the same accuracy, and both log over Fluke Connect.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Analog vs digital clamp meters, briefly</h2>
        <p className="text-muted leading-7 mb-4">
          Older analog clamp meters used a moving needle driven by the jaw&apos;s current transformer. They read AC
          amps only, needed you to estimate between scale marks, and couldn&apos;t record anything. Digital clamps like
          both of these convert the reading to numbers, calculate True RMS on distorted waveforms, and add functions
          through the test leads. Add a Hall-effect sensor to the jaw and a digital clamp reads DC as well, which is
          how the 376 FC measures DC amps. Both of these are digital clamps with wireless links; the decision is about
          which measurements you need.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Similarities between the 376 FC and 902 FC</h2>
        <p className="text-muted leading-7 mb-4">
          On the shared functions they are closer than the model numbers suggest. Resistance runs to 60 kΩ at ±(1% + 5)
          on both, capacitance to 1000 µF at ±(1% + 4) on both, and AC jaw current at mains frequency is specified at
          2% plus five counts on both. Each runs on two AA cells, is rated IP30 when not operating, records Min/Max and
          sends readings to a phone with Fluke Connect, including ShareLive video calls on the 902 FC&apos;s page. Both
          come with TL75 test leads and a soft case.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Highest AC current in amps: 376 FC jaw and iFlex against the 902 FC jaw.</>}>
            <BarChart
              items={[
                { label: "376 FC iFlex", value: 2500, display: "2500 A", highlight: true },
                { label: "376 FC jaw", value: 999.9, display: "999.9 A" },
                { label: "902 FC jaw", value: 600, display: "600 A" },
              ]}
            />
          </Figure>
          <Figure caption={<>Smallest DC current step: 0.1 A on the 376 FC against 0.1 µA on the 902 FC (log scale, in µA).</>}>
            <BarChart
              log
              items={[
                { label: "Fluke 376 FC", value: 100000, display: "0.1 A" },
                { label: "Fluke 902 FC", value: 0.1, display: "0.1 µA", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Differences that decide it</h2>
        <p className="text-muted leading-7 mb-4">
          The two charts above show the split: one clamp is built to read very large currents, the other very small
          ones. The 376 FC&apos;s DC jaw and iFlex make it the tool for a 400 A feeder, a battery bank or a PV combiner;
          its 1000 V ranges and CAT IV 600V rating suit commercial and industrial service. The 902 FC&apos;s 200 µA range
          is there for flame rectification: a furnace&apos;s control proves flame by passing a tiny DC current through
          the flame rod, and a weak reading is one of the most common causes of a furnace that lights and then shuts
          down. Service guidance commonly cites a few microamps as a healthy signal and around 1 µA or less as weak,
          but the furnace maker&apos;s figure is the one that counts.
        </p>
        <Figure caption={<>How each meter connects for its signature measurement. Simplified.</>}>
          <ConnectionDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Accuracy arithmetic shows why the microamp range matters. On the 902 FC, a 3.0 µA flame-rod reading is good to
          ±(0.03 µA + 0.5 µA), about ±0.5 µA, which is enough to tell a healthy signal from a weak one. The 376 FC&apos;s
          finest DC current step through the jaw is 0.1 A, a hundred thousand times coarser, so it can&apos;t see a flame
          signal at all. In the other direction, the 902 FC can&apos;t read the DC current of a 48 V battery bank and
          its jaw stops at 600 A AC, so it can&apos;t check a large feeder.
        </p>
        <div className="mt-4">
          <KeyIdea title="The temperature spec conflict">
            Fluke&apos;s 902 FC page lists contact temperature as -40 to 400 °C in its spec table but -10 to 400 °C in the
            feature overview. For refrigerant-line and air temperatures the difference rarely matters, but if you need
            readings below -10 °C, confirm with Fluke before relying on it. The 376 FC has no temperature function.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recommendation: which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Furnace flame-sensor diagnosis", "Fluke 902 FC", "200 µA DC range with 0.1 µA resolution"],
            ["Superheat, subcooling, supply/return air", "Fluke 902 FC", "Temperature with 80BK probe included"],
            ["Run capacitors on condensers and blowers", "Either", "Both read 1000 µF at ±(1% + 4)"],
            ["Feeders, switchgear and bus bars", "Fluke 376 FC", "999.9 A jaw, iFlex to 2500 A"],
            ["Battery banks, DC drives, PV strings", "Fluke 376 FC", "DC amps to 999.9 A, 1000 V DC"],
            ["Motor starting current", "Fluke 376 FC", "Inrush capture"],
            ["480 V service entrances", "Fluke 376 FC", "CAT IV 600V"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want the 376 FC&apos;s 1000 V class without the iFlex probe and with a 600 A jaw, the{" "}
          <Link href="/multimeters/fluke-325-vs-fluke-375-fc" className={link}>
            Fluke 325 vs Fluke 375 FC
          </Link>{" "}
          comparison covers it. HVAC technicians comparing clamps should also read our{" "}
          <Link href="/multimeters/best-multimeter-for-hvac-technicians" className={link}>
            HVAC multimeter guide
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-test-a-flame-sensor-with-a-multimeter" className={link}>
            how to test a flame sensor
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Respect the rating and the panel">
            The 902 FC&apos;s CAT IV 300V rating doesn&apos;t cover a 480 V service entrance; the 376 FC&apos;s CAT IV 600V
            does. Wrap an iFlex probe only around insulated conductors, wear PPE suited to the panel&apos;s arc-flash
            label, and turn off and lock out power before connecting leads in series with a flame sensor. If you smell
            gas, leave the building and call your gas utility or 911.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Fluke 902 FC if you work on HVAC equipment: it reads flame-sensor microamps, temperature and capacitance, and its 600 A jaw covers residential and light-commercial units. Buy the Fluke 376 FC if you're an electrician or industrial tech: 999.9 A AC/DC, an included iFlex probe to 2500 A, inrush, 1000 V and CAT IV 600V.",
  faqs: [
    {
      question: "Which is more accurate, a clamp meter or a multimeter?",
      answer:
        "For voltage and small currents, a good multimeter is usually more accurate; a meter like the Fluke 87V specifies DC volts far tighter than the ±(1% + 5) of the 376 FC. For large currents a clamp is the practical choice, since a multimeter's leads stop near 10 A. Both clamps here specify AC current at about 2% plus five counts.",
    },
    {
      question: "Are cheap clamp meters accurate?",
      answer:
        "Some are reasonably accurate on clean AC loads, but many are average-responding rather than True RMS, carry lower CAT ratings, or don't publish a full accuracy table. On electronic loads an average-responding clamp can read well off. Check for True RMS, a published accuracy spec and a CAT rating that suits your panel before trusting one.",
    },
    {
      question: "Which company makes the best clamp meters?",
      answer:
        "There's no single answer; it depends on the job. Fluke, Klein Tools, Fieldpiece and others each publish full specifications, and HVAC-focused brands often add features for that trade. Compare the specific model's True RMS, CAT rating, current ranges and special functions such as microamps or inrush, rather than choosing on brand alone.",
    },
    {
      question: "Can a clamp meter measure DC amps?",
      answer:
        "Only if its jaw has a Hall-effect sensor. The Fluke 376 FC reads DC current to 999.9 A through the jaw. The Fluke 902 FC doesn't measure DC amps; its only DC current function is the 200 µA range through the test leads, meant for flame sensors. Fluke's 323 also reads AC only, while the 325 reads DC.",
    },
    {
      question: "Does the Fluke 376 FC come with the iFlex probe?",
      answer:
        "Yes. Fluke lists an iFlex flexible current probe in the 376 FC box, 18 or 36 inches depending on the model, along with a TPAK magnetic strap. With it the clamp reads AC current to 2500 A. The 375 FC is the similar model without the probe and with a 600 A jaw.",
    },
    {
      question: "Can the Fluke 902 FC test a flame sensor?",
      answer:
        "Yes. Its 200 µA DC range has 0.1 µA resolution, so you can read flame-rectification current by placing the test leads in series with the flame-sensor wire. Compare the reading with the furnace maker's minimum. The Fluke 376 FC can't do this, because its smallest DC current step is 0.1 A.",
    },
  ],
  roundup: { label: "Read the clamp meter buying guide", href: "/multimeters/clamp-meter-buying-guide" },
  related: [
    { label: "Fluke 325 vs Fluke 375 FC", href: "/multimeters/fluke-325-vs-fluke-375-fc" },
    { label: "Fluke 323 vs Fluke 325", href: "/multimeters/fluke-323-vs-fluke-325" },
    { label: "Best multimeter for HVAC technicians", href: "/multimeters/best-multimeter-for-hvac-technicians" },
    { label: "How to test a flame sensor with a multimeter", href: "/multimeters/how-to-test-a-flame-sensor-with-a-multimeter" },
    { label: "Fieldpiece SC260 vs Fieldpiece SC480", href: "/multimeters/fieldpiece-sc260-vs-fieldpiece-sc480" },
  ],
};

export default function Fluke376FcVsFluke902FcPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
