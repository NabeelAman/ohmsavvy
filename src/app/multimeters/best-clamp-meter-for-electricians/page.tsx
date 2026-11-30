import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { CategoryHero } from "@/components/CategoryHero";
import { ReviewArticle } from "@/components/ReviewArticle";
import { BarChart, Callout, DataTable, Figure, InfoCards, KeyIdea } from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { guidePicks } from "@/lib/content";
import { CLAMP_TOPICS } from "@/lib/sources";

export const metadata = buildMetadata({
  title: "Best Clamp Meter for Electricians: 10 Picks",
  description:
    "The best clamp meters for electricians, ranked on CAT rating, AC/DC current, inrush, LoZ and jaw size, from Fluke 323 and Klein CL445 to budget clamps.",
  path: "/multimeters/best-clamp-meter-for-electricians",
  image: "https://media.fluke.com/c0eacec0-218d-47a2-9ca4-b108002e0817_original__size.jpg",
});

const PATH = "/multimeters/best-clamp-meter-for-electricians";
const all = getAllPicks("multimeters");
const picks = guidePicks(PATH)
  .map((n) => all.find((p) => p.name === n)!)
  .filter(Boolean);

const linkClass = "text-accent hover:underline";

// Figures from each Pick's verified data (maker pages, datasheets and manuals; see the "Specs per" comments in
// src/lib/multimeter-catalog.ts and src/app/multimeters/best-multimeters/page.tsx).
// All ten showed an Amazon buy box at ZIP 10001 on 2026-11-28.
const comparisonRows: string[][] = [
  ["1", "Fluke 323", "400 A AC", "No", "CAT III 600V / CAT IV 300V", "No", "Light everyday clamp from Fluke"],
  ["2", "Klein Tools CL445", "600 A AC", "No", "CAT IV 600V / CAT III 750V", "Yes", "Inrush, NCV and V + A on one screen"],
  ["3", "Fieldpiece SC480", "600 A AC", "No", "CAT IV 600V / CAT III 1000V", "Yes", "Power, power factor, phase rotation"],
  ["4", "KAIWEETS HT208D", "1000 A AC/DC", "Yes", "CAT IV 600V / CAT III 1000V", "AC", "Budget DC current, LoZ, VFD mode"],
  ["5", "Fluke 117/323 Kit", "400 A AC (323)", "No", "CAT III 600V (both)", "No", "Meter and clamp in one purchase"],
  ["6", "Milwaukee 2235-20", "400 A AC", "No", "CAT III 600V", "Not stated", "Crews on Milwaukee tools"],
  ["7", "Fluke T5-600", "100 A AC (OpenJaw)", "No", "CAT III 600V", "No", "Fast volts and amps, no dial"],
  ["8", "Fluke 393 FC", "999.9 A AC/DC", "Yes", "CAT III 1500V / CAT IV 600V", "Not stated", "Solar PV strings and DC power"],
  ["9", "UEi DL579", "600 A AC", "No", "CAT IV 300V / CAT III 600V", "LRA", "Low Z, µA and inrush for HVAC crossover"],
  ["10", "Fluke 902 FC", "600 A AC", "No", "CAT III 600V / CAT IV 300V", "No", "HVAC service with phone logging"],
];

const jobs: string[][] = [
  ["Overloaded branch circuit", "AC amps on the hot conductor", "Any clamp here", "Clamp one conductor only, never the whole cable"],
  ["Motor that trips on start", "Inrush current", "Klein CL445, KAIWEETS HT208D, UEi DL579 (LRA)", "Inrush captures the start surge a normal reading misses"],
  ["Panel balancing", "AC amps on each phase", "Any clamp; SC480 adds phase rotation", "Compare phases under typical load"],
  ["Solar string or battery bank", "DC amps", "Fluke 393 FC, KAIWEETS HT208D", "Only AC/DC clamps read DC current"],
  ["VFD-driven motor", "Volts with a low-pass filter", "KAIWEETS HT208D, Fieldpiece SC480", "Unfiltered readings on drive outputs are unreliable"],
  ["Ghost voltage on dead circuit", "LoZ volts", "KAIWEETS HT208D, UEi DL579", "Most clamps here have no LoZ; pair with a meter that does"],
];

