import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

// Rigol DS1102Z-E per Rigol's DS1000Z-E data sheet,
// https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z-E_DataSheet_EN.pdf
// (checked 2026-11-07): 100 MHz, 2 analog channels plus an external trigger input, 1 GSa/s single / 500 MSa/s dual,
// 24 Mpts single / 12 Mpts dual standard, 8-bit, 1 mV/div to 10 V/div, 30,000 wfms/s, up to 60,000-frame recording,
// 7-inch 800 x 480, decode Parallel, RS232/UART, I2C, SPI, USB host/device, LAN, AUX, 100-240 V AC 50 W max,
// 313.1 x 160.8 x 122.4 mm, 2.9 kg. Rise time not in the extracted data sheet text; 0.35 / BW estimate labeled.
// The site's DS1102Z-E Pick notes Rigol's series page says 12M standard memory, conflicting with the data sheet.
// Rigol DHO802 per Rigol's DHO800 data sheet,
// https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf
// (checked 2026-11-07): 70 MHz, 5 ns typical, "2 + EXT" channels, 12-bit, 1.25 GSa/s single / 625 MSa/s both,
// 25 / 10 Mpts, 30,000 wfms/s vector and 1,000,000 UltraAcquire, 500,000-frame recording, 500 uV/div (magnified
// 1 mV/div) to 10 V/div, decode Parallel/RS232-UART/I2C/SPI/CAN, 7-inch 1024 x 600 touchscreen, HDMI, USB-C 15 V 3 A,
// 265.35 x 161.75 x 77.38 mm, 1.78 kg.
// Amazon: DS1102Z-E B08J3SDBDT and DHO802 B0CGHQ2STR in stock at ZIP 10001 (checked 2026-11-08).

const path = "/oscilloscopes/rigol-ds1102z-e-vs-rigol-dho802";
const ds1102ze = picks.find((p) => p.name === "Rigol DS1102Z-E")!;
const dho802 = picks.find((p) => p.name === "Rigol DHO802")!;

export const metadata = buildMetadata({
  title: "Rigol DS1102Z-E vs DHO802: Two-Channel Pick",
  description:
    "Rigol DS1102Z-E vs DHO802: two Rigol two-channel scopes: one with 100 MHz at 8 bits and one with 70 MHz at 12 bits. Where the bandwidth gap matters.",
  path: "/oscilloscopes/rigol-ds1102z-e-vs-rigol-dho802",
  image: ds1102ze.image,
});

const link = "text-accent hover:underline";

/** Frequency ruler: the comfortable range of each scope by the 3–5× rule, with common hobby signals placed on it. */
function RangeDiagram() {
  const x = (mhz: number) => 30 + mhz * 10;
  const signals = [
    { f: 8, l: "8 MHz SPI" },
    { f: 16, l: "16 MHz AVR clock" },
    { f: 25, l: "25 MHz Ethernet ref" },
  ];
  return (
    <svg
      viewBox="0 0 400 190"
      className="w-full h-auto"
      role="img"
      aria-label="Rigol DS1102Z-E vs DHO802 frequency ruler: by the three-to-five-times rule the 70 MHz DHO802 is comfortable up to about 14 to 23 megahertz and the 100 MHz DS1102Z-E up to about 20 to 33 megahertz; an 8 MHz SPI clock and a 16 MHz microcontroller clock sit inside both ranges and a 25 MHz clock sits inside only the DS1102Z-E's."
    >
      <line x1="30" y1="150" x2="370" y2="150" className="stroke-muted" strokeWidth="1" />
      {[0, 5, 10, 15, 20, 25, 30].map((m) => (
        <g key={m}>
          <line x1={x(m)} y1="146" x2={x(m)} y2="154" className="stroke-muted" strokeWidth="1" />
          <text x={x(m)} y="168" fontSize="8.5" textAnchor="middle" className="fill-muted">{m}</text>
        </g>
      ))}
      <text x="370" y="168" fontSize="8.5" textAnchor="end" className="fill-muted">MHz</text>
      <rect x={x(0)} y="40" width={x(14) - x(0)} height="18" rx="3" className="fill-accent" />
      <rect x={x(14)} y="40" width={x(23.3) - x(14)} height="18" rx="3" className="fill-accent/40" />
      <text x={x(0) + 4} y="34" fontSize="9" className="fill-foreground">DHO802 (70 MHz): clean to ~14 MHz, usable to ~23 MHz</text>
      <rect x={x(0)} y="82" width={x(20) - x(0)} height="18" rx="3" className="fill-foreground" />
      <rect x={x(20)} y="82" width={x(33.3) - x(20)} height="18" rx="3" className="fill-foreground/40" />
      <text x={x(0) + 4} y="76" fontSize="9" className="fill-foreground">DS1102Z-E (100 MHz): clean to ~20 MHz, usable to ~33 MHz</text>
      {signals.map((s) => (
        <g key={s.l}>
          <line x1={x(s.f)} y1="110" x2={x(s.f)} y2="146" className="stroke-accent" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x={x(s.f)} y="124" fontSize="8" textAnchor="middle" className="fill-muted">{s.l}</text>
        </g>
      ))}
      <text x="200" y="186" fontSize="8.5" textAnchor="middle" className="fill-muted">Ranges are the 3–5× rule of thumb applied to each rated bandwidth</text>
    </svg>
  );
}

