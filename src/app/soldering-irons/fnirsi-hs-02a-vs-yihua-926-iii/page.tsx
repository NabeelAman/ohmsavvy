// Specs per this project's own already-verified Pick data in
// src/app/soldering-irons/best-soldering-irons/page.tsx (FNIRSI HS-02A: fnirsi.com HS-02 page, covers
// HS-02A/B, and the official Amazon listing B0DBLMH1HS; YIHUA 926 III: the official Amazon listing
// B082F1WKP9 and yihua-soldering.com's 926LED-III page). No new external research done for this page;
// every fact below is copied from those already-sourced Pick entries.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/fnirsi-hs-02a-vs-yihua-926-iii";
const link = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "FNIRSI HS-02A vs YIHUA 926 III",
  description:
    "FNIRSI HS-02A vs YIHUA 926 III: a 61g USB-C pen iron against a PID bench station with helping hands and six tips. Specs and which fits how you solder.",
  image: picks.find((p) => p.name === "FNIRSI HS-02A")!.image,
  path: "/soldering-irons/fnirsi-hs-02a-vs-yihua-926-iii",
});

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "FNIRSI HS-02A vs YIHUA 926 III",
  path,
  published: "2026-11-29",
  intro:
    "The FNIRSI HS-02A and the YIHUA 926 III solve the same problem — getting a tip to temperature and keeping it there — from opposite ends of the format spectrum. The HS-02A is a 61g pen iron that draws up to 100W from a USB-C charger. The 926 III is a small PID-controlled bench station that comes as a full kit, with helping hands, six tips and an iron holder built into the body.",
  a: {
    pick: picks.find((p) => p.name === "FNIRSI HS-02A")!,
    imageAlt: "FNIRSI HS-02A USB-C soldering iron, front view",
    chooseIf: [
      "You want the smallest, lightest iron that still delivers real wattage",
      "You already own a USB-C PD or QC charger and don't want a separate power brick",
      "You want presets and a color screen instead of a bench station's footprint",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "YIHUA 926 III")!,
    imageAlt: "YIHUA 926 III soldering station kit, front view",
    chooseIf: [
      "You want a complete kit: helping hands, six tips and solder in one box",
      "You'd rather have a station with a built-in iron holder than a loose pen iron",
      "You want PID control with a sleep timer and digital calibration",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "Up to 100W, USB-C PD/QC 9–20V", b: "60W per listing (YIHUA's own site: 130W max, 18W rated)" },
    { label: "Heat-up time", a: "2–3s tinning (FNIRSI's own figures differ)", b: "Not stated by YIHUA" },
    { label: "Temperature control", a: "Digital, color screen, 100–450°C, 3 presets", b: "PID, LED display, 90–480°C" },
    { label: "Weight", a: "61g (iron only)", b: "Not stated — sold as a station, not a handheld" },
    { label: "Kit contents", a: "Six tips (K, KU, JS, I, C2, B), 100W charger, mini stand", b: "Two helping hands, six 900M-series tips, lead-free solder, solder sucker, ESD-safe tweezers" },
    { label: "Extras", a: "Sleep, auto power-off, child lock", b: "Adjustable sleep (5, 10 or 30 min), digital calibration" },
    { label: "Best for", a: "Portable kits that need real power", b: "First station for hobby electronics" },
  ],
  differences: [
    "The HS-02A is a 61g pen iron with no station; the 926 III is a bench station with the iron holder built into the body and tip slots in the rear guard.",
    "The HS-02A needs a USB-C PD/QC charger (its 100W charger is included); the 926 III plugs into the wall as a self-contained station — YIHUA's power figures for it conflict between the listing (60W) and its own site (130W max, 18W rated).",
    "The HS-02A stores three temperature presets on a color screen; the 926 III uses PID control with an LED display and switches between °C and °F.",
    "The 926 III's kit includes two helping hands, lead-free solder and a solder sucker; the HS-02A's kit includes six tips, a 100W charger and a mini stand, but no helping hands or solder.",
    "The 926 III has an adjustable sleep timer (5, 10 or 30 minutes); the HS-02A has sleep, auto power-off and a child lock, but no stated timer options.",
    "The HS-02A's tip set (K, KU, JS, I, C2, B) is specific to FNIRSI's HS-02A — not the HS-02B; the 926 III takes YIHUA's widely available 900M-series tips.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Format and power delivery compared</h2>
        <p className="text-muted leading-7 mb-4">
          The single biggest difference between these two isn&apos;t a number on a spec sheet — it&apos;s what sits on your
          bench. The HS-02A is a loose pen iron that depends entirely on the USB-C charger you plug it into. The
          926 III is a self-contained station with its own stand, holder and kit of accessories.
        </p>
        <Figure caption={<>Maximum rated power: the HS-02A&apos;s 100W USB-C figure against the 926 III&apos;s two conflicting numbers.</>}>
          <BarChart
            items={[
              { label: "FNIRSI HS-02A", value: 100, display: "Up to 100W (USB-C PD/QC)", highlight: true },
              { label: "YIHUA 926 III (listing)", value: 60, display: "60W (per Amazon listing)" },
              { label: "YIHUA 926 III (YIHUA site)", value: 130, display: "130W max (YIHUA's own page)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The 926 III&apos;s conflicting power figures are worth flagging on their own: the Amazon listing we checked
          says 60W, while YIHUA&apos;s own page quotes 130W maximum and 18W rated. We can&apos;t resolve that conflict from
          the sources available, so treat the station&apos;s true power draw as an open question rather than a settled
          number — a caution that doesn&apos;t apply to the HS-02A&apos;s single, consistent 100W USB-C PD/QC figure.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Fitting soldering gear in a small bag", "FNIRSI HS-02A", "61g pen iron vs. a full station with helping hands"],
            ["A first complete kit with accessories included", "YIHUA 926 III", "Helping hands, solder, solder sucker and tweezers in the box"],
            ["Using a charger you already own", "FNIRSI HS-02A", "Runs from any USB-C PD/QC charger"],
            ["Wanting a fixed, known power draw", "FNIRSI HS-02A", "Single 100W figure vs. the 926 III's conflicting 60W/130W numbers"],
            ["A dedicated spot for the iron between joints", "YIHUA 926 III", "Holder and tip slots built into the station body"],
            ["Precise, adjustable idle timing", "YIHUA 926 III", "Sleep at 5, 10 or 30 minutes vs. the HS-02A's unstated timer options"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you&apos;re weighing the HS-02A against other portable options instead, see{" "}
          <Link href="/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" className={link}>
            FNIRSI HS-02A vs Pinecil V2
          </Link>{" "}
          and{" "}
          <Link href="/soldering-irons/ts101-vs-fnirsi-hs-02a" className={link}>
            TS101 vs FNIRSI HS-02A
          </Link>
          , or see how the 926 III compares to another station in{" "}
          <Link href="/soldering-irons/yihua-939d-plus-vs-yihua-926-iii" className={link}>
            YIHUA 939D+ vs YIHUA 926 III
          </Link>
          .
        </p>
        <p className="text-muted leading-7 mt-4">
          Neither iron is clearly better for every job — the right pick depends more on where you solder than any
          single spec here. Someone who repairs devices in the field or travels for work gets more value from the
          HS-02A&apos;s 61g size and single consistent power figure than from the 926 III&apos;s larger kit, while a
          hobbyist setting up a fixed bench for the first time benefits more from the station&apos;s built-in holder
          and included accessories than from the pen iron&apos;s portability.
        </p>
      </section>

      <Callout title="ESD safety isn't the same on both sides">
        The 926 III&apos;s kit includes ESD-safe tweezers, but the station itself doesn&apos;t state an ESD rating in the
        sources we checked. The HS-02A&apos;s ESD rating isn&apos;t stated either. If you work on ESD-sensitive boards, check
        each maker&apos;s current documentation before relying on either tool for that purpose, and always rest a hot
        tip in a stand, away from cords and flammable material, until it&apos;s cooled.
      </Callout>
    </>
  ),
  bottomLine:
    "Pick the FNIRSI HS-02A if you want the smallest possible iron with a dependable 100W USB-C power figure and don't mind supplying your own bench setup. Pick the YIHUA 926 III if you'd rather have a complete first station — helping hands, six tips and solder included — and can live with its conflicting power specs.",
  faqs: [
    {
      question: "How much does the FNIRSI HS-02A weigh?",
      answer:
        "61 grams for the iron itself, per FNIRSI's listing. That's a pen-sized iron, not a bench tool, and it has no built-in battery, so it always needs a USB-C PD or QC power source plugged in.",
    },
    {
      question: "What's the real wattage of the YIHUA 926 III?",
      answer:
        "We can't say for certain. The Amazon listing we checked states 60W, while YIHUA's own site lists 130W maximum and 18W rated for the same station. Treat the headline number with care until YIHUA publishes a single consistent figure.",
    },
    {
      question: "Does the YIHUA 926 III kit include solder and tools?",
      answer:
        "Yes. The Amazon kit adds two helping hands, six 900M-series tips, lead-free solder, a solder sucker and ESD-safe tweezers, on top of the station and its PID-controlled iron.",
    },
    {
      question: "Can the HS-02A run from a phone charger?",
      answer:
        "Only if that charger supports USB-C PD or QC fast charging and can deliver enough voltage (9–20V) for meaningful power. A basic 5V-only charger will run the HS-02A at a fraction of its rated wattage.",
    },
    {
      question: "Which has a higher maximum temperature?",
      answer:
        "The YIHUA 926 III, at 90–480°C against the HS-02A's 100–450°C. Both are PID- or preset-based digital systems, but the 926 III's range extends 30°C higher at the top end.",
    },
    {
      question: "Which iron is better for field repairs away from a bench?",
      answer:
        "The FNIRSI HS-02A, since it's a 61g pen iron that runs from any USB-C PD/QC charger or power bank you carry. The YIHUA 926 III is a self-contained station meant to stay on a fixed bench, not travel with you.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "FNIRSI HS-02A vs Pinecil V2", href: "/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" },
    { label: "TS101 vs FNIRSI HS-02A", href: "/soldering-irons/ts101-vs-fnirsi-hs-02a" },
    { label: "YIHUA 939D+ vs YIHUA 926 III", href: "/soldering-irons/yihua-939d-plus-vs-yihua-926-iii" },
    { label: "FNIRSI HS-02A vs Hakko FX-601", href: "/soldering-irons/fnirsi-hs-02a-vs-hakko-fx-601" },
    { label: "How to tin a soldering iron tip", href: "/soldering-irons/how-to-tin-a-soldering-iron-tip" },
  ],
};

export default function FnirsiHs02aVsYihua926IiiPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
