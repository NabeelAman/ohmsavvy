// Specs per this project's own already-verified Pick data in
// src/app/soldering-irons/best-soldering-irons/page.tsx (Liouhoum 80W Soldering Iron Kit: the official
// Amazon listing, no maker site found; YIHUA 862BD+: the official Amazon listing). No new external
// research done for this page.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/liouhoum-80w-soldering-iron-kit-vs-yihua-862bd-plus";
const link = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "Liouhoum 80W Kit vs YIHUA 862BD+",
  description:
    "Liouhoum 80W Kit vs YIHUA 862BD+: a cheap digital pen iron kit against a 2-in-1 iron and hot air rework station. Specs and which one actually fits your work.",
  image: picks.find((p) => p.name === "Liouhoum 80W Soldering Iron Kit")!.image,
  path: "/soldering-irons/liouhoum-80w-soldering-iron-kit-vs-yihua-862bd-plus",
});

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "Liouhoum 80W Kit vs YIHUA 862BD+",
  path,
  published: "2026-11-29",
  intro:
    "The Liouhoum 80W Kit and the YIHUA 862BD+ are both digital-readout irons at very different price points, but the real gap between them isn't the display — it's hot air rework. The Liouhoum is a plug-in pen iron with an LCD; the 862BD+ adds a separate 500W hot air gun to the same box, for a genuinely different job.",
  a: {
    pick: picks.find((p) => p.name === "Liouhoum 80W Soldering Iron Kit")!,
    imageAlt: "Liouhoum 80W digital soldering iron kit with tips and stand",
    chooseIf: [
      "You want a digital temperature readout at the lowest possible price",
      "You're soldering wire, connectors and basic through-hole parts only",
      "You're fine with a light stand and basic accessories, not a full station",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "YIHUA 862BD+")!,
    imageAlt: "YIHUA 862BD+ soldering iron and hot air rework station",
    chooseIf: [
      "You need hot air rework for SMD or BGA components",
      "You want independent LED readouts for the iron and hot air gun",
      "You're willing to pay more for a genuinely wider range of capability",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "80W, 110–120V", b: "75W iron / 500W hot air (720W total)" },
    { label: "Heat-up time", a: "10 seconds (listing's claim)", b: "Not stated" },
    { label: "Temperature range", a: "180–480°C", b: "200–480°C iron, 100–480°C hot air" },
    { label: "Display", a: "LCD, buttons", b: "LED, independent iron/air readouts" },
    { label: "Hot air rework", a: "No", b: "Yes, separate 500W gun" },
    { label: "Included accessories", a: "5 tips, rosin-core solder, flux, sponge, basic stand", b: "Hot air gun, stand, iron" },
  ],
  differences: [
    "The 862BD+ adds a 500W hot air gun; the Liouhoum kit is iron-only, with no hot air function.",
    "The Liouhoum kit states a 10-second heat-up time (per the listing); YIHUA doesn't state one for the 862BD+.",
    "The 862BD+'s iron alone (75W) is close to the Liouhoum's 80W — the headline power gap comes almost entirely from the hot air gun.",
    "The Liouhoum kit's low end reaches 180°C, slightly cooler than the 862BD+'s 200°C iron floor, useful for more delicate work.",
    "Neither lists an ESD rating or a named tip series for the Liouhoum kit; the 862BD+ doesn't state ESD safety for its station either.",
    "The Liouhoum kit includes a 24-month replacement from the seller; no equivalent warranty detail is given for the 862BD+ in our source data.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Power compared: the iron gap is small, the hot air gap is everything</h2>
        <p className="text-muted leading-7 mb-4">
          The Liouhoum kit&apos;s 80W iron actually edges out the 862BD+&apos;s 75W iron. The real power difference between
          these two is the 862BD+&apos;s separate 500W hot air gun, which the Liouhoum kit simply doesn&apos;t have at any
          price.
        </p>
        <Figure caption={<>Rated power: the Liouhoum kit&apos;s single iron against the YIHUA 862BD+&apos;s iron alone and its combined total with hot air.</>}>
          <BarChart
            items={[
              { label: "YIHUA 862BD+ (total)", value: 720, display: "720W (75W iron + 500W hot air)", highlight: true },
              { label: "Liouhoum 80W Kit", value: 80, display: "80W iron" },
              { label: "YIHUA 862BD+ (iron only)", value: 75, display: "75W iron" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          If hot air rework isn&apos;t part of your work, the Liouhoum kit&apos;s 80W iron is actually slightly higher-rated
          than the iron inside the 862BD+ — you&apos;d be paying extra for a capability (hot air) you&apos;d never use.
        </p>
        <p className="text-muted leading-7 mt-4">
          That said, rated wattage alone doesn&apos;t guarantee equal thermal recovery under load — our source data
          doesn&apos;t include that figure for either iron, so treat the 80W-vs-75W gap as a starting point for
          comparison, not a complete picture of how each handles a demanding joint back to back.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["SMD or BGA rework", "YIHUA 862BD+", "Has a dedicated 500W hot air gun; the Liouhoum kit has none"],
            ["Basic wire, connector and through-hole soldering", "Liouhoum 80W Kit", "Lower cost, slightly higher-rated iron (80W vs 75W)"],
            ["Fastest stated heat-up time", "Liouhoum 80W Kit", "States 10 seconds; YIHUA doesn't state a figure for the 862BD+"],
            ["Reading independent iron and hot air temperatures", "YIHUA 862BD+", "Separate LED readouts for each function"],
            ["A buyer-friendly replacement policy", "Liouhoum 80W Kit", "24-month replacement offered by the seller, per the listing"],
            ["Delicate work below 200°C", "Liouhoum 80W Kit", "Reaches down to 180°C vs the 862BD+'s 200°C iron floor"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For another budget-vs-rework-station comparison, see{" "}
          <Link href="/soldering-irons/yihua-862bd-plus-vs-q-ming-60w-kit" className={link}>
            YIHUA 862BD+ vs Q-MING 60W Kit
          </Link>
          , or read the{" "}
          <Link href="/soldering-irons/yihua-862bd-plus-review" className={link}>
            YIHUA 862BD+ review
          </Link>{" "}
          for the full picture on hot air rework.
        </p>
        <p className="text-muted leading-7 mt-4">
          The replacement-policy row is worth weighing against the price gap directly: a 24-month replacement on a
          budget iron reduces the risk of a cheap purchase going bad, while the 862BD+&apos;s higher price buys a
          wider range of capability rather than a stated warranty advantage — our source data doesn&apos;t list one
          for it.
        </p>
        <p className="text-muted leading-7 mt-4">
          Accessories tell a similar story. The Liouhoum kit&apos;s stand is described as basic and light, which is
          fine on a steady workbench but worth bracing or weighting down if you solder on a table that shifts. The
          862BD+&apos;s kit centers on the hot air gun and its own stand rather than a wide tip or solder assortment,
          so budget for separate solder and spare tips either way if you don&apos;t already have them on hand.
        </p>
      </section>

      <Callout title="Hot air and a hot tip both burn on contact">
        The 862BD+&apos;s hot air gun reaches up to 480°C and blows hot air past the nozzle tip — keep it clear of
        plastic parts, wiring and skin, and never leave it running unattended. The Liouhoum kit&apos;s basic stand is
        light, so set it somewhere stable; both irons&apos; tips stay dangerously hot for a while after you turn them off.
      </Callout>
    </>
  ),
  bottomLine:
    "If you need hot air rework for SMD or BGA work, the YIHUA 862BD+ is worth the extra cost — it's a genuinely different capability. If you're only doing basic through-hole soldering, the Liouhoum 80W Kit's iron is actually rated slightly higher (80W vs 75W) for a fraction of the price, and it states a 10-second heat-up time the 862BD+ doesn't publish.",
  faqs: [
    {
      question: "Does the Liouhoum kit have hot air rework like the 862BD+?",
      answer:
        "No. The Liouhoum 80W Kit is a soldering iron only, with an LCD readout and buttons. The YIHUA 862BD+ adds a separate 500W hot air gun, which is the main thing separating these two products beyond price.",
    },
    {
      question: "Which iron is actually more powerful?",
      answer:
        "The Liouhoum kit's iron, at 80W, slightly edges out the 862BD+'s 75W iron. The 862BD+'s much higher 720W total comes from adding its 500W hot air gun, not from a more powerful soldering iron.",
    },
    {
      question: "How fast does the Liouhoum kit heat up?",
      answer:
        "About 10 seconds, per the listing's own claim. YIHUA doesn't state a heat-up time for the 862BD+, so we can't give you a direct side-by-side figure there.",
    },
    {
      question: "Does either kit have an ESD rating?",
      answer:
        "Neither one states an ESD rating in our source data. The Liouhoum kit also doesn't name a specific tip series, which is worth checking before you need replacement tips.",
    },
    {
      question: "What's included with the Liouhoum kit?",
      answer:
        "Five tips, rosin-core solder, flux, a sponge and a basic stand, per the listing. It's a lighter accessory set than the 862BD+'s hot air gun and stand, reflecting the price difference between the two.",
    },
    {
      question: "Does the Liouhoum kit come with a warranty?",
      answer:
        "The listing offers a 24-month replacement from the seller. We don't have an equivalent warranty figure for the YIHUA 862BD+ in our source data, so that's a real point in the Liouhoum kit's favor if a straightforward replacement policy matters to you.",
    },
    {
      question: "Which reaches a lower minimum temperature, for delicate work?",
      answer:
        "The Liouhoum kit, at 180°C, against the 862BD+'s 200°C iron floor. That 20°C gap is small, but it can matter on heat-sensitive components where even a slightly hotter minimum setting risks damage.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "YIHUA 862BD+ review", href: "/soldering-irons/yihua-862bd-plus-review" },
    { label: "YIHUA 862BD+ vs Q-MING 60W Kit", href: "/soldering-irons/yihua-862bd-plus-vs-q-ming-60w-kit" },
    { label: "Hot air station vs soldering iron", href: "/soldering-irons/hot-air-station-vs-soldering-iron" },
    { label: "How to tin a soldering iron tip", href: "/soldering-irons/how-to-tin-a-soldering-iron-tip" },
  ],
};

export default function Liouhoum80wKitVsYihua862bdPlusPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
