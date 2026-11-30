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
  title: "Best Budget Multimeters Under $50: 10 Picks",
  description:
    "The best budget multimeters under $50, ranked on safety rating, True RMS, NCV and what each cheap meter can and can't measure. Every pick checked on Amazon.",
  path: "/multimeters/best-budget-multimeters",
  image: "https://m.media-amazon.com/images/I/81THgD001tL._SL1500_.jpg",
});

const PATH = "/multimeters/best-budget-multimeters";
const all = getAllPicks("multimeters");
const picks = guidePicks(PATH)
  .map((n) => all.find((p) => p.name === n)!)
  .filter(Boolean);

const linkClass = "text-accent hover:underline";

// Every pick below showed an Amazon buy box under $50 at ZIP 10001 on 2026-11-28 (Playwright, installed Chrome).
// Spec figures come from each Pick's verified data (see the "Specs per" comments in src/lib/multimeter-catalog.ts
// and src/app/multimeters/best-multimeters/page.tsx).
const comparisonRows: string[][] = [
  ["1", "KAIWEETS HT118A", "CAT III 1000V / CAT IV 600V", "Yes", "Auto", "6,000", "Best all-round cheap meter"],
  ["2", "KAIWEETS KM200s", "CAT II 600V", "Yes", "Auto", "4,000 (listing)", "Cheapest True RMS with NCV"],
  ["3", "AstroAI DM6000AR", "CAT III 600V / CAT II 1000V", "Yes", "Auto + manual", "6,000", "Electronics and Arduino work"],
  ["4", "Klein Tools MM325", "CAT III 600V", "No", "Manual", "2,000", "Big-brand basics and battery tests"],
  ["5", "KAIWEETS HT118E", "CAT III 1000V / CAT IV 600V", "Not stated", "Auto", "20,000", "Microamp and sleep-current checks"],
  ["6", "KAIWEETS KM602", "CAT III 600V", "Yes", "Auto + Smart", "6,000", "Rechargeable, no-dial beginners"],
  ["7", "Southwire 16030A", "CAT IV 600V", "Yes", "Auto AC/DC", "4,000", "Voltage checks in wet or dusty places"],
  ["8", "ANENG SZ26", "CAT III 600V / CAT II 1000V", "Not stated", "Manual", "1,999", "RPM and dwell on old engines"],
  ["9", "KAIWEETS KM100", "CAT III 600V", "Not stated", "Manual", "2,000", "The lowest price with CAT III"],
  ["10", "AstroAI AM33D", "CAT II 600V / CAT III 300V", "No", "Manual", "2,000", "A glovebox meter for fuses and batteries"],
];

const whatYouGiveUp: string[][] = [
  ["Safety rating", "CAT III 1000V or CAT IV 600V on the best (HT118A, HT118E, 16030A)", "CAT II on the KM200s and AM33D, so no fixed wiring", "Keep CAT II meters to plug-in gear and batteries"],
  ["True RMS", "HT118A, KM200s, DM6000AR, KM602, 16030A", "MM325 and AM33D are average-responding", "Matters on dimmers, drives and inverters, not on batteries"],
  ["Current ranges", "µA to 10 A on the HT118A; 200 µA on the HT118E and MM325", "No current at all on the 16030A; no AC amps on the 2,000-count meters", "Use a clamp for anything above a few amps"],
  ["Published accuracy", "KM100 and ANENG publish basic tolerances on Amazon", "KAIWEETS doesn't publish an accuracy figure for the KM200s", "Prefer meters with a printed ±(% + digits) spec"],
  ["Build and support", "Klein's 2 m drop rating on the MM325; KAIWEETS gives a 3-year warranty on the HT118A", "Specs from Amazon only for the KM100 and SZ26", "Check warranty terms before you buy"],
];

const lookFor = [
  {
    label: "A CAT rating printed on the case",
    desc: "Listings inflate ratings. Where a listing and the meter face disagree, as on the KM602, we use the lower figure printed on the meter or in the manual.",
  },
  {
    label: "Fused current inputs",
    desc: "A cheap meter's weak point is the amps jack. Double fuses, as on the KM100, or a 10 A fused input protect the meter when a lead is left in the wrong socket.",
  },
  {
    label: "Auto-ranging if you're new",
    desc: "Manual ranging is fine once you know what to expect, but auto-ranging removes the most common beginner mistake of reading the wrong range.",
  },
  {
    label: "True RMS only where it counts",
    desc: "For batteries, fuses and clean mains an average-responding meter reads correctly. Pay for True RMS if you measure dimmers, LED drivers or inverters.",
  },
  {
    label: "A published accuracy figure",
    desc: "A tolerance such as ±(1.0% + 5) lets you judge a reading. A meter without one gives you a number you can't put error bars on.",
  },
  {
    label: "Leads you'd trust",
    desc: "Budget meters often ship with thin leads. Check the CAT rating printed on the leads; a CAT III meter with CAT II leads is a CAT II setup.",
  },
];

