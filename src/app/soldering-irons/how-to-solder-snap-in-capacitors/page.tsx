import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { pickByName } from "@/lib/catalog";

const description =
  "How to solder snap-in capacitors: discharge safely, desolder the old part, match polarity and ratings, and use a big chisel tip and enough heat for the pins.";

export const metadata = buildMetadata({
  title: "How to Solder Snap-In Capacitors",
  description,
  path: "/soldering-irons/how-to-solder-snap-in-capacitors",
});

const hakko = pickByName("Hakko FX-888DX")!;
const weller = pickByName("Weller WE1010NA")!;
const xtronic = pickByName("X-Tronic 3020-XTS")!;

const link = "text-accent hover:underline";

/**
 * Cross-section of a snap-in capacitor pin in a plated through-hole. The
 * copper pour and ground plane pull heat away from the joint, so a small tip
 * can't raise the pin and barrel to solder temperature at the same time.
 */
function SnapInJointDiagram() {
  return (
    <svg
      viewBox="0 0 320 230"
      className="w-full h-auto"
      role="img"
      aria-label="Cross-section of a snap-in electrolytic capacitor soldered to a circuit board. The capacitor body sits on top of the board with its two stiff pins, about 10 millimeters apart, passing through plated holes. Under the board, a wide chisel soldering tip touches both the pin and the copper pad at once, and solder forms a concave fillet around the pin. Arrows show heat flowing away from the joint into a wide copper pour and an inner ground plane, which is why the joint needs a large tip and a powerful iron. The board's negative side is marked by a shaded half circle that lines up with the stripe on the capacitor."
    >
      {/* capacitor body */}
      <rect x="70" y="14" width="150" height="70" rx="10" className="fill-surface stroke-foreground" strokeWidth="1.8" />
      <rect x="190" y="14" width="30" height="70" className="fill-accent" opacity="0.35" />
      <text x="205" y="54" fontSize="14" fontWeight="700" textAnchor="middle" className="fill-foreground">−</text>
      <text x="128" y="54" fontSize="11" textAnchor="middle" className="fill-foreground">snap-in cap</text>
      {/* pins */}
      <g className="stroke-foreground" strokeWidth="3">
        <line x1="110" y1="84" x2="110" y2="150" />
        <line x1="180" y1="84" x2="180" y2="150" />
      </g>
      {/* board */}
      <rect x="20" y="100" width="280" height="24" className="fill-none stroke-foreground" strokeWidth="1.6" />
      <line x1="20" y1="112" x2="300" y2="112" className="stroke-accent" strokeWidth="2" strokeDasharray="5 3" />
      <line x1="20" y1="124" x2="300" y2="124" className="stroke-accent" strokeWidth="3" />
      {/* fillets */}
      <path d="M96 124 Q110 126 110 146 Q110 126 124 124 Z" className="fill-foreground" opacity="0.6" />
      <path d="M166 124 Q180 126 180 146 Q180 126 194 124 Z" className="fill-foreground" opacity="0.6" />
      {/* chisel tip */}
      <path d="M200 200 L188 152 L198 150 L222 196 Z" className="fill-muted" opacity="0.7" />
      {/* heat arrows */}
      <g className="stroke-accent" strokeWidth="1.6" fill="none">
        <path d="M200 132 H260 M252 128 L260 132 L252 136" />
        <path d="M95 132 H40 M48 128 L40 132 L48 136" />
      </g>
      <g fontSize="10.5" className="fill-foreground">
        <text x="232" y="30">stripe = −</text>
        <text x="232" y="96">board</text>
        <text x="238" y="150" className="fill-accent">heat into copper</text>
        <text x="8" y="150" className="fill-accent">ground plane</text>
        <text x="228" y="196">chisel tip</text>
        <text x="110" y="170" textAnchor="middle">fillet</text>
        <text x="145" y="98" textAnchor="middle">10 mm</text>
      </g>
      <text x="160" y="222" fontSize="10.5" textAnchor="middle" className="fill-muted">
        Tip must heat the pin and the pad together
      </text>
    </svg>
  );
}

