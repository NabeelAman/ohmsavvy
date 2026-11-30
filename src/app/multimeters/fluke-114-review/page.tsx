// Fluke 114 specs per this repo's Pick (src/lib/multimeter-catalog.ts) and the sources it cites, re-checked 2026-11-28:
// - fluke.com Fluke 114 product page and spec tab:
//   https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-114
//   Key features: "go/no-go" testing; AutoVolt automatic AC/DC selection; low input impedance against ghost voltage;
//   large white LED backlight; resistance and continuity; Min/Max/Average with elapsed time. CAT III 600 V; 3-year
//   warranty; in the box: meter, one pair of test leads, holster, 9 V battery installed, quick reference guide. Diode test
//   not listed. Conflict: the overview says "voltage and current" but the spec table lists no current ranges, and the
//   Amazon photo shows only COM and + jacks; we treat it as a no-current meter.
// - Fluke 114/115/116/117 Detailed Specifications (2793260b, 08/2020):
//   https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf
//   DC mV and DC V ±(0.5% + 2); True RMS AC V ±(1.0% + 3) 45-500 Hz, ±(2.0% + 3) 500 Hz-1 kHz; Auto-V LoZ 600.0 V
//   ±(2.0% + 3) DC and 45-500 Hz, ±(4.0% + 3) 500 Hz-1 kHz, input about 3 kΩ <500 pF, specified from 0.0 V; normal
//   V input >10 MΩ DC, >5 MΩ AC; resistance 600.0 Ω to 6.000 MΩ ±(0.9% + 1), 40.00 MΩ ±(5% + 2); continuity on <20 Ω,
//   off >250 Ω, detects 500 µs opens/shorts; 6,000 counts at 4/s, 33-segment bar graph at 32/s; 9 V, 400 h typical
//   without backlight; IP42; -10 to 50 °C operating; 167 x 84 x 46 mm, 550 g. Capacitance, current, frequency and
//   diode test are given to other models, not the 114.
// - Fluke 110/113/114/115/117 Users Manual (March 2020):
//   https://media.fluke.com/5e1db354-3a6e-49cf-9edd-b10800c0e608_original%20file.pdf
//   Diode test listed for the 113, 115 and 117 only; Display HOLD and MIN MAX AVG on all models; backlight auto-off
//   after 40 s; sleep after 20 min; autorange default with manual override (hold RANGE 1 s).
// - Fluke 117 facts for the comparison FAQ per the same datasheet: VoltAlert non-contact voltage, 6.000 A / 10.00 A
//   AC/DC, capacitance to 9,999 µF, frequency to 50 kHz, diode test.
// - Official Amazon listing B000IZ9FD0 ("Fluke 114 Electricians Multimeter"): weight 0.51 kg vs Fluke's 550 g.
//   Amazon-buyable at ZIP 10001 on 2026-11-28 (add-to-cart, in stock).
// Worked tolerances are arithmetic on the accuracy lines above; 120/240 V split-phase values are standard, hedged.
// Pick rating 4.5; not hands-on tested by OhmSavvy. No prices.
import { ContentLinks } from "@/components/ContentLinks";
import { ProductReview, type ProductReviewContent } from "@/components/ProductReview";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { ELECTRICIAN_TOPICS } from "@/lib/sources";

const pick = getAllPicks("multimeters").find((p) => p.name === "Fluke 114")!;

export const metadata = buildMetadata({
  title: "Fluke 114 Review: Electrician's Multimeter",
  description:
    "Fluke 114 review: True RMS volts, AutoVolt LoZ against ghost voltage and 40 MΩ resistance, with no current, capacitance or diode test. Who it suits.",
  path: "/multimeters/fluke-114-review",
  image: pick.image,
});

