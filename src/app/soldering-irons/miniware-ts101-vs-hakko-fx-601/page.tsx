// Specs per this project's own already-verified Pick data in
// src/app/soldering-irons/best-soldering-irons/page.tsx (Miniware TS101: Miniware's Amazon listing,
// B0BF63H4ZC; Hakko FX-601: hakkousa.com FX-601 page, US model FX601-02: 67W/120V, 240–540°C dial on the handle,
// ceramic heater with sensor, lock key, T19 tips, 68 g). No new external research done for this page.
// Extra TS101 details per its Amazon listing as cited on ts101-vs-fnirsi-hs-02a and pinecil-v2-vs-ts101-soldering-iron
// (checked 2026-11-07): one Boost button raises 300°C to 400°C "within a short time"; sleep mode and over-heating
// warning; open-source code with a parameter file for custom temperature-rise curves; kit includes a B2 tip and a 65W
// USB-C adapter; listing wattage figures conflict, so none is quoted; heat-up time and weight not stated.
// Solder melting points (Sn63/Pb37 183°C; SAC305 about 217–220°C; Sn42/Bi58 138°C) are standard alloy data.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/miniware-ts101-vs-hakko-fx-601";
const link = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "Miniware TS101 vs Hakko FX-601",
  description:
    "Miniware TS101 vs Hakko FX-601: a 50–400°C OLED iron against a 240–540°C dial iron. Where the temperature windows overlap, where they part, and who needs which.",
  image: picks.find((p) => p.name === "Miniware TS101")!.image,
  path: "/soldering-irons/miniware-ts101-vs-hakko-fx-601",
});

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "Miniware TS101 vs Hakko FX-601",
  path,
  published: "2026-11-29",
  updated: "2026-12-11",
  intro:
    "Choose by temperature window. The Miniware TS101 covers 50–400°C, so it suits electronics, low-melt solder and anything near plastic, and it shows the exact setting on an OLED. The Hakko FX-601 starts at 240°C and climbs to 540°C, so it belongs to the person whose joints are big lugs, thick cable and stained glass.",
  a: {
    pick: picks.find((p) => p.name === "Miniware TS101")!,
    imageAlt: "Miniware TS101 USB-C soldering iron, front view",
    chooseIf: [
      "You rework boards with low-melt bismuth solder, which needs tip settings below the FX-601's 240°C floor",
      "You switch between leaded and lead-free jobs and want to read the number, not judge a dial mark",
      "You have a drawer of TS100 tips from an older Miniware iron",
      "You want the iron to sleep when it stops moving",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hakko FX-601")!,
    imageAlt: "Hakko FX-601 soldering iron, front view",
    chooseIf: [
      "Your regular jobs need settings above 400°C, which the TS101 can't reach",
      "You tin heavy cable and battery lugs, where Hakko positions this iron",
      "You'd rather lock one setting with a key than navigate menus",
      "You want a 120V iron with no adapter or USB-C cable involved",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "USB-C PD 9–20V or DC 9–24V (65W adapter included)", b: "67W (120V, mains)" },
    { label: "Temperature range", a: "50–400°C", b: "240–540°C" },
    { label: "Range span", a: "350°C", b: "300°C" },
    { label: "Readout", a: "OLED screen", b: "None: dial position only" },
    { label: "Quick heat", a: "Boost button: 300°C to 400°C (listing)", b: "None stated" },
    { label: "Idle behavior", a: "Motion-sensing sleep, overheat warning", b: "Lock key; no sleep mode stated" },
    { label: "Heat-up time", a: "Not stated by Miniware", b: "Not stated by Hakko" },
    { label: "Weight", a: "Not stated", b: "68 g" },
    { label: "Tips", a: "TS100 tips (B2 in the kit)", b: "Hakko T19" },
  ],
  differences: [
    "Low end: the TS101 goes down to 50°C; the FX-601 can't be set below 240°C.",
    "High end: the FX-601 reaches 540°C; the TS101 stops at 400°C, 140°C lower.",
    "The two windows overlap only between 240°C and 400°C, a 160°C band where either iron can do the job.",
    "The TS101 displays its setting on an OLED and has a Boost button that lifts 300°C to 400°C; the FX-601 shows no number at all.",
    "The TS101 sleeps when it senses no motion and warns of overheating; the FX-601 instead has a lock key that pins the dial.",
    "Tips don't cross over: TS100-series for the TS101, T19 for the FX-601.",
    "Heat-up time is not stated by either maker, so neither can claim to be faster.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two temperature windows that barely overlap</h2>
        <p className="text-muted leading-7 mb-4">
          Put the two ranges on one scale and the choice gets easier. The TS101 spans 350°C, from 50°C to 400°C.
          The FX-601 spans 300°C, from 240°C to 540°C. The shared band is 240–400°C, which is where most everyday
          leaded and lead-free electronics work sits. Outside it, only one iron will go.
        </p>
        <Figure caption={<>How much of the scale each iron covers alone, and how much both cover (degrees C).</>}>
          <BarChart
            items={[
              { label: "TS101 only (50–240°C)", value: 190, display: "190°C below the FX-601's floor", highlight: true },
              { label: "Shared (240–400°C)", value: 160, display: "160°C either iron can hold" },
              { label: "FX-601 only (400–540°C)", value: 140, display: "140°C above the TS101's ceiling" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The table below lines up common solder alloys with that scale. Melting points are standard alloy data;
          tips normally run well above them so heat can flow into the joint, which is why the shared band covers
          most ordinary work.
        </p>
        <DataTable
          head={["Alloy", "Melts at", "TS101 can sit near it?", "FX-601 can sit near it?"]}
          rows={[
            ["Sn42/Bi58 low-temp", "138°C", "Yes (floor 50°C)", "No (floor 240°C)"],
            ["Sn63/Pb37 leaded", "183°C", "Yes", "No, but its 240°C floor is still a working setting"],
            ["SAC305 lead-free", "About 217–220°C", "Yes", "Yes, from 240°C up"],
            ["Settings above 400°C for big joints", "n/a", "No (ceiling 400°C)", "Yes, to 540°C"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs and which window they fall in</h2>
        <h3 className="text-lg font-semibold mb-2">1. Removing a chip with low-melt solder</h3>
        <p className="text-muted leading-7 mb-4">
          Low-melt bismuth alloy (138°C) is mixed into existing joints so a part can lift off at lower heat,
          which protects nearby plastic and pads. That only helps if the iron can actually run cool. The TS101
          can be set anywhere from 50°C up, and the OLED confirms the number. The FX-601&apos;s lowest dial setting
          is 240°C, about 100°C above the alloy&apos;s melting point, which removes the main reason for using it.
          For the technique, see{" "}
          <Link href="/soldering-irons/why-does-my-soldering-iron-damage-components-at-low-temperature" className={link}>
            why an iron can damage components even at low temperature
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Tinning heavy cable and a battery lug</h3>
        <p className="text-muted leading-7 mb-4">
          Big copper soaks up heat, so the usual answer is a higher setting and a larger tip. The TS101&apos;s
          Boost button lifts it from 300°C to 400°C, but 400°C is its hard limit. The FX-601 has another 140°C of
          headroom and draws its 67W straight from the outlet, and Hakko pitches it at exactly this work. The Hakko
          wins this one. Our{" "}
          <Link href="/soldering-irons/how-to-solder-wires-to-battery-terminals" className={link}>
            guide to soldering wires to battery terminals
          </Link>{" "}
          covers prep and flux.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A mixed repair day: leaded board in the morning, lead-free connector after lunch</h3>
        <p className="text-muted leading-7 mb-4">
          Both jobs sit in the shared band, so either iron will do. The difference is how you get there. On the
          TS101 you read the number on the OLED and tap Boost when a ground pad drags the tip down. On the FX-601
          you turn a dial with no numeric readout, then lock it with the key so the setting can&apos;t drift if the
          handle gets knocked. If repeatability matters to you, the readout is the stronger argument; if a fixed
          setting matters more, the lock is.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your work", "Better fit", "Deciding spec"]}
          rows={[
            ["Low-melt rework, heat-sensitive parts", "Miniware TS101", "50°C floor vs 240°C"],
            ["Thick cable, lugs, stained glass", "Hakko FX-601", "540°C ceiling vs 400°C"],
            ["Everyday through-hole and SMD", "Either", "Both cover 240–400°C"],
            ["Reading the exact setting", "Miniware TS101", "OLED vs a dial with no digital readout"],
            ["One fixed setting nobody changes", "Hakko FX-601", "Lock key"],
            ["Existing TS100 tip collection", "Miniware TS101", "TS100 tips fit"],
            ["No adapter or USB cable to manage", "Hakko FX-601", "Plugs into 120V; TS101 needs PD or DC input"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The FX-601&apos;s other comparison on this site, against the{" "}
          <Link href="/soldering-irons/hakko-fx-601-vs-pinecil-v2" className={link}>
            Pinecil V2
          </Link>
          , focuses on power sources and field use. For the TS101 against other USB-C irons, see{" "}
          <Link href="/soldering-irons/pinecil-v2-vs-ts101-soldering-iron" className={link}>
            Pinecil V2 vs TS101
          </Link>{" "}
          and{" "}
          <Link href="/soldering-irons/ts101-vs-fnirsi-hs-02a" className={link}>
            TS101 vs FNIRSI HS-02A
          </Link>
          . Our{" "}
          <Link href="/soldering-irons/soldering-iron-temperature-by-metal" className={link}>
            soldering temperature by metal
          </Link>{" "}
          guide helps you place your own jobs on the scale above.
        </p>
        <div className="mt-4">
          <KeyIdea title="Hotter isn't automatically better">
            The FX-601&apos;s extra 140°C helps heavy joints, but on a circuit board a tip far above what the joint
            needs speeds flux burn-off and tip oxidation and can lift pads. Pick the iron whose window matches the
            work you do most, not the one with the bigger maximum.
          </KeyIdea>
        </div>
      </section>

      <Callout title="Watch the top of each range">
        At 540°C the FX-601 is hot enough to char a wooden bench top and melt cable insulation on contact, and
        the TS101&apos;s Boost takes it to 400°C in seconds. Keep both in a stand with the tip pointing away from
        you, ventilate flux smoke, and never leave the FX-601 plugged in unattended: our sources list no sleep mode
        for it, unlike the TS101&apos;s motion-sensing sleep.
      </Callout>
    </>
  ),
  bottomLine:
    "If your work lives below 240°C some of the time, the TS101 is the only one of these two that can go there, and it shows the number on screen. If it lives above 400°C, only the FX-601 can. For the 240–400°C band in between, choose on readout and sleep (TS101) versus lock key and no adapter (FX-601).",
  faqs: [
    {
      question: "Is 400°C hot enough for lead-free solder?",
      answer:
        "For ordinary electronics, yes. SAC305 lead-free solder melts at roughly 217–220°C, so the TS101's 400°C ceiling leaves plenty of room above it. Where 400°C runs short is thermal mass: thick cable, big lugs and wide ground planes absorb heat quickly. That's the work where the FX-601's 540°C ceiling and fixed 67W supply earn their place.",
    },
    {
      question: "What does the Boost button on the TS101 do?",
      answer:
        "Miniware's listing says one press of Boost raises the tip from 300°C to 400°C within a short time, for a joint that needs extra heat for a moment. It doesn't extend the range: 400°C is still the ceiling. The FX-601 has no equivalent; you turn the dial up and back down by hand.",
    },
    {
      question: "Can the Hakko FX-601 be used with low-temperature solder?",
      answer:
        "Not at low temperature. Its dial starts at 240°C, while bismuth low-melt alloy such as Sn42/Bi58 melts at 138°C. You can still melt it, but the point of low-melt rework is keeping the tip cool to protect nearby parts and pads, and the FX-601 can't do that. The TS101 can be set from 50°C up.",
    },
    {
      question: "Does the TS101 turn itself off when I put it down?",
      answer:
        "It has motion-sensing sleep, so it drops into sleep when it stops moving, and the listing also mentions an overheat warning. The listing doesn't give the sleep delay or temperature. The FX-601 has no sleep mode in our sources, so unplug it whenever you step away from the bench.",
    },
    {
      question: "What comes in the TS101 kit compared with the FX-601 box?",
      answer:
        "The TS101 kit includes a 65W USB-C adapter and a B2 tip, so you can start soldering without buying a charger. The FX-601 is the iron with its mains cord; it takes T19 tips, so add the tip shapes you need. Neither of our sources lists a stand, so plan to buy one for either.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "Hakko FX-601 vs Pinecil V2", href: "/soldering-irons/hakko-fx-601-vs-pinecil-v2" },
    { label: "Pinecil V2 vs TS101", href: "/soldering-irons/pinecil-v2-vs-ts101-soldering-iron" },
    { label: "TS101 vs FNIRSI HS-02A", href: "/soldering-irons/ts101-vs-fnirsi-hs-02a" },
    { label: "Hakko FX-601 vs Q-MING 60W Kit", href: "/soldering-irons/hakko-fx-601-vs-q-ming-60w-kit" },
    { label: "Soldering temperature by metal", href: "/soldering-irons/soldering-iron-temperature-by-metal" },
  ],
};

export default function MiniwareTs101VsHakkoFx601Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
