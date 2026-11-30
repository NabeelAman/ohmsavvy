import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { CategoryHero } from "@/components/CategoryHero";
import { ReviewArticle } from "@/components/ReviewArticle";
import { BarChart, Callout, DataTable, Figure, InfoCards, KeyIdea } from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { guidePicks } from "@/lib/content";
import { ELECTRICIAN_TOPICS } from "@/lib/sources";

export const metadata = buildMetadata({
  title: "Best Fluke Multimeters: 10 Models Ranked",
  description:
    "The best Fluke multimeters ranked by job: the 117 for electricians, 87V for industry, 88V for cars, 116 for HVAC, 289 for logging, plus pocket and cheap Flukes.",
  path: "/multimeters/best-fluke-multimeters",
  image: "https://media.fluke.com/e55511c8-92e6-46b2-b9ae-b108002dd7fa_original__size.jpg",
});

const PATH = "/multimeters/best-fluke-multimeters";
const all = getAllPicks("multimeters");
const picks = guidePicks(PATH)
  .map((n) => all.find((p) => p.name === n)!)
  .filter(Boolean);

const linkClass = "text-accent hover:underline";

// All ten Flukes showed an Amazon buy box at ZIP 10001 on 2026-11-28 (Playwright, installed Chrome).
// Figures come from each Pick's verified data (fluke.com pages, datasheets and manuals; see the "Specs per" comments).
const comparisonRows: string[][] = [
  ["1", "Fluke 117", "110", "CAT III 600V", "Yes", "LoZ, AutoVolt, VoltAlert NCV", "Residential and commercial electricians"],
  ["2", "Fluke 87V", "80", "CAT III 1000V / CAT IV 600V", "Yes", "19,999 HiRes, 250 µs peak, bar graph", "Industrial maintenance and drives"],
  ["3", "Fluke 115", "110", "CAT III 600V", "Yes", "6,000 counts, backlight", "Field service and general work"],
  ["4", "Fluke 179", "170", "CAT III 1000V / CAT IV 600V", "Yes", "Temperature, Min/Max-Average", "Maintenance crews and mixed work"],
  ["5", "Fluke 88V", "80", "CAT III 1000V / CAT IV 600V", "No (average)", "RPM, pulse width, duty, 250 µs peak", "Automotive and hybrid diagnosis"],
  ["6", "Fluke 289", "280", "CAT IV 600V / CAT III 1000V", "Yes", "50,000 counts, 50 Ω range, logging", "Electronics bench and logged faults"],
  ["7", "Fluke 116", "110", "CAT III 600V", "Yes", "600.0 µA, temperature, LoZ", "HVAC flame sensors and controls"],
  ["8", "Fluke 17B+", "B+", "CAT III 600V / CAT II 1000V", "Not stated", "Temperature, frequency, MIN MAX", "Students, hobbyists, appliance repair"],
  ["9", "Fluke 107", "100", "CAT III 600V", "No", "200 g, 6,000 counts, duty cycle", "A pocket second meter"],
  ["10", "Fluke 101", "100", "CAT III 600V", "Not stated", "160 g, no current ranges", "Voltage and continuity on a budget"],
];

const families: string[][] = [
  ["100 series (101, 106, 107)", "Palm-sized, CAT III 600V, 6,000 counts", "Not True RMS; 101 has no current; 106 drops diode, Hz and duty", "Glovebox, homeowner, backup"],
  ["110 series (113–117)", "Full-size 550 g body, True RMS on 114–117, 3-year warranty", "CAT III 600V (the 113 is CAT IV 600V per Fluke but has no amps)", "Electricians, HVAC, field service"],
  ["B+ series (15B+, 17B+)", "Low-cost full-size Flukes (15B+ reads from a 400.0 µA range)", "Fluke doesn't claim True RMS; 4,000-count display", "Students, electronics, appliances"],
  ["170 series (175, 177, 179)", "True RMS, CAT IV 600V, bar graph (179: lifetime warranty)", "No LoZ or NCV", "Maintenance, industrial, electronics"],
  ["80 series (87V, 88V, 87V MAX)", "CAT IV 600V, 19,999 HiRes, 250 µs peak capture", "88V is average-responding; heavier and pricier", "Industrial, drives, automotive"],
  ["280 series (287, 289)", "50,000 counts, TrendCapture logging, 0.01 µA", "Expensive; overkill for building wiring", "Electronics design, logging"],
];