const faqs = [
  {
    question: "What is the best budget multimeter?",
    answer:
      "For most people the KAIWEETS HT118A is the best budget multimeter: it was under $50 when we checked and still brings True RMS, a CAT III 1000V / CAT IV 600V rating in its manual, a 600 µA range, NCV and temperature. If you want the cheapest True RMS meter with NCV, the KAIWEETS KM200s costs less but is only CAT II 600V. For a big-brand basic meter, the Klein MM325 is the pick.",
  },
  {
    question: "Are cheap multimeters any good?",
    answer:
      "Many are good enough for batteries, fuses, continuity, car circuits and electronics, as long as you buy one with a genuine safety rating and published specs. Where cheap meters fall short is at the edges: microamp burden, sub-ohm resistance, distorted AC and protection against mains transients. Our guide on whether a cheap multimeter is accurate shows the arithmetic behind a typical budget tolerance.",
  },
  {
    question: "Is a cheap multimeter safe for household outlets?",
    answer:
      "Only if it carries at least a CAT III 600V rating on the meter itself and the leads are in good condition. On this list the HT118A, HT118E, DM6000AR, MM325, KM602, Southwire 16030A, ANENG SZ26 and KM100 meet that bar. The KM200s is CAT II 600V and the AM33D is CAT II 600V / CAT III 300V, so keep those to plug-in appliances, batteries and low-voltage work.",
  },
  {
    question: "What is the cheapest multimeter worth buying?",
    answer:
      "The KAIWEETS KM100 and AstroAI AM33D sit at the very bottom of the price range. The KM100 is the better of the two for anything near the wall, because it is rated CAT III 600V with double fuses, while the AM33D tops out at CAT II 600V. Both are manual-ranging, 2,000-count meters without AC current, so treat them as basic battery and fuse checkers.",
  },
  {
    question: "Do budget multimeters need True RMS?",
    answer:
      "Not for most budget jobs. Battery voltage, car circuits, fuses and clean wall outlets read correctly on an average-responding meter. True RMS matters when the waveform is distorted, for example on a dimmer, a variable-speed motor, an LED driver or a modified-sine inverter. Five of the ten meters here are True RMS anyway, so you rarely have to give it up to stay under $50.",
  },
  {
    question: "Should I buy a budget multimeter or save for a Fluke?",
    answer:
      "Buy budget if you measure a few times a month on batteries, electronics, cars and plug-in appliances. Save for a Fluke if you work on panels or service equipment regularly, need CAT IV, or depend on the meter for income, because tighter accuracy, tougher cases and longer support matter more there. Our under-$100 list and Fluke ranking cover the next steps up.",
  },
];

