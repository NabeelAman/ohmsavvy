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
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const fluke323 = all.find((p) => p.name === "Fluke 323")!;
const ut139c = all.find((p) => p.name === "UNI-T UT139C")!;

const description =
  "How to check 240 voltage with a multimeter: test a dryer or range outlet leg to leg, check 220V wires for a hot conductor and read 240, 208 and 120V results.";

export const metadata = buildMetadata({
  title: "How to Check 240 Voltage With a Multimeter",
  description,
  path: "/multimeters/how-to-check-240-voltage-with-a-multimeter",
  image: fluke117.image,
});

const link = "text-accent hover:underline";

/** Split-phase supply: center-tapped transformer gives L1, N, L2 with 120/120/240. */
function SplitPhaseDiagram() {
  return (
    <svg
      viewBox="0 0 300 200"
      className="w-full h-auto"
      role="img"
      aria-label="Split-phase supply from a center-tapped utility transformer. Leg L1 to neutral is 120 volts, leg L2 to neutral is 120 volts, and L1 to L2 is 240 volts because the two legs are opposite halves of the same winding."
    >
      <path d="M60 30 q14 10 0 20 q14 10 0 20 q14 10 0 20 q14 10 0 20 q14 10 0 20 q14 10 0 20" className="stroke-foreground" strokeWidth="2" fill="none" />
      <text x="30" y="20" fontSize="12" className="fill-muted">transformer</text>
      <line x1="60" y1="30" x2="200" y2="30" className="stroke-accent" strokeWidth="2" />
      <line x1="60" y1="90" x2="200" y2="90" className="stroke-foreground" strokeWidth="2" />
      <line x1="60" y1="150" x2="200" y2="150" className="stroke-accent" strokeWidth="2" />
      <text x="206" y="35" fontSize="13" fontWeight="700" className="fill-accent">L1</text>
      <text x="206" y="95" fontSize="13" fontWeight="700" className="fill-foreground">N</text>
      <text x="206" y="155" fontSize="13" fontWeight="700" className="fill-accent">L2</text>
      <line x1="140" y1="36" x2="140" y2="84" className="stroke-muted" strokeDasharray="3 3" />
      <line x1="140" y1="96" x2="140" y2="144" className="stroke-muted" strokeDasharray="3 3" />
      <text x="146" y="66" fontSize="12" className="fill-foreground">120 V</text>
      <text x="146" y="126" fontSize="12" className="fill-foreground">120 V</text>
      <path d="M240 30 H262 V150 H240" className="stroke-accent" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
      <text x="270" y="95" fontSize="13" fontWeight="700" className="fill-accent" textAnchor="middle" transform="rotate(90 270 95)">240 V</text>
      <text x="20" y="190" fontSize="12" className="fill-muted">Legs are opposite halves of one winding</text>
    </svg>
  );
}

