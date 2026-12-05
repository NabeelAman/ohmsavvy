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
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-multimeters/page";

const description =
  "Discharge it, lift one leg, then read it in capacitance mode. Why capacitor readings look wrong: tolerance, stray pF, range limits, parallel parts and ESR.";

export const metadata = buildMetadata({
  title: "How to Test a Capacitor With a Multimeter",
  description,
  path: "/multimeters/how-to-test-a-capacitor-with-a-multimeter",
});

const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const fluke179 = picks.find((p) => p.name === "Fluke 179")!;
const ex330 = picks.find((p) => p.name === "Extech EX330")!;

const link = "text-accent hover:underline";

export default function HowToTestACapacitorWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test a Capacitor With a Multimeter (and Why the Reading Looks Wrong)"
      description={description}
      published="2026-10-20"
      updated="2026-12-05"
      path="/multimeters/how-to-test-a-capacitor-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          To test a capacitor with a multimeter, discharge it, free at least one leg from the circuit, set
          the meter to capacitance (the –|(– or F position) and compare the reading with the value printed
          on the part, allowing for its tolerance. If the meter has no capacitance mode, an ohms check still
          tells you whether the part is shorted or open, though not whether it has drifted. Most &quot;bad&quot;
          readings people worry about are not bad parts at all, so this guide also explains the six reasons
          a healthy capacitor can read wrong.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 digital multimeter, which has a capacitance range",
        caption: (
          <>
            The Fluke 115 reads capacitance from 1 nF up to 9,999 µF. See our{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "safety", label: "Discharge first: how much energy is stored" },
        { id: "types", label: "Types, failure causes and visual signs" },
        { id: "causes", label: "Why a capacitor reading looks wrong" },
        { id: "steps", label: "Step-by-step test" },
        { id: "symbol", label: "The capacitor symbol on a multimeter dial" },
        { id: "voltmeter", label: "Testing with the voltmeter range" },
        { id: "analog", label: "Testing with an analog multimeter" },
        { id: "in-circuit", label: "In-circuit readings and parallel parts" },
        { id: "tolerance", label: "Is the reading inside tolerance?" },
        { id: "esr", label: "Aging electrolytics and ESR" },
        { id: "how-meters-measure", label: "How a meter measures capacitance" },
        { id: "reads-high", label: "Why a reading comes out higher than marked" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "Can you test a capacitor with a voltmeter?",
          a: "Only partly. A plain voltmeter has no capacitance range, so it can't give you a microfarad value. What it can do: charge the capacitor briefly through a resistor and watch the voltage climb toward the source voltage, then discharge it and watch the voltage drop — a cap that won't hold a charge at all, or that reads zero resistance to charge, is shorted or open. For an actual value against tolerance, you need a meter with a capacitance (F) range.",
        },
        {
          q: "Do I need a capacitor checker, or is a multimeter enough?",
          a: "For most home and hobby repairs, a multimeter with a capacitance range is enough: it reads value against tolerance on anything from about 1 nF up to its top range. A dedicated capacitor checker or LCR meter is worth buying when you work on small picofarad parts, need tighter accuracy, or want ESR readings on electrolytics, which an ordinary multimeter cannot give you.",
        },
        {
          q: "Can a capacitor read the correct microfarads and still be bad?",
          a: "Yes. A capacitance range measures stored charge, not internal resistance. An electrolytic that has dried out can still show close to its marked value while its equivalent series resistance has climbed enough to cause ripple, hum or a power supply that will not start. If the symptom fits and the value looks fine, check ESR with a dedicated ESR meter or simply replace the part.",
        },
        {
          q: "How long should a multimeter take to measure a large capacitor?",
          a: "Small values settle almost instantly, but large electrolytics take longer because the meter charges them with a modest test current and times the result. Several seconds for a few thousand microfarads is normal. Wait for the number to stop changing before you write it down, and do not move the probes while it is still counting.",
        },
        {
          q: "Do I need to observe polarity when testing a capacitor?",
          a: "For electrolytic and tantalum capacitors, put the red lead on the positive terminal and black on the negative, marked by the stripe on the can. The meter's test voltage is low, so a reversed connection is unlikely to damage the part, but it can give a less stable reading. Ceramic and film capacitors are not polarized, so either way round works.",
        },
        {
          q: "What does OL mean in capacitance mode?",
          a: "OL in capacitance mode usually means the value is above the range the meter can measure, or the part is shorted so the meter cannot charge it. Check the maker's maximum capacitance in the manual. If the capacitor is well within that limit and still shows OL, measure it in ohms; a near-zero resistance confirms an internal short.",
        },
        {
          q: "Can I test a capacitor with an analog multimeter?",
          a: "An analog meter on a high ohms range gives a clear charge kick on electrolytics: the needle swings toward zero ohms, then drifts back toward infinity as the part charges. A larger capacitor gives a slower return. That shows the part is not open or shorted, but it gives no number, so a digital capacitance range is still needed to check value against tolerance.",
        },
        {
          q: "How long does a capacitor last?",
          a: "Film and ceramic capacitors often outlast the equipment. Aluminum electrolytics are the wear item: makers rate them in hours at maximum temperature, commonly 1,000 to 10,000 hours at 85 or 105 °C, and a common rule of thumb doubles that life for every 10 °C cooler. A 2,000-hour, 105 °C part running at 65 °C works out to about 32,000 hours, under four years of continuous use.",
        },
        {
          q: "Can a bad capacitor damage other parts of an appliance?",
          a: "It can. A failed motor run capacitor makes the motor hum, draw high current and overheat its windings. A dried-out filter capacitor in a power supply lets ripple through, stressing regulators and the circuits they feed. A shorted capacitor can blow a fuse or burn a board trace. Replacing a suspect capacitor early is usually far cheaper than the part it would take with it.",
        },
        {
          q: "Does a capacitor's reading change as it deteriorates?",
          a: "Yes, but slowly and not always in the reading you expect. Electrolytics typically lose capacitance as the electrolyte dries, while their ESR and leakage rise. Motor run capacitors drift low, and a reading more than about 6 to 10 percent under the label is a common replacement point. A part can sit inside tolerance on capacitance and still be failing on ESR.",
        },
        {
          q: "What does a bad capacitor look like?",
          a: "On electrolytics, look for a domed or split top vent, brown crust or residue around the base, a swollen sleeve, or a can lifting off the board. Motor run capacitors bulge at the top or leak oil. Ceramic chips can crack. Plenty of failed capacitors look perfect, though, so a clean appearance never clears a part; measure it.",
        },
        {
          q: "How do you test a capacitor at home without a capacitance meter?",
          a: "Use the charge-and-hold voltmeter test on this page: charge the capacitor from a battery through a resistor, disconnect it, and watch the DC voltage hold or fall. Or use the ohms range and watch the reading climb as the meter charges the part. Neither gives a microfarad value, but both catch the most common failures: shorted, open and badly leaky capacitors.",
        },
        {
          q: "Why is my capacitance reading higher than the marked value?",
          a: "Often it is simply inside a wide tolerance: many electrolytics are ±20%, and some ceramic types allow +80%. On small values, the test leads and your fingers add a few picofarads. In circuit, parts in parallel add their capacitance to the reading. A reading far above tolerance on a lifted, discharged part is unusual and worth repeating with the leads nulled.",
        },
        {
          q: "How do I read the value printed on a capacitor?",
          a: "Electrolytics print it plainly, such as 470 µF 35 V. Small ceramic and film parts use a three-digit code in picofarads: the first two digits are the value and the third is the number of zeros, so 104 is 10 followed by four zeros, 100,000 pF or 100 nF. A following letter gives tolerance: J ±5%, K ±10%, M ±20%. Motor capacitors print µF or MFD directly.",
        },
        {
          q: "What is the symbol for microfarad on a capacitor?",
          a: "Microfarad is written µF, using the Greek letter mu. Because µ is awkward to print, older parts and schematics often use uF or mfd instead, and many motor run capacitors say MFD; all mean the same unit. Small ceramics skip the unit and use a three-digit code in picofarads, so 104 means 10 followed by four zeros: 100,000 pF, which is 100 nF or 0.1 µF.",
        },
        {
          q: "Is testing a capacitor in circuit or with an ESR meter more accurate?",
          a: "They answer different questions. A multimeter's capacitance range reads value, and in circuit it adds every parallel capacitor and suffers from leakage, so it is the least accurate option. An ESR meter uses a small high-frequency signal that largely ignores parallel parts, so it is far more useful in circuit for spotting dried-out electrolytics. For a definite value, lift one leg and measure out of circuit.",
        },
        {
          q: "Is an analog or a digital multimeter better for testing capacitors?",
          a: "A digital meter with a capacitance range is better for almost every job, because it gives a number you can check against the marked tolerance. An analog meter is still handy for a quick go/no-go on large electrolytics, since the needle's kick and slow return show charging more clearly than a changing digit. It cannot give a value and shows nothing on small ceramics.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-a-ceramic-capacitor-with-a-multimeter",
          title: "How to Check a Ceramic Capacitor",
          desc: "Reading 104-style codes and testing small pF and nF parts.",
        },
        {
          href: "/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter",
          title: "How to Test a Fan Motor Capacitor",
          desc: "Run capacitors in HVAC units and ceiling fans, including dual caps.",
        },
      ]}
    >
      <Callout title="Stored charge can hurt you after the power is off">
        <ul className="space-y-2 list-disc pl-5">
          <li>Unplug the equipment, then check the capacitor terminals in DC volts before touching them.</li>
          <li>Bleed the charge through a resistor, never a screwdriver. A dead short can weld metal, throw sparks and damage the part.</li>
          <li>
            Microwave ovens, old CRT sets, flash units and large power supplies can hold lethal energy. If you are
            not sure how to discharge a specific part, leave it to a qualified technician.
          </li>
        </ul>
      </Callout>

      <section id="safety" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Discharge first: how much energy is stored</h2>
        <p className="text-muted leading-7 mb-4">
          The energy in a charged capacitor is E = ½CV², so voltage matters far more than size. A 100 µF
          capacitor on a 25 V rail holds about 0.03 joules, roughly nothing. A 470 µF bulk capacitor sitting at
          400 V after the rectifier in a mains power supply holds ½ × 0.00047 × 400² ≈ 37.6 J, enough for a
          painful and dangerous shock and enough to blow the input protection on many meters if you put them in
          a resistance or capacitance range across it. The chart shows how quickly the numbers grow. These are
          worked examples from the formula, not measurements.
        </p>
        <Figure caption="Stored energy E = ½CV² for four example capacitors (log scale). Worked examples, not measured values.">
          <BarChart
            log
            items={[
              { label: "100 µF at 25 V (logic board)", value: 0.031, display: "0.03 J" },
              { label: "470 µF at 50 V (audio amp)", value: 0.59, display: "0.59 J" },
              { label: "2,200 µF at 63 V (linear supply)", value: 4.4, display: "4.4 J" },
              { label: "470 µF at 400 V (mains SMPS)", value: 37.6, display: "37.6 J", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          A resistor discharges the part along an exponential curve with time constant τ = R × C. After five
          time constants, under 1% of the starting voltage is left. For the 470 µF supply capacitor and a
          10 kΩ resistor, τ = 10,000 × 0.00047 = 4.7 s, so allow about 24 s. The resistor briefly sees
          V²/R = 400² ÷ 10,000 = 16 W at the moment of contact, which is why a 1/4 W part can crack; use a
          power resistor with insulated clip leads, or a purpose-made discharge tool. Then confirm the
          terminals read close to 0 V DC before going further.
        </p>
      </section>

      <section id="types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Capacitor types, why they fail and the visual signs</h2>
        <p className="text-muted leading-7 mb-4">
          Capacitors split into two groups that you test slightly differently. Polarized types (aluminum
          electrolytics and tantalums) have a marked negative lead and must be connected the right way round,
          by the meter as well as by the circuit. Non-polarized types (ceramic, film and AC motor capacitors)
          work either way. Knowing which you have tells you how it usually dies:
        </p>
        <DataTable
          head={["Type", "Polarized?", "Typical range", "Usual failure"]}
          rows={[
            ["Aluminum electrolytic", "Yes", "1 µF – 10,000 µF+", "Dries out: capacitance falls, ESR rises, vent bulges"],
            ["Tantalum", "Yes", "0.1 µF – 1,000 µF", "Fails short, sometimes burning, after a surge or reverse voltage"],
            ["Ceramic (MLCC)", "No", "1 pF – 100 µF", "Cracks from board flex or heat and goes short or open"],
            ["Film", "No", "1 nF – 100 µF", "Very durable; slowly loses value after overvoltage events"],
            ["Motor run (HVAC, fans)", "No", "1.5 µF – 80 µF", "Drifts low with heat, bulges, motor hums or won't start"],
          ]}
        />
        <p className="text-muted leading-7 mt-4 mb-4">
          The causes are few and predictable: heat (the biggest one for electrolytics), voltage above the
          rating, reverse polarity on a polarized part, ripple current higher than the design allows, and plain
          age. Before you reach for the meter, look the part over:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-muted leading-7 mb-4">
          <li>A domed or split top on an electrolytic can (the scored vent is designed to open under pressure).</li>
          <li>Brown or crusty residue at the base, or a can sitting crooked on its leads.</li>
          <li>A bulged top or oily film on a motor run capacitor.</li>
          <li>Scorch marks or a cracked body on a tantalum or ceramic chip.</li>
        </ul>
        <p className="text-muted leading-7">
          Any of those is enough to replace the part, but no visible damage proves nothing: many electrolytics
          fail with a flat, clean top. For the common HVAC case, our{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            fan motor capacitor guide
          </Link>{" "}
          covers dual run capacitors and their terminals.
        </p>
      </section>

      <section id="causes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Why a capacitor reading looks wrong</h2>
        <p className="text-muted leading-7 mb-4">
          Before you order a replacement, rule out the measurement. These six causes explain most cases where a
          healthy capacitor appears to &quot;test bad&quot;. The left column is what you see; work across the row.
        </p>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["Reads 15–20% low or high", "Normal factory tolerance", "Look for a tolerance letter or ±% on the body", "Accept anything inside the band"],
            ["Tiny part reads 0 or a few pF too many", "Lead and stray capacitance, or below the meter's resolution", "Read the meter with leads open; check its lowest range", "Use REL/zero, short leads, or an LCR meter"],
            ["OL or blank on a big electrolytic", "Above the meter's maximum range", "Compare the marked µF with the manual's top range", "Use a meter with a higher range"],
            ["Reads far higher in-circuit", "Other capacitors in parallel", "Lift one leg and measure again", "Always confirm out of circuit"],
            ["Number jumps or the meter warns", "Leftover charge on the part", "DC volts across the terminals", "Discharge through a resistor, then retest"],
            ["Value fine, circuit still faulty", "Aged electrolytic with high ESR", "Bulged vent, ESR meter, or swap test", "Replace with same µF, voltage and temperature rating"],
          ]}
        />
        <KeyIdea title="A capacitance reading is a range check, not a pass/fail score">
          Compare the reading with the marked value plus or minus its tolerance. A 100 µF ±20% electrolytic that
          reads 84 µF is in specification. One that reads 30 µF, OL, or 0 Ω is not.
        </KeyIdea>
      </section>

      <section id="steps" className="scroll-mt-28 space-y-8">
        <div>
          <StepHeading n={1}>Power down and discharge</StepHeading>
          <p className="text-muted leading-7">
            Unplug the equipment and wait a minute; many supplies have bleeder resistors that do some of the
            work. Measure DC volts across the capacitor. If it reads more than a volt or two, bleed it through
            a resistor as described above and measure again. Leftover charge upsets a capacitance reading, so an
            erratic number at this stage is a clue to discharge again rather than a fault in the part.
          </p>
        </div>
        <div>
          <StepHeading n={2}>Lift one leg, or remove the part</StepHeading>
          <p className="text-muted leading-7">
            Desolder one lead of a through-hole capacitor and bend it clear of its pad, or remove a surface-mount
            part fully. One free leg is enough to break every parallel path. If that is not practical, treat the
            in-circuit result only as a hint and read the section below on what parallel parts do to it.
          </p>
        </div>
        <div>
          <StepHeading n={3}>Read the markings</StepHeading>
          <p className="text-muted leading-7">
            Note the capacitance, voltage and tolerance. Electrolytics print the value directly, such as
            470 µF 25 V, often with M for ±20%. Film and ceramic parts use a three-digit code plus a letter: J is
            ±5%, K is ±10% and M is ±20%. Write the acceptable window down before you measure so the meter
            cannot anchor your judgment.
          </p>
        </div>
        <div>
          <StepHeading n={4}>Zero the leads on small values</StepHeading>
          <p className="text-muted leading-7">
            For anything under about 1 nF, hold the leads where you will use them, with the tips apart, and
            note what the meter shows. That is the capacitance of the leads and the meter input. If your meter
            has a relative (REL or Δ) button, press it now so the offset is subtracted automatically.
          </p>
        </div>
        <div>
          <StepHeading n={5}>Measure in capacitance mode</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Select the capacitance range, connect red to the positive lead of a polarized part, and wait for the
            reading to settle. Large values can take several seconds to appear.
          </p>
          <div className="max-w-xs mx-auto">
            <Figure caption="Illustrative reading: a 100 µF ±20% capacitor showing 92.4 µF, comfortably inside its 80–120 µF window.">
              <MeterReadout value="92.4" unit="µF" mode="CAPACITANCE" />
            </Figure>
          </div>
        </div>
        <div>
          <StepHeading n={6}>No capacitance mode? Use ohms as a short/open check</StepHeading>
          <p className="text-muted leading-7">
            Set a high resistance range and connect the probes. A good electrolytic reads low at first and climbs
            toward OL as the meter&apos;s small test current charges it. A reading that sticks near 0 Ω means a
            short; an instant OL on a large electrolytic suggests an open part. Small ceramics charge too fast
            for this to show anything, so it only works on larger values.
          </p>
        </div>
      </section>

      <section id="symbol" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">What is the capacitor symbol on a multimeter?</h2>
        <p className="text-muted leading-7 mb-4">
          The capacitance setting is marked with the capacitor schematic symbol: two short parallel bars
          (–||–), or one straight and one curved bar (–|(–) borrowed from the polarized-capacitor symbol.
          Some dials print a plain F, nF or µF instead. On many meters it shares a dial position with
          resistance or diode test, so you turn to that position and press the SELECT or FUNC button until the
          display shows nF or µF.
        </p>
        <p className="text-muted leading-7">
          If none of those marks is on the dial, the meter has no capacitance range, and you are left with the
          voltmeter and ohms checks below, which catch shorts, opens and heavy leakage but give no value. A
          stand-alone capacitor checker or LCR meter does that one job more precisely than a general meter, and
          better units add pF ranges and ESR. For appliance and board repair, a multimeter whose capacitance
          range reaches a few thousand microfarads covers most parts; the meters at the bottom of this page
          are examples.
        </p>
      </section>

      <section id="voltmeter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Testing a capacitor with the voltmeter range</h2>
        <p className="text-muted leading-7 mb-4">
          If your meter has no capacitance range, its DC volts range can still show whether a capacitor stores
          and holds charge. You charge it from a known low voltage, then watch how fast that voltage falls.
          A good capacitor holds it; a leaky one lets it collapse; a shorted one never charges at all.
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-muted leading-7 mb-4">
          <li>Discharge the capacitor and remove it, or lift one leg.</li>
          <li>Pick a source well under its voltage rating, such as a 9 V battery for a part rated 16 V or more. Never exceed the printed voltage.</li>
          <li>Connect the battery through a resistor of about 1 kΩ, positive to the capacitor&apos;s positive lead, for a few seconds.</li>
          <li>Disconnect the battery and immediately measure across the capacitor on DC volts.</li>
          <li>Watch the reading for 10 to 30 seconds.</li>
        </ol>
        <p className="text-muted leading-7 mb-4">
          The numbers tell you what to expect. Charging time is set by the time constant, resistance times
          capacitance: 1 kΩ × 100 µF = 0.1 s, and a capacitor is about 99% charged after five time constants,
          so half a second is plenty. Once disconnected, the meter itself becomes the load. With a typical
          10 MΩ input, the time constant is 10 MΩ × 100 µF = 1,000 s, so a healthy 100 µF part should lose
          only a few percent of its voltage in 30 seconds. A reading that halves within a few seconds points to
          heavy internal leakage.
        </p>
        <DataTable
          head={["What the voltmeter shows", "Likely condition"]}
          rows={[
            ["Starts near the battery voltage, falls slowly", "Good"],
            ["Starts near the battery voltage, falls within seconds", "Leaky; replace"],
            ["Reads 0 V or close to it", "Shorted or open; confirm with the ohms test"],
            ["Small part (under about 1 µF) drops fast", "Normal: the meter's own load drains small values quickly"],
          ]}
        />
      </section>

      <section id="analog" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">How to test a capacitor with an analog multimeter</h2>
        <p className="text-muted leading-7 mb-4">
          An analog multimeter has no capacitance range, but its moving needle makes the charging of a capacitor
          easy to watch. On the ohms ranges the meter pushes a small current from its internal battery through
          the part. An empty capacitor accepts that current freely, so it first looks like a short, then looks
          more and more like an open circuit as it charges. The needle shows exactly that: a quick swing toward
          0 Ω followed by a steady drift back toward infinity.
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-muted leading-7 mb-4">
          <li>Discharge the capacitor and lift it out of the circuit, as in steps 1 and 2 above.</li>
          <li>
            Zero the meter: short the probes on the ohms range and turn the zero-adjust knob until the needle
            sits on 0 Ω. Repeat whenever you change range, because the internal battery ages.
          </li>
          <li>
            Pick a range that suits the size. Larger capacitors need a lower ohms range to charge in a sensible
            time: R×100 or R×1k for hundreds of microfarads, R×10k for a few microfarads.
          </li>
          <li>
            Connect the probes. On many analog meters the black lead carries the battery&apos;s positive side in
            ohms mode, the reverse of a digital meter, so for an electrolytic the black lead goes on the + lead.
            Your meter&apos;s manual confirms which way round it is.
          </li>
          <li>
            Watch the needle. Then discharge the part, swap the probes and repeat; a healthy capacitor kicks the
            same way both times.
          </li>
        </ol>
        <DataTable
          head={["Needle behavior", "What it means", "Verdict"]}
          rows={[
            ["Swings toward 0 Ω, then returns slowly to infinity", "Capacitor charges and then blocks DC", "Good (value still unknown)"],
            ["Swings toward 0 Ω and stays there", "Dielectric has broken down", "Shorted, replace"],
            ["Never moves on a large electrolytic", "No charging current flows", "Open, replace"],
            ["Returns but stops partway up the scale", "Current keeps leaking through", "Leaky, replace"],
            ["Bigger kick and slower return than a new part", "More capacitance than marked", "Compare with a known good part"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The charging time follows the RC time constant, τ = R × C. On an R×1k range an analog meter&apos;s
          internal resistance is typically in the tens of kilohms; take 20 kΩ as an illustrative figure. A
          100 µF capacitor then gives τ = 20,000 × 0.0001 = 2 s, and the needle needs roughly 5τ, about 10
          seconds, to settle. A 1 µF part on the same range settles in about 0.1 s, too fast to see, which is
          why you move to R×10k for small values and why parts under about 0.1 µF show no kick at all. So the
          analog method tells you open, shorted or leaky; it cannot tell a 100 µF part from a 68 µF one, and a
          digital capacitance range is still the test for tolerance.
        </p>
      </section>

      <section id="in-circuit" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">In-circuit readings and parallel parts</h2>
        <p className="text-muted leading-7 mb-4">
          Capacitors in parallel add. When the meter&apos;s probes sit across a capacitor that is still soldered
          in, it also sees every other capacitor connected between the same two nodes, which on a power rail
          can be several. Resistors across the same nodes leak away the meter&apos;s charging current, which
          makes the reading unstable or simply wrong.
        </p>
        <Figure caption="In circuit, the meter sees the target capacitor plus everything wired across the same two nodes. Values are illustrative.">
          <svg
            viewBox="0 0 360 200"
            className="w-full h-auto"
            role="img"
            aria-label="Circuit diagram: a multimeter in capacitance mode connected across a 10 microfarad capacitor that is still soldered to a board; a 1 microfarad capacitor, a 100 nanofarad capacitor and a 4.7 kilohm resistor share the same two rails, so the meter reads about 11.1 microfarads plus leakage instead of 10"
          >
            <g className="stroke-foreground" strokeWidth="1.6" fill="none">
              <line x1="40" y1="40" x2="330" y2="40" />
              <line x1="40" y1="140" x2="330" y2="140" />
              {/* target C */}
              <line x1="90" y1="40" x2="90" y2="84" />
              <line x1="90" y1="96" x2="90" y2="140" />
              {/* C2 */}
              <line x1="170" y1="40" x2="170" y2="84" />
              <line x1="170" y1="96" x2="170" y2="140" />
              <line x1="158" y1="84" x2="182" y2="84" />
              <line x1="158" y1="96" x2="182" y2="96" />
              {/* C3 */}
              <line x1="240" y1="40" x2="240" y2="84" />
              <line x1="240" y1="96" x2="240" y2="140" />
              <line x1="228" y1="84" x2="252" y2="84" />
              <line x1="228" y1="96" x2="252" y2="96" />
              {/* R */}
              <line x1="310" y1="40" x2="310" y2="70" />
              <rect x="302" y="70" width="16" height="40" />
              <line x1="310" y1="110" x2="310" y2="140" />
            </g>
            <g className="stroke-accent" strokeWidth="2.4">
              <line x1="76" y1="84" x2="104" y2="84" />
              <line x1="76" y1="96" x2="104" y2="96" />
            </g>
            <text x="112" y="94" fontSize="10" className="fill-accent">10 µF</text>
            <text x="186" y="94" fontSize="10" className="fill-foreground">1 µF</text>
            <text x="256" y="94" fontSize="10" className="fill-foreground">100 nF</text>
            <text x="324" y="94" fontSize="10" className="fill-foreground">4.7k</text>
            <circle cx="60" cy="40" r="3" className="fill-accent" />
            <circle cx="60" cy="140" r="3" className="fill-foreground" />
            <line x1="60" y1="40" x2="20" y2="20" className="stroke-accent" strokeWidth="1.4" />
            <line x1="60" y1="140" x2="20" y2="180" className="stroke-foreground" strokeWidth="1.4" />
            <text x="40" y="30" fontSize="9" className="fill-muted">+ probe</text>
            <text x="40" y="160" fontSize="9" className="fill-muted">COM probe</text>
            <text x="120" y="172" fontSize="10" className="fill-foreground">Meter sees 10 + 1 + 0.1 = 11.1 µF</text>
            <text x="120" y="188" fontSize="9" className="fill-muted">plus leakage through the resistor</text>
          </svg>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The arithmetic is simple: 10 µF + 1 µF + 0.1 µF = 11.1 µF, an 11% error before the resistor makes
          things worse. On a motherboard rail with dozens of decoupling capacitors, the number can be many times
          the marked value of any single part. An in-circuit reading that is lower than the marked value is
          more telling, because parallel parts can only add capacitance, so a low reading points at the target
          or at leakage. Even then, confirm it with the part lifted.
        </p>
        <h3 className="text-lg font-semibold mt-6 mb-2">Quick in-circuit checks for polar and nonpolar capacitors</h3>
        <p className="text-muted leading-7 mb-4">
          You can still learn a lot without desoldering. With the board unplugged and discharged, a resistance
          reading that stays at or near 0 Ω in both probe directions points to a shorted capacitor, the most
          common hard failure of tantalum and multilayer ceramic parts. Because a short on a rail also shorts
          every other part across that rail, follow up by lifting the suspect, or by powering the rail from a
          current-limited supply and feeling for the part that warms up.
        </p>
        <p className="text-muted leading-7">
          Polarized electrolytics and tantalums have a positive lead; the stripe marks negative. In circuit, put
          the red probe on the positive side so the meter&apos;s test voltage charges the part the right way, and
          expect a resistance reading that rises slowly as it charges through the surrounding circuit. Nonpolar
          ceramic and film capacitors can be probed either way round, but their small values charge almost
          instantly, so in circuit you can only rule out a dead short. Motor run capacitors, which are also
          nonpolar, are always tested with their wires removed; our guide to{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            testing a fan motor capacitor
          </Link>{" "}
          covers those.
        </p>
      </section>

      <section id="tolerance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Is the reading inside tolerance?</h2>
        <p className="text-muted leading-7 mb-4">
          Capacitors are made to much looser tolerances than resistors. Typical figures, which vary by series
          and maker, are ±20% for aluminum electrolytics, ±10% or ±20% for tantalum, ±5% or ±10% for film and
          anywhere from ±5% to a very wide −20/+80% for some high-capacitance ceramics. Ceramic X7R and Y5V
          parts also lose capacitance with DC bias and temperature, so a datasheet is the final word. The table
          turns typical markings into the reading window you should accept.
        </p>
        <DataTable
          head={["Marked value", "Tolerance", "Accept a reading between", "Typical type"]}
          mono={[0, 2]}
          rows={[
            ["100 µF", "±20% (M)", "80 – 120 µF", "Aluminum electrolytic"],
            ["470 µF", "±20% (M)", "376 – 564 µF", "Aluminum electrolytic"],
            ["10 µF", "±10% (K)", "9 – 11 µF", "Tantalum"],
            ["1 µF", "±5% (J)", "0.95 – 1.05 µF", "Film"],
            ["100 nF (104)", "±10% (K)", "90 – 110 nF", "X7R ceramic"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Remember that the meter has its own error on top. Fluke specifies the 115&apos;s 100 µF to 1,000 µF
          readings at 1.9% + 2 counts, and its accuracy above 1,000 µF is much looser. Stack that on the part
          tolerance and a reading a few percent outside the printed window is not proof of failure. Small pF
          parts also run into resolution: the 115&apos;s lowest capacitance range is 1,000 nF with 1 nF
          steps, so a 47 pF part is simply too small for it, and the display will read near zero even though
          the capacitor is fine. Use an LCR meter or a meter with a pF range for those.
        </p>
      </section>

      <section id="esr" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Aging electrolytics and ESR</h2>
        <p className="text-muted leading-7">
          Aluminum electrolytics wear out. Heat slowly dries the electrolyte, and the first thing that suffers
          is equivalent series resistance (ESR), the small resistance in series with the ideal capacitor. A
          filter capacitor whose ESR has risen will still show its marked microfarads on a multimeter, yet it
          can no longer smooth ripple, so a supply hums, a monitor clicks on and off, or a router reboots.
          Your multimeter cannot measure ESR. Look for a domed or leaking vent on top of the can, measure ESR
          with a dedicated ESR meter, or swap the part for one with the same capacitance, an equal or higher
          voltage rating and the same temperature rating (105 °C if the original was). If the capacitance reads
          well below tolerance as well, the part is far gone and the decision is easy.
        </p>
      </section>

      <section id="how-meters-measure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">How a meter measures capacitance</h2>
        <p className="text-muted leading-7 mb-4">
          Most handheld meters measure capacitance by charging the part with a known, constant current and timing
          how long its voltage takes to rise by a set amount. Because a capacitor&apos;s voltage climbs at a rate of
          current divided by capacitance, the meter can turn that time into microfarads: C = I × t ÷ V. As an
          illustration, charging at 10 µA through a 1 V rise in 0.1 s means C = 0.00001 × 0.1 ÷ 1 = 1 µF. Larger
          capacitors take proportionally longer, which is why a few thousand microfarads can take several seconds
          to settle, and why meters switch to higher test currents on their top ranges.
        </p>
        <DataTable
          head={["Capacitor type", "Typical range", "What to expect on the meter"]}
          rows={[
            ["Ceramic (marked 101 to 105)", "100 pF to 1 µF", "Fast reading; lead capacitance matters below about 100 pF"],
            ["Film (signal, snubber)", "1 nF to 10 µF", "Stable, close to marked value"],
            ["Aluminum electrolytic", "1 µF to tens of thousands µF", "Slower on large values; wide tolerance"],
            ["Motor run capacitor", "2 to 80 µF", "Should sit within ±5% or ±6%"],
            ["Motor start capacitor", "About 80 to 400 µF", "Marked as a range; must fall inside it"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          For three-digit codes on small parts, see{" "}
          <Link href="/multimeters/how-to-check-a-ceramic-capacitor-with-a-multimeter" className={link}>
            how to check a ceramic capacitor
          </Link>
          . For motor capacitors marked with a µF range, our guide to{" "}
          <Link href="/multimeters/how-to-test-a-start-capacitor-with-a-multimeter" className={link}>
            testing a start capacitor
          </Link>{" "}
          covers the pass window and bleeder resistors.
        </p>
      </section>

      <section id="reads-high" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Why a reading comes out higher than marked</h2>
        <p className="text-muted leading-7">
          A low reading is the usual failure sign, so a high one surprises people. There are four common reasons.
          First, tolerance: a 100 µF electrolytic marked ±20% can legitimately read anywhere from 80 to 120 µF, and
          some general-purpose ceramic types are specified at +80%/−20%. Second, stray capacitance: on picofarad
          parts, the leads and your fingers on the probes can add several picofarads, so null the leads with the
          REL button and don&apos;t touch the metal. Third, parallel parts: in circuit, every capacitor connected
          across the same two points adds to the total. Fourth, temperature and age: some ceramic dielectrics change
          value noticeably with temperature. If a lifted, discharged part reads far above tolerance with nulled leads,
          repeat the measurement; a genuinely high reading on a large electrolytic sometimes comes with high leakage,
          which is a reason to replace it.
        </p>
      </section>

      <section id="which-meter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Which meter to use</h2>
        <p className="text-muted leading-7 mb-5">
          Any meter with a capacitance range will check value against tolerance. The figure that separates
          them is the top of the range. The Fluke 179 reads to 10,000 µF, enough for large audio and supply
          filter cans; the Fluke 115 goes to 9,999 µF; the Fluke 17B+ and 15B+ stop at 1,000 µF, which covers
          most board-level work but not a big power supply reservoir. For capacitors you meet on HVAC equipment,
          see{" "}
          <Link href="/multimeters/how-to-test-a-fan-motor-capacitor-with-a-multimeter" className={link}>
            the fan motor capacitor guide
          </Link>
          , and for small ceramics,{" "}
          <Link href="/multimeters/how-to-check-a-ceramic-capacitor-with-a-multimeter" className={link}>
            the ceramic capacitor guide
          </Link>
          . If you are new to meters, start with{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>
          .{" "}
          To compare meters with a capacitance range for board-level work, see our{" "}
          <Link href="/multimeters/best-multimeters-for-electronics-repair" className={link}>
            best multimeters for electronics repair
          </Link>
          .
        </p>
        {/* Fluke 115 capacitance 1,000 nF lowest range (1 nF resolution), 9,999 µF top, 1.9% + 2 for 100–1,000 µF per https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-115 */}
        <ProductStrip
          title="Meters with a capacitance range"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS digital multimeter",
              href: "/multimeters/fluke-115-review",
              note: "Capacitance from 1 nF to 9,999 µF, True RMS, CAT III 600V. Hands-on tested.",
            },
            {
              name: "Fluke 179",
              image: fluke179.image,
              alt: "Fluke 179 True RMS digital multimeter with bar graph",
              href: "/multimeters/best-multimeters",
              note: "Capacitance to 10,000 µF for big filter capacitors, plus CAT IV 600V.",
            },
            {
              name: "Extech EX330",
              image: ex330.image,
              alt: "Extech EX330 mini auto-ranging multimeter",
              href: "/multimeters/extech-ex330-review",
              note: "Compact meter with capacitance, temperature and built-in NCV.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
