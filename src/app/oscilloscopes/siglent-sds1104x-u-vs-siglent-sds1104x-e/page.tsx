import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Differences per Siglent's application note "Comparison/Differences in SDS1000X-U and SDS1000X-E oscilloscope
// models", https://siglentna.com/application-note/differences_xe_vs_xu/ (checked 2026-11-07): 500 uV/div (X-E) vs
// 1 mV/div (X-U) minimum scale; 2 ADCs vs 1 (500 MSa/s vs 250 MSa/s with four channels on); 2 x 14 Mpt memory modules
// vs 1 (X-E 14 Mpts/ch when one of CH1/CH2 and one of CH3/CH4 are on, 7 Mpts/ch when both of a pair are on; X-U 14 Mpts
// one channel, 7 Mpts with two to four); on-screen Bode plot, external generator control, optional 16-channel MSO and
// web browser control on X-E only; 1 Mpt FFT (X-E) vs 128 kpt (X-U).
// Shared figures per https://siglentna.com/digital-oscilloscopes/sds1000x-u/ and
// https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/ (checked 2026-11-07):
// 100 MHz, 4 channels, 1 GSa/s, 100,000 wfm/s normal and 400,000 sequence, 80,000-frame history and segments, 7-inch
// 800 x 480, 10 one-button shortcuts, PP510 probes; decode X-U IIC/SPI/UART/CAN/LIN, X-E IIC/SPI/UART/RS232/CAN/LIN.
// SDS1104X-U 3.5 ns typical rise, 8-bit, 100-240 Vrms 50 W max, 2.6 kg per its data sheet
// https://siglentna.com/download/19383/ (checked 2026-11-07). SDS1104X-E 8-bit and 100-240 V AC 50 W max per
// https://siglentna.com/download/22005/ (as cited on /oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e).
// Amazon: SDS1104X-U B08PD3WKCZ and SDS1104X-E B0771N1ZF9 in stock at ZIP 10001 (checked 2026-11-08).
// SDS1104X-E is owner-tested (handsOnTested); no measurements from that unit are published here.

const path = "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e";
const xu = picks.find((p) => p.name === "Siglent SDS1104X-U")!;
const xe = picks.find((p) => p.name === "Siglent SDS1104X-E")!;

export const metadata = buildMetadata({
  title: "Siglent SDS1104X-U vs SDS1104X-E: What Changed",
  description:
    "Siglent SDS1104X-U vs SDS1104X-E: same 100 MHz four-channel platform, but the X-E has two converters, more memory, Bode plot and a logic option. Is it worth it?",
  path: "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e",
  image: xe.image,
});

const link = "text-accent hover:underline";