const lookFor = [
  {
    label: "Pick the family, then the model",
    desc: "Fluke's model numbers group by job: 100 for pocket, 110 for electricians and HVAC, 170 for maintenance, 80 for industry and cars, 280 for logging.",
  },
  {
    label: "True RMS is not universal",
    desc: "The 101, 106, 107, 17B+ and 88V are not sold as True RMS. That's fine for batteries and clean mains, not for drives and LED drivers.",
  },
  {
    label: "CAT IV only from the 170 series up",
    desc: "The 117, 115 and 116 stop at CAT III 600V. For service entrances and outdoor feeders, step up to a 179, 87V or 88V.",
  },
  {
    label: "Warranty length differs a lot",
    desc: "Fluke gives the 101 one year, the 107 two years, the 110 series three years and the 87V, 88V and 179 a lifetime warranty.",
  },
  {
    label: "Check where the listing comes from",
    desc: "The 101 isn't sold on Fluke's US site and arrives as a third-party import; the 289's Amazon offer is from a third-party seller too.",
  },
  {
    label: "Accessories aren't always included",
    desc: "The bare 88V lists its inductive RPM pickup and temperature probe as optional, so price the kit you need, not just the meter.",
  },
];

const faqs = [
  {
    question: "Which Fluke multimeter is best?",
    answer:
      "For most electricians the Fluke 117 is the best Fluke: True RMS, LoZ for ghost voltage, AutoVolt and a built-in VoltAlert detector in a CAT III 600V body. Industrial technicians who need CAT IV 600V and a high-resolution mode should choose the 87V. For cars it's the 88V, for HVAC the 116, and for logging electronics faults the 289.",
  },
  {
    question: "Which Fluke multimeter is best for automotive use?",
    answer:
      "The Fluke 88V is Fluke's automotive meter. It adds RPM through an inductive pickup, millisecond pulse width for injectors and duty cycle to 99.9% to the 80-series core, with a 250 µs Peak Min/Max for catching dropouts and a CAT IV 600V rating for hybrid work. It is average-responding rather than True RMS, and the pickup and temperature probe are optional on the bare meter.",
  },
  {
    question: "What is the difference between the Fluke 115 and 117?",
    answer:
      "They share the same 550 g body, CAT III 600V rating, True RMS and 6,000-count display. The 117 adds three electrician features: LoZ to stop ghost-voltage readings, AutoVolt to select AC or DC automatically, and a built-in VoltAlert non-contact detector. If you don't work on building wiring, the 115 gives you the same core meter for less.",
  },
  {
    question: "Is a Fluke multimeter worth the money?",
    answer:
      "For professional work, usually yes: high CAT ratings backed by independent certification, accurate True RMS on the 110, 170 and 80 series, rugged cases and warranties of three years to lifetime. For occasional household or hobby use, a budget meter with a genuine CAT III 600V rating does most of the same jobs, and the cheapest Flukes give up True RMS to reach their price.",
  },
  {
    question: "What is the cheapest Fluke multimeter?",
    answer:
      "The Fluke 101 is Fluke's most basic meter: CAT III 600V, 6,000 counts, capacitance, frequency and duty cycle in a 160 g body. It cannot measure current at all, isn't described as True RMS and is sold in the US as an import with a one-year warranty. The 106 and 107 add current ranges in a slightly larger 200 g body.",
  },
  {
    question: "Are Fluke multimeters made for electronics too?",
    answer:
      "Yes. The 280 series is aimed at electronics: the 289 resolves 1 mΩ on its 50 Ω range and 0.01 µA on its 500 µA range, and both the 287 and 289 log readings as on-screen graphs. The 87V's 19,999-count mode also suits board work. The 110 series is built for electrical work and is less suited to fine electronics measurements.",
  },
];

