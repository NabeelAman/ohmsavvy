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
import { pickByName } from "@/lib/catalog";

const description =
  "How to measure temperature with a multimeter: plug in a Type K thermocouple probe, select °C or °F, check it in ice water, and know the real accuracy you get.";

export const metadata = buildMetadata({
  title: "How to Measure Temperature With a Multimeter",
  description,
  path: "/multimeters/how-to-measure-temperature-with-a-multimeter",
});

const fluke17b = pickByName("Fluke 17B+")!;
const fluke179 = pickByName("Fluke 179")!;
const ut139c = pickByName("UNI-T UT139C")!;

const link = "text-accent hover:underline";

/**
 * Type K thermocouple: two dissimilar wires joined at the hot tip, opening at
 * the meter's jacks (the cold junction). The meter reads the millivolt
 * difference and adds its own terminal temperature from an internal sensor.
 */
function ThermocoupleDiagram() {
  return (
    <svg
      viewBox="0 0 320 210"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram of a Type K thermocouple connected to a multimeter. Two different alloy wires, chromel and alumel, are welded together at the hot junction at the probe tip, which touches a surface at 200 degrees Celsius. The wires run back to the meter's input jacks, which form the cold junction at about 25 degrees. The thermocouple produces about 7.1 millivolts for that 175 degree difference. A sensor inside the meter measures the jack temperature and the meter adds it back, displaying 200 degrees."
    >
      {/* hot surface */}
      <rect x="10" y="150" width="90" height="16" className="fill-accent" opacity="0.35" />
      <text x="55" y="186" fontSize="11" textAnchor="middle" className="fill-foreground">surface 200 °C</text>
      {/* wires */}
      <path d="M55 146 C 90 110, 130 70, 200 70" className="stroke-accent" strokeWidth="2.4" fill="none" />
      <path d="M55 146 C 95 125, 140 110, 200 110" className="stroke-foreground" strokeWidth="2.4" fill="none" />
      <circle cx="55" cy="146" r="5" className="fill-foreground" />
      <g fontSize="10.5" className="fill-foreground">
        <text x="20" y="128">hot junction</text>
        <text x="112" y="62" className="fill-accent">chromel (+)</text>
        <text x="120" y="130">alumel (−)</text>
      </g>
      {/* meter */}
      <rect x="200" y="30" width="110" height="140" rx="10" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <circle cx="210" cy="70" r="5" className="fill-accent" />
      <circle cx="210" cy="110" r="5" className="fill-foreground" />
      <g fontSize="10.5" className="fill-foreground">
        <text x="220" y="56">cold junction</text>
        <text x="220" y="70">at jacks ≈ 25 °C</text>
        <text x="220" y="94">reads ≈ 7.1 mV</text>
        <text x="220" y="124">adds jack temp</text>
      </g>
      <text x="255" y="155" fontSize="15" fontWeight="700" textAnchor="middle" className="fill-accent">200 °C</text>
      <text x="160" y="204" fontSize="10.5" textAnchor="middle" className="fill-muted">
        Voltage comes from the temperature difference, not the tip alone
      </text>
    </svg>
  );
}

export default function HowToMeasureTemperatureWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Measure Temperature With a Multimeter"
      description={description}
      path="/multimeters/how-to-measure-temperature-with-a-multimeter"
      category="multimeters"
      published="2026-11-29"
      intro={
        <>
          To measure temperature with a multimeter, plug a Type K thermocouple probe into the meter&apos;s
          temperature inputs with the + side of the plug matching the meter&apos;s marking, turn the dial to °C or
          °F, and hold the probe tip against the surface, in the air or in the liquid until the reading stops
          changing. It only works on meters with a temperature function; the meter reads the probe&apos;s tiny
          millivolt output and converts it to degrees. Expect a combined accuracy of a few degrees, set mostly by
          the probe and the contact you make.
        </>
      }
      aside={{
        image: fluke17b.image,
        alt: "Fluke 17B+ multimeter, which ships with a Type K thermocouple probe",
        caption: (
          <>
            The Fluke 17B+ ships with a Type K probe. See our{" "}
            <Link href="/multimeters/fluke-17b-plus-review" className={link}>
              Fluke 17B+ review
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "how-it-works", label: "How a multimeter reads temperature" },
        { id: "millivolts", label: "Type K millivolts by temperature" },
        { id: "causes", label: "Wrong or missing temperature readings" },
        { id: "step-check-meter", label: "1. Confirm the meter and probe" },
        { id: "step-plug", label: "2. Plug the probe in the right way round" },
        { id: "step-dial", label: "3. Select temperature and units" },
        { id: "step-ice", label: "4. Check it in ice water" },
        { id: "step-measure", label: "5. Measure with good contact" },
        { id: "accuracy", label: "How accurate is it? A worked example" },
        { id: "meter-ranges", label: "Temperature ranges of common meters" },
        { id: "meters", label: "Meters with a temperature function" },
      ]}
      faq={[
        {
          q: "Can any multimeter measure temperature?",
          a: "No. The meter needs a temperature position on the dial, usually marked °C/°F, and a thermocouple probe. Meters such as the Fluke 17B+, Fluke 179 and UNI-T UT139C have it and include a probe; the Fluke 115 does not. Without the function you can read a thermocouple's millivolts and convert them with a table, but that is slow and less accurate.",
        },
        {
          q: "Why does my multimeter show room temperature with the probe unplugged?",
          a: "Some meters read their own internal reference sensor when the inputs are shorted or very low resistance, so the display shows roughly the temperature at the jacks. Other meters show OL or a dash when nothing is connected. Either way, plug in the probe and test it in ice water before trusting a reading.",
        },
        {
          q: "Can I use any Type K probe with my multimeter?",
          a: "Usually, if the meter is specified for Type K and the probe uses the plug your meter accepts. Many meters take the two 4 mm banana pins of a bead probe; miniature flat-pin probes need an adapter. Check the probe's own temperature limit, because the supplied bead probes are often rated far below what the meter can read.",
        },
        {
          q: "Why does the temperature go down when I heat the probe?",
          a: "The probe is plugged in backward. A thermocouple's output reverses with polarity, so heating the tip makes the meter read lower instead of higher. Turn the plug round so its + side goes to the meter's + input, usually the V/Ω jack, and the reading will rise with heat.",
        },
        {
          q: "How do I measure the temperature of a liquid with a multimeter?",
          a: "Use a probe meant for immersion, such as a sheathed stainless probe; bare bead probes can corrode or give unstable readings in water. Stir the liquid, keep the tip away from the container walls and the heat source, and wait until the reading holds steady for several seconds. For food, use a food-safe probe.",
        },
        {
          q: "How long should I wait for a temperature reading to settle?",
          a: "A bare bead in moving air or on a flat surface settles in a few seconds to around ten. Sheathed probes and still air take longer, sometimes a minute. Watch the last digit: when it stops trending in one direction for several seconds, take the reading. MIN MAX recording helps you catch the peak.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-a-thermocouple-with-a-multimeter",
          title: "How to Check a Thermocouple With a Multimeter",
          desc: "Testing the thermocouple itself, such as a furnace or water heater sensor.",
        },
        {
          href: "/multimeters/how-to-use-a-multimeter-for-hvac",
          title: "How to Use a Multimeter for HVAC",
          desc: "Temperature split, capacitors and microamps on one meter.",
        },
        {
          href: "/multimeters/how-to-measure-millivolts-with-a-multimeter",
          title: "How to Measure Millivolts With a Multimeter",
          desc: "Reading a thermocouple's raw output without a temperature function.",
        },
      ]}
    >
      <section>
        <h2 id="how-it-works" className="text-xl font-semibold mb-3">How a multimeter reads temperature</h2>
        <p className="text-muted leading-7 mb-4">
          The probe that comes with most multimeters is a thermocouple: two wires of different alloys welded
          together at the tip. For Type K, those alloys are chromel and alumel. Wherever the two wires sit at
          different temperatures, a small voltage appears between them, and that voltage depends on the
          temperature difference between the welded tip (the hot junction) and the point where the wires end at
          the meter&apos;s jacks (the cold junction).
        </p>
        <p className="text-muted leading-7 mb-4">
          Because the voltage reflects a difference, the meter also needs to know how warm its own jacks are. A
          small sensor inside does that, and the meter adds the jack temperature back on. This is called
          cold-junction compensation. It is the reason a meter carried in from a cold van can read a few degrees
          off for a while: its internal sensor and its jacks haven&apos;t reached the same temperature yet.
        </p>
        <Figure caption="Illustrative Type K measurement of a 200 °C surface with the meter at 25 °C. The thermocouple supplies about 7.1 mV for the 175 °C difference, and the meter adds its jack temperature back.">
          <ThermocoupleDiagram />
        </Figure>
      </section>

      <Callout title="Safety: live parts and hot surfaces">
        <ul className="space-y-2 list-disc pl-5">
          <li>
            A thermocouple probe plugs into the same jacks as your test leads, so it is part of the measuring
            circuit. Don&apos;t touch it to energized conductors, motor terminals or busbars; switch off and lock
            out first, or use a non-contact infrared thermometer.
          </li>
          <li>
            Ovens, exhaust parts and soldering tips burn. Use a probe rated for the temperature, hold it by the
            handle, and keep the meter body away from the heat. Overheating a probe beyond its rating can damage
            its insulation.
          </li>
        </ul>
      </Callout>

      <section>
        <h2 id="millivolts" className="text-xl font-semibold mb-3">Type K millivolts by temperature</h2>
        <p className="text-muted leading-7 mb-4">
          Type K produces roughly 41 µV for every degree Celsius near room temperature. The standard reference
          table, which assumes the cold junction is at 0 °C, gives the values below. They show how small the
          signal is: a meter that misreads by just 0.04 mV is already a degree out, which is why good contact and
          clean plugs matter.
        </p>
        <Figure caption="Type K output versus temperature from the standard reference table (cold junction at 0 °C). Roughly 4 mV per 100 °C over this span.">
          <BarChart
            items={[
              { label: "0 °C", value: 0.01, display: "0.000 mV" },
              { label: "100 °C", value: 4.096, display: "4.096 mV" },
              { label: "200 °C", value: 8.138, display: "8.138 mV" },
              { label: "300 °C", value: 12.209, display: "12.209 mV" },
              { label: "400 °C", value: 16.397, display: "16.397 mV", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          With the meter at 25 °C, the probe at 200 °C generates the difference between the table values for
          200 °C and 25 °C: about 8.138 − 1.000 = 7.1 mV. The meter measures that, adds back the 25 °C its sensor
          reports and shows 200 °C. If you have to work from raw millivolts on a meter with no temperature range,
          our guide to{" "}
          <Link href="/multimeters/how-to-measure-millivolts-with-a-multimeter" className={link}>
            measuring millivolts
          </Link>{" "}
          covers the technique.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Wrong or missing temperature readings</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["OL or dashes on the display", "Probe unplugged, or thermocouple wire broken", "Continuity across the probe pins: a few ohms is normal", "Re-seat the plug; replace a broken probe"],
            ["Reading falls when the tip is heated", "Probe plugged in backward", "Warm the tip with your fingers and watch the direction", "Turn the plug so + matches the meter's + input"],
            ["Surface reads well below what you expect", "Poor contact: only the edge of the bead touches", "Press flat and watch whether it rises", "Hold the bead flat, add thermal paste, or use a surface probe"],
            ["Reads several degrees off in ice water", "Meter not yet at room temperature, or probe tolerance", "Leave the meter 20–30 minutes, then repeat", "Allow warm-up; note the offset; replace an out-of-tolerance probe"],
            ["Jumpy reading near motors or drives", "Electrical noise, or the tip touching a live part", "Does it settle with the equipment off?", "Switch off before measuring; never probe energized metal"],
            ["Reading stops rising at a certain temperature", "Above the meter's range or the probe's rating", "Check both limits in the manuals", "Use a probe and meter rated for the job"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="step-check-meter">Confirm the meter and probe</StepHeading>
        <p className="text-muted leading-7">
          Look for a °C/°F position on the dial or a temperature function on a shared position. Then check the
          probe&apos;s label: it should say Type K if the meter is a Type K meter. Note the probe&apos;s own maximum
          temperature, because it is often lower than the meter&apos;s. Fluke&apos;s 80BK bead probe, supplied with
          the 87V, is rated −40 to 260 °C even though the 87V reads from −200 to 1090 °C.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="step-plug">Plug the probe in the right way round</StepHeading>
        <p className="text-muted leading-7">
          Most meters take the probe in the COM jack and the V/Ω jack, the same pair the test leads use, with the
          plug&apos;s + pin in the V/Ω side. Some meters have a dedicated temperature socket or need an adapter;
          the manual and the symbols beside the jacks tell you which. If a symbol is unfamiliar, check our{" "}
          <Link href="/multimeters/multimeter-symbols-explained" className={link}>
            multimeter symbols guide
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={3} id="step-dial">Select temperature and units</StepHeading>
        <p className="text-muted leading-7">
          Turn the dial to temperature. Many meters start in °C and switch to °F with a button press. With the
          probe in room air, the display should show a sensible room figure within a few seconds. To convert by
          hand, °F = °C × 1.8 + 32, so 25 °C is 25 × 1.8 + 32 = 77 °F.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="step-ice">Check it in ice water</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Fill a glass with crushed ice, top it up with cold water and stir for a minute. A properly made ice bath
          sits at 0 °C (32 °F), which makes it the easiest reference you can build. Put the probe tip in the middle,
          stir and wait. A reading within about 2 °C is consistent with the meter and probe specs below.
        </p>
        <Figure caption="Illustrative readings: a probe in a stirred ice bath (left) and in still room air (right).">
          <div className="grid grid-cols-2 gap-4">
            <MeterReadout value="0.6" unit="°C" mode="ice bath, illustrative" />
            <MeterReadout value="23.4" unit="°C" mode="room air, illustrative" />
          </div>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Boiling water is a second check, but it boils below 100 °C at altitude (roughly 1 °C lower for every 300
          m), so the ice bath is the more trustworthy reference at home.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="step-measure">Measure with good contact</StepHeading>
        <p className="text-muted leading-7">
          For air, hold the bead in the airflow away from your hand; in an HVAC duct, put it in the center of the
          stream. For a surface such as a pipe or heatsink, press the bead flat against clean metal. A dab of
          thermal paste or a strip of tape over the bead improves contact a lot, because a bead touching at one
          point can read many degrees low on a hot surface. For liquids, use an immersion probe and stir. Wait until
          the reading stops trending before you note it.
        </p>
      </section>

      <section>
        <h2 id="accuracy" className="text-xl font-semibold mb-3">How accurate is it? A worked example</h2>
        <p className="text-muted leading-7 mb-4">
          Two tolerances add up: the meter&apos;s and the probe&apos;s. Fluke specifies the 17B+ at ±(2% + 1 °C)
          from 50 to 400 °C. A standard-grade Type K thermocouple is commonly specified at ±2.2 °C or ±0.75% of the
          reading, whichever is greater. At 200 °C that gives a meter tolerance of 2% × 200 + 1 = ±5 °C and a probe
          tolerance of the greater of 2.2 °C and 0.75% × 200 = 1.5 °C, so ±2.2 °C. Worst case, the two add to about
          ±7.2 °C.
        </p>
        <DataTable
          head={["At 200 °C", "Tolerance", "Arithmetic"]}
          rows={[
            ["Meter (Fluke 17B+)", "±5.0 °C", "2% × 200 + 1"],
            ["Standard Type K probe", "±2.2 °C", "Greater of 2.2 °C and 0.75% × 200"],
            ["Worst-case total", "±7.2 °C", "5.0 + 2.2"],
          ]}
          mono={[1]}
        />
        <p className="text-muted leading-7 mt-4">
          That is plenty for checking an oven, a heatsink or an HVAC supply-air temperature, and not good enough for
          lab calibration. Contact error on surfaces is often larger than both figures, so technique matters more
          than the meter.
        </p>
      </section>

      <section>
        <h2 id="meter-ranges" className="text-xl font-semibold mb-3">Temperature ranges of common meters</h2>
        <DataTable
          head={["Meter", "Temperature range (meter)", "Probe in the box"]}
          rows={[
            ["Fluke 17B+", "−55 to 400 °C", "Type K"],
            ["Fluke 179", "−40 to 400 °C", "Yes (80BK)"],
            ["Fluke 87V", "−200 to 1090 °C", "80BK, rated −40 to 260 °C"],
            ["UNI-T UT139C", "−40 to 1000 °C, ±(1% + 3)", "Yes"],
            ["Klein Tools MM450", "−40 to 1832 °F", "Not stated in our data"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          These are the meters&apos; figures per their makers; each probe has its own limit. For testing a
          thermocouple that is part of an appliance, such as a water heater or furnace pilot sensor, see{" "}
          <Link href="/multimeters/how-to-check-a-thermocouple-with-a-multimeter" className={link}>
            how to check a thermocouple with a multimeter
          </Link>
          , which is a different job from using one as a probe.
        </p>
      </section>

      <KeyIdea title="What decides the reading">
        A multimeter reads temperature by measuring a few millivolts from a thermocouple and correcting for its own
        jack temperature. Polarity, warm-up time and, above all, contact between the bead and the thing you measure
        decide whether the number is right. Check against an ice bath before relying on it.
      </KeyIdea>

      <section id="meters">
        <h2 className="text-xl font-semibold mb-3">Meters with a temperature function</h2>
        <ProductStrip
          title="Multimeters that read temperature"
          items={[
            {
              name: "Fluke 17B+",
              image: fluke17b.image,
              alt: "Fluke 17B+ digital multimeter",
              href: "/multimeters/fluke-17b-plus-review",
              note: "Type K probe included, −55 to 400 °C, with MIN MAX to catch peaks. Not True RMS.",
            },
            {
              name: "Fluke 179",
              image: fluke179.image,
              alt: "Fluke 179 True RMS multimeter",
              href: "/multimeters/fluke-179-review",
              note: "True RMS, CAT IV 600V, temperature with the supplied thermocouple and Min/Max-Average.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c.image,
              alt: "UNI-T UT139C multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "Budget True RMS meter reading −40 to 1000 °C with the probe in the box.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
