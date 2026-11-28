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
  "How to test a car fuse with a multimeter: check both test points with the key on, confirm a pulled fuse in continuity mode and read blade fuse color codes.";

export const metadata = buildMetadata({
  title: "How to Test a Car Fuse With a Multimeter",
  description,
  path: "/multimeters/how-to-test-a-car-fuse-with-a-multimeter",
  image: kaiweets.image,
});

const link = "text-accent hover:underline";

/** Blade fuse seen from the top, with its two exposed test points and probe positions. */
function BladeFuseDiagram() {
  return (
    <svg
      viewBox="0 0 300 210"
      className="w-full h-auto"
      role="img"
      aria-label="A blade car fuse seen from the side and top. The fuse body has two small metal test points on top, one over each blade. With the key on, the black probe goes to chassis ground and the red probe touches each test point in turn. A good fuse shows battery voltage on both points; a blown fuse shows voltage on the supply side only."
    >
      <rect x="95" y="40" width="110" height="70" rx="8" className="fill-accent/25 stroke-accent" strokeWidth="1.8" />
      <rect x="112" y="110" width="18" height="50" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <rect x="170" y="110" width="18" height="50" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <path d="M121 100 V80 Q150 60 179 80 V100" className="stroke-foreground" strokeWidth="2" fill="none" />
      <rect x="114" y="34" width="14" height="10" className="fill-foreground" />
      <rect x="172" y="34" width="14" height="10" className="fill-foreground" />
      <text x="150" y="102" fontSize="12" textAnchor="middle" className="fill-foreground">10</text>
      <text x="150" y="24" fontSize="12" textAnchor="middle" className="fill-muted">test points</text>
      <text x="121" y="178" fontSize="12" textAnchor="middle" className="fill-foreground">supply</text>
      <text x="179" y="178" fontSize="12" textAnchor="middle" className="fill-foreground">load</text>
      <text x="60" y="78" fontSize="12" textAnchor="end" className="fill-muted">element</text>
      <line x1="64" y1="74" x2="128" y2="76" className="stroke-muted" strokeDasharray="3 3" />
      <g fontSize="12">
        <text x="12" y="200" className="fill-foreground">Good: 12.6 V | 12.6 V</text>
        <text x="165" y="200" className="fill-accent">Blown: 12.6 V | 0 V</text>
      </g>
    </svg>
  );
}

