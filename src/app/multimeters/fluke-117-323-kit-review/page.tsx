// Fluke 117/323 Kit facts per this repo's Picks ("Fluke 117/323 Kit", "Fluke 117", "Fluke 323" in
// src/app/multimeters/best-multimeters/page.tsx) and Fluke's own pages, checked 2026-11-28:
// - Fluke 117/323 Kit page: https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-117-323-kit
//   Overview: Fluke 117 DMM, Fluke 323 clamp meter, TL175 test leads, TPAK ToolPak magnetic meter hanger, soft carrying
//   case. "What's in the box": 117 with a 4 mm silicone test lead set and holster; 323 with test leads and soft case.
//   The two lead descriptions conflict (stated on the page). No calibration certificate mentioned (only calibration
//   manuals are listed). Warranty: 117 three years, 323 two years; no kit warranty stated. 117 per the kit page: 6,000
//   counts, 9 V alkaline, 400 h typical without backlight, 550 g, 11 A 1000 V fuse, CAT III 600 V. 323 per the kit page:
//   400.0 A AC, 600.0 V AC/DC, continuity ≤70 Ω, max wire 30 mm (600 MCM), CAT III 600 V / CAT IV 300 V, 265 g.
// - Fluke 323 product page and spec table: https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323
//   True RMS; AC current 400.0 A, ±(2% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; DC current, capacitance, frequency,
//   temperature, Min/Max and backlight shown as "-"; AC V 600.0 V ±(1.5% + 5); DC V 600.0 V ±(1.0% + 5); resistance
//   400.0 Ω / 4000 Ω ±(1.0% + 5); data hold yes; 207 x 75 x 34 mm; battery not listed on the page.
// - Fluke 114/115/116/117 Detailed Specifications (2793260b): https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf
//   117: True RMS; DC V ±(0.5% + 2); AC V ±(1.0% + 3); Auto-V LoZ about 3 kΩ, ±(2.0% + 3); 6.000 A / 10.00 A AC and
//   DC, 20 A for 30 s; capacitance 1 nF to 9,999 µF; frequency to 50.00 kHz; resistance to 40.00 MΩ; diode test;
//   33-segment bar graph; IP42. VoltAlert non-contact detection per the Fluke 117 page and the 110 Series manual
//   (Lo/Hi sensitivity; no indication does not prove no voltage).
// - Official Amazon listing B00DTSLWRA ("Fluke 117/323 Multimeter & Clamp Meter Kit"): Amazon-buyable at ZIP 10001
//   on 2026-11-28 (add-to-cart, in stock).
// The Fluke 117 is hands-on tested by the owner (Pick handsOnTested: true); the 323 and the kit as a bundle are not.
// No test results are published here. Worked figures are arithmetic on the specs above. No prices.
import { ContentLinks } from "@/components/ContentLinks";
import { ProductReview, type ProductReviewContent } from "@/components/ProductReview";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { ELECTRICIAN_TOPICS } from "@/lib/sources";

const pick = getAllPicks("multimeters").find((p) => p.name === "Fluke 117/323 Kit")!;

export const metadata = buildMetadata({
  title: "Fluke 117/323 Kit Review",
  description:
    "Fluke 117/323 kit review: what's in the box, the 117 meter and 323 clamp feature by feature, the lead conflict on Fluke's page and who should buy the combo.",
  path: "/multimeters/fluke-117-323-kit-review",
  image: pick.image,
});

