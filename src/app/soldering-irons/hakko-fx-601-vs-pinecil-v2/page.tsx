// Specs per this project's own already-verified Pick data in
// src/app/soldering-irons/best-soldering-irons/page.tsx (Hakko FX-601: hakkousa.com FX-601 page,
// US model FX601-02: 67W/120V, 240–540°C dial on the handle, ceramic heater with sensor, lock key, T19 tips, 68 g;
// Pinecil V2: pine64.org Pinecil specifications: 12–24V, 88W at 24V, ~60W from 20V USB-C PD, ~12 s heat-up, no stand by default).
// Extra Pinecil V2 details per https://pine64.org/documentation/Pinecil/Further_information/Specifications/ as cited on
// pinecil-v2-vs-ts101-soldering-iron and pinecil-v2-review: USB-C PD 12–20V 3A and QC 3.0 12–20V 3A; DC5525 barrel
// 12–24V, 3A minimum (a DC5521 plug breaks the connector); one power port at a time; ST-B2 short tip; 155 mm long with
// tip; 28 g with tip; 0.69" 96 × 16 OLED; IronOS firmware. Pine64 publishes no temperature range.
// Element resistance and the 12V wattage below are derived with P = V^2 / R from the 88W-at-24V rating and labeled
// approximate; they are arithmetic, not measurements. Supply ceilings are V × A for the supply.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-soldering-irons/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/soldering-irons/hakko-fx-601-vs-pinecil-v2";
const link = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "Hakko FX-601 vs Pinecil V2",
  description:
    "Hakko FX-601 vs Pinecil V2: a 67W iron that plugs into any 120V outlet against a 28 g USB-C iron whose power depends on your charger. Supply math and verdict.",
  image: picks.find((p) => p.name === "Hakko FX-601")!.image,
  path: "/soldering-irons/hakko-fx-601-vs-pinecil-v2",
});

