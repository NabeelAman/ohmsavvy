// Fluke 116 specs per this repo's Pick (src/lib/multimeter-catalog.ts) and the sources it cites, re-checked 2026-11-28:
// - fluke.com Fluke 116 product page and spec tab:
//   https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-116
//   "Digital multimeter designed specifically for HVAC professionals"; built-in thermometer -40 to 400 °C (-40 to 752 °F);
//   microamps for flame sensors; low input impedance against ghost voltage; large white LED backlight; resistance,
//   continuity, frequency and capacitance; Min/Max/Average; holster with probe holders; optional ToolPak magnetic hanger;
//   CAT III 600 V. In the box: meter, one pair of 4 mm silicone test leads, 80BK integrated temperature probe, holster,
//   9 V battery installed, quick reference guide. Diode test in the spec table (2.000 V, 0.001 V, ±(0.9% + 2)); continuity
//   beeper on <20 Ω, off >250 Ω, detects 500 µs opens/shorts; 3-year warranty; 167 x 84 x 46 mm, 550 g. Display hold
//   is not mentioned on the product page.
// - Fluke 114/115/116/117 Detailed Specifications (2793260b, 08/2020):
//   https://media.fluke.com/ce54d963-3be9-4e70-8a3e-b1060070fdfd_original%20file.pdf
//   600.0 µA AC/DC at 0.1 µA, DC ±(1.0% + 2), AC ±(1.5% + 3) 45 Hz-1 kHz; no mA or A ranges; Type K -40 to 400 °C at
//   0.1 °C, ±(1% + 10), probe error excluded; Auto-V LoZ (about 3 kΩ) 600.0 V ±(2.0% + 3); DC mV 600.0 mV ±(0.5% + 2);
//   DC V ±(0.5% + 2); True RMS AC V ±(1.0% + 3); capacitance 1 nF to 9,999 µF ±(1.9% + 2) to 1,000 µF, ±(5% + 20)
//   above; resistance to 40.00 MΩ; frequency (V input) to 50.00 kHz; 6,000 counts + 33-segment bar graph; 9 V, 400 h;
//   IP42. Conflict: the datasheet's accuracy table lists the diode test for the 115, 116 and 117, but its input-
//   characteristics table labels the diode test "115, 117 only"; the 116 product page lists it. Stated on the page.
// - Fluke 110 Series users manual (March 2020) for the shared Display HOLD and MIN MAX AVG behavior of this family:
//   https://media.fluke.com/5e1db354-3a6e-49cf-9edd-b10800c0e608_original%20file.pdf (the manual covers the
//   110/113/114/115/117; the 116 is not named in it, so hold behavior on the 116 is described as "Not stated" by Fluke).
// - Official Amazon listing B000NI69YA ("Fluke 116 HVAC Digital Multimeter"): Amazon-buyable at ZIP 10001 on
//   2026-11-28 (add-to-cart, in stock).
// Flame-signal levels (a few µA typical), capacitor tolerances (±5/±6%) and supply/return temperature splits are
// standard values, hedged; worked figures are arithmetic on Fluke's specs. Pick rating 4.6; not hands-on tested by
// OhmSavvy. No prices.
import { ContentLinks } from "@/components/ContentLinks";
import { ProductReview, type ProductReviewContent } from "@/components/ProductReview";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { ELECTRICIAN_TOPICS } from "@/lib/sources";

const pick = getAllPicks("multimeters").find((p) => p.name === "Fluke 116")!;

export const metadata = buildMetadata({
  title: "Fluke 116 Review: HVAC Multimeter",
  description:
    "Fluke 116 review: a 0.1 µA flame-sensor range, Type K temperature, 9,999 µF capacitance and LoZ for HVAC work, plus the missing amp ranges to plan for.",
  path: "/multimeters/fluke-116-review",
  image: pick.image,
});

