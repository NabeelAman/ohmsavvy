import { CategoryHero } from "@/components/CategoryHero";
import { ContentLinks } from "@/components/ContentLinks";
import { ReviewArticle } from "@/components/ReviewArticle";
import { guidePicks } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { picks as allPicks } from "../best-soldering-irons/page";
import { SOLDERING_TOPICS } from "@/lib/sources";

// Facts only from the verified Picks in ../best-soldering-irons/page.tsx (Hakko FX-888DX per
// hakkousa.com; YIHUA 862BD+ per its official Amazon listing). Rewritten and fact-checked
// line by line against that data on 2026-12-01.
export const metadata = buildMetadata({
  title: "Best Soldering Iron for Rework",
  description: "Two stations for SMD rework compared on maker specs: the Hakko FX-888DX for precise iron work, and the YIHUA 862BD+ when the job also needs hot air.",
  path: "/soldering-irons/best-soldering-iron-for-rework",
});

const names = guidePicks("/soldering-irons/best-soldering-iron-for-rework");
const picks = names.map((n) => allPicks.find((p) => p.name === n)!).filter(Boolean);

const faqs = [
  {
    question: "Do I need hot air for rework, or is an iron enough?",
    answer: "It depends on the parts. Two-legged parts like resistors and capacitors come off fine with a good iron. Chips with many pins, or with pads hidden underneath, have to be heated all at once, and that takes hot air. If you only replace connectors and passives, the Hakko FX-888DX is enough. If you swap ICs, look at the YIHUA 862BD+."
  },
  {
    question: "What does the YIHUA 862BD+ give you that the Hakko doesn't?",
    answer: "A hot air gun. The 862BD+ has a 75W iron and a separate 500W hot air gun in one station, with its own temperature setting and LED readout for each. The iron runs from 200 to 480°C and the hot air from 100 to 480°C. The Hakko is iron-only."
  },
  {
    question: "Why pick the Hakko FX-888DX if it has no hot air?",
    answer: "For the iron itself. Hakko rates it at ±1°C at idle across a 50 to 480°C range, it has a rotary dial with five presets, and it uses the common T18 tips. The station can also drive other Hakko handpieces, so you can add to it later."
  },
  {
    question: "Are both stations ESD safe?",
    answer: "Yes. Hakko lists the FX-888DX as ESD safe, and the 862BD+ Amazon listing describes it as ESD safe too. That matters in rework, because you're working right next to static-sensitive chips."
  },
  {
    question: "Will the YIHUA 862BD+ work outside the US?",
    answer: "Not the version we link. That Amazon listing is the 110 to 127V model with a US plug. Buyers elsewhere need the variant made for their mains voltage."
  }
];

const fitNotes: Record<string, string> = {
  "Hakko FX-888DX": "Pick this if your rework is mostly connectors, through-hole parts and two-legged SMD parts. The 100W station drives a 65W FX-8801 iron with T18 tips, holds ±1°C at idle by Hakko's figure, and has five presets on a rotary dial. It's ESD safe. Hakko doesn't state a heat-up time or a sleep mode.",
  "YIHUA 862BD+": "Pick this if you replace chips. It puts a 75W iron and a 500W hot air gun in one station (720W total), each with its own temperature setting and LED readout: 200 to 480°C on the iron, 100 to 480°C on the air. The linked listing is the US 110 to 127V version."
};

const advice = [
  {
    heading: "Match the tool to the parts you remove",
    body: "Rework means taking a part off and putting a new one on without damaging the board. An iron handles anything you can heat one pad at a time. Multi-pin chips and parts with pads underneath have to be heated all at once, which is what a hot air gun is for. Check the parts on the boards you actually repair before you decide."
  },
  {
    heading: "Look for stable, adjustable temperature",
    body: "Small pads lift if they're overheated, and joints go dull if the tip cools too much. A closed-loop station holds the tip at the temperature you set. The Hakko FX-888DX is rated at ±1°C at idle. On the YIHUA 862BD+, the iron and the hot air each have their own setting and readout, so you can run them at different temperatures."
  },
  {
    heading: "Protect static-sensitive parts",
    body: "Both stations are described as ESD safe by their makers' listings. Use a grounded mat and wrist strap as well when you work on boards with ICs. With hot air, shield nearby plastic connectors, because 480°C of air will melt them."
  }
];

export default function BestSolderingIronForReworkPage() {
  return (
    <>
      <CategoryHero
        category="soldering"
        label="Soldering Irons · For SMD Rework"
        heading="Best Soldering Irons for Rework"
        tagline="Compared honestly — no pay-for-placement."
        description="Two stations, two kinds of rework: a precise iron for pads you can heat one at a time, and an iron plus hot air for chips that need heating all at once."
        primaryCta={{ label: "See all soldering iron picks", href: "/soldering-irons/best-soldering-irons" }}
        secondaryCta={{ label: "Compare Side by Side", href: "#full-comparison" }}
        stats={[
          { value: `${picks.length}`, label: "Compared" },
          { value: "100%", label: "Spec-Verified" },
          { value: "$0", label: "Sponsored" },
        ]}
      />
      <ReviewArticle sources={SOLDERING_TOPICS}
        picks={picks}
        faqs={faqs}
        howWeChose="We only list stations from our verified roster, with specs taken from the maker or the official listing. For rework we looked at three things: how steadily the iron holds its temperature, whether hot air is included, and ESD safety."
        fitNotes={fitNotes}
        advice={advice}
      />
      <ContentLinks category="soldering-irons" current="/soldering-irons/best-soldering-iron-for-rework" />
    </>
  );
}