const fitNotes: Record<string, string> = {
  "Fluke 117":
    "It ranks first because it is the Fluke most buyers should own: True RMS and CAT III 600V with LoZ, AutoVolt and VoltAlert NCV, the three features that speed up everyday service calls. It carries our Hands-on Tested badge. Its limit is CAT III, so it isn't the meter for meter bases and service drops.",
  "Fluke 87V":
    "Fluke's industrial benchmark: CAT III 1000V / CAT IV 600V, a 6,000-count display with a 19,999-count high-resolution mode, a 32-segment analog bar graph, 250 µs Peak Capture and a lifetime warranty. It carries our Hands-on Tested badge. For residential work it is more meter than you need, which keeps it behind the 117.",
  "Fluke 115":
    "The 117's body and core measurements without the electrician extras: True RMS, CAT III 600V and a 6,000-count backlit display, but no NCV, AutoVolt or LoZ. It carries our Hands-on Tested badge and is the better buy for field technicians who don't need ghost-voltage protection.",
  "Fluke 179":
    "A True RMS, CAT IV 600V meter with temperature through the supplied thermocouple, Min/Max-Average, an analog bar graph and both automatic and manual ranging, backed by a lifetime warranty. It lacks LoZ and NCV, so it suits maintenance and mixed electronics work more than residential service.",
  "Fluke 88V":
    "The automotive member of the 80 series: pulse width, duty cycle, RPM and temperature with a 250 µs Peak Min/Max and CAT IV 600V for hybrid systems. It is average-responding, not True RMS, and Fluke lists the inductive pickup and temperature probe as optional, so budget for both.",
  "Fluke 289":
    "The Fluke for the electronics bench: 50,000 counts, a 50 Ω range at 1 mΩ resolution, a 500 µA range at 0.01 µA and TrendCapture logging on screen, rated CAT IV 600V / CAT III 1000V. It costs several times as much as the 117, and its Amazon offer is from a third-party seller.",
  "Fluke 116":
    "Fluke's HVAC meter: a 600.0 µA range with 0.1 µA resolution for flame rods, Type K temperature, capacitance to 9,999 µF and AUTO-V/LoZ, all True RMS. It has no mA or amp ranges at all, so you need a clamp for motor and compressor current.",
  "Fluke 17B+":
    "The feature-rich entry Fluke: temperature with the supplied probe, frequency to 100 kHz, duty cycle, capacitance to 1,000 µF, MIN MAX and relative mode on a 4,000-count display. Fluke doesn't call it True RMS, and the Amazon photo shows the newer 17B MAX, so check which model ships.",
  "Fluke 107":
    "A 200 g, palm-sized Fluke with CAT III 600V, a 6,000-count backlit display, capacitance, frequency, duty cycle and a 1 m drop rating, plus a two-year warranty. Fluke says plainly it is not True RMS, so it is a pocket second meter rather than a main one.",
  "Fluke 101":
    "Fluke's smallest meter at 130 × 65 × 27 mm and 160 g: CAT III 600V, 6,000 counts, capacitance, frequency and duty cycle. It has only two jacks and measures no current, isn't described as True RMS and is a third-party import in the US with a one-year warranty.",
};

const advice = [
  {
    heading: "Buy for the highest CAT level you will reach",
    body:
      "The 110 series stops at CAT III 600V. That covers receptacles, branch circuits and panels, but not the service entrance or outdoor feeders. If your work ever reaches the meter base, a CAT IV 600V Fluke such as the 179, 87V or 88V is the right tool, and the price gap is the cost of that protection.",
  },
  {
    heading: "Don't pay for a lifetime warranty you won't use",
    body:
      "The 87V, 88V and 179 carry lifetime warranties, which matter to a technician who uses a meter every day for years. A homeowner who measures twice a month gets nearly the same readings from a 115 or 107 with a shorter warranty for much less money.",
  },
  {
    heading: "Match the extras to your trade",
    body:
      "LoZ and NCV are electrician features, a µA range is an HVAC feature, RPM and pulse width are automotive, and logging is an electronics and maintenance feature. Fluke builds each family around one of those, so pick the family first and you rarely need the most expensive model.",
  },
  {
    heading: "Buy from a listing that matches the model",
    body:
      "Several Fluke listings come from third-party sellers or importers, and at least one shows a different model's photo. Check the model number in the title and the seller before you buy, and register the meter with Fluke so warranty claims go smoothly.",
  },
];

