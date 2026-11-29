// Specs per this project's own already-verified Pick data in ../best-soldering-irons/page.tsx
// (FNIRSI HS-02A: fnirsi.com HS-02 page + Amazon listing B0DBLMH1HS; Hakko FX-601: hakkousa.com
// FX-601 page, US model FX601-02, Amazon listing B00FZPSX3G). No new external research performed
// for this comparison; all facts below are restated from those already-sourced Pick entries.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/fnirsi-hs-02a-vs-hakko-fx-601";

export const metadata = buildMetadata({
  title: "FNIRSI HS-02A vs Hakko FX-601",
  description:
    "FNIRSI HS-02A vs Hakko FX-601: a USB-C smart iron with a color screen against a mains-powered dial iron reaching 540°C. Specs and which fits your bench.",
  image: picks.find((p) => p.name === "FNIRSI HS-02A")!.image,
  path: "/soldering-irons/fnirsi-hs-02a-vs-hakko-fx-601",
});

const link = "text-accent hover:underline";

/**
 * Temperature range overlap: FX-601 covers 240-540C with no display, HS-02A covers 100-450C with a
 * digital screen. Shows the shared middle band, plus the low end only HS-02A reaches and the high
 * end only the FX-601 reaches.
 */
function TempRangeDiagram() {
  const W = 340;
  const scaleMin = 80;
  const scaleMax = 560;
  const x = (c: number) => 20 + ((c - scaleMin) / (scaleMax - scaleMin)) * (W - 40);
  return (
    <svg
      viewBox={`0 0 ${W} 150`}
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: FNIRSI HS-02A covers 100 to 450 degrees C, Hakko FX-601 covers 240 to 540 degrees C; both overlap between 240 and 450 degrees C"
    >
      <text x={W / 2} y="14" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-foreground">
        Temperature range (°C)
      </text>
      <text x="20" y="40" fontSize="9.5" className="fill-foreground">FNIRSI HS-02A</text>
      <rect x={x(100)} y="46" width={x(450) - x(100)} height="16" rx="4" className="fill-accent/40" />
      <text x={x(100) - 2} y="44" fontSize="8" textAnchor="end" className="fill-muted">100°</text>
      <text x={x(450) + 2} y="44" fontSize="8" className="fill-muted">450°</text>

      <text x="20" y="84" fontSize="9.5" className="fill-foreground">Hakko FX-601</text>
      <rect x={x(240)} y="90" width={x(540) - x(240)} height="16" rx="4" className="fill-accent" />
      <text x={x(240) - 2} y="88" fontSize="8" textAnchor="end" className="fill-white">240°</text>
      <text x={x(540) + 2} y="88" fontSize="8" className="fill-muted">540°</text>

      <line x1={x(240)} x2={x(240)} y1="40" y2="112" strokeDasharray="2,2" className="stroke-border" strokeWidth="1" />
      <line x1={x(450)} x2={x(450)} y1="40" y2="112" strokeDasharray="2,2" className="stroke-border" strokeWidth="1" />
      <text x={(x(240) + x(450)) / 2} y="128" fontSize="8.5" textAnchor="middle" className="fill-muted">
        Shared range: 240–450°C
      </text>
      <text x="20" y="144" fontSize="8" className="fill-muted">Below 240°C: HS-02A only. Above 450°C: FX-601 only.</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "FNIRSI HS-02A vs Hakko FX-601",
  path,
  published: "2026-11-29",
  intro:
    "These two solve soldering heat in opposite ways. The HS-02A is a USB-C powered pen iron with a color screen, three presets and a stated 100W ceiling. The FX-601 is a mains-powered iron with no station and no display at all — just a 240–540°C dial built into the handle, with a lock key to stop it being knocked. One needs a USB-C PD or QC charger; the other plugs straight into the wall.",
  a: {
    pick: picks.find((p) => p.name === "FNIRSI HS-02A")!,
    imageAlt: "FNIRSI HS-02A portable smart soldering iron with color screen",
    chooseIf: [
      "You want an exact digital temperature readout instead of a dial",
      "You need to work below 240°C, down to the HS-02A's 100°C floor",
      "You already carry a USB-C PD or QC charger for other devices",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Hakko FX-601")!,
    imageAlt: "Hakko FX-601 soldering iron with temperature dial on the handle",
    chooseIf: [
      "You want to plug into a wall outlet with no charger or adapter to carry",
      "You need to reach above 450°C, up to the FX-601's 540°C ceiling",
      "You're working heavy wire, terminals or stained glass rather than fine electronics",
    ],
  },
  extraSpecs: [
    { label: "Power source", a: "USB-C PD/QC 9–20V (needs a charger)", b: "120V mains (plugs into a wall outlet)" },
    { label: "Stated power", a: "Up to 100W", b: "67W" },
    { label: "Temperature range", a: "100–450°C", b: "240–540°C (dial on handle)" },
    { label: "Display", a: "0.96\" color screen", b: "None — dial only, no digital readout" },
    { label: "Presets / lock", a: "3 presets, child lock", b: "Lock key to fix the dial setting" },
    { label: "Weight", a: "61g (iron only)", b: "Not stated by Hakko" },
    { label: "Included kit", a: "6 tips, 100W charger, mini stand", b: "Iron only; no station or stand stated" },
  ],
  differences: [
    "The HS-02A shows an exact digital temperature on its color screen; the FX-601 has no display at all, just a 240–540°C dial on the handle.",
    "The FX-601 reaches 540°C against the HS-02A's 450°C ceiling, but the HS-02A goes down to 100°C against the FX-601's 240°C floor — they share only the 240–450°C middle band.",
    "The HS-02A needs a USB-C PD or QC charger to run at all; the FX-601 plugs straight into a 120V wall outlet with no separate charger.",
    "The FX-601 has a ceramic heater with its own sensor built into the handle (closed-loop control) but no digital presets; the HS-02A stores three presets plus calibration and a child lock.",
    "The HS-02A's kit includes six tips, a 100W charger and a mini stand; Hakko's FX-601 Pick doesn't list a stand or kit contents beyond the iron.",
    "Hakko warns of counterfeit units sold by third parties for the FX-601; the HS-02A is sold through FNIRSI's own kit listing.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Stated power and temperature range compared</h2>
        <p className="text-muted leading-7 mb-4">
          The HS-02A&apos;s 100W stated ceiling is actually higher than the FX-601&apos;s 67W, even though the FX-601 reaches
          a hotter maximum temperature. That&apos;s because the FX-601&apos;s ceramic heater and closed-loop handle design
          reach 540°C efficiently at lower wattage, while the HS-02A&apos;s extra headroom goes toward faster recovery
          on a USB-C supply rather than a higher top temperature.
        </p>
        <Figure caption={<>Stated maximum power: HS-02A rates higher despite reaching a lower top temperature.</>}>
          <BarChart
            items={[
              { label: "FNIRSI HS-02A", value: 100, display: "Up to 100W", highlight: true },
              { label: "Hakko FX-601", value: 67, display: "67W (120V)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Where the two ranges actually land matters more day to day than the wattage number. The HS-02A&apos;s
          100–450°C band suits most electronics work and lower-temperature solders; the FX-601&apos;s 240–540°C band
          skips the low end entirely but reaches 90°C hotter at the top, useful for heavy-gauge wire, large
          terminals and stained-glass work that a 450°C ceiling can&apos;t match.
        </p>
        <Figure caption={<>Where the HS-02A and FX-601 temperature ranges overlap, and where only one reaches.</>}>
          <TempRangeDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Digital screen vs a dial with no display</h2>
        <p className="text-muted leading-7 mb-4">
          The HS-02A&apos;s 0.96-inch color screen shows the exact set temperature, so there&apos;s no guessing where the
          dial sits. It also stores three presets and supports calibration, so returning to a known setting is one
          button press. The FX-601 has none of this: you set its 240–540°C range on an analog dial built into the
          handle, with no number displayed and no memory of a previous setting beyond where you physically leave
          the dial.
        </p>
        <div className="mt-4">
          <KeyIdea title="The FX-601&apos;s lock key solves a different problem than the HS-02A&apos;s child lock">
            The FX-601&apos;s lock key stops the dial from being bumped out of position once you&apos;ve set it — a
            mechanical safeguard for a tool with no screen to warn you the setting changed. The HS-02A&apos;s child lock
            is a software feature that disables the buttons entirely. Both protect against an unwanted change, but
            the FX-601&apos;s is about preserving a physical setting, not restricting access. See our{" "}
            <Link href="/soldering-irons/how-to-tin-a-soldering-iron-tip" className={link}>
              how to tin a soldering iron tip
            </Link>{" "}
            guide for the first thing to do with either iron out of the box.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Fine electronics, SMD-adjacent work", "FNIRSI HS-02A", "100°C floor and digital presets suit lower, repeatable settings"],
            ["Heavy wire, terminals, stained glass", "Hakko FX-601", "540°C ceiling and 67W closed-loop heater handle bigger joints"],
            ["No charger to carry, straight to a wall outlet", "Hakko FX-601", "120V mains power, no USB-C adapter needed"],
            ["Exact, repeatable temperature settings", "FNIRSI HS-02A", "Digital screen plus three stored presets"],
            ["Buying from an authorized seller with less counterfeit risk", "FNIRSI HS-02A", "Sold as FNIRSI&apos;s own kit listing"],
            ["A tool that needs no external power source once plugged in", "Hakko FX-601", "Runs on 120V mains, no battery or charger to manage"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want a portable iron closer in spirit to the HS-02A but with wider tip availability, see{" "}
          <Link href="/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" className={link}>
            FNIRSI HS-02A vs Pinecil V2
          </Link>
          , or compare the FX-601 against the same Pinecil in{" "}
          <Link href="/soldering-irons/hakko-fx-601-vs-pinecil-v2" className={link}>
            Hakko FX-601 vs Pinecil V2
          </Link>
          .
        </p>
        <Callout title="Buy the FX-601 from an authorized seller">
          Hakko&apos;s own listing warns that counterfeit FX-601 units circulate among third-party Amazon sellers.
          Check the seller before buying, and let either iron&apos;s tip cool on its stand before storing it — both
          reach temperatures well above what skin can safely touch.
        </Callout>
      </section>
    </>
  ),
  bottomLine:
    "Pick the FNIRSI HS-02A if you want a digital temperature readout, presets, and a lower floor for fine electronics, and don't mind needing a USB-C charger. Pick the Hakko FX-601 if you'd rather plug straight into a wall outlet with no charger, and need the extra reach up to 540°C for heavier work.",
  faqs: [
    {
      question: "Does the Hakko FX-601 have a digital display?",
      answer:
        "No. The FX-601 sets temperature with an analog dial built into the handle and has no screen at all. The FNIRSI HS-02A, by contrast, shows the exact set temperature on a 0.96-inch color screen and stores three presets.",
    },
    {
      question: "Which iron reaches a higher temperature?",
      answer:
        "The Hakko FX-601, up to 540°C against the HS-02A's 450°C ceiling. The two overlap between 240°C and 450°C; below 240°C only the HS-02A reaches, and above 450°C only the FX-601 does.",
    },
    {
      question: "Does the FNIRSI HS-02A need a special charger?",
      answer:
        "It needs a USB-C PD or QC power source at 9–20V; FNIRSI's kit includes a 100W charger that covers this. The Hakko FX-601 needs no charger at all since it plugs directly into a 120V wall outlet.",
    },
    {
      question: "Is the Hakko FX-601 real risk of counterfeits?",
      answer:
        "Per Hakko's own guidance noted on the Pick, yes — the FX-601 is sold by third parties on Amazon and Hakko warns that counterfeit units exist. Buying from an authorized or clearly Hakko-branded listing reduces this risk.",
    },
    {
      question: "Which is better for everyday electronics repair?",
      answer:
        "The FNIRSI HS-02A, for most electronics work — its 100°C floor, digital presets and color screen suit repeatable, lower-temperature settings better than the FX-601's 240°C minimum and dial-only control. The FX-601 is a better fit once your work moves to heavier wire or terminals above 450°C.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "FNIRSI HS-02A vs Pinecil V2", href: "/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" },
    { label: "Hakko FX-601 vs Pinecil V2", href: "/soldering-irons/hakko-fx-601-vs-pinecil-v2" },
    { label: "How to tin a soldering iron tip", href: "/soldering-irons/how-to-tin-a-soldering-iron-tip" },
    { label: "Soldering iron vs soldering station", href: "/soldering-irons/soldering-iron-vs-soldering-station" },
  ],
};

export default function FnirsiHs02aVsHakkoFx601Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
