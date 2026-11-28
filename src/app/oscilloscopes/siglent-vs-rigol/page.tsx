// Brand guide built only from verified oscilloscope Picks (src/app/oscilloscopes/best-beginner-oscilloscopes/page.tsx,
// each with its own maker-sourced note) and the spec notes already published on
// /oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e and /oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e. Figures used:
// Siglent SDS1104X-E 100 MHz, 4 ch, 1 GSa/s (500 MSa/s per channel with 3-4 on), 8-bit, 7 Mpts/ch (14 Mpts
// interleaved), 100,000 wfm/s, standard I2C/SPI/UART/CAN/LIN decode. SDS1202X-E 200 MHz, 2 ch, 14 Mpts (one channel),
// 100,000 wfm/s, standard decode. SDS1104X-U 100 MHz, 4 ch, 14 Mpts, 100,000 wfm/s, standard decode, no touchscreen.
// SDS814X HD 12-bit, 100 MHz, 4 ch, 2 GSa/s, 50 Mpts per channel, 1024 x 600 touchscreen. SDS1102CML+ 100 MHz, 2 ch,
// 40 Kpts normal / 2 Mpts long memory, no serial decoding.
// Rigol DS1054Z 50 MHz, 4 ch, 1 GSa/s (250 MSa/s with 3-4 on), 12 Mpts standard (24 optional), decode optional.
// DHO802 / DHO804 70 MHz, 12-bit, 1.25 GSa/s, 25 Mpts (one channel), 1024 x 600 touchscreen, USB-C power.
// DHO814 100 MHz, 4 ch, 12-bit, 25 Mpts, up to 1 Mwfms/s (UltraAcquire). DHO914 / DHO914S 125 MHz, 4 ch, 12-bit, 50 Mpts,
// 16 digital channels with the separate PLA2216 probe; the S adds a 25 MHz generator and Bode plot. DHO924S 250 MHz, 4 ch,
// 12-bit, 50 Mpts. DS1102Z-E / DS1202Z-E 100 / 200 MHz, 2 ch, 24 Mpts, up to 30,000 wfm/s, standard decode.
// DS1104Z-S Plus 100 MHz, 4 ch, 8-bit, two-channel 25 MHz generator.
// Company facts: siglentna.com/about (checked 2026-11-28): founders "began developing digital oscilloscopes in 2002",
// a manufacturing facility in Malaysia, sales & service offices in the US and Germany, North American address in Solon,
// Ohio. rigol.com/intl/company.html (checked 2026-11-28): established 1998, 10 global subsidiaries, global footprint
// listing Portland, Munich, Beijing, Seoul, Tokyo, Shanghai, Singapore, Penang, Suzhou and Xi'an; the page doesn't say
// which site builds which product. Rise times use the standard 0.35 / bandwidth estimate.
// No prices. Rigol DS1054Z, Rigol DHO804 and Siglent SDS1104X-E carry handsOnTested; no test results are claimed here.
import Link from "@/components/AppLink";
import { BarChart, Callout, DataTable, Figure, HowToShell, KeyIdea, ProductStrip } from "@/components/HowTo";
import { picks } from "../best-beginner-oscilloscopes/page";
import { buildMetadata } from "@/lib/metadata";

const path = "/oscilloscopes/siglent-vs-rigol";
const title = "Siglent vs Rigol Oscilloscopes";
const description =
  "Siglent vs Rigol oscilloscopes: bandwidth, 12-bit models, memory and serial decoding compared across each brand's lineup, plus which scope to buy.";

const pick = (name: string) => picks.find((p) => p.name === name)!;

export const metadata = buildMetadata({
  title: "Siglent vs Rigol Oscilloscopes",
  description,
  path: "/oscilloscopes/siglent-vs-rigol",
  image: pick("Siglent SDS1104X-E").image,
});

const link = "text-accent hover:underline";

/**
 * Lane chart: each verified model plotted by bandwidth, in four lanes (brand x vertical resolution).
 * Siglent markers are filled, Rigol markers hollow.
 */