const review: ProductReviewContent = {
  sources: ELECTRICIAN_TOPICS,
  pick,
  category: "multimeters",
  heading: "Fluke 116 Review",
  productType: "HVAC multimeter",
  intendedBuyer: "HVAC technicians who test flame sensors, run capacitors, controls and air temperatures",
  imageAlt: "Fluke 116 True RMS HVAC multimeter with microamp and temperature positions on the dial",
  considerIf: [
    "You service gas furnaces and boilers and need to read flame-rectification current in microamps",
    "You check run and start capacitors on condensers and blower motors",
    "You want supply-air, return-air and line temperatures from the same meter, with the probe in the box",
    "You chase ghost voltage on thermostat and control wiring and want an automatic LoZ voltage mode",
  ],
  skipIf: [
    "You need motor or compressor running current through the leads: the 116 has no mA or amp ranges",
    "You work at the service entrance, where you'd want CAT IV rather than CAT III 600V",
    "You need to measure temperatures above 400 °C, such as flue gas at the heat exchanger outlet on some appliances",
    "You mostly do general electrical work, where the Fluke 117's 10 A input is more useful than microamps",
  ],
  tradeOffs:
    "The Fluke 116 swaps the 6 A and 10 A ranges of the 115 and 117 for a 600.0 µA range with 0.1 µA resolution and a Type K temperature input. That's the right trade for heating work, where flame-sensor current and temperature splits are daily measurements, but it means every amp reading on a motor or compressor needs a clamp meter. Fluke's own pairing for that job is a clamp like the 902 FC, which adds a µA range of its own.",
  assessment: [
    {
      heading: "Built for HVAC professionals",
      body: "Fluke's first bullet for the 116 says it's designed specifically for HVAC professionals, and the dial backs that up. Next to the usual volts, ohms and continuity you get a microamp position for flame sensors, a temperature position with the 80BK Type K probe included, capacitance to 9,999 µF and AUTO-V/LoZ. It's a True RMS, 6,000-count meter with a 33-segment bar graph, a white LED backlight and Min/Max/Average, rated CAT III 600V. The box also holds a holster with probe holders and a 9 V battery, which Fluke rates for about 400 hours without the backlight. It fits Fluke's optional ToolPak magnetic hanger, handy when you're working inside an air handler and need both hands free.",
    },
    {
      heading: "Millivolts and microamps: the flame-sensor range",
      body: "The headline function is a 600.0 µA AC/DC range with 0.1 µA resolution, at ±(1.0% + 2) on DC. A flame rod on a typical residential furnace produces a DC signal of only a few microamps, so resolution matters. As a worked example, a 2.5 µA reading carries about ±0.23 µA of meter uncertainty (1% of 2.5 is 0.025 µA, plus two 0.1 µA counts), which is fine for judging whether a signal is healthy or marginal against the furnace maker's threshold. The leads go in series with the flame-sensor wire, so follow the appliance instructions. There's also a 600.0 mV DC range at ±(0.5% + 2) with 0.1 mV resolution for thermocouples and pilot generators. Our guide on how to test a flame sensor walks through the hookup.",
    },
    {
      heading: "AC/DC volts, frequency and low impedance",
      body: "Normal voltage readings are True RMS AC at ±(1.0% + 3) and DC at ±(0.5% + 2), both to 600 V. A 240.0 V condenser supply reads within about ±2.7 V. AUTO-V/LoZ uses an input of about 3 kΩ and picks AC or DC on its own at ±(2.0% + 3); on 24 V thermostat wiring, where idle conductors often show coupled ghost voltage on a 10 MΩ meter, the low impedance pulls that phantom reading toward zero. The 116 also measures frequency to 50.00 kHz through the voltage input, which helps confirm supply frequency or check the output of some fan controls. Keep in mind the LoZ load draws current, so a phase-to-earth reading can trip a GFCI.",
    },
    {
      heading: "Continuity, resistance, capacitance and the diode test",
      body: "Resistance runs to 40.00 MΩ, enough for heating elements, motor windings and thermistors. Continuity beeps below 20 Ω, stops above 250 Ω and catches 500 µs opens or shorts. Capacitance spans 1 nF to 9,999 µF at ±(1.9% + 2) up to 1,000 µF. On a 45/5 µF dual run capacitor, the 45 µF side reads within about ±1.1 µF including counts at 0.1 µF resolution, comfortably tighter than the ±5% or ±6% printed on most run capacitors. Discharge capacitors before testing. On the diode test, Fluke's documents disagree: the 116 product page and the datasheet's accuracy table list a 2.000 V diode function at ±(0.9% + 2), but the datasheet's input table labels the diode test 115 and 117 only. We read the product page as current, but if diode testing is central to your work, confirm on the meter's dial.",
    },
    {
      heading: "Temperature for supply, return and line checks",
      body: "With the included 80BK probe, the 116 reads -40 to 400 °C (-40 to 752 °F) at 0.1 °C resolution and ±(1% + 10), excluding probe error. At a 13.0 °C supply-air reading, that's about ±1.1 °C (1% of 13 is 0.13 °C, plus ten 0.1 °C counts). When you measure a temperature split, such as 24 °C return air against 13 °C supply air for an 11 °C difference, both readings carry that uncertainty, so treat small changes with care. The 80BK is a bead probe, fine for air and surface readings; pipe clamps and immersion probes are separate purchases. Fluke doesn't state a dual-input mode, so a split is two readings taken one after the other.",
    },
    {
      heading: "Silicone leads, holster and the hold question",
      body: "Fluke lists a pair of 4 mm silicone test leads in the box. Silicone stays flexible in a cold attic or on a rooftop in winter, where PVC leads stiffen. The holster has probe holders so the leads stay with the meter. One detail Fluke leaves open: the 116 product page doesn't mention a Display HOLD button, and Fluke's 110 Series users manual, which documents HOLD on the 113, 114, 115 and 117, doesn't name the 116. The page does list Min/Max/Average, which records the highest, lowest and average readings while a furnace runs through ignition. If a hold function is essential to you, check the meter in hand. The warranty is three years.",
    },
    {
      heading: "Best for HVAC measurement, with one gap",
      body: "Put together, the 116 covers most of what a heating and cooling tech measures with test leads: flame current, capacitors, temperatures, control voltages and continuity. The gap is current above 600 µA. A blower motor drawing 4 A or a compressor drawing 15 A is far outside its range, and there's no amp jack at all. Pair it with a clamp meter for running and inrush current. Against the Fluke 902 FC clamp, the 116 adds a 40 MΩ resistance range, frequency and a meter-style form factor; the clamp adds amps. We haven't bench-tested the 116; this review is desk research against Fluke's published data and the Amazon listing.",
    },
  ],
  alternatives: [
    {
      name: "Fluke 117",
      href: "/multimeters/fluke-116-vs-fluke-117",
      reason: "Trades the µA range and temperature for 10 A current and VoltAlert non-contact detection, for general electrical work.",
    },
    {
      name: "Fluke 115",
      href: "/multimeters/fluke-116-vs-fluke-115",
      reason: "Adds 6 A and 10 A current but drops LoZ, microamps and temperature.",
    },
    {
      name: "Fluke 179",
      href: "/multimeters/fluke-116-vs-fluke-179",
      reason: "CAT IV 600V, temperature, current to 10 A and a lifetime warranty, but no microamp range for flame sensors.",
    },
    {
      name: "Fluke 902 FC",
      href: "/multimeters/best-multimeter-for-hvac-technicians",
      reason: "An HVAC clamp meter with a 200 µA DC range, capacitance and temperature, plus clamp-on AC current.",
    },
  ],
  faqs: [
    {
      question: "What does the hold button do on the Fluke 116?",
      answer:
        "On Fluke's 110 Series meters, Display HOLD freezes the reading so you can look at it after moving the probes, and Fluke warns a held display won't change if the voltage does. However, Fluke's 116 product page doesn't mention a hold function and the 110 Series manual doesn't name the 116, so we list it as not stated. Min/Max/Average is confirmed.",
    },
    {
      question: "How much capacitance can the Fluke 116 measure?",
      answer:
        "Up to 9,999 µF, starting from a 1 nF range. Accuracy is ±(1.9% + 2) up to 1,000 µF and ±(5% + 20) above that, per Fluke's datasheet. That covers HVAC run and start capacitors with plenty of margin. Always discharge a capacitor before connecting the meter, and disconnect it from the circuit for an accurate reading.",
    },
    {
      question: "Can the Fluke 116 test a flame sensor?",
      answer:
        "Yes. Its 600.0 µA range resolves 0.1 µA at ±(1.0% + 2) on DC, which suits the few-microamp signals of a typical flame rod. Put the meter in series with the flame-sensor wire, run the burner and compare the reading with the appliance maker's minimum. Our flame-sensor guide covers the steps and safety precautions.",
    },
    {
      question: "Does the Fluke 116 measure amps?",
      answer:
        "Only microamps, up to 600.0 µA. It has no milliamp or amp ranges, so it can't read motor, blower or compressor current through the leads. Use a clamp meter, such as the Fluke 902 FC or Fluke 323, for those measurements. This is the 116's main trade-off against the 115 and 117.",
    },
    {
      question: "Does the Fluke 116 come with silicone test leads?",
      answer:
        "Yes. Fluke's what's-in-the-box list includes a pair of 4 mm silicone test leads, along with the 80BK Type K temperature probe, a holster with probe holders, an installed 9 V battery and a quick reference guide. Silicone leads stay flexible in cold conditions, which helps on winter rooftop and attic calls.",
    },
    {
      question: "Is the Fluke 116 good for electricians too?",
      answer:
        "It can handle voltage, continuity and resistance work, and it has LoZ and True RMS. But electricians usually need current readings, and the 116 has none above 600 µA. It's also CAT III 600V, not CAT IV. For electrical work, the Fluke 117 or 179 is the better fit; the 116 earns its place in HVAC.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 116 vs Fluke 117", href: "/multimeters/fluke-116-vs-fluke-117" },
    { label: "Fluke 116 vs Fluke 115", href: "/multimeters/fluke-116-vs-fluke-115" },
    { label: "Fluke 116 vs Fluke 179", href: "/multimeters/fluke-116-vs-fluke-179" },
    { label: "Fluke 114 vs Fluke 116", href: "/multimeters/fluke-114-vs-fluke-116" },
    { label: "Best multimeter for HVAC technicians", href: "/multimeters/best-multimeter-for-hvac-technicians" },
    { label: "How to test a flame sensor with a multimeter", href: "/multimeters/how-to-test-a-flame-sensor-with-a-multimeter" },
  ],
};

export default function Fluke116ReviewPage() {
  return (
    <>
      <ProductReview review={review} />
      <ContentLinks category="multimeters" current="/multimeters/fluke-116-review" />
    </>
  );
}
