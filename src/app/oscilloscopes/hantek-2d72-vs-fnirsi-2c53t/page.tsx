// Specs per maker, checked 2026-10-26 unless noted:
// - Hantek 2D72 per Hantek's Hantek2000 series page: https://www.hantek.com/products/detail/13174
//   (70 MHz; 250 MSa/s single, 125 MSa/s dual; record 6K single, 3K per channel dual; 8-bit; 10 mV/div to 10 V/div;
//   rise time ≤5 ns typical; max input 150 Vrms; timebase 5 ns/div to 500 s/div; AWG 1 channel: sine 1 Hz–25 MHz,
//   square 1 Hz–10 MHz, ramp 1 Hz–1 MHz, EXP 1 Hz–5 MHz, 2.5 Vpp into 50 Ω / 5 Vpp high impedance, 12-bit;
//   DMM 4,000 counts, 600 V AC/DC, 10 A AC/DC; 2.8-inch 320 × 240; battery 2600 mAh × 2; 199 × 98 × 40 mm; 624 g).
//   Hantek's Amazon listing says the package contains no lithium batteries (per this site's Pick).
// - FNIRSI 2C53T per https://www.fnirsi.com/products/2c53t (checked 2026-10-24, as recorded on this site's Pick and
//   the FNIRSI 2C53T vs 1014D page): 50 MHz, 250 MS/s, 1 Kpts, ±400 V max measured voltage, timebase 10 ns–20 s;
//   meter 19,999 counts True RMS, DC 1000 V, AC 750 V, current to 9.999 A, resistance to 19.999 MΩ, capacitance to
//   99.99 mF, temperature, diode, continuity; generator 13 waveforms, 0–50 kHz, 0–3 V; 2.8-inch 320 × 240;
//   3,000 mAh, up to 6 h; USB-C 5 V/1 A charging; 167 × 89 × 35 mm; 300 g. Vertical resolution not stated.
// Effective sample-rate figures below are record length divided by time on screen, not measurements.
import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, InfoCards, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

const path = "/oscilloscopes/hantek-2d72-vs-fnirsi-2c53t";

export const metadata = buildMetadata({
  title: "Hantek 2D72 vs FNIRSI 2C53T",
  description:
    "Hantek 2D72 vs FNIRSI 2C53T: two handheld 3-in-1 scope, multimeter and generator tools compared on bandwidth, record length, meter counts and weight.",
  path: "/oscilloscopes/hantek-2d72-vs-fnirsi-2c53t",
});

const link = "text-accent hover:underline";

const BLOCKS: { name: string; hantek: string; fnirsi: string; winner: "h" | "f" }[] = [
  { name: "Oscilloscope", hantek: "70 MHz · 6K record", fnirsi: "50 MHz · 1K record", winner: "h" },
  { name: "Multimeter", hantek: "4,000 counts · 600 V", fnirsi: "19,999 counts · True RMS", winner: "f" },
  { name: "Generator", hantek: "Sine to 25 MHz", fnirsi: "13 waves to 50 kHz", winner: "h" },
  { name: "Carrying", hantek: "624 g · 199 × 98 × 40 mm", fnirsi: "300 g · 167 × 89 × 35 mm", winner: "f" },
];

