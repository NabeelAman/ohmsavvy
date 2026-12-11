import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// DHO914S two-channel sample rate, memory by channel count, waveform rate, generator amplitude, Bode plot range, I/O and power
// per Rigol's DHO900 data sheet, https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-bea3b849-2334-4a6c-8bb3-ed67dc16b97f/1/-/-/-/-/DHO900_DataSheet_EN.pdf (checked 2026-10-24).
// DHO914S 2.8 ns typical rise time, 50 ohm generator output, Bode plot 10 to 300 points per octave and standard probes
// (four 150 MHz PVP3150) per the same data sheet, as cited on rigol-dho914s-vs-rigol-dho924s (checked 2026-11-07).
// SDS1104X-E memory, display, waveform rate and standard decoding per https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/ (checked 2026-10-24).
// SDS1104X-E 8-bit resolution, AC power and MSO/USB AWG options per Siglent's SDS1000X-E data sheet, https://siglentna.com/download/22005/ (checked 2026-10-24).
// SDS1104X-E trigger list (edge, slope, pulse width, window, runt, interval, dropout, pattern, video), 38 measurements and
// hardware pass/fail per the same data sheet, as cited on siglent-sds1104x-e-vs-hantek-dso5102p.
// The SDS1104X-E is owner-tested (handsOnTested); no measurements from that unit are published here.
const path = "/oscilloscopes/rigol-dho914s-vs-siglent-sds1104x-e";

const dho914s = picks.find((p) => p.name === "Rigol DHO914S")!;
const sds1104 = picks.find((p) => p.name === "Siglent SDS1104X-E")!;

