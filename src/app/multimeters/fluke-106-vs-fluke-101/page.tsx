// Specs per Fluke, checked 2026-10-26:
// - Fluke 106 product page and spec tab: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-106
// - Fluke 106 datasheet (2-year warranty): https://media.fluke.com/715a70ff-286c-4b33-bc8c-b38b0159a2c1_original%20file.pdf
// - Fluke 106/107 Users Manual (three jacks: 10 A, COM, V/Ω; continuity below 70 Ω; auto power off 20 min):
//   https://media.fluke.com/8eaf269b-51d3-435f-9e69-b10800c0e4df_original%20file.pdf
// - Fluke 101 product page (India; not on fluke.com US): https://www.fluke.com/en-in/product/electrical-testing/digital-multimeters/fluke-101
//   (130 × 65 × 27 mm, 160 g, 1-year warranty, 1 m drop, frequency 10 Hz to 100 kHz, duty cycle 0.1% to 99.9%,
//   diode and continuity with buzzer, two AAA)
// Fixed 2026-10-26: the 101's duty-cycle range was given as 1–99%; Fluke's 101 page lists 0.1% to 99.9%.
// Rewritten 2026-12-11 around RV and camper use. Load currents, run hours and generator readings are illustrative; the
// 106 10 A range time limit is as stated on /multimeters/fluke-15b-plus-vs-fluke-106. Accuracy figures are spec arithmetic.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/fluke-106-vs-fluke-101";

export const metadata = buildMetadata({
  title: "Fluke 106 vs Fluke 101",
  description:
    "Fluke 106 vs Fluke 101 for RVs and campers: 12 V load current to 10A for a battery budget, or generator frequency and diode tests in a 160 g Fluke.",
  image: picks.find((p) => p.name === "Fluke 106")!.image,
  path: "/multimeters/fluke-106-vs-fluke-101",
});

const link = "text-accent hover:underline";

/** Input jacks seen from the front: the 106 has a separate 10A jack, the 101 only two. */
function JackDiagram() {
  const jack = (x: number, label: string, accent = false) => (
    <g key={label}>
      <circle cx={x} cy="40" r="13" className={accent ? "fill-accent/20 stroke-accent" : "fill-surface stroke-foreground"} strokeWidth="1.6" />
      <circle cx={x} cy="40" r="4.5" className="fill-foreground" />
      <text x={x} y="72" fontSize="10" textAnchor="middle" className="fill-muted">{label}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 340 120" className="w-full h-auto" role="img" aria-label="Input jacks: the Fluke 106 has three, including a 10 amp jack; the Fluke 101 has two">
      <text x="80" y="14" fontSize="11" textAnchor="middle" className="fill-foreground">Fluke 106</text>
      {[jack(35, "10A", true), jack(80, "COM"), jack(125, "V Ω")]}
      <text x="255" y="14" fontSize="11" textAnchor="middle" className="fill-foreground">Fluke 101</text>
      {[jack(225, "COM"), jack(285, "V Ω Hz")]}
      <line x1="170" y1="20" x2="170" y2="100" className="stroke-border" strokeDasharray="3 3" />
      <text x="170" y="114" fontSize="9" textAnchor="middle" className="fill-muted">No current jack on the 101, so no current measurement</text>
    </svg>
  );
}

