// Educational tool page. Resistor color codes and E-series values are standard (IEC 60062 / IEC 60063) and need no
// per-instance citation per CONTENT_STANDARDS.md §1. Calculator math: src/lib/tools/resistor.ts, checked by
// automation/check-tools-math.mjs. Product notes reuse verified Pick specs only.
import Link from "@/components/AppLink";
import { DataTable, Figure, KeyIdea, ProductStrip } from "@/components/HowTo";
import { ResistorCalculator, ResistorReverseLookup } from "@/components/tools/ResistorCalculator";
import { ToolShell, TOOLS } from "@/components/tools/ToolShell";
import { pickByName } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Free resistor color code calculator for 4, 5 and 6-band resistors: get value, tolerance and tempco, or type a value to see its bands and nearest E-series part.";

export const metadata = buildMetadata({
  title: "Resistor Color Code Calculator (4, 5, 6 Band)",
  description,
  path: "/tools/resistor-color-code-calculator",
});

const link = "text-accent hover:underline";
const fluke117 = pickByName("Fluke 117");
const ut139c = pickByName("UNI-T UT139C");
const dm6000ar = pickByName("AstroAI DM6000AR");

/** Annotated 4-band and 5-band resistors showing which band does what. */
function BandAnatomyDiagram() {
  const body = (y: number) => (
    <>
      <line x1="10" y1={y} x2="410" y2={y} stroke="#9a9a9a" strokeWidth="4" strokeLinecap="round" />
      <rect x="90" y={y - 26} width="240" height="52" rx="22" fill="#e8d2a6" stroke="#b89a64" strokeWidth="1.5" />
    </>
  );
  const band = (x: number, y: number, fill: string) => <rect x={x} y={y - 26} width="14" height="52" fill={fill} />;
  const tag = (x: number, y: number, text: string) => (
    <text x={x} y={y} fontSize="11" textAnchor="middle" className="fill-muted">{text}</text>
  );
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-auto"
      role="img"
      aria-label="Two resistors. The top one has four bands: brown and black are the first and second digits, red is the multiplier, and a gold band set apart at the right end is the tolerance; it reads 10 times 100, or 1 kilohm plus or minus 5 percent. The bottom one has five bands: brown, black and black are three digits, brown is the multiplier and a separated brown band is the tolerance; it reads 100 times 10, or 1 kilohm plus or minus 1 percent."
    >
      <text x="10" y="20" fontSize="12" fontWeight="700" className="fill-foreground">4-band: 1 kΩ ±5%</text>
      {body(70)}
      {band(122, 70, "#7b4a24")}
      {band(148, 70, "#1a1a1a")}
      {band(174, 70, "#d32f2f")}
      {band(282, 70, "#c9a227")}
      {tag(129, 116, "digit 1")}
      {tag(155, 130, "digit 2")}
      {tag(181, 116, "× 100")}
      {tag(289, 116, "±5%")}
      <path d="M100 36 H250" stroke="currentColor" className="text-accent" strokeWidth="1.5" markerEnd="url(#arr)" />
      <text x="255" y="40" fontSize="10" className="fill-accent">read this way</text>

      <text x="10" y="160" fontSize="12" fontWeight="700" className="fill-foreground">5-band: 1 kΩ ±1%</text>
      {body(205)}
      {band(118, 205, "#7b4a24")}
      {band(142, 205, "#1a1a1a")}
      {band(166, 205, "#1a1a1a")}
      {band(190, 205, "#7b4a24")}
      {band(282, 205, "#7b4a24")}
      {tag(149, 250, "digits 1-0-0")}
      {tag(205, 250, "× 10")}
      {tag(289, 250, "±1%")}
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" className="fill-accent" />
        </marker>
      </defs>
    </svg>
  );
}

