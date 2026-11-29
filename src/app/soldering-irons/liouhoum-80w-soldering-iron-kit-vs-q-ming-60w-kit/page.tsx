// Specs per this project's own already-verified Pick data in ../best-soldering-irons/page.tsx
// (Liouhoum 80W Soldering Iron Kit: official Amazon listing B08PZBPXLZ, no maker site found;
// Q-MING 60W Kit: official Amazon listing B098JD8HD3). No new external research performed for this
// comparison; all facts below are restated from those already-sourced Pick entries.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/liouhoum-80w-soldering-iron-kit-vs-q-ming-60w-kit";

export const metadata = buildMetadata({
  title: "Liouhoum 80W Kit vs Q-MING 60W Kit",
  description:
    "Liouhoum 80W Kit vs Q-MING 60W Kit: a digital LCD readout and wider range against a simple dial and a complete starter kit. Specs and which cheap iron to buy.",
  image: picks.find((p) => p.name === "Liouhoum 80W Soldering Iron Kit")!.image,
  path: "/soldering-irons/liouhoum-80w-soldering-iron-kit-vs-q-ming-60w-kit",
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "Liouhoum 80W Soldering Iron Kit vs Q-MING 60W Kit",
  path,
  published: "2026-11-29",
  intro:
    "These are two of the cheapest complete soldering kits on Amazon, and the split between them comes down to display versus simplicity. The Liouhoum kit reads its set temperature on an LCD and claims a faster heat-up; the Q-MING kit has no digital readout but carries a slightly higher rating and an existing review on this site.",
  a: {
    pick: picks.find((p) => p.name === "Liouhoum 80W Soldering Iron Kit")!,
    imageAlt: "Liouhoum 80W soldering iron kit with LCD display and accessories",
    chooseIf: [
      "You want to read the exact set temperature on an LCD rather than guess from a dial",
      "You want the wider 180–480°C range, including lower settings than the Q-MING reaches",
      "You want the seller's stated 24-month replacement offer",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Q-MING 60W Kit")!,
    reviewHref: "/soldering-irons/q-ming-60w-soldering-iron-kit-review",
    imageAlt: "Q-MING 60W soldering iron kit with stand and tips",
    chooseIf: [
      "You'd rather have a simple dial with no electronics to fail",
      "You want the kit with the higher rating of the two (4.3 vs 4.2)",
      "You want a model with its own published review on this site before buying",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "80W, 110–120V", b: "60W" },
    { label: "Heat-up time", a: "10s (listing's own claim)", b: "~15 seconds" },
    { label: "Temperature control", a: "LCD, buttons, 180–480°C", b: "Adjustable dial, 200–450°C, no readout" },
    { label: "ESD safety", a: "Not stated", b: "Not stated" },
    { label: "Named tip series", a: "Not stated", b: "Not stated" },
    { label: "Kit contents", a: "5 tips, rosin solder, flux, sponge, basic stand", b: "5 tips, a stand" },
    { label: "Warranty / guarantee", a: "24-month replacement (seller's offer)", b: "Not stated" },
    { label: "Rating", a: "4.2", b: "4.3" },
  ],
  differences: [
    "The Liouhoum kit shows its set temperature on an LCD; the Q-MING kit uses an adjustable dial with no digital readout at all.",
    "The Liouhoum's 180–480°C range extends lower and higher than the Q-MING's 200–450°C on both ends.",
    "The Liouhoum's listing claims a 10-second heat-up; the Q-MING states about 15 seconds.",
    "The Liouhoum kit includes rosin-core solder, flux and a sponge alongside its tips and stand; the Q-MING Pick lists only tips and a stand.",
    "The Liouhoum kit states a 24-month replacement offered by the seller; no such guarantee is stated for the Q-MING.",
    "The Q-MING carries a slightly higher rating (4.3 vs 4.2) and already has its own published review on this site.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Temperature range and control method</h2>
        <p className="text-muted leading-7 mb-4">
          The Liouhoum&apos;s 180–480°C range is wider on both ends than the Q-MING&apos;s 200–450°C, and it shows the
          current setting on an LCD rather than requiring you to read a dial&apos;s position. For anyone soldering
          lower-temperature alloys or simply wanting to know the exact setting, that&apos;s a real practical advantage
          over the Q-MING&apos;s simpler approach.
        </p>
        <Figure caption={<>Maximum stated temperature for each kit.</>}>
          <BarChart
            items={[
              { label: "Liouhoum 80W Kit", value: 480, display: "480°C", highlight: true },
              { label: "Q-MING 60W Kit", value: 450, display: "450°C" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The Liouhoum&apos;s 80W rating is also higher than the Q-MING&apos;s 60W, and its listing claims a 10-second
          heat-up against the Q-MING&apos;s roughly 15 seconds. Neither figure is independently verified beyond what
          each seller states on their own Amazon listing, so treat both as manufacturer-claimed rather than
          lab-tested numbers.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">What&apos;s actually in each box</h2>
        <p className="text-muted leading-7 mb-4">
          Both kits include five tips and a basic stand, but the Liouhoum kit adds rosin-core solder, flux and a
          sponge, meaning a genuinely first-time buyer has everything needed to start soldering without a separate
          purchase. The Q-MING Pick&apos;s kit contents list tips and a stand only, so budget for solder separately if
          you go that route.
        </p>
        <p className="text-muted leading-7 mb-4">
          That gap matters most for someone buying their very first iron who doesn&apos;t already have solder on hand.
          A beginner who orders the Q-MING without realizing solder isn&apos;t included can end up with a working iron
          and nothing to actually join with it until a second order arrives. Neither Pick states a named tip series
          for either kit, so replacement tips are a generic-fit purchase rather than a brand-specific one on either
          side.
        </p>
        <div className="mt-4">
          <KeyIdea title="A rating gap this small isn&apos;t decisive on its own">
            The Q-MING&apos;s 4.3 rating against the Liouhoum&apos;s 4.2 is a small gap, and the Q-MING has the advantage of
            an existing published review on this site while the Liouhoum doesn&apos;t. Neither of these entry kits is
            aimed at daily professional use — see our{" "}
            <Link href="/soldering-irons/best-soldering-irons" className={link}>
              full soldering iron roundup
            </Link>{" "}
            if you expect to outgrow a basic starter kit within a year or two.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Priority", "Better fit", "Why"]}
          rows={[
            ["Reading the exact set temperature", "Liouhoum 80W Kit", "LCD display vs the Q-MING&apos;s dial with no readout"],
            ["A model with its own published review here", "Q-MING 60W Kit", "Already reviewed on this site; the Liouhoum isn&apos;t"],
            ["Everything needed to start soldering today", "Liouhoum 80W Kit", "Kit includes solder, flux and a sponge; Q-MING&apos;s doesn&apos;t"],
            ["The simplest possible control, nothing to learn", "Q-MING 60W Kit", "One dial, no menus or digital settings"],
            ["Widest temperature range at this price", "Liouhoum 80W Kit", "180–480°C against the Q-MING&apos;s 200–450°C"],
            ["A stated replacement guarantee", "Liouhoum 80W Kit", "24-month replacement stated by the seller"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For a step up from either of these entry kits, see{" "}
          <Link href="/soldering-irons/pinecil-v2-vs-q-ming-60w-kit" className={link}>
            Pinecil V2 vs Q-MING 60W Kit
          </Link>{" "}
          or{" "}
          <Link href="/soldering-irons/yihua-939d-plus-vs-q-ming-60w-kit" className={link}>
            YIHUA 939D+ vs Q-MING 60W Kit
          </Link>
          .
        </p>
        <Callout title="Entry kits still get hot enough to burn">
          Both kits reach well above 400°C at their top settings. Let the tip cool on the included stand before
          packing it away, keep the cord clear of the hot tip, and don&apos;t leave either iron plugged in and
          unattended.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Pick the Liouhoum 80W Kit if you want a digital readout, a wider temperature range and a complete starter kit with solder included. Pick the Q-MING 60W Kit if you'd rather have the simplest possible dial control and a model with its own published track record on this site.",
  faqs: [
    {
      question: "Does the Liouhoum kit show the set temperature?",
      answer:
        "Yes — it has an LCD with button controls across a 180–480°C range. The Q-MING 60W Kit uses an adjustable dial with no digital readout, so you estimate the setting from the dial's position.",
    },
    {
      question: "Which kit includes solder?",
      answer:
        "The Liouhoum kit includes rosin-core solder, flux and a sponge alongside its five tips and stand. The Q-MING Pick's listed kit contents are tips and a stand only, so you'd need to buy solder separately.",
    },
    {
      question: "Which heats up faster?",
      answer:
        "The Liouhoum's listing claims about 10 seconds; the Q-MING states roughly 15 seconds. Both figures come from each seller's own listing rather than independent testing.",
    },
    {
      question: "Is either kit ESD safe?",
      answer:
        "No — neither the Liouhoum 80W Kit nor the Q-MING 60W Kit states an ESD rating. If you need ESD-safe equipment for sensitive components, see the YIHUA 939D+ instead, which states ESD safety for both its station and iron.",
    },
    {
      question: "Which has the wider temperature range?",
      answer:
        "The Liouhoum, at 180–480°C against the Q-MING's 200–450°C — wider on both the low and high end. The Q-MING's simpler dial control has no digital readout either way, unlike the Liouhoum's LCD.",
    },
    {
      question: "Do either of these kits name their tip series?",
      answer:
        "No — neither Pick states a named tip series for either kit, unlike the YIHUA stations in this lineup, which use a common 900M series. Expect to buy generic-fit replacement tips for either the Liouhoum or the Q-MING rather than a specific branded line.",
    },
    {
      question: "Is the 24-month replacement offer on the Liouhoum kit a real warranty?",
      answer:
        "It's stated as a seller's replacement offer on the Amazon listing rather than a manufacturer warranty in the traditional sense, since no maker site was found for this listing. The Q-MING Pick states no equivalent guarantee at all.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "Q-MING 60W Kit review", href: "/soldering-irons/q-ming-60w-soldering-iron-kit-review" },
    { label: "Pinecil V2 vs Q-MING 60W Kit", href: "/soldering-irons/pinecil-v2-vs-q-ming-60w-kit" },
    { label: "YIHUA 939D+ vs Q-MING 60W Kit", href: "/soldering-irons/yihua-939d-plus-vs-q-ming-60w-kit" },
    { label: "How to tin a soldering iron tip", href: "/soldering-irons/how-to-tin-a-soldering-iron-tip" },
  ],
};

export default function LiouhoumVsQMing60wKitPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
