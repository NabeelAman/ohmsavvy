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
  title: "Best Pocket Multimeters: 8 Compact Picks",
  description:
    "The best pocket multimeters ranked on real size and weight, CAT rating, True RMS and current ranges, from palm-sized Flukes to slim Klein and compact clamps.",
  path: "/multimeters/best-pocket-multimeters",
  image: "https://media.fluke.com/aaea60ca-d3e7-4bc5-bd50-b108002c4419_original__size.jpg",
});

const PATH = "/multimeters/best-pocket-multimeters";
const all = getAllPicks("multimeters");
const picks = guidePicks(PATH)
  .map((n) => all.find((p) => p.name === n)!)
  .filter(Boolean);

const linkClass = "text-accent hover:underline";

// Sizes and weights from each Pick's verified sources: Fluke 101 (fluke.com en-in, 130 × 65 × 27 mm, 160 g),
// Fluke 106/107 (fluke.com, 142 × 69 × 28 mm, 200 g), Extech EX330 (extech.com, 147 × 76 × 42 mm, 260 g),
// Klein MM450 (kleintools.com, 165 × 80 × 27.8 mm; 258 g on the product page, 262 g in other Klein material),
// KAIWEETS KM200s (Amazon listing, 4.33 × 2.36 × 1.06 in, weight not stated), Fluke 323 (fluke.com, 265 g).
// All eight showed an Amazon buy box at ZIP 10001 on 2026-11-28.
const comparisonRows: string[][] = [
  ["1", "Klein Tools MM450", "165 × 80 × 27.8 mm", "258 g", "CAT III 600V", "Yes", "Slim True RMS for home and appliances"],
  ["2", "Fluke 107", "142 × 69 × 28 mm", "200 g", "CAT III 600V", "No", "A tough Fluke for a jacket pocket"],
  ["3", "Extech EX330", "147 × 76 × 42 mm", "260 g", "CAT III 600V", "Not stated", "Pocket meter with NCV and temperature"],
  ["4", "KAIWEETS KM200s", "About 110 × 60 × 27 mm", "Not stated", "CAT II 600V", "Yes", "The smallest and cheapest True RMS"],
  ["5", "Fluke 106", "142 × 69 × 28 mm", "200 g", "CAT III 600V", "No", "The 107's body for less"],
  ["6", "Fluke 101", "130 × 65 × 27 mm", "160 g", "CAT III 600V", "Not stated", "Lightest: volts and continuity only"],
  ["7", "Fluke 323", "Not stated", "265 g", "CAT III 600V / CAT IV 300V", "Yes", "A compact clamp for load current"],
  ["8", "Fieldpiece SC260", "Not stated", "Not stated", "CAT III 600V", "Yes", "Pocket-sized HVACR clamp"],
];

const pocketJobs: string[][] = [
  ["Is this outlet live?", "AC volts or NCV", "Any meter here; NCV on the EX330 and KM200s", "CAT III 600V for anything wired in"],
  ["Is this fuse or cord good?", "Continuity", "All eight", "Fast beeper helps"],
  ["How flat is this battery?", "DC volts", "All eight", "6,000 counts shows 12.63 V, not 12.6 V"],
  ["How much is this load drawing?", "Clamp current", "Fluke 323, Fieldpiece SC260", "Pocket lead meters need the circuit opened"],
  ["Is the run capacitor OK?", "Capacitance", "Fluke 106/107, EX330, SC260", "SC260 reads 4 nF to 4 mF"],
  ["Is the vent cold enough?", "Temperature", "Klein MM450, Extech EX330, SC260", "Needs the Type K probe"],
];

const lookFor = [
  {
    label: "Real dimensions, not \"pocket-sized\"",
    desc: "Marketing words mean little. Thickness decides whether a meter fits a shirt or jeans pocket; under 30 mm is comfortable, over 40 mm is a jacket meter.",
  },
  {
    label: "Leads that store with the meter",
    desc: "A small meter with a tangle of full-length leads is no longer small. Check whether the leads wrap around the case or fit a holster.",
  },
  {
    label: "CAT III 600V despite the size",
    desc: "Being small doesn't excuse a low rating. Seven of the eight here are CAT III 600V; the KM200s is CAT II and stays away from fixed wiring.",
  },
  {
    label: "What was cut to save space",
    desc: "Pocket meters drop True RMS, µA ranges, current entirely (Fluke 101) or temperature. Make sure the missing function isn't one you need.",
  },
  {
    label: "Battery type and auto-off",
    desc: "Most pocket meters run on AAA cells. Auto power-off matters more in a pocket, where the dial can get knocked on.",
  },
  {
    label: "Drop rating",
    desc: "Pocket meters fall off ladders and car seats. Fluke rates the 101 and 107 for a 1 m drop and Klein the MM450 for 2 m.",
  },
];

