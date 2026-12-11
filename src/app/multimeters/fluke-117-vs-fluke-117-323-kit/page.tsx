// Specs per Fluke, checked 2026-10-26:
// - Fluke 117/323 kit page (contents and both tools' specs):
//   https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117-323-kit
//   (117 with silicone leads and holster; 323 with leads and soft case; TL175 leads; TPAK hanger; soft carrying case)
// - Fluke 323 page: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323
//   (400.0 A AC True RMS, ±(2% + 5) at 45 to 65 Hz; 600.0 V AC/DC; 400.0 Ω / 4000 Ω; 30 mm max conductor;
//   CAT III 600 V / CAT IV 300 V; 265 g; 2-year warranty; no DC current)
// - Fluke 117: 6.000 A and 10.00 A AC/DC, 20 A for 30 s; 550 g; 3-year warranty (kit page and 110 Series datasheet).
// Added 2026-12-11 from facts already cited on /multimeters/fluke-117-323-kit-review (checked 2026-11-28): the kit
// page's overview and "What's in the box" lists describe the leads differently (stated on the page); no kit warranty
// or calibration certificate is stated; 117 battery one 9 V, 400 h typical; 323 two AAA cells per its users manual;
// 117 AC V ±(1.0% + 3), 323 AC V ±(1.5% + 5); 117 capacitance to 9,999 µF; 323 has no backlight, capacitance,
// frequency, temperature or min/max. The 117 is hands-on tested (Pick handsOnTested: true); the 323 and the kit are
// desk research. No test results are published here. Worked figures are arithmetic; the readings are illustrative.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { MIXED_TOPICS } from "@/lib/sources";

const path = "/multimeters/fluke-117-vs-fluke-117-323-kit";