/** Three instruments in one box: which maker put its effort where. */
function ThreeInOneDiagram() {
  const rowH = 44;
  const top = 30;
  return (
    <svg
      viewBox={`0 0 360 ${top + rowH * BLOCKS.length + 6}`}
      className="w-full h-auto"
      role="img"
      aria-label="Diagram: the Hantek 2D72 is stronger in the oscilloscope section (70 MHz, 6K record) and generator (sine to 25 MHz); the FNIRSI 2C53T is stronger in the multimeter (19,999 counts, True RMS) and in weight and size (300 g)"
    >
      <text x="150" y="18" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">Hantek 2D72</text>
      <text x="290" y="18" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">FNIRSI 2C53T</text>
      {BLOCKS.map((b, i) => {
        const y = top + i * rowH;
        return (
          <g key={b.name}>
            <text x="6" y={y + 24} fontSize="10" fontWeight="600" className="fill-muted">
              {b.name}
            </text>
            <rect
              x="86"
              y={y + 4}
              width="128"
              height={rowH - 10}
              rx="7"
              strokeWidth="1.4"
              className={b.winner === "h" ? "fill-accent/15 stroke-accent" : "fill-surface stroke-border"}
            />
            <text x="150" y={y + 25} fontSize="9" textAnchor="middle" className={b.winner === "h" ? "fill-accent" : "fill-foreground"}>
              {b.hantek}
            </text>
            <rect
              x="226"
              y={y + 4}
              width="128"
              height={rowH - 10}
              rx="7"
              strokeWidth="1.4"
              className={b.winner === "f" ? "fill-accent/15 stroke-accent" : "fill-surface stroke-border"}
            />
            <text x="290" y={y + 25} fontSize="9" textAnchor="middle" className={b.winner === "f" ? "fill-accent" : "fill-foreground"}>
              {b.fnirsi}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Hantek 2D72 vs FNIRSI 2C53T",
  path,
  published: "2026-10-22",
  updated: "2026-12-11",
  intro:
    "Pick the Hantek 2D72 if the waveform is the job: its 70 MHz scope keeps a 6K record and its generator outputs sine to 25 MHz. Pick the FNIRSI 2C53T if the meter is the job: a 19,999-count True RMS multimeter that reads to 1000 V DC, in a 300 g body with a built-in battery. Both are two-channel 3-in-1 handhelds with the same 2.8-inch 320 × 240 screen, so the split is a scope-first technician against a meter-first electrician.",
  a: {
    pick: picks.find((p) => p.name === "Hantek 2D72")!,
    imageAlt: "Hantek 2D72 handheld oscilloscope, multimeter and signal generator",
    chooseIf: [
      "You inject test signals above the audio band: sine to 25 MHz, square to 10 MHz, 2.5 Vpp into 50 Ω",
      "You capture slow automotive or sensor waveforms, where a 6K record keeps six times the detail of 1K",
      "You need fast edges: Hantek states a rise time of 5 ns or less",
      "You want a stand to prop it up on a workbench or in an engine bay",
    ],
  },
  b: {
    pick: picks.find((p) => p.name === "FNIRSI 2C53T")!,
    imageAlt: "FNIRSI 2C53T handheld oscilloscope multimeter with blue trim",
    chooseIf: [
      "Most of your readings are volts, amps and ohms, where 19,999 counts and True RMS pay off",
      "You check PV strings or battery banks above 600 V DC, up to the meter's 1000 V DC",
      "You want a built-in 3,000 mAh battery rated up to 6 hours, charged over USB-C",
      "Your scope glances stay at PWM, audio and sensor signals, where 50 MHz is plenty",
    ],
  },
  extraSpecs: [
    { label: "Sample rate, 2 channels", a: "125 MSa/s", b: "Not stated separately" },
    { label: "Record length", a: "6K (1 ch); 3K per channel (2 ch)", b: "1 Kpts" },
    { label: "Vertical resolution", a: "8-bit", b: "Not stated by FNIRSI" },
    { label: "Vertical scale", a: "10 mV/div to 10 V/div", b: "Not stated in the same form" },
    { label: "Timebase", a: "5 ns/div to 500 s/div", b: "10 ns to 20 s" },
    { label: "Scope max input", a: "150 Vrms", b: "±400 V" },
    { label: "Signal generator", a: "Sine to 25 MHz, square to 10 MHz", b: "13 waveforms, up to 50 kHz" },
    { label: "Generator amplitude", a: "2.5 Vpp into 50 Ω; 5 Vpp high-Z", b: "0 to 3 V" },
    { label: "Multimeter", a: "4,000 counts; 600 V AC/DC; 10 A", b: "19,999 counts, True RMS; 1000 V DC, 750 V AC; 9.999 A" },
    { label: "Screen", a: "2.8-inch, 320 × 240", b: "2.8-inch, 320 × 240" },
    { label: "Size / weight", a: "199 × 98 × 40 mm, 624 g", b: "167 × 89 × 35 mm, 300 g" },
    { label: "Battery", a: "2 × 2,600 mAh per Hantek; listing says none included", b: "Built-in 3,000 mAh, up to 6 h" },
  ],
  differences: [
    "The Hantek reaches 70 MHz against the FNIRSI's 50 MHz; both quote 250 MSa/s.",
    "The Hantek's generator runs a sine wave to 25 MHz; the FNIRSI's stops at 50 kHz.",
    "The FNIRSI's multimeter is 19,999-count True RMS and reads to 1000 V DC; the Hantek's is 4,000-count and stops at 600 V.",
    "The Hantek records 6K samples on one channel against the FNIRSI's 1 Kpts.",
    "The FNIRSI weighs 300 g against the Hantek's 624 g.",
    "Hantek's website lists two 2,600 mAh lithium batteries, while its Amazon listing says the package has none; check before you buy.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">At a glance</h2>
        <InfoCards
          items={[
            { label: "Same screen", desc: "2.8-inch, 320 × 240, two scope channels at 250 MSa/s headline." },
            { label: "Hantek extra: generator", desc: "Sine to 25 MHz, 500 times the FNIRSI's 50 kHz ceiling." },
            { label: "Hantek extra: record", desc: "6K samples on one channel against 1K." },
            { label: "FNIRSI extra: meter", desc: "19,999 counts, True RMS, 1000 V DC." },
            { label: "FNIRSI extra: weight", desc: "300 g, under half the Hantek's 624 g." },
            { label: "Verdict", desc: "Signals and generator: Hantek. Meter-first field work: FNIRSI." },
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Hantek 2D72 vs FNIRSI 2C53T spec by spec</h2>
        <p className="text-muted leading-7 mb-4">
          These numbers show how differently the makers balanced their 3-in-1 designs. Hantek spent its budget on the
          scope and generator; FNIRSI on the meter and the battery. Both headline 250 MSa/s, but the Hantek halves to
          125 MSa/s per channel with both channels on, and FNIRSI doesn&apos;t publish a two-channel figure.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Highest generator frequency, log scale: the Hantek reaches 500 times higher.</>}>
            <BarChart
              log
              items={[
                { label: "Hantek 2D72", value: 25000000, display: "25 MHz", highlight: true },
                { label: "FNIRSI 2C53T", value: 50000, display: "50 kHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Multimeter display counts: the FNIRSI resolves about five times more steps.</>}>
            <BarChart
              items={[
                { label: "FNIRSI 2C53T", value: 19999, display: "19,999 counts", highlight: true },
                { label: "Hantek 2D72", value: 4000, display: "4,000 counts" },
              ]}
            />
          </Figure>
          <Figure caption={<>Scope record length, single channel, in samples.</>}>
            <BarChart
              items={[
                { label: "Hantek 2D72", value: 6000, display: "6K", highlight: true },
                { label: "FNIRSI 2C53T", value: 1000, display: "1K" },
              ]}
            />
          </Figure>
          <Figure caption={<>Weight in grams, per each maker&apos;s spec page.</>}>
            <BarChart
              items={[
                { label: "FNIRSI 2C53T", value: 300, display: "300 g", highlight: true },
                { label: "Hantek 2D72", value: 624, display: "624 g" },
              ]}
            />
          </Figure>
        </div>
        <div className="mt-4">
          <Figure caption={<>Where each maker put its effort. Shaded boxes are the stronger side of each section.</>}>
            <ThreeInOneDiagram />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Why record length limits both</h2>
        <p className="text-muted leading-7 mb-4">
          A scope fills its record across the time on screen, so the real sample rate is record length divided by that
          time, capped at the headline rate. Short records mean the 250 MSa/s figure only applies on the fastest
          timebases. The table works it through for one channel.
        </p>
        <DataTable
          head={["Time on screen", "Hantek 2D72 (6K)", "FNIRSI 2C53T (1K)"]}
          rows={[
            ["10 µs", "250 MSa/s (capped)", "100 MSa/s"],
            ["1 ms", "6 MSa/s", "1 MSa/s"],
            ["10 ms", "600 kSa/s", "100 kSa/s"],
            ["100 ms", "60 kSa/s", "10 kSa/s"],
          ]}
          mono={[1, 2]}
        />
        <p className="text-muted leading-7 mt-4">
          At 10 ms on screen, about half a cycle of 50 Hz mains, the FNIRSI samples at about 100 kSa/s,
          which still draws a 1 kHz tone with 100 points per cycle but can&apos;t show a 1 MHz switching edge. The
          Hantek is six times better there, yet both fall far behind a benchtop with millions of points.
        </p>
        <div className="mt-4">
          <KeyIdea title="Short records limit handhelds">
            With 1K to 6K samples, both scopes must slow their sampling on long timebases. For serious waveform
            work a benchtop is still better; see{" "}
            <Link href="/oscilloscopes/oscilloscope-vs-multimeter" className={link}>
              oscilloscope vs multimeter
            </Link>{" "}
            for when each tool earns its place.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Hantek 2D72 vs FNIRSI 2C53T: which should you buy?</h2>
        <DataTable
          head={["Job", "Better fit", "Why"]}
          rows={[
            ["Testing filters and amplifiers with a signal", "Hantek 2D72", "Generator to 25 MHz, 2.5 Vpp into 50 Ω"],
            ["Electrical and battery measurements", "FNIRSI 2C53T", "19,999-count True RMS meter"],
            ["Glancing at a PWM or sensor signal in the field", "Either", "Both are two-channel at 250 MSa/s"],
            ["Carrying in a small tool bag", "FNIRSI 2C53T", "300 g against 624 g"],
            ["Car sensor and injector waveforms", "Hantek 2D72", "Longer record holds more of a slow signal"],
            ["Audio tone and speaker checks", "Either", "Both generators cover the audio band"],
            ["Reading 800 V DC on a solar string", "FNIRSI 2C53T", "Meter reads to 1000 V DC; the Hantek stops at 600 V"],
          ]}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four field jobs, step by step</h2>
        <h3 className="text-lg font-semibold mb-2">1. A fuel injector pulse on a 100 ms screen</h3>
        <p className="text-muted leading-7 mb-4">
          To see a whole injector event plus the gap before the next one, you might set about 100 ms across the
          screen. The Hantek spreads its 6K record over that window, a sample every 16.7 µs; the FNIRSI spreads 1K, a
          sample every 100 µs. Illustrative pulse: 3 ms of on-time gets about 180 points on the Hantek and 30 on the
          FNIRSI. The short voltage spike when the injector switches off is the part that tells you most about the
          coil, and at 100 µs spacing it can fall between two FNIRSI samples. That spike can rise far above battery
          voltage, so use a ×10 probe and stay within the 2D72&apos;s 150 Vrms scope input.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Finding where a small amplifier rolls off</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative case: a preamp whose response you suspect falls off somewhere around 80 kHz. Feed the
          Hantek&apos;s sine into the input and channel 1, put the output on channel 2, and raise the frequency until
          the output drops to about 70% of its mid-band level; that is the −3 dB point. The FNIRSI&apos;s generator
          stops at 50 kHz, so it can confirm the amplifier is flat across the audio band but never reaches the corner.
          Our guide to{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-bandwidth-measurement-for-an-amplifier" className={link}>
            measuring an amplifier&apos;s bandwidth
          </Link>{" "}
          covers the method.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A rooftop PV string</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative string: 18 panels at about 45 V open-circuit each, roughly 810 V DC. That is above the
          Hantek meter&apos;s 600 V limit and inside the FNIRSI&apos;s 1000 V DC range. Neither maker states a CAT
          rating in the sources we checked, though, and string voltages like this are dangerous. Use a meter with a
          published CAT rating suitable for PV work, or leave it to the installer.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. Reading a 12 V battery&apos;s state of charge</h3>
        <p className="text-muted leading-7 mb-4">
          Resting voltage separates a full lead-acid battery from a half-discharged one by only a few tenths of a
          volt, so resolution matters. On a typical range arrangement, a 19,999-count meter shows 12.600 V on its
          20 V range while a 4,000-count meter shows 12.60 V on its 40 V range: one more digit for the FNIRSI.
          Hantek doesn&apos;t state True RMS for the 2D72 meter in our sources; FNIRSI does for the 2C53T, which also
          matters for AC readings on inverters and drives.
        </p>
        <p className="text-muted leading-7">
          For car work, see our{" "}
          <Link href="/oscilloscopes/best-oscilloscopes-for-automotive-diagnostics" className={link}>
            best oscilloscopes for automotive diagnostics
          </Link>
          , and for another FNIRSI handheld matchup, see{" "}
          <Link href="/oscilloscopes/owon-hds272s-vs-fnirsi-2c53t" className={link}>
            OWON HDS272S vs FNIRSI 2C53T
          </Link>
          .
        </p>
      </section>

      <Callout title="Safety: check the input limits before probing mains">
        Hantek lists 150 Vrms as the 2D72&apos;s maximum scope input, and FNIRSI quotes ±400 V for the 2C53T, but neither
        spec page we checked gives a CAT rating. Mains peaks about 170 V on a 120 V circuit, which is beyond the
        Hantek&apos;s scope input. Use the multimeter inputs for mains voltage, never the scope probes, keep to the
        meter&apos;s stated limits, and call a licensed electrician for anything in a panel.
      </Callout>
    </>
  ),
  bottomLine:
    "Buy the Hantek 2D72 if you diagnose with waveforms: 70 MHz, a 6K record that holds slow automotive signals in more detail, and a generator that reaches 25 MHz. Buy the FNIRSI 2C53T if you diagnose with a meter: 19,999 counts, True RMS and 1000 V DC in a 300 g body, with a basic scope for quick looks.",
  chooseNeitherIf:
    "You need to probe mains voltage directly: the 2D72's scope input is rated only 150 Vrms, below a 120 V outlet's peak, and FNIRSI gives no CAT rating for the 2C53T's ±400 V scope input either — use a meter's rated inputs for mains, not either scope's probes.",
  faqs: [
    {
      question: "Which handheld has the better multimeter?",
      answer:
        "The FNIRSI 2C53T. FNIRSI lists a 19,999-count True RMS meter that reads to 1000 V DC and 750 V AC, with current to 9.999 A, capacitance and temperature. Hantek lists a 4,000-count meter on the 2D72 with 600 V AC and DC and 10 A ranges, which covers basic checks but resolves about five times fewer steps.",
    },
    {
      question: "Does the Hantek 2D72 come with batteries?",
      answer:
        "Sources disagree. Hantek's site lists two 2,600 mAh lithium cells, while the Hantek-store Amazon listing says the package contains no lithium batteries. Check the listing's package contents before ordering, and buy matching cells if they aren't included. The FNIRSI has its battery built in.",
    },
    {
      question: "Can either scope measure mains voltage on its scope input?",
      answer:
        "Not the Hantek: its scope input is rated 150 Vrms, below the roughly 170 V peak of a 120 V outlet. FNIRSI lists ±400 V on the 2C53T's scope input but no CAT rating. Measure mains on the multimeter inputs instead; our mains frequency guide covers safer ways to view it.",
    },
    {
      question: "Which is better for audio work?",
      answer:
        "Both cover audio frequencies on the scope side, and both generators produce test tones across the audible range. The Hantek's generator goes far beyond audio, to 25 MHz on sine, and its 6K record holds more cycles of a low tone. The FNIRSI's generator reaches 50 kHz, which is still enough for speaker and amplifier checks.",
    },
    {
      question: "Is the Hantek 2D72's multimeter True RMS?",
      answer:
        "Hantek's spec page in our sources lists a 4,000-count meter with 600 V AC/DC and 10 A AC/DC ranges, but doesn't state True RMS, so treat it as not confirmed. FNIRSI explicitly lists True RMS for the 2C53T's 19,999-count meter, the safer choice for AC readings on inverters, LED drivers and variable-speed drives.",
    },
  ],
  roundup: { label: "See the full oscilloscope roundup", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "FNIRSI 2C53T vs FNIRSI 1014D", href: "/oscilloscopes/fnirsi-2c53t-vs-fnirsi-1014d" },
    { label: "OWON HDS272S vs FNIRSI 2C53T", href: "/oscilloscopes/owon-hds272s-vs-fnirsi-2c53t" },
    { label: "Rigol DS1054Z vs Hantek DSO2D10", href: "/oscilloscopes/rigol-ds1054z-vs-hantek-dso2d10" },
    { label: "How to measure mains frequency with an oscilloscope", href: "/oscilloscopes/how-to-measure-mains-frequency-with-an-oscilloscope" },
    { label: "FNIRSI DSO152 review", href: "/oscilloscopes/fnirsi-dso152-review" },
  ],
};

export default function Hantek2d72VsFnirsi2c53tPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