const faqs = [
  {
    question: "What is the best pocket multimeter?",
    answer:
      "The Klein Tools MM450 is the best pocket multimeter if you want True RMS: it is only 27.8 mm thick and weighs 258 g, with CAT III 600V, temperature and Lead-Alert jack lights. If you'd rather have a Fluke, the Fluke 107 is smaller at 142 × 69 × 28 mm and 200 g, but Fluke states it is not True RMS.",
  },
  {
    question: "What is the smallest multimeter that is still safe for outlets?",
    answer:
      "The Fluke 101 is the smallest CAT III 600V meter here at 130 × 65 × 27 mm and 160 g, so it is safe to use on receptacles with good leads. The KAIWEETS KM200s is smaller still, about 110 × 60 × 27 mm per its listing, but it is rated CAT II 600V, which suits plug-in appliances and batteries rather than fixed wiring.",
  },
  {
    question: "Can a pocket multimeter measure current?",
    answer:
      "Most can, with limits. The Fluke 106 has 4 A and 10 A ranges, and the Klein MM450 reads from a 400.0 µA range to 10 A. The Fluke 101 cannot measure current at all. For load current on mains circuits, a compact clamp such as the 265 g Fluke 323 is faster and safer because nothing is disconnected.",
  },
  {
    question: "Is a pocket multimeter accurate enough for real work?",
    answer:
      "For voltage, resistance and continuity, yes. The palm-sized Flukes use the same 6,000-count resolution as Fluke's full-size 115. What you give up is True RMS on most of them, µA ranges and features such as Min/Max or LoZ. That matters on drives, LED drivers and electronics, not on batteries, fuses and clean mains checks.",
  },
  {
    question: "Is a pen-style or credit-card multimeter a good idea?",
    answer:
      "They are convenient for quick checks but usually trade away safety rating, current ranges and lead quality to reach that shape. We haven't ranked any here because none we track combines a verified CAT III 600V rating with a live Amazon buy box. A palm-sized meter like the Fluke 101 or 107 is only slightly larger and keeps a proper rating.",
  },
];

const fitNotes: Record<string, string> = {
  "Klein Tools MM450":
    "It ranks first because it is the slimmest True RMS meter we track: 27.8 mm thick and 258 g, with CAT III 600V, auto-ranging, a self-adjusting reverse-contrast 4,000-count display, Lead-Alert lights, temperature from −40°F to 1832°F and a 2 m drop rating. It is longer than the palm-sized Flukes, and it has no NCV or LoZ.",
  "Fluke 107":
    "A 200 g Fluke that fits a jacket or cargo pocket, with CAT III 600V, a 6,000-count backlit display, capacitance, frequency, duty cycle, diode test, a 1 m drop rating and a two-year warranty. Fluke says plainly it is not True RMS, which is the only reason it sits behind the MM450.",
  "Extech EX330":
    "The only pocket meter here with both a built-in NCV detector and Type K temperature, plus capacitance, frequency and duty cycle. At 42 mm it is the thickest of the lead meters, and Extech doesn't list it as True RMS, so treat AC readings on distorted waveforms with caution.",
  "KAIWEETS KM200s":
    "The smallest and least expensive meter here, about 110 × 60 × 27 mm per its listing, with True RMS, auto-ranging, NCV and a backlight. Its CAT II 600V rating keeps it off fixed wiring, and KAIWEETS publishes no accuracy figure, so it is best as a glovebox or bench drawer meter.",
  "Fluke 106":
    "The same 142 × 69 × 28 mm, 200 g body and CAT III 600V rating as the 107, with 4 A and 10 A current ranges, capacitance and data hold. It drops the 107's diode test, frequency and duty cycle and has no mA or µA ranges, so pay the small difference for the 107 unless price is everything.",
  "Fluke 101":
    "The lightest meter here at 160 g and 130 × 65 × 27 mm, with CAT III 600V, 6,000 counts, capacitance, frequency and duty cycle. It has only two jacks and measures no current, isn't described as True RMS and comes to the US as a third-party import with a one-year warranty.",
  "Fluke 323":
    "Not a multimeter but the compact way to read load current: a 265 g True RMS clamp to 400 A AC rated CAT III 600V / CAT IV 300V. It measures no DC current and has no backlight, temperature or frequency, so pair it with a pocket lead meter.",
  "Fieldpiece SC260":
    "Fieldpiece's pocket-sized HVACR clamp: 400 A AC, 600 V AC/DC, capacitance from 4 nF to 4 mF for run caps, Type K temperature, NCV, a backlight and a swivel magnet. It has no microamp range for flame sensors and a one-year warranty, and Fieldpiece doesn't publish its size in the sources we use.",
};