function LineupMapDiagram() {
  const x = (mhz: number) => 112 + ((mhz - 50) / 200) * 210;
  const lanes: { label: string; sub: string; brand: "s" | "r"; points: number[] }[] = [
    { label: "Siglent", sub: "8-bit", brand: "s", points: [100, 200] },
    { label: "Siglent", sub: "12-bit", brand: "s", points: [100] },
    { label: "Rigol", sub: "8-bit", brand: "r", points: [50, 100, 200] },
    { label: "Rigol", sub: "12-bit", brand: "r", points: [70, 100, 125, 250] },
  ];
  const top = 26;
  const gap = 40;
  return (
    <svg
      viewBox="0 0 340 222"
      className="w-full h-auto"
      role="img"
      aria-label="Lineup map by bandwidth. Siglent 8-bit models at 100 and 200 MHz; Siglent 12-bit model at 100 MHz. Rigol 8-bit models at 50, 100 and 200 MHz; Rigol 12-bit models at 70, 100, 125 and 250 MHz."
    >
      {[50, 100, 150, 200, 250].map((m) => (
        <g key={m}>
          <line x1={x(m)} x2={x(m)} y1={top - 10} y2={top + gap * 3 + 14} className="stroke-border" strokeWidth="0.8" strokeDasharray="3 3" />
          <text x={x(m)} y={top + gap * 3 + 32} fontSize="11" textAnchor="middle" className="fill-muted">{m}</text>
        </g>
      ))}
      <text x="217" y="216" fontSize="11" textAnchor="middle" className="fill-muted">Bandwidth (MHz)</text>
      {lanes.map((l, i) => {
        const y = top + i * gap;
        return (
          <g key={l.label + l.sub}>
            <text x="4" y={y + 4} fontSize="12" fontWeight="600" className="fill-foreground">{l.label}</text>
            <text x="64" y={y + 4} fontSize="11" className="fill-muted">{l.sub}</text>
            <line x1="108" x2="326" y1={y} y2={y} className="stroke-border" strokeWidth="1" />
            {l.points.map((p) => (
              <circle
                key={p}
                cx={x(p)}
                cy={y}
                r="7"
                strokeWidth="2.2"
                className={l.brand === "s" ? "fill-accent stroke-accent" : "fill-surface stroke-accent"}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export default function SiglentVsRigolPage() {
  return (
    <HowToShell
      title={title}
      description={description}
      path={path}
      category="oscilloscopes"
      published="2026-11-28"
      aside={{
        image: pick("Siglent SDS1104X-E").image,
        alt: "Siglent SDS1104X-E four-channel digital oscilloscope, front view",
        caption: <>The Siglent SDS1104X-E and the Rigol DS1054Z are the pair most Siglent vs Rigol buyers compare first.</>,
      }}
      intro={
        <>
          <p>
            Choose Rigol if you want 12-bit vertical resolution, a touchscreen or a built-in signal generator at an
            entry price, because its DHO800 and DHO900 scopes cover 70 to 250 MHz at 12-bit. Choose Siglent if you
            want a classic 8-bit four-channel scope with fast waveform capture and serial decoding included as
            standard, which is what the SDS1104X-E and SDS1104X-U deliver at 100 MHz.
          </p>
          <p className="mt-3">
            Both brands sell good beginner and intermediate scopes, so the right answer depends on which model fits
            your bench. This guide compares their lineups using only scopes whose specs we&apos;ve checked against each
            maker&apos;s data, then matches models to jobs.
          </p>
        </>
      }
      toc={[
        { id: "overview", label: "Main differences at a glance" },
        { id: "lineup-map", label: "How the lineups line up" },
        { id: "siglent", label: "Siglent oscilloscopes" },
        { id: "rigol", label: "Rigol oscilloscopes" },
        { id: "head-to-head", label: "Head-to-head pairs" },
        { id: "recommendation", label: "Recommendation: which to buy" },
      ]}
      faq={[
        {
          q: "Is Rigol better value than Siglent?",
          a: "It depends on the feature you're paying for. Rigol's DHO800 scopes bring 12-bit resolution and a touchscreen to the entry tier, which Siglent matches only higher up with the SDS814X HD. Siglent's SDS1104X-E includes I2C, SPI, UART, CAN and LIN decoding as standard, where the Rigol DS1054Z sells decoding as an option. Compare the exact pair you're considering.",
        },
        {
          q: "Who manufactures Siglent oscilloscopes?",
          a: "Siglent designs and builds its own scopes. Its North American site says the founders began developing digital oscilloscopes in 2002 and describes the company's own manufacturing facility in Malaysia, with sales and service offices in the United States and Germany. The North American office is in Solon, Ohio. Siglent's page doesn't break down which factory builds each model.",
        },
        {
          q: "Where are Rigol oscilloscopes made?",
          a: "Rigol's company page gives 1998 as its founding year and lists ten global subsidiaries, with locations including Suzhou, Beijing, Shanghai, Xi'an, Portland, Munich, Tokyo, Seoul, Singapore and Penang. It doesn't say which site manufactures each product, so check the rating label on the unit or the country of origin on the listing if that matters to you.",
        },
        {
          q: "Is 12-bit worth it on a beginner oscilloscope?",
          a: "It helps when you look at small details on a large signal, such as ripple on a power rail or audio distortion. A 12-bit converter has 4,096 vertical levels against 256 for 8-bit, so each step is 16 times finer. For digital logic and general troubleshooting, 8-bit with fast capture and decoding is usually enough.",
        },
        {
          q: "Which is better for serial decoding, Siglent or Rigol?",
          a: "Among our picks, Siglent's X-E and X-U scopes include I2C, SPI, UART, CAN and LIN trigger and decode as standard. Rigol lists standard decoding on the DHO802, DHO804, DHO914 and DS1000Z-E scopes, while the older DS1054Z treats it as a paid option. If decoding matters, avoid only the DS1054Z or budget for its option.",
        },
        {
          q: "Do Siglent and Rigol make anything besides oscilloscopes?",
          a: "Yes. Both companies also make bench instruments such as signal generators, power supplies and multimeters, and Rigol lists spectrum and network analyzers on its site. This guide covers only their oscilloscopes, because those are the products we've verified against each maker's specifications and checked for availability on Amazon.",
        },
      ]}
      next={[
        { href: "/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e", title: "Rigol DS1054Z vs Siglent SDS1104X-E", desc: "The classic four-channel matchup." },
        { href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e", title: "Rigol DHO804 vs Siglent SDS1104X-E", desc: "12-bit touchscreen against 100 MHz 8-bit." },
        { href: "/oscilloscopes/best-beginner-oscilloscopes", title: "Best beginner oscilloscopes", desc: "Our ranked roundup across all brands." },
        { href: "/oscilloscopes/oscilloscope-buying-guide", title: "Oscilloscope buying guide", desc: "Bandwidth, sample rate and memory explained." },
      ]}
    >
      <section>
        <h2 id="overview" className="text-2xl font-semibold mb-4">Siglent vs Rigol: the main differences at a glance</h2>
        <p className="text-muted leading-7 mb-4">
          Rigol and Siglent compete model for model in the hobby and education market, and their scopes look alike
          on paper: four channels, 1 GSa/s or more, 7-inch screens. The differences show up in three places:
          vertical resolution, how much is included as standard, and how fast each scope redraws the screen.
        </p>
        <DataTable
          head={["Point of comparison", "Siglent (verified picks)", "Rigol (verified picks)"]}
          rows={[
            ["Bandwidth range", "100 MHz to 200 MHz", "50 MHz to 250 MHz"],
            ["12-bit models", "SDS814X HD (100 MHz)", "DHO802, DHO804, DHO814, DHO914, DHO914S, DHO924S"],
            ["Touchscreen", "SDS814X HD (1024 × 600)", "All DHO models (1024 × 600)"],
            ["Deepest memory", "50 Mpts per channel (SDS814X HD)", "50 Mpts (DHO914, DHO914S, DHO924S)"],
            ["Waveform capture rate", "100,000 wfm/s on X-E and X-U", "Up to 1 Mwfms/s (DHO814, UltraAcquire)"],
            ["Serial decoding", "Standard on X-E and X-U", "Standard on DHO802/804/914 and Z-E; optional on DS1054Z"],
            ["Built-in signal generator", "Not on our Siglent picks", "DHO914S; DS1104Z-S Plus (two channels)"],
            ["Logic channels", "Optional MSO add-on (four-channel X-E)", "16 digital on DHO914/914S with PLA2216 probe"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          In short, Rigol&apos;s newer DHO family has pushed 12-bit and touchscreens down to the entry tier, while
          Siglent&apos;s strength is the mature X-E platform with fast capture and decoding thrown in. Siglent answers
          the 12-bit trend with the SDS814X HD, which pairs 12-bit with 2 GSa/s sampling.
        </p>
      </section>

      <section>
        <h2 id="lineup-map" className="text-2xl font-semibold mb-4">How the two lineups line up</h2>
        <p className="text-muted leading-7 mb-4">
          Plotting every verified model by bandwidth and resolution shows where the brands overlap and where one
          stands alone. Rigol has more 12-bit options and the widest bandwidth spread; Siglent concentrates its
          picks at 100 and 200 MHz.
        </p>
        <Figure
          caption={
            <>
              Verified models by bandwidth. Filled markers are Siglent, hollow markers Rigol. At 100 MHz on the
              Siglent 8-bit lane sit the SDS1104X-E, SDS1104X-U and SDS1102CML+; at 200 MHz the SDS1202X-E.
            </>
          }
        >
          <LineupMapDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Bandwidth matters because a scope rounds off fast edges. A common estimate for the rise time a scope adds
          is 0.35 divided by bandwidth: about 7 ns at 50 MHz, 3.5 ns at 100 MHz and 1.75 ns at 200 MHz. If you work
          with signals that switch in a few nanoseconds, the 200 MHz SDS1202X-E or DS1202Z-E, or the 250 MHz DHO924S,
          show those edges more faithfully than a 50 MHz DS1054Z.
        </p>
        <Figure caption={<>Bandwidth of each brand&apos;s four-channel verified models, in MHz.</>}>
          <BarChart
            items={[
              { label: "Rigol DS1054Z", value: 50, display: "50 MHz" },
              { label: "Rigol DHO804", value: 70, display: "70 MHz" },
              { label: "Siglent SDS1104X-E", value: 100, display: "100 MHz", highlight: true },
              { label: "Siglent SDS814X HD", value: 100, display: "100 MHz", highlight: true },
              { label: "Rigol DHO914", value: 125, display: "125 MHz" },
              { label: "Rigol DHO924S", value: 250, display: "250 MHz" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <h2 id="siglent" className="text-2xl font-semibold mb-4">Siglent oscilloscopes and their best-known models</h2>
        <h3 className="text-lg font-semibold mb-2">Siglent SDS1104X-E</h3>
        <p className="text-muted leading-7 mb-4">
          The SDS1104X-E is Siglent&apos;s best-known scope and carries our Hands-on Tested badge. It has four
          channels at 100 MHz and samples at 1 GSa/s, holding 500 MSa/s per channel with three or four channels on.
          Memory is 7 Mpts per channel (14 Mpts interleaved), it captures up to 100,000 waveforms per second, and
          I2C, SPI, UART, CAN and LIN decoding come standard. It&apos;s 8-bit with a 7-inch 800 × 480 display. Read the{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={link}>Siglent SDS1104X-E review</Link>.
        </p>
        <h3 className="text-lg font-semibold mb-2">Siglent SDS1202X-E</h3>
        <p className="text-muted leading-7 mb-4">
          The two-channel sibling trades channels for bandwidth: 200 MHz, 14 Mpts on one channel, 100,000 wfm/s
          and the same standard decoding. The MSO, generator module and Bode plot options belong to the
          four-channel models. Compare it in{" "}
          <Link href="/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e" className={link}>SDS1104X-E vs SDS1202X-E</Link>.
        </p>
        <h3 className="text-lg font-semibold mb-2">Siglent SDS1104X-U and SDS814X HD</h3>
        <p className="text-muted leading-7 mb-4">
          The SDS1104X-U is another 100 MHz four-channel scope with 14 Mpts, 100,000 wfm/s and standard decoding,
          without a touchscreen. The SDS814X HD is Siglent&apos;s 12-bit answer to Rigol&apos;s DHO line: 100 MHz,
          2 GSa/s, 50 Mpts per channel and a 1024 × 600 touchscreen. See{" "}
          <Link href="/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814" className={link}>SDS814X HD vs Rigol DHO814</Link>.
          The older SDS1102CML+ remains for classrooms, but its 40 Kpts normal memory is shallow.
        </p>
      </section>

      <section>
        <h2 id="rigol" className="text-2xl font-semibold mb-4">Rigol oscilloscopes and their best-known models</h2>
        <h3 className="text-lg font-semibold mb-2">Rigol DS1054Z and the DS1000Z family</h3>
        <p className="text-muted leading-7 mb-4">
          The DS1054Z made Rigol the default beginner recommendation and carries our Hands-on Tested badge. It has
          four channels at 50 MHz and 1 GSa/s (250 MSa/s per channel with three or four on), 12 Mpts of memory as
          standard and a 7-inch display; serial decoding is a paid option. The family also includes the DS1104Z-S
          Plus, a 100 MHz four-channel model with a two-channel 25 MHz generator built in, which is the closest pick to
          the DS1104Z many buyers ask about. Read the{" "}
          <Link href="/oscilloscopes/rigol-ds1054z-review" className={link}>Rigol DS1054Z review</Link>.
        </p>
        <h3 className="text-lg font-semibold mb-2">Rigol DHO800: DHO802, DHO804 and DHO814</h3>
        <p className="text-muted leading-7 mb-4">
          The DHO800 series brought 12-bit resolution and a 7-inch 1024 × 600 touchscreen to the entry price tier,
          powered over USB-C. The DHO804, which also carries our Hands-on Tested badge, has four channels at 70 MHz,
          1.25 GSa/s and 25 Mpts with one channel on; the DHO802 is its two-channel version, and the DHO814 lifts
          bandwidth to 100 MHz with up to 1 Mwfms/s in UltraAcquire mode. Compare them in{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-rigol-dho802" className={link}>DHO804 vs DHO802</Link>.
        </p>
        <h3 className="text-lg font-semibold mb-2">Rigol DHO900 and DS1000Z-E</h3>
        <p className="text-muted leading-7 mb-4">
          The DHO914 adds 125 MHz, 50 Mpts and 16 digital channels (with the separately sold PLA2216 probe); the
          DHO914S adds a 25 MHz generator and Bode plot, and the DHO924S reaches 250 MHz. For two-channel buyers the
          DS1102Z-E and DS1202Z-E offer 100 or 200 MHz with 24 Mpts and standard decoding.
        </p>
      </section>

      <section>
        <h2 id="head-to-head" className="text-2xl font-semibold mb-4">Head-to-head pairs worth comparing</h2>
        <DataTable
          head={["Pair", "Siglent advantage", "Rigol advantage"]}
          rows={[
            ["SDS1104X-E vs DS1054Z", "100 MHz, 500 MSa/s with 4 ch, decoding standard", "Lower price tier"],
            ["SDS1104X-E vs DHO804", "100 MHz; 500 MSa/s per channel with 4 on", "12-bit, touchscreen, 25 Mpts on one channel"],
            ["SDS1202X-E vs DS1202Z-E", "100,000 wfm/s capture rate", "24 Mpts memory"],
            ["SDS814X HD vs DHO814", "2 GSa/s and 50 Mpts per channel", "Up to 1 Mwfms/s capture rate"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Each pair has a full comparison: {" "}
          <Link href="/oscilloscopes/rigol-ds1054z-vs-siglent-sds1104x-e" className={link}>DS1054Z vs SDS1104X-E</Link>,{" "}
          <Link href="/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e" className={link}>DHO804 vs SDS1104X-E</Link>,{" "}
          <Link href="/oscilloscopes/rigol-ds1202z-e-vs-siglent-sds1202x-e" className={link}>DS1202Z-E vs SDS1202X-E</Link>{" "}
          and <Link href="/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814" className={link}>SDS814X HD vs DHO814</Link>.
        </p>
        <div className="mt-6">
          <KeyIdea title="Resolution and bandwidth solve different problems">
            Twelve bits gives 4,096 vertical levels against 256 at 8-bit, so on an 8-division screen set to 1 V/div a
            12-bit step is about 2 mV and an 8-bit step about 31 mV (8 V ÷ 4,096 and 8 V ÷ 256). That helps you see
            ripple and noise. Bandwidth decides how sharp a fast edge looks. A 70 MHz 12-bit DHO804 and a 100 MHz
            8-bit SDS1104X-E each win on a different axis; our{" "}
            <Link href="/oscilloscopes/50mhz-vs-100mhz-oscilloscope" className={link}>50 MHz vs 100 MHz guide</Link>{" "}
            explains when bandwidth matters most.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 id="recommendation" className="text-2xl font-semibold mb-4">Recommendation: Siglent or Rigol?</h2>
        <DataTable
          head={["Your work", "Better brand", "Model to look at"]}
          rows={[
            ["First scope, learning the basics", "Rigol", "DS1054Z or DHO804"],
            ["Arduino, I2C, SPI and UART debugging", "Siglent", "SDS1104X-E (decoding standard)"],
            ["Power-supply ripple and audio detail", "Rigol", "DHO804 or DHO814 (12-bit)"],
            ["Fast digital edges on two channels", "Either", "SDS1202X-E or DS1202Z-E (200 MHz)"],
            ["Mixed analog and logic work", "Rigol", "DHO914 with the PLA2216 probe"],
            ["One-box home lab with a generator", "Rigol", "DHO914S or DS1104Z-S Plus"],
            ["12-bit with the most memory per channel", "Siglent", "SDS814X HD (50 Mpts per channel)"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you can only remember one rule: pick Rigol for 12-bit, touchscreens and built-in generators, and pick
          Siglent for a proven 100 to 200 MHz scope with decoding included. Beyond that, buy the model rather than
          the logo, using the pairs above. Our{" "}
          <Link href="/oscilloscopes/best-oscilloscope-for-arduino-projects" className={link}>best oscilloscope for Arduino projects</Link>{" "}
          and <Link href="/oscilloscopes/best-oscilloscopes-for-power-supply-testing" className={link}>best oscilloscopes for power supply testing</Link>{" "}
          guides rank both brands for those jobs.
        </p>
        <div className="mt-6">
          <Callout title="Mind the ground clip on mains-powered scopes">
            Both brands&apos; benchtop scopes tie each probe&apos;s ground clip to mains earth through the power cord.
            Clipping it to a point that isn&apos;t at earth potential, such as the live side of a mains circuit or a
            non-isolated power supply, creates a short that can destroy the probe and scope and injure you. Use an
            isolation transformer on the device under test or a rated differential probe for mains work, never
            defeat the earth pin, and leave line-voltage repairs to a qualified technician. See{" "}
            <Link href="/oscilloscopes/how-to-connect-an-oscilloscope-probe-correctly" className={link}>how to connect an oscilloscope probe correctly</Link>.
          </Callout>
        </div>
      </section>

      <section>
        <ProductStrip
          title="Siglent and Rigol scopes we've verified"
          items={[
            { name: "Siglent SDS1104X-E", image: pick("Siglent SDS1104X-E").image, alt: "Siglent SDS1104X-E oscilloscope", href: "/oscilloscopes/siglent-sds1104x-e-review", note: "100 MHz, 4 channels, decoding standard." },
            { name: "Rigol DS1054Z", image: pick("Rigol DS1054Z").image, alt: "Rigol DS1054Z oscilloscope", href: "/oscilloscopes/rigol-ds1054z-review", note: "50 MHz, 4 channels, 12 Mpts standard." },
            { name: "Rigol DHO804", image: pick("Rigol DHO804").image, alt: "Rigol DHO804 12-bit oscilloscope", href: "/oscilloscopes/rigol-dho804-vs-siglent-sds1104x-e", note: "12-bit, 70 MHz, touchscreen, USB-C power." },
            { name: "Siglent SDS1202X-E", image: pick("Siglent SDS1202X-E").image, alt: "Siglent SDS1202X-E oscilloscope", href: "/oscilloscopes/siglent-sds1104x-e-vs-siglent-sds1202x-e", note: "200 MHz on two channels, 100,000 wfm/s." },
            { name: "Siglent SDS814X HD", image: pick("Siglent SDS814X HD").image, alt: "Siglent SDS814X HD 12-bit oscilloscope", href: "/oscilloscopes/siglent-sds814x-hd-vs-rigol-dho814", note: "12-bit, 2 GSa/s, 50 Mpts per channel." },
            { name: "Rigol DHO914S", image: pick("Rigol DHO914S").image, alt: "Rigol DHO914S oscilloscope with signal generator", href: "/oscilloscopes/rigol-dho914-vs-rigol-dho914s", note: "125 MHz, 12-bit, 25 MHz generator built in." },
          ]}
        />
      </section>
    </HowToShell>
  );
}