export default function HowToSolderSnapInCapacitorsPage() {
  return (
    <HowToShell
      title="How to Solder Snap-In Capacitors"
      description={description}
      path="/soldering-irons/how-to-solder-snap-in-capacitors"
      category="soldering-irons"
      published="2026-11-29"
      intro={
        <>
          To solder a snap-in capacitor, first discharge and remove the old one, then press the new capacitor
          fully into the board with its stripe on the board&apos;s negative marking, and solder each pin with a
          large chisel tip that touches the pin and the pad at the same time, feeding solder until it wets the whole
          pad. The pins are thick and usually sit on wide copper, so a small conical tip on a low-power iron will
          leave dull, cold joints. A temperature-controlled station of 60 W or more, a 3 to 5 mm chisel tip and
          fresh flux make the job straightforward.
        </>
      }
      aside={{
        image: hakko.image,
        alt: "Hakko FX-888DX soldering station",
        caption: (
          <>
            A 100 W station with a wide tip handles snap-in pins. See our{" "}
            <Link href="/soldering-irons/hakko-fx-888dx-vs-yihua-939d-plus" className={link}>
              FX-888DX vs YIHUA 939D+ comparison
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-they-are", label: "What snap-in capacitors are, and why they're hard" },
        { id: "stored-energy", label: "Discharge first: the stored energy" },
        { id: "choosing", label: "Choosing the replacement" },
        { id: "causes", label: "Problems and fixes" },
        { id: "step-discharge", label: "1. Discharge and confirm 0 V" },
        { id: "step-remove", label: "2. Desolder the old capacitor" },
        { id: "step-clear", label: "3. Clear the holes" },
        { id: "step-fit", label: "4. Fit the new capacitor" },
        { id: "step-solder", label: "5. Solder each pin" },
        { id: "step-inspect", label: "6. Inspect and test" },
        { id: "heat", label: "Tip size, temperature and power" },
        { id: "irons", label: "Stations with the power for it" },
      ]}
      faq={[
        {
          q: "What temperature should I use to solder snap-in capacitors?",
          a: "A common starting point is about 350 to 380 °C for leaded solder and 380 to 420 °C for lead-free, with a large chisel tip. If the solder takes more than three or four seconds to flow, the tip is too small or the iron can't keep up. More tip mass usually works better than turning the temperature higher, which burns flux and lifts pads.",
        },
        {
          q: "Do snap-in capacitors have polarity?",
          a: "Yes. Aluminum electrolytic snap-in capacitors are polarized. The negative pin is marked by a stripe of minus signs on the sleeve, and the board usually marks the negative hole with a shaded half circle or a minus sign. Fitting one backward can make it overheat, bulge or vent when power is applied, so check twice before soldering.",
        },
        {
          q: "Can I replace a snap-in capacitor with a higher voltage rating?",
          a: "Generally yes, provided the capacitance, diameter, pin spacing and height still fit and the temperature rating is the same or higher. A higher voltage rating often means a physically larger can. Ripple current rating matters on power supplies too; choose a replacement whose ripple rating is at least as high as the original's.",
        },
        {
          q: "What do the extra pins on some snap-in capacitors do?",
          a: "Some snap-in capacitors have three, four or five pins. The extra ones are usually mechanical pins for a stronger mount and may not connect electrically. Check the replacement's datasheet and the board's hole pattern; if the board has only two holes, you need a two-pin version rather than clipping pins off.",
        },
        {
          q: "Why won't the solder melt on the capacitor pin?",
          a: "The joint is losing heat faster than the tip supplies it. Snap-in pins are thick and the pads often join large copper areas or an inner ground plane. Use a wider chisel tip, add a little fresh solder to the tip to form a heat bridge, and preheat the board with a hot plate or hot air if it has heavy copper.",
        },
      ]}
      next={[
        {
          href: "/soldering-irons/how-to-remove-solder-from-a-plated-through-hole",
          title: "How to Remove Solder From a Plated Through-Hole",
          desc: "Clearing the holes before the new part goes in.",
        },
        {
          href: "/soldering-irons/why-does-my-soldering-iron-fail-on-thick-wires",
          title: "Why Does My Soldering Iron Fail on Thick Wires?",
          desc: "The same heat-sinking problem on wires and lugs.",
        },
        {
          href: "/multimeters/how-to-test-a-capacitor-with-a-multimeter",
          title: "How to Test a Capacitor With a Multimeter",
          desc: "Confirm the old part is bad and the new one is good.",
        },
      ]}
    >
      <section>
        <h2 id="what-they-are" className="text-xl font-semibold mb-3">What snap-in capacitors are, and why they&apos;re hard</h2>
        <p className="text-muted leading-7 mb-4">
          Snap-in capacitors are the large aluminum electrolytic cans you find on power supply primaries, amplifier
          supplies, inverters and motor drives. Instead of thin wire leads, they have short, stiff pins with a kink
          or barb that clicks into the board and holds the can upright before soldering. Most two-pin types use a
          10 mm pin spacing, and diameters commonly run from about 22 mm up to 35 mm or more.
        </p>
        <p className="text-muted leading-7 mb-4">
          Those pins carry large ripple currents, so designers connect them to wide copper pours and often to
          inner planes. Copper is an excellent conductor of heat, and that heat leaves the joint as fast as the
          iron supplies it. A 25 W pencil iron or a fine conical tip can melt solder on the surface without ever
          getting the pin and the plated barrel hot enough for the solder to bond, which is how you end up with a
          grainy ball sitting on the pin.
        </p>
        <Figure caption="Illustrative cross-section. The chisel tip contacts pin and pad together while the copper pour and inner plane draw heat away, so the iron needs real thermal capacity.">
          <SnapInJointDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="stored-energy" className="text-xl font-semibold mb-3">Discharge first: the stored energy</h2>
        <p className="text-muted leading-7 mb-4">
          On a mains power supply, the snap-in capacitor after the bridge rectifier charges to roughly the peak of
          the AC line: 120 V × 1.414 ≈ 170 V DC in North America and 230 V × 1.414 ≈ 325 V DC on 230 V supplies. The
          energy it stores is ½ × C × V². For a 470 µF capacitor at 170 V, that is 0.5 × 0.00047 × 170² ≈ 6.8 J,
          enough for a painful and dangerous shock and to weld a screwdriver tip.
        </p>
        <Figure caption="Stored energy, E = ½CV², for typical snap-in values at their working voltage. Calculated figures, not measurements.">
          <BarChart
            items={[
              { label: "470 µF at 170 V", value: 6.8, display: "6.8 J" },
              { label: "10,000 µF at 50 V (amp)", value: 12.5, display: "12.5 J" },
              { label: "1,000 µF at 170 V", value: 14.5, display: "14.5 J" },
              { label: "330 µF at 325 V", value: 17.4, display: "17.4 J", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Many supplies have a bleeder resistor that drains the capacitor after switch-off, but bleeders fail and
          some designs don&apos;t have one. Always measure before you touch.
        </p>
      </section>

      <Callout title="Safety: lethal charge and hot metal">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            Unplug the equipment and wait, then measure DC volts across the capacitor&apos;s pins. Discharge it
            through a suitable resistor (for example a few kilohms rated at several watts, held with insulated
            clips), never with a screwdriver, and measure again to confirm close to 0 V.
          </li>
          <li>
            Microwave ovens, CRT sets and high-voltage drives are not DIY repairs; take them to a qualified
            technician. If anyone receives a shock and is hurt or unresponsive, call 911.
          </li>
          <li>
            Snap-in pins stay hot for a while after soldering. Ventilate flux fumes and wear eye protection when
            desoldering with a pump.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="choosing" className="text-xl font-semibold mb-3">Choosing the replacement</h2>
        <DataTable
          head={["Rating", "Rule", "Why it matters"]}
          rows={[
            ["Capacitance (µF)", "Same as the original", "Sets ripple and hold-up time; large changes alter how the supply behaves"],
            ["Voltage (V)", "Same or higher", "Below the working voltage, the capacitor fails early or vents"],
            ["Temperature (85 °C / 105 °C)", "Same or higher", "Life roughly doubles for every 10 °C cooler it runs, a common rule of thumb"],
            ["Ripple current", "Same or higher", "Undersized ripple rating overheats the can"],
            ["Diameter, height, pin spacing", "Must fit the board and enclosure", "Snap-in pins won't bend to a different hole pattern"],
            ["Number of pins", "Match the board's holes", "Extra pins are often mechanical; don't clip them to make a part fit"],
          ]}
        />
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Problems and fixes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Solder stays grainy and won't flow onto the pad", "Tip too small or iron can't keep up", "Joint takes over 4 s to melt", "Wider chisel tip, more power, fresh flux"],
            ["Old capacitor won't come out", "Solder left in the barrel on one pin", "Look through the holes against a light", "Add fresh solder, then desolder with a pump or braid"],
            ["Pad lifted from the board", "Overheating or levering the cap while solder was solid", "Pad moves with the pin", "Repair with a jumper wire; next time heat longer, lever less"],
            ["New cap won't snap in", "Holes still part-filled", "Holes look blocked", "Clear each hole fully first"],
            ["Cap bulges or vents at power-on", "Reversed polarity or low voltage rating", "Check stripe against the board marking", "Power off at once; replace with a correctly fitted part"],
            ["Supply still hums or fails", "The capacitor wasn't the only fault", "Measure other components", "Diagnose further or take it to a technician"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="step-discharge">Discharge and confirm 0 V</StepHeading>
        <p className="text-muted leading-7">
          Unplug the device, open it and locate the capacitor. Set your multimeter to DC volts and measure across the
          two pins from the solder side. If the reading is more than a few volts, discharge through a resistor as in
          the safety box, then measure again. Write down the capacitor&apos;s ratings and photograph its orientation
          before you remove it.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="step-remove">Desolder the old capacitor</StepHeading>
        <p className="text-muted leading-7">
          Add a little fresh leaded solder to each old joint; it lowers the melting point of lead-free factory solder
          and improves heat transfer. With the big chisel tip, heat one pin until the whole joint is liquid and remove
          it with a desoldering pump or braid. Repeat on the other pin. If the barb still holds, heat each pin in turn
          while rocking the can gently; never pull hard on a pin that isn&apos;t molten.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="step-clear">Clear the holes</StepHeading>
        <p className="text-muted leading-7">
          Both holes must be open before the new pins go in. Heat the pad from one side and pump from the other, or
          use braid with flux. Our guide to{" "}
          <Link href="/soldering-irons/how-to-remove-solder-from-a-plated-through-hole" className={link}>
            removing solder from a plated through-hole
          </Link>{" "}
          has the details. Clean the area with isopropyl alcohol so you can see the pads clearly.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="step-fit">Fit the new capacitor</StepHeading>
        <p className="text-muted leading-7">
          Find the stripe of minus signs on the new can and the negative marking on the board, usually a shaded half
          circle. Line them up and press the capacitor straight down until the barbs click and the base sits flat on
          the board. A can that sits crooked puts strain on the joints every time the device is moved.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="step-solder">Solder each pin</StepHeading>
        <p className="text-muted leading-7">
          Add flux to the pad. Place the chisel tip so its flat face touches the pin and the pad together, feed a
          little solder into the gap between tip and pin to make a heat bridge, then feed solder onto the pad, not the
          tip, until it flows around the pin and into the hole. Two to four seconds per joint is typical with
          enough heat. Remove the solder first, then the iron, and let the joint cool undisturbed.
        </p>
      </section>

      <section>
        <StepHeading n={6} id="step-inspect">Inspect and test</StepHeading>
        <p className="text-muted leading-7">
          A good joint is smooth and concave, covers the whole pad and shows solder bonded to the pin. A ball sitting
          on the pin or a dull, grainy surface is a cold joint; reflow it with more heat, as described in{" "}
          <Link href="/soldering-irons/how-to-fix-a-cold-solder-joint-on-a-circuit-board" className={link}>
            how to fix a cold solder joint
          </Link>
          . Clean flux, double-check polarity and close the device before testing it.
        </p>
      </section>

      <section>
        <h2 id="heat" className="text-xl font-semibold mb-3">Tip size, temperature and power</h2>
        <p className="text-muted leading-7 mb-4">
          Heat delivery depends on tip contact area and the iron&apos;s ability to recover, more than on the number
          on the dial. A 3 to 5 mm chisel tip touches the pin and pad over a wide face. A temperature-controlled
          station senses the drop when the tip meets cold copper and pushes more power in, which is why a 60 W or
          larger station copes where a basic unregulated pencil iron stalls. Read{" "}
          <Link href="/soldering-irons/what-wattage-soldering-iron-do-i-need" className={link}>
            what wattage soldering iron you need
          </Link>{" "}
          and our guide to{" "}
          <Link href="/soldering-irons/soldering-iron-tip-types" className={link}>
            soldering iron tip types
          </Link>{" "}
          for more.
        </p>
        <DataTable
          head={["Setup", "Result on a snap-in pin"]}
          rows={[
            ["Fine conical tip, any power", "Melts the surface only; cold joint likely"],
            ["Small chisel (1.6–2 mm), 40 W class", "Works on light pads; slow on heavy copper"],
            ["3–5 mm chisel, 60 W+ regulated station", "Flows in a few seconds on most boards"],
            ["Above plus board preheat", "Best for heavy ground planes and multilayer boards"],
          ]}
        />
      </section>

      <KeyIdea title="What makes it work">
        Discharge and measure first. Then the whole job is about heat: a wide tip touching pin and pad together, a
        station with enough power to recover, fresh flux and a little solder as a heat bridge. Get polarity right
        before the first joint, not after.
      </KeyIdea>

      <section id="irons">
        <h2 className="text-xl font-semibold mb-3">Stations with the power for it</h2>
        <ProductStrip
          title="Soldering stations for heavy through-hole joints"
          items={[
            {
              name: "Hakko FX-888DX",
              image: hakko.image,
              alt: "Hakko FX-888DX soldering station",
              href: "/soldering-irons/hakko-fx-888dx-vs-yihua-939d-plus",
              note: "100 W station driving a 65 W iron, 50–480 °C, with a wide range of T18 chisel tips.",
            },
            {
              name: "Weller WE1010NA",
              image: weller.image,
              alt: "Weller WE1010NA soldering station",
              href: "/soldering-irons/weller-we1010na-review",
              note: "85 W station with a 70 W iron, 100–450 °C, ESD safe, for a dedicated repair bench.",
            },
            {
              name: "X-Tronic 3020-XTS",
              image: xtronic.image,
              alt: "X-Tronic 3020-XTS soldering station",
              href: "/soldering-irons/best-soldering-irons",
              note: "75 W PID station (60 W iron), 200–480 °C, with a 3-year warranty at a lower price.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