const fitNotes: Record<string, string> = {
  "KAIWEETS HT118A":
    "It tops a budget list because it gives up so little: True RMS, 6,000 counts, current from a 600 µA range to 10 A, temperature, NCV, a Live-wire test, Min/Max, jack lights and a 3-year warranty, with KAIWEETS's manual giving CAT III 1000V / CAT IV 600V. The catch is that its own product page lists a lower maximum voltage than the manual and meter face, and it is bulky.",
  "KAIWEETS KM200s":
    "It is the least expensive way into True RMS, auto-ranging and NCV with a backlight, which covers batteries, extension cords and plug-in appliances well. Two things keep it below the HT118A: a CAT II 600V rating that rules out fixed wiring and panels, and no published accuracy figure from KAIWEETS.",
  "AstroAI DM6000AR":
    "True RMS and 6,000 counts with both auto and manual ranging make it a favorite for Arduino and Raspberry Pi work, where seeing millivolts on a 3.3 V rail matters. The Amazon listing's spec table gives CAT III 600V / CAT II 1000V while AstroAI's own page states no CAT rating, and it has no NCV or LoZ.",
  "Klein Tools MM325":
    "The cheapest way to get a Klein: CAT III 600V, Lead-Alert lights that warn when a lead is in the wrong jack, a backlight, a 2 m drop rating and a dedicated 1.5V/9V battery test. You give up auto-ranging, True RMS and AC current, so it suits household and battery checks rather than electronics.",
  "KAIWEETS HT118E":
    "A 20,000-count display and a 200 µA range at ±(0.5% + 5 digits) make it the budget pick for sleep-current and µA checks on battery devices. KAIWEETS doesn't claim True RMS, lists no relative mode for zeroing leads and doesn't publish per-range resolution, so it is better for current than for low-ohm work.",
  "KAIWEETS KM602":
    "Smart mode works out whether you are measuring voltage, resistance or continuity without a dial, and the built-in lithium battery charges by cable, so there are no cells to buy. It adds temperature, NCV and Max/Min/Avg. Its manual and meter face say CAT III 600V, lower than the listing claims, and there is no µA range.",
  "Southwire 16030A":
    "A deliberately limited meter: True RMS voltage with automatic AC/DC selection, continuity, resistance to 400 kΩ, NCV and a flashlight, in an IP67 case rated CAT IV 600V with a two-year warranty. It measures no current, capacitance or frequency, so it is a rugged voltage checker rather than a general multimeter.",
  "ANENG SZ26":
    "RPM and dwell for 4, 6 and 8-cylinder engines plus back-probe pins and piercing probes turn it into a very cheap engine analyzer for points ignitions and small engines. It is manual-ranging, 1,999-count, DC-only for current and has no Min/Max, and every spec comes from its Amazon listing.",
  "KAIWEETS KM100":
    "A 2,000-count manual meter rated CAT III 600V with double fuses, a backlight, data hold and a carrying case, which is a higher safety rating than most meters this cheap. It can't measure AC current and has no auto-ranging, temperature or Min/Max, and KAIWEETS's own site doesn't list it.",
  "AstroAI AM33D":
    "A small 2,000-count meter for the glovebox or junk drawer: DC and AC volts to 600 V, a 2000 µA range up to 10 A DC, resistance, diode and continuity, with a backlight. AstroAI rates it CAT II 600V / CAT III 300V, so it belongs on batteries, fuses and car circuits, not household wiring.",
};

const advice = [
  {
    heading: "Spend on the rating, not the dial",
    body:
      "Two meters at the same price can differ by a whole safety category. A CAT III 600V meter costs little more than a CAT II one, and it is the difference between a tool you can use on a receptacle and one you shouldn't. Count functions only after the rating fits the worst circuit you will touch.",
  },
  {
    heading: "Match the meter to three jobs, not thirty",
    body:
      "Write down the three things you will measure most. Batteries and fuses point to the KM100 or MM325; household outlets to the HT118A or MM325; electronics to the DM6000AR or HT118E; old engines to the SZ26. Every extra dial position you never use is one more way to pick the wrong setting.",
  },
  {
    heading: "Budget for leads and fuses",
    body:
      "The leads in a budget box are the first thing to fail. A pair of properly rated silicone leads is a cheap upgrade that improves both safety and contact. Look up the fuse sizes in the manual before you need them; some budget meters use sizes that aren't stocked locally.",
  },
  {
    heading: "Know when to step up",
    body:
      "If you start working inside panels, on service entrances, on variable-speed drives or for paying customers, a budget meter has done its job. That is the point to move to a CAT IV meter with LoZ and a long warranty, and to keep the cheap one as a spare in the car.",
  },
];

/** Where budget meters belong: the CAT categories mapped onto a house, from the service drop to a plug-in device. */
function CatLadderDiagram() {
  return (
    <svg
      viewBox="0 0 320 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of CAT measurement categories in a house: CAT IV at the service drop and meter, CAT III at the panel and fixed wiring, CAT II at receptacles and plug-in appliances, and below that battery and electronics work. Budget meters rated CAT II stay at the plug-in and battery end."
    >
      <g className="stroke-foreground" strokeWidth="1.5" fill="none">
        <rect x="8" y="14" width="98" height="40" rx="4" />
        <rect x="8" y="62" width="98" height="40" rx="4" />
        <rect x="8" y="110" width="98" height="40" rx="4" />
        <rect x="8" y="158" width="98" height="40" rx="4" />
      </g>
      <g fontSize="13" fontWeight="600" textAnchor="middle" className="fill-foreground">
        <text x="57" y="39">CAT IV</text>
        <text x="57" y="87">CAT III</text>
        <text x="57" y="135">CAT II</text>
        <text x="57" y="183">Low voltage</text>
      </g>
      <g fontSize="12" className="fill-muted">
        <text x="116" y="31">Service drop, meter</text>
        <text x="116" y="46">base, outdoor feeder</text>
        <text x="116" y="79">Panel, breakers,</text>
        <text x="116" y="94">fixed wiring, outlets</text>
        <text x="116" y="127">Plug-in appliances,</text>
        <text x="116" y="142">cords, tools</text>
        <text x="116" y="175">Batteries, cars,</text>
        <text x="116" y="190">circuit boards</text>
      </g>
      <g className="stroke-accent" strokeWidth="2.5" fill="none">
        <line x1="296" y1="66" x2="296" y2="198" />
        <line x1="290" y1="66" x2="302" y2="66" />
        <line x1="290" y1="198" x2="302" y2="198" />
      </g>
      <text x="312" y="132" fontSize="11" textAnchor="middle" transform="rotate(-90 312 132)" className="fill-accent">
        CAT III budget meters
      </text>
    </svg>
  );
}

