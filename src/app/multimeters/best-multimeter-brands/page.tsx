import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { CategoryHero } from "@/components/CategoryHero";
import { ReviewArticle } from "@/components/ReviewArticle";
import { BarChart, Callout, DataTable, Figure, InfoCards, KeyIdea } from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { guidePicks } from "@/lib/content";
import { MULTIMETER_TOPICS } from "@/lib/sources";

export const metadata = buildMetadata({
  title: "Best Multimeter Brands: 10 Makers Compared",
  description:
    "The best multimeter brands compared: Fluke, Klein, Hioki, UNI-T, Extech, Fieldpiece, KAIWEETS and more, with strengths, warranty and the model to buy.",
  path: "/multimeters/best-multimeter-brands",
  image: "https://media.fluke.com/e55511c8-92e6-46b2-b9ae-b108002dd7fa_original__size.jpg",
});

const PATH = "/multimeters/best-multimeter-brands";
const all = getAllPicks("multimeters");
const picks = guidePicks(PATH)
  .map((n) => all.find((p) => p.name === n)!)
  .filter(Boolean);

const linkClass = "text-accent hover:underline";

// One flagship Pick per brand; every one showed an Amazon buy box at ZIP 10001 on 2026-11-28.
// Warranty and rating figures come from each Pick's verified sources (see the "Specs per" comments).
const brandRows: string[][] = [
  ["1", "Fluke", "Fluke 117", "CAT III 600V", "3 years (110 series)", "Professional electrical, industrial, automotive"],
  ["2", "Klein Tools", "Klein Tools MM720", "CAT IV 600V / CAT III 1000V", "Not stated in our sources", "US electricians and homeowners"],
  ["3", "Hioki", "Hioki DT4256", "CAT IV 600V / CAT III 1000V", "3 years", "Drives, instrumentation, industrial"],
  ["4", "UNI-T", "UNI-T UT61E+", "CAT III 1000V / CAT IV 600V", "Not stated in our sources", "Electronics benches on a budget"],
  ["5", "Extech", "Extech EX355", "CAT III 600V", "3 years", "Field techs and HVAC crossover"],
  ["6", "Fieldpiece", "Fieldpiece SC480", "CAT IV 600V / CAT III 1000V", "1 year", "HVACR service"],
  ["7", "KAIWEETS", "KAIWEETS HT118A", "CAT III 1000V / CAT IV 600V", "3 years", "Budget all-rounders"],
  ["8", "Milwaukee", "Milwaukee 2235-20", "CAT III 600V", "Not stated in our sources", "Crews on Milwaukee tools"],
  ["9", "Power Probe", "Power Probe DM600MAX", "CAT III 1000V / CAT IV 600V", "2 years", "Automotive shops"],
  ["10", "Southwire", "Southwire 16030A", "CAT IV 600V", "2 years", "Rugged voltage checks"],
];

const otherBrands: string[][] = [
  ["AstroAI", "Cheap meters for hobby and electronics work", "AstroAI DM6000AR, AstroAI AM33D", "AstroAI's own page states no CAT rating for the DM6000AR; the listing gives CAT III 600V"],
  ["Innova", "Automotive meters with engine functions", "Innova 3340, Innova 3320", "Meter faces show CAT II and CAT I; keep to vehicle work"],
  ["UEi", "HVAC/R clamps and meters", "UEi DL579", "CAT IV only to 300V on the DL579; one-year warranty"],
  ["OWON", "Bluetooth and logging meters at low prices", "OWON B41T+, OWON OW18E", "CAT ratings taken from case markings"],
  ["Craftsman", "Automotive True RMS meter for DIYers", "Craftsman CMMT14171", "Listing gives no current or Min/Max details"],
  ["Brymen", "Feature-rich meters, including EEVblog editions", "Brymen BM235, EEVblog Brymen BM786", "No Amazon buy box when we checked on 28 November 2026"],
];

