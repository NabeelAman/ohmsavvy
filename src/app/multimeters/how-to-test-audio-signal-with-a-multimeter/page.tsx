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
const astro = all.find((p) => p.name === "AstroAI DM6000AR")!;
const ut139c = all.find((p) => p.name === "UNI-T UT139C")!;

const description =
  "How to test an audio signal with a multimeter: measure line-level and speaker output on AC millivolts with a test tone, and check RCA, 3.5mm and XLR cables.";

export const metadata = buildMetadata({
  title: "How to Test Audio Signal With a Multimeter",
  description,
  path: "/multimeters/how-to-test-audio-signal-with-a-multimeter",
  image: astro.image,
});

const link = "text-accent hover:underline";

/** RCA, 3.5 mm TRS and XLR connectors with their conductor names. */
function ConnectorDiagram() {
  return (
    <svg
      viewBox="0 0 300 250"
      className="w-full h-auto"
      role="img"
      aria-label="Pinouts of three audio connectors. An RCA plug has a center pin carrying signal and an outer shell that is ground. A 3.5 millimeter TRS plug has a tip for left, a ring for right and a sleeve for ground. An XLR plug has pin 1 ground, pin 2 hot and pin 3 cold. A cable is tested by measuring continuity from each contact to the matching contact at the other end, and checking there is no continuity between different contacts."
    >
      {/* RCA */}
      <rect x="20" y="26" width="70" height="26" rx="4" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <rect x="90" y="30" width="34" height="18" className="fill-surface stroke-muted" strokeWidth="1.6" />
      <rect x="124" y="36" width="24" height="6" rx="2" className="fill-accent" />
      <text x="20" y="18" fontSize="13" fontWeight="700" className="fill-foreground">RCA</text>
      <text x="150" y="30" fontSize="12" className="fill-accent">pin = signal</text>
      <text x="150" y="62" fontSize="12" className="fill-muted">shell = ground</text>
      {/* TRS */}
      <rect x="20" y="104" width="60" height="22" rx="4" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <rect x="80" y="108" width="34" height="14" className="fill-surface stroke-muted" strokeWidth="1.6" />
      <rect x="116" y="108" width="14" height="14" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <path d="M132 108 h10 l6 7 l-6 7 h-10 Z" className="fill-accent" />
      <text x="20" y="96" fontSize="13" fontWeight="700" className="fill-foreground">3.5 mm TRS</text>
      <text x="158" y="104" fontSize="12" className="fill-accent">tip = left</text>
      <text x="158" y="120" fontSize="12" className="fill-foreground">ring = right</text>
      <text x="158" y="136" fontSize="12" className="fill-muted">sleeve = ground</text>
      {/* XLR */}
      <circle cx="56" cy="200" r="30" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <circle cx="42" cy="192" r="5" className="fill-muted" />
      <circle cx="70" cy="192" r="5" className="fill-accent" />
      <circle cx="56" cy="214" r="5" className="fill-foreground" />
      <text x="30" y="180" fontSize="12" textAnchor="middle" className="fill-muted">1</text>
      <text x="82" y="180" fontSize="12" textAnchor="middle" className="fill-accent">2</text>
      <text x="56" y="238" fontSize="12" textAnchor="middle" className="fill-foreground">3</text>
      <text x="20" y="160" fontSize="13" fontWeight="700" className="fill-foreground">XLR</text>
      <text x="120" y="186" fontSize="12" className="fill-muted">pin 1 = ground</text>
      <text x="120" y="204" fontSize="12" className="fill-accent">pin 2 = hot (+)</text>
      <text x="120" y="222" fontSize="12" className="fill-foreground">pin 3 = cold (−)</text>
    </svg>
  );
}