const lookFor = [
  {
    label: "CAT rating for the panel you open",
    desc: "Clamps live at the panel. CAT III 600V is the floor; CAT IV 600V on the CL445, SC480, HT208D and 393 FC covers service equipment.",
  },
  {
    label: "AC only, or AC and DC",
    desc: "Most electrician clamps read AC current only. Solar, battery, EV and DC drive work needs a Hall-effect AC/DC clamp such as the HT208D or 393 FC.",
  },
  {
    label: "Inrush",
    desc: "Motors, compressors and transformers draw several times their running current at start-up. An inrush mode captures that surge for nuisance-trip diagnosis.",
  },
  {
    label: "True RMS",
    desc: "Every clamp here except the T5-600 is True RMS. It matters because LED drivers, drives and computers draw distorted current.",
  },
  {
    label: "Jaw size",
    desc: "A 1-inch jaw, as on the Milwaukee 2235-20, suits branch circuits and most feeders; very large conductors and bus bars need a flexible iFlex probe.",
  },
  {
    label: "Leads still matter",
    desc: "A clamp reads current without contact, but voltage, continuity and µA readings still go through test leads, which must carry a matching CAT rating.",
  },
];

const faqs = [
  {
    question: "What is the best clamp meter for electricians?",
    answer:
      "For most electricians the Fluke 323 is the best clamp meter: True RMS, 400 A AC, CAT III 600V / CAT IV 300V and only 265 g. If you want CAT IV 600V, inrush and a non-contact detector, the Klein Tools CL445 offers more for less money. Electricians on commercial jobs who need power, power factor and phase rotation should look at the Fieldpiece SC480.",
  },
  {
    question: "Do electricians need a clamp meter that reads DC current?",
    answer:
      "Only if they work on DC systems: solar PV, battery storage, EV chargers, DC drives or telecom plant. Standard residential and commercial work is AC, which every clamp here measures. AC/DC clamps use a Hall-effect sensor instead of a current transformer, and the Fluke 393 FC and KAIWEETS HT208D on this list can read DC current through the jaw.",
  },
  {
    question: "What is inrush current and why measure it?",
    answer:
      "Inrush is the brief surge a motor, compressor or transformer draws at switch-on, often several times its running current for a fraction of a second. It explains breakers that trip only on start-up. A normal clamp display updates too slowly to catch it; an inrush mode, as on the Klein CL445 and KAIWEETS HT208D, records the peak over the start-up window.",
  },
  {
    question: "Can a clamp meter replace a multimeter for an electrician?",
    answer:
      "Not entirely. A clamp reads load current without opening the circuit and also handles volts and continuity through leads, but it usually has coarser resolution, fewer ranges and often no LoZ. Most electricians carry both, or a combination such as the Fluke 117/323 Kit. Our ranking of the best multimeters for electricians covers the meter half of that pair.",
  },
  {
    question: "Why does my clamp meter read zero when I clamp a power cord?",
    answer:
      "Because the hot and neutral currents in the cord flow in opposite directions and their magnetic fields cancel inside the jaw. Clamp one conductor at a time. For a plug-in appliance, use a line splitter that separates the hot conductor, or measure at the panel where the circuit's hot wire runs on its own.",
  },
  {
    question: "Is CAT III 600V enough for a clamp meter?",
    answer:
      "For panels, branch circuits and equipment inside a building, yes. Service entrances, meter bases and outdoor feeders fall under CAT IV, where the Klein CL445, Fieldpiece SC480, KAIWEETS HT208D and Fluke 393 FC are rated CAT IV 600V. The Fluke 323 and UEi DL579 reach CAT IV only at 300 V, which limits them at the origin of a 480 V service.",
  },
];

