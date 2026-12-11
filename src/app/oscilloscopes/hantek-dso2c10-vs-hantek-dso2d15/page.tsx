import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Hantek DSO2C10: 100MHz, 2 channels, 1 GSa/s (1 ch), 500 MSa/s (2 ch), 8-bit (12-bit high-res mode), 8 Mpts (1 ch)
// / 4 Mpts (2 ch), 7" 800x480, UART/I2C/SPI/CAN/LIN decode, 32 auto measurements, no generator, mains power, 1.9 kg.
// Matching this site's existing DSO2C10 Pick, per hantek.com (checked 2026-10-24).
// Hantek DSO2D15: same DSO2000-series platform at 150MHz, 2.4ns rise time, same 1 GSa/s / 500 MSa/s and 8/4 Mpts
// memory split, plus a built-in generator (25MHz sine, 10MHz square/arbitrary, 200 MSa/s, 12-bit). Per hantek.com
// products/detail/17182, DSO2D15 column (checked 2026-10-24), matching this site's existing DSO2D15 Pick.
// Shared DSO2000 series figures per the same Hantek page, as cited on /oscilloscopes/hantek-dso2d15-vs-hantek-dso2d10
// and /oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10 (checked 2026-11-08): 2 mV/div to 10 V/div, 300 V CAT II and
// 300 Vrms max (10X probe), RS232/UART, I2C, SPI, CAN, LIN decode, generator 10 mV-7 Vpp into high impedance, triangle
// to 1 MHz, external trigger input on the generator models only, 7-inch 800 x 480, under 30 W, 1900 g,
// 318 x 110 x 150 mm, bandwidth reduced to 6 MHz with a 1X probe. Hantek states rise time for the DSO2D15 (2.4 ns at
// the BNC); no DSO2C10 figure is used here, so the 0.35 / bandwidth value below is labeled as an estimate.
// The DSO2D10 (100 MHz with the generator) is the in-between model, per its Pick and the pages above.
// The DSO2D15 listing in its Pick bundles a P4100 100X probe.

const path = "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d15";

const dso2c10 = picks.find((p) => p.name === "Hantek DSO2C10")!;
const dso2d15 = picks.find((p) => p.name === "Hantek DSO2D15")!;

export const metadata = buildMetadata({
  title: "Hantek DSO2C10 vs DSO2D15: Which Should You Buy?",
  description:
    "Hantek DSO2C10 vs DSO2D15: the base and top DSO2000 models. Generator, 150 MHz and an EXT trigger against a lower price, plus when the DSO2D10 fits between.",
  path: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d15",
  image: dso2d15.image,
});

const link = "text-accent hover:underline";

