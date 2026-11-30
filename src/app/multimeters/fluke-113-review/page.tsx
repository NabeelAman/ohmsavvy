// Fluke 113 specs per this repo's Pick (src/lib/multimeter-catalog.ts) and the sources it cites, re-checked 2026-11-28:
// - fluke.com Fluke 113 product page and spec tab:
//   https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-113
//   VCHEK LoZ volts 6.000/60.00/600.0 V, ±(2.0% + 3) DC and 45-500 Hz, ±(4.0% + 3) 500 Hz-1 kHz, input about 3 kΩ
//   <300 pF, 3 V DC minimum in autorange; VCHEK falls back to a continuity test when no voltage is detected; resistance
//   600.0 Ω ±(0.9% + 2), 6.000/60.00 kΩ ±(0.9% + 1); capacitance 1,000 nF to 9,999 µF, ±(1.9% + 2) to 1,000 µF and
//   ±(5% + 20) on the 9,999 µF range; continuity beeper on <20 Ω, off >250 Ω, detects opens/shorts of 500 µs or longer;
//   diode 2.000 V, 0.001 V resolution, ±(2.0% + 3); 6,000 counts, 4/s; large backlit display; Min/Max; IEC 61010-2-033
//   CAT IV 600 V; 9 V battery, about 300 h without backlight; 167.1 x 85.1 x 46.0 mm, 404 g; no current ranges, two
//   jacks; in the box: TL75 test leads, holster, user manual, 9 V battery installed; warranty for a new unit not stated
//   (the reconditioned R-FLUKE-113 lists 3 years); intended users per Fluke: "utility worker, linesman, electrician,
//   technician"; warning that LoZ phase-to-earth measurements can trip GFCI/RCD circuits.
// - Fluke 110/113/114/115/117 Users Manual (March 2020):
//   https://media.fluke.com/5e1db354-3a6e-49cf-9edd-b10800c0e608_original%20file.pdf
//   Display HOLD (freezes the reading; warning that the display won't change if the voltage does); MIN MAX AVG
//   recording (beeps on a new high or low, disables autoranging and sleep, HOLD pauses recording); autorange default,
//   hold RANGE 1 s for manual; backlight auto-off after 40 s; sleep after 20 min; capacitance and diode test listed for
//   the 113, 115 and 117.
// - Official Amazon listing B004Q05ODI ("Fluke 113 True-RMS Utility Multimeter"): True RMS in title; one bullet says
//   CAT III 600 V / CAT IV 300 V, which conflicts with Fluke (we follow Fluke and say so). Amazon-buyable at ZIP 10001
//   on 2026-11-28 (add-to-cart, in stock).
// Worked tolerances are arithmetic on the accuracy lines above. GFCI trip level (about 4-6 mA for US personnel
// protection) is a standard value, hedged. Pick rating 4.4; not hands-on tested by OhmSavvy. No prices.
import { ContentLinks } from "@/components/ContentLinks";
import { ProductReview, type ProductReviewContent } from "@/components/ProductReview";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { MULTIMETER_TOPICS } from "@/lib/sources";

const pick = getAllPicks("multimeters").find((p) => p.name === "Fluke 113")!;

export const metadata = buildMetadata({
  title: "Fluke 113 Review: True RMS Utility Meter",
  description:
    "Fluke 113 review: the VCHEK LoZ voltage-or-continuity test, 9,999 µF capacitance, hold and min/max, plus the missing current ranges to weigh first.",
  path: "/multimeters/fluke-113-review",
  image: pick.image,
});