/** Where the current flows when the 106 measures amps: through the 10 A jack, a fuse and a low-value shunt. */
function SeriesCurrentDiagram() {
  return (
    <svg
      viewBox="0 0 340 160"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: to read current, the Fluke 106 is placed in series with the load so the full current passes in through its 10 amp jack, through an internal 11 amp fuse and a shunt, and out through COM"
    >
      <g className="stroke-foreground fill-none" strokeWidth="1.6" strokeLinecap="round">
        <path d="M30 40 H120 M220 40 H310 V120 H30 V40" />
      </g>
      <rect x="20" y="70" width="20" height="30" rx="3" className="fill-surface stroke-foreground" strokeWidth="1.4" />
      <text x="30" y="89" fontSize="9" textAnchor="middle" className="fill-foreground">+</text>
      <text x="14" y="112" fontSize="9" textAnchor="end" className="fill-muted">supply</text>
      <rect x="290" y="65" width="40" height="34" rx="4" className="fill-surface stroke-foreground" strokeWidth="1.4" />
      <text x="310" y="86" fontSize="9.5" textAnchor="middle" className="fill-foreground">Load</text>
      <rect x="120" y="18" width="100" height="44" rx="6" className="fill-accent/10 stroke-accent" strokeWidth="1.8" />
      <text x="133" y="35" fontSize="9" className="fill-accent">10A</text>
      <path d="M150 32 h8 l3 -5 l4 10 l4 -10 l4 10 l3 -5 h8" className="stroke-accent fill-none" strokeWidth="1.3" />
      <text x="200" y="35" fontSize="9" className="fill-accent">COM</text>
      <text x="170" y="54" fontSize="8.5" textAnchor="middle" className="fill-muted">11 A fuse + shunt</text>
      <text x="170" y="12" fontSize="9.5" textAnchor="middle" className="fill-foreground">Fluke 106 in series</text>
      <text x="170" y="140" fontSize="9" textAnchor="middle" className="fill-muted">All the load current passes through the meter. The 101 has no such path.</text>
      <text x="170" y="154" fontSize="9" textAnchor="middle" className="fill-muted">Leads on the V jack across a supply in this setup would be a short circuit.</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "multimeters",
  heading: "Fluke 106 vs Fluke 101",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "For an RV, camper van or boat, the Fluke 106 is the more useful pocket meter, because it measures DC current to 10A and so can show what each 12 V load takes from the house battery. The Fluke 101 can't read current, but it reads frequency to check a generator or inverter at 60 Hz and has a diode test for isolator and solar diodes. Their voltage specs are identical, so battery checks don't decide it.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 106")!,
    imageAlt: "Fluke 106 digital multimeter, front view",
    chooseIf: [
      "You boondock and want to measure each 12 V load to build a battery budget",
      "You suspect a 12 V appliance, such as a water pump or vent fan, is drawing more than its label",
      "You want a two-year warranty on a model Fluke sells in the US",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 101")!,
    imageAlt: "Fluke 101 compact digital multimeter, front view",
    chooseIf: [
      "You run a portable generator and want to check its output frequency under load",
      "You have a diode-type battery isolator or solar blocking diodes to test",
      "Your shore power and battery checks are voltage only, and you want the smallest Fluke: 160 g",
    ],
  },
  extraSpecs: [
    { label: "Current", a: "4.000A and 10.00A ranges, AC/DC, ±(1.5% + 3)", b: "None (two jacks only)" },
    { label: "Max voltage", a: "600V AC/DC", b: "600V AC/DC" },
    { label: "DC volts accuracy", a: "±(0.5% + 3)", b: "0.5% + 3" },
    { label: "Resistance", a: "Up to 40 MΩ", b: "Up to 40 MΩ" },
    { label: "Capacitance", a: "50 nF to 1,000 µF", b: "Fluke's sources conflict: 100 µF or 1,000 µF" },
    { label: "Frequency / duty cycle", a: "No", b: "10 Hz to 100 kHz; duty cycle 0.1% to 99.9%" },
    { label: "Diode test", a: "No", b: "Yes" },
    { label: "Size", a: "142 × 69 × 28 mm", b: "130 × 65 × 27 mm" },
    { label: "Weight", a: "200 g", b: "160 g" },
    { label: "Battery", a: "2 × AAA, 200 h minimum", b: "2 × AAA (life not stated)" },
    { label: "Warranty", a: "2 years", b: "1 year" },
    { label: "US availability", a: "Sold on fluke.com US", b: "Not on fluke.com US; Amazon listing is an import" },
  ],
  differences: [
    "Current: the 106 reads DC and AC current on 4.000 A and 10.00 A ranges through a jack fused at 11 A; the 101 has two jacks and no current function.",
    "Frequency: the 101 reads 10 Hz to 100 kHz and duty cycle; the 106 has neither.",
    "Diode test: the 101 has one; Fluke lists diode test as a 107 feature in the 106/107 family.",
    "Identical: both are 6,000-count meters with 6.000 / 60.00 / 600.0 V ranges and ±(0.5% + 3) DC volts, so a house battery reads the same on either.",
    "Size: 142 × 69 × 28 mm and 200 g for the 106, 130 × 65 × 27 mm and 160 g for the 101; both run on two AAA cells.",
    "Support: the 106 carries two years and is sold by Fluke US; the 101 carries one year and reaches the US as an import.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What a 12 V camper asks of a meter</h2>
        <p className="text-muted leading-7 mb-4">
          An RV electrical system has three parts worth measuring: the 12 V house battery and its loads, the 120 V
          side fed by shore power or a generator, and the charging gear in between. The two pocket Flukes split that
          list neatly, and the difference starts with their input jacks.
        </p>
        <Figure caption={<>The 106 adds a third, 10 A jack; the 101 has only COM and the volts-ohms input.</>}>
          <JackDiagram />
        </Figure>
        <DataTable
          head={["RV check", "Fluke 106", "Fluke 101"]}
          rows={[
            ["House battery resting voltage", "60.00 V range, 0.01 V", "Identical"],
            ["Current of a 12 V pump, fan or fridge", "4.000 A or 10.00 A range", "Not possible"],
            ["Shore-power voltage at a receptacle", "Yes, CAT III 600V", "Yes, CAT III 600V"],
            ["Generator or inverter frequency", "Not possible", "10 Hz to 100 kHz"],
            ["Battery isolator or solar diode", "No diode test", "Diode test"],
            ["Fuse or wire continuity", "Yes", "Yes"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Building a battery budget with the 106</h2>
        <p className="text-muted leading-7 mb-4">
          Off-grid camping comes down to amp-hours: each load&apos;s current multiplied by the hours it runs, summed and
          compared with what the battery can usefully give. Label ratings are a starting point; measuring each load
          tells you what it really takes. With the 106 you open the load&apos;s positive feed, typically at its fuse, and
          put the meter in series through the 10 A jack.
        </p>
        <Figure caption={<>Reading a load&apos;s current: the 106 sits in series, and the full current flows through its fused jack.</>}>
          <SeriesCurrentDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The figures below are an illustrative example of the arithmetic, not measured loads. A compressor fridge
          that draws 3.20 A while running and runs a third of the time uses 3.20 × 8 = 25.6 Ah a day.
        </p>
        <Figure
          caption={
            <>
              Illustrative daily amp-hours by load: measured current × hours of use. Example values for the arithmetic,
              not readings from any specific RV.
            </>
          }
        >
          <BarChart
            items={[
              { label: "Fridge, 3.20 A × 8 h", value: 25.6, display: "25.6 Ah", highlight: true },
              { label: "Vent fan, 1.50 A × 6 h", value: 9, display: "9.0 Ah" },
              { label: "LED lights, 0.80 A × 5 h", value: 4, display: "4.0 Ah" },
              { label: "Water pump, 4.00 A × 0.5 h", value: 2, display: "2.0 Ah" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          That example totals 40.6 Ah a day. On the 4.000 A range, the fridge&apos;s 3.20 A reading carries ±(1.5% + 3
          counts): 0.048 A plus 0.003 A, about ±0.05 A, which is far finer than the budget needs. Fluke rates the 10 A
          range for limited periods, so use the 4.000 A range wherever the load allows. The 101 can&apos;t take part in this
          job at all; with it you are left with label ratings.
        </p>
        <p className="text-muted leading-7">
          Small standby loads are a different matter. A propane detector or stereo memory might draw tens of
          milliamps, where the 106&apos;s 1 mA steps and 3 mA three-count error make readings rough. For that, see our{" "}
          <Link href="/multimeters/best-multimeter-for-rv" className={link}>
            best multimeter for RV owners
          </Link>{" "}
          guide.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Generators, inverters and diodes: the 101&apos;s turn</h2>
        <p className="text-muted leading-7 mb-4">
          Many RV appliances and chargers expect power close to 60 Hz. On a conventional portable generator the engine
          speed sets the frequency, so a tired governor or a heavy load can pull it off target. The 101 on a generator
          receptacle shows the frequency directly; an illustrative reading of 57.8 Hz under air-conditioner load would
          point to the engine rather than the wiring. The 106 can show the voltage but not the frequency.
        </p>
        <p className="text-muted leading-7 mb-4">
          The 101&apos;s diode test helps with charging hardware. Older battery isolators that use diodes, and blocking
          diodes on some solar panels, can fail open or shorted. With the circuit disconnected, a good silicon diode
          shows a forward drop one way and OL the other. See{" "}
          <Link href="/multimeters/how-to-test-a-diode-with-a-multimeter" className={link}>
            how to test a diode
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/how-to-test-a-solar-charge-controller-with-a-multimeter" className={link}>
            how to test a solar charge controller
          </Link>{" "}
          for the wider checks.
        </p>
        <KeyIdea title="Modified sine inverters fool both meters">
          Neither meter is described by Fluke as True RMS. On utility power or a clean inverter-generator output that
          is fine. On a modified sine inverter, whose output is a stepped wave rather than a sine, an average-responding
          meter can read well away from the true RMS value. Treat AC voltage readings on that kind of inverter as
          approximate on either meter; the 101&apos;s frequency reading is still useful.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Fluke 106 vs 101 on the road: which should you buy?</h2>
        <DataTable
          head={["Your travel style", "Better fit", "Deciding spec"]}
          rows={[
            ["Boondocking on batteries and solar", "106", "Measures each 12 V load to 10A"],
            ["Campgrounds with shore power, occasional generator", "101", "Frequency check at the generator"],
            ["Older rig with a diode isolator", "101", "Diode test"],
            ["Full-timer who wants support from Fluke US", "106", "Two-year warranty, sold on fluke.com US"],
            ["Weekend camper checking batteries and fuses", "Either", "Identical voltage specs and continuity"],
            ["Lightest possible kit", "101", "160 g against 200 g"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want current and frequency in the same pocket body, the Fluke 107 combines the two; see{" "}
          <Link href="/multimeters/fluke-106-vs-fluke-107" className={link}>
            Fluke 106 vs 107
          </Link>
          . The{" "}
          <Link href="/multimeters/fluke-106-review" className={link}>
            Fluke 106 review
          </Link>{" "}
          and{" "}
          <Link href="/multimeters/fluke-101-review" className={link}>
            Fluke 101 review
          </Link>{" "}
          cover each meter in detail.
        </p>
      </section>

      <Callout title="Safety: RV batteries and shore power">
        A house battery bank can deliver very high current into a short, so never connect the 106&apos;s 10 A jack across
        the battery terminals, and move the lead back to V/Ω before reading voltage. Shore-power pedestals can be
        miswired; if you find voltage on the RV&apos;s chassis or an unexpected reading at the pedestal, disconnect and
        report it to the campground rather than investigating inside the pedestal.
      </Callout>
    </>
  ),
  bottomLine:
    "For most RV and van owners the 106 is the better pocket meter: measuring 12 V loads is the job that saves batteries, and it comes with a two-year warranty from Fluke US. Choose the 101 if you mainly need to check generator frequency or test isolator and solar diodes, and you are happy with a one-year import.",
  faqs: [
    {
      question: "Can the Fluke 106 measure my RV's 12 V fridge current?",
      answer:
        "Yes. Put it in series with the fridge's positive feed through the 10 A jack and use the 4.000 A range if the draw fits, which gives 1 mA steps. A 3.20 A reading carries about ±0.05 A by Fluke's ±(1.5% + 3) spec. Keep the 10.00 A range for short readings, since Fluke limits how long it can run.",
    },
    {
      question: "Which meter tells me if my RV generator is running at 60 Hz?",
      answer:
        "The Fluke 101. It reads frequency from 10 Hz to 100 kHz, so on a generator receptacle it shows the output frequency directly, ideally while the generator carries a typical load. The 106 has no frequency function, so it can confirm voltage but not frequency. Check your generator maker's specification for the acceptable range.",
    },
    {
      question: "Are the Fluke 106 and 101 accurate on a modified sine wave inverter?",
      answer:
        "Not reliably for AC voltage. Fluke doesn't describe either meter as True RMS, and average-responding meters assume a sine wave. A modified sine inverter's stepped output breaks that assumption, so treat AC voltage readings on it as approximate. DC readings on the battery side are unaffected and match on both meters.",
    },
    {
      question: "Is the Fluke 106 sensitive enough for house-battery standby drain?",
      answer:
        "Only for larger drains. The 106 starts at 4.000 A, where each count is 1 mA and the spec adds 3 mA on top of 1.5%, so a 20 mA standby draw reads as 0.020 A with about ±3.3 mA. That shows the drain exists but not small changes. A meter with milliamp ranges, such as the Fluke 15B+, is better for that check.",
    },
    {
      question: "Which pocket Fluke suits a full-time RVer better for warranty and support?",
      answer:
        "The 106. Fluke gives it a two-year warranty and sells it on its US site. The 101 carries one year and reaches the US through a third-party importer on Amazon, so check the seller's return and warranty terms before buying, particularly if you travel and can't easily return a meter.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 106 review", href: "/multimeters/fluke-106-review" },
    { label: "Fluke 101 review", href: "/multimeters/fluke-101-review" },
    { label: "Fluke 106 vs Fluke 107", href: "/multimeters/fluke-106-vs-fluke-107" },
    { label: "Fluke 107 vs Fluke 101", href: "/multimeters/fluke-107-vs-fluke-101" },
    { label: "Best multimeter for RV owners", href: "/multimeters/best-multimeter-for-rv" },
    { label: "Fluke 101 vs Fluke T5-600", href: "/multimeters/fluke-101-vs-fluke-t5-600" },
  ],
};

export default function Fluke106VsFluke101Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