/** Test setups: the DSO2D15 drives the circuit from its own GEN OUT; the DSO2C10 needs a separate generator. */
function GeneratorLoopDiagram() {
  const box = "fill-surface stroke-border";
  return (
    <svg
      viewBox="0 0 340 220"
      className="w-full h-auto"
      role="img"
      aria-label="Two test setups for measuring a circuit's input and output. Top: the Hantek DSO2D15's built-in generator output feeds the circuit under test, with channel 1 on the circuit input and channel 2 on its output, all from one instrument. Bottom: the Hantek DSO2C10 needs a separate bench generator to feed the circuit, with the same two-channel connection"
    >
      <defs>
        <marker id="gl-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L10 5L0 10z" className="fill-foreground" />
        </marker>
      </defs>
      <text x="6" y="14" fontSize="10" fontWeight="700" className="fill-accent">DSO2D15: one box</text>
      <rect x="6" y="22" width="110" height="74" rx="6" className={box} strokeWidth="1.2" />
      <text x="61" y="40" fontSize="10" textAnchor="middle" className="fill-foreground">DSO2D15</text>
      <text x="14" y="60" fontSize="9" className="fill-accent">GEN OUT</text>
      <text x="14" y="76" fontSize="9" className="fill-muted">CH1</text>
      <text x="14" y="90" fontSize="9" className="fill-muted">CH2</text>
      <rect x="196" y="40" width="96" height="40" rx="6" className={box} strokeWidth="1.2" />
      <text x="244" y="58" fontSize="9.5" textAnchor="middle" className="fill-foreground">Circuit under</text>
      <text x="244" y="71" fontSize="9.5" textAnchor="middle" className="fill-foreground">test</text>
      <path d="M116 57 H196" className="stroke-accent fill-none" strokeWidth="1.6" markerEnd="url(#gl-arr)" />
      <path d="M160 57 V73 H116" className="stroke-foreground fill-none" strokeWidth="1.2" markerEnd="url(#gl-arr)" />
      <path d="M292 66 H318 V88 H116" className="stroke-foreground fill-none" strokeWidth="1.2" markerEnd="url(#gl-arr)" />
      <text x="164" y="52" fontSize="8.5" className="fill-muted">stimulus</text>
      <text x="300" y="58" fontSize="8.5" className="fill-muted">out</text>

      <text x="6" y="122" fontSize="10" fontWeight="700" className="fill-muted">DSO2C10: add a generator</text>
      <rect x="196" y="132" width="96" height="30" rx="6" className={box} strokeWidth="1.2" strokeDasharray="4 3" />
      <text x="244" y="151" fontSize="9.5" textAnchor="middle" className="fill-foreground">Bench generator</text>
      <rect x="6" y="140" width="110" height="64" rx="6" className={box} strokeWidth="1.2" />
      <text x="61" y="158" fontSize="10" textAnchor="middle" className="fill-foreground">DSO2C10</text>
      <text x="14" y="178" fontSize="9" className="fill-muted">CH1</text>
      <text x="14" y="194" fontSize="9" className="fill-muted">CH2</text>
      <rect x="196" y="174" width="96" height="40" rx="6" className={box} strokeWidth="1.2" />
      <text x="244" y="192" fontSize="9.5" textAnchor="middle" className="fill-foreground">Circuit under</text>
      <text x="244" y="205" fontSize="9.5" textAnchor="middle" className="fill-foreground">test</text>
      <path d="M244 162 V174" className="stroke-accent fill-none" strokeWidth="1.6" markerEnd="url(#gl-arr)" />
      <path d="M244 168 H160 V175 H116" className="stroke-foreground fill-none" strokeWidth="1.2" markerEnd="url(#gl-arr)" />
      <path d="M292 200 H318 V217 H150 V194 H116" className="stroke-foreground fill-none" strokeWidth="1.2" markerEnd="url(#gl-arr)" />
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Hantek DSO2C10 vs DSO2D15: Which Should You Buy?",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "These are the bottom and top of Hantek's DSO2000 line, so going from the DSO2C10 to the DSO2D15 buys three upgrades at once: a 25 MHz signal generator, 150 MHz instead of 100 MHz, and an external trigger input. Buy the DSO2C10 if you only decode and observe existing signals; buy the DSO2D15 if you need both the generator and the bandwidth. If you need just the generator, the DSO2D10 in between is the better fit.",
  a: {
    pick: dso2c10,
    imageAlt: "Hantek DSO2C10 two-channel 100 MHz benchtop oscilloscope, front panel",
    chooseIf: [
      "You decode UART, I2C, SPI, CAN or LIN traffic that the circuit already produces",
      "Your fastest signals sit below about 20-33 MHz, inside 100 MHz by the three-to-five-times rule",
      "You already own a function generator for stimulus tests",
      "Two channels are always enough, so you won't miss an external trigger input",
    ],
  },
  b: {
    pick: dso2d15,
    imageAlt: "Hantek DSO2D15 two-channel 150 MHz benchtop oscilloscope with built-in signal generator, front panel",
    chooseIf: [
      "You drive filters, amplifiers or sensor inputs with a sine up to 25 MHz from the same box",
      "You look at edges near 3 ns, where a 2.4 ns rise time helps over a 100 MHz front end",
      "You want to trigger from a third signal through EXT while both channels watch other points",
      "You want the bundled P4100 100X probe for higher-voltage signals",
    ],
  },
  extraSpecs: [
    { label: "Bandwidth", a: "100MHz", b: "150MHz" },
    { label: "Rise time", a: "About 3.5 ns (0.35 ÷ BW estimate)", b: "2.4 ns at the BNC (Hantek)" },
    { label: "Channels", a: "2", b: "2" },
    { label: "Sample rate, 1 / 2 channels", a: "1 GSa/s / 500 MSa/s", b: "1 GSa/s / 500 MSa/s" },
    { label: "Memory depth", a: "8 Mpts (1 ch); 4 Mpts (2 ch)", b: "8 Mpts (1 ch); 4 Mpts (2 ch)" },
    { label: "Vertical resolution", a: "8-bit; high-res mode to 12-bit", b: "8-bit; high-res mode to 12-bit" },
    { label: "Built-in signal generator", a: "None (per Hantek's spec table)", b: "1-ch, 25MHz sine / 10MHz square or arbitrary, 200 MSa/s, 12-bit" },
    { label: "External trigger input", a: "Not listed", b: "Yes (generator models)" },
    { label: "Serial decode", a: "UART/RS232, I2C, SPI, CAN, LIN", b: "UART/RS232, I2C, SPI, CAN, LIN" },
    { label: "Display", a: "7-inch, 800 × 480", b: "7-inch, 800 × 480" },
    { label: "Probe in this listing", a: "Not stated", b: "Includes a P4100 100X probe" },
    { label: "Size / weight / power", a: "Series: 318 × 110 × 150 mm, 1900 g, under 30 W", b: "Series: 318 × 110 × 150 mm, 1900 g, under 30 W" },
  ],
  differences: [
    "Signal generator: the DSO2D15 has a one-channel generator (25 MHz sine, 10 MHz square or arbitrary, 200 MSa/s, 12-bit); Hantek's table lists none for the DSO2C10, despite the shared WAVE GEN panel labels.",
    "Bandwidth: 150 MHz on the DSO2D15 against 100 MHz, with Hantek's rise time of 2.4 ns against an estimated 3.5 ns for a 100 MHz front end.",
    "External trigger: Hantek lists the EXT input on the generator models, so the DSO2D15 has it and the DSO2C10 doesn't.",
    "Identical: 1 GSa/s on one channel, 500 MSa/s on two, 8 / 4 Mpts memory, 8-bit with a 12-bit high-res mode, the decode list and the 7-inch screen.",
    "Same chassis: Hantek's series table gives 318 × 110 × 150 mm, 1900 g and under 30 W for the line.",
    "The DSO2D15 listing bundles a P4100 100X probe.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Three upgrades in one jump, and the model in between</h2>
        <p className="text-muted leading-7 mb-4">
          Most comparisons isolate one difference. This one stacks three, because the DSO2C10 is Hantek&apos;s
          base DSO2000 model and the DSO2D15 its top one. The useful move is to split the decision. Ask whether you
          need a signal source, then whether you need more than 100 MHz. The table maps the answers onto the three
          models.
        </p>
        <DataTable
          head={["Need a generator?", "Need more than 100 MHz?", "Model that fits", "Why not the others"]}
          rows={[
            ["No", "No", "Hantek DSO2C10", "Pays for neither extra"],
            ["Yes", "No", "Hantek DSO2D10", "Adds the generator and EXT input at 100 MHz"],
            ["Yes", "Yes", "Hantek DSO2D15", "The only one with both"],
            ["No", "Yes", "Hantek DSO2D15", "The 150 MHz model comes with the generator anyway"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The DSO2D10 row matters more than it looks. If your reason for looking at the DSO2D15 is the generator,
          the DSO2D10 gives you the same generator and EXT input without paying for bandwidth you may not use. Our{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" className={link}>
            DSO2C10 vs DSO2D10
          </Link>{" "}
          page covers that step, and{" "}
          <Link href="/oscilloscopes/hantek-dso2d15-vs-hantek-dso2d10" className={link}>
            DSO2D15 vs DSO2D10
          </Link>{" "}
          isolates the bandwidth step.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Figure caption={<>Rated bandwidth: 50% more on the DSO2D15.</>}>
            <BarChart
              items={[
                { label: "DSO2D15", value: 150, display: "150 MHz", highlight: true },
                { label: "DSO2C10", value: 100, display: "100 MHz" },
              ]}
            />
          </Figure>
          <Figure caption={<>Rise time, ns: Hantek&apos;s 2.4 ns for the DSO2D15 against an estimated 3.5 ns.</>}>
            <BarChart
              items={[
                { label: "DSO2C10 (estimate)", value: 3.5, display: "≈3.5 ns" },
                { label: "DSO2D15 (Hantek)", value: 2.4, display: "2.4 ns", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: a microphone preamp you have to feed</h2>
        <p className="text-muted leading-7 mb-4">
          A preamp doesn&apos;t make its own test signal. On the DSO2D15 you set GEN OUT to a 1 kHz sine at, say,
          20 mVpp (illustrative; Hantek lists 10 mV to 7 Vpp into high impedance), connect it to the input, and put
          channel 1 on the input and channel 2 on the output. If channel 2 reads 2 Vpp, the gain is 2 ÷ 0.02 = 100,
          or 40 dB. Raise the generator level until the output peaks flatten and you have found the clipping point.
          The DSO2C10 does the same measurement only with a separate generator on the bench.
        </p>
        <Figure
          caption={
            <>
              Stimulus-and-response wiring. The DSO2D15 sources the test signal from its own GEN OUT; the DSO2C10 needs
              a separate bench generator for the same measurement.
            </>
          }
        >
          <GeneratorLoopDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: a fast logic edge on a hobby FPGA board</h2>
        <p className="text-muted leading-7 mb-4">
          An edge of 3 ns (illustrative) is quick for hobby work but common on fast logic. A scope draws roughly
          the root-sum-of-squares of the real edge and its own rise time. On the DSO2D15 that is
          √(3² + 2.4²) ≈ 3.8 ns, about 28% slow. On a 100 MHz front end such as the DSO2C10&apos;s, using the
          0.35 ÷ bandwidth estimate of 3.5 ns, it is √(3² + 3.5²) ≈ 4.6 ns, about 54% slow. Neither tells the full
          truth at this speed, but the DSO2D15 is clearly closer. Note that with both channels on each samples at
          500 MSa/s, so a 2 ns sample spacing limits how finely either scope places that edge.
        </p>
        <KeyIdea title="Bandwidth only counts at 10X">
          Hantek&apos;s table says bandwidth falls to 6 MHz with a probe set to 1X on every DSO2000 model. Whichever
          one you buy, set probe and channel to 10X for anything faster than a few megahertz, or the 150 MHz rating
          is irrelevant.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: CAN traffic triggered from a crank sensor</h2>
        <p className="text-muted leading-7 mb-4">
          Both scopes decode CAN and LIN, so the bus itself is no problem on the cheaper one. The difference shows
          when you want to start the capture from a third signal, for example a crank or cam sensor, while both
          channels sit on CAN-H and CAN-L. The DSO2D15&apos;s EXT input can take that trigger; on the DSO2C10 you
          would give up one bus line to the trigger signal. If EXT is the only reason, the DSO2D10 has it too.
        </p>
        <Callout title="A 100X probe extends range, not safety">
          The P4100 in the DSO2D15 box divides the signal by 100, which keeps large voltages within the screen&apos;s
          range. It does not isolate anything. Both scopes are mains-powered with earthed probe grounds, and Hantek
          rates the inputs at 300 V CAT II with a 10X probe. Clip the ground only to a point at earth potential; for
          mains-referenced or floating measurements use a differential probe, and leave building wiring to an
          electrician.
        </Callout>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your bench", "Better fit", "Deciding spec"]}
          rows={[
            ["Serial-bus debugging only", "Hantek DSO2C10", "Same decode list, no extras to pay for"],
            ["Audio or sensor stages you must feed", "Hantek DSO2D15 (or DSO2D10)", "Built-in 25 MHz sine generator"],
            ["Edges around 3 ns or signals above 30 MHz", "Hantek DSO2D15", "150 MHz and 2.4 ns rise time"],
            ["Trigger from a third signal", "Hantek DSO2D15 (or DSO2D10)", "EXT input on generator models only"],
            ["You already own a function generator", "Hantek DSO2C10", "The built-in one would duplicate it"],
            ["Higher-voltage signals within the scope's ratings", "Hantek DSO2D15", "Listing includes a P4100 100X probe"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Neither scope carries our Hands-on Tested badge; both are assessed from Hantek&apos;s published
          specifications. For a different budget alternative to each, see{" "}
          <Link href="/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" className={link}>
            DSO2C10 vs FNIRSI 1014D
          </Link>{" "}
          and{" "}
          <Link href="/oscilloscopes/hantek-dso2d15-vs-rigol-ds1054z" className={link}>
            DSO2D15 vs Rigol DS1054Z
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "The DSO2D15 adds a 25 MHz generator, 150 MHz and an EXT trigger to the DSO2C10's otherwise identical platform. Buy it only if you need the generator and the bandwidth together; for decode-only work the DSO2C10 is enough, and for the generator alone the DSO2D10 in between is the better value.",
  faqs: [
    {
      question: "Is there a Hantek model between the DSO2C10 and DSO2D15?",
      answer:
        "Yes, the DSO2D10. It shares the same DSO2000 platform at 100 MHz like the DSO2C10, but adds the one-channel 25 MHz generator and the external trigger input like the DSO2D15. If you want a signal source but your signals stay below about 20-33 MHz, it covers the job without paying for the extra bandwidth.",
    },
    {
      question: "What is the P4100 100X probe in the DSO2D15 box for?",
      answer:
        "A 100X probe divides the input by 100, so a signal of several hundred volts appears as a few volts at the scope input and fits the screen. It suits measurements such as a motor drive's DC bus on equipment that is safely earth referenced. It isn't an isolating probe: for mains-referenced points you still need a differential probe on either scope.",
    },
    {
      question: "Which is better for automotive CAN and LIN work?",
      answer:
        "The DSO2C10 decodes CAN and LIN just as the DSO2D15 does, and vehicle bus speeds are far below 100 MHz, so bandwidth doesn't matter here. The DSO2D15's external trigger input helps if you want to sync captures to a crank or cam signal while both channels watch the bus. The DSO2D10 offers that input too, at 100 MHz.",
    },
    {
      question: "Are the DSO2C10 and DSO2D15 the same size and weight?",
      answer:
        "Hantek's DSO2000 table gives one set of figures for the series: 318 × 110 × 150 mm, 1900 g and under 30 W of power. Both use the same 7-inch 800 × 480 screen and the same front panel, which is why the DSO2C10 still shows WAVE GEN labels. On a bench they take the same space.",
    },
    {
      question: "Does the DSO2D15's extra bandwidth help with two channels on?",
      answer:
        "Less than with one. With both channels running each samples at 500 MSa/s, which is about 3.3 samples per cycle at 150 MHz against 5 at 100 MHz. Interpolation still draws a sine, but fast edges are placed on a 2 ns grid either way. For two-channel work above about 50 MHz, a scope with a higher per-channel sample rate is the stronger choice.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Hantek DSO2C10 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2c10-vs-hantek-dso2d10" },
    { label: "Hantek DSO2D15 vs Hantek DSO2D10", href: "/oscilloscopes/hantek-dso2d15-vs-hantek-dso2d10" },
    { label: "Hantek DSO2D10 review", href: "/oscilloscopes/hantek-dso2d10-review" },
    { label: "Hantek DSO2C10 vs FNIRSI 1014D", href: "/oscilloscopes/hantek-dso2c10-vs-fnirsi-1014d" },
    { label: "How to compare input and output signals", href: "/oscilloscopes/how-to-compare-input-and-output-signals-on-an-oscilloscope" },
    { label: "What is oscilloscope bandwidth?", href: "/oscilloscopes/what-is-oscilloscope-bandwidth" },
  ],
};

export default function HantekDso2c10VsHantekDso2d15Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