const advice = [
  {
    heading: "Decide which pocket it lives in",
    body:
      "A shirt pocket takes the Fluke 101 or KM200s; a jacket or cargo pocket takes the 106, 107 and MM450; the EX330 at 42 mm thick is a toolbag or glovebox meter. Measure the pocket before you choose, and remember the leads need somewhere to go too.",
  },
  {
    heading: "Keep the main meter for the hard jobs",
    body:
      "A pocket meter is usually a second meter. It answers quick questions without walking back to the truck. For panel work, drives and intermittent faults, a full-size True RMS meter with LoZ and Min/Max is still the right tool, and the pocket meter shouldn't pretend to be one.",
  },
  {
    heading: "Pair a pocket meter with a pocket clamp",
    body:
      "If you need current on mains circuits, a small lead meter plus a compact clamp covers more than any single pocket meter can. The Fluke 107 and 323 together still weigh less than one full-size Fluke 115, and you never have to open a circuit to read amps.",
  },
];

/** Side-profile thickness of the pocket meters to scale, against a full-size Fluke 115. */
function ThicknessDiagram() {
  const rows = [
    { name: "KAIWEETS KM200s", mm: 27 },
    { name: "Fluke 101", mm: 27 },
    { name: "Klein MM450", mm: 27.8 },
    { name: "Fluke 106 / 107", mm: 28 },
    { name: "Extech EX330", mm: 42 },
    { name: "Fluke 115 (full size)", mm: 46 },
  ];
  const scale = 2.5;
  return (
    <svg
      viewBox="0 0 320 200"
      className="w-full h-auto"
      role="img"
      aria-label="Thickness of pocket multimeters drawn to scale: KAIWEETS KM200s and Fluke 101 about 27 mm, Klein MM450 27.8 mm, Fluke 106 and 107 28 mm, Extech EX330 42 mm, against a full-size Fluke 115 at 46 mm."
    >
      {rows.map((r, i) => {
        const y = 14 + i * 31;
        const w = r.mm * scale;
        const full = r.mm > 45;
        return (
          <g key={r.name}>
            <text x="4" y={y + 15} fontSize="12" className="fill-foreground">
              {r.name}
            </text>
            <rect
              x="150"
              y={y + 2}
              width={w}
              height="18"
              rx="4"
              className={full ? "fill-muted/30 stroke-muted" : "fill-accent/20 stroke-accent"}
              strokeWidth="1.2"
            />
            <text x={154 + w} y={y + 15} fontSize="11" className="fill-muted">
              {r.mm} mm
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function BestPocketMultimetersPage() {
  return (
    <>
      <CategoryHero
        category="multimeters"
        label="Multimeters · Pocket & Compact"
        heading="Best Pocket Multimeters: 8 Compact Meters and Clamps"
        tagline="Measured in millimeters, not marketing."
        description="Our eight best pocket multimeters, ranked on their published size and weight, safety rating, True RMS and the measurements they keep, from palm-sized Flukes and the slim Klein MM450 to compact clamps."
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
          <h2 className="text-2xl sm:text-3xl font-semibold">Which pocket multimeter should you carry?</h2>
          <p className="text-muted leading-7">
            The best pocket multimeter is the Klein Tools MM450 if you want True RMS, because it is only 27.8 mm thick
            and 258 g yet keeps CAT III 600V, temperature and a 10 A range. If you want the smallest genuine Fluke, the
            200 g Fluke 107 is the pick, as long as you can live without True RMS.
          </p>
          <p className="text-muted leading-7">
            A pocket meter earns its place by being with you when a question comes up: whether a receptacle is live,
            whether a fuse has blown, how flat a battery is. That only works if it is small enough to carry every day
            and still safe enough to use on the circuits you meet. So we ranked these eight on published dimensions and
            weight first, then on safety rating, True RMS and which functions survived the shrinking. Where a maker
            doesn&apos;t publish a figure, the table says so rather than guessing. Two compact clamps close the list for
            people who need load current without carrying a full-size meter.
          </p>
          <p className="text-muted leading-7">
            Torn between the palm-sized Flukes? Read{" "}
            <Link href="/multimeters/fluke-106-vs-fluke-107" className={linkClass}>
              Fluke 106 vs 107
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/fluke-107-vs-fluke-101" className={linkClass}>
              Fluke 107 vs 101
            </Link>
            , or the full{" "}
            <Link href="/multimeters/fluke-107-review" className={linkClass}>
              Fluke 107 review
            </Link>
            . For every Fluke model in one place, see our ranking of the{" "}
            <Link href="/multimeters/best-fluke-multimeters" className={linkClass}>
              best Fluke multimeters
            </Link>
            .
          </p>
        </div>

        <Callout title="Small meter, full-size hazards">
          A compact meter still meets the same voltages as a full-size one. Use a meter rated at least CAT III 600V on
          receptacles and fixed wiring, keep the KM200s and other CAT II meters to plug-in gear and batteries, and check
          that short or coiled leads still carry a matching rating. Don&apos;t measure current on a circuit you
          can&apos;t safely open; use a clamp. Call a licensed electrician for panel work, and 911 for smoke or fire.
        </Callout>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Quick comparison</h2>
          <DataTable
            head={["#", "Meter", "Size", "Weight", "Safety rating", "True RMS", "Best for"]}
            rows={comparisonRows}
            mono={[0]}
          />
          <p className="text-xs text-muted leading-5">
            Sizes and weights from each maker&apos;s page or datasheet; the KM200s size is converted from the inches on
            its Amazon listing. Klein gives the MM450 as 258 g on its product page and 262 g elsewhere. &quot;Not
            stated&quot; means the figure isn&apos;t in our verified sources.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Size and weight compared</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Figure caption={<>Thickness to scale. Under about 30 mm is comfortable in a shirt or jeans pocket.</>}>
              <ThicknessDiagram />
            </Figure>
            <Figure
              caption={
                <>
                  Published weight in grams. The KM200s and SC260 aren&apos;t shown because their weight isn&apos;t
                  published in our sources; the full-size Fluke 115 (550 g) is included for scale.
                </>
              }
            >
              <BarChart
                items={[
                  { label: "Fluke 101", value: 160, display: "160 g", highlight: true },
                  { label: "Fluke 106", value: 200, display: "200 g" },
                  { label: "Fluke 107", value: 200, display: "200 g" },
                  { label: "Klein Tools MM450", value: 258, display: "258 g" },
                  { label: "Extech EX330", value: 260, display: "260 g" },
                  { label: "Fluke 323", value: 265, display: "265 g" },
                  { label: "Fluke 115", value: 550, display: "550 g (full size)" },
                ]}
              />
            </Figure>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">Everyday pocket checks and which meter handles them</h2>
          <DataTable head={["Question", "Function", "Meters here that do it", "Note"]} rows={pocketJobs} />
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-semibold">What to look for in a pocket multimeter</h2>
          <InfoCards items={lookFor} />
          <KeyIdea title="Why 6,000 counts matters even in a small meter">
            Display count sets resolution. On a 6 V range, a 6,000-count meter shows 5.999 V, so a 3.7 V lithium cell
            reads as 3.712 V; a 2,000-count meter on its 20 V range shows 3.71 V. Both are fine for good-or-bad checks,
            but the finer reading helps when you are comparing cells or watching a supply sag. The palm-sized Flukes
            keep 6,000 counts despite their size. Our guides to{" "}
            <Link href="/multimeters/how-to-read-a-multimeter" className={linkClass}>
              reading a multimeter
            </Link>{" "}
            and{" "}
            <Link href="/multimeters/how-to-test-aa-batteries-with-a-multimeter" className={linkClass}>
              testing AA batteries
            </Link>{" "}
            put this into practice.
          </KeyIdea>
        </div>
      </section>

      <ReviewArticle sources={MULTIMETER_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We considered compact meters and clamps whose maker or official listing publishes a small size or low weight, and that showed an Amazon buy box at ZIP 10001 on 28 November 2026. We ranked them on carry size first, then safety rating, True RMS, the functions kept and durability. Specs come from maker pages, datasheets and official Amazon listings; none of these eight has been hands-on tested by us, so the ranking is desk research."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="multimeters" current={PATH} />
    </>
  );
}
