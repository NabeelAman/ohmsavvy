// Specs per this project's own already-verified Pick data in
// src/app/soldering-irons/best-soldering-irons/page.tsx (YIHUA 926 III: the official Amazon listing
// B082F1WKP9 and yihua-soldering.com's 926LED-III page, which conflict on wattage; Weller WE1010NA:
// weller-tools.com, checked 2026-10-26). A fresh Amazon check on 2026-11-29 found the WE1010NA listing
// now shows only "See All Buying Options" with no single default buy box — noted on the page below.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/yihua-926-iii-vs-weller-we1010na";
const link = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "YIHUA 926 III vs Weller WE1010NA",
  description:
    "YIHUA 926 III vs Weller WE1010NA: a budget PID station with a full kit against an ESD-safe professional station. Specs, pricing notes and which fits your bench.",
  image: picks.find((p) => p.name === "YIHUA 926 III")!.image,
  path: "/soldering-irons/yihua-926-iii-vs-weller-we1010na",
});

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "YIHUA 926 III vs Weller WE1010NA",
  path,
  published: "2026-11-29",
  intro:
    "The YIHUA 926 III and Weller WE1010NA sit at opposite ends of the digital-station market: one is a budget PID station sold with a full accessory kit, the other is an ESD-safe professional station from a brand with a long industrial reputation. As of this check, the Weller WE1010NA's Amazon listing shows only third-party \"See All Buying Options\" offers rather than a single default buy box, which matters as much as the spec sheet here.",
  a: {
    pick: picks.find((p) => p.name === "YIHUA 926 III")!,
    imageAlt: "YIHUA 926 III soldering station with helping hands and tips",
    chooseIf: [
      "You want a complete kit — helping hands, tips and solder included — for a first station",
      "You want a sleep timer and digital calibration without paying for ESD safety",
      "You're setting up a hobby bench, not a dedicated professional workstation",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Weller WE1010NA")!,
    imageAlt: "Weller WE1010NA digital soldering station",
    chooseIf: [
      "You need ESD-safe construction for sensitive component work",
      "You want Weller's temperature stability on a dedicated bench",
      "You're comfortable buying through Amazon's third-party marketplace offers",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "60W per listing (YIHUA site: 130W max, 18W rated)", b: "85W station (70W iron)" },
    { label: "Heat-up time", a: "Not stated by YIHUA", b: "About 28 seconds (50–350°C)" },
    { label: "Temperature range", a: "90–480°C, PID control", b: "100–450°C, digital" },
    { label: "ESD safety", a: "Tweezers only; station not stated", b: "Full station, ESD-safe" },
    { label: "Included accessories", a: "Two helping hands, six tips, solder, solder sucker, tweezers", b: "Not specified beyond the station and iron" },
    { label: "Amazon purchase path", a: "Standard buy box", b: "See All Buying Options only (checked 2026-11-29)" },
  ],
  differences: [
    "The Weller WE1010NA is ESD-safe as a complete station; the YIHUA 926 III's ESD safety is stated only for its tweezers, not the station itself.",
    "The YIHUA 926 III ships as a full kit — two helping hands, six tips, solder, a solder sucker and tweezers — where the Weller listing doesn't specify extra accessories beyond the iron and station.",
    "YIHUA's own power figures for the 926 III conflict: the Amazon listing says 60W, while yihua-soldering.com's page states 130W maximum and 18W rated. Weller's 85W/70W figures come from one source, weller-tools.com.",
    "Weller states a heat-up time (about 28 seconds from 50–350°C); YIHUA doesn't state one for the 926 III.",
    "The 926 III's PID control covers a wider 90–480°C range; the WE1010NA covers 100–450°C.",
    "As of this check, the WE1010NA's Amazon listing shows only \"See All Buying Options\" third-party offers, not a standard one-click buy box like the 926 III's listing.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Power and temperature range compared</h2>
        <p className="text-muted leading-7 mb-4">
          The YIHUA 926 III&apos;s own sources disagree on its wattage — Amazon&apos;s listing says 60W, while YIHUA&apos;s own
          site lists 130W maximum and 18W rated for the 926 LED III. We quote the listing&apos;s 60W as the headline
          figure but flag the conflict. Weller&apos;s 85W station figure comes from one source, weller-tools.com.
        </p>
        <Figure caption={<>Rated power: the YIHUA 926 III&apos;s listing figure against YIHUA&apos;s own conflicting site figure, and the Weller WE1010NA.</>}>
          <BarChart
            items={[
              { label: "Weller WE1010NA", value: 85, display: "85W station (70W iron)", highlight: true },
              { label: "YIHUA 926 III (listing)", value: 60, display: "60W (Amazon listing)" },
              { label: "YIHUA 926 III (YIHUA site)", value: 18, display: "18W rated (YIHUA's own page)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Because the 926 III&apos;s own listed power figures don&apos;t agree with each other, treat its headline wattage
          with caution rather than as a settled fact — this is exactly the kind of conflict our Picks process
          flags rather than silently picks a number to quote.
        </p>
        <div className="mt-4">
          <KeyIdea title="Why ESD safety isn't an all-or-nothing label">
            The 926 III&apos;s kit includes ESD-safe tweezers, which protects a component only at the moment you&apos;re
            handling it with those tweezers specifically. The station and iron themselves aren&apos;t stated as ESD
            safe, so a static charge can still build up and discharge through the tip or the station body during
            actual soldering. The Weller WE1010NA is ESD-safe as a complete unit, which covers that whole chain
            rather than one accessory in the kit.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["ESD-sensitive component work", "Weller WE1010NA", "ESD-safe as a complete station, not just the tweezers"],
            ["First station on a budget, with accessories included", "YIHUA 926 III", "Kit includes helping hands, six tips, solder and a solder sucker"],
            ["A dedicated professional electronics bench", "Weller WE1010NA", "Stated temperature stability and a long industrial reputation"],
            ["Wider PID temperature range (90–480°C)", "YIHUA 926 III", "Covers a broader range than the WE1010NA's 100–450°C"],
            ["Buying through a standard one-click Amazon buy box", "YIHUA 926 III", "WE1010NA currently shows only third-party marketplace offers"],
            ["Wanting a stated heat-up time before buying", "Weller WE1010NA", "States about 28 seconds; YIHUA doesn't state one for the 926 III"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For a lower-cost ESD-safe station, see{" "}
          <Link href="/soldering-irons/weller-we1010na-vs-yihua-862bd-plus" className={link}>
            Weller WE1010NA vs YIHUA 862BD+
          </Link>
          , and for how another Hakko discontinuation was handled, read{" "}
          <Link href="/soldering-irons/hakko-fx888d-vs-weller-we1010na" className={link}>
            Hakko FX888D vs Weller WE1010NA
          </Link>
          .
        </p>
      </section>

      <Callout title="Check the seller before buying either one">
        As of this check, the Weller WE1010NA&apos;s Amazon page shows only &quot;See All Buying Options&quot; rather than a
        single default buy box, meaning stock and condition vary by third-party seller — confirm the listing is
        current before ordering. Both stations&apos; irons reach well past burn temperatures; always rest the iron in
        its holder, tip up, between uses and let it cool before packing it away.
      </Callout>
    </>
  ),
  bottomLine:
    "If ESD safety and Weller's build quality matter most, the WE1010NA is the stronger station — but confirm the current Amazon listing, since it's showing only third-party marketplace offers at this check. If you want a complete kit with accessories included at a lower cost, the YIHUA 926 III covers a wider PID range, though its own published wattage figures don't agree with each other.",
  faqs: [
    {
      question: "Is the YIHUA 926 III ESD-safe like the Weller WE1010NA?",
      answer:
        "Only partially. The 926 III's kit includes ESD-safe tweezers, but ESD safety for the station itself isn't stated. The Weller WE1010NA is ESD-safe as a complete station, which matters more if you're working with static-sensitive components regularly.",
    },
    {
      question: "Why do the YIHUA 926 III's wattage figures conflict?",
      answer:
        "Its Amazon listing states 60W, but YIHUA's own site for the 926 LED III lists 130W maximum and 18W rated — the sources genuinely disagree. We quote the listing's 60W as the primary figure since that's what the product is actually sold under, but note the conflict rather than picking one silently.",
    },
    {
      question: "Can I still buy the Weller WE1010NA on Amazon?",
      answer:
        "As of a check on 2026-11-29, yes, but only through \"See All Buying Options\" third-party marketplace offers rather than a standard one-click buy box. It isn't listed as currently unavailable, but confirm the listing and seller before you order.",
    },
    {
      question: "What accessories come with the YIHUA 926 III?",
      answer:
        "The Amazon kit includes two helping hands, six 900M-series tips, lead-free solder, a solder sucker and ESD-safe tweezers, on top of the station and iron itself — a more complete out-of-box kit than the Weller listing specifies.",
    },
    {
      question: "Which has the wider temperature range?",
      answer:
        "The YIHUA 926 III, at 90–480°C with PID control, against the Weller WE1010NA's 100–450°C. The Weller does state a heat-up time (about 28 seconds from 50–350°C), which YIHUA doesn't publish for the 926 III.",
    },
    {
      question: "Does the 926 III's ESD-safe tweezers mean the whole kit is ESD safe?",
      answer:
        "No. Only the tweezers are stated as ESD safe; the station and iron aren't. If ESD protection needs to cover the whole soldering process, not just the moment you're holding a part with tweezers, the Weller WE1010NA's full-station ESD rating is the safer choice.",
    },
    {
      question: "Is the YIHUA 926 III a good first station if I might upgrade later?",
      answer:
        "It's a reasonable starting point for hobby electronics given its complete kit and wider PID range, but its conflicting wattage figures and partial ESD rating make it a budget-first choice rather than a long-term bench tool. If you expect to need full ESD protection or Weller's build reputation eventually, confirm the WE1010NA's current listing and consider starting there instead.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "Weller WE1010NA review", href: "/soldering-irons/weller-we1010na-review" },
    { label: "Weller WE1010NA vs YIHUA 862BD+", href: "/soldering-irons/weller-we1010na-vs-yihua-862bd-plus" },
    { label: "Hakko FX888D vs Weller WE1010NA", href: "/soldering-irons/hakko-fx888d-vs-weller-we1010na" },
    { label: "Hot air station vs soldering iron", href: "/soldering-irons/hot-air-station-vs-soldering-iron" },
  ],
};

export default function Yihua926IiiVsWellerWe1010naPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
