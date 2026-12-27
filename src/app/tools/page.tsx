// Hub for the /tools section: free calculators and reference charts. Tool hrefs are written as JSX literals so
// automation/check-internal-links.mjs can see the inbound links.
import Link from "@/components/AppLink";
import { Figure, KeyIdea } from "@/components/HowTo";
import { ToolShell } from "@/components/tools/ToolShell";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Free electronics calculators and charts: resistor color codes, Ohm's law, LED resistors, solder melting points and multimeter CAT ratings. No sign-up.";

export const metadata = buildMetadata({
  title: "Free Electronics Calculators and Tools",
  description,
  path: "/tools",
});

const link = "text-accent hover:underline";
const card =
  "group flex h-full flex-col rounded-lg border border-border bg-surface-raised p-5 shadow-sm hover:border-accent transition-colors";

/** The four tools as one bench workflow: identify, calculate, assemble, measure safely. */
function WorkflowDiagram() {
  const steps = [
    { x: 10, title: "Identify", sub: "resistor bands" },
    { x: 115, title: "Calculate", sub: "V, I, R, P" },
    { x: 220, title: "Assemble", sub: "solder at the" },
    { x: 325, title: "Measure", sub: "with the right" },
  ];
  const sub2 = ["→ value", "→ part ratings", "right temperature", "CAT rating"];
  return (
    <svg
      viewBox="0 0 420 110"
      className="w-full h-auto"
      role="img"
      aria-label="Four boxes in a row joined by arrows: Identify the resistor from its color bands, Calculate voltage, current, resistance and power, Assemble by soldering at the right temperature for the alloy, and Measure with a meter carrying the right CAT rating."
    >
      <defs>
        <marker id="wf-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" className="fill-accent" />
        </marker>
      </defs>
      {steps.map((s, i) => (
        <g key={s.title}>
          <rect x={s.x} y="20" width="85" height="70" rx="8" className="fill-surface stroke-accent" strokeWidth="1.5" />
          <text x={s.x + 42.5} y="46" fontSize="12" fontWeight="700" textAnchor="middle" className="fill-foreground">
            {s.title}
          </text>
          <text x={s.x + 42.5} y="64" fontSize="9" textAnchor="middle" className="fill-muted">{s.sub}</text>
          <text x={s.x + 42.5} y="76" fontSize="9" textAnchor="middle" className="fill-muted">{sub2[i]}</text>
          {i < steps.length - 1 && (
            <line x1={s.x + 88} y1="55" x2={s.x + 112} y2="55" className="stroke-accent" strokeWidth="1.8" markerEnd="url(#wf-arr)" />
          )}
        </g>
      ))}
    </svg>
  );
}