const lookFor = [
  {
    label: "Published specifications",
    desc: "Good brands publish a full manual with accuracy as ±(% + digits) for every range. A listing with only bullet points is a warning sign.",
  },
  {
    label: "Independent safety certification",
    desc: "A CAT rating backed by a recognized listing mark on the meter means more than a CAT figure in a product title.",
  },
  {
    label: "Consistent ratings",
    desc: "Some budget brands print a lower CAT rating on the meter than the listing claims. Brands whose sources agree earn more trust.",
  },
  {
    label: "Warranty and support",
    desc: "Warranties run from one year to a lifetime. A US service network matters if the meter earns you money.",
  },
  {
    label: "A line built for your trade",
    desc: "Fieldpiece and UEi focus on HVAC, Innova and Power Probe on cars, Hioki on industry and UNI-T on electronics benches.",
  },
  {
    label: "Spare parts",
    desc: "Replacement fuses, leads and holsters should be easy to buy. Check the fuse ratings in the manual before you need them.",
  },
];

const faqs = [
  {
    question: "What is the best multimeter brand?",
    answer:
      "Fluke is the best multimeter brand for professional use: high CAT ratings, accurate True RMS on its 110, 170 and 80 series, rugged cases and warranties from three years to a lifetime. Klein Tools and Hioki are the strongest alternatives for electrical and industrial work. On a budget, UNI-T and KAIWEETS publish full manuals and offer good value, as long as you check the rating printed on the meter.",
  },
  {
    question: "Is Klein Tools as good as Fluke?",
    answer:
      "For many electricians, close enough. The Klein MM720 matches or beats the Fluke 117 on paper with CAT IV 600V, 1000 V and LoZ, for less money, though it lacks NCV. Fluke still leads on the breadth of its range, lifetime warranties on its 80 and 170 series, and long track record. Our Fluke 117 vs Klein MM700 and MM400 comparisons show the differences model by model.",
  },
  {
    question: "Are cheap multimeter brands like KAIWEETS and AstroAI safe?",
    answer:
      "They can be, with care. KAIWEETS publishes manuals with full spec tables and rates the HT118A CAT III 1000V / CAT IV 600V on the meter. But budget listings sometimes claim more than the manual or meter face, as on the KAIWEETS KM602, so trust the lower figure printed on the meter. Keep any meter rated CAT II, such as the AstroAI AM33D, off fixed household wiring.",
  },
  {
    question: "Which multimeter brand is best for HVAC?",
    answer:
      "Fieldpiece, Fluke, UEi and Klein Tools all build HVAC-specific meters. Fieldpiece focuses on HVACR clamps with wireless apps, Fluke's 116 is the reference lead-type HVAC meter, UEi's DL579 adds AC/DC microamps and two temperature probes, and Klein's CL445 brings CAT IV 600V and inrush at a lower price. Our HVAC ranking compares them function by function.",
  },
  {
    question: "Which multimeter brand is best for automotive work?",
    answer:
      "Fluke's 88V is the professional choice, with RPM, pulse width and CAT IV 600V for hybrids. Innova and Craftsman make affordable DIY meters with engine functions, and Power Probe builds rugged shop meters such as the IP67 DM600MAX. For a cheap meter with RPM and dwell on old engines, ANENG's SZ26 is an option, though its specs come only from the Amazon listing.",
  },
  {
    question: "Why are some good multimeter brands hard to buy?",
    answer:
      "Some makers sell mainly through distributors or regional importers, so Amazon stock comes and goes. Brymen meters, for example, had no Amazon buy box when we checked on 28 November 2026, and the Fluke 101 reaches the US only as a third-party import. We rank only what you can buy on Amazon at the time of checking and recheck regularly.",
  },
];