const fitNotes: Record<string, string> = {
  "Fluke 323":
    "It leads because it does the electrician's core clamp job without fuss: True RMS AC current to 400 A, CAT III 600V / CAT IV 300V and only 265 g, from the brand most contractors already trust. It reads no DC current and has no backlight, temperature or frequency mode, so it is a pure current clamp.",
  "Klein Tools CL445":
    "The best-equipped clamp for the money: 600 A AC with inrush, simultaneous volts and amps, NCV in the jaw, a backlit 6,000-count display, a worklight and a CAT IV 600V rating. Klein built it for HVAC, so it adds µA and temperature too. It can't clamp DC current and lists no LoZ.",
  "Fieldpiece SC480":
    "For commercial electricians it measures what other clamps can't: watts, VA, VAr and power factor, three-phase rotation and a low-pass filter for VFD voltage, plus 600 A AC with inrush and Bluetooth logging, rated CAT IV 600V / CAT III 1000V. It reads no DC current through the jaw and has a one-year warranty.",
  "KAIWEETS HT208D":
    "A low-cost way to get AC and DC clamp current to 1000 A, with LoZ, a VFD filter, AC inrush, NCV and CAT IV 600V / CAT III 1000V. That makes it useful for small solar and battery jobs too. KAIWEETS doesn't publish resolution figures and the current accuracy is ±(2.5% + 5).",
  "Fluke 117/323 Kit":
    "Fluke's official bundle of the 117 multimeter and 323 clamp in one soft case, so an apprentice gets LoZ, AutoVolt and NCV for voltage work plus a 400 A AC clamp. Both are CAT III 600V. It only makes sense if you need both tools.",
  "Milwaukee 2235-20":
    "A True RMS clamp with a 1-inch jaw, 400 A AC and 600 V AC/DC at CAT III 600V, plus resistance and continuity. It suits crews already on Milwaukee tools. It reads AC current only, and Milwaukee doesn't state auto-ranging or inrush.",
  "Fluke T5-600":
    "Not a clamp but an open-jaw tester: up to 100 A AC through the OpenJaw fork, 600 V AC/DC with automatic selection, continuity and resistance to 1,000 Ω, a 3 m drop rating and probes stored in the back. It is average-responding, not True RMS, and stops at 100 A.",
  "Fluke 393 FC":
    "The specialist for solar PV: CAT III 1500V / CAT IV 600V, 1500 V DC, 999.9 A AC or DC through the jaw, DC power, an audio polarity alarm and an IP54 body, with an 18-inch iFlex for AC to 2500 A. For electricians who don't install PV, it is far more expensive than they need.",
  "UEi DL579":
    "An HVAC/R clamp with features electricians use too: Low Z, NCV, LRA inrush and a backlit dual display, plus AC/DC microamps and two temperature probes. Its CAT IV rating stops at 300 V, the warranty is one year, and the clamp reads AC amps only.",
  "Fluke 902 FC":
    "A True RMS 600 A AC clamp with a DC µA range, capacitance, temperature and Fluke Connect logging to a phone. It is aimed at HVAC service, and Fluke lists no inrush, LoZ or DC amps, so electricians who don't cross into HVAC are better served higher up.",
};

const advice = [
  {
    heading: "Buy the clamp for the job your meter can't do",
    body:
      "If you already carry a good multimeter with LoZ, the clamp only needs to read current well and safely. That points to a simple, light clamp like the Fluke 323. If the clamp will be your only tool on some calls, pick one with NCV, inrush and good voltage functions, like the Klein CL445.",
  },
  {
    heading: "Check DC before you need it",
    body:
      "Solar, storage and EV work keep spreading into ordinary electrical contracting. An AC-only clamp reads nothing on a DC conductor. If there is any chance you will meet DC systems, an AC/DC clamp such as the KAIWEETS HT208D or Fluke 393 FC saves buying a second clamp later.",
  },
  {
    heading: "Match the CAT IV voltage to the service",
    body:
      "A CAT IV 300V rating covers a 120/240 V residential service but not a 277/480 V commercial one. If you work on commercial services, choose a clamp rated CAT IV 600V and test leads to match.",
  },
  {
    heading: "Zero DC clamps and center the conductor",
    body:
      "Hall-effect clamps drift slightly with temperature and nearby magnetic fields. Press zero with the jaw closed and empty before every DC reading, and hold the conductor in the center of the jaw. Both habits matter most at low currents.",
  },
];

/** How a clamp reads current: one conductor through the jaw, and why a whole cord reads zero. */
function ClampDiagram() {
  return (
    <svg
      viewBox="0 0 320 190"
      className="w-full h-auto"
      role="img"
      aria-label="Clamp meter diagram. Left: the jaw around a single hot conductor senses its magnetic field and reads the load current. Right: the jaw around a whole cord with hot and neutral carrying equal and opposite currents reads zero because the fields cancel."
    >
      <g className="stroke-foreground" strokeWidth="1.6" fill="none">
        <ellipse cx="80" cy="85" rx="44" ry="48" className="stroke-accent" strokeWidth="5" />
        <line x1="80" y1="26" x2="80" y2="150" />
        <ellipse cx="240" cy="85" rx="44" ry="48" className="stroke-accent" strokeWidth="5" />
        <line x1="228" y1="26" x2="228" y2="150" />
        <line x1="252" y1="26" x2="252" y2="150" />
      </g>
      <g fontSize="12" textAnchor="middle" className="fill-foreground">
        <text x="80" y="14">Hot only</text>
        <text x="240" y="14">Hot + neutral</text>
      </g>
      <g fontSize="14" textAnchor="middle" className="fill-foreground">
        <text x="64" y="90">↓</text>
        <text x="216" y="90">↓</text>
        <text x="264" y="90">↑</text>
      </g>
      <g fontSize="12" textAnchor="middle">
        <text x="80" y="172" className="fill-accent">reads load amps</text>
        <text x="240" y="172" className="fill-muted">fields cancel: 0 A</text>
      </g>
    </svg>
  );
}

