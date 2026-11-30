// Fluke 789 ProcessMeter specs per this repo's Pick (src/lib/multimeter-catalog.ts) and the sources already cited on
// /multimeters/fluke-787b-vs-fluke-789 and /multimeters/fluke-789-vs-fluke-87v (checked 2026-10-28), plus a fresh
// Amazon check on 2026-11-28:
// - Fluke 789 product page and spec table: https://www.fluke.com/en-us/product/calibration-tools/ma-loop-calibrators/fluke-789
//   DC mA measure 0-30 mA, 0.001 mA, 0.05% + 2 LSD; mA source 0-20 or 4-20 mA, 0.001 mA, 0.05% of span; drive
//   "24 V compliance or 1200 Ω @ 20 mA"; current 0-1 A AC/DC, DC 0.2% + 2, AC 1% + 2 (25 Hz to 2 kHz); voltage
//   0-1000 V AC (True RMS) or DC, DC 0.1% + 1; resistance to 40 MΩ, 0.2% + 1; frequency to 20 kHz; built-in 24 V loop
//   supply; selectable 250 Ω HART resistor; % of span shown with mA; SpanCheck 0%/100% buttons; manual step, 100%,
//   25%, coarse, fine, auto step and auto ramp; Min/Max, average, hold, relative; dual display, two backlight levels;
//   4 AA, 140 h measuring, 10 h sourcing 20 mA; -20 to 55 °C; 1 m drop; 50 x 100 x 203 mm; 610 g; CAT IV 600 V /
//   CAT III 1000 V; 3-year warranty; TL71 leads and AC175 alligator clips; Fluke Connect logging only with the optional
//   IR3000FC. Capacitance, temperature, peak capture, low-pass filter and IP rating are not listed.
// - Fluke 787B and 789 ProcessMeter technical data sheet (260784):
//   https://media.fluke.com/2e561b8d-bd2c-4efe-92ca-b1060068ee0e_original%20file.pdf
//   both based on the Fluke 87's measurement capability; 789 adds a 24 V loop supply and HART mode (adds 250 Ω);
//   simulate mode with an external 15-48 V loop supply; diode 2.000 V, 2% + 1; continuity beeps below about 100 Ω;
//   600 g and battery 10 h sourcing 12 mA (conflicts with the product page's 610 g and 20 mA; stated on the page);
//   TL71 leads and AC175 clips included.
// - Fluke 789 Users Manual (Rev. 3, 3/13): https://assets.fluke.com/manuals/789_____umeng0300.pdf
//   source vs simulate vs loop power modes; output 4-20 mA default or 0-20 mA, overrange to 24 mA; source compliance
//   28 V with battery above about 4.5 V (conflicts with the web page's 24 V; stated on the page); mA input 440 mA
//   continuous, 1 A for 30 s, 440 mA 1000 V fuse; AC V True RMS 0.7% + 2 at 50-60 Hz.
// - Official Amazon listing B000R8ETKW ("Fluke 789 ProcessMeter with 24V Loop Power"): add-to-cart, "In Stock" at ZIP
//   10001 on 2026-11-28 (the Pick's earlier note of a single third-party unit no longer applies).
// Loop arithmetic (250 Ω x 20 mA = 5 V; 0.05% of a 16 mA span = 0.008 mA) is ours. Transmitter lift-off voltages
// vary by model and are hedged. Pick rating 4.7; not hands-on tested by OhmSavvy. No prices.
import { ContentLinks } from "@/components/ContentLinks";
import { ProductReview, type ProductReviewContent } from "@/components/ProductReview";
import { buildMetadata } from "@/lib/metadata";
import { getAllPicks } from "@/lib/catalog";
import { ELECTRICIAN_TOPICS } from "@/lib/sources";

const pick = getAllPicks("multimeters").find((p) => p.name === "Fluke 789")!;

export const metadata = buildMetadata({
  title: "Fluke 789 ProcessMeter Review",
  description:
    "Fluke 789 ProcessMeter review: a 1000 V meter that also sources, simulates and powers 4-20 mA loops, with HART resistor, SpanCheck and the trade-offs.",
  path: "/multimeters/fluke-789-review",
  image: pick.image,
});