const review: ProductReviewContent = {
  sources: MULTIMETER_TOPICS,
  pick,
  category: "multimeters",
  heading: "Fluke 113 Review",
  productType: "Utility multimeter",
  intendedBuyer: "Utility workers, electricians and service techs who mainly prove voltage is present or absent",
  imageAlt: "Fluke 113 True RMS utility multimeter with VCHEK and low impedance markings on the dial",
  considerIf: [
    "Most of your testing is a yes/no question: is this conductor live, or is it dead and continuous?",
    "Ghost voltage on long, unused cable runs keeps sending you on false trips, and you want a LoZ test that sorts it out",
    "You check motor-run capacitors as well as voltage and want a 9,999 µF range on a simple two-jack meter",
    "You want the CAT IV 600V rating Fluke gives the 113 for work at the service entrance and meter base",
  ],
  skipIf: [
    "You need to measure current through the leads; the 113 has no amp, milliamp or microamp ranges",
    "You need resistance above 60 kΩ, since the top resistance range is 60.00 kΩ",
    "You work on electronics, where a high-impedance voltage input and frequency readings matter",
    "You want a published warranty on a new unit; Fluke's 113 page only states one for the reconditioned model",
  ],
  tradeOffs:
    "The Fluke 113 gives up current measurement and high-impedance voltage ranges in exchange for a single, fast LoZ test that answers the question electricians ask most: live or dead. Against the Fluke 115 you lose amps, frequency and resistance above 60 kΩ, but gain the VCHEK fallback to continuity and a CAT IV 600V rating. Against the 117 you lose non-contact voltage detection and the amp jack. If you also measure load current, plan to carry a clamp meter with it.",
  assessment: [
    {
      heading: "Quick review: what the Fluke 113 is for",
      body: "Fluke describes the 113 as a meter for the utility worker, lineman, electrician and technician doing basic electrical testing, and the feature list is built around that. It has only two input jacks, a 6,000-count backlit display, auto and manual ranging, Display HOLD and MIN MAX AVG recording. The core function is VCHEK: a low-impedance (about 3 kΩ) voltage test that reads AC or DC on its own and, if no voltage is present, switches to a continuity check. That makes it quick to prove a circuit dead and then confirm a conductor is continuous without turning the dial. Fluke rates it CAT IV 600V; one bullet on the Amazon listing says CAT III 600V / CAT IV 300V, which conflicts with Fluke's own spec and the rating printed on the meter, so we follow Fluke.",
    },
    {
      heading: "VCHEK, the DC check and why low impedance matters",
      body: "A normal meter's 10 MΩ input can read tens of volts of capacitively coupled ghost voltage on a disconnected conductor that shares a conduit with live wires. VCHEK loads the circuit with about 3 kΩ, so coupled voltage collapses toward zero while a real supply holds up. Accuracy is ±(2.0% + 3) for DC and for AC from 45 to 500 Hz, on 6.000, 60.00 and 600.0 V ranges. As a worked example, a 120.0 V AC reading on the 600.0 V range is good to about ±2.7 V (2% of 120 is 2.4 V, plus three 0.1 V counts). For DC, the manual notes a 3 V minimum in autorange, so very low DC voltages won't trigger a DC reading. The trade-off is that the 3 kΩ load draws current: at 120 V that's about 40 mA, which is why Fluke warns that LoZ readings phase-to-earth can trip a GFCI or RCD, devices commonly set to trip at roughly 4 to 6 mA.",
    },
    {
      heading: "Resistance check, continuity and diode test",
      body: "Resistance runs on 600.0 Ω, 6.000 kΩ and 60.00 kΩ ranges at ±(0.9% + 1) above the bottom range and ±(0.9% + 2) on 600 Ω. A 4.70 kΩ resistor therefore reads within roughly ±0.05 kΩ (0.9% of 4.70 is 0.042, plus one 0.001 kΩ count). That covers heater elements, coils, thermostats and most control components, but not high-value resistors, insulation or leakage paths above 60 kΩ, which show as OL. The continuity beeper turns on below 20 Ω and off above 250 Ω, and it catches opens or shorts as short as 500 µs, which helps when wiggling a suspect connection. A diode test on a 2.000 V range at ±(2.0% + 3) is listed in both Fluke's spec tab and the users manual, enough for checking rectifiers and the forward drop of a silicon diode, typically around 0.5 to 0.7 V.",
    },
    {
      heading: "Capacitance on a utility meter",
      body: "It's unusual for a voltage-first meter to measure capacitance, and the 113's range is wide: 1,000 nF up to 9,999 µF. Accuracy is ±(1.9% + 2) up to 1,000 µF and loosens to ±(5% + 20) on the 9,999 µF range. For an HVAC motor-run capacitor rated 45 µF, the meter's own uncertainty is about ±0.9 µF plus two counts, which is far tighter than the ±5% or ±6% tolerance printed on most run capacitors, so it can tell a weak capacitor from a good one. Always discharge a capacitor before connecting the leads; Fluke's manual warns to remove circuit power and discharge high-voltage capacitors before resistance, continuity, diode or capacitance tests.",
    },
    {
      heading: "Hold button and min/max button",
      body: "The 113 has the same two recording tools as the rest of Fluke's 110 Series. Display HOLD freezes the reading so you can pull the probes away from a hard-to-see terminal and read it afterward; Fluke's manual warns that the frozen display won't change if the voltage does, so release HOLD before you treat a circuit as safe. MIN MAX AVG recording captures the highest and lowest readings and keeps a running average, beeping each time it sees a new high or low. That's useful for catching a sagging supply while a load cycles. Autoranging and the 20-minute sleep timer are disabled while MIN MAX AVG is running, and pressing HOLD pauses recording without erasing values. What it doesn't have is a fast peak-capture mode like the 87V's, so brief transients will slip past.",
    },
    {
      heading: "What's in the box, battery and build",
      body: "Fluke lists the meter, TL75 test leads, a holster, the user manual and a 9 V battery already installed. Battery life is rated at about 300 hours without the backlight, and the backlight switches itself off after 40 seconds to protect that figure. At 167.1 × 85.1 × 46.0 mm and 404 g, the 113 is about 146 g lighter than the 550 g Fluke 115 and 117, though it shares their overall footprint. Fluke's page does not state a warranty for a new 113; only the reconditioned R-FLUKE-113 lists three years. We haven't bench-tested this meter, so everything here comes from Fluke's published data and the Amazon listing.",
    },
    {
      heading: "Likes and dislikes",
      body: "What we like on paper: VCHEK collapses two steps (prove dead, then check continuity) into one dial position; the CAT IV 600V rating is unusual at this size; capacitance to 9,999 µF covers motor and supply capacitors; and HOLD plus MIN MAX AVG come standard. What we don't: there's no current measurement at all, resistance tops out at 60 kΩ, there's no frequency function, the LoZ load can trip GFCI and RCD circuits when you test phase-to-earth, and the new-unit warranty isn't published. It's a specialist's meter, and it suits the specialist well.",
    },
  ],
  alternatives: [
    {
      name: "Fluke 115",
      href: "/multimeters/fluke-113-vs-fluke-115",
      reason: "Adds 10 A current, frequency and resistance to 40 MΩ, but drops VCHEK and is rated CAT III 600V.",
    },
    {
      name: "Fluke 117",
      href: "/multimeters/fluke-113-vs-fluke-117",
      reason: "AutoVolt LoZ plus VoltAlert non-contact detection and a 10 A input, for electricians who also measure load current.",
    },
    {
      name: "Fluke 179",
      href: "/multimeters/fluke-113-vs-fluke-179",
      reason: "A full CAT IV 600V meter with current, temperature and 0.09% DC accuracy, but no LoZ mode.",
    },
    {
      name: "Fluke 114",
      href: "/multimeters/fluke-114-review",
      reason: "Fluke's other no-amps electrician meter: AutoVolt LoZ, resistance to 40 MΩ and Min/Max/Average with elapsed time.",
    },
  ],
  faqs: [
    {
      question: "Is the Fluke 113 an electrical or an electronics multimeter?",
      answer:
        "It's an electrical meter. Fluke aims it at utility workers, linemen and electricians, and its voltage test runs through a low-impedance input of about 3 kΩ that would load a sensitive electronic circuit. It has no frequency function and resistance stops at 60 kΩ. For electronics, a meter with a 10 MΩ input and frequency, such as the Fluke 115 or 87V, is the better tool.",
    },
    {
      question: "Is the Fluke 113 worth buying?",
      answer:
        "It's worth it if your job is mostly proving circuits live or dead and checking continuity, because VCHEK does both from one dial position and Fluke rates the meter CAT IV 600V. It's poor value if you need current readings, since it has none. In that case the Fluke 117, or a 113 paired with a clamp meter, covers more ground.",
    },
    {
      question: "Can the Fluke 113 measure amps?",
      answer:
        "No. The 113 has only a COM and a V/Ω input jack, and Fluke's spec tab lists no current ranges. To measure load current you need a clamp meter, such as the Fluke 323 or 325, or a meter with an amp input like the Fluke 115 or 117. Never try to measure current by putting the 113's leads in series with a circuit.",
    },
    {
      question: "Why does my GFCI trip when I test with the Fluke 113?",
      answer:
        "VCHEK puts a low load of about 3 kΩ across the leads. Measuring from hot to ground at 120 V draws roughly 40 mA through that load, and most GFCIs trip at around 4 to 6 mA of imbalance. Fluke warns about this on its product page. Test hot to neutral instead, or expect the GFCI or RCD to trip.",
    },
    {
      question: "Does the Fluke 113 have a hold button?",
      answer:
        "Yes. According to Fluke's 110 Series users manual, the 113 has Display HOLD, which freezes the current reading, and MIN MAX AVG recording. Fluke warns that a held display won't change if the voltage changes, so release HOLD and take a live reading before treating a circuit as safe to touch.",
    },
    {
      question: "Is the Fluke 113 True RMS?",
      answer:
        "Amazon's listing calls it the Fluke 113 True-RMS Utility Multimeter, and the meter's face is printed TRUE RMS. Fluke's own spec tab only mentions True RMS in a general footnote rather than a headline spec. Its VCHEK voltage accuracy is ±(2.0% + 3) from 45 to 500 Hz, which is the figure to use for AC readings.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 113 vs Fluke 115", href: "/multimeters/fluke-113-vs-fluke-115" },
    { label: "Fluke 113 vs Fluke 117", href: "/multimeters/fluke-113-vs-fluke-117" },
    { label: "Fluke 113 vs Fluke 179", href: "/multimeters/fluke-113-vs-fluke-179" },
    { label: "Fluke 107 vs Fluke 113", href: "/multimeters/fluke-107-vs-fluke-113" },
    { label: "Best multimeter for electricians", href: "/multimeters/best-multimeter-for-electricians" },
    { label: "How to test a capacitor with a multimeter", href: "/multimeters/how-to-test-a-capacitor-with-a-multimeter" },
  ],
};

export default function Fluke113ReviewPage() {
  return (
    <>
      <ProductReview review={review} />
      <ContentLinks category="multimeters" current="/multimeters/fluke-113-review" />
    </>
  );
}