export default function HowToTestAudioSignalWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test Audio Signal With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-audio-signal-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          To test an audio signal with a multimeter, play a steady test tone, set the meter to AC volts (or AC
          millivolts) and measure across the signal and ground conductors: a working line-level output typically reads a
          few hundred millivolts to a couple of volts, and a speaker output reads several volts or more at moderate
          volume. No reading means no signal is getting through at that point. Because music changes constantly and
          most meters only read AC accurately at lower frequencies, a sine-wave tone of around 50 to 400 Hz gives the
          most reliable numbers. With the power off, the same meter checks audio cables for breaks and shorts in
          continuity mode.
        </>
      }
      aside={{
        image: astro.image,
        alt: "AstroAI DM6000AR multimeter measuring AC millivolts on an audio line",
        caption: (
          <>
            A True RMS meter with a millivolt AC range handles line-level checks. For amplifier power and output, see{" "}
            <Link href="/multimeters/how-to-test-a-car-amp-with-a-multimeter" className={link}>
              how to test a car amp with a multimeter
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-voltage", label: "How audio signal voltage is measured" },
        { id: "levels", label: "Typical signal levels" },
        { id: "causes", label: "No sound: causes and checks" },
        { id: "tone", label: "1. Play a test tone" },
        { id: "set-meter", label: "2. Set the meter" },
        { id: "source", label: "3. Measure at the source" },
        { id: "along", label: "4. Follow the signal path" },
        { id: "speaker", label: "5. Measure speaker-level output" },
        { id: "cables", label: "How to test audio wires" },
        { id: "limits", label: "What a multimeter can't show" },
        { id: "meters", label: "Meters for audio work" },
      ]}
      faq={[
        {
          q: "What is the output voltage of an audio amplifier?",
          a: "It depends on the power and the speaker load: V = √(P × R). An amplifier delivering 1 W into an 8 Ω speaker produces about 2.8 V RMS, while 100 W into 8 Ω needs about 28 V RMS. At normal listening levels a home amp often delivers only a watt or two, so expect a few volts at the speaker terminals with a test tone at moderate volume.",
        },
        {
          q: "How do you test an amplifier to see if it works?",
          a: "Feed it a known test tone, set the volume to a moderate level and measure AC volts across each speaker output. A working channel shows a steady voltage that rises as you turn the volume up. Compare channels: one reading zero while another reads several volts points to a fault in that channel, provided its input signal is present. Check for DC on the outputs too.",
        },
        {
          q: "How do you tell if an amplifier is faulty?",
          a: "Typical signs are no output on one or more channels with a good input, protect mode that won't clear with speakers disconnected, distortion at low volume, or more than a small DC voltage across the speaker terminals with no signal. A multimeter can confirm missing output and DC offset; distortion and oscillation need an oscilloscope to see properly.",
        },
        {
          q: "What is line level voltage?",
          a: "Consumer line level is nominally −10 dBV, about 0.316 V RMS, and professional line level is +4 dBu, about 1.23 V RMS. Real equipment varies, and many car head unit pre-outs are specified at 2 V or more. These are nominal levels; music peaks go higher, which is why a steady test tone is used for measurement.",
        },
        {
          q: "Can a multimeter measure audio frequency?",
          a: "Many multimeters have a frequency (Hz) function that can read a steady test tone, which confirms the signal is the one you are sending. They can't analyze music, which contains many frequencies at once. Also check your meter's AC voltage frequency range in its manual: voltage readings can fall off at higher audio frequencies even when the Hz function still reads.",
        },
        {
          q: "Why do I hear a hum on my audio system?",
          a: "A steady 60 Hz hum (50 Hz outside North America) is usually a ground loop: two pieces of equipment connected by an audio cable and also grounded through separate paths. It can also come from a cable with a broken ground shield. Check the shield's continuity, try powering all equipment from one outlet strip, and in cars, re-ground the amplifier close to it.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-test-a-car-amp-with-a-multimeter",
          title: "How to Test a Car Amp With a Multimeter",
          desc: "Power, remote, ground and output checks, plus setting gain by meter.",
        },
        {
          href: "/oscilloscopes/how-to-find-signal-clipping-on-an-oscilloscope",
          title: "How to Find Signal Clipping on an Oscilloscope",
          desc: "When you need to see the waveform shape, not just its voltage.",
        },
      ]}
    >
      <Callout title="Protect your ears and your speakers">
        Test tones are fatiguing and can damage tweeters at high volume. Start with the volume low, raise it gradually,
        and keep tests short. Line-level and headphone signals are low voltage, but speaker outputs on large
        amplifiers can reach dangerous voltages, and some tube amplifiers run several hundred volts internally. Don&apos;t
        open mains-powered equipment unless you are trained to work on it.
      </Callout>

      <section>
        <h2 id="what-voltage" className="text-xl font-semibold mb-3">How audio signal voltage is measured</h2>
        <p className="text-muted leading-7 mb-4">
          An audio signal is an AC voltage that swings above and below zero at the frequency of the sound. A
          multimeter on AC volts reports its RMS value, which for a sine wave is the peak divided by about 1.414. Music
          is a moving mix of frequencies and levels, so the reading jumps around and means little. A steady sine-wave
          test tone at a known frequency turns the signal into something the meter can read accurately, which is why
          every reliable audio measurement on this page starts with one.
        </p>
        <p className="text-muted leading-7">
          Audio engineers express levels in decibels relative to a reference voltage. dBV uses 1 V RMS as 0 dB; dBu uses
          0.775 V RMS. Converting is simple arithmetic: volts = reference × 10^(dB ÷ 20). So −10 dBV is 1 × 10^(−0.5) ≈
          0.316 V, and +4 dBu is 0.775 × 10^(0.2) ≈ 1.228 V. Knowing that lets you judge whether a reading is normal for
          the kind of output you&apos;re testing.
        </p>
      </section>

      <section>
        <h2 id="levels" className="text-xl font-semibold mb-3">Typical audio signal levels</h2>
        <Figure
          caption={
            <>
              Nominal RMS voltages for common audio signals with a steady tone. Line levels are standard references;
              head unit pre-out and speaker figures are typical examples that vary by product and volume.
            </>
          }
        >
          <BarChart
            items={[
              { label: "Consumer line (−10 dBV)", value: 0.316, display: "0.32 V" },
              { label: "Pro line (+4 dBu)", value: 1.228, display: "1.23 V" },
              { label: "Car pre-out (example)", value: 2, display: "≈ 2 V" },
              { label: "1 W into 8 Ω speaker", value: 2.83, display: "2.83 V", highlight: true },
              { label: "10 W into 8 Ω speaker", value: 8.94, display: "8.94 V" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">No sound: causes and checks</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["No signal at the source output", "Source muted, wrong output selected, failed output", "AC mV at the source jack (step 3)", "Check settings; try another output"],
            ["Signal at source, none at the far end", "Broken cable or connector", "Continuity test the cable", "Repair or replace the cable"],
            ["One channel silent", "Broken tip or ring conductor, or bad jack", "Measure L and R separately", "Replace the cable; check the jack"],
            ["Signal at amp input, none at speakers", "Amplifier fault or protection", "AC volts at speaker terminals", "See the amp test guide"],
            ["Hum or buzz", "Ground loop or broken shield", "Shield continuity; one outlet strip", "Fix the ground; isolate the loop"],
            ["Sound distorted, voltage looks normal", "Clipping or oscillation", "Needs an oscilloscope", "Lower gain; investigate the stage"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="tone">Play a test tone</StepHeading>
        <p className="text-muted leading-7">
          Use a sine-wave test track from a test disc, a USB file or a tone-generator app. Choose a frequency the meter
          handles well, typically 50 to 400 Hz; 100 Hz is a good default for full-range circuits and 50 Hz for subwoofer
          outputs. Set any EQ, bass boost or loudness to flat so they don&apos;t change the level, and start with the
          volume low.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="set-meter">Set the meter</StepHeading>
        <p className="text-muted leading-7">
          Turn the dial to AC volts, or AC millivolts if your meter has a separate range, with the leads in COM and V.
          On manual meters start on a range like 2 V for line level and 20 V or 200 V for speaker outputs. A True RMS
          meter is preferable, though with a pure sine tone an averaging meter is also accurate. If the meter has a Hz
          function, use it once to confirm you&apos;re seeing the tone frequency rather than noise.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="source">Measure at the source</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Probe the source&apos;s output: for RCA, the center pin and the outer shell; for a 3.5 mm headphone jack, tip
          (left) to sleeve and ring (right) to sleeve. With the tone playing you should see a steady AC reading that
          rises as you turn the source volume up. Back-probing an RCA plug that is plugged in works well: slide a thin
          probe tip along the outside of the shell for ground and touch the center through the back of the connector if
          it&apos;s accessible.
        </p>
        <Figure caption={<>Illustrative reading at a consumer line output with a 100 Hz tone.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="312" unit="mV~" mode="AC mV  100 Hz" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={4} id="along">Follow the signal path</StepHeading>
        <p className="text-muted leading-7">
          Move down the chain one connection at a time: source output, the far end of the cable, the input of the next
          device, its output, and so on. The signal should be present at each point at a similar level until it reaches
          a gain stage. The first point where the reading drops to zero tells you which cable, connector or device has
          the fault. This half-the-chain approach is quicker than swapping components at random.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="speaker">Measure speaker-level output</StepHeading>
        <p className="text-muted leading-7">
          At the amplifier&apos;s speaker terminals the signal is larger. Measure across the + and − terminals of each
          channel. At low volume you might see under a volt; at a comfortable listening level with a tone, a few volts.
          Use V = √(P × R) to sanity-check: 1 W into 8 Ω is √8 ≈ 2.83 V. If an amp has a bridged or class-D output,
          measure across the two terminals of a channel, never from one terminal to chassis, since neither side may be
          at ground. Before connecting speakers, check them with{" "}
          <Link href="/multimeters/how-to-measure-the-resistance-of-a-speaker-with-a-multimeter" className={link}>
            a speaker resistance test
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="cables" className="text-xl font-semibold mb-3">How to test audio wires and cables</h2>
        <p className="text-muted leading-7 mb-4">
          Unplug the cable at both ends. Set the meter to continuity and confirm it beeps with the probes touching. Then
          test each conductor end to end: RCA center to center and shell to shell; 3.5 mm tip to tip, ring to ring,
          sleeve to sleeve; XLR pin 1 to 1, 2 to 2, 3 to 3. Each should beep with near-zero resistance. Next check that
          different conductors aren&apos;t connected: center to shell, or tip to ring, should read OL. Flex the cable
          near each plug while testing, since most breaks happen where the cable enters the connector. The same
          end-to-end method works for any multi-conductor lead, as in{" "}
          <Link href="/multimeters/how-to-test-a-usb-cable-with-a-multimeter" className={link}>
            how to test a USB cable with a multimeter
          </Link>
          .
        </p>
        <Figure caption={<>Common audio connectors and what each contact carries. Test each contact to its match at the other end, then check neighbors read OL.</>}>
          <ConnectorDiagram />
        </Figure>
      </section>

      <section id="limits">
        <KeyIdea title="What a multimeter can't show">
          A multimeter gives you one number: the RMS voltage of what it sees. It cannot show the waveform&apos;s shape,
          so clipping, crossover distortion, oscillation above the audio band and noise riding on the signal all stay
          hidden behind a normal-looking reading. Its AC accuracy also falls off above its rated frequency range, which
          on many handheld meters is well below 20 kHz. When the voltage is right but the sound is wrong, an oscilloscope
          is the next tool; see{" "}
          <Link href="/oscilloscopes/how-to-find-signal-clipping-on-an-oscilloscope" className={link}>
            how to find signal clipping on an oscilloscope
          </Link>
          .
        </KeyIdea>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for audio work</h2>
        <p className="text-muted leading-7 mb-4">
          Look for True RMS, a millivolt AC range or a 6,000-count display for small line-level readings, a fast
          continuity beeper for cable checks and, ideally, a frequency function to confirm test tones.
        </p>
        <ProductStrip
          title="Meters for audio signal checks"
          items={[
            {
              name: "AstroAI DM6000AR",
              image: astro.image,
              alt: "AstroAI DM6000AR True RMS multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "True RMS and 6,000-count resolution for line-level millivolt readings on a budget.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c.image,
              alt: "UNI-T UT139C True RMS multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "6,000-count True RMS meter with continuity for cable testing.",
            },
            {
              name: "Fluke 115",
              image: fluke115.image,
              alt: "Fluke 115 True RMS multimeter",
              href: "/multimeters/fluke-115-review",
              note: "True RMS with frequency measurement to confirm a test tone, and a backlit 6,000-count display.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
