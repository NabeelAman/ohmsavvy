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
  "Power off, isolate the part, zero the leads on low values, then read ohms and compare it with the marked value and tolerance. Why in-circuit readings run low.";

export const metadata = buildMetadata({
  title: "How to Measure Resistance With a Multimeter",
  description,
  path: "/multimeters/how-to-measure-resistance-with-a-multimeter",
});

const fluke115 = picks.find((p) => p.name === "Fluke 115")!;
const fluke179 = picks.find((p) => p.name === "Fluke 179")!;
const km200s = picks.find((p) => p.name === "KAIWEETS KM200s")!;

const link = "text-accent hover:underline";

export default function HowToMeasureResistanceWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Measure Resistance With a Multimeter"
      description={description}
      published="2026-11-06"
      updated="2026-11-06"
      path="/multimeters/how-to-measure-resistance-with-a-multimeter"
      category="multimeters"
      intro={
        <>
          Power the circuit off, free at least one end of the part from the rest of the circuit, select the
          ohms (Ω) range, and touch a probe to each end. The display shows the resistance in ohms; compare it
          with the value printed or color-coded on the part, allowing for its tolerance. A multimeter measures
          resistance by pushing a small known current through the part and reading the voltage that current
          produces, which is also why it only works with the power off.
        </>
      }
      aside={{
        image: fluke115.image,
        alt: "Fluke 115 digital multimeter set to the resistance range",
        caption: (
          <>
            The Fluke 115&apos;s ohms range reads to 40 MΩ. See our{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>
              Fluke 115 review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "safety", label: "Power off, and why it matters" },
        { id: "steps", label: "Step-by-step test" },
        { id: "color-code", label: "Reading the value against tolerance" },
        { id: "causes", label: "Why a resistance reading looks wrong" },
        { id: "in-circuit", label: "In-circuit readings and parallel paths" },
        { id: "analog", label: "Using an analog multimeter" },
        { id: "reference-values", label: "What common readings mean" },
        { id: "low-values", label: "Measuring very low resistance" },
        { id: "which-meter", label: "Which meter to use" },
      ]}
      faq={[
        {
          q: "Why does my multimeter show OL when measuring resistance?",
          a: "OL (over limit) means the reading is above what the selected range can show, or the circuit is open. On a manual-ranging meter, step up to a higher range; on an auto-ranging meter, OL on every range usually means an open component, a broken wire, or probes not making contact. Check the probes on bare metal before assuming the part has failed.",
        },
        {
          q: "Can I measure resistance with the circuit powered on?",
          a: "No. The ohms range works by applying the meter's own small test current and assumes that's the only current present. An external voltage source on the same path adds current the meter didn't expect, giving a meaningless reading and risking damage to the meter's resistance circuit. Switch off and verify with a voltage check first, the same rule that applies to continuity mode.",
        },
        {
          q: "Why do my test leads add resistance to the reading?",
          a: "Test leads and probe contact aren't zero ohms; a typical pair might add a few tenths of an ohm to a few ohms depending on length, gauge, and connector condition. That's negligible against a 1 kΩ resistor but can matter against a 1 Ω or smaller part. Touch the probe tips together first to see your own leads' contribution, and use a REL/zero function if the meter has one.",
        },
        {
          q: "Does resistance change with temperature?",
          a: "Yes, for most materials. Standard metal-film and wirewound resistors are built to a stated tolerance at a reference temperature and drift slightly with heat; a part that's warm from recent use, or being measured near a heat-producing component, can read a little outside its tolerance band until it cools. Let a part return to room temperature before treating a borderline reading as a failure.",
        },
        {
          q: "What's the difference between resistance and continuity mode for this?",
          a: "Continuity mode is the same underlying measurement with a beep added at a low-resistance cutoff, meant for a fast pass/fail check on wires and switches. The ohms range shows the actual number across its full range, which is what you need to compare a resistor's reading against its marked value and tolerance rather than just confirming a path is closed.",
        },
        {
          q: "Why does a potentiometer or variable resistor read strangely?",
          a: "A pot's resistance depends on wiper position, so measure between the two outer terminals for its total rated value, and between the wiper and either outer terminal to confirm it changes smoothly as you turn it. A reading that jumps or drops to zero partway through its travel points to a worn or dirty track rather than a meter problem.",
        },
        {
          q: "What does a 0 ohm reading mean on a multimeter?",
          a: "It means the meter sees essentially no resistance between the probes: a solid conductor, a closed switch, an intact fuse, or a short where there should be resistance. Real meters rarely show exactly 0.00 because the leads add about 0.1 to 0.5 Ω. If shorting the probes together already reads 0.3 Ω, a part reading 0.3 Ω is effectively zero.",
        },
        {
          q: "What resistance is considered a short?",
          a: "It depends on what should be there. Between a power rail and ground on a board, a few ohms or less usually signals a short, while a healthy rail tends to read hundreds of ohms or more. Across a motor winding that should read 10 Ω, a reading of 0.5 Ω suggests shorted turns. Compare against a known-good part or the service data rather than one universal number.",
        },
        {
          q: "What is the resistance of a good wire?",
          a: "Very low and predictable from its gauge. Copper 14 AWG is about 2.5 Ω per 1,000 feet, so a 50-foot run reads about 0.13 Ω, which most handheld meters display as lead resistance alone. A wire that reads several ohms or flickers when flexed has a broken strand, a corroded joint or a loose terminal somewhere along it.",
        },
        {
          q: "What resistance reading means a bad ground connection?",
          a: "On a car or appliance chassis, a good ground strap or bonding path should read well under 1 Ω, ideally a tenth of an ohm or so after zeroing the leads. Several ohms means corrosion or a loose bolt. Because a few tenths of an ohm can still drop volts under heavy current, a voltage-drop test under load is the more reliable check on automotive grounds.",
        },
        {
          q: "How many ohms should an insulated conductor read to its neighbor or to ground?",
          a: "On a multimeter it should read OL, meaning beyond the top range, often 40 to 60 MΩ. Any finite reading between two separate conductors points to damaged insulation, moisture or a pinched cable. A multimeter only tests at a few volts, though, so electricians verify insulation with a dedicated insulation tester at 500 V or 1,000 V, where healthy cable reads in the megohms or higher.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-test-continuity-with-a-multimeter",
          title: "How to Test Continuity With a Multimeter",
          desc: "The same measurement, read as a fast pass/fail beep instead of a value.",
        },
        {
          href: "/multimeters/how-to-test-a-capacitor-with-a-multimeter",
          title: "How to Test a Capacitor With a Multimeter",
          desc: "A different range for a different kind of component.",
        },
      ]}
    >
      <Callout title="Power off before measuring resistance">
        <ul className="space-y-2 list-disc pl-5">
          <li>Switch off and unplug the circuit, then confirm with a voltage check before measuring ohms.</li>
          <li>Never measure resistance on anything that could still be connected to mains wiring.</li>
          <li>Discharge any capacitor on the same path first; leftover charge gives an unstable or false reading.</li>
        </ul>
      </Callout>

      <section id="safety" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Power off, and why it matters</h2>
        <p className="text-muted leading-7">
          The ohms range works by sending a small, known test current through the part and measuring the voltage
          that appears across it, then calculating resistance from the two (R = V ÷ I). That calculation only
          holds if the meter&apos;s own current is the only current flowing. A live circuit, a battery still
          connected, or a charged capacitor on the same path adds its own current and voltage into the mix,
          producing a reading that reflects none of them correctly — and on some meters, a genuinely dangerous
          voltage applied to the ohms range can damage the measurement circuit. Isolate the circuit, confirm
          near 0 V with a voltage check, then switch to ohms.
        </p>
      </section>

      <section id="steps" className="scroll-mt-28 space-y-8">
        <div>
          <StepHeading n={1}>Power off and isolate the part</StepHeading>
          <p className="text-muted leading-7">
            Switch off and disconnect power, then free at least one leg of the component from the rest of the
            circuit, exactly as with a capacitance or continuity check. One freed leg is enough to stop the
            meter from reading parallel paths through the rest of the board.
          </p>
        </div>
        <div>
          <StepHeading n={2}>Select the ohms range</StepHeading>
          <p className="text-muted leading-7">
            Turn the dial to Ω. On an auto-ranging meter, that&apos;s the only step; on a manual-ranging meter,
            start on a range higher than the expected value and step down until the display shows real digits
            instead of OL.
          </p>
        </div>
        <div>
          <StepHeading n={3}>Zero the leads for small values</StepHeading>
          <p className="text-muted leading-7 mb-4">
            Touch the probe tips together and note the reading — this is the resistance of your own leads and
            connections, typically a fraction of an ohm up to a couple of ohms depending on lead length and
            condition. For anything under about 10 Ω, that offset matters. If the meter has a REL (relative) or
            zero button, press it now so the offset is subtracted automatically from every reading that follows.
          </p>
          <div className="max-w-xs mx-auto">
            <Figure caption="Illustrative reading: test leads alone showing 0.3 Ω before zeroing, measured by touching the probe tips together.">
              <MeterReadout value="0.3" unit="Ω" mode="OHMS" />
            </Figure>
          </div>
        </div>
        <div>
          <StepHeading n={4}>Touch a probe to each end</StepHeading>
          <p className="text-muted leading-7">
            Hold the probes firmly on bare metal at each end of the part and wait for the display to settle.
            Larger values and higher-resistance ranges can take a moment longer to stabilize than a quick
            continuity check.
          </p>
        </div>
        <div>
          <StepHeading n={5}>Compare the reading with the marked value</StepHeading>
          <p className="text-muted leading-7">
            Read the resistor&apos;s printed value or color code and its tolerance, then check whether your
            reading falls inside that window. A reading outside the stated tolerance, after accounting for lead
            resistance and temperature, points to a drifted or damaged part.
          </p>
        </div>
      </section>

      <section id="color-code" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Reading the value against tolerance</h2>
        <p className="text-muted leading-7 mb-4">
          Through-hole resistors use the standard four- or five-band color code, with the last band giving
          tolerance: gold is ±5%, silver is ±10%, and no band at all is ±20%. A five-band resistor&apos;s tolerance
          band is more often brown (±1%) or red (±2%) for precision parts. The table below turns a few common
          marked values into the window a measured reading should fall inside.
        </p>
        <DataTable
          head={["Marked value", "Tolerance band", "Accept a reading between"]}
          mono={[0, 2]}
          rows={[
            ["100 Ω", "±5% (gold)", "95 – 105 Ω"],
            ["1 kΩ", "±5% (gold)", "950 Ω – 1.05 kΩ"],
            ["4.7 kΩ", "±1% (brown)", "4.65 – 4.75 kΩ"],
            ["10 kΩ", "±5% (gold)", "9.5 – 10.5 kΩ"],
            ["1 MΩ", "±5% (gold)", "950 kΩ – 1.05 MΩ"],
          ]}
        />
        <KeyIdea title="A resistance reading is a tolerance check, not a single correct number">
          Every resistor is made to a stated tolerance, not an exact value. A 1 kΩ ±5% resistor reading 980 Ω is
          working as designed; the question is only whether the reading falls inside the printed band.
        </KeyIdea>
      </section>

      <section id="causes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Why a resistance reading looks wrong</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["OL on every range", "Open component, broken wire, or bad probe contact", "Touch probe tips together to confirm the meter itself reads 0 Ω", "Re-seat probes on bare metal; replace an open part"],
            ["Reads a few tenths of an ohm high", "Lead and contact resistance", "Zero the leads (REL) or subtract the probe-tip reading", "Use REL, or ignore for values well above 10 Ω"],
            ["Reads far lower than marked value", "Parallel path still connected", "Lift the other end fully and retest", "Always confirm with the part isolated"],
            ["Reading drifts or won't settle", "Leftover charge on a nearby capacitor, or loose contact", "Discharge capacitors first; re-seat probes firmly", "Wait for discharge; press probes down firmly"],
            ["Just outside the printed tolerance band", "Temperature, or genuine component drift", "Let the part cool to room temperature, then remeasure", "Accept if back inside tolerance; replace if still outside"],
            ["Reads correctly out of circuit, oddly in circuit", "Other components in parallel on the board", "Compare in-circuit vs. isolated readings", "Trust the isolated reading"],
          ]}
        />
      </section>

      <section id="in-circuit" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">In-circuit readings and parallel paths</h2>
        <p className="text-muted leading-7 mb-4">
          Resistors in parallel always combine to a lower total than the smallest one alone. If the meter&apos;s
          probes sit across a resistor that&apos;s still wired into a board, they also see every other path
          between those same two points, which pulls the in-circuit reading below the part&apos;s true value.
        </p>
        <Figure caption="In circuit, a 1 kΩ resistor measured alongside a 2.2 kΩ parallel path reads about 688 Ω, well below the 1 kΩ marked value.">
          <svg
            viewBox="0 0 360 170"
            className="w-full h-auto"
            role="img"
            aria-label="Circuit diagram: a multimeter in resistance mode connected across a 1 kilohm resistor that is still soldered to a board, with a 2.2 kilohm resistor wired in parallel across the same two points, so the meter reads about 688 ohms instead of 1 kilohm"
          >
            <g className="stroke-foreground" strokeWidth="1.6" fill="none">
              <line x1="30" y1="40" x2="330" y2="40" />
              <line x1="30" y1="130" x2="330" y2="130" />
              {/* target resistor */}
              <path d="M120 40 V58 l8 4 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V130" className="stroke-accent" strokeWidth="2" />
              {/* parallel resistor */}
              <path d="M240 40 V58 l8 4 l-16 8 l16 8 l-16 8 l16 8 l-8 4 V130" />
            </g>
            <circle cx="60" cy="40" r="3" className="fill-accent" />
            <circle cx="60" cy="130" r="3" className="fill-foreground" />
            <line x1="60" y1="40" x2="20" y2="20" className="stroke-accent" strokeWidth="1.4" />
            <line x1="60" y1="130" x2="20" y2="150" className="stroke-foreground" strokeWidth="1.4" />
            <text x="34" y="30" fontSize="9" className="fill-muted">+ probe</text>
            <text x="34" y="162" fontSize="9" className="fill-muted">COM probe</text>
            <text x="128" y="88" fontSize="10" className="fill-accent">1 kΩ</text>
            <text x="248" y="88" fontSize="10" className="fill-foreground">2.2 kΩ</text>
            <text x="90" y="150" fontSize="10" className="fill-foreground">Meter reads ≈688 Ω, not 1 kΩ</text>
          </svg>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          The math follows the standard parallel-resistance formula: 1 ÷ (1/1000 + 1/2200) ≈ 688 Ω. Unlike
          capacitors, which only add in parallel, resistors in parallel always pull the reading down from the
          smallest value present, so an in-circuit reading lower than the marked value is the expected result,
          not necessarily a fault — lift one leg of the part to confirm its true value.
        </p>
      </section>

      <section id="analog" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Measuring resistance with an analog multimeter</h2>
        <p className="text-muted leading-7 mb-4">
          A needle meter measures resistance with the same principle, a small current from its internal battery,
          but you read it very differently. The ohms scale runs backwards (zero on the right, infinity on the
          left) and is crowded at the high end, and every range is a multiplier rather than a full-scale value.
          Follow this order:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-muted leading-7 mb-4">
          <li>Pick a multiplier range: ×1, ×10, ×100, ×1k or ×10k. Start near the value you expect.</li>
          <li>Short the probes together and turn the ohms-adjust knob until the needle sits exactly on 0 Ω. Redo this every time you change range, because each range drains the battery differently.</li>
          <li>Probe the part and read the ohms scale, then multiply by the range. A needle on 47 with the switch at ×100 means 4,700 Ω, or 4.7 kΩ.</li>
          <li>If the needle sits in the crowded left third or hard against the right, change range so it lands near the middle of the scale, where the reading is most accurate.</li>
        </ol>
        <p className="text-muted leading-7">
          If the needle will not reach zero even with the adjust knob fully turned, replace the meter&apos;s
          battery before trusting any reading. Our{" "}
          <Link href="/multimeters/how-to-use-an-analog-multimeter" className={link}>
            guide to using an analog multimeter
          </Link>{" "}
          covers the other scales on the same face.
        </p>
      </section>

      <section id="reference-values" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">What common resistance readings mean</h2>
        <p className="text-muted leading-7 mb-4">
          Most resistance questions are really &quot;is this number good?&quot;. These reference points cover
          the readings people check most often. The wire figures are standard values for solid copper at about
          20 °C; the rest are typical ranges, so treat the maker&apos;s service data as the final word for a
          specific part.
        </p>
        <DataTable
          head={["What you're measuring", "Healthy reading", "Points to a fault"]}
          rows={[
            ["Probes touched together", "About 0.1–0.5 Ω (lead resistance)", "Above about 1 Ω: worn leads or a loose plug"],
            ["Wire end to end", "Near lead resistance (see chart)", "Several ohms, or a value that flickers when flexed"],
            ["Ground strap or chassis bond", "Well under 1 Ω after zeroing", "Several ohms: corrosion or a loose bolt"],
            ["Between two separate conductors", "OL", "Any finite value: damaged insulation or moisture"],
            ["Supply rail to ground on a board", "Hundreds of ohms or more (varies)", "A few ohms or less: likely short"],
            ["Closed switch or relay contact", "Under about 0.2 Ω", "Above 1 Ω: pitted or burned contacts"],
            ["Intact fuse", "Near 0 Ω", "OL: blown"],
          ]}
        />
        <p className="text-muted leading-7 mt-4 mb-4">
          Wire resistance scales with length, which is why a long run is easier to judge than a short one. At
          2.525 Ω per 1,000 ft, a 100 ft run of 14 AWG reads 100 × 2.525 ÷ 1,000 ≈ 0.25 Ω, and the round trip
          on a 100 ft extension cord (out and back) is about 0.5 Ω. Thinner wire climbs fast:
        </p>
        <BarChart
          items={[
            { label: "10 AWG", value: 0.1, display: "0.10 Ω" },
            { label: "12 AWG", value: 0.159, display: "0.16 Ω" },
            { label: "14 AWG", value: 0.253, display: "0.25 Ω", highlight: true },
            { label: "18 AWG", value: 0.639, display: "0.64 Ω" },
            { label: "22 AWG", value: 1.614, display: "1.61 Ω" },
          ]}
        />
        <p className="text-xs text-muted mt-2">Resistance of 100 ft of solid copper wire at about 20 °C, from standard AWG tables.</p>
      </section>

      <section id="low-values" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Measuring very low resistance</h2>
        <p className="text-muted leading-7">
          Below a few ohms, lead and contact resistance stops being a rounding error and starts being a real
          fraction of the reading — a typical pair of leads and probe contacts can add a few tenths of an ohm to
          a couple of ohms, enough to matter against a 1 Ω fuse or a motor winding. Zeroing the leads with REL
          helps, but for consistently accurate low-resistance work, a bench meter or clamp with a dedicated
          4-wire (Kelvin) measurement separates the current-carrying leads from the voltage-sensing leads, which
          removes lead resistance from the reading entirely. Most handheld multimeters are 2-wire only, which is
          fine for general troubleshooting but not for precision low-ohm work.
        </p>
      </section>

      <section id="which-meter" className="scroll-mt-28">
        <h2 className="text-xl font-semibold mb-3">Which meter to use</h2>
        <p className="text-muted leading-7 mb-5">
          Any multimeter with an ohms range handles everyday resistor and wire checks. What varies is top range
          and resolution: the Fluke 115 reads to 40 MΩ, enough for nearly anything in general electronics and
          electrical work, while the Fluke 179 adds a slightly different range breakdown and a bar graph that
          helps when watching a reading settle. For a budget option built around home use, the KAIWEETS KM200s
          covers the same basic ranges. For the mode this one builds on, see{" "}
          <Link href="/multimeters/how-to-test-continuity-with-a-multimeter" className={link}>
            how to test continuity
          </Link>
          , and for getting started with a meter generally,{" "}
          <Link href="/multimeters/how-to-use-a-multimeter" className={link}>
            how to use a multimeter
          </Link>
          .
        </p>
        <ProductStrip
          title="Meters with a wide resistance range"
          items={[
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS digital multimeter",
              href: "/multimeters/fluke-115-review",
              note: "Resistance to 40 MΩ, True RMS, CAT III 600V. Hands-on tested.",
            },
            {
              name: "Fluke 179",
              image: fluke179.image,
              alt: "Fluke 179 True RMS digital multimeter with bar graph",
              href: "/multimeters/best-multimeters",
              note: "Analog bar graph helps track a settling reading, plus CAT IV 600V.",
            },
            {
              name: "KAIWEETS KM200s",
              image: km200s.image,
              alt: "KAIWEETS KM200s digital multimeter",
              href: "/multimeters/best-multimeter-for-home-use",
              note: "Budget auto-ranging meter covering the everyday resistance range.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
