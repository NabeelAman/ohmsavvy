import Link from "@/components/AppLink";
import { ContentLinks } from "@/components/ContentLinks";
import { BarChart, Callout, DataTable, Figure, KeyIdea } from "@/components/HowTo";
import { ProductComparison, type ProductComparisonContent } from "@/components/ProductComparison";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

// SDS1104X-E memory/display/decoding per https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/ (checked 2026-10-24).
// SDS1104X-E 8-bit resolution, I/O, AC power and MSO/AWG options per Siglent's SDS1000X-E data sheet, https://siglentna.com/download/22005/ (checked 2026-10-24).
// Further SDS1104X-E figures per the same series page (checked 2026-10-26, as cited on siglent-sds1104x-e-vs-siglent-sds1202x-e):
// 7 Mpts/ch non-interleaved, 14 Mpts interleaved; 100,000 wfm/s (400,000 sequence); 500 uV/div to 10 V/div; history and
// sequence up to 80,000 frames; free IIC/SPI/UART/RS232/CAN/LIN decode; 1 Mpt FFT; USB host/device, LAN, pass/fail,
// trigger out; SLA1016 16-channel MSO option and Bode plot/web control shown for the four-channel models; the Pick notes a
// USB AWG module and Wi-Fi for the four-channel models; 500 MSa/s per channel with all four on; 100-240 V AC, 50 W max.
// Rigol DHO804 per Rigol's DHO800 data sheet (checked 2026-10-26/2026-11-07, as cited on rigol-dho804-vs-rigol-ds1054z and
// rigol-dho804-vs-rigol-dho802): 70 MHz, 5 ns typical rise, 12-bit, 1.25 GSa/s / 625 MSa/s / 312.5 MSa/s, 25 / 10 / 5 Mpts,
// 30,000 wfms/s vector and 1,000,000 UltraAcquire, 500,000-frame recording, 500 uV/div (magnified 1 mV/div) to 10 V/div,
// decode Parallel, RS232/UART, I2C, SPI, CAN, 7-inch 1024 x 600 touchscreen, HDMI 1.4, USB-C 15 V 3 A (45 W max),
// 265.35 x 161.75 x 77.38 mm, 1.78 kg, no generator or logic channels.
// Both are owner-tested (handsOnTested); no measurements from either unit are published here. SDS1104X-E size and weight
// are not in our sources. Step sizes, samples-per-cycle and capture-share figures below are arithmetic; jobs are illustrative.
const path = "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e";

const dho804 = picks.find((p) => p.name === "Rigol DHO804")!;
const sds1104 = picks.find((p) => p.name === "Siglent SDS1104X-E")!;

export const metadata = buildMetadata({
  title: "Rigol DHO804 vs SDS1104X-E for a Home Lab",
  description:
    "Rigol DHO804 vs Siglent SDS1104X-E: two owner-tested four-channel scopes. 12-bit and USB-C against 100 MHz, 500 MSa/s on all channels and add-on options.",
  path: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e",
  image: dho804.image,
});

const link = "text-accent hover:underline";