export default function ToolsHubPage() {
  return (
    <ToolShell
      title="Free Electronics Calculators and Tools"
      eyebrow="TOOLS"
      description={description}
      path="/tools"
      published="2026-12-23"
      intro={
        <>
          These are free calculators and reference charts for the jobs that come up at every electronics bench:
          decoding a resistor, working out current and power, picking a soldering temperature and choosing a safe
          multimeter. Each one runs in your browser with no sign-up, works on a phone, and explains the math or the
          standard behind the answer so you can check it yourself.
        </>
      }
      toc={[
        { id: "tools", label: "The tools" },
        { id: "how-it-works", label: "How the tools fit together" },
        { id: "accuracy", label: "How we keep them accurate" },
        { id: "teaching", label: "Using them in class or a makerspace" },
        { id: "guides", label: "Guides that go deeper" },
      ]}
      faq={[
        {
          q: "Are these electronics calculators free to use?",
          a: "Yes. Every tool here is free, needs no account and doesn't collect what you type: the calculations run in your own browser. You're welcome to link to any of them from course pages, makerspace wikis or forum answers. If you spot an error, the contact page reaches us and we'll correct it.",
        },
        {
          q: "Do the calculators work offline or on a phone?",
          a: "They work on any modern phone, tablet or computer browser, and each page is laid out for small screens. Once a page has loaded, the calculator itself doesn't need the network, because all the math runs locally. The solder chart also prints cleanly on a single sheet for pinning above the bench.",
        },
        {
          q: "How accurate is the resistor color code calculator?",
          a: "The color-to-value math follows the IEC 60062 band table, and we test it against known values on every change: brown, black, red, gold must give 1 kΩ ±5%, and every E24 value is round-tripped through bands and back. Real resistors still vary within their tolerance, so measure a part when the exact value matters.",
        },
        {
          q: "Which tool should a beginner start with?",
          a: "Start with the Ohm's law calculator, since nearly every other calculation in basic electronics builds on it, then the resistor color code calculator for identifying parts from a kit. If you're about to buy a multimeter, run the CAT rating guide first so the meter you pick is safe for everywhere you'll use it.",
        },
        {
          q: "Will you add more tools?",
          a: "Yes, when a tool solves a real, recurring bench problem better than a paragraph of text can. Candidates include capacitor codes, voltage dividers and battery runtime. Each new tool gets the same treatment as these: standard values only, a written explanation and automated checks against known answers.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-use-a-multimeter",
          title: "How to Use a Multimeter",
          desc: "Voltage, current, resistance and continuity, step by step.",
        },
        {
          href: "/soldering-irons/how-to-use-a-soldering-iron",
          title: "How to Use a Soldering Iron",
          desc: "From tinning the tip to a clean, shiny joint.",
        },
      ]}
    >
      <section id="tools">
        <h2 className="text-xl font-semibold mb-4">The tools</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <Link prefetch={false} href="/tools/resistor-color-code-calculator" className={card}>
              <span className="font-display text-xs uppercase tracking-wide text-accent">Calculator</span>
              <span className="mt-1 font-semibold group-hover:text-accent transition-colors">Resistor Color Code Calculator →</span>
              <span className="mt-2 text-sm text-muted leading-6">
                Decode 4, 5 and 6-band resistors to value, tolerance and temperature coefficient, or type a value to
                see its bands and the nearest E12, E24 or E96 stock value.
              </span>
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/tools/ohms-law-calculator" className={card}>
              <span className="font-display text-xs uppercase tracking-wide text-accent">Calculator</span>
              <span className="mt-1 font-semibold group-hover:text-accent transition-colors">Ohm&apos;s Law Calculator →</span>
              <span className="mt-2 text-sm text-muted leading-6">
                Enter any two of voltage, current, resistance and power, in any unit from µA to kV, and get the
                other two with the exact formula used for each.
              </span>
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/tools/solder-melting-point-chart" className={card}>
              <span className="font-display text-xs uppercase tracking-wide text-accent">Reference chart</span>
              <span className="mt-1 font-semibold group-hover:text-accent transition-colors">Solder Melting Point Chart →</span>
              <span className="mt-2 text-sm text-muted leading-6">
                Melting points for six leaded, lead-free and low-temperature alloys beside typical iron set points in
                °C and °F, laid out to print on one page.
              </span>
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/tools/multimeter-cat-rating-guide" className={card}>
              <span className="font-display text-xs uppercase tracking-wide text-accent">Interactive guide</span>
              <span className="mt-1 font-semibold group-hover:text-accent transition-colors">Multimeter CAT Rating Guide →</span>
              <span className="mt-2 text-sm text-muted leading-6">
                Tick where you&apos;ll measure and the system voltage, and get the minimum CAT rating your meter and
                leads should carry, with the IEC 61010 background.
              </span>
            </Link>
          </li>
          <li>
            <Link prefetch={false} href="/tools/led-resistor-calculator" className={card}>
              <span className="font-display text-xs uppercase tracking-wide text-accent">Calculator</span>
              <span className="mt-1 font-semibold group-hover:text-accent transition-colors">LED Resistor Calculator →</span>
              <span className="mt-2 text-sm text-muted leading-6">
                Enter the supply, LED color or forward voltage, current and LEDs in series to get the resistor, the
                next E12 and E24 value up, the real current and a safe wattage.
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <section id="how-it-works">
        <h2 className="text-xl font-semibold mb-3">How the tools fit together</h2>
        <p className="text-muted leading-7 mb-4">
          The four tools follow the order a typical repair or build takes. You pull a part from the drawer and need
          to know what it is. You check that it will carry the current and power the circuit asks of it. You solder
          it in at a temperature that suits the alloy on your spool and on the board. Then you power up and measure,
          with a meter rated for the place you&apos;re measuring.
        </p>
        <Figure caption="A bench workflow: each step has a tool. The same order works for a kit build, a repair or a lab exercise.">
          <WorkflowDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Each tool page follows the same pattern: the answer or the tool first, then a plain explanation of how it
          works with a diagram, a worked example with the arithmetic shown, and a short list of questions people
          actually ask about it. If you only need the number, it&apos;s at the top. If you need to understand it well
          enough to explain it to someone else, the rest of the page is there for that.
        </p>
      </section>

      <section id="accuracy">
        <h2 className="text-xl font-semibold mb-3">How we keep them accurate</h2>
        <p className="text-muted leading-7 mb-4">
          A calculator that is wrong one time in a hundred is worse than no calculator, because nobody double-checks
          it. The resistor and Ohm&apos;s law math lives in small, separate modules that an automated script tests
          against known answers before every change ships: 47 kΩ must come out as yellow, violet, orange; 12 V across
          6 Ω must give 2 A and 24 W; and hundreds of standard values are converted to bands and back again. Reference
          values such as solder melting points and CAT test levels are the standard published figures, labeled as
          typical where real products vary, with a pointer to the datasheet or standard that has the final word.
        </p>
        <KeyIdea title="The tools give the textbook answer">
          A real resistor sits somewhere inside its tolerance, a heating element&apos;s resistance changes as it warms,
          and a solder&apos;s best temperature depends on its flux. Use the tools to plan, then confirm on the bench
          with a meter.
        </KeyIdea>
      </section>

      <section id="teaching">
        <h2 className="text-xl font-semibold mb-3">Using them in class or a makerspace</h2>
        <p className="text-muted leading-7">
          Instructors are welcome to link students to any tool page; each URL is stable and opens straight to the
          tool. The explanation sections work as a short handout: the resistor page walks through a full decoding
          example and the E-series, and the Ohm&apos;s law page shows all twelve formulas and why power rises with the
          square of current. Makerspaces can print the solder chart for the soldering station, and the CAT guide is a
          quick way to show new members why the cheap meter in the parts bin shouldn&apos;t go near the breaker panel.
        </p>
      </section>

      <section id="guides">
        <h2 className="text-xl font-semibold mb-3">Guides that go deeper</h2>
        <p className="text-muted leading-7">
          When a tool raises a bigger question, these guides pick up the thread:{" "}
          <Link href="/multimeters/how-to-measure-resistance-with-a-multimeter" className={link}>
            measuring resistance with a multimeter
          </Link>
          ,{" "}
          <Link href="/multimeters/what-is-electric-current" className={link}>
            what electric current is
          </Link>
          ,{" "}
          <Link href="/soldering-irons/soldering-iron-temperature-by-metal" className={link}>
            soldering iron temperature by metal
          </Link>
          , and{" "}
          <Link href="/multimeters/what-cat-rating-do-i-need-for-home-wiring" className={link}>
            what CAT rating you need for home wiring
          </Link>
          . Shopping for equipment? Start with the{" "}
          <Link href="/multimeters/multimeter-buying-guide" className={link}>
            multimeter buying guide
          </Link>{" "}
          or the{" "}
          <Link href="/soldering-irons/soldering-iron-buying-guide" className={link}>
            soldering iron buying guide
          </Link>
          .
        </p>
      </section>
    </ToolShell>
  );
}