const fitNotes: Record<string, string> = {
  "Fluke 117":
    "Fluke ranks first as a brand because it covers every trade with a mature, well-documented line, from palm-sized meters to logging models, and backs it with independent certification and long warranties. The 117 is the model most buyers should start with: True RMS, LoZ, AutoVolt and VoltAlert NCV at CAT III 600V. It carries our Hands-on Tested badge.",
  "Klein Tools MM720":
    "Klein is the brand US electricians most often weigh against Fluke, with meters built for the trade and widely stocked. The MM720 shows why: CAT IV 600V / CAT III 1000V, LoZ, True RMS, a 600.0 µA range, temperature, IP42 and a 2 m drop rating for well under Fluke 87V money. Klein lists no NCV on it.",
  "Hioki DT4256":
    "Hioki is a test-equipment maker whose meters are aimed at industrial and instrumentation work. The DT4256 is rated CAT IV 600V / CAT III 1000V, with ±(0.3% rdg + 3 dgt) DC voltage, a low-pass filter, AUTO V low-impedance mode, voltage detection and a 4–20 mA percent display, plus a 3-year warranty. It has no µA range or temperature.",
  "UNI-T UT61E+":
    "UNI-T makes the best-value electronics meters we track, and publishes full manuals. The UT61E+ gives 22,000 counts, 0.01 µA and 0.01 Ω resolution, REL mode and a USB link at CAT III 1000V / CAT IV 600V. UNI-T has a thinner US support network than the big tool brands, and it doesn't publish the UT61E+'s burden voltage.",
  "Extech EX355":
    "Extech covers general, HVAC and industrial meters. The EX355 packs LoZ, a low-pass filter, NCV, a 600.0 µA range and Type K temperature into a CAT III 600V meter with a 3-year warranty. Extech's own documents disagree on its counts, resistance range and battery type, which we note on its listing.",
  "Fieldpiece SC480":
    "Fieldpiece builds tools for HVACR technicians, and its clamps are designed around that work. The SC480 measures watts, power factor and phase rotation, with inrush, a µA range, a VFD filter and Bluetooth logging at CAT IV 600V / CAT III 1000V. Its warranty is one year.",
  "KAIWEETS HT118A":
    "KAIWEETS is the strongest of the budget brands we track because it publishes manuals with full spec tables and offers a 3-year warranty. The HT118A gives True RMS, a 600 µA range, NCV, temperature and CAT III 1000V / CAT IV 600V per its manual. KAIWEETS's listings sometimes claim more than its manuals, so check the meter face.",
  "Milwaukee 2235-20":
    "Milwaukee's test tools sit alongside its power-tool range, and their main appeal is fitting a crew already on its tools. The 2235-20 is a True RMS 400 A AC clamp with a 1-inch jaw at CAT III 600V. Milwaukee doesn't state auto-ranging, and it reads AC current only.",
  "Power Probe DM600MAX":
    "Power Probe sells to automotive technicians, and the DM600MAX is built for the shop: IP67, a 4 ft drop rating, ±(0.03% + 1) DC accuracy, LoZ, a 400.0 µA range, Bluetooth logging and a 2-year warranty. It has no RPM or dwell, and the manual lists the 30 A probe as optional while the listing says it's included.",
  "Southwire 16030A":
    "Southwire is best known for wire, and its meters are simple and tough. The 16030A is a CAT IV 600V, IP67 voltage-and-continuity meter that selects AC or DC itself, with NCV, a flashlight and a 2-year warranty. It measures no current, so it is a companion rather than a main meter.",
};

const advice = [
  {
    heading: "Choose the model, not just the logo",
    body:
      "Every brand here sells weak and strong models. Fluke's own 101 measures no current, while a KAIWEETS HT118A reads microamps. Use the brand to narrow the field, then judge the specific meter on its safety rating, True RMS and the functions your work needs.",
  },
  {
    heading: "Trust the meter face over the listing",
    body:
      "When a listing and a manual disagree, the meter face and manual are usually right. We found listings that claim CAT IV where the meter is printed CAT III, and a CAT IV figure that applied only to the leads. Look for the rating printed on the case in the product photos.",
  },
  {
    heading: "Weigh warranty against how much you use the meter",
    body:
      "A lifetime warranty matters to a technician who uses a meter every day. For occasional use, a 1- to 3-year warranty on a well-documented budget meter is a reasonable trade. Register the meter with the maker either way.",
  },
];