const comparison: ProductComparisonContent = {
  sources: SCOPE_TOPICS,
  category: "oscilloscopes",
  heading: "Rigol DHO804 vs Siglent SDS1104X-E",
  path,
  published: "2026-10-24",
  updated: "2026-12-11",
  intro:
    "Both are four-channel scopes our owner has bought and tested, so the choice is about how your lab will grow. Choose the Siglent SDS1104X-E if you want to add logic channels or a signal generator later and need full speed on all four inputs: 100 MHz and 500 MSa/s each. Choose the Rigol DHO804 if you want a finished, portable package today: 12 bits, a touchscreen, HDMI and USB-C power in 1.78 kg.",
  a: {
    pick: dho804,
    imageAlt: "Rigol DHO804 four-channel 12-bit oscilloscope, front panel",
    chooseIf: [
      "You measure small analog signals, where 4,096 levels show what 256 can't",
      "You move the scope between a desk, a workshop and a makerspace, or power it from USB-C",
      "You chase faults that come and go, and want 500,000 stored frames to scroll back through",
      "You present traces on a monitor or projector through HDMI",
    ],
  },
  b: {
    pick: sds1104,
    reviewHref: "/oscilloscopes/siglent-sds1104x-e-review",
    imageAlt: "Siglent SDS1104X-E four-channel digital oscilloscope, front panel",
    chooseIf: [
      "You plan to add Siglent's 16-channel logic probe, its USB generator module or Bode plotting later",
      "You routinely run all four channels on signals in the 15 to 30 MHz range",
      "You want 100,000 wfm/s in normal mode for persistence-based glitch hunting",
      "You need LIN decode, or a trigger output to sync other bench gear",
    ],
  },
  extraSpecs: [
    { label: "Bandwidth, rise time", a: "70 MHz; 5 ns typical", b: "100 MHz; rise time not in our sources" },
    { label: "Sample rate, 1 / 4 channels", a: "1.25 GSa/s / 312.5 MSa/s", b: "1 GSa/s / 500 MSa/s" },
    { label: "Vertical resolution", a: "12-bit", b: "8-bit" },
    { label: "Most sensitive scale", a: "500 µV/div (magnified 1 mV/div)", b: "500 µV/div" },
    { label: "Memory", a: "25 Mpts (1 ch); 5 Mpts (4 ch)", b: "14 Mpts interleaved; 7 Mpts per channel" },
    { label: "Waveform rate", a: "30,000 wfms/s; 1,000,000 UltraAcquire", b: "100,000 wfm/s; 400,000 sequence" },
    { label: "Stored frames", a: "500,000 (recording)", b: "80,000 (history / sequence)" },
    { label: "Serial decoding", a: "Standard: parallel, UART, I2C, SPI, CAN", b: "Standard: I2C, SPI, UART/RS232, CAN, LIN" },
    { label: "Add-on options", a: "None listed (no generator or logic)", b: "16-ch MSO probe, USB AWG module, Bode plot" },
    { label: "Display, video out", a: "7-inch 1024 × 600 touchscreen; HDMI", b: "7-inch 800 × 480; no HDMI listed" },
    { label: "Power, weight", a: "USB-C 15 V 3 A; 1.78 kg", b: "100–240 V AC, 50 W max; weight not in our sources" },
  ],
  differences: [
    "Four channels each, and both carry our Hands-on Tested badge with a 4.8 rating, so neither channel count nor testing separates them.",
    "Per-channel sampling with all four on: 500 MSa/s on the Siglent against 312.5 MSa/s on the Rigol. With one channel, the Rigol leads, 1.25 against 1 GSa/s.",
    "Bandwidth: 100 MHz against 70 MHz.",
    "Resolution: 12-bit on the DHO804, 8-bit on the SDS1104X-E. Both reach 500 µV/div (the Rigol through a magnified setting).",
    "Expansion: Siglent offers a 16-channel logic probe, a USB generator module and Bode plotting for its four-channel X-E models; Rigol lists no generator or logic channels for the DHO804.",
    "Capture: 100,000 wfm/s normal on the Siglent; 30,000 vector and 1,000,000 UltraAcquire on the Rigol, which also stores 500,000 frames against 80,000.",
    "Form factor: USB-C, HDMI and 1.78 kg on the Rigol; mains power at up to 50 W on the Siglent.",
  ],
  sections: (
    <>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Two tested scopes, two ways to grow</h2>
        <p className="text-muted leading-7 mb-4">
          Most four-channel comparisons are settled by one spec. This one isn&apos;t, because each scope is the
          stronger instrument for a different kind of owner. The SDS1104X-E is a platform: it starts as a 100 MHz
          four-channel scope and can take on logic analysis, signal generation and frequency-response plots through
          Siglent&apos;s options. The DHO804 is a finished tool: what it does on day one, with 12 bits and a
          touchscreen, is what it does for its life, and Rigol lists no generator or logic add-ons for it.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Figure caption={<>Total samples per second across all four inputs when every channel is in use.</>}>
            <BarChart
              items={[
                { label: "SDS1104X-E: 4 × 500 MSa/s", value: 2000, display: "2 GSa/s combined", highlight: true },
                { label: "DHO804: 4 × 312.5 MSa/s", value: 1250, display: "1.25 GSa/s combined" },
              ]}
            />
          </Figure>
          <Figure caption={<>What each can become, per Siglent&apos;s and Rigol&apos;s published options.</>}>
            <DataTable
              head={["Capability", "DHO804", "SDS1104X-E"]}
              rows={[
                ["Analog channels", "4", "4"],
                ["Digital (logic) channels", "None listed", "16 with SLA1016 option"],
                ["Signal generator", "None listed", "USB AWG module option"],
                ["Bode plot", "Not listed", "Listed for 4-ch models"],
                ["Trigger out to other gear", "Not in our sources", "Yes"],
              ]}
            />
          </Figure>
        </div>
        <p className="text-muted leading-7 mt-4">
          The combined-rate gap comes from architecture. Siglent&apos;s X-E notes describe channels sharing
          converters in pairs, which is why the SDS1104X-E keeps 500 MSa/s per channel with all four on. Rigol
          splits one 1.25 GSa/s budget four ways. One caveat on the options table: Siglent&apos;s series page lists
          the SAG1021I generator as an accessory without saying which models take it, while our Pick data ties the
          USB AWG module to the four-channel models, so confirm compatibility before ordering.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 1: an 8-bit parallel LCD that shows garbage</h2>
        <p className="text-muted leading-7 mb-4">
          Character LCDs and older display modules use an 8-bit data bus plus register-select, enable and
          read/write lines: eleven signals (illustrative wiring). Seeing them together is the fastest way to find a
          swapped data line or an enable pulse that comes too early.
        </p>
        <ol className="list-decimal pl-6 space-y-2 text-muted leading-7 mb-4">
          <li>On an SDS1104X-E fitted with the 16-channel logic option, clip D0–D7, RS, E and R/W to digital inputs.</li>
          <li>Keep two analog channels on E and the 5 V supply to check pulse width and supply droop at the same time.</li>
          <li>Trigger on E falling and read the byte present on D0–D7 at that edge.</li>
          <li>Compare each byte with the command your code meant to send.</li>
        </ol>
        <p className="text-muted leading-7">
          The DHO804 lists parallel decoding, but without logic inputs a parallel bus has to come in through its four
          analog channels, so you see four of the eleven lines per capture and re-probe for the rest. For this kind of
          wide-bus work, the Siglent&apos;s upgrade path is the difference between one capture and several. See{" "}
          <Link href="/oscilloscopes/oscilloscope-vs-logic-analyzer" className={link}>
            oscilloscope vs logic analyzer
          </Link>{" "}
          for when digital channels are worth adding at all.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 2: sub-millivolt noise on a sensor rail</h2>
        <p className="text-muted leading-7 mb-4">
          Both scopes reach 500 µV/div, which is unusual at this level and makes this an honest test of bits alone.
          Over 8 divisions that scale spans 4 mV. The DHO804 divides it into 4,096 steps of about 1 µV; the
          SDS1104X-E into 256 steps of about 16 µV. An illustrative 200 µV noise burst on a precision sensor&apos;s
          supply covers roughly 200 Rigol levels and about 13 Siglent levels.
        </p>
        <p className="text-muted leading-7 mb-4">
          At scales this sensitive the scope&apos;s own front-end noise and the probe setup often matter as much as
          converter bits, so treat the step sizes as the best case. Even so, the 12-bit trace is the one that shows
          the shape of the noise, which is what tells you whether it comes from a switching regulator, a digital
          clock or a ground loop. Our guide to{" "}
          <Link href="/oscilloscopes/how-to-measure-ripple-voltage-with-an-oscilloscope" className={link}>
            measuring ripple voltage
          </Link>{" "}
          covers the probe technique.
        </p>
        <Figure caption={<>Calculated vertical step at 500 µV/div across 8 divisions (4 mV full scale), log scale.</>}>
          <BarChart
            log
            items={[
              { label: "DHO804, 12-bit", value: 0.98, display: "≈ 1 µV per level", highlight: true },
              { label: "SDS1104X-E, 8-bit", value: 15.6, display: "≈ 16 µV per level" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Job 3: four 25 MHz clocks on one board</h2>
        <p className="text-muted leading-7 mb-4">
          Flip to speed. Say a board distributes a 25 MHz clock to four chips and one of them misbehaves
          (illustrative). With all four channels on, the Siglent takes 500 ÷ 25 = 20 samples per clock cycle and the
          Rigol 312.5 ÷ 25 = 12.5. Both draw the waveform, but 25 MHz is past the DHO804&apos;s comfortable range by
          the three-to-five-times rule (roughly 14 to 23 MHz) and inside the Siglent&apos;s (roughly 20 to 33 MHz), so
          the Siglent shows more of each clock&apos;s harmonics and more realistic edges. If faster clocks are where
          your projects are heading, that combination of bandwidth and four-channel sampling is the SDS1104X-E&apos;s
          strongest argument.
        </p>
        <KeyIdea title="Ask where your bench will be in two years">
          If you expect to add logic channels, a generator or frequency-response work, or your clocks are climbing
          past 20 MHz, the SDS1104X-E grows with you. If your work stays analog, small-signal and portable, the
          DHO804 is the more capable tool from the first day.
        </KeyIdea>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Plan or job", "Better fit", "Deciding spec"]}
          rows={[
            ["Adding 16 logic channels later", "Siglent SDS1104X-E", "SLA1016 MSO option"],
            ["Frequency-response plots of filters", "Siglent SDS1104X-E", "Bode plot listed for 4-ch models"],
            ["All four channels on 20–30 MHz signals", "Siglent SDS1104X-E", "100 MHz, 500 MSa/s per channel"],
            ["Sub-millivolt noise and sensor drift", "Rigol DHO804", "12-bit at 500 µV/div"],
            ["Replaying a long run of stored triggers", "Rigol DHO804", "500,000 frames vs 80,000"],
            ["Bench that moves, or runs from USB-C PD", "Rigol DHO804", "1.78 kg, USB-C 15 V input"],
            ["Car body modules on LIN", "Siglent SDS1104X-E", "LIN decode standard"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you want 12 bits and a built-in generator together, Rigol&apos;s DHO900 line is the place to look; for the
          Siglent against a 100 MHz scope with one shared converter, see{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" className={link}>
            SDS1104X-U vs SDS1104X-E
          </Link>
          . The DHO804 against Siglent&apos;s two-channel 200 MHz model is on{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e" className={link}>
            DHO804 vs SDS1202X-E
          </Link>
          , and the full Siglent assessment is in our{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>
            SDS1104X-E review
          </Link>
          .
        </p>
        <div className="mt-4">
          <Callout title="Different power, same caution">
            The SDS1104X-E plugs into the mains, so its probe grounds are tied to earth through the cord. The DHO804
            draws power over USB-C, but its grounds still follow whatever powers it, and a USB-C adapter or a
            connected laptop can be earthed too. Treat both as earth-referenced, keep probe grounds off live or
            neutral conductors, and use a differential probe for anything on the mains side of a power supply.
          </Callout>
        </div>
      </section>
    </>
  ),
  bottomLine:
    "Both are owner-tested four-channel scopes, and the better one depends on your plans. The Siglent SDS1104X-E suits a lab that will grow into logic analysis, signal generation and faster clocks, with 100 MHz and 500 MSa/s on all four inputs. The Rigol DHO804 suits a lab that values small-signal detail and portability now: 12 bits, 500,000-frame recording, HDMI and a 1.78 kg USB-C body.",
  faqs: [
    {
      question: "Can I add logic analyzer channels to either scope?",
      answer:
        "Only the Siglent. Siglent shows the SLA1016 16-channel logic probe as an option for its four-channel SDS1000X-E models, which turns the SDS1104X-E into a mixed-signal scope with four analog and 16 digital inputs. Rigol lists no logic channels for the DHO804, so wide parallel buses have to share its four analog inputs.",
    },
    {
      question: "Does the SDS1104X-E have an HDMI output like the DHO804?",
      answer:
        "HDMI isn't in the I/O list we checked for the SDS1104X-E, which gives USB host, USB device, LAN, pass/fail and trigger out. Siglent lists web control for its four-channel models, which is one way to view the screen remotely. The DHO804 has HDMI 1.4, so it can mirror its 1024 × 600 display straight to a monitor.",
    },
    {
      question: "Has OhmSavvy tested both the DHO804 and the SDS1104X-E?",
      answer:
        "Yes. Both carry our Hands-on Tested badge because the site owner bought and uses each one, and both hold a 4.8 rating. This page compares them using Rigol's and Siglent's published specifications; we don't publish bench measurements from those units here, so the figures above are maker specs and arithmetic.",
    },
    {
      question: "Which keeps more memory per channel with all four channels running?",
      answer:
        "The SDS1104X-E. Siglent lists 7 Mpts per channel, against 5 Mpts on the DHO804 with four channels on. The Rigol leads with fewer channels active, reaching 25 Mpts on one channel against Siglent's 14 Mpts interleaved figure. At full speed with four on, that works out to 14 ms of record on the Siglent and 16 ms on the Rigol.",
    },
    {
      question: "Can the SDS1104X-E sync other instruments on the bench?",
      answer:
        "Siglent lists a trigger output on the SDS1000X-E series, which sends a pulse when the scope triggers. You can use it to start another instrument's capture or flag an event on a logger. Our DHO804 sources don't list a trigger output, so if your bench relies on that kind of syncing, the Siglent is the safer choice.",
    },
  ],
  roundup: { label: "See all beginner oscilloscope picks", href: "/oscilloscopes/best-beginner-oscilloscopes" },
  related: [
    { label: "Siglent SDS1104X-E review", href: "/oscilloscopes/siglent-sds1104x-e-review" },
    { label: "Siglent SDS1104X-U vs Rigol DHO804", href: "/oscilloscopes/siglent-sds1104x-u-vs-rigol-dho804" },
    { label: "Rigol DHO804 vs Siglent SDS1202X-E", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1202x-e" },
    { label: "Siglent SDS1104X-U vs Siglent SDS1104X-E", href: "/oscilloscopes/siglent-sds1104x-u-vs-siglent-sds1104x-e" },
    { label: "Oscilloscope vs logic analyzer", href: "/oscilloscopes/oscilloscope-vs-logic-analyzer" },
    { label: "Best oscilloscope for a home electronics lab", href: "/oscilloscopes/best-oscilloscope-for-home-electronics-lab" },
  ],
};

export default function RigolDho804VsSiglentSds1104xePage() {
  return (
    <>
      <ProductComparison comparison={comparison} />
      <ContentLinks category="oscilloscopes" current={path} />
    </>
  );
}