const comparison: ProductComparisonContent = {
  category: "soldering-irons",
  heading: "Hakko FX-601 vs Pinecil V2",
  path,
  published: "2026-11-29",
  updated: "2026-12-11",
  intro:
    "Buy the Hakko FX-601 if your soldering happens near a 120V outlet and includes heavy wire or terminals: it gets a fixed 67W from the wall and its dial reaches 540°C. Buy the Pinecil V2 if the iron has to travel, because at 28 g it runs from a USB-C PD charger, a power bank or a 12–24V DC source. The catch is that its real wattage depends on the supply you bring.",
  a: {
    pick: picks.find((p) => p.name === "Hakko FX-601")!,
    imageAlt: "Hakko FX-601 soldering iron, front view",
    chooseIf: [
      "Your bench has a 120V outlet and you never solder away from it",
      "You join 10–14 AWG battery leads, lugs or stained-glass came, where the 540°C ceiling helps",
      "You share the iron and want the lock key to hold the dial where you set it",
      "You don't want to buy or carry a separate 60W-class PD charger",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "Pinecil V2")!,
    imageAlt: "Pinecil V2 USB-C soldering iron, front view",
    chooseIf: [
      "You fix things in a van, a boat or a customer's garage with no outlet nearby",
      "You already own a 20V/3A USB-C PD laptop charger or power bank",
      "You want a set number on the OLED rather than a dial position",
      "Weight matters: 28 g with tip against the FX-601's 68 g",
    ],
  },
  extraSpecs: [
    { label: "Power", a: "67W (120V, mains)", b: "Up to 88W at 24V DC; about 60W from 20V USB-C PD" },
    { label: "Accepted inputs", a: "120V wall outlet only (US model FX601-02)", b: "USB-C PD or QC 3.0 at 12–20V 3A; DC5525 barrel 12–24V, 3A minimum" },
    { label: "Heat-up time", a: "Not stated by Hakko", b: "About 12 seconds (with a 20V+ supply)" },
    { label: "Temperature control", a: "Dial on handle, closed-loop, 240–540°C, lock key", b: "OLED digital display; range not published by Pine64" },
    { label: "Weight", a: "68 g", b: "28 g with tip" },
    { label: "Length", a: "Not stated", b: "155 mm with tip" },
    { label: "Tips", a: "Hakko T19", b: "ST-B2 short tip fitted" },
    { label: "Stand", a: "Not stated in our sources", b: "Not included by default" },
  ],
  differences: [
    "Power source: the FX-601 needs a 120V outlet and nothing else; the Pinecil V2 needs a 12–20V USB-C PD or QC 3.0 source at 3A, or a 12–24V DC barrel supply.",
    "Wattage: the FX-601 is a fixed 67W; the Pinecil V2 is rated 88W only at 24V and about 60W from a 20V USB-C PD charger.",
    "Temperature: the FX-601's dial runs 240–540°C; Pine64 publishes no temperature range for the Pinecil V2.",
    "Mass: the Pinecil V2 weighs 28 g with its tip, less than half the FX-601's 68 g.",
    "Readout: the Pinecil V2 shows its setting on a 0.69-inch OLED; the FX-601 has no display, just a dial with a lock key.",
    "Heat-up: about 12 seconds for the Pinecil V2 on a 20V+ supply; Hakko states no heat-up time for the FX-601.",
    "Tips: T19 for the FX-601, an ST-B2 short tip on the Pinecil V2. Neither fits the other.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">The supply sets the Pinecil&apos;s wattage; the FX-601 has no such variable</h2>
        <p className="text-muted leading-7 mb-4">
          A resistive heater&apos;s power follows P = V² / R. Pine64 rates the Pinecil V2 at 88W from 24V, which
          puts its heating element at roughly 24² / 88 ≈ 6.5 Ω. Feed that same element less voltage and the power
          falls with the square: about 61W at 20V, which matches the roughly 60W the Pick quotes for a 20V PD
          charger, and only about 22W at 12V. These are approximate figures worked from the rating, not
          measurements.
        </p>
        <Figure caption={<>Heater power by supply voltage. Pinecil V2 values at 12V and 20V are approximate, derived from its 88W-at-24V rating.</>}>
          <BarChart
            items={[
              { label: "Hakko FX-601 (120V outlet)", value: 67, display: "67W, fixed", highlight: true },
              { label: "Pinecil V2 on 24V DC", value: 88, display: "88W (rated)" },
              { label: "Pinecil V2 on 20V PD", value: 61, display: "≈60W" },
              { label: "Pinecil V2 on 12V", value: 22, display: "≈22W (derived)" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The FX-601 skips all of this. Any working 120V receptacle gives it the same 67W, which works out to a
          modest 67 / 120 ≈ 0.56 A of line current. The trade is that it can&apos;t run from anything else: the
          model we link is Hakko&apos;s US version, FX601-02, so 230V outlets and 12V batteries are both out unless
          you add an inverter or converter sized well above 67W.
        </p>
        <div className="mt-4">
          <KeyIdea title="Check the charger before you blame the iron">
            Pine64 lists USB-C PD and QC 3.0 inputs at 12–20V and 3A. A charger or power bank that only offers 5V
            or 9V profiles falls outside that window, and a 12V-only source leaves the Pinecil near the low end of
            the chart above. If a Pinecil feels sluggish, read the charger&apos;s label for a 20V/3A (60W) profile
            first; our guide on a{" "}
            <Link href="/multimeters/usb-c-charger-not-delivering-full-power" className={link}>
              USB-C charger not delivering full power
            </Link>{" "}
            walks through the checks.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Joining 12 AWG leads to a battery lug on the bench</h3>
        <p className="text-muted leading-7 mb-4">
          A thick copper lead and a brass lug pull heat away from the tip as fast as it arrives. Solder has to
          reach its melting point across the whole joint, about 183°C for Sn63/Pb37 and roughly 217–220°C for
          lead-free SAC305, so the tip is normally run well above that. The FX-601 lets you dial anywhere up to
          540°C and always has its full 67W behind it. A Pinecil V2 on a 20V charger has a similar wattage on
          paper, but Pine64 publishes no maximum temperature and its fitted tip is a short ST-B2, so there&apos;s no
          published figure to plan a heavy joint around. This one goes to the Hakko. For more on why fat wire
          defeats small irons, see{" "}
          <Link href="/soldering-irons/why-does-my-soldering-iron-fail-on-thick-wires" className={link}>
            why a soldering iron fails on thick wires
          </Link>
          .
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Repairing a trailer-light wire from a 12V vehicle battery</h3>
        <p className="text-muted leading-7 mb-4">
          With no outlet, the FX-601 is out of the running. The Pinecil V2 accepts 12–24V on its DC5525 barrel,
          so a fused lead from the battery will run it, but at 12V the arithmetic above gives roughly 22W, enough
          for a small splice and slow on anything bigger. Two ways to do better: carry a USB-C PD power bank with
          a 20V/3A output, which brings it back to about 60W, or run it from a 24V system where one exists. Use a
          DC5525 plug; Pine64 warns that a DC5521 plug breaks the connector, and only one power port may be
          connected at a time.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. Packing a repair kit for a flight or a site visit</h3>
        <p className="text-muted leading-7 mb-4">
          Here the numbers are size and what else you must bring. The Pinecil V2 is 155 mm long with its tip and
          weighs 28 g, and it can share the 60W-class USB-C charger you already carry for a laptop. The FX-601 is
          68 g and needs a 120V outlet at the destination. Pack a stand for either: the Pinecil doesn&apos;t
          include one by default, and our sources don&apos;t list one with the FX-601.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Situation", "Better fit", "Deciding spec"]}
          rows={[
            ["Garage bench, heavy battery and speaker leads", "Hakko FX-601", "540°C dial and 67W from any 120V outlet"],
            ["Van, boat or roadside repair on a 12–24V system", "Pinecil V2", "DC5525 input accepts 12–24V; the FX-601 needs mains"],
            ["You own a 20V/3A USB-C laptop charger", "Pinecil V2", "That charger gives it about 60W, close to the FX-601"],
            ["Only 5V/9V phone chargers in the house", "Hakko FX-601", "The Pinecil's PD window starts at 12V"],
            ["Stained-glass came and big lugs", "Hakko FX-601", "Published 540°C ceiling; no Pinecil range published"],
            ["Shared bench where settings get changed", "Hakko FX-601", "Lock key holds the dial position"],
            ["Lightest possible kit", "Pinecil V2", "28 g with tip vs 68 g"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If the Pinecil&apos;s format appeals but you want a different take on USB-C, compare it with{" "}
          <Link href="/soldering-irons/pinecil-v2-vs-ts101-soldering-iron" className={link}>
            the Miniware TS101
          </Link>{" "}
          or the 100W{" "}
          <Link href="/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" className={link}>
            FNIRSI HS-02A
          </Link>
          . If what you really want is a fixed bench with a display, the{" "}
          <Link href="/soldering-irons/pinecil-v2-vs-hakko-fx-888dx" className={link}>
            Pinecil V2 vs Hakko FX-888DX
          </Link>{" "}
          comparison covers the station route. The FX-601 has its own temperature-window comparison against{" "}
          <Link href="/soldering-irons/miniware-ts101-vs-hakko-fx-601" className={link}>
            the Miniware TS101
          </Link>
          .
        </p>
      </section>

      <Callout title="Battery-powered and mains-powered heat both need a safe rest">
        Running an iron from a vehicle battery adds a hazard a wall outlet doesn&apos;t: a shorted lead on a lead-acid
        battery can deliver hundreds of amps, so put an inline fuse close to the battery terminal and keep the
        clips apart. Either tip, the FX-601&apos;s at up to 540°C or a Pinecil on a 20V supply, will burn skin and
        scorch a car seat instantly. Rest it in a stand, unplug it when you walk away and let it cool before it
        goes back in a bag.
      </Callout>
    </>
  ),
  bottomLine:
    "The FX-601 is the simpler buy for a fixed bench with a 120V outlet and heavy joints: full 67W every time, a 540°C dial and a lock key. The Pinecil V2 wins anywhere without an outlet, but budget for a 20V/3A USB-C PD supply, because on 12V it drops to roughly a third of that power.",
  faqs: [
    {
      question: "Can I run the Pinecil V2 straight from a 12V car battery?",
      answer:
        "Yes, through its DC5525 barrel input, which Pine64 rates for 12–24V at 3A or more. Expect a slow iron, though: working from the 88W-at-24V rating, a 12V supply gives roughly 22W. Fit an inline fuse near the battery, use a DC5525 plug rather than a DC5521, and consider a 20V PD power bank for anything thicker than small hookup wire.",
    },
    {
      question: "What charger do I need for the Pinecil V2?",
      answer:
        "One that offers a 20V/3A (60W) USB-C PD profile, such as many laptop chargers, gets you the roughly 60W the Pick quotes. Pine64 lists PD and QC 3.0 inputs from 12V to 20V. Phone chargers limited to 5V or 9V fall below that window, and 88W needs a 24V barrel supply instead of USB-C.",
    },
    {
      question: "Can I use the Hakko FX-601 outside the US?",
      answer:
        "Not the version we link. It's Hakko's US model, FX601-02, rated for 120V. Plugging it into a 230V outlet would be unsafe, and it can't run from DC at all. Anyone on a 230V supply needs an iron rated for their mains, and should buy from a trusted seller, since Hakko warns that counterfeit FX-601 units are sold through third parties.",
    },
    {
      question: "How much lighter is the Pinecil V2 than the Hakko FX-601?",
      answer:
        "Pine64 lists 28 g with the tip fitted; Hakko lists 68 g for the FX-601, so the Pinecil weighs about 40% as much. The FX-601 also trails a mains cord, while the Pinecil's USB-C cable can be as light as you choose. Whether that matters depends on how long you hold the iron; for short field fixes the bigger difference is the power source.",
    },
    {
      question: "Does either iron include a stand?",
      answer:
        "The Pinecil V2 Pick notes that no stand is included by default, so budget for one. Our Hakko source doesn't list a stand with the FX-601 either. A stationless iron without a stand ends up lying on the bench, which is how cords get melted, so treat a stand as part of the purchase for both.",
    },
  ],
  roundup: { label: "See the full soldering iron roundup", href: "/soldering-irons/best-soldering-irons" },
  related: [
    { label: "Pinecil V2 review", href: "/soldering-irons/pinecil-v2-review" },
    { label: "Miniware TS101 vs Hakko FX-601", href: "/soldering-irons/miniware-ts101-vs-hakko-fx-601" },
    { label: "FNIRSI HS-02A vs Pinecil V2", href: "/soldering-irons/fnirsi-hs-02a-vs-pinecil-v2" },
    { label: "Pinecil V2 vs Hakko FX-888DX", href: "/soldering-irons/pinecil-v2-vs-hakko-fx-888dx" },
    { label: "What wattage soldering iron do I need?", href: "/soldering-irons/what-wattage-soldering-iron-do-i-need" },
  ],
};

export default function HakkoFx601VsPinecilV2Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="soldering-irons" current={path} />
    </>
  );
}
