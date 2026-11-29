// Specs per this project's own already-verified Pick data in ../best-soldering-irons/page.tsx
// (YIHUA 939D+: official Amazon listing B08RBPHJNQ, cross-checked against yihua-soldering.com's
// 939D+ page for a 220V model; Q-MING 60W Kit: official Amazon listing B098JD8HD3). No new external
// research performed for this comparison; all facts below are restated from those already-sourced
// Pick entries.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/yihua-939d-plus-vs-q-ming-60w-kit";

export const metadata = buildMetadata({
  title: "YIHUA 939D+ vs Q-MING 60W Kit",
  description:
    "YIHUA 939D+ vs Q-MING 60W Kit: an ESD-safe PID station with a detachable iron against a simple dial-controlled starter kit. Specs and which to buy.",
  image: picks.find((p) => p.name === "YIHUA 939D+")!.image,
  path: "/soldering-irons/yihua-939d-plus-vs-q-ming-60w-kit",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "YIHUA 939D+ vs Q-MING 60W Kit",
  path,
  published: "2026-11-29",
  intro:
    "The YIHUA 939D+ and Q-MING 60W Kit sit at opposite ends of the entry-level soldering shelf. The 939D+ is a transformer-based, ESD-safe station with PID control, a detachable iron and a brushed aluminum panel. The Q-MING is a simpler dial-controlled kit with no digital readout and no ESD rating, but it comes complete with five tips and a stand at a lower price point.",
  a: {
    pick: picks.find((p) => p.name === "YIHUA 939D+")!,
    imageAlt: "YIHUA 939D+ ESD-safe digital soldering station with detachable iron",
    chooseIf: [
      "You need ESD-safe equipment for sensitive electronics work",
      "You want PID temperature control with a digital °C/°F readout",
      "You want a detachable 907E iron rather than one wired directly into the station",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Q-MING 60W Kit")!,
    reviewHref: "/soldering-irons/q-ming-60w-soldering-iron-kit-review",
    imageAlt: "Q-MING 60W soldering iron kit with stand and tips",
    chooseIf: [
      "You're buying your first iron and want the lowest reasonable price",
      "You want a complete kit (5 tips plus a stand) in one box",
      "You don't need ESD safety or a digital temperature readout",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "\"75W equivalent\" (listing); spec table says 120W", b: "60W" },
    { label: "Temperature control", a: "PID, LED display, °C/°F", b: "Adjustable dial, no digital readout" },
    { label: "Temperature range", a: "200–480°C", b: "200–450°C" },
    { label: "Heat-up time", a: "Not stated by YIHUA", b: "~15 seconds" },
    { label: "ESD safety", a: "Station and 907E iron both ESD safe", b: "Not stated" },
    { label: "Iron", a: "Detachable 907E, takes 900M tips", b: "Integrated, not stated as detachable" },
    { label: "Construction", a: "Transformer-based, brushed aluminum panel", b: "Not specified beyond basic kit build" },
    { label: "Kit contents", a: "Station, 907E iron, stand (per listing)", b: "Iron, 5 tips, a stand" },
  ],
  differences: [
    "The 939D+ uses PID control with a digital °C/°F display; the Q-MING has only an adjustable dial with no readout of the set temperature.",
    "The 939D+ and its 907E iron are both ESD safe; ESD safety isn't stated for the Q-MING kit at all.",
    "The 939D+'s iron is detachable from the station (the 907E, taking 900M tips); the Q-MING's Pick doesn't describe its iron as detachable.",
    "The 939D+ reaches 480°C against the Q-MING's 450°C, a 30°C higher ceiling, though both share the same 200°C floor.",
    "The Q-MING states a ~15 second heat-up time; YIHUA doesn't state a heat-up time for the 939D+.",
    "The 939D+'s own sources conflict on power (listing says \"75W equivalent\" but its spec table says 120W); the Q-MING's 60W figure has no such conflict in its listing.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Temperature range and control method</h2>
        <p className="text-muted leading-7 mb-4">
          Both irons start at the same 200°C floor, but the 939D+ reaches 30°C higher at 480°C against the
          Q-MING&apos;s 450°C ceiling. The bigger practical difference is how you set and read that temperature: the
          939D+&apos;s PID control shows an exact number on its display, while the Q-MING&apos;s dial has no readout at all,
          so you&apos;re estimating the setting from the dial&apos;s position alone.
        </p>
        <Figure caption={<>Maximum stated temperature for each.</>}>
          <BarChart
            items={[
              { label: "YIHUA 939D+", value: 480, display: "480°C", highlight: true },
              { label: "Q-MING 60W Kit", value: 450, display: "450°C" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Power is where the 939D+&apos;s own sources disagree: the Amazon listing&apos;s description calls it &quot;75W
          equivalent,&quot; but the same listing&apos;s spec table states 120W. YIHUA&apos;s own page for a 220V model quotes a
          450°C maximum rather than 480°C, so treat the headline numbers on the 939D+ with some caution and lean on
          the temperature range as the more consistent figure. The Q-MING&apos;s 60W rating carries no such conflict in
          its own listing.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">ESD safety and build quality</h2>
        <p className="text-muted leading-7 mb-4">
          The 939D+&apos;s station and its detachable 907E iron are both stated as ESD safe, which matters if you work
          on static-sensitive components like MOSFETs, CMOS logic or modern microcontrollers. The Q-MING kit&apos;s
          listing doesn&apos;t state an ESD rating at all, so treat it as a general-purpose iron for hobby work rather
          than a bench tool for sensitive parts.
        </p>
        <p className="text-muted leading-7 mb-4">
          Build quality follows a similar split. The 939D+ uses a transformer-based design with a brushed aluminum
          front panel, a construction choice that tends to run quieter and more electrically stable than a simple
          switching supply, though YIHUA doesn&apos;t publish independent figures to confirm that for this specific
          unit. The Q-MING&apos;s listing doesn&apos;t go beyond describing it as a basic kit, which lines up with its lower
          price and simpler feature set rather than suggesting a quality shortfall on its own.
        </p>
        <div className="mt-4">
          <KeyIdea title="A detachable iron matters more than it sounds">
            The 939D+&apos;s 907E iron detaches from the station and uses YIHUA&apos;s common 900M-series tips, so a worn
            iron or a different tip style can be swapped without replacing the whole unit. The Q-MING Pick doesn&apos;t
            describe its iron as detachable, which typically means replacing tips is still possible but swapping
            the iron itself isn&apos;t as straightforward. See our{" "}
            <Link href="/soldering-irons/soldering-iron-vs-soldering-station" className={link}>
              soldering iron vs soldering station
            </Link>{" "}
            guide for how that distinction plays out across the category.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Static-sensitive electronics (MOSFETs, logic ICs)", "YIHUA 939D+", "Station and iron both ESD safe; not stated for the Q-MING"],
            ["A first iron on the smallest budget", "Q-MING 60W Kit", "Lower price, complete kit with 5 tips and a stand"],
            ["Reading an exact set temperature", "YIHUA 939D+", "PID control with a digital °C/°F display"],
            ["Swapping the iron itself over time", "YIHUA 939D+", "907E iron detaches and uses common 900M tips"],
            ["Occasional, light use without ESD concerns", "Q-MING 60W Kit", "Simple dial control is enough for basic repairs"],
            ["Wanting a stated heat-up time", "Q-MING 60W Kit", "~15 seconds stated; YIHUA doesn&apos;t state one for the 939D+"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For a different budget comparison involving the Q-MING, see{" "}
          <Link href="/soldering-irons/pinecil-v2-vs-q-ming-60w-kit" className={link}>
            Pinecil V2 vs Q-MING 60W Kit
          </Link>{" "}
          or{" "}
          <Link href="/soldering-irons/yihua-862bd-plus-vs-q-ming-60w-kit" className={link}>
            YIHUA 862BD+ vs Q-MING 60W Kit
          </Link>
          .
        </p>
        <Callout title="ESD safety only helps if the whole setup is grounded">
          An ESD-safe iron reduces static risk only as part of a properly grounded workstation — a wrist strap and
          grounded mat matter as much as the iron itself. Either iron&apos;s tip reaches well over 200°C: let it cool on
          its stand before storing or handling the shaft near the tip.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Pick the YIHUA 939D+ if ESD safety, a digital readout and a detachable iron matter for your work. Pick the Q-MING 60W Kit if you want the lowest reasonable price for a complete starter kit and don't need ESD protection or a temperature display.",
  faqs: [
    {
      question: "Is the YIHUA 939D+ ESD safe?",
      answer:
        "Yes — both the station and its detachable 907E iron are stated as ESD safe per the official Amazon listing. The Q-MING 60W Kit's listing doesn't state an ESD rating.",
    },
    {
      question: "Does the Q-MING kit show the set temperature?",
      answer:
        "No. The Q-MING uses an adjustable dial with no digital readout, so you estimate the temperature from the dial's position. The YIHUA 939D+ has PID control with a digital °C/°F display showing the exact set point.",
    },
    {
      question: "How much power does the YIHUA 939D+ actually use?",
      answer:
        "It's unclear — the Amazon listing's description calls it \"75W equivalent\" but the same listing's spec table says 120W. We quote both figures rather than picking one, since the sources conflict. The Q-MING's 60W rating has no such conflict.",
    },
    {
      question: "Can you replace the iron on the YIHUA 939D+?",
      answer:
        "Yes — its 907E iron detaches from the station and uses YIHUA's common 900M-series tips, so the iron itself can be swapped. The Q-MING Pick doesn't describe its iron as detachable from the unit.",
    },
    {
      question: "Which reaches a higher temperature?",
      answer:
        "The YIHUA 939D+, at 480°C against the Q-MING's 450°C. Both share the same 200°C floor, so the practical difference is a 30°C higher ceiling on the 939D+.",
    },
    {
      question: "Does either kit come with helping hands or solder?",
      answer:
        "Per the listing, the 939D+ ships with the station, the 907E iron and a stand. The Q-MING ships with the iron, 5 tips and a stand. Neither listing we checked mentions helping hands or solder in the box, so budget for those separately if you don't already own them.",
    },
    {
      question: "Is the 939D+ worth the step up from the Q-MING for a beginner?",
      answer:
        "It depends on what you're soldering. If you're just starting with basic through-hole kits and hobby repairs, the Q-MING's lower price and simpler dial are enough. If you expect to touch static-sensitive boards or want a readable temperature setting from day one, the 939D+'s ESD safety and PID display are worth the step up.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "Q-MING 60W Kit review", href: "/soldering-irons/q-ming-60w-soldering-iron-kit-review" },
    { label: "Pinecil V2 vs Q-MING 60W Kit", href: "/soldering-irons/pinecil-v2-vs-q-ming-60w-kit" },
    { label: "YIHUA 862BD+ vs Q-MING 60W Kit", href: "/soldering-irons/yihua-862bd-plus-vs-q-ming-60w-kit" },
    { label: "Soldering iron vs soldering station", href: "/soldering-irons/soldering-iron-vs-soldering-station" },
  ],
};

export default function Yihua939dPlusVsQMing60wKitPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