export default function BestBudgetMultimetersPage() {
  return (
    <>
      <CategoryHero
        category="multimeters"
        label="Multimeters · Budget"
        heading="Best Budget Multimeters: 10 Cheap Picks Under $50"
        tagline="Inexpensive meters that keep a real safety rating."
        description="Our ten best budget multimeters, all under $50 on Amazon when we checked, ranked on how safely they handle household wiring, whether they read True RMS, what they can measure and what each one leaves out."
        primaryCta={{ label: "See the Full Multimeter Roundup", href: "/multimeters/best-multimeters" }}
        secondaryCta={{ label: "Compare Side by Side", href: "#full-comparison" }}
        stats={[
          { value: `${picks.length}`, label: "Compared" },
          { value: "100%", label: "Spec-Verified" },
          { value: "$0", label: "Sponsored" },
        ]}
      />

      <section className="mx-auto max-w-4xl px-6 pt-12 space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">The best budget multimeter, in two sentences</h2>
          <p className="text-muted leading-7">
            The best budget multimeter for most people is the KAIWEETS HT118A, because it pairs True RMS and a
            600 µA-to-10 A current range with a CAT III 1000V / CAT IV 600V rating in its manual for less than $50.
            If you only need a cheap meter for batteries, fuses and plug-in appliances, the KAIWEETS KM200s or the
            Klein Tools MM325 does the job for even less.
          </p>
          <p className="text-muted leading-7">
            A cheap multimeter is not automatically a bad one. Inexpensive meters now read volts, ohms and continuity
            well enough for nearly every household, car and hobby job. What separates a good budget meter from a risky
            one is mostly invisible on a product photo: the safety rating printed on the case, the fuses behind the
            current jacks, and whether the maker publishes an accuracy figure at all. We ranked these ten on exactly
            those points, then on True RMS, auto-ranging and extra functions. Every meter here showed an Amazon buy box
            below $50 at a New York delivery address on 28 November 2026; prices move daily, so check the live price
            before you buy.
          </p>
          <p className="text-muted leading-7">
            If your budget stretches further, our{" "}
            <Link href="/multimeters/best-multimeter-under-100" className={linkClass}>
              best multimeters under $100
            </Link>{" "}
            adds meters such as the UNI-T UT61E+ and Klein MM420, and the{" "}
            <Link href="/multimeters/best-true-rms-multimeters-under-100" className={linkClass}>
              best True RMS multimeters under $100
            </Link>{" "}
            ranks that tier on AC accuracy. For a plain-language look at how far a cheap meter&apos;s readings can be
            trusted, read{" "}
            <Link href="/multimeters/is-a-cheap-multimeter-accurate" className={linkClass}>
              is a cheap multimeter accurate?
            </Link>
          </p>
        </div>

        <Callout title="Cheap meter, same voltage">
          A budget price doesn&apos;t make a household circuit any less dangerous. Use only a meter rated at least
          CAT III 600V on receptacles, switches and panels, keep CAT II meters to plug-in equipment and batteries, and
          replace leads with cracked insulation. Keep the red lead out of the amps jack when you measure voltage. If you
          see scorching, smell burning or a breaker keeps tripping, switch off and call a licensed electrician; call 911
          for smoke or fire.
        </Callout>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Quick comparison</h2>
          <DataTable
            head={["#", "Meter", "Safety rating", "True RMS", "Ranging", "Counts", "Best for"]}
            rows={comparisonRows}
            mono={[0]}
          />
          <p className="text-xs text-muted leading-5">
            Ratings from each maker&apos;s manual, the meter face or the official Amazon listing; where they conflict we
            show the lower figure. &quot;Not stated&quot; means the maker doesn&apos;t claim True RMS. The KM200s count
            is from its Amazon title; KAIWEETS publishes no full spec table for it.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Best multimeters under $50: how they compare on paper</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Figure
              caption={
                <>
                  Display counts. More counts give finer resolution on the same range: 6,000 counts shows a 3.3 V rail
                  as 3.300 V, while 2,000 counts shows 3.30 V.
                </>
              }
            >
              <BarChart
                items={[
                  { label: "KAIWEETS HT118E", value: 20000, display: "20,000", highlight: true },
                  { label: "KAIWEETS HT118A", value: 6000, display: "6,000" },
                  { label: "AstroAI DM6000AR", value: 6000, display: "6,000" },
                  { label: "KAIWEETS KM602", value: 6000, display: "6,000" },
                  { label: "Southwire 16030A", value: 4000, display: "4,000" },
                  { label: "Klein Tools MM325", value: 2000, display: "2,000" },
                  { label: "KAIWEETS KM100", value: 2000, display: "2,000" },
                  { label: "AstroAI AM33D", value: 2000, display: "2,000" },
                  { label: "ANENG SZ26", value: 1999, display: "1,999" },
                ]}
              />
            </Figure>
            <Figure
              caption={
                <>
                  Highest CAT III voltage each meter is rated for, from the manual or meter face. The KM200s is rated
                  CAT II only, so it is left off; the AM33D reaches CAT III at 300 V.
                </>
              }
            >
              <BarChart
                items={[
                  { label: "KAIWEETS HT118A", value: 1000, display: "CAT III 1000V", highlight: true },
                  { label: "KAIWEETS HT118E", value: 1000, display: "CAT III 1000V", highlight: true },
                  { label: "AstroAI DM6000AR", value: 600, display: "CAT III 600V" },
                  { label: "Klein Tools MM325", value: 600, display: "CAT III 600V" },
                  { label: "KAIWEETS KM602", value: 600, display: "CAT III 600V" },
                  { label: "ANENG SZ26", value: 600, display: "CAT III 600V" },
                  { label: "KAIWEETS KM100", value: 600, display: "CAT III 600V" },
                  { label: "AstroAI AM33D", value: 300, display: "CAT III 300V" },
                ]}
              />
            </Figure>
          </div>
          <p className="text-muted leading-7">
            The Southwire 16030A is missing from the right-hand chart because Southwire rates it CAT IV 600V, a step
            above CAT III, which makes it the most robustly rated meter here even though it can&apos;t measure current.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Where an inexpensive multimeter belongs</h2>
          <p className="text-muted leading-7">
            The CAT rating tells you how large a transient the meter is built to survive, which depends on how close you
            are to the utility supply. The diagram maps the categories onto a typical house. Budget meters rated CAT III
            600V can work from the panel downward; those rated only CAT II belong at plug-in appliances, batteries and
            circuit boards.
          </p>
          <Figure caption={<>CAT categories in a house. The bracket marks the zone a CAT III 600V budget meter covers.</>}>
            <CatLadderDiagram />
          </Figure>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">What you give up by buying cheap</h2>
          <p className="text-muted leading-7">
            Every budget meter makes trade-offs, and the right one depends on which you can live with. This table shows
            where the ten differ most and what to do about each gap.
          </p>
          <DataTable head={["Area", "Best in this group", "Weakest in this group", "What to do"]} rows={whatYouGiveUp} />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">What to check before buying a cheap multimeter</h2>
          <InfoCards items={lookFor} />
          <KeyIdea title="A budget tolerance, worked out">
            The KM100&apos;s listing gives DC voltage accuracy of ±(1.0% + 5 digits). On its 20 V range a 2,000-count
            meter resolves 0.01 V, so a 12.60 V car battery could read anywhere from 12.60 × 1% + 5 × 0.01 = ±0.18 V,
            that is 12.42 V to 12.78 V. That is fine for telling a charged battery from a flat one, but too coarse to
            judge state of charge in 0.1 V steps. Our guide to{" "}
            <Link href="/multimeters/how-to-test-a-car-battery-with-a-multimeter" className={linkClass}>
              testing a car battery
            </Link>{" "}
            shows which readings matter, and{" "}
            <Link href="/multimeters/how-to-use-a-multimeter" className={linkClass}>
              how to use a multimeter
            </Link>{" "}
            covers the basics for a first meter.
          </KeyIdea>
        </div>
      </section>

      <ReviewArticle sources={MULTIMETER_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We considered only meters that showed an Amazon buy box below $50 at ZIP 10001 on 28 November 2026. We ranked them first on the safety rating printed on the meter or in the manual, then on True RMS, auto-ranging, current ranges, published accuracy and useful extras such as NCV and temperature. Specs come from maker manuals, product pages and official Amazon listings; none of these budget meters has been hands-on tested by us, so the ranking is desk research."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="multimeters" current={PATH} />
    </>
  );
}