export const metadata = buildMetadata({
  title: "Fluke 117 vs Fluke 117/323 Kit",
  description:
    "Fluke 117 vs the 117/323 kit: the same meter alone or with a 400 A clamp, extra leads, TPAK and case. When two tools at once pay off, and when to buy later.",
  image: picks.find((p) => p.name === "Fluke 117")!.image,
  path: "/multimeters/fluke-117-vs-fluke-117-323-kit",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: MIXED_TOPICS,
  category: "multimeters",
  heading: "Fluke 117 vs Fluke 117/323 Kit",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Buy the 117 alone if amps rarely come up in your work, and add a clamp later if they start to. Buy the 117/323 kit if you'll regularly need volts and amps on the same running load, because two instruments let you read both at once. The 117 in the kit is the same meter; what changes is a 323 clamp (400 A AC), TL175 leads, a TPAK hanger and a case.",
  a: {
    pick: picks.find((p) => p.name === "Fluke 117")!,
    reviewHref: "/multimeters/fluke-117-review",
    imageAlt: "Fluke 117 digital multimeter",
    chooseIf: [
      "Your loads stay under 10 A, where the 117 reads current in series",
      "You already own a clamp meter, from Fluke or any other brand",
      "Your current work is DC (vehicles, solar, batteries), which the 323 can't read",
      "You want to see how often you actually need a clamp before spending on one",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Fluke 117/323 Kit")!,
    reviewHref: "/multimeters/fluke-117-323-kit-review",
    imageAlt: "Fluke 117/323 multimeter and clamp meter combo kit",
    chooseIf: [
      "You check compressors, pumps or motors and want running volts and amps at the same moment",
      "You want a second voltage reader on site to prove one meter against the other",
      "You'll hang the 117 on a panel door with the TPAK while the clamp works the conductors",
      "You'd otherwise buy a 323 separately within the year",
    ],
  },
  extraSpecs: [
    {
      label: "Includes",
      a: "Fluke 117 with test leads and holster",
      b: "Fluke 117 + Fluke 323 (with leads and soft case) + TL175 leads + TPAK + carrying case",
    },
    { label: "Clamp AC current", a: "No", b: "Yes, 400.0 A AC True RMS (via the 323)" },
    { label: "Series current (meter in circuit)", a: "6.000 A and 10.00 A AC/DC; 20 A for 30 s", b: "Same, via the included 117" },
    { label: "DC current by clamp", a: "No", b: "No (the 323 reads AC current only)" },
    { label: "Largest conductor clamped", a: "Not applicable", b: "30 mm (600 MCM)" },
    { label: "Voltage readers in the box", a: "One (117)", b: "Two (117 and 323, both to 600 V AC/DC)" },
    { label: "Safety ratings", a: "117: CAT III 600V", b: "117: CAT III 600V; 323: CAT III 600V / CAT IV 300V" },
    { label: "Batteries", a: "One 9V", b: "One 9V (117) + two AAA (323)" },
    { label: "Weight", a: "550 g", b: "550 g (117) + 265 g (323)" },
    { label: "Warranty", a: "3 years", b: "3 years (117); 2 years (323); no kit warranty stated" },
    { label: "Carrying case", a: "Not included", b: "Included soft case" },
  ],
  differences: [
    "Same meter: the kit's 117 is the standard 117 with its own silicone leads and holster, not a cut-down version.",
    "Current: the kit adds the 323's 400.0 A AC clamp range, against the 117's 10 A continuous (20 A for 30 s) through its leads.",
    "Simultaneous readings: with two instruments you can read a load's voltage on the 117 and its current on the 323 at the same moment.",
    "DC is unchanged: the 323 reads AC current only, so DC above 10 A still needs a different clamp.",
    "Accessories: the kit adds TL175 leads, a TPAK magnetic hanger and a soft carrying case.",
    "Warranty splits: 3 years on the 117 and 2 years on the 323, with no separate kit warranty stated by Fluke.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">What the extra box actually changes</h2>
        <p className="text-muted leading-7 mb-4">
          Every spec of the 117 is identical in both options, so the real question is what a second instrument does
          for your workflow. Three things stand out: amps beyond 10 A without opening a circuit, two readings at
          once, and a second voltage reader for cross-checks. The single-tool differences, including what the clamp
          gives up against a full multimeter, are covered in{" "}
          <Link href="/multimeters/fluke-117-vs-fluke-323" className={link}>
            Fluke 117 vs Fluke 323
          </Link>
          ; box contents and the conflicting lead descriptions on Fluke&apos;s kit page are in the{" "}
          <Link href="/multimeters/fluke-117-323-kit-review" className={link}>
            Fluke 117/323 kit review
          </Link>
          .
        </p>
        <Figure caption={<>What you carry: the 117 alone against the full kit, by Fluke&apos;s published weights (case and leads not included).</>}>
          <BarChart
            items={[
              { label: "117 alone", value: 550, display: "550 g" },
              { label: "323 alone", value: 265, display: "265 g" },
              { label: "117 + 323", value: 815, display: "815 g", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The 323 adds less than half the 117&apos;s weight to your bag. It also brings a different battery: the 117
          runs on one 9V cell rated for about 400 hours, while the 323 takes two AAA cells, so a kit owner keeps both
          sizes in the van.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Two instruments at once: a worked compressor check</h2>
        <p className="text-muted leading-7 mb-4">
          Many diagnoses need voltage and current from the same moment of operation. A compressor that pulls more
          current when the supply voltage sags is a classic case. With one meter you read volts, switch modes and
          read amps a minute later, under slightly different conditions. With the kit you do this:
        </p>
        <ol className="list-decimal pl-6 text-muted leading-7 space-y-2 mb-4">
          <li>Hang the 117 on the disconnect door with the TPAK and connect its leads across the contactor&apos;s line terminals.</li>
          <li>Close the 323&apos;s jaw around one compressor lead, not the whole cable.</li>
          <li>Start the unit and read both displays together once it settles.</li>
          <li>Compare the current with the nameplate rated load amps, and the voltage with the nameplate range.</li>
        </ol>
        <DataTable
          head={["Quantity (illustrative)", "Reading", "Tolerance from Fluke's specs"]}
          rows={[
            ["Voltage at contactor (117)", "236.0 V AC", "±(2.36 + 0.3) ≈ ±2.7 V"],
            ["Compressor current (323)", "11.4 A AC", "±(0.23 + 0.5) ≈ ±0.7 A, assuming 0.1 A steps"],
            ["Apparent power, V × A", "≈ 2.69 kVA", "Combined uncertainty ≈ ±7.5%"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Illustrative readings, not test results. The 11.4 A load is beyond the 117&apos;s 10 A rating, so even a
          single current reading needs the clamp here. The combined figure comes from adding the two percentage
          uncertainties (about 1.1% and 6.4%), which is a worst-case estimate.
        </p>
        <KeyIdea title="A second voltage reader is a safety feature">
          Live-dead-live testing means proving your tester on a known source before and after the dead check. With
          two instruments that each read 600 V AC, you can confirm one against the other on the same terminals in
          seconds. If they disagree, one has a blown fuse, a weak battery or a damaged lead, and you&apos;ve found out
          before trusting it on a circuit you plan to touch.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Buy now or add a clamp later?</h2>
        <p className="text-muted leading-7 mb-4">
          Starting with the 117 alone and buying a 323 later gets you the same two instruments, minus the bundled
          TL175 leads, TPAK and kit case. Whether the bundle is cheaper than two separate purchases depends on the
          day&apos;s listings for all three, so check before you buy. A simple way to decide: count how many of your
          last ten jobs needed a current reading above 10 A, or needed volts and amps together. Two or more points to
          the kit. Fewer, and the 117 alone is the better start.
        </p>
        <h2 className="text-2xl font-semibold mb-4 mt-8">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Better choice", "Why"]}
          rows={[
            ["HVAC or refrigeration service", "117/323 Kit", "Compressor amps above 10 A, read alongside contactor volts"],
            ["Residential remodel and rough-in", "Fluke 117 alone", "Mostly voltage, continuity and LoZ; amps are rare"],
            ["Facilities maintenance with motors and pumps", "117/323 Kit", "Running current without opening motor circuits"],
            ["Auto, RV or solar DC work", "Fluke 117 alone", "The 323 has no DC current; consider a DC clamp instead"],
            ["You already own any clamp meter", "Fluke 117 alone", "The kit's 323 would duplicate it"],
            ["Equipping a new apprentice's bag", "117/323 Kit", "Both tools, a case and a hanger in one order"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want a clamp that also reads DC, the{" "}
          <Link href="/multimeters/fluke-323-vs-fluke-325" className={link}>
            Fluke 323 vs Fluke 325
          </Link>{" "}
          comparison explains which step up in the family adds it. For the budget alternative to this bundle, see{" "}
          <Link href="/multimeters/fluke-15b-plus-vs-fluke-117-323-kit" className={link}>
            Fluke 15B+ vs Fluke 117/323 Kit
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Two tools, two different ratings">
            In the kit, only the 323 carries CAT IV 300V. When you move toward the service entrance, the clamp may go
            where the 117 shouldn&apos;t: keep the 117 on the load side of the main breaker, where its CAT III 600V
            rating applies. And keep the 117&apos;s red lead out of the A jack when the clamp is doing the current
            work, so a voltage check can&apos;t become a short through its fuse.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "The 117 is the same meter either way, so the kit is worth it only if you'll use the 323 often: for loads above 10 A, or for reading volts and amps on a running motor at the same time. If your work is mostly wiring, continuity and DC, buy the 117 alone and add a clamp later if the need shows up.",
  faqs: [
    {
      question: "Is the Fluke 117 inside the kit a different or lesser version?",
      answer:
        "No. Fluke lists the standard 117 in the kit, with its own silicone test leads and holster. True RMS, VoltAlert, the LoZ position and the 3-year warranty are all unchanged. The kit only adds the 323 clamp meter, TL175 leads, a TPAK hanger and a soft carrying case alongside it.",
    },
    {
      question: "How long is the warranty on the Fluke 117/323 kit?",
      answer:
        "It depends on the tool. Fluke gives the 117 three years and the 323 two years, and the kit page doesn't state a separate warranty for the bundle. Keep the purchase receipt for both serial numbers, because the clamp's coverage ends a year before the multimeter's.",
    },
    {
      question: "Can I use the 117 and 323 together to work out a motor's power?",
      answer:
        "You can estimate apparent power by multiplying the voltage reading from the 117 by the current from the 323. On a single-phase load, 236 V and 11.4 A (illustrative) gives about 2.69 kVA. Neither meter measures power factor, so true watts will be lower than that on a motor. For a rough load check against the nameplate, it is usually enough.",
    },
    {
      question: "What does the TPAK hanger do in the kit?",
      answer:
        "The TPAK is Fluke's ToolPak magnetic hanger. It holds the 117 on a steel panel door or enclosure at eye level, so both hands stay on the probes. In the kit it pairs well with the clamp: the 117 hangs and shows voltage while you hold the 323 around a conductor and read the current.",
    },
    {
      question: "Should an HVAC technician buy the kit or just the Fluke 117?",
      answer:
        "Usually the kit. Compressor and condenser fan checks mean reading running amps, often above the 117's 10 A rating, and comparing them with the nameplate. The 117 then handles capacitors, up to 9,999 µF, and control voltage. The kit has no microamp range for flame sensors, though, so gas-furnace work may still need a meter that lists one.",
    },
  ],
  roundup: { label: "See the full multimeter roundup", href: "/multimeters/best-multimeters" },
  related: [
    { label: "Fluke 117/323 kit review", href: "/multimeters/fluke-117-323-kit-review" },
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Fluke 117 vs Fluke 323", href: "/multimeters/fluke-117-vs-fluke-323" },
    { label: "Fluke 15B+ vs Fluke 117/323 Kit", href: "/multimeters/fluke-15b-plus-vs-fluke-117-323-kit" },
    { label: "Best multimeter for HVAC technicians", href: "/multimeters/best-multimeter-for-hvac-technicians" },
    { label: "Clamp Meter Buying Guide", href: "/multimeters/clamp-meter-buying-guide" },
  ],
};

export default function Fluke117VsFluke117323KitPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="multimeters" current={path} />
    </>
  );
}