const review: ProductReviewContent = {
  sources: ELECTRICIAN_TOPICS,
  pick,
  category: "multimeters",
  heading: "Fluke 789 ProcessMeter Review",
  productType: "Process multimeter and mA calibrator",
  intendedBuyer: "Instrument technicians who check, power and calibrate 4-20 mA transmitters and valves",
  imageAlt: "Fluke 789 ProcessMeter with its mA source and loop power functions on the rotary dial",
  considerIf: [
    "You calibrate or troubleshoot 4-20 mA transmitters, valve positioners and controller inputs",
    "You need to power a two-wire transmitter on the bench or in the field without a separate 24 V supply",
    "You work with HART devices and want the 250 Ω resistor switched in from a button",
    "You want one CAT IV 600V tool that is also a full 1000 V multimeter, instead of carrying a meter and a calibrator",
  ],
  skipIf: [
    "You don't work on process loops; a general meter like the Fluke 87V costs less and adds capacitance and temperature",
    "You need current above 1 A through the leads; the 789's current input tops out at 1 A (440 mA continuous)",
    "You need capacitance, temperature or a low-pass filter, none of which Fluke lists for the 789",
    "You only source and simulate mA and never need loop power, in which case the Fluke 787B covers the job",
  ],
  tradeOffs:
    "The 789 trades the broader multimeter feature set of an 87V (capacitance, temperature, a 10 A input, a low-pass filter) for a built-in mA calibrator, a 24 V loop supply and HART support. That's a sensible deal for instrument techs who would otherwise carry two tools, and a poor one for electricians who never touch a 4-20 mA loop. Against the 787B, the 789 adds the loop supply and the switchable 250 Ω resistor.",
  assessment: [
    {
      heading: "What a ProcessMeter actually is",
      body: "Fluke uses ProcessMeter for a tool that combines a digital multimeter with a loop calibrator. Fluke's data sheet says the 787B and 789 are both based on the Fluke 87's measurement capability, then add mA sourcing and simulation. The 789 goes furthest: it measures DC milliamps to 30 mA with 0.001 mA resolution at 0.05% + 2, sources or simulates 0-20 or 4-20 mA at 0.05% of span, powers a loop from a built-in 24 V supply, and switches in a 250 Ω resistor for HART communication. Alongside that sits a normal meter: voltage to 1000 V AC (True RMS) or DC, current to 1 A, resistance to 40 MΩ, frequency to 20 kHz, a diode test and a continuity beeper.",
    },
    {
      heading: "Quick features: source, simulate and loop power",
      body: "The three current-output modes do different jobs. Source drives current into a passive loop from the meter's own batteries, useful for checking that a controller input or indicator reads correctly. Simulate regulates current in a loop powered by an external 15 to 48 V supply, standing in for a transmitter. Loop power supplies a nominal 24 V to a two-wire transmitter and measures the current it draws, so you can test a transmitter on the bench with nothing else connected. Fluke's product page gives drive capability as 24 V compliance or 1,200 Ω at 20 mA; the users manual quotes 28 V source compliance with healthy batteries. The sources differ, so plan around the more conservative figure.",
    },
    {
      heading: "Accuracy on a 4-20 mA loop, in numbers",
      body: "A 4-20 mA signal has a 16 mA span. The 789's source accuracy is 0.05% of span, which is 16 × 0.0005 = 0.008 mA. At the 50% point, a 12.000 mA output can be off by about ±0.008 mA, or ±0.05% of the measured variable. On the measure side, a 12.000 mA reading carries 0.05% of reading (0.006 mA) plus two least-significant digits (0.002 mA), about ±0.008 mA in total. The display shows mA and percent of span together, so 12.000 mA appears alongside 50.0%. For context, many field transmitters are specified at 0.1% to 0.25% of span, so the 789 is comfortably tighter than the devices it checks.",
    },
    {
      heading: "HART resistor, SpanCheck, step and ramp",
      body: "HART communicators need at least 250 Ω in the loop. With the 789's loop supply running, a button switches an internal 250 Ω resistor in series, so you don't have to splice one in. That resistor costs voltage: at 20 mA it drops 250 × 0.020 = 5 V, leaving roughly 19 V of the nominal 24 V for the transmitter and wiring, which is enough for many two-wire transmitters, though lift-off voltages vary by model. SpanCheck buttons jump straight to 0% and 100%, and Fluke lists manual steps of 25% and 100%, coarse and fine adjustment, plus automatic step and ramp. Ramping is handy for watching a valve stroke smoothly or a controller alarm trip at the right point.",
    },
    {
      heading: "The multimeter side and its limits",
      body: "As a meter, the 789 is rated CAT IV 600V / CAT III 1000V. DC volts are 0.1% + 1 and AC volts True RMS at 0.7% + 2 at 50 to 60 Hz, according to the manual. Resistance runs to 40 MΩ at 0.2% + 1, and Min/Max, average, hold and relative modes are there. The current input is the main limit: 1 A maximum, 440 mA continuous, with 1 A allowed for 30 seconds and a 440 mA fuse. A 1.5 A motor is out of range, so use a clamp for load current. Fluke doesn't list capacitance, temperature, peak capture, a low-pass filter or an IP rating. The display is dual with two backlight levels.",
    },
    {
      heading: "In the box, battery and build",
      body: "Fluke lists TL71 test leads and AC175 alligator clips with the 789, which answers a common question: yes, clips are included. Power comes from four AA cells, rated 140 hours for measuring. Sourcing drains them much faster: Fluke's product page says 10 hours sourcing 20 mA, while the data sheet says 10 hours at 12 mA, another small conflict. Carry spare AAs on calibration days. The body measures 50 × 100 × 203 mm, weighs 610 g per the product page (600 g per the data sheet), survives a 1 m drop, and operates from -20 to 55 °C. Fluke Connect logging needs the optional IR3000FC adapter. The warranty is three years.",
    },
    {
      heading: "Pros, cons and our testing status",
      body: "Pros: 0.001 mA resolution for both measuring and sourcing, a built-in 24 V loop supply, a switchable HART resistor, percent of span on screen, SpanCheck and ramp functions, and a 1000 V CAT IV 600V meter in the same housing. Cons: it's an expensive tool for anyone outside process work, current tops out at 1 A, there's no capacitance or temperature, and sourcing shortens battery life to around 10 hours. Amazon showed the 789 in stock with an add-to-cart button when we checked on November 28, 2026. We haven't bench-tested the 789; this review is desk research against Fluke's product page, data sheet, manual and the Amazon listing.",
    },
  ],
  alternatives: [
    {
      name: "Fluke 787B",
      href: "/multimeters/fluke-787b-vs-fluke-789",
      reason: "Sources and simulates 0-24 mA with the same meter core, but without the 789's 24 V loop supply and HART resistor.",
    },
    {
      name: "Fluke 87V",
      href: "/multimeters/fluke-789-vs-fluke-87v",
      reason: "A general industrial meter with a 10 A input, capacitance, temperature and a low-pass filter, but no mA source.",
    },
    {
      name: "Fluke 289",
      href: "/multimeters/fluke-289-vs-fluke-789",
      reason: "On-meter logging with 50,000 counts for intermittent faults, but no loop calibrator functions.",
    },
    {
      name: "Fluke 1587 FC",
      href: "/multimeters/fluke-789-vs-fluke-1587-fc",
      reason: "Insulation testing up to 1000 V for motors and cables, if your maintenance work is electrical rather than loops.",
    },
  ],
  faqs: [
    {
      question: "Does the Fluke 789 come with alligator clips?",
      answer:
        "Yes. Fluke lists TL71 test leads and AC175 alligator clips as included with the 789, according to both its product page and the 787B/789 data sheet. The clips make it easier to stay connected to transmitter terminals while you source, simulate or measure loop current hands-free. Other accessories, such as the IR3000FC adapter for Fluke Connect, are optional.",
    },
    {
      question: "What is a ProcessMeter?",
      answer:
        "It's Fluke's name for a tool that combines a digital multimeter with a 4-20 mA loop calibrator. The 789 measures volts, amps, ohms and frequency like a normal meter, then adds mA sourcing, simulation, a 24 V loop supply and a HART resistor. Instrument technicians use it to test and calibrate transmitters, controllers and valve positioners.",
    },
    {
      question: "What's the difference between the Fluke 789 and 787B?",
      answer:
        "Both are ProcessMeters built on the Fluke 87's measurement capability, and both source and simulate mA. Fluke's data sheet gives the 24 V loop power supply and the HART mode with its 250 Ω resistor to the 789 only. If you never power transmitters from your meter, the 787B covers the job; if you do, the 789 saves carrying a separate supply.",
    },
    {
      question: "Can the Fluke 789 power a 4-20 mA transmitter?",
      answer:
        "Yes. Its loop power mode supplies a nominal 24 V and measures the current the transmitter draws. With the HART resistor switched in, 250 Ω drops 5 V at 20 mA, so check that your transmitter's minimum operating voltage plus wiring losses fits within what's left. Fluke's figures for compliance voltage differ between the product page and manual.",
    },
    {
      question: "How long do the Fluke 789's batteries last?",
      answer:
        "Fluke rates four AA cells for about 140 hours of measuring. Sourcing current is far more demanding: about 10 hours, at 20 mA per the product page or 12 mA per the data sheet. If you plan a long day of sourcing or loop powering, bring spare AA batteries or plan around the shorter figure.",
    },
    {
      question: "Is the Fluke 789 a good everyday electrician's meter?",
      answer:
        "Not really. It's rated CAT IV 600V and measures to 1000 V, but its current input stops at 1 A and Fluke lists no capacitance or temperature. Electricians are better served by a Fluke 87V or 179 and a clamp meter. The 789 earns its cost only when 4-20 mA loop work is part of the job.",
    },
  ],
  roundup: {
    label: "See the full multimeter roundup",
    href: "/multimeters/best-multimeters",
  },
  related: [
    { label: "Fluke 787B vs Fluke 789", href: "/multimeters/fluke-787b-vs-fluke-789" },
    { label: "Fluke 789 vs Fluke 87V", href: "/multimeters/fluke-789-vs-fluke-87v" },
    { label: "Fluke 789 vs Fluke 1587 FC", href: "/multimeters/fluke-789-vs-fluke-1587-fc" },
    { label: "Fluke 289 vs Fluke 789", href: "/multimeters/fluke-289-vs-fluke-789" },
    { label: "Best multimeters for 4-20 mA loop testing", href: "/multimeters/best-multimeters-for-4-20ma-loop-testing" },
  ],
};

export default function Fluke789ReviewPage() {
  return (
    <>
      <ProductReview review={review} />
      <ContentLinks category="multimeters" current="/multimeters/fluke-789-review" />
    </>
  );
}