export const metadata = buildMetadata({
  title: "Rigol DHO914S vs SDS1104X-E for a Home Lab",
  description:
    "Rigol DHO914S vs Siglent SDS1104X-E for a home lab: a scope that also makes signals and sweeps Bode plots, or a faster pure four-channel scope. Worked jobs.",
  path: "/oscilloscopes/rigol-dho914s-vs-siglent-sds1104x-e",
  image: dho914s.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DHO914S vs Siglent SDS1104X-E for a Home Lab",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "If your home lab has no signal generator yet, buy the Rigol DHO914S: it is a 125 MHz, 12-bit scope that also outputs test signals up to 25 MHz and plots frequency response by itself. If a generator already sits on your bench and you mostly watch four fast lines at once, the Siglent SDS1104X-E is the better pure scope, holding 500 MSa/s on every channel. The question to ask is whether you mainly characterize circuits or observe them.",
  a: {
    pick: dho914s,
    imageAlt: "Rigol DHO914S 125 MHz 12-bit oscilloscope with built-in signal generator, front panel",
    chooseIf: [
      "You design filters, preamps or tone controls and want gain and phase plotted from 10 Hz up",
      "You test firmware that reads frequencies or pulses and need a square source up to 15 MHz on demand",
      "You record long bursts on four channels: 10 Mpts each, about 32 ms at full rate",
      "You expect to add 16 logic inputs later with the PLA2216 probe",
    ],
  },
  b: {
    pick: sds1104,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E four-channel digital oscilloscope, front panel",
    chooseIf: [
      "Your bench already has a function generator, so a built-in one would sit idle",
      "You routinely run all four inputs on fast digital lines and want 2 ns between samples on each",
      "You hunt glitches in normal mode, where it lists 100,000 waveforms per second",
      "You want runt, dropout, window and pattern triggers alongside free serial decoding",
    ],
  },
  extraSpecs: [
    { label: "Sample rate, 4 channels on", a: "312.5 MSa/s per channel", b: "500 MSa/s per channel" },
    { label: "Vertical resolution", a: "12-bit", b: "8-bit" },
    { label: "Memory depth", a: "50 Mpts (1 ch); 10 Mpts (3–4 ch)", b: "14 Mpts (interleaved); 7 Mpts per channel" },
    { label: "Built-in signal generator", a: "1 channel, 25 MHz, with Bode plot", b: "None (USB AWG module optional)" },
    { label: "Digital channels", a: "16 (PLA2216 probe sold separately)", b: "16 as a paid MSO option" },
    { label: "Standard decoding", a: "Parallel, UART, I2C, SPI, CAN, LIN", b: "I2C, SPI, UART/RS232, CAN, LIN" },
    { label: "Waveform update rate", a: "30,000 wfms/s; 1,000,000 in UltraAcquire", b: "100,000 wfm/s; 400,000 in sequence mode" },
    { label: "Rise time", a: "2.8 ns typical (Rigol)", b: "Not stated in our sources (≈3.5 ns by the 0.35 ÷ bandwidth rule)" },
    { label: "Display", a: "7-inch 1024 × 600 touchscreen", b: "7-inch 800 × 480 TFT-LCD" },
    { label: "Power", a: "USB-C, 15 V 3 A (45 W max)", b: "100–240 V AC, 50 W max" },
  ],
  differences: [
    "Signal source: the DHO914S has a one-channel arbitrary/function generator (sine to 25 MHz, square to 15 MHz, arbitrary to 10 MHz) plus Bode plot; the SDS1104X-E needs Siglent's optional USB AWG module.",
    "With all four inputs on, the Siglent samples each at 500 MSa/s and the Rigol at 312.5 MSa/s; with one input on, the Rigol's 1.25 GSa/s beats the Siglent's 1 GSa/s.",
    "Resolution is 12-bit (4,096 levels) on the Rigol and 8-bit (256 levels) on the Siglent.",
    "Memory per channel with four on is 10 Mpts against 7 Mpts, and 50 Mpts against 14 Mpts at the maximum.",
    "Bandwidth is 125 MHz against 100 MHz; Rigol states a 2.8 ns typical rise time.",
    "Update rate in normal mode favors the Siglent, 100,000 against 30,000 wfm/s; Rigol's UltraAcquire mode lists 1,000,000.",
    "Both decode UART, I2C, SPI, CAN and LIN at no charge. The Rigol runs from a USB-C 15 V supply; the Siglent from AC mains. Only the SDS1104X-E carries our Hands-on Tested badge.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Characterize or observe: what each box is built for</h2>
        <p className="text-muted leading-7 mb-4">
          A scope only watches. Half of the work in a home lab is asking a circuit a question first: what does this
          filter do at 20 kHz, does the firmware count a 1 MHz input correctly, how does the amplifier clip. That
          needs a source. The DHO914S puts one behind a BNC on the front panel, with a 50 Ω output and an amplitude
          range of 2 mV to 10 V up to 10 MHz (2 mV to 5 V above that). The SDS1104X-E leaves that job to a separate
          instrument or an optional USB module.
        </p>
        <p className="text-muted leading-7 mb-4">
          The Siglent&apos;s answer is speed per channel. Its four inputs each keep 500 MSa/s when all are running,
          against 312.5 MSa/s on the Rigol, and in normal acquisition it redraws the screen up to 100,000 times a
          second. On a bench full of fast digital lines, that is the more useful strength. The Rigol answers with
          deeper memory, so the trade is not one-sided even on pure scope work.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>Time each scope records at full rate with all four inputs on (memory per channel ÷ sample rate per channel).</>}>
            <BarChart
              items={[
                { label: "DHO914S: 10 Mpts at 312.5 MSa/s", value: 32, display: "32 ms", highlight: true },
                { label: "SDS1104X-E: 7 Mpts at 500 MSa/s", value: 14, display: "14 ms" },
              ]}
            />
          </Figure>
          <Figure caption={<>Waveforms drawn per second in each mode, log scale. Faster redraw shows rare events sooner.</>}>
            <BarChart
              log
              items={[
                { label: "DHO914S, normal (vector)", value: 30_000, display: "30,000/s" },
                { label: "SDS1104X-E, normal", value: 100_000, display: "100,000/s", highlight: true },
                { label: "SDS1104X-E, sequence", value: 400_000, display: "400,000/s" },
                { label: "DHO914S, UltraAcquire", value: 1_000_000, display: "1,000,000/s", highlight: true },
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The first chart surprises people. The Siglent samples faster per channel, so it fills its 7 Mpts in 14 ms;
          the Rigol samples slower and has more room, so it keeps going for 32 ms. With a single channel the gap
          widens: 50 Mpts at 1.25 GSa/s is 40 ms, against 14 Mpts at 1 GSa/s, or 14 ms. Our{" "}
          <Link href="/oscilloscopes/oscilloscope-memory-depth-explained" className={link}>
            memory depth explainer
          </Link>{" "}
          shows why that window matters for single-shot captures.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Four home-lab jobs, worked through</h2>
        <h3 className="text-lg font-semibold mb-2">1. Plotting a filter&apos;s response</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative circuit: an RC low-pass with 1.6 kΩ and 10 nF. Its corner is 1 ÷ (2π × 1.6 kΩ × 10 nF), about
          10 kHz. On the DHO914S, connect the generator to the input and to channel 1, the filter output to channel 2,
          and set a Bode sweep from 100 Hz to 1 MHz. That is four decades, about 13 octaves, so at 10 points per octave
          the scope takes roughly 130 readings and draws gain and phase. You should see a flat line, −3 dB and −45° near
          10 kHz, then a fall of about 20 dB per decade. Rigol allows 10 to 300 points per octave if you need finer
          detail around the corner. On the SDS1104X-E the same result means feeding an external generator, stepping
          its frequency by hand and reading the amplitude ratio at each step.
        </p>
        <h3 className="text-lg font-semibold mb-2">2. Testing firmware that counts pulses</h3>
        <p className="text-muted leading-7 mb-4">
          Say a microcontroller&apos;s input-capture code must report 1 kHz, 100 kHz and 1 MHz correctly. The
          DHO914S outputs a square wave up to 15 MHz, so you can step through those frequencies, watch the pin on
          channel 1 and compare with what the firmware prints. Keep the output amplitude inside the pin&apos;s rated
          input range, since the generator can reach 10 V. Without a source, the Siglent can only watch whatever
          signal the rest of your project happens to make.
        </p>
        <h3 className="text-lg font-semibold mb-2">3. A four-wire SPI bus at speed</h3>
        <p className="text-muted leading-7 mb-4">
          Illustrative bus: a 10 MHz clock, so 100 ns per bit. With clock, MOSI, MISO and chip select on all four
          inputs, the Siglent places a sample every 2 ns, about 50 per bit; the Rigol every 3.2 ns, about 31 per bit.
          Both decode SPI as standard and both have enough samples to read the bytes. The Siglent draws each edge with
          more points, which helps when you are judging ringing or setup time between clock and data. The Rigol holds
          32 ms of that traffic against 14 ms, which helps when the fault is in a later frame of a long transfer.
        </p>
        <h3 className="text-lg font-semibold mb-2">4. A rare glitch on a clock line</h3>
        <p className="text-muted leading-7 mb-4">
          In normal acquisition the Siglent redraws over three times as often, so a glitch that appears once in a few
          thousand cycles reaches the screen sooner without changing modes. Its trigger list includes runt, dropout,
          interval and pattern, which let you trigger directly on a short or missing pulse once you know what to look
          for. The Rigol needs its UltraAcquire mode to overtake that rate, at 1,000,000 waveforms per second. For the
          method, see{" "}
          <Link href="/oscilloscopes/how-to-use-oscilloscope-persistence-to-find-intermittent-glitches" className={link}>
            using persistence to find intermittent glitches
          </Link>
          .
        </p>
        <KeyIdea title="Where 12 bits show up in practice">
          Assuming eight vertical divisions at 20 mV per division, the screen spans 160 mV. An 8-bit converter splits
          that into steps of about 0.63 mV; a 12-bit converter into steps of about 0.04 mV. Front-end noise eats into
          the gain, but on a few millivolts of switching ripple the Rigol&apos;s trace stays readable after you zoom,
          where an 8-bit trace turns into visible stair steps.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your home lab", "Better fit", "Deciding spec"]}
          rows={[
            ["Audio hobbyist building tone stacks and preamps", "Rigol DHO914S", "Bode plot from 10 Hz with its own generator"],
            ["Embedded maker testing timer and capture firmware", "Rigol DHO914S", "Square output to 15 MHz"],
            ["Digital designer watching four fast lines together", "Siglent SDS1104X-E", "500 MSa/s on every channel"],
            ["Bench that already has a function generator", "Siglent SDS1104X-E", "No paying twice for a source"],
            ["Recording long four-channel bursts in one shot", "Rigol DHO914S", "32 ms vs 14 ms at full rate"],
            ["Chasing intermittent glitches without mode changes", "Siglent SDS1104X-E", "100,000 wfm/s normal; runt and dropout triggers"],
            ["Small bench powered from a USB-C supply", "Rigol DHO914S", "15 V 3 A USB-C input"],
          ]}
        />
        <Callout title="When the generator meets the circuit">
          A built-in generator makes it easy to drive a circuit, and just as easy to overdrive one: the DHO914S output
          reaches 10 V, more than many 3.3 V microcontroller pins tolerate. Set the amplitude before you connect the
          lead. Both scopes reference their probe grounds to the instrument, so keep them off mains-referenced nodes
          and see our guide on{" "}
          <Link href="/oscilloscopes/how-to-avoid-overdriving-an-oscilloscope" className={link}>
            avoiding overdriving an oscilloscope
          </Link>{" "}
          for the input side of the same problem.
        </Callout>
        <p className="text-muted leading-7 mt-4">
          For the DHO900 without a generator, read{" "}
          <Link href="/oscilloscopes/rigol-dho914-vs-rigol-dho804" className={link}>
            Rigol DHO914 vs Rigol DHO804
          </Link>
          . For an older four-channel scope with a generator against the same Siglent, see{" "}
          <Link href="/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" className={link}>
            Rigol DS1104Z-S Plus vs Siglent SDS1104X-E
          </Link>
          , and for a cheaper 12-bit Rigol against it, see{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" className={link}>
            Rigol DHO804 vs Siglent SDS1104X-E
          </Link>
          . The{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            Siglent SDS1104X-E review
          </Link>{" "}
          covers the Siglent in depth.
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Starting a home lab from nothing, the Rigol DHO914S is the better buy: one USB-C powered box gives you a 125 MHz 12-bit scope, a 25 MHz signal source and Bode plots, with longer full-rate captures on four channels. If a generator is already on your bench and your work is mostly fast multi-line digital debugging, the Siglent SDS1104X-E's 500 MSa/s per channel and quicker normal-mode redraw make it the stronger observer.",
  faqs: [
    {
      question: "Can the DHO914S Bode plot replace a network analyzer for audio projects?",
      answer:
        "For hobby audio work it covers the common jobs: filter corners, tone-stack curves and amplifier roll-off. Rigol lists sweeps starting as low as 10 Hz and ending as high as 25 MHz, at 10 to 300 points per octave. It is not a substitute for a dedicated audio analyzer when you need distortion figures or very low noise floors.",
    },
    {
      question: "Why does the SDS1104X-E record less time than the DHO914S with all four channels on?",
      answer:
        "Capture time is memory divided by sample rate. The Siglent has 7 Mpts per channel and samples each at 500 MSa/s, so it fills up in 14 ms. The Rigol has 10 Mpts per channel at 312.5 MSa/s, which lasts 32 ms. The Siglent gets finer timing detail; the Rigol gets a longer window.",
    },
    {
      question: "Can I add a signal generator to the SDS1104X-E later?",
      answer:
        "Yes. Siglent's SDS1000X-E data sheet lists a USB AWG module as an option for the four-channel models. It is a separate purchase and plugs in externally. If you already know you'll need a source, compare that combined cost with the DHO914S, which builds its generator and Bode plot function in.",
    },
    {
      question: "Which has the faster edge response, the DHO914S or the SDS1104X-E?",
      answer:
        "Rigol states a 2.8 ns typical rise time for the DHO914S. Our Siglent sources don't give a rise-time figure; the common 0.35 ÷ bandwidth approximation puts a 100 MHz scope near 3.5 ns. The difference only matters on edges of a few nanoseconds, such as fast logic families, not on typical microcontroller signals.",
    },
    {
      question: "Do logic channels cost extra on both scopes?",
      answer:
        "Yes, in different ways. The DHO914S has 16 digital inputs built in but needs Rigol's PLA2216 logic probe, sold separately, to use them. Siglent lists 16 digital channels for the SDS1104X-E as a paid MSO option. Neither includes the hardware for logic analysis in the box.",
    },
    {
      question: "Can the DHO914S run without a wall outlet?",
      answer:
        "Rigol lists a USB-C input at 15 V and 3 A (45 W maximum), so any USB-C supply that can deliver that meets the stated requirement. Rigol doesn't list a battery option of its own. The SDS1104X-E takes 100–240 V AC and draws up to 50 W, so it needs mains or an inverter.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Best oscilloscope for a home electronics lab", href: "/oscilloscopes/best-oscilloscope-for-home-electronics-lab" },
    { label: "Rigol DHO914 vs Rigol DHO804", href: "/oscilloscopes/rigol-dho914-vs-rigol-dho804" },
    { label: "Rigol DHO804 vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" },
    { label: "Rigol DS1104Z-S Plus vs Siglent SDS1104X-E", href: "/oscilloscopes/rigol-ds1104z-s-plus-vs-siglent-sds1104x-e" },
    { label: "Rigol DHO914S vs Rigol DHO924S", href: "/oscilloscopes/rigol-dho914s-vs-rigol-dho924s" },
    { label: "Siglent SDS1104X-E vs Siglent SDS1202X-E", href: "/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" },
    { label: "Oscilloscope buying guide", href: "/oscilloscopes/oscilloscope-buying-guide" },
    { label: "All oscilloscope comparisons", href: "/oscilloscopes/comparisons" },
  ],
};

export default function RigolDho914sVsSiglentSds1104xePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