export default function HowToCheck240VoltageWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Check 240 Voltage With a Multimeter"
      description={description}
      path="/multimeters/how-to-check-240-voltage-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To check 240 voltage with a multimeter, set it to AC volts, then measure between the two hot terminals of the
          outlet or circuit (the two angled or straight slots on a dryer or range receptacle): a healthy US circuit
          reads roughly 228 to 252 V hot to hot, and about 120 V from each hot to neutral or ground. If you only see
          120 V hot to hot, or 0 V, one leg is missing, and the appliance will not heat or will not run at all. The
          same method works for testing 220 V wires before an appliance is connected. This guide covers dryer, range,
          water heater and air conditioner circuits, identifying which conductor is live, and what each reading means.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 multimeter for checking 240 volt circuits",
        caption: (
          <>
            A CAT III 600V meter covers household 240 V circuits. If your 240 V outlet only shows 120 V, read{" "}
            <Link href="/multimeters/why-does-my-multimeter-read-120v-instead-of-240v" className={link}>
              why a meter reads 120V instead of 240V
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "how-240-works", label: "How 240 V reaches your home" },
        { id: "causes", label: "Symptoms and likely causes" },
        { id: "identify", label: "1. Identify the outlet and terminals" },
        { id: "setup", label: "2. Set up and prove the meter" },
        { id: "hot-to-hot", label: "3. Measure hot to hot" },
        { id: "each-leg", label: "4. Measure each hot to neutral and ground" },
        { id: "wires", label: "5. Testing 220V wires" },
        { id: "hardwired", label: "6. Hardwired water heaters and AC units" },
        { id: "current", label: "Why 240 V: the current math" },
        { id: "meters", label: "Meters for 240 V work" },
      ]}
      faq={[
        {
          q: "How do you know if an outlet is 240 volts?",
          a: "Look at the shape and the breaker. US 240 V receptacles are larger, with angled, L-shaped or side-by-side straight slots, and they're fed from a double-pole breaker, which is two breakers joined by one handle. Dryer and range outlets are the common examples. Confirm by measuring between the two hot slots with the meter on AC volts: about 240 V (or 208 V in some apartments) means it's a 240 V circuit.",
        },
        {
          q: "How much current does a 240 volt circuit carry?",
          a: "Current depends on the load, not the voltage alone: amps equal watts divided by volts. A 5,000 W dryer element on 240 V draws about 5,000 ÷ 240 ≈ 21 A, which is why dryers sit on 30 A circuits. A 4,500 W water heater draws about 19 A. The breaker rating, such as 30 A or 50 A, is the maximum the wiring is designed to carry.",
        },
        {
          q: "Why don't houses use a lower voltage, since 240 V is so dangerous?",
          a: "Lower voltage means higher current for the same power, and current is what heats wires. Running a dryer at 120 V would need roughly double the current and much thicker copper. US homes compromise: 120 V for outlets and lighting, 240 V for large heating and motor loads. Both can kill, so the safety answer is proper breakers, GFCI protection and correct wiring, not a lower voltage.",
        },
        {
          q: "Are 220, 230, 240 and 250 volts the same thing?",
          a: "In US homes, 220 V and 240 V describe the same split-phase circuit; 240 V is today's nominal value and 220 V is an older name people still use. 250 V is usually the maximum rating printed on a receptacle or plug, not the supply voltage. Many other countries use 230 V single-phase, which is a different system with one hot and one neutral.",
        },
        {
          q: "Can I plug a 220 V dryer into a transformer or converter?",
          a: "Not practically. A typical electric dryer draws over 20 A at 240 V, so a step-up transformer would need to be very large and fed from a heavy 120 V circuit that most homes don't have spare. The proper solution is a dedicated 240 V circuit installed by an electrician, or choosing a gas or 120 V compact dryer if you can't add one.",
        },
        {
          q: "What should a 240 V outlet read to ground?",
          a: "About 120 V from each hot to ground, and about 0 V from neutral to ground on a four-wire outlet. If one hot reads 120 V to ground and the other reads 0 V, that leg is missing, often from a tripped half of the breaker or a burned connection. Turn the circuit off and call an electrician rather than chasing it inside the panel.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-tell-if-an-outlet-is-110-or-220",
          title: "How to Tell if an Outlet Is 110 or 220",
          desc: "Recognize 120 V and 240 V outlets by shape, breaker and label, then confirm with a meter.",
        },
        {
          href: "/multimeters/why-does-my-multimeter-read-120v-instead-of-240v",
          title: "Why Does My Multimeter Read 120V Instead of 240V?",
          desc: "Lost legs, 208 V buildings and probe mistakes when a 240 V reading comes up short.",
        },
      ]}
    >
      <Callout title="240 V circuits can kill: know when to stop">
        A 240 V circuit is fed by two hot conductors, so there is 120 V to ground on each and 240 V between them, at
        currents of 30 A, 40 A or 50 A. Use a CAT III rated meter with finger guards, test from outside the receptacle
        where you can, and never work inside a panel or remove a receptacle with the breaker on. If you find a burned
        or melted plug, a missing leg, or anything you don&apos;t understand, switch the breaker off and call a
        licensed electrician.
      </Callout>

      <section>
        <h2 id="how-240-works" className="text-xl font-semibold mb-3">How 240 V reaches your home</h2>
        <p className="text-muted leading-7 mb-4">
          North American homes get split-phase power. The utility transformer has a center-tapped secondary: the
          center tap is bonded to earth and becomes the neutral, and the two ends become the hot legs, usually called
          L1 and L2. Each leg is 120 V to neutral, but the legs are opposite halves of one winding, so between them
          you get 240 V. Ordinary outlets use one leg and the neutral. Big loads such as dryers, ranges, water heaters,
          well pumps and central air conditioners use both legs through a double-pole breaker.
        </p>
        <Figure
          caption={
            <>
              Split-phase service. Measure L1 to N or L2 to N and you see 120 V; measure L1 to L2 and you see 240 V.
              A 240 V reading needs both legs present.
            </>
          }
        >
          <SplitPhaseDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Symptoms and likely causes</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Dryer tumbles but won't heat", "One leg missing: heater needs 240 V, motor runs on 120 V", "Hot to hot reads about 120 V or 0 V", "Reset the double-pole breaker; electrician if it persists"],
            ["Range oven dead, some burners work", "Lost leg or failed terminal block", "Each hot to neutral", "Electrician"],
            ["Water heater cold", "Tripped breaker, high-limit reset or element", "Hot to hot at the heater (step 6)", "Reset; test the element"],
            ["Reads 208 V, not 240 V", "Three-phase building service", "Each leg to neutral reads about 120 V", "Normal; check appliance supports 208 V"],
            ["Hot to hot reads 0 V, each leg 120 V", "Both probes on the same leg", "Recheck which terminals you probed", "Probe the two different hots"],
            ["Plug or outlet discolored or melted", "Loose connection overheating", "Visual; do not keep using it", "Breaker off, electrician"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="identify">Identify the outlet type and terminals</StepHeading>
        <p className="text-muted leading-7">
          Modern four-prong dryer receptacles (NEMA 14-30) and range receptacles (NEMA 14-50) have two hot slots, an
          L-shaped or straight neutral slot, and a round or U-shaped ground. Older three-prong versions (10-30 and
          10-50) have two hots and a neutral but no separate ground. Air conditioner and shop receptacles in the 6-series
          (such as 6-20) have two hots and a ground with no neutral at all. Knowing which slots are hot tells you where
          to put the probes. If you aren&apos;t sure what you&apos;re looking at, our guide to{" "}
          <Link href="/multimeters/how-to-tell-if-an-outlet-is-110-or-220" className={link}>
            telling a 110 V outlet from a 220 V outlet
          </Link>{" "}
          has a shape chart.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="setup">Set up and prove the meter</StepHeading>
        <p className="text-muted leading-7">
          Black lead in COM, red in V, dial on AC volts. On a manual-ranging meter use a range above 250 V, such as
          600 V. Prove the meter on a known live 120 V outlet first, so you know it reads correctly. A 240 V receptacle
          has deep slots, so long, thin probe tips reach the contacts more reliably than short stubby ones. Keep your
          fingers behind the probe guards the whole time.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="hot-to-hot">Measure hot to hot</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Insert one probe into each hot slot. It doesn&apos;t matter which probe goes where on AC. A healthy circuit
          reads close to 240 V; with ANSI C84.1 Range A that means about 228 to 252 V, and 208 V service will read
          about 198 to 218 V. Hold the probes steady for a couple of seconds so the reading settles.
        </p>
        <Figure caption={<>An illustrative healthy hot-to-hot reading on a dryer receptacle.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="243.8" unit="V~" mode="AC volts  L1 → L2" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="each-leg">Measure each hot to neutral and to ground</StepHeading>
        <p className="text-muted leading-7">
          Next measure L1 to neutral, L2 to neutral, and each hot to ground. Every one of these should read close to
          120 V, and neutral to ground should be near zero on a four-wire receptacle. This step is what separates a
          lost leg from a probing mistake: if L1 reads 120 V and L2 reads 0 V, the L2 side of the breaker or its wiring
          has failed. Two equal 120 V readings with 0 V between hots means you probed the same leg twice. The detailed
          fault patterns are in our{" "}
          <Link href="/multimeters/why-does-my-multimeter-read-120v-instead-of-240v" className={link}>
            120V instead of 240V troubleshooting guide
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={5} id="wires">Testing 220V wires before connecting an appliance</StepHeading>
        <p className="text-muted leading-7 mb-4">
          When an appliance has been removed and you are left with bare conductors, identify them before anything else.
          In US 240 V cable, the hots are usually black and red, neutral is white and ground is bare or green, though
          older work may differ and a white conductor can be re-marked as a hot with tape. First run a non-contact
          detector along each conductor to see which are energized. Then, with the conductors spread apart and their
          ends not touching anything, measure black to red, each to neutral and each to ground, as above.
        </p>
        <p className="text-muted leading-7">
          To check a long run for breaks rather than voltage, switch off the breaker, prove it dead with the meter,
          twist two conductors together at the far end, and measure continuity between them at the near end. That
          technique, and how much resistance to expect per foot of wire, is in{" "}
          <Link href="/multimeters/how-to-measure-continuity-on-a-long-electrical-wire" className={link}>
            how to measure continuity on a long electrical wire
          </Link>
          . Cap every bare end with a wire nut before turning the power back on.
        </p>
      </section>

      <section>
        <StepHeading n={6} id="hardwired">Hardwired water heaters and air conditioners</StepHeading>
        <p className="text-muted leading-7">
          Water heaters and condensers are hardwired, so there is no receptacle to probe. On an air conditioner, the
          outdoor disconnect box has line terminals (from the panel) and load terminals (to the unit); with the cover
          off and the disconnect pulled, the line side is still live, and a hot-to-hot reading there tells you the
          supply is present. On a water heater, measuring at the thermostat terminals means exposing live parts, so if
          you&apos;re not comfortable working that close to 240 V, have a professional do it. Once power is confirmed,
          a cold heater usually points to an element or thermostat; see our{" "}
          <Link href="/multimeters/how-to-test-a-water-heater-element-with-a-multimeter" className={link}>
            water heater element test
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="current" className="text-xl font-semibold mb-3">Why 240 V: the current math</h2>
        <p className="text-muted leading-7 mb-4">
          Power equals voltage times current, so doubling the voltage halves the current for the same appliance. A
          5,000 W dryer heater draws 5,000 ÷ 240 ≈ 20.8 A at 240 V, but would need 5,000 ÷ 120 ≈ 41.7 A at 120 V. Heat
          in the wiring rises with the square of current, so that 120 V version would waste four times as much power in
          the same wire. On a 208 V supply, a heater designed for 240 V produces about (208 ÷ 240)² ≈ 75% of its rated
          heat, which is why some appliances list separate 208 V ratings.
        </p>
        <Figure caption={<>Current drawn by a 5,000 W heating load at different supply voltages, calculated as watts ÷ volts.</>}>
          <BarChart
            items={[
              { label: "At 120 V", value: 41.7, display: "41.7 A" },
              { label: "At 208 V", value: 20.8 * 0.866, display: "18.0 A (≈3,750 W)" },
              { label: "At 240 V", value: 20.8, display: "20.8 A", highlight: true },
            ]}
          />
        </Figure>
        <KeyIdea title="Three readings tell the whole story">
          On any 240 V circuit, take L1 to L2, L1 to neutral and L2 to neutral (or ground if there is no neutral).
          Healthy is roughly 240, 120 and 120. A missing leg shows as 120 or 0 between hots with one leg at zero. A 208 V
          building shows 208, 120, 120. With those three numbers written down, you, or the electrician you call, know
          exactly where the fault is.
        </KeyIdea>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for 240 V work</h2>
        <p className="text-muted leading-7 mb-4">
          Any meter you put on a 240 V circuit should be rated at least CAT III 600V, with intact leads and probe
          guards. A clamp meter adds the option of measuring the current each leg carries, which helps confirm an
          element is actually drawing power. See also the{" "}
          <Link href="/multimeters/best-multimeter-for-electricians" className={link}>
            best multimeters for electricians
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters for 240 V circuits"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS multimeter",
              href: "/multimeters/fluke-117-review",
              note: "CAT III 600V True RMS with LoZ to reject ghost voltage on disconnected 240 V conductors.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "True RMS clamp meter rated CAT III 600V / CAT IV 300V, for reading the current on each leg as well as voltage.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c.image,
              alt: "UNI-T UT139C True RMS digital multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "Budget True RMS meter rated CAT III 600V for occasional dryer and range outlet checks.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