/** A decision tree from the job to the Fluke family and model. */
function FlukeChooserDiagram() {
  const rows = [
    { job: "Building wiring", model: "117 (or 115)" },
    { job: "Industrial, drives", model: "87V or 179" },
    { job: "Cars and hybrids", model: "88V" },
    { job: "HVAC controls", model: "116" },
    { job: "Electronics bench", model: "289" },
    { job: "Pocket or budget", model: "107 or 101" },
  ];
  return (
    <svg
      viewBox="0 0 320 250"
      className="w-full h-auto"
      role="img"
      aria-label="Decision tree for choosing a Fluke multimeter: building wiring leads to the 117 or 115, industrial work and drives to the 87V or 179, cars and hybrids to the 88V, HVAC controls to the 116, electronics bench work to the 289, and pocket or budget use to the 107 or 101."
    >
      <rect x="8" y="105" width="78" height="40" rx="6" className="fill-accent/10 stroke-accent" strokeWidth="1.5" />
      <text x="47" y="122" fontSize="12" textAnchor="middle" className="fill-foreground">
        What do
      </text>
      <text x="47" y="137" fontSize="12" textAnchor="middle" className="fill-foreground">
        you test?
      </text>
      {rows.map((r, i) => {
        const y = 22 + i * 40;
        return (
          <g key={r.job}>
            <line x1="86" y1="125" x2="104" y2={y} className="stroke-muted" strokeWidth="1.2" />
            <text x="108" y={y + 4} fontSize="12" className="fill-foreground">
              {r.job}
            </text>
            <text x="312" y={y + 4} fontSize="12" fontWeight="600" textAnchor="end" className="fill-accent">
              {r.model}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function BestFlukeMultimetersPage() {
  return (
    <>
      <CategoryHero
        category="multimeters"
        label="Multimeters · Fluke"
        heading="Best Fluke Multimeters: 10 Fluke Models Ranked by Job"
        tagline="Which Fluke to buy, and which to skip."
        description="Our ranking of the ten best Fluke multimeters on Amazon, from the electrician's 117 and the industrial 87V to the automotive 88V, the HVAC 116, the logging 289 and Fluke's pocket and entry meters."
        primaryCta={{ label: "See the Full Multimeter Roundup", href: "/multimeters/best-multimeters" }}
        secondaryCta={{ label: "Compare Side by Side", href: "#full-comparison" }}
        stats={[
          { value: `${picks.length}`, label: "Compared" },
          { value: "3", label: "Hands-on Tested" },
          { value: "$0", label: "Sponsored" },
        ]}
      />

      <section className="mx-auto max-w-4xl px-6 pt-12 space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">The best Fluke multimeter for most people</h2>
          <p className="text-muted leading-7">
            The best Fluke multimeter for most buyers is the Fluke 117, because it combines True RMS, LoZ, AutoVolt and
            a built-in non-contact voltage detector in a CAT III 600V meter built for everyday electrical work. If you
            need CAT IV 600V and finer resolution for industrial panels and drives, the Fluke 87V is the step up; both
            carry our Hands-on Tested badge.
          </p>
          <p className="text-muted leading-7">
            Fluke sells more than twenty handheld multimeters, and the model numbers make more sense once you see
            them as families built for different trades. The 100 series is palm-sized and basic, the 110 series serves
            electricians and HVAC technicians, the B+ series is Fluke&apos;s entry line, the 170 series covers
            maintenance work, the 80 series handles industrial and automotive diagnosis, and the 280 series logs
            readings for electronics engineers. We ranked the ten Fluke models below on how well each one serves its
            intended job, how widely useful it is and what you pay for features you may not need. Specifications come
            from Fluke&apos;s own pages, datasheets and manuals; the 117, 115 and 87V are the three we have bought and
            tested.
          </p>
          <p className="text-muted leading-7">
            For head-to-heads, see{" "}
            <Link href="/multimeters/fluke-115-vs-fluke-117" className={linkClass}>
              Fluke 115 vs 117
            </Link>
            ,{" "}
            <Link href="/multimeters/fluke-117-vs-fluke-87v" className={linkClass}>
              Fluke 117 vs 87V
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/fluke-87v-vs-fluke-179" className={linkClass}>
              Fluke 87V vs 179
            </Link>
            . If you are weighing Fluke against other makers, our guide to the{" "}
            <Link href="/multimeters/best-multimeter-brands" className={linkClass}>
              best multimeter brands
            </Link>{" "}
            compares Klein, Brymen, UNI-T and others.
          </p>
        </div>

        <Callout title="A Fluke is only as safe as how you use it">
          A high CAT rating protects you against transients, not against touching a live conductor. Use leads with a
          rating at least equal to the meter&apos;s, prove the meter on a known live source before and after testing a
          circuit dead, and never use the amps jacks on a voltage source. Hybrid-vehicle packs and service entrances need
          training and CAT IV-rated gear; call a licensed electrician or 911 if anything smokes, sparks or overheats.
        </Callout>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Quick comparison</h2>
          <DataTable
            head={["#", "Fluke", "Series", "Safety rating", "True RMS", "Standout features", "Best for"]}
            rows={comparisonRows}
            mono={[0]}
          />
          <p className="text-xs text-muted leading-5">
            From Fluke&apos;s product pages, datasheets and manuals. &quot;Not stated&quot; means Fluke doesn&apos;t
            describe the meter as True RMS.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Fluke multimeter families explained</h2>
          <p className="text-muted leading-7">
            Knowing the family narrows the choice to two or three models before you compare a single spec. The table
            groups the Flukes we track by series with what they share and where they fall short.
          </p>
          <DataTable head={["Family", "What they share", "Watch out for", "Typical buyer"]} rows={families} />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">How to find the right Fluke for your job</h2>
          <Figure caption={<>Start from the work you do most; the model on the right is our first choice for it.</>}>
            <FlukeChooserDiagram />
          </Figure>
          <div className="grid sm:grid-cols-2 gap-4">
            <Figure caption={<>Weight in grams from Fluke&apos;s published figures. The 117 and 115 share one body.</>}>
              <BarChart
                items={[
                  { label: "Fluke 101", value: 160, display: "160 g", highlight: true },
                  { label: "Fluke 107", value: 200, display: "200 g" },
                  { label: "Fluke 106", value: 200, display: "200 g" },
                  { label: "Fluke 117", value: 550, display: "550 g" },
                  { label: "Fluke 115", value: 550, display: "550 g" },
                ]}
              />
            </Figure>
            <Figure
              caption={
                <>
                  Display counts in the meter&apos;s highest-resolution mode. The 87V and 88V switch from 6,000 to
                  19,999 counts in HiRes mode.
                </>
              }
            >
              <BarChart
                items={[
                  { label: "Fluke 289", value: 50000, display: "50,000", highlight: true },
                  { label: "Fluke 87V", value: 19999, display: "19,999" },
                  { label: "Fluke 88V", value: 19999, display: "19,999" },
                  { label: "Fluke 117", value: 6000, display: "6,000" },
                  { label: "Fluke 115", value: 6000, display: "6,000" },
                  { label: "Fluke 179", value: 6000, display: "6,000" },
                  { label: "Fluke 116", value: 6000, display: "6,000" },
                  { label: "Fluke 107", value: 6000, display: "6,000" },
                  { label: "Fluke 101", value: 6000, display: "6,000" },
                  { label: "Fluke 17B+", value: 4000, display: "4,000" },
                ]}
              />
            </Figure>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">What to look for in a Fluke multimeter</h2>
          <InfoCards items={lookFor} />
          <KeyIdea title="Why a Fluke costs more than its spec sheet suggests">
            Two meters can share a CAT III 600V label and a 6,000-count display yet differ in what survives a
            transient. Fluke&apos;s premium buys independent certification of that rating, high-energy fuses on the
            current inputs, drop-tested cases and warranties up to a lifetime. A budget meter with the same printed
            rating can be a sensible buy for occasional use, as our{" "}
            <Link href="/multimeters/best-budget-multimeters" className={linkClass}>
              best budget multimeters
            </Link>{" "}
            show, but for daily professional work the margin is what you pay for. Our{" "}
            <Link href="/multimeters/fluke-117-review" className={linkClass}>
              Fluke 117 review
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/fluke-87v-review" className={linkClass}>
              Fluke 87V review
            </Link>{" "}
            go deeper on the two most popular models.
          </KeyIdea>
        </div>
      </section>

      <ReviewArticle sources={ELECTRICIAN_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We considered every Fluke handheld multimeter we track that showed an Amazon buy box at ZIP 10001 on 28 November 2026 and ranked ten on how well each serves its intended trade, then on how broadly useful it is, its safety rating, True RMS and warranty. Specifications come from fluke.com, Fluke datasheets and manuals. The 117, 115 and 87V carry our Hands-on Tested badge; the others are ranked by desk research."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="multimeters" current={PATH} />
    </>
  );
}