const review: ProductReviewContent = {
  sources: ELECTRICIAN_TOPICS,
  pick,
  category: "multimeters",
  heading: "Fluke 114 Review",
  productType: "Electrician's multimeter",
  intendedBuyer: "Electricians who want a fast True RMS voltage and continuity meter for go/no-go checks",
  imageAlt: "Fluke 114 True RMS electrician's multimeter with AUTO-V LoZ on the rotary dial",
  considerIf: [
    "You spend the day proving receptacles, switch legs and branch circuits live or dead",
    "You keep reading phantom voltage on unused conductors and want an automatic LoZ test to sort it out",
    "You want True RMS AC volts and a 33-segment bar graph for drifting readings",
    "You prefer a meter with nothing on the dial you won't use, and a holster in the box",
  ],
  skipIf: [
    "You need amps; the 114 has no current ranges, and Fluke's spec table backs that up despite its overview text",
    "You test motor-run or start capacitors, since there's no capacitance function",
    "You check diodes or rectifiers; Fluke's manual gives the diode test to the 113, 115 and 117, not the 114",
    "You work at the service entrance or meter base, where you want CAT IV rather than the 114's CAT III 600V",
  ],
  tradeOffs:
    "The Fluke 114 keeps only the functions an electrician uses on most calls, voltage, resistance and continuity, and adds AutoVolt LoZ so ghost voltage doesn't fool you. The cost is everything else: no current, capacitance, frequency or diode test. The Fluke 117 shares the same body and LoZ input but adds 10 A current, capacitance, frequency, a diode test and VoltAlert non-contact detection, so the 114 only makes sense if you're sure you won't need those.",
  assessment: [
    {
      heading: "Quick review: a go/no-go meter by design",
      body: "Fluke's own first bullet for the 114 calls it an ideal meter for go/no-go testing, and the dial reflects that. You get AutoVolt (automatic AC/DC selection on a low-impedance input), normal True RMS AC volts, DC volts and millivolts, resistance and continuity. It has only two input jacks, a 6,000-count display with a 33-segment bar graph updating 32 times a second, a white LED backlight, Display HOLD and Min/Max/Average with elapsed time. The rating is CAT III 600V, and Fluke's datasheet lists an IP42 rating for the 110 Series family. A pair of test leads, a holster and an installed 9 V battery are in the box. It's the simplest LoZ meter in the 114 to 117 line.",
    },
    {
      heading: "AC voltage and True RMS",
      body: "On the regular AC volts position, the 114 is True RMS with ±(1.0% + 3) accuracy from 45 to 500 Hz and ±(2.0% + 3) from 500 Hz to 1 kHz, through an input of more than 5 MΩ. A 240.0 V reading on the 600.0 V range is good to about ±2.7 V (1% of 240 is 2.4 V, plus three 0.1 V counts). True RMS matters because many modern loads, such as LED drivers, electronic ballasts and variable-speed equipment, don't draw a clean sine wave. An average-responding meter applies a fixed sine-wave correction and can read well off on those waveforms; a True RMS meter computes the effective value directly. For plain utility voltage at an outlet the difference is small, but it grows on electronic circuits.",
    },
    {
      heading: "DC voltage and millivolts",
      body: "DC volts are specified at ±(0.5% + 2) on 6.000, 60.00 and 600.0 V ranges, with an input impedance above 10 MΩ, and there's a 600.0 mV DC range with 0.1 mV resolution at the same accuracy. On a 24 V control transformer's rectified output reading 24.00 V, that's about ±0.14 V (0.5% of 24 is 0.12 V, plus two 0.01 V counts). That's fine for control circuits, doorbell transformers and battery banks, though it's looser than the 0.09% or 0.05% DC accuracy of Fluke's 170 and 80 Series. Because the meter autoranges by default and can be switched to manual by holding RANGE for a second, small DC signals resolve to the finest range automatically.",
    },
    {
      heading: "Low impedance: how AutoVolt LoZ works",
      body: "AutoVolt puts an input of about 3 kΩ across the leads and picks AC or DC on its own. A disconnected conductor running beside live wires can pick up tens of volts by capacitive coupling, and a 10 MΩ input will happily display it. The 3 kΩ load drains that coupled charge, so ghost voltage drops toward zero while a real source holds steady. Accuracy is ±(2.0% + 3) for DC and 45 to 500 Hz, specified from 0.0 V. A 120 V reading on the LoZ position is therefore good to about ±2.7 V. One side effect: at 120 V the 3 kΩ load draws roughly 40 mA, so a phase-to-earth LoZ test can trip a GFCI or RCD. Fluke notes this on its 113 page, and the same physics applies to the 114.",
    },
    {
      heading: "Resistance, continuity and the missing diode test",
      body: "Resistance runs from a 600.0 Ω range up to 40.00 MΩ, at ±(0.9% + 1) through 6 MΩ and ±(5% + 2) on the 40 MΩ range. Continuity beeps below 20 Ω, goes quiet above 250 Ω and catches opens or shorts lasting 500 µs. What the 114 doesn't have is a diode test. Fluke's users manual lists the diode function for the 113, 115 and 117, and the 114's product page doesn't mention one. You can still get a rough idea of a diode from the resistance function, but you won't see a forward voltage reading, so if you check rectifiers, LEDs or alternator diodes, choose a model that has the function.",
    },
    {
      heading: "Min/Max/Average with elapsed time, hold and battery",
      body: "Min/Max/Average records the highest and lowest readings and keeps a running average; the 114 adds elapsed time, so you can tell how long into a test a sag happened. Display HOLD freezes a reading, and Fluke warns that a held display won't follow a change in voltage. The backlight turns off on its own after 40 seconds and the meter sleeps after 20 minutes of inactivity. A single 9 V battery is rated for about 400 hours without the backlight. The body measures 167 × 84 × 46 mm; Fluke says 550 g and Amazon's listing says 0.51 kg, a small conflict worth noting. The warranty is three years, not the lifetime cover of the Fluke 170 and 80 Series.",
    },
    {
      heading: "Likes and dislikes",
      body: "On paper the likes are clear: automatic AC/DC selection on a LoZ input, True RMS AC volts, resistance up to 40 MΩ, Min/Max/Average with elapsed time and a holster in the box. The dislikes are just as clear: no current, capacitance, frequency or diode test, CAT III 600V rather than CAT IV, and a three-year warranty. There's also a documentation wrinkle, with Fluke's overview mentioning current that the spec table doesn't list. We haven't bench-tested the 114; this review is desk research against Fluke's datasheet, users manual, product page and the Amazon listing.",
    },
  ],
  alternatives: [
    {
      name: "Fluke 117",
      href: "/multimeters/fluke-114-vs-fluke-117",
      reason: "Same body and LoZ input, plus 10 A current, capacitance, frequency, diode test and VoltAlert non-contact detection.",
    },
    {
      name: "Fluke 115",
      href: "/multimeters/fluke-114-vs-fluke-115",
      reason: "Drops LoZ but adds 10 A current, capacitance to 9,999 µF, frequency and a diode test.",
    },
    {
      name: "Fluke 116",
      href: "/multimeters/fluke-114-vs-fluke-116",
      reason: "Keeps LoZ and adds a microamp range and temperature for HVAC flame sensors and supply-air checks.",
    },
    {
      name: "Fluke 113",
      href: "/multimeters/fluke-113-review",
      reason: "VCHEK LoZ that falls back to continuity, capacitance to 9,999 µF and a CAT IV 600V rating, but resistance only to 60 kΩ.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between the Fluke 114 and the Fluke 117?",
      answer:
        "They share the same body, display, AutoVolt LoZ input and CAT III 600V rating. The 117 adds what the 114 leaves out: 6 A and 10 A AC/DC current, capacitance to 9,999 µF, frequency to 50 kHz, a diode test and VoltAlert non-contact voltage detection. If there's any chance you'll need to measure current, the 117 is the safer purchase.",
    },
    {
      question: "What is the Auto-Volt LoZ function?",
      answer:
        "AutoVolt is a voltage position that picks AC or DC automatically and measures through a low input impedance of about 3 kΩ instead of the usual 10 MΩ. The low impedance drains capacitively coupled ghost voltage from idle conductors, so a reading that collapses toward zero is ghost voltage, while a real supply holds steady. Fluke specifies it at ±(2.0% + 3).",
    },
    {
      question: "Does the Fluke 114 measure current?",
      answer:
        "No. Fluke's overview mentions current, but its spec table lists no current ranges and the meter has only COM and V/Ω jacks. Use a clamp meter, such as the Fluke 323, for load current, or choose the Fluke 115 or 117, which have 10 A inputs. Don't put the 114's leads in series with a load.",
    },
    {
      question: "Does the Fluke 114 have a diode test?",
      answer:
        "No. Fluke's 110 Series users manual lists the diode test for the 113, 115 and 117, and the 114's product page doesn't mention it. The 114 measures resistance from 600 Ω to 40 MΩ and has a continuity beeper, but you won't get a forward-voltage reading for a diode or LED.",
    },
    {
      question: "Is the Fluke 114 True RMS?",
      answer:
        "Yes. Fluke specifies True RMS AC volts at ±(1.0% + 3) from 45 to 500 Hz, and the AutoVolt LoZ mode is also True RMS. That means it reads the effective value of distorted waveforms from LED drivers, electronic ballasts and variable-speed equipment rather than assuming a perfect sine wave.",
    },
    {
      question: "What comes in the box with the Fluke 114?",
      answer:
        "Fluke lists the meter, one pair of test leads, a holster, a 9 V battery that's already installed and a quick reference guide. The holster holds the probes when you're not using them. There's no carrying case, thermocouple or alligator clips in the standard package, according to Fluke's product page.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 114 vs Fluke 117", href: "/multimeters/fluke-114-vs-fluke-117" },
    { label: "Fluke 114 vs Fluke 115", href: "/multimeters/fluke-114-vs-fluke-115" },
    { label: "Fluke 114 vs Fluke 116", href: "/multimeters/fluke-114-vs-fluke-116" },
    { label: "Fluke 114 vs Fluke 175", href: "/multimeters/fluke-114-vs-fluke-175" },
    { label: "Fluke 114 vs Fluke 107", href: "/multimeters/fluke-114-vs-fluke-107" },
    { label: "Fluke 106 vs Fluke 114", href: "/multimeters/fluke-106-vs-fluke-114" },
    { label: "Do I need a True RMS multimeter?", href: "/multimeters/do-i-need-true-rms-multimeter" },
  ],
};

export default function Fluke114ReviewPage() {
  return (
    <>
      <ProductReview review={review} />
      <ContentLinks category="multimeters" current="/multimeters/fluke-114-review" />
    </>
  );
}