const review: ProductReviewContent = {
  sources: ELECTRICIAN_TOPICS,
  pick,
  category: "multimeters",
  heading: "Fluke 117/323 Kit Review",
  productType: "Multimeter and clamp meter kit",
  intendedBuyer: "Electricians and maintenance techs who want a meter and a clamp meter in one purchase",
  imageAlt: "Fluke 117/323 kit showing the Fluke 117 multimeter beside the Fluke 323 clamp meter",
  considerIf: [
    "You need both a True RMS multimeter and a clamp meter and don't own either yet",
    "You measure branch-circuit and motor current without wanting to break a circuit open",
    "You want non-contact voltage detection and AutoVolt LoZ on the meter you carry daily",
    "You like the two tools to share a soft case and a magnetic hanger rather than living in separate bags",
  ],
  skipIf: [
    "You already own a good multimeter or clamp meter; buying the kit duplicates one tool",
    "You need DC current on the clamp, for solar or battery work; the 323 is AC only (the Fluke 325 adds DC)",
    "You work at the service entrance and need CAT IV 600V on the meter; the 117 is CAT III 600V",
    "You need temperature or microamps; neither tool in the kit measures them",
  ],
  tradeOffs:
    "The kit trades flexibility for convenience. You get Fluke's 117, the meter on our list that carries the Hands-on Tested badge, plus the 323 clamp, a soft case and, per Fluke's overview, a TPAK magnetic hanger. What you don't get is a choice: the 323 is AC-only with no backlight, and if you'd rather have DC current or temperature on the clamp, buying a 117 and a Fluke 325 separately is the better path.",
  assessment: [
    {
      heading: "What's in the box",
      body: "Fluke's kit page lists a Fluke 117 digital multimeter, a Fluke 323 clamp meter, TL175 test leads, a TPAK ToolPak magnetic meter hanger and a soft carrying case. The same page's what's-in-the-box section gives a slightly different picture: the 117 with a 4 mm silicone test lead set and a holster, and the 323 with its own test leads and soft case. The two descriptions don't agree on the lead model, and the hanger appears in one list and not the other, so check the box contents when it arrives. Both batteries are standard types: the 117 runs on a single 9 V alkaline cell rated about 400 hours without the backlight. Fluke's 323 page doesn't list its battery.",
    },
    {
      heading: "Why buy the kit instead of two tools",
      body: "A multimeter and a clamp meter answer different questions. The meter's leads measure voltage, resistance, continuity and capacitance, and the 117 can measure up to 10 A, but only by breaking the circuit and routing current through the meter. The clamp reads current by closing its jaws around one conductor, so a 30 A dryer circuit or a 400 A feeder (within its 400.0 A range) can be checked live without disconnecting anything. Most electricians end up carrying both, and the kit packages them with one case. Its value depends on what you already own: if you have neither tool, it removes a decision; if you have one, it doesn't help.",
    },
    {
      heading: "Fluke 117 key features",
      body: "The 117 is a True RMS, 6,000-count meter with a 33-segment bar graph and a CAT III 600V rating. Three features set it apart from the cheaper 115: VoltAlert non-contact voltage detection, AutoVolt automatic AC/DC selection on a low-impedance (about 3 kΩ) input that suppresses ghost voltage, and the same 10 A current input. DC volts are ±(0.5% + 2) and AC volts ±(1.0% + 3); a 120.0 V reading is good to about ±1.5 V. It also covers capacitance from 1 nF to 9,999 µF, frequency to 50 kHz, resistance to 40 MΩ and a diode test, and the A input takes 20 A for up to 30 seconds. Fluke's 110 Series manual notes that a lack of VoltAlert indication doesn't prove a conductor is dead, so always confirm with a contact reading.",
    },
    {
      heading: "Fluke 323 clamp meter key features",
      body: "The 323 is a True RMS clamp that reads AC current to 400.0 A at ±(2% + 5) from 45 to 65 Hz and ±(2.5% + 5) up to 400 Hz. On a 15.0 A motor load that works out to about ±0.8 A (2% of 15 is 0.3 A, plus five 0.1 A counts). Its jaws take conductors up to 30 mm (600 MCM). With the leads it measures 600 V AC at ±(1.5% + 5), 600 V DC at ±(1.0% + 5), resistance on 400 Ω and 4,000 Ω ranges and continuity at 70 Ω or less, and it has data hold. Fluke's spec table shows no DC current, capacitance, frequency, temperature, Min/Max or backlight. It's rated CAT III 600V / CAT IV 300V and weighs 265 g.",
    },
    {
      heading: "Safety ratings and how the two tools split the work",
      body: "Both tools are rated CAT III 600V, which covers branch circuits, receptacles and distribution panels. The 323 adds a CAT IV 300V rating, which applies to the origin of an installation on systems whose voltage to earth is 300 V or less. Neither tool is rated CAT IV 600V, so for work at a 480 V service entrance, look at a meter like the Fluke 179 or 87V. In practice the kit splits neatly: use the 117 to prove a circuit dead before work, test capacitors and chase ghost voltage, and use the 323 to read running current, check for overloaded circuits and compare phase currents on three-phase equipment without opening anything up.",
    },
    {
      heading: "Warranty, calibration and testing status",
      body: "Fluke gives the 117 a three-year warranty and the 323 a two-year warranty; the kit itself has no separate warranty listed. Fluke's kit page doesn't mention a calibration certificate, only calibration manuals for the 323, so if your employer or a job spec requires a traceable certificate, buy calibration separately or ask the seller before ordering. Our owner has bought and tested the Fluke 117 on its own, which is why the 117 carries our Hands-on Tested badge; the 323 and the kit as a bundle have not been tested by us, and this review is desk research against Fluke's pages and the Amazon listing.",
    },
    {
      heading: "Likes and dislikes",
      body: "Likes: two well-documented Fluke tools in one purchase, VoltAlert and AutoVolt LoZ on the meter, a 400 A True RMS clamp with a slim jaw, and a shared case. Dislikes: the 323 can't read DC current and has no backlight or Min/Max, neither tool measures temperature, the meter is CAT III only, and Fluke's own page is inconsistent about which test leads and accessories ship. It's still the simplest way to start a professional electrical tool kit with matching tools.",
    },
  ],
  alternatives: [
    {
      name: "Fluke 117",
      href: "/multimeters/fluke-117-vs-fluke-117-323-kit",
      reason: "The meter on its own, if you already own a clamp meter or don't measure current often.",
    },
    {
      name: "Fluke 323",
      href: "/multimeters/fluke-117-vs-fluke-323",
      reason: "How the kit's two tools differ, and which one to buy first if you only want one.",
    },
    {
      name: "Fluke 15B+",
      href: "/multimeters/fluke-15b-plus-vs-fluke-117-323-kit",
      reason: "A budget Fluke meter with a microamp range, if you don't need the clamp or True RMS.",
    },
    {
      name: "Fluke 179",
      href: "/multimeters/fluke-179-review",
      reason: "A CAT IV 600V meter with temperature and a lifetime warranty, for work beyond branch circuits.",
    },
  ],
  faqs: [
    {
      question: "Does the Fluke 117/323 kit come with a calibration certificate?",
      answer:
        "Not stated. Fluke's kit page doesn't mention a calibration certificate; it lists calibration manuals only. If you need a traceable certificate for compliance or a job spec, ask the seller before ordering or budget for third-party calibration. Fluke's accuracy specifications for these meters are stated for one year after calibration.",
    },
    {
      question: "What is iFlex, and does this kit include it?",
      answer:
        "iFlex is Fluke's flexible current probe, a coil that wraps around large or awkward conductors and plugs into clamp meters that have an iFlex input, such as the 375 FC and 376 FC. The 117/323 kit doesn't include one, and the 323 has fixed jaws with no iFlex input. Its jaws accept conductors up to 30 mm.",
    },
    {
      question: "Does the kit include everything shown in the picture?",
      answer:
        "Check the listing carefully. Fluke's own kit page lists a TL175 lead set, a TPAK magnetic hanger and a soft case in its overview, but its what's-in-the-box section names a 4 mm silicone lead set and holster for the 117 and leads plus a soft case for the 323. The descriptions conflict, so inspect the box on arrival.",
    },
    {
      question: "Can the Fluke 323 in the kit measure DC current?",
      answer:
        "No. Fluke's spec table shows no DC current range for the 323; it clamps AC current only, to 400.0 A. For solar, battery or automotive DC current you'd need a clamp like the Fluke 325, which reads 400 A AC or DC. The 117 in the kit can measure DC current up to 10 A, but only in series through its leads.",
    },
    {
      question: "Is the kit cheaper than buying the Fluke 117 and 323 separately?",
      answer:
        "Prices on Amazon change often, so we don't quote them. Compare the kit's live price against the 117 and 323 bought separately on the day you order. The kit is only good value if you want both tools; if you only need one, buying it alone is cheaper regardless of any bundle discount.",
    },
    {
      question: "Is the Fluke 117/323 kit good for HVAC work?",
      answer:
        "Partly. The 117 handles control voltages, capacitors and continuity, and the 323 reads compressor and blower current. But neither tool measures temperature or microamps, so flame-sensor checks and temperature splits need other tools. For HVAC, the Fluke 116 meter or the 902 FC clamp is usually a better fit than this general electrical kit.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 117 vs Fluke 117/323 Kit", href: "/multimeters/fluke-117-vs-fluke-117-323-kit" },
    { label: "Fluke 117 vs Fluke 323", href: "/multimeters/fluke-117-vs-fluke-323" },
    { label: "Fluke 15B+ vs Fluke 117/323 Kit", href: "/multimeters/fluke-15b-plus-vs-fluke-117-323-kit" },
    { label: "Fluke 117 review", href: "/multimeters/fluke-117-review" },
    { label: "Clamp meter buying guide", href: "/multimeters/clamp-meter-buying-guide" },
    { label: "How to measure AC current with a clamp meter", href: "/multimeters/how-to-measure-ac-current-with-a-clamp-meter" },
  ],
};

export default function Fluke117323KitReviewPage() {
  return (
    <>
      <ProductReview review={review} />
      <ContentLinks category="multimeters" current="/multimeters/fluke-117-323-kit-review" />
    </>
  );
}
