import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const all = getAllPicks("multimeters");
const fluke115 = all.find((p) => p.name === "Fluke 115")!;
const kaiweets = all.find((p) => p.name === "KAIWEETS KM200s")!;
const astro = all.find((p) => p.name === "AstroAI DM6000AR")!;

const description =
  "How to test a headlight bulb with a multimeter: ohms test for halogen filaments, H4 dual-filament pins, socket voltage and ground checks, and HID or LED limits.";

export const metadata = buildMetadata({
  title: "How to Test a Headlight Bulb With a Multimeter",
  description,
  path: "/multimeters/how-to-test-a-headlight-bulb-with-a-multimeter",
  image: astro.image,
});

const link = "text-accent hover:underline";

/** H4 / 9003 dual-filament bulb: three pins, high and low filaments sharing a common ground. */
function DualFilamentDiagram() {
  return (
    <svg
      viewBox="0 0 300 220"
      className="w-full h-auto"
      role="img"
      aria-label="Pinout of a dual-filament H4 halogen headlight bulb. Three pins: high beam, low beam and a common ground. The high-beam filament connects between the high pin and ground, the low-beam filament between the low pin and ground. Measuring high to ground and low to ground each shows a low resistance on a good bulb; either reading OL means that filament has burned out."
    >
      <rect x="60" y="14" width="180" height="96" rx="40" className="fill-accent/10 stroke-accent" strokeWidth="1.6" />
      {/* low filament: LO pin to shared node */}
      <path d="M90 150 V70 H104 q6 -12 12 0 q6 12 12 0 q6 -12 12 0 H150" className="stroke-accent" strokeWidth="2" fill="none" />
      {/* high filament: HI pin to shared node */}
      <path d="M210 150 V44 H196 q-6 -12 -12 0 q-6 12 -12 0 q-6 -12 -12 0 H150" className="stroke-foreground" strokeWidth="2" fill="none" />
      {/* shared ground */}
      <path d="M150 44 V150" className="stroke-muted" strokeWidth="2" />
      <circle cx="150" cy="44" r="3" className="fill-muted" />
      <circle cx="150" cy="70" r="3" className="fill-muted" />
      <text x="116" y="92" fontSize="12" textAnchor="middle" className="fill-accent">low beam</text>
      <text x="184" y="30" fontSize="12" textAnchor="middle" className="fill-foreground">high beam</text>
      <rect x="80" y="150" width="20" height="24" rx="2" className="fill-surface stroke-accent" strokeWidth="1.6" />
      <rect x="140" y="150" width="20" height="24" rx="2" className="fill-surface stroke-muted" strokeWidth="1.6" />
      <rect x="200" y="150" width="20" height="24" rx="2" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="90" y="192" fontSize="12" textAnchor="middle" className="fill-accent">LO</text>
      <text x="150" y="192" fontSize="12" textAnchor="middle" className="fill-muted">GND</text>
      <text x="210" y="192" fontSize="12" textAnchor="middle" className="fill-foreground">HI</text>
      <text x="150" y="212" fontSize="12" textAnchor="middle" className="fill-muted">GND–LO and GND–HI: low Ω</text>
    </svg>
  );
}

export default function HowToTestAHeadlightBulbWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Headlight Bulb With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-a-headlight-bulb-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To test a halogen headlight bulb with a multimeter, remove it, set the meter to its lowest ohms range and
          measure across the bulb&apos;s terminals: a good filament reads a very low resistance, typically well under
          1 Ω, while a burned-out filament reads OL. If the bulb tests good but the headlight still doesn&apos;t light,
          the problem is in the socket, fuse, relay or ground, which you check by measuring voltage at the connector
          with the lights on. HID and LED headlight bulbs contain electronics, so an ohms test won&apos;t tell you much
          about them. This guide covers both checks, dual-filament bulbs, and how to tell a failing bulb from a dim lens.
        </>
      }
      aside={{
        image: astro.image,
        alt: "AstroAI DM6000AR multimeter for headlight bulb resistance tests",
        caption: (
          <>
            A 6,000-count meter resolves the small resistance of a halogen filament. If bulbs keep failing, read{" "}
            <Link href="/multimeters/why-do-car-headlights-keep-burning-out" className={link}>
              why car headlights keep burning out
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "signs", label: "Signs a headlight bulb is bad" },
        { id: "causes", label: "Bulb, socket or wiring?" },
        { id: "remove", label: "1. Remove the bulb safely" },
        { id: "zero", label: "2. Zero the test leads" },
        { id: "ohms", label: "3. Measure the filament" },
        { id: "dual", label: "4. Dual-filament bulbs (H4, 9007)" },
        { id: "socket", label: "5. Check voltage at the socket" },
        { id: "ground", label: "6. Check the ground" },
        { id: "numbers", label: "How many ohms a headlight should read" },
        { id: "hid-led", label: "HID and LED headlights" },
        { id: "meters", label: "Meters for headlight work" },
      ]}
      faq={[
        {
          q: "How many ohms should a headlight bulb have?",
          a: "A cold halogen headlight filament usually measures well under 1 ohm, often a few tenths of an ohm, which is close to the resistance of the test leads themselves. Null the leads first so the reading means something. The figure rises roughly tenfold when the filament is hot, which is why the bulb's operating resistance, about 3 ohms for a 55 W bulb, can't be measured directly with the meter.",
        },
        {
          q: "How much resistance does a car light bulb have?",
          a: "It depends on wattage: lower-wattage bulbs have higher resistance. A 5 W side-marker bulb reads noticeably higher than a 55 W headlight, but all incandescent car bulbs read low when cold. What matters for testing is the difference between a low reading, which means the filament is intact, and OL, which means it is open and the bulb is dead.",
        },
        {
          q: "Why is only one of my headlights not working?",
          a: "Most often the bulb on that side has burned out, since bulbs rarely fail at the same time. If a new bulb doesn't fix it, check that side's fuse (many cars fuse left and right separately), then measure voltage at the connector with the lights on, and finally the ground. Corroded connectors and broken ground wires are common on older vehicles.",
        },
        {
          q: "Can a headlight bulb test good and still be bad?",
          a: "Occasionally. A filament can have a hairline crack that reconnects when cold and opens when it heats up, so the bulb tests fine on the bench and flickers on the road. Darkened glass, a sagging filament or a gray or white deposit inside the capsule are warning signs. If the bulb is old and the symptoms are intermittent, replace it.",
        },
        {
          q: "Should I replace headlight bulbs in pairs?",
          a: "It's a good idea. Halogen bulbs gradually dim as tungsten evaporates onto the glass, so a new bulb next to an old one gives uneven light, and the old one is often close to failing anyway. Replacing both keeps brightness and color matched. HID bulbs in particular shift color with age, making a mismatched pair very obvious.",
        },
        {
          q: "Can I test an LED headlight bulb with a multimeter?",
          a: "Not meaningfully with the ohms range. LED headlight bulbs contain a driver circuit, and the resistance across their pins depends on that electronics rather than on a filament. The useful meter test is at the vehicle side: confirm the connector receives battery voltage with the lights on and has a good ground. If it does and the LED bulb stays dark, the bulb or its driver has failed.",
        },
      ]}
      next={[
        {
          href: "/multimeters/why-do-car-headlights-keep-burning-out",
          title: "Why Do Car Headlights Keep Burning Out?",
          desc: "Overcharging, vibration, skin oils and bad connectors that shorten bulb life.",
        },
        {
          href: "/multimeters/how-to-check-voltage-drop-on-a-car",
          title: "How to Check Voltage Drop on a Car",
          desc: "Finding resistance in the feed and ground wiring that leaves lights dim.",
        },
      ]}
    >
      <Callout title="Hot glass and high-voltage HID ballasts">
        Halogen bulbs run hot enough to burn skin; let them cool for several minutes before removing them. Don&apos;t
        touch the glass of a halogen bulb with bare fingers, since skin oil creates hot spots that shorten its life.
        HID (xenon) systems use an igniter that produces thousands of volts at start-up: switch the lights off and
        disconnect the bulb before handling it, and never probe an HID ballast output.
      </Callout>

      <section>
        <h2 id="signs" className="text-xl font-semibold mb-3">Signs a headlight bulb is going bad</h2>
        <p className="text-muted leading-7 mb-4">
          A halogen bulb usually fails suddenly: one day the low beam on one side is simply out. Before that, it often
          gives warnings. The light gets dimmer and more yellow as the tungsten evaporates onto the inside of the glass,
          the beam may flicker over bumps if the filament is cracked, and you may see dark spots or a gray film inside
          the capsule. Not every dim headlight is the bulb, though. Yellowed, hazy plastic lenses cut light output just
          as badly, and a voltage drop in the wiring makes good bulbs look weak. If you&apos;ve recently had a collision
          or a lens replaced, also check aim, which can make headlights seem dim from the driver&apos;s seat.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Bulb, socket or wiring?</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["One beam out, other side fine", "Burned-out filament", "Ohms test reads OL (step 3)", "Replace the bulb, ideally in pairs"],
            ["Low beam out, high beam works (H4)", "Low-beam filament open", "Pin-by-pin ohms test (step 4)", "Replace the bulb"],
            ["New bulb also dark", "Blown fuse, relay or broken feed", "Voltage at the socket (step 5)", "Replace fuse or relay; trace the wire"],
            ["Voltage present, bulb good, still dark", "Bad ground", "Ground-side check (step 6)", "Clean or repair the ground"],
            ["Headlights dim on both sides", "Lens haze or voltage drop", "Socket voltage with engine running", "Restore lenses; fix the voltage drop"],
            ["Flickers over bumps", "Cracked filament or loose connector", "Wiggle test while lit", "Replace bulb or connector"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="remove">Remove the bulb safely</StepHeading>
        <p className="text-muted leading-7">
          Turn the lights off and let the bulb cool. From behind the headlight housing, unplug the connector first by
          pressing its release tab, then twist the bulb a quarter turn counterclockwise (or release its spring clip on
          older designs) and lift it out. Hold it by the metal or plastic base only. Check the connector while it is
          off: green or white corrosion, a melted housing or browned terminals mean the connector needs attention
          regardless of what the bulb tests.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="zero">Zero the test leads</StepHeading>
        <p className="text-muted leading-7">
          Set the meter to its lowest ohms range and touch the probe tips together. Many meters read 0.1 to 0.3 Ω just
          for the leads. Because a cold headlight filament is in the same territory, use the meter&apos;s relative
          (REL or Δ) button to subtract the lead reading, or write the number down and subtract it yourself. Our guide
          to{" "}
          <Link href="/multimeters/how-to-measure-resistance-in-ohms-with-a-digital-multimeter" className={link}>
            measuring resistance in ohms
          </Link>{" "}
          explains why this matters for small values.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="ohms">Measure the filament</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Single-filament bulbs like H11, H7 and 9006 have two terminals. Touch one probe to each. A good bulb reads a
          small resistance after nulling, typically a few tenths of an ohm; OL means the filament is broken and the bulb
          is dead. If your meter has continuity, a good bulb also beeps, but the ohms reading is better because it shows
          whether the result is believable. A reading of several ohms on a headlight bulb usually means poor probe
          contact on oxidized terminals.
        </p>
        <Figure caption={<>Illustrative reading for a good cold 55 W halogen filament after nulling the leads.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="0.4" unit="Ω" mode="Ω  REL  H11 bulb" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="dual">Dual-filament bulbs (H4, 9007, H13)</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Dual-filament bulbs contain separate low- and high-beam filaments with a shared ground, so they have three
          terminals. Find the common terminal: it reads low resistance to both of the others. Then measure common to
          low and common to high separately. Both should read low. If one reads OL, that beam is dead, which explains
          the classic symptom of high beams working while low beams don&apos;t. Measuring directly between the low and
          high terminals reads both filaments in series, so it is higher but should still not be OL.
        </p>
        <Figure caption={<>An H4 bulb has three pins. Each filament runs from its own pin to the shared ground pin.</>}>
          <DualFilamentDiagram />
        </Figure>
      </section>

      <section>
        <StepHeading n={5} id="socket">Check voltage at the socket</StepHeading>
        <p className="text-muted leading-7">
          If the bulb tests good, reconnect nothing yet. Set the meter to DC volts, turn on the headlights (and select
          the beam that isn&apos;t working), and probe the connector&apos;s terminals: red on the power terminal, black
          on the ground terminal or a clean chassis point. With the engine off you should see close to battery voltage,
          about 12.4 to 12.7 V; with the engine running, roughly 13.5 to 14.7 V. No voltage points to the fuse, the
          headlight relay, the switch or a broken wire. Some newer cars switch the ground side or use pulse-width
          control, so consult a wiring diagram if readings look odd.
        </p>
      </section>

      <section>
        <StepHeading n={6} id="ground">Check the ground</StepHeading>
        <p className="text-muted leading-7">
          Voltage measured from the power terminal to chassis but not from the power terminal to the connector&apos;s
          own ground terminal means the ground circuit is open or corroded. Follow the ground wire, usually black, to
          where it bolts to the body and clean the contact. A better test is voltage drop: with the lights on and the
          bulb fitted, measure from the bulb&apos;s ground terminal to battery negative; more than about 0.2 V suggests
          a poor ground. Our{" "}
          <Link href="/multimeters/how-to-test-a-car-ground-wire-with-a-multimeter" className={link}>
            car ground wire test
          </Link>{" "}
          has the details.
        </p>
      </section>

      <section>
        <h2 id="numbers" className="text-xl font-semibold mb-3">How many ohms a headlight should read</h2>
        <p className="text-muted leading-7 mb-4">
          Hot resistance follows from wattage: R = V² ÷ P. At a 12.8 V test voltage a 55 W bulb works out to 12.8² ÷ 55
          ≈ 2.98 Ω and a 65 W bulb to about 2.52 Ω. Tungsten&apos;s resistance at room temperature is roughly a tenth of
          that, so a cold reading of around 0.2 to 0.4 Ω is normal, and the inrush current at switch-on is many times
          the running current. That surge is one reason bulbs often fail at the moment you turn them on.
        </p>
        <Figure caption={<>Calculated operating (hot) resistance of common halogen bulbs at 12.8 V. Cold readings on a meter are roughly a tenth of these.</>}>
          <BarChart
            items={[
              { label: "H11 / H7 / 9006 (55 W)", value: 2.98, display: "≈ 2.98 Ω" },
              { label: "9005 (65 W)", value: 2.52, display: "≈ 2.52 Ω" },
              { label: "H4 high (60 W)", value: 2.73, display: "≈ 2.73 Ω" },
              { label: "H4 low (55 W)", value: 2.98, display: "≈ 2.98 Ω" },
              { label: "Cold 55 W filament", value: 0.3, display: "≈ 0.3 Ω", highlight: true },
            ]}
          />
        </Figure>
      </section>

      <section id="hid-led">
        <KeyIdea title="HID and LED headlights need a different approach">
          An HID bulb has no filament; it strikes an arc between electrodes in xenon gas, started by a high-voltage
          igniter and run by a ballast. An ohms reading across an HID bulb reads open even when it is fine. LED bulbs
          contain a driver, so their pin resistance says little. For both, test the vehicle side instead: battery
          voltage at the connector with the lights on and a solid ground. If that is good, swap the bulb with the one
          from the other side. If the fault moves with the bulb, it is the bulb; if it stays, suspect the ballast or
          driver. For plug-in LED replacement bulbs used elsewhere in the car, see{" "}
          <Link href="/multimeters/how-to-test-an-led-bulb-with-a-multimeter" className={link}>
            how to test an LED bulb with a multimeter
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for headlight work</h2>
        <p className="text-muted leading-7 mb-4">
          A low ohms range with a REL button is the key feature for filament checks, and a backlit display helps when
          you&apos;re probing behind the headlight housing. More picks are in{" "}
          <Link href="/multimeters/best-multimeter-for-automotive" className={link}>
            best multimeters for automotive work
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters for bulb and socket checks"
          items={[
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR digital multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "6,000-count resolution for the fractions of an ohm a cold halogen filament reads.",
            },
            {
              name: "KAIWEETS KM200s",
              image: kaiweets.image,
              alt: "KAIWEETS KM200s digital multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Backlit auto-ranging meter for socket voltage and ground checks in the engine bay.",
            },
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS multimeter",
              href: "/multimeters/fluke-115-review",
              note: "Durable backlit 6,000-count meter for regular garage diagnosis.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