export default function BestClampMeterForElectriciansPage() {
  return (
    <>
      <CategoryHero
        category="multimeters"
        label="Clamp Meters · For Electricians"
        heading="Best Clamp Meter for Electricians: Top 10 Ranked"
        tagline="Ranked on CAT rating, current reach and the jobs electricians do."
        description="Our top 10 clamp meters for electricians, ranked on CAT rating, AC and DC current, inrush, LoZ and power functions, from the Fluke 323 and Klein CL445 to solar and HVAC specialists."
        primaryCta={{ label: "See Multimeters for Electricians", href: "/multimeters/best-multimeter-for-electricians" }}
        secondaryCta={{ label: "Compare Side by Side", href: "#full-comparison" }}
        stats={[
          { value: `${picks.length}`, label: "Compared" },
          { value: "100%", label: "Spec-Verified" },
          { value: "$0", label: "Sponsored" },
        ]}
      />

      <section className="mx-auto max-w-4xl px-6 pt-12 space-y-10">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">The best clamp meter for electricians, in short</h2>
          <p className="text-muted leading-7">
            The best clamp meter for most electricians is the Fluke 323, because it reads True RMS AC current to 400 A
            in a 265 g body rated CAT III 600V / CAT IV 300V. If you want CAT IV 600V, inrush and a built-in voltage
            detector for less money, choose the Klein Tools CL445; for DC current on solar or battery jobs, the
            KAIWEETS HT208D is the budget answer.
          </p>
          <p className="text-muted leading-7">
            A clamp meter earns its place on an electrician&apos;s belt by reading current without opening the
            circuit. That makes it the tool for overloaded circuits, nuisance trips, panel balancing and motor
            diagnosis, jobs where putting a multimeter in series is slow and risky. We ranked these ten on how safely
            they work at the panel (CAT rating and voltage), how much current they read and whether that includes DC,
            then on inrush, LoZ, power functions and size. Two specialists, a solar clamp and an HVAC clamp, sit lower
            because they serve narrower jobs. The{" "}
            <Link href="/multimeters/clamp-meter-buying-guide" className={linkClass}>
              clamp meter buying guide
            </Link>{" "}
            explains the technology from scratch, and{" "}
            <Link href="/multimeters/how-to-measure-ac-current-with-a-clamp-meter" className={linkClass}>
              measuring AC current with a clamp meter
            </Link>{" "}
            walks through the technique.
          </p>
          <p className="text-muted leading-7">
            Comparing two of these directly? Read{" "}
            <Link href="/multimeters/fluke-323-vs-milwaukee-2235-20" className={linkClass}>
              Fluke 323 vs Milwaukee 2235-20
            </Link>
            ,{" "}
            <Link href="/multimeters/fluke-t5-600-vs-fluke-323" className={linkClass}>
              Fluke T5-600 vs 323
            </Link>{" "}
            or{" "}
            <Link href="/multimeters/fluke-117-vs-fluke-117-323-kit" className={linkClass}>
              Fluke 117 vs the 117/323 Kit
            </Link>
            .
          </p>
        </div>

        <Callout title="Clamping inside a live panel">
          Clamping is safer than opening a circuit, but the jaw still goes into a live enclosure. Wear the PPE your
          workplace requires, keep the jaw clear of bare bus bars and terminals, use a clamp rated for the panel&apos;s
          CAT level and voltage, and never clamp around uninsulated conductors above the meter&apos;s rating. Arc-flash
          hazards on commercial gear call for qualified personnel; call 911 for fire or injury.
        </Callout>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Quick comparison</h2>
          <DataTable
            head={["#", "Clamp", "Jaw current", "DC amps", "Safety rating", "Inrush", "Best for"]}
            rows={comparisonRows}
            mono={[0]}
          />
          <p className="text-xs text-muted leading-5">
            From each maker&apos;s page, datasheet or manual. The 393 FC&apos;s AC range extends to 2500 A with its
            included iFlex probe. &quot;Not stated&quot; means the maker doesn&apos;t list the function.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Current reach and safety rating compared</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Figure caption={<>Highest current through the jaw (or OpenJaw fork), without accessory probes.</>}>
              <BarChart
                items={[
                  { label: "KAIWEETS HT208D", value: 1000, display: "1000 A AC/DC", highlight: true },
                  { label: "Fluke 393 FC", value: 999.9, display: "999.9 A AC/DC", highlight: true },
                  { label: "Klein Tools CL445", value: 600, display: "600 A AC" },
                  { label: "Fieldpiece SC480", value: 600, display: "600 A AC" },
                  { label: "UEi DL579", value: 600, display: "600 A AC" },
                  { label: "Fluke 902 FC", value: 600, display: "600 A AC" },
                  { label: "Fluke 323", value: 400, display: "400 A AC" },
                  { label: "Milwaukee 2235-20", value: 400, display: "400 A AC" },
                  { label: "Fluke T5-600", value: 100, display: "100 A AC" },
                ]}
              />
            </Figure>
            <Figure caption={<>Highest voltage at which each clamp is rated CAT IV, per its maker.</>}>
              <BarChart
                items={[
                  { label: "Klein Tools CL445", value: 600, display: "CAT IV 600V", highlight: true },
                  { label: "Fieldpiece SC480", value: 600, display: "CAT IV 600V", highlight: true },
                  { label: "KAIWEETS HT208D", value: 600, display: "CAT IV 600V", highlight: true },
                  { label: "Fluke 393 FC", value: 600, display: "CAT IV 600V", highlight: true },
                  { label: "Fluke 323", value: 300, display: "CAT IV 300V" },
                  { label: "UEi DL579", value: 300, display: "CAT IV 300V" },
                  { label: "Fluke 902 FC", value: 300, display: "CAT IV 300V" },
                ]}
              />
            </Figure>
          </div>
          <p className="text-muted leading-7">
            The Milwaukee 2235-20, Fluke T5-600 and the Fluke 117/323 Kit are rated CAT III 600V with no CAT IV
            rating, so they don&apos;t appear in the right-hand chart.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">How a clamp meter reads current, and the classic mistake</h2>
          <p className="text-muted leading-7">
            An AC clamp is a current transformer: the conductor through the jaw acts as a one-turn primary, and the
            jaw&apos;s winding senses the alternating magnetic field around it. AC/DC clamps add a Hall-effect sensor
            that responds to a steady field too. Either way, the clamp sums every current passing through the jaw,
            which is why clamping a whole cable reads zero.
          </p>
          <Figure caption={<>One conductor gives a reading; hot and neutral together cancel to zero.</>}>
            <ClampDiagram />
          </Figure>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Electrician jobs and the clamp features they need</h2>
          <DataTable head={["Job", "Measurement", "Clamps here that do it", "Tip"]} rows={jobs} />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">What to look for in an electrician&apos;s clamp meter</h2>
          <InfoCards items={lookFor} />
          <KeyIdea title="Clamp accuracy, worked out">
            The KAIWEETS HT208D lists current accuracy of ±(2.5% + 5 digits). KAIWEETS doesn&apos;t publish the resolution, so assume an
            illustrative 0.1 A. For a 15.0 A load that is 15.0 × 2.5% + 5 × 0.1 = ±0.88 A, so anything from about 14.1 A to 15.9 A is within
            spec. That is fine for spotting an overloaded 15 A circuit, but too coarse to compare two similar loads.
            For fine current work, a multimeter in series is still the more precise tool; see{" "}
            <Link href="/multimeters/can-you-measure-current-without-breaking-the-circuit-with-a-multimeter" className={linkClass}>
              measuring current without breaking the circuit
            </Link>
            .
          </KeyIdea>
        </div>
      </section>

      <ReviewArticle sources={CLAMP_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We ranked clamp meters and one open-jaw tester for licensed and apprentice electricians. The CAT rating and voltage at the panel came first, then current reach including DC, inrush, LoZ and power functions, and finally size and warranty. Specialist solar and HVAC clamps were included but ranked on how well they serve general electrical work. Specs come from maker pages, datasheets and manuals; every pick showed an Amazon buy box on 28 November 2026. None of these clamps has been hands-on tested by us, so the ranking is desk research."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="multimeters" current={PATH} />
    </>
  );
}