export default function ResistorColorCodeCalculatorPage() {
  return (
    <ToolShell
      title="Resistor Color Code Calculator"
      description={description}
      path="/tools/resistor-color-code-calculator"
      published="2026-12-23"
      related="multimeters"
      intro={
        <>
          Read the bands from the end where they bunch together: the first two (or three) bands are digits, the next
          is a power-of-ten multiplier, and the band set apart at the other end is the tolerance. So brown, black,
          red, gold is 1, 0, ×100 = 1 kΩ ±5%. Pick your bands below to decode any 4, 5 or 6-band resistor, or type a
          value to see which colors to look for in the parts drawer.
        </>
      }
      toc={[
        { id: "calculator", label: "Band-to-value calculator" },
        { id: "reverse", label: "Value-to-band lookup" },
        { id: "chart", label: "Color code chart" },
        { id: "how-it-works", label: "How the color code works" },
        { id: "e-series", label: "E-series: why values look odd" },
        { id: "check", label: "Confirm it with a meter" },
      ]}
      faq={[
        {
          q: "Which end of a resistor do you start reading from?",
          a: "Start at the end where the bands sit closest to the edge, and read toward the band that stands apart. The separated band is the tolerance, usually gold or silver on 4-band parts and brown on 5-band precision parts. If the spacing is unclear, decode both directions: one will usually give a standard E-series value and the other won't.",
        },
        {
          q: "What does a gold band mean on a resistor?",
          a: "It depends on position. As the last band, gold means ±5% tolerance, the most common tolerance on general-purpose carbon film parts. In the multiplier position, gold means ×0.1, so yellow, violet, gold, gold reads 4.7 Ω ±5%. Silver works the same way: ±10% as a tolerance band, ×0.01 as a multiplier.",
        },
        {
          q: "How do I tell a 4-band resistor from a 5-band one?",
          a: "Count the bands, then look at the body and the tolerance band. Five-band parts are usually precision metal film resistors, often on a blue body, with a brown (±1%) or red (±2%) tolerance band. Four-band parts are typically beige carbon film with a gold or silver tolerance band. A 6-band part adds a temperature coefficient band at the far end.",
        },
        {
          q: "What is the sixth band on a resistor?",
          a: "The sixth band is the temperature coefficient: how much the resistance drifts per degree of temperature change, in parts per million per kelvin (ppm/K). Brown is 100 ppm/K, red 50 and yellow 25. A 10 kΩ, 100 ppm/K resistor that warms by 30 °C shifts by about 0.3%, or roughly 30 Ω, which matters in precision measurement circuits.",
        },
        {
          q: "Why can't I find a 5 kΩ resistor in my kit?",
          a: "Because 5 kΩ isn't in the E12 or E24 preferred-value series most kits are built from. The nearest values are 4.7 kΩ (E12) and 5.1 kΩ (E24). If you truly need 5 kΩ, use a 4.99 kΩ 1% part from the E96 series, or put two 10 kΩ resistors in parallel.",
        },
        {
          q: "Can a resistor's color fade or change?",
          a: "Yes. Overheating can darken bands so red looks brown or orange looks red, and some paints shift with age. When a part looks scorched, don't trust its bands: measure it out of circuit with a multimeter, and also find out why it overheated, since a burned resistor usually points to another fault upstream.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-measure-resistance-with-a-multimeter",
          title: "How to Measure Resistance with a Multimeter",
          desc: "Check the value you decoded, in or out of circuit.",
        },
        {
          href: "/tools/ohms-law-calculator",
          title: "Ohm's Law Calculator",
          desc: "Work out the current and power your resistor will see.",
        },
      ]}
    >
      <section id="calculator">
        <h2 className="text-xl font-semibold mb-3">Band-to-value calculator</h2>
        <p className="text-muted leading-7 mb-5">
          Choose 4, 5 or 6 bands, then set each band to the color on your part. The drawing updates as you go, so you
          can hold the resistor next to the screen and compare. The result shows the nominal value, the range the
          tolerance allows, and whether the value is a standard stock value.
        </p>
        <ResistorCalculator />
      </section>

      <section id="reverse">
        <h2 className="text-xl font-semibold mb-3">Value-to-band lookup</h2>
        <p className="text-muted leading-7 mb-5">
          Need to find a 2.2 kΩ part in a bag of loose resistors? Type the value (plain numbers, &quot;4.7k&quot; or
          the &quot;4k7&quot; notation printed on schematics all work) and the lookup shows the bands to look for. It
          also tells you when a value needs more digits than the band count allows, and suggests the nearest E12,
          E24 and E96 values when yours isn&apos;t a standard one.
        </p>
        <ResistorReverseLookup />
      </section>

      <section id="chart">
        <h2 className="text-xl font-semibold mb-3">Resistor color code chart</h2>
        <p className="text-muted leading-7 mb-4">
          The same ten digit colors run in rainbow order from black (0) to white (9). Gold and silver only appear as
          multipliers or tolerances, never as digits.
        </p>
        <DataTable
          head={["Color", "Digit", "Multiplier", "Tolerance", "Tempco (ppm/K)"]}
          mono={[1, 2]}
          rows={[
            ["Black", "0", "×1", "—", "250"],
            ["Brown", "1", "×10", "±1%", "100"],
            ["Red", "2", "×100", "±2%", "50"],
            ["Orange", "3", "×1k", "±0.05%", "15"],
            ["Yellow", "4", "×10k", "±0.02%", "25"],
            ["Green", "5", "×100k", "±0.5%", "20"],
            ["Blue", "6", "×1M", "±0.25%", "10"],
            ["Violet", "7", "×10M", "±0.1%", "5"],
            ["Gray", "8", "×100M", "±0.01%", "1"],
            ["White", "9", "×1G", "—", "—"],
            ["Gold", "—", "×0.1", "±5%", "—"],
            ["Silver", "—", "×0.01", "±10%", "—"],
            ["No band", "—", "—", "±20%", "—"],
          ]}
        />
        <p className="text-xs text-muted leading-5 mt-3">
          Tolerance and tempco colors follow the current IEC 60062 table. Some older charts list gray as ±0.05% and
          leave orange and yellow tolerances out; if a precision part&apos;s value matters, check the maker&apos;s
          datasheet.
        </p>
      </section>

      <section id="how-it-works">
        <h2 className="text-xl font-semibold mb-3">How the resistor color code works</h2>
        <p className="text-muted leading-7 mb-4">
          A through-hole resistor is too small and too round to print &quot;4.7 kΩ&quot; on in a size anyone could
          read, so the value is written as colored rings instead. Every code is the same short formula: significant
          digits followed by a count of zeros. A 4-band part gives two digits, which is plenty for ±5% and ±10%
          parts. Precision 5-band and 6-band parts give three digits, because a ±1% tolerance is pointless if the
          value itself can only be stated to two figures.
        </p>
        <Figure caption="Band roles on a 4-band and a 5-band resistor. Both read 1 kΩ; the 5-band part spends its extra band on a third digit, which is why it can state a tighter tolerance.">
          <BandAnatomyDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Worked example, 4-band yellow, violet, orange, gold: yellow is 4, violet is 7, orange means ×1,000, so the
          value is 47 × 1,000 = 47,000 Ω, or 47 kΩ. Gold gives ±5%, so any reading between 44.65 kΩ and 49.35 kΩ is
          in spec. The 5-band version of the same part is yellow, violet, black, red, brown: 470 × 100 = 47 kΩ ±1%.
        </p>
        <KeyIdea title="The quick sanity check">
          The multiplier&apos;s digit value is simply the number of zeros to write after the digit bands. Brown,
          black, red is &quot;10&quot; plus two zeros, 1,000 Ω. On a 5-band part the rule is the same with three
          digits: brown, black, black, brown is &quot;100&quot; plus one zero, also 1,000 Ω.
        </KeyIdea>
      </section>

      <section id="e-series">
        <h2 className="text-xl font-semibold mb-3">E-series: why resistor values look odd</h2>
        <p className="text-muted leading-7 mb-4">
          Resistors aren&apos;t sold in round numbers like 50 Ω or 5 kΩ. They follow the IEC 60063 preferred-number
          series, where each value sits a fixed percentage above the last, so the tolerance bands of neighboring
          values just about touch. E12 (12 values per decade) suits ±10% parts, E24 suits ±5%, and E96 suits ±1%.
          That&apos;s why 4.7, 22 and 33 turn up everywhere: they&apos;re in every common series.
        </p>
        <DataTable
          head={["Series", "Values per decade", "Typical tolerance", "Values in one decade"]}
          rows={[
            ["E6", "6", "±20%", "10, 15, 22, 33, 47, 68"],
            ["E12", "12", "±10%", "E6 plus 12, 18, 27, 39, 56, 82"],
            ["E24", "24", "±5%", "E12 plus 11, 13, 16, 20, 24, 30, 36, 43, 51, 62, 75, 91"],
            ["E96", "96", "±1%", "100, 102, 105, 107 ... 953, 976"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If a schematic calls for a value you can&apos;t find, the reverse lookup above shows the nearest stock
          values. For a non-critical pull-up or LED resistor, the nearest E12 value is almost always fine. For a
          voltage divider that sets a regulator output, use 1% E96 parts and recheck the math, or see our guide to{" "}
          <Link href="/multimeters/how-to-check-a-voltage-divider-circuit-with-a-multimeter" className={link}>
            checking a voltage divider with a multimeter
          </Link>
          .
        </p>
      </section>

      <section id="check">
        <h2 className="text-xl font-semibold mb-3">Confirm it with a meter</h2>
        <p className="text-muted leading-7 mb-4">
          Colors can be hard to tell apart under warm lighting, and red, orange and brown are easy to mix up. A
          multimeter settles it in seconds: measure the part out of circuit, because other components in parallel
          will pull an in-circuit reading low. Our guide to{" "}
          <Link href="/multimeters/how-to-measure-resistance-with-a-multimeter" className={link}>
            measuring resistance with a multimeter
          </Link>{" "}
          covers lead resistance and range selection, and{" "}
          <Link href="/multimeters/why-does-my-multimeter-show-different-resistance-values-on-a-circuit-board" className={link}>
            why readings differ on a circuit board
          </Link>{" "}
          explains in-circuit surprises. If you&apos;re checking an LED or transistor base resistor, see{" "}
          <Link href="/multimeters/how-to-test-a-current-limiting-resistor-with-a-multimeter" className={link}>
            how to test a current-limiting resistor
          </Link>
          , and when it&apos;s time to fit the replacement, our guide to{" "}
          <Link href="/soldering-irons/how-to-solder-surface-mount-resistors-without-hot-air" className={link}>
            soldering surface-mount resistors without hot air
          </Link>{" "}
          covers the SMD parts that carry printed codes instead of bands.
        </p>
        <ProductStrip
          title="Meters for checking resistor values"
          items={[
            {
              name: "Fluke 117",
              image: fluke117?.image,
              alt: "Fluke 117 True RMS digital multimeter",
              href: "/multimeters/fluke-117-review",
              note: "True RMS, auto-ranging, CAT III 600V. Hands-on tested.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c?.image,
              alt: "UNI-T UT139C True RMS digital multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "True RMS with a 6,000-count display and auto or manual ranging, CAT III 600V.",
            },
            {
              name: "AstroAI DM6000AR",
              image: dm6000ar?.image,
              alt: "AstroAI DM6000AR True RMS digital multimeter",
              href: "/multimeters/astroai-dm6000ar-review",
              note: "6,000-count True RMS, CAT III 600V / CAT II 1000V, aimed at electronics projects.",
            },
          ]}
        />
      </section>

      <section id="more-tools">
        <h2 className="text-xl font-semibold mb-3">More free electronics tools</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TOOLS.filter((t) => t.href !== "/tools/resistor-color-code-calculator").slice(0, 3).map((t) => (
            <li key={t.href}>
              <Link prefetch={false} href={t.href} className="block rounded-lg border border-border bg-surface p-4 text-sm font-medium hover:border-accent hover:text-accent transition-colors">
                {t.title} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ToolShell>
  );
}