/** Converter layout per Siglent's application note: X-E has one ADC and memory module per channel pair; X-U shares one. */
function ConverterDiagram() {
  const chans = ["CH1", "CH2", "CH3", "CH4"];
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-auto"
      role="img"
      aria-label="Siglent SDS1104X-U vs SDS1104X-E converter diagram: in the SDS1104X-E, CH1 and CH2 share one converter and memory module and CH3 and CH4 share a second, giving 500 MSa/s each with all four on; in the SDS1104X-U all four channels share one converter and one memory module, giving 250 MSa/s each."
    >
      <text x="100" y="18" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-accent">SDS1104X-E</text>
      {chans.map((c, i) => (
        <g key={`e${c}`}>
          <text x="20" y={45 + i * 30} fontSize="9" className="fill-foreground">{c}</text>
          <path d={`M48 ${42 + i * 30} H100`} className="stroke-foreground" strokeWidth="1.2" />
        </g>
      ))}
      <rect x="100" y="30" width="70" height="44" rx="5" className="fill-accent/15 stroke-accent" strokeWidth="1.3" />
      <text x="135" y="50" fontSize="8.5" textAnchor="middle" className="fill-foreground">ADC 1</text>
      <text x="135" y="62" fontSize="8" textAnchor="middle" className="fill-muted">14 Mpts</text>
      <rect x="100" y="90" width="70" height="44" rx="5" className="fill-accent/15 stroke-accent" strokeWidth="1.3" />
      <text x="135" y="110" fontSize="8.5" textAnchor="middle" className="fill-foreground">ADC 2</text>
      <text x="135" y="122" fontSize="8" textAnchor="middle" className="fill-muted">14 Mpts</text>
      <text x="100" y="158" fontSize="8.5" textAnchor="middle" className="fill-accent">4 ch on: 500 MSa/s each</text>
      <text x="300" y="18" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-foreground">SDS1104X-U</text>
      {chans.map((c, i) => (
        <g key={`u${c}`}>
          <text x="220" y={45 + i * 30} fontSize="9" className="fill-foreground">{c}</text>
          <path d={`M248 ${42 + i * 30} H300`} className="stroke-foreground" strokeWidth="1.2" />
        </g>
      ))}
      <rect x="300" y="30" width="70" height="104" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.3" />
      <text x="335" y="80" fontSize="8.5" textAnchor="middle" className="fill-foreground">ADC</text>
      <text x="335" y="92" fontSize="8" textAnchor="middle" className="fill-muted">14 Mpts</text>
      <text x="300" y="158" fontSize="8.5" textAnchor="middle" className="fill-muted">4 ch on: 250 MSa/s each</text>
      <text x="200" y="188" fontSize="8.5" textAnchor="middle" className="fill-muted">Per Siglent&apos;s X-E vs X-U application note; simplified block view</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Siglent SDS1104X-U vs SDS1104X-E: What the Cheaper Model Drops",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "Buy the SDS1104X-U only if you are sure you will never want a logic analyzer, a Bode plot or fast four-channel captures, because those are hardware and feature cuts you can't add back later. Siglent's own application note lists exactly what goes: one of two converters, one of two memory modules, the 500 µV/div range, the logic option, Bode plot, web control and the long FFT. Everything else, from bandwidth to screen to decode, is shared.",
  a: {
    pick: xu,
    imageAlt: "Siglent SDS1104X-U four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "Your work is single-channel most of the time, where the X-U matches the X-E at 1 GSa/s and 14 Mpts",
      "Your four-channel jobs run below about 25 MHz, such as motor phases, PWM or slow buses",
      "You already own a USB logic analyzer and a way to plot frequency response",
      "You want CAN and LIN decode for automotive work at the lower price",
    ],
  },
  b: {
    pick: xe,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E four-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "You pair it with a Siglent SDG or SAG generator to plot filter and amplifier responses",
      "You want FFT bins about eight times narrower for hum, harmonics or audio spurs",
      "You compare two channels on long time bases and want 14 Mpts on each (CH1 with CH3)",
      "You might add 16 digital inputs through the MSO option later",
    ],
  },
  extraSpecs: [
    { label: "Converters", a: "1 for four channels", b: "2, one per channel pair" },
    { label: "Sample rate, all 4 channels on", a: "250 MSa/s", b: "500 MSa/s" },
    { label: "Memory per channel", a: "14 Mpts (1 ch); 7 Mpts (2–4 ch)", b: "14 Mpts (one per pair); 7 Mpts (both of a pair)" },
    { label: "Most sensitive scale", a: "1 mV/div", b: "500 µV/div" },
    { label: "FFT length", a: "128 kpts", b: "1 Mpt" },
    { label: "Bode plot", a: "None", b: "On screen, controlling a Siglent SDG or SAG generator" },
    { label: "Logic option", a: "None", b: "16-channel MSO option" },
    { label: "Web browser control", a: "None", b: "Yes" },
    { label: "Standard decode", a: "I2C, SPI, UART, CAN, LIN", b: "I2C, SPI, UART, RS232, CAN, LIN" },
    { label: "Shared", a: "100 MHz; 100,000 wfm/s; 7-inch 800 × 480; PP510 probes", b: "100 MHz; 100,000 wfm/s; 7-inch 800 × 480; PP510 probes" },
  ],
  differences: [
    "Four channels on: 500 MSa/s per channel on the X-E against 250 MSa/s on the X-U, because the X-E has a converter for each channel pair.",
    "Two channels on: the X-E keeps 14 Mpts each when the channels come from different pairs; the X-U drops to 7 Mpts with any second channel.",
    "FFT: 1 Mpt on the X-E against 128 kpts on the X-U, so spectral bins are about 7.8 times narrower at the same sample rate.",
    "Sensitivity: 500 µV/div on the X-E against 1 mV/div on the X-U.",
    "X-E only: on-screen Bode plot with external generator control, the optional 16-channel logic upgrade and web browser control.",
    "Identical: 100 MHz, 1 GSa/s with one channel, 100,000 wfm/s (400,000 sequence), 80,000-frame history, the 7-inch 800 × 480 screen and PP510 probes.",
    "The SDS1104X-E carries our Hands-on Tested badge; the SDS1104X-U assessment is desk research against Siglent's documents.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">An extra-by-extra audit of the upgrade</h2>
        <p className="text-muted leading-7 mb-4">
          Because the two scopes share a platform, the useful question isn&apos;t which is better but which of the
          X-E&apos;s extras you would actually use. The table lists each one, what it does and the kind of work
          that needs it. If you can&apos;t see yourself in the last column for any row, the X-U is the sensible buy.
        </p>
        <DataTable
          head={["X-E extra", "What it gives you", "Who needs it"]}
          rows={[
            ["Second converter", "500 MSa/s per channel with four on, not 250", "Four-channel work on signals above about 25 MHz"],
            ["Second memory module", "14 Mpts on each of two channels (one per pair)", "Input-versus-output captures on long time bases"],
            ["1 Mpt FFT", "About 7.8× finer frequency bins than 128 kpts", "Audio, hum and harmonic hunting"],
            ["500 µV/div range", "Half the smallest scale of the X-U", "Sensor and low-level analog signals"],
            ["Bode plot", "Gain and phase versus frequency, drawn by the scope", "Filter, amplifier and loop design"],
            ["16-channel MSO option", "Digital inputs alongside the four analog channels", "Parallel buses, many GPIO lines"],
            ["Web browser control", "View and operate the scope over the network", "Remote labs, recording from a PC"],
          ]}
        />
        <Figure
          caption={
            <>
              Simplified block view from Siglent&apos;s application note: each X-E channel pair gets its own
              converter and memory; the X-U runs all four through one.
            </>
          }
        >
          <ConverterDiagram />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">The FFT gap, worked through</h2>
        <p className="text-muted leading-7 mb-4">
          FFT bin width is the sample rate divided by the number of FFT points. Take an illustrative capture of a
          noisy audio preamp at 1 MSa/s. On the X-U, 1,000,000 ÷ 128,000 gives bins about 7.8 Hz wide. On the X-E,
          1,000,000 ÷ 1,000,000 gives 1 Hz bins. With 7.8 Hz bins, 60 Hz mains hum and its sidebands smear into
          neighboring bins; with 1 Hz bins you can see whether a spur sits at exactly 120 Hz (full-wave rectifier
          ripple) or drifts beside it, which points to a different source.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>FFT length on each model, log scale.</>}>
            <BarChart
              log
              items={[
                { label: "SDS1104X-E", value: 1_000_000, display: "1,000,000 points", highlight: true },
                { label: "SDS1104X-U", value: 128_000, display: "128,000 points" },
              ]}
            />
          </Figure>
          <Figure caption={<>Bin width at an illustrative 1 MSa/s: narrower separates closer tones.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-U", value: 7.8, display: "about 7.8 Hz" },
                { label: "SDS1104X-E", value: 1, display: "1 Hz", highlight: true },
              ]}
            />
          </Figure>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Three jobs where the choice is clear</h2>
        <h3 className="text-lg font-semibold mb-2">A brushless motor driver: the X-U is enough</h3>
        <p className="text-muted leading-7 mb-4">
          Three phase voltages and a Hall sensor fill all four channels. With an illustrative 20 kHz PWM, one
          period is 50 µs, so even the X-U&apos;s 250 MSa/s puts 12,500 samples in each period. Commutation timing
          and dead time read cleanly on both scopes, and the X-U decodes the CAN link to the controller as well.
          Paying for the second converter buys nothing here.
        </p>
        <h3 className="text-lg font-semibold mb-2">An active crossover or filter: the X-E earns its keep</h3>
        <p className="text-muted leading-7 mb-4">
          Characterizing a filter by hand means stepping a generator through frequencies and writing down the output
          amplitude at each one. Siglent lists an on-screen Bode plot for the X-E that drives an external Siglent
          SDG or SAG generator and draws gain and phase across the sweep. The X-U has no Bode plot or generator
          control, so you would be back to the notebook, or to a separate analyzer.
        </p>
        <h3 className="text-lg font-semibold mb-2">A small sensor signal: a modest X-E edge</h3>
        <p className="text-muted leading-7 mb-4">
          At its 500 µV/div range the X-E shows 4 mV across eight divisions, so each of its 256 levels is about
          15.6 µV. The X-U&apos;s 1 mV/div range shows 8 mV, about 31 µV per level. That helps with thermocouple or
          strain-gauge outputs, but both remain 8-bit scopes. For serious low-level work the bigger step is a
          12-bit model, covered in{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" className={link}>
            SDS814X HD vs SDS1104X-E
          </Link>
          .
        </p>
        <KeyIdea title="Channel pairs matter on the X-E">
          The X-E&apos;s memory advantage on two channels only appears when you use one channel from each pair, such
          as CH1 with CH3. Plug both signals into CH1 and CH2 and it drops to 7 Mpts each, the same as the X-U. Wire
          your probes accordingly.
        </KeyIdea>
        <div className="mt-4">
          <Callout title="Motor drives run from rectified mains or big batteries">
            Both scopes have earthed probe grounds. On a mains-fed motor drive the DC bus can sit at several hundred
            volts relative to earth, so a ground clip on the inverter side turns the scope into the short circuit. Fit a
            differential probe there, and have a qualified technician work on equipment wired into a building supply.
          </Callout>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your situation", "Pick", "Deciding spec"]}
          rows={[
            ["Firmware debugging on one or two lines", "Siglent SDS1104X-U", "Identical 1 GSa/s and 14 Mpts with one channel"],
            ["Motor, PWM or slow-bus work on four channels", "Siglent SDS1104X-U", "250 MSa/s is ample below about 25 MHz"],
            ["Audio, hum or harmonic analysis", "Siglent SDS1104X-E", "1 Mpt FFT against 128 kpts"],
            ["Filter, crossover or loop response", "Siglent SDS1104X-E", "Bode plot with a Siglent generator"],
            ["Four fast digital lines, maybe more later", "Siglent SDS1104X-E", "500 MSa/s each and the 16-channel MSO option"],
            ["A remote or shared lab", "Siglent SDS1104X-E", "Web browser control"],
            ["Vehicle CAN and LIN networks", "Either", "Both decode CAN and LIN as standard"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The X-E is the scope our owner has tested; this page uses only Siglent&apos;s published figures, not bench
          results. Read the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            Siglent SDS1104X-E review
          </Link>{" "}
          for the X-E on its own, or see how the X-U fares against Rigol&apos;s generator model in{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1104z-s-plus" className={link}>
            SDS1104X-U vs DS1104Z-S Plus
          </Link>
          .
        </p>
      </section>
    </>
  ),
  bottomLine:
    "The SDS1104X-U is the X-E with its growth path removed: identical with one channel on, but with no logic option, no Bode plot, a shorter FFT and half the four-channel sample rate. Buy the X-E if any of those could matter within the life of the scope; buy the X-U if your work is mostly one or two channels below 25 MHz.",
  chooseNeitherIf:
    "You need fine detail on small signals. Both are 8-bit; Siglent's SDS814X HD is the 12-bit, 100 MHz four-channel option.",
  faqs: [
    {
      question: "Can I upgrade an SDS1104X-U to an SDS1104X-E with a license key?",
      answer:
        "Not according to Siglent's own description of the differences. The X-E has a second analog-to-digital converter and a second 14 Mpt memory module, which are hardware, so the X-U's 250 MSa/s four-channel rate and its memory split can't be changed by software. Siglent's note also lists the logic option and Bode plot for the X-E only.",
    },
    {
      question: "Does the SDS1104X-E's Bode plot work with any function generator?",
      answer:
        "Siglent's series page describes the Bode plot as controlling an external Siglent SDG or SAG generator, so plan on a Siglent unit if you want the automated sweep. With another brand of generator you can still measure frequency response by hand, stepping the frequency and reading amplitude and phase on two channels.",
    },
    {
      question: "Is the X-E worth it if I only ever use two channels?",
      answer:
        "Partly. With two channels from different pairs, such as CH1 and CH3, the X-E keeps 14 Mpts on each while the X-U drops to 7 Mpts, which doubles full-rate record time. Two-channel sample rate is 500 MSa/s on both. If you also want Bode plots, the X-E's two-channel case gets stronger; if not, the X-U is close.",
    },
    {
      question: "Which is better for car diagnostics?",
      answer:
        "For most automotive work the X-U is enough. Both decode CAN and LIN as standard, both have four channels and both capture up to 100,000 waveforms a second. Ignition, injector and sensor signals are far below the frequencies where the X-U's 250 MSa/s four-channel rate would limit you. The X-E's extras are aimed at lab and design work rather than vehicles.",
    },
    {
      question: "Does the X-E's 500 µV/div range make it a low-noise scope?",
      answer:
        "It makes it more sensitive, not necessarily quieter. The 500 µV/div range shrinks each step to about 15.6 µV, half the X-U's smallest, but both scopes use 8-bit converters and the noise floor isn't in the figures we used. For millivolt-level work where noise matters, a 12-bit scope is the bigger improvement.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "SDS1104X-U vs DS1104Z-S Plus", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-ds1104z-s-plus" },
    { label: "Siglent SDS1104X-U vs Rigol DHO804", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804" },
    { label: "Siglent SDS814X HD vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds814x-hd-vs-siglent-sds1104x-e" },
    { label: "Siglent SDS1104X-E vs Siglent SDS1202X-E", href: "/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" },
    { label: "How to use oscilloscope bandwidth measurement for an amplifier", href: "/oscilloscopes/how-to-use-oscilloscope-bandwidth-measurement-for-an-amplifier" },
  ],
};

export default function SiglentSds1104xUVsSiglentSds1104xEPage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