/** Where each brand sits: price tier against main trade focus. */
function BrandMapDiagram() {
  const brands = [
    { name: "Fluke", x: 250, y: 40 },
    { name: "Hioki", x: 250, y: 75 },
    { name: "Fieldpiece", x: 220, y: 110 },
    { name: "Power Probe", x: 210, y: 145 },
    { name: "Klein", x: 150, y: 60 },
    { name: "Extech", x: 145, y: 100 },
    { name: "Milwaukee", x: 135, y: 140 },
    { name: "UNI-T", x: 70, y: 70 },
    { name: "KAIWEETS", x: 60, y: 110 },
    { name: "Southwire", x: 60, y: 150 },
  ];
  return (
    <svg
      viewBox="0 0 320 210"
      className="w-full h-auto"
      role="img"
      aria-label="Map of multimeter brands by typical price, from budget on the left to premium on the right: UNI-T, KAIWEETS and Southwire at the budget end; Klein, Extech and Milwaukee in the middle; Fluke, Hioki, Fieldpiece and Power Probe at the premium end."
    >
      <line x1="20" y1="180" x2="306" y2="180" className="stroke-muted" strokeWidth="1.2" />
      <polygon points="306,176 314,180 306,184" className="fill-muted" />
      <text x="20" y="200" fontSize="12" className="fill-muted">
        Budget
      </text>
      <text x="306" y="200" fontSize="12" textAnchor="end" className="fill-muted">
        Premium
      </text>
      {brands.map((b) => (
        <g key={b.name}>
          <circle cx={b.x - 34} cy={b.y - 4} r="4" className="fill-accent" />
          <text x={b.x - 26} y={b.y} fontSize="12" className="fill-foreground">
            {b.name}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function BestMultimeterBrandsPage() {
  return (
    <>
      <CategoryHero
        category="multimeters"
        label="Multimeters · Brands"
        heading="Best Multimeter Brands: 10 Makers and the Model to Buy From Each"
        tagline="Who makes the best multimeters, and for whom."
        description="Our ranking of the ten best multimeter brands you can buy on Amazon, from Fluke, Klein and Hioki to value makers like UNI-T and KAIWEETS, with each brand's strengths, weaknesses and the one model we'd buy."
        primaryCta={{ label: "See the Full Multimeter Roundup", href: "/multimeters/best-multimeters" }}
        secondaryCta={{ label: "Compare Side by Side", href: "#full-comparison" }}
        stats={[
          { value: `${picks.length}`, label: "Brands" },
          { value: "100%", label: "Spec-Verified" },
          { value: "$0", label: "Sponsored" },
        ]}
      />

      <section className="mx-auto max-w-4xl px-6 pt-12 space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">The best multimeter brands, in brief</h2>
          <p className="text-muted leading-7">
            Fluke is the best multimeter brand overall, because it covers every trade with well-documented, independently
            certified meters and warranties up to a lifetime. Klein Tools and Hioki are the best alternatives for
            electrical and industrial work, and UNI-T and KAIWEETS are the best value brands for hobby and household use.
          </p>
          <p className="text-muted leading-7">
            A brand name tells you a lot about how a meter was designed and supported, but not everything. Each maker
            has a focus: Fieldpiece builds for HVAC technicians, Power Probe for automotive shops, UNI-T for electronics
            benches and Southwire for rugged simplicity. We ranked ten brands on the strength of their current range,
            how fully and consistently they publish specifications, the safety ratings they back up on the meter face,
            and warranty and support. For each brand we name one model to buy, a Pick we have verified against the
            maker&apos;s documents and that had a live Amazon buy box on 28 November 2026. The ranked write-ups below are
            those ten models.
          </p>
          <p className="text-muted leading-7">
            If you have already settled on Fluke, our ranking of the{" "}
            <Link href="/multimeters/best-fluke-multimeters" className={linkClass}>
              best Fluke multimeters
            </Link>{" "}
            compares ten Fluke models by job. Comparing two brands head to head? See{" "}
            <Link href="/multimeters/fluke-117-vs-klein-mm700" className={linkClass}>
              Fluke 117 vs Klein MM700
            </Link>
            ,{" "}
            <Link href="/multimeters/fluke-87v-vs-hioki-dt4256" className={linkClass}>
              Fluke 87V vs Hioki DT4256
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/uni-t-ut61e-plus-vs-fluke-117" className={linkClass}>
              UNI-T UT61E+ vs Fluke 117
            </Link>
            .
          </p>
        </div>

        <Callout title="A good brand doesn't replace safe habits">
          Whatever the logo, use a meter whose CAT rating, printed on the case, matches the circuit, and leads with the
          same rating. Prove the meter on a known live source before and after a dead test, and keep the red lead out of
          the amps jack when measuring voltage. Leave panel and service work to licensed electricians, and call 911 for
          smoke, fire or injury.
        </Callout>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Top 10 multimeter brands compared</h2>
          <DataTable
            head={["#", "Brand", "Model we'd buy", "Safety rating", "Warranty (that model)", "Best for"]}
            rows={brandRows}
            mono={[0]}
          />
          <p className="text-xs text-muted leading-5">
            Safety ratings and warranties as published by each maker for the model shown. &quot;Not stated in our
            sources&quot; means the warranty isn&apos;t in the documents we verified the model against, not that there
            is none.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Where each brand sits on price and focus</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Figure caption={<>Typical price position of each brand&apos;s range, not of a single model.</>}>
              <BrandMapDiagram />
            </Figure>
            <Figure caption={<>Published warranty in years on the model we rank for each brand, where stated.</>}>
              <BarChart
                items={[
                  { label: "Fluke 117", value: 3, display: "3 years", highlight: true },
                  { label: "Hioki DT4256", value: 3, display: "3 years", highlight: true },
                  { label: "Extech EX355", value: 3, display: "3 years", highlight: true },
                  { label: "KAIWEETS HT118A", value: 3, display: "3 years", highlight: true },
                  { label: "Power Probe DM600MAX", value: 2, display: "2 years" },
                  { label: "Southwire 16030A", value: 2, display: "2 years" },
                  { label: "Fieldpiece SC480", value: 1, display: "1 year" },
                ]}
              />
            </Figure>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Other multimeter brands worth knowing</h2>
          <p className="text-muted leading-7">
            These brands didn&apos;t make the top ten, either because their range is narrower or because their
            ratings come with caveats, but each has a model we track and some buyers will be well served by them.
          </p>
          <DataTable head={["Brand", "Known for", "Models we track", "Caveat"]} rows={otherBrands} />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">How to judge a multimeter brand</h2>
          <InfoCards items={lookFor} />
          <KeyIdea title="Brand trust comes from documents, not ads">
            The quickest test of a brand is to download the manual for the meter you want. A trustworthy maker lists
            accuracy for every range, the CAT rating, fuse ratings, input impedance and the conditions for its specs.
            When a listing promises more than that manual, believe the manual. That is how we caught a KAIWEETS
            listing claiming CAT IV on a meter printed CAT III 600V, and why our{" "}
            <Link href="/multimeters/multimeter-buying-guide" className={linkClass}>
              multimeter buying guide
            </Link>{" "}
            starts with the safety rating.
          </KeyIdea>
        </div>
      </section>

      <ReviewArticle sources={MULTIMETER_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We ranked brands rather than single meters: the breadth and quality of each maker's current range, how fully and consistently it publishes specifications, the safety ratings printed on its meters, and warranty and support. For each brand we chose one verified model that showed an Amazon buy box at ZIP 10001 on 28 November 2026. Specs come from maker pages, manuals and official listings. Only the Fluke 117 carries our Hands-on Tested badge; the rest is desk research."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="multimeters" current={PATH} />
    </>
  );
}