const comparison: ProductComparisonContent = {
  category: "oscilloscopes",
  heading: "Rigol DS1102Z-E vs DHO802: Bandwidth or Bits?",
  path,
  published: "2026-11-08",
  updated: "2026-12-11",
  intro:
    "This is Rigol's old platform against its new one, both with two channels and an external trigger. Pick the DS1102Z-E if your fastest signal sits between about 15 and 30 MHz, because its 100 MHz front end attenuates those signals less. Pick the DHO802 for everything slower: its 12-bit converter, CAN decoding, 500,000-frame recording and 1.78 kg USB-C case make it the better everyday instrument below that line.",
  a: {
    pick: ds1102ze,
    imageAlt: "Rigol DS1102Z-E two-channel 100 MHz oscilloscope, front panel",
    chooseIf: [
      "You measure 20 to 30 MHz clocks or oscillators, where 70 MHz starts to shave amplitude",
      "Your course, lab manual or club uses DS1000Z-family scopes and you want the same menus",
      "You want slightly more memory with both channels on: 12 Mpts per the data sheet, against 10",
      "The scope will live on one mains-powered bench and never move",
    ],
  },
  b: {
    pick: dho802,
    imageAlt: "Rigol DHO802 two-channel 70 MHz 12-bit oscilloscope, front panel",
    chooseIf: [
      "You debug a robot, e-bike or car module on CAN, which only the DHO802 decodes",
      "You want to step back through up to 500,000 recorded frames after an intermittent fault",
      "You look at audio, sensor or supply signals in the millivolts, where 12 bits and 500 µV/div help",
      "You carry the scope between a home desk and a lab or makerspace",
    ],
  },
  extraSpecs: [
    { label: "Inputs", a: "2 + external trigger", b: "2 + external trigger" },
    { label: "Rise time", a: "About 3.5 ns (0.35 ÷ BW estimate)", b: "5 ns typical (Rigol)" },
    { label: "Vertical resolution", a: "8-bit", b: "12-bit" },
    { label: "Sample rate, 1 / 2 channels", a: "1 GSa/s / 500 MSa/s", b: "1.25 GSa/s / 625 MSa/s" },
    { label: "Memory, 1 / 2 channels", a: "24 / 12 Mpts (data sheet)", b: "25 / 10 Mpts" },
    { label: "Most sensitive scale", a: "1 mV/div", b: "500 µV/div (magnified 1 mV/div)" },
    { label: "Waveform rate", a: "30,000 wfms/s", b: "30,000 wfms/s; 1,000,000 UltraAcquire" },
    { label: "Frame recording", a: "Up to 60,000 frames", b: "Up to 500,000 frames" },
    { label: "Decode", a: "Parallel, RS232/UART, I2C, SPI", b: "Parallel, RS232/UART, I2C, SPI, CAN" },
    { label: "Display", a: "7-inch 800 × 480, buttons", b: "7-inch 1024 × 600 touchscreen, HDMI" },
    { label: "Size, weight, power", a: "313 × 161 × 122 mm; 2.9 kg; 100–240 V AC", b: "265 × 162 × 77 mm; 1.78 kg; USB-C 15 V" },
  ],
  differences: [
    "Bandwidth: 100 MHz on the DS1102Z-E, 70 MHz on the DHO802. The older scope has 30 MHz more headroom.",
    "Converter: 8-bit (256 levels) on the DS1102Z-E against 12-bit (4,096 levels) on the DHO802, a 16-fold finer step.",
    "Sample rate goes the other way: 625 against 500 MSa/s per channel with both on, and 1.25 against 1 GSa/s with one.",
    "Memory with both on: 12 Mpts on the DS1102Z-E per Rigol's data sheet, 10 Mpts on the DHO802. Rigol's own series page lists less for the DS1102Z-E (see below).",
    "Fault replay: 500,000 recorded frames on the DHO802 against 60,000; the DHO802 also lists a 1,000,000 wfms/s UltraAcquire mode.",
    "CAN decode is standard on the DHO802 only; both decode parallel, UART, I2C and SPI.",
    "Both are desk research for OhmSavvy; neither has our Hands-on Tested badge.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Old platform, new platform: what changed</h2>
        <p className="text-muted leading-7 mb-4">
          The DS1102Z-E is the two-channel, 100 MHz member of the DS1000Z family, the platform a generation of
          hobbyists and teaching labs learned on. The DHO802 is the two-channel member of Rigol&apos;s newer DHO800
          line. Rigol didn&apos;t simply make the new one faster. It traded 30 MHz of bandwidth for a 12-bit
          converter, a faster sampler and a smaller case, so the right choice depends on which side of that trade your
          signals fall.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <Figure caption={<>What Rigol gave up and gained between the two platforms, as ratios (DHO802 ÷ DS1102Z-E).</>}>
            <BarChart
              items={[
                { label: "Vertical levels", value: 16, display: "16× (4,096 vs 256)", highlight: true },
                { label: "Frame recording", value: 8.3, display: "8.3× (500k vs 60k)", highlight: true },
                { label: "2-ch sample rate", value: 1.25, display: "1.25× (625 vs 500)", highlight: true },
                { label: "Bandwidth", value: 0.7, display: "0.7× (70 vs 100 MHz)" },
                { label: "Weight", value: 0.61, display: "0.61× (1.78 vs 2.9 kg)" },
              ]}
            />
          </Figure>
          <Figure caption={<>Where common clocks land against each scope&apos;s comfortable range by the 3–5× rule.</>}>
            <RangeDiagram />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The ratio chart makes the pattern plain: four of five changes favor the new scope, and the one that
          doesn&apos;t, bandwidth, is the one buyers notice first on a spec sheet. Whether it matters depends on
          one number: the fastest signal you measure.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: a 25 MHz oscillator on a microcontroller board</h2>
        <p className="text-muted leading-7 mb-4">
          Bandwidth is the frequency where a scope shows a sine at about 70.7% of its true size. A common textbook
          approximation for the roll-off below that point is a single-pole response, amplitude ≈ 1 ÷ √(1 + (f ÷
          BW)²). It is a rough model, not a Rigol figure, but it shows the size of the effect:
        </p>
        <DataTable
          head={["Signal (illustrative)", "DS1102Z-E (100 MHz)", "DHO802 (70 MHz)"]}
          rows={[
            ["25 MHz fundamental", "≈ 97% shown", "≈ 94% shown"],
            ["75 MHz third harmonic of a 25 MHz square", "≈ 80% shown", "≈ 68% shown"],
            ["8 MHz SPI fundamental", "≈ 100% shown", "≈ 99% shown"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The fundamental barely changes. The harmonics are where the 100 MHz scope earns its place: a 25 MHz square
          wave&apos;s third harmonic survives noticeably better, so its edges look squarer and rise-time readings sit
          closer to the truth. With both channels on, though, the DS1102Z-E samples a 25 MHz signal 20 times per
          cycle (500 ÷ 25) and the DHO802 25 times (625 ÷ 25), so the newer scope draws the waveform more densely
          even while showing less of its top end. If 25 MHz signals are a regular part of your work, take the
          DS1102Z-E. If you meet them once a year, they shouldn&apos;t decide the purchase. Our{" "}
          <Link href="/oscilloscopes/50mhz-vs-100mhz-oscilloscope" className={link}>
            50 MHz vs 100 MHz guide
          </Link>{" "}
          goes deeper on the bandwidth side.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: a CAN node that drops off the bus</h2>
        <p className="text-muted leading-7 mb-4">
          Say a motor controller on a hobby robot occasionally stops answering on a 500 kbit/s CAN bus
          (illustrative). The work is to see what was on the bus just before it went quiet.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>Probe CAN-H on CH1 and CAN-L on CH2, both referenced to the bus ground.</li>
          <li>On the DHO802, turn on CAN decode so frames appear as IDs and data bytes.</li>
          <li>Let the recording run; when the node drops out, stop and step back through stored frames.</li>
          <li>Look for error frames, a missing acknowledge or a dominant level that stays stuck.</li>
        </ol>
        <p className="text-muted leading-7">
          The DS1102Z-E can capture the same two waveforms, but Rigol&apos;s DS1000Z-E data sheet doesn&apos;t list
          CAN decoding, so you would read the bits by eye, and its 60,000-frame recording holds about an eighth of the
          DHO802&apos;s 500,000. A 500 kbit/s bit is 2 µs long, far inside either scope&apos;s bandwidth, so this job
          is decided by software features, not speed.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: a teaching bench and a lab manual</h2>
        <p className="text-muted leading-7 mb-4">
          If your school or university lab runs DS1000Z-family scopes, a DS1102Z-E at home gives you the same family layout and 7-inch 800 × 480 screen, which
          shortens the time between reading the handout and getting a stable trace. The DHO802&apos;s touchscreen and
          HDMI output suit the other side of the room: an instructor mirroring a 1024 × 600 display on a projector for
          a group.
        </p>
        <KeyIdea title="One question settles it">
          Is your fastest regular signal above about 15 MHz? Yes points to the DS1102Z-E&apos;s 100 MHz. No points
          to the DHO802, which beats it on resolution, sampling, decoding, fault replay and weight.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Situation", "Pick", "Deciding spec"]}
          rows={[
            ["20–30 MHz crystals, oscillators, fast SPI", "Rigol DS1102Z-E", "100 MHz keeps more of each harmonic"],
            ["Robot, e-bike or vehicle CAN bus", "Rigol DHO802", "CAN decode listed as standard"],
            ["Course built around DS1000Z menus", "Rigol DS1102Z-E", "Same family, same layout"],
            ["Op-amp, audio and sensor circuits", "Rigol DHO802", "12-bit, 500 µV/div magnified"],
            ["Intermittent fault you need to replay", "Rigol DHO802", "500,000 frames vs 60,000"],
            ["Desk shared with a laptop and a soldering station", "Rigol DHO802", "77 mm deep vs 122 mm"],
            ["Arduino UART, I2C and PWM", "Either", "Well inside both scopes' range"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The DS1102Z-E against Rigol&apos;s four-channel DS1054Z is on{" "}
          <Link href="/oscilloscopes/rigol-ds1102z-e-vs-rigol-ds1054z" className={link}>
            DS1102Z-E vs DS1054Z
          </Link>
          ; the DHO802 against its four-channel sibling is on{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-rigol-dho802" className={link}>
            DHO804 vs DHO802
          </Link>
          . For the 200 MHz version of the older platform against the DHO802, see{" "}
          <Link href="/oscilloscopes/rigol-ds1202z-e-vs-rigol-dho802" className={link}>
            DS1202Z-E vs DHO802
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Robot and vehicle buses">
            CAN wiring often runs beside battery and motor leads that carry large currents. Reference both probes to
            the bus ground at the node you are testing, not to a motor terminal, and keep the DS1102Z-E&apos;s mains
            earth in mind: its probe grounds are tied to earth through the power cord, so a probe ground on the wrong
            point can short a battery pack through the scope.
          </Callout>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">A note on the DS1102Z-E&apos;s memory figure</h2>
        <p className="text-muted leading-7">
          Rigol publishes two numbers. The DS1000Z-E data sheet gives 24 Mpts on one channel and 12 Mpts on two as
          standard; Rigol&apos;s series web page gives 12 Mpts as standard. Our charts use the data sheet. If long
          records are a reason you are buying, open the acquisition menu when the scope arrives and confirm the depth
          it offers. The DHO802&apos;s 25 and 10 Mpts figures appear consistently in Rigol&apos;s DHO800 sources.
        </p>
      </section>
    </>
  ),
  bottomLine:
    "Buy the Rigol DS1102Z-E only if signals between about 15 and 30 MHz are routine for you, or your course is built on DS1000Z menus: its 100 MHz front end keeps more of their harmonics. For everyone else the Rigol DHO802 is the better two-channel Rigol, with 12 bits, faster sampling, CAN decode, 500,000-frame replay and a lighter USB-C case.",
  chooseNeitherIf:
    "You need to watch three or four signals together. Both stop at two analog channels plus an external trigger; the Rigol DHO804 or DS1054Z gives you four.",
  faqs: [
    {
      question: "Is the DHO802 a replacement for the DS1102Z-E?",
      answer:
        "Rigol sells both, and the specs show a trade rather than a straight replacement. The DHO802 adds 12-bit resolution, 625 MSa/s per channel, CAN decode and 500,000-frame recording, but drops from 100 MHz to 70 MHz. For most hobby signals that trade is a gain; for 20 to 30 MHz clocks it is a loss.",
    },
    {
      question: "What does the DS1102Z-E's High Resolution mode do?",
      answer:
        "Rigol lists a High Resolution acquisition mode for the DS1000Z-E family that reaches up to 12 bits. It is an acquisition setting on top of the 8-bit converter, not the converter's native resolution. Modes like this generally suit slow, repetitive signals; the DHO802 gives 12 bits on every capture, including single-shot events and both channels at full rate.",
    },
    {
      question: "Can the external trigger input count as a third channel?",
      answer:
        "No. On both scopes EXT can start a capture from another signal, such as a reset line or a frame sync, but it isn't drawn on screen or decoded. It does free both analog channels for the signals you want to see, which stretches a two-channel scope further than the channel count suggests.",
    },
    {
      question: "Which will feel more familiar to a student?",
      answer:
        "Probably the DS1102Z-E if their course labs use DS1000Z-series scopes, since the family shares its menu layout and 800 × 480 screen. A student starting fresh may find the DHO802's 1024 × 600 touchscreen quicker, and its HDMI output helps when working through a lab on a larger monitor.",
    },
    {
      question: "Does the DHO802 need a special power supply?",
      answer:
        "Rigol specifies USB-C power at DC 15 V, 3 A, 45 W maximum. That means a USB-C Power Delivery adapter that offers a 15 V, 3 A profile; a phone charger limited to 5 V or 9 V won't run it. The DS1102Z-E uses an ordinary 100 to 240 V AC mains cord.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Rigol DS1102Z-E vs Rigol DS1054Z", href: "/oscilloscopes/rigol-ds1102z-e-vs-rigol-ds1054z" },
    { label: "Rigol DS1202Z-E vs Rigol DHO802", href: "/oscilloscopes/rigol-ds1202z-e-vs-rigol-dho802" },
    { label: "Rigol DHO804 vs Rigol DHO802", href: "/oscilloscopes/rigol-dho804-vs-rigol-dho802" },
    { label: "Rigol DHO802 vs Hantek DSO2D10", href: "/oscilloscopes/rigol-dho802-vs-hantek-dso2d10" },
    { label: "50 MHz vs 100 MHz oscilloscope", href: "/oscilloscopes/50mhz-vs-100mhz-oscilloscope" },
  ],
};

export default function RigolDs1102zEVsRigolDho802Page() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