export default function HowToTestACarFuseWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Car Fuse With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-a-car-fuse-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To test a car fuse with a multimeter without pulling it, turn the key to on, set the meter to DC volts, clip
          the black lead to bare chassis metal and touch the red probe to the two small metal test points on top of the
          fuse: a good fuse shows battery voltage, around 12.6 V, on both points, while a blown fuse shows voltage on one
          side and 0 V on the other. To double-check, pull the fuse and test it in continuity mode across its blades; a
          good fuse beeps and reads under 1 Ω. This guide covers both methods, fuse types and color codes, how to
          replace one correctly and what to look for when a fuse keeps blowing.
        </>
      }
      aside={{
        image: kaiweets.image,
        alt: "KAIWEETS KM200s multimeter for testing car fuses",
        caption: (
          <>
            DC volts and continuity are all you need. For fuses in household gear, see{" "}
            <Link href="/multimeters/how-to-test-a-fuse-with-a-multimeter" className={link}>
              how to test a fuse with a multimeter
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-it-does", label: "What a car fuse does" },
        { id: "types", label: "Types of car fuses" },
        { id: "signs", label: "How to tell a fuse has blown" },
        { id: "find", label: "1. Find the right fuse" },
        { id: "in-place", label: "2. Test in place with DC volts" },
        { id: "pulled", label: "3. Pull it and test continuity" },
        { id: "replace", label: "4. Replace it correctly" },
        { id: "blowing", label: "Why car fuses blow" },
        { id: "drain", label: "Using fuses to find a battery drain" },
        { id: "meters", label: "Meters for car fuse testing" },
      ]}
      faq={[
        {
          q: "Can you check car fuses without removing them?",
          a: "Yes. Most blade fuses have two tiny exposed metal test points on top. With the circuit powered, put the black probe on chassis ground and touch each test point with the red probe on DC volts. Battery voltage on both means the fuse is good; voltage on one side only means it has blown. Some fuses are only powered with the key on, so test in the right key position.",
        },
        {
          q: "Can a blown fuse cause a car not to start?",
          a: "Yes. Fuses protect the fuel pump, ignition, engine computer, starter relay control and sometimes the immobilizer, and a blown fuse in any of those can leave the engine cranking without starting or not cranking at all. Check the owner's manual for fuses labeled for those systems, test them first, and if one blows again immediately, look for a short before replacing it a second time.",
        },
        {
          q: "What does it mean if a car fuse has power on only one side?",
          a: "With the circuit switched on, voltage on the supply side and none on the load side means the fuse is open, usually blown. If the circuit is switched off, the load side can read zero even with a good fuse, so make sure the key and the switch are on. Our guide to power on one side of a car fuse covers the remaining cases.",
        },
        {
          q: "Can I use a higher amp fuse in my car?",
          a: "No. The fuse is sized to protect the wire, and a bigger fuse lets that wire carry more current than it was designed for, which can melt insulation and start a fire before anything blows. Always use the rating printed on the fuse box lid or in the owner's manual. If the correct fuse keeps blowing, the circuit has a fault that needs finding.",
        },
        {
          q: "How do I know what amp a car fuse is?",
          a: "The rating is molded into the top of the fuse and matched to its color under a standard code: for blade fuses, 5 A is tan, 10 A red, 15 A blue, 20 A yellow and 30 A green. The fuse box lid or owner's manual lists the correct rating for each slot. Use the printed number rather than color alone if the plastic has faded.",
        },
        {
          q: "Why does my new car fuse blow right away?",
          a: "Immediate blowing means a short to ground or a failed component drawing far too much current: a pinched wire behind a panel, a seized blower or window motor, a damaged trailer connector or a faulty aftermarket accessory. Unplug the devices on that circuit one at a time, or use a fuse-saver test light in the fuse slot, to narrow it down before using up more fuses.",
        },
      ]}
      next={[
        {
          href: "/multimeters/car-fuse-power-on-one-side-only",
          title: "Car Fuse Has Power on One Side Only",
          desc: "What a one-sided reading means and how to tell a blown fuse from a switched circuit.",
        },
        {
          href: "/multimeters/why-does-my-car-keep-blowing-fuses",
          title: "Why Does My Car Keep Blowing Fuses?",
          desc: "Tracking down the short or overloaded circuit behind a repeat failure.",
        },
      ]}
    >
      <Callout title="Low voltage, high current">
        A car battery is only 12 V, but it can deliver hundreds of amps into a short. Never bridge a fuse slot with a
        wire, foil or a higher-rated fuse, keep metal tools away from battery terminals, and switch off the circuit
        before pulling a fuse. Hybrid and electric vehicles carry high-voltage systems with orange cables; leave those
        to a qualified technician.
      </Callout>

      <section>
        <h2 id="what-it-does" className="text-xl font-semibold mb-3">What a car fuse does</h2>
        <p className="text-muted leading-7 mb-4">
          A fuse is a deliberately weak link: a short strip of metal sized to melt when the current through it exceeds
          its rating for long enough. It protects the wiring downstream, not the device. Cars typically have at least
          two fuse boxes, one under the hood for high-current circuits such as the cooling fan, ABS pump and starter
          circuit, and one inside the cabin, under the dash or behind a kick panel, for lights, radio, power outlets
          and modules. The lid or the owner&apos;s manual maps each slot to its circuit and rating.
        </p>
        <Figure
          caption={
            <>
              The two test points on top of a blade fuse connect to each blade, so you can check the element from above
              while the fuse stays in its slot. Readings shown are illustrative for a powered circuit.
            </>
          }
        >
          <BladeFuseDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="types" className="text-xl font-semibold mb-3">Types of car fuses and color codes</h2>
        <p className="text-muted leading-7 mb-4">
          Most modern vehicles use blade fuses in several sizes: standard (often called ATO or ATC), mini (ATM),
          low-profile mini, and micro2 or micro3 in newer cars. High-current circuits use larger maxi blades or
          boxed cartridge fuses, sometimes called J-case. Older vehicles may still have glass tube fuses. Blade fuse
          ratings follow a common color code, which makes a quick visual check easy:
        </p>
        <DataTable
          head={["Rating", "Blade color", "Typical use (varies by vehicle)"]}
          rows={[
            ["5 A", "Tan", "Sensors, module memory, small lamps"],
            ["7.5 A", "Brown", "Mirrors, interior lights"],
            ["10 A", "Red", "Radio, instrument cluster, lighting"],
            ["15 A", "Blue", "Horn, wipers, brake lights, fuel pump on some cars"],
            ["20 A", "Yellow", "Power outlets, power seats, sunroof"],
            ["25 A", "Clear / natural", "Blower motor, rear defroster"],
            ["30 A", "Green", "Power windows, amplifiers, heavier loads"],
          ]}
        />
      </section>

      <section>
        <h2 id="signs" className="text-xl font-semibold mb-3">How to tell a fuse has blown</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["One accessory dead (radio, outlet, wipers)", "Its fuse has blown", "Test points with key on", "Replace with the same rating"],
            ["Several unrelated items dead", "A shared or main fuse, or a fusible link", "Check the under-hood box", "Replace; look for the overload"],
            ["Car cranks but won't start", "Fuel pump, ignition or ECM fuse", "Test fuses named in the manual", "Replace; investigate if it repeats"],
            ["Fuse looks fine but item still dead", "Hairline break, bad slot contact or downstream fault", "Continuity test pulled fuse", "Clean the slot or trace the circuit"],
            ["New fuse blows at once", "Short to ground or seized motor", "Unplug loads one by one", "Repair the wiring or component"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="find">Find the right fuse</StepHeading>
        <p className="text-muted leading-7">
          Use the diagram on the fuse box lid or in the owner&apos;s manual to find the fuse for the circuit that
          stopped working. Labels are often abbreviated, such as &quot;CIG&quot; for the power outlet or
          &quot;ACC&quot; for accessories. Note the rating printed on the diagram. If the dead item shares a fuse
          with other circuits, check whether those also stopped working; that confirms you have the right one.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="in-place">Test it in place with DC volts</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Set the meter to DC volts and clip or hold the black probe on a bare metal bolt or bracket on the body, or the
          battery negative terminal. Turn the key to the position that powers the circuit and switch the accessory on.
          Touch the red probe to each of the two test points on top of the fuse. Battery voltage on both, usually 12.2
          to 12.8 V with the engine off, means the fuse is intact. Voltage on one point and zero on the other means it
          has blown.
        </p>
        <Figure caption={<>Illustrative reading on the load-side test point of a good fuse, key on, engine off.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="12.58" unit="V" mode="DC volts  load side" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          If both points read zero, the fuse isn&apos;t getting power at all, which points upstream to a relay,
          ignition switch or main fuse. That case, and why a switched circuit can mimic a blown fuse, is covered in{" "}
          <Link href="/multimeters/car-fuse-power-on-one-side-only" className={link}>
            car fuse with power on one side only
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={3} id="pulled">Pull the fuse and test continuity</StepHeading>
        <p className="text-muted leading-7">
          Switch the circuit off and pull the fuse with the plastic puller usually clipped inside the fuse box lid, or
          needle-nose pliers on the plastic body. Hold it up to the light: a blown blade fuse often shows a visible gap
          or a dark smudge in the element. Then set the meter to continuity, touch the probes together to confirm the
          beep, and probe one blade with each lead. A good fuse beeps and reads a fraction of an ohm; a blown one reads
          OL. This catches the hairline breaks that you can&apos;t see. For more on reading fuses in resistance mode,
          see{" "}
          <Link href="/multimeters/how-to-test-a-fuse-without-removing-it" className={link}>
            how to test a fuse without removing it
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={4} id="replace">Replace it correctly</StepHeading>
        <p className="text-muted leading-7">
          Fit a new fuse of exactly the same rating and the same physical type; mini and low-profile mini look similar
          but are not interchangeable in every slot. Many fuse boxes hold a few spares. Push it fully home, switch the
          circuit on and confirm it works. If it blows straight away or within a few days, don&apos;t keep feeding it
          fuses: the circuit is drawing more current than it should, and the next section explains where to look.
        </p>
      </section>

      <section>
        <h2 id="blowing" className="text-xl font-semibold mb-3">Why car fuses blow</h2>
        <p className="text-muted leading-7 mb-4">
          A fuse blows for one of three reasons. A short to ground, where a live wire touches metal, sends a huge
          current and blows the fuse instantly. An overload, such as a motor that is binding or an accessory that draws
          more than the circuit was built for, blows it after seconds or minutes. And occasionally a fuse simply fatigues
          from years of heat cycling, which is the only case where a like-for-like replacement is the whole fix. Common
          culprits are power outlets with a coin or broken charger inside, window and blower motors, trailer wiring and
          aftermarket stereos. Our{" "}
          <Link href="/multimeters/why-does-my-car-keep-blowing-fuses" className={link}>
            guide to why a car keeps blowing fuses
          </Link>{" "}
          walks through finding the short.
        </p>
        <KeyIdea title="The fuse protects the wire">
          A 15 A fuse on a circuit means the wire was sized for about 15 A. Fitting a 25 A fuse lets the wire run hot
          long before anything blows. If the correct fuse keeps blowing, the fix is always the fault, never a bigger
          fuse.
        </KeyIdea>
      </section>

      <section>
        <h2 id="drain" className="text-xl font-semibold mb-3">Using fuses to find a battery drain</h2>
        <p className="text-muted leading-7 mb-4">
          A fuse has a small but real resistance, so current through it produces a tiny voltage across it. With the car
          asleep, set the meter to DC millivolts and touch the probes to the two test points of each fuse in turn. Most
          read 0.0 mV. A fuse showing a reading is feeding something that is still drawing current, which tells you which
          circuit holds the parasitic drain, without pulling fuses and waking the modules. Fuse makers publish
          voltage-drop charts that convert the millivolt reading into current for each fuse size.
        </p>
        <Figure
          caption={
            <>
              Illustrative voltage across a fuse with an assumed resistance of 5 mΩ, calculated as V = I × R: 0.05 A ×
              0.005 Ω = 0.25 mV. Real fuse resistance varies by type and rating, so use the maker&apos;s chart for actual
              current.
            </>
          }
        >
          <BarChart
            items={[
              { label: "50 mA drain", value: 0.25, display: "0.25 mV" },
              { label: "200 mA drain", value: 1, display: "1.0 mV" },
              { label: "1 A load", value: 5, display: "5 mV", highlight: true },
              { label: "5 A load", value: 25, display: "25 mV" },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The full procedure, including how long to wait for modules to sleep and what drain is acceptable, is in{" "}
          <Link href="/multimeters/how-to-measure-parasitic-battery-drain" className={link}>
            how to measure parasitic battery drain
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for car fuse testing</h2>
        <p className="text-muted leading-7 mb-4">
          For fuse checks, any meter with DC volts and a fast continuity beeper works. The millivolt drain method needs
          a meter with good resolution on its lowest DC range, which is where a 6,000-count display helps. More options
          are in our{" "}
          <Link href="/multimeters/best-multimeter-for-automotive" className={link}>
            best multimeters for automotive work
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters for car fuse checks"
          items={[
            {
              name: "KAIWEETS KM200s",
              image: kaiweets.image,
              alt: "KAIWEETS KM200s digital multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Affordable auto-ranging meter with continuity and DC volts for glovebox fuse checks.",
            },
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR 6,000-count multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "6,000-count resolution and manual ranging help on the low millivolt readings used for drain hunting.",
            },
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS multimeter",
              href: "/multimeters/fluke-115-review",
              note: "Rugged 6,000-count backlit meter for daily garage use, from fuses to sensors.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
