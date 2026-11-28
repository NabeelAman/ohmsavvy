// Brand guide built only from verified Picks (src/app/multimeters/best-multimeters/page.tsx and
// src/lib/multimeter-catalog.ts, each with its own "Specs per" source note) plus the spec notes already published on
// /multimeters/fluke-117-vs-klein-mm400 and /multimeters/fluke-115-vs-klein-mm720 (Fluke 114/115/116/117 datasheet
// 2793260b; kleintools.com MM400 page; Klein MM720 manual). Key figures used here:
// Fluke 117: True RMS, CAT III 600V, 6,000 counts, VoltAlert NCV, AutoVolt LoZ (~3 kΩ), 6 A / 10 A, 9,999 µF, 550 g,
// one 9 V (400 h), 3-year warranty. Fluke 115: same body without NCV/LoZ. Fluke 87V: CAT III 1000V / CAT IV 600V,
// 6,000 counts with a 19,999-count high-resolution mode. Fluke 289: 50,000 counts, CAT IV 600V / CAT III 1000V, 50 Ω
// range at 1 mΩ, 0.01 µA resolution, on-meter TrendCapture logging. Fluke 179 / 175 / 177: CAT IV 600V; 175 lifetime
// warranty per its Pick. Klein MM400: 4,000 counts, not True RMS, CAT III 600V, temperature, 232 g, discontinued by Klein
// (MM420 replaces it), Amazon third-party offers only. Klein MM420: True RMS 4,000 counts, 400.0 µA range at 0.1 µA to
// 10 A, 400 µF, temperature, 2 m drop, CAT III 600V. Klein MM450: True RMS 4,000 counts, CAT III 600V, 258 g, 2 m drop,
// no LoZ/NCV. Klein MM720: True RMS 6,000 counts, CAT IV 600V / CAT III 1000V, LoZ, 600.0 µA at 0.1 µA to 10 A,
// 6,000 µF, IP42, 2 m drop, warranty not stated in the manual. Klein MM325: 2,000 counts, manual ranging, not True RMS.
// Klein CL445: HVAC clamp, 0.1 µA flame-sensor range, CAT IV 600V / CAT III 750V.
// No prices (qualitative tiers only). Fluke 117, 115 and 87V carry handsOnTested; no test results are claimed here.
import Link from "@/components/AppLink";
import { BarChart, Callout, DataTable, Figure, HowToShell, KeyIdea, ProductStrip } from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const path = "/multimeters/klein-vs-fluke";
const title = "Klein vs Fluke Multimeters";
const description =
  "Klein vs Fluke multimeters: how the two brands compare on True RMS, CAT ratings, display counts and µA ranges, model by model, and which one to buy.";

const all = getAllPicks("multimeters");
const pick = (name: string) => all.find((p) => p.name === name)!;

export const metadata = buildMetadata({
  title: "Klein vs Fluke Multimeters",
  description,
  path: "/multimeters/klein-vs-fluke",
  image: pick("Fluke 117").image,
});

const link = "text-accent hover:underline";

/** Model ladder: where each brand's verified meters sit, from basic to specialist. */
function BrandLadderDiagram() {
  const tiers = [
    { label: "Basic", klein: "MM325", fluke: "101 · 107" },
    { label: "Everyday TRMS", klein: "MM420 · MM450", fluke: "115 · 117" },
    { label: "CAT IV panel", klein: "MM720", fluke: "179 · 87V" },
    { label: "Logging / µA", klein: "Not offered", fluke: "287 · 289" },
  ];
  const rowH = 38;
  const top = 44;
  return (
    <svg
      viewBox="0 0 340 214"
      className="w-full h-auto"
      role="img"
      aria-label="Model ladder: Klein and Fluke multimeters by tier. Basic: Klein MM325, Fluke 101 and 107. Everyday True RMS: Klein MM420 and MM450, Fluke 115 and 117. CAT IV panel work: Klein MM720, Fluke 179 and 87V. Logging and microamp work: no Klein model among our picks, Fluke 287 and 289."
    >
      <text x="62" y="24" fontSize="12" fontWeight="600" textAnchor="middle" className="fill-muted">Tier</text>
      <text x="178" y="24" fontSize="12" fontWeight="600" textAnchor="middle" className="fill-foreground">Klein</text>
      <text x="282" y="24" fontSize="12" fontWeight="600" textAnchor="middle" className="fill-foreground">Fluke</text>
      {tiers.map((t, i) => {
        const y = top + i * rowH;
        const missing = t.klein === "Not offered";
        return (
          <g key={t.label}>
            <rect x="4" y={y} width="116" height={rowH - 6} rx="5" className="fill-surface stroke-border" strokeWidth="1" />
            <text x="62" y={y + 20} fontSize="11" textAnchor="middle" className="fill-foreground">{t.label}</text>
            <rect
              x="128"
              y={y}
              width="100"
              height={rowH - 6}
              rx="5"
              className={missing ? "fill-surface stroke-border" : "fill-surface stroke-accent"}
              strokeWidth="1"
              strokeDasharray={missing ? "4 3" : undefined}
            />
            <text x="178" y={y + 20} fontSize="11" textAnchor="middle" className={missing ? "fill-muted" : "fill-foreground"}>{t.klein}</text>
            <rect x="236" y={y} width="100" height={rowH - 6} rx="5" className="fill-surface stroke-accent" strokeWidth="1" />
            <text x="286" y={y + 20} fontSize="11" textAnchor="middle" className="fill-foreground">{t.fluke}</text>
          </g>
        );
      })}
      <text x="170" y="208" fontSize="10" textAnchor="middle" className="fill-muted">Verified OhmSavvy picks only; each brand sells more models</text>
    </svg>
  );
}

export default function KleinVsFlukePage() {
  return (
    <HowToShell
      title={title}
      description={description}
      path={path}
      category="multimeters"
      published="2026-11-28"
      aside={{
        image: pick("Fluke 117").image,
        alt: "Fluke 117 True RMS electrician's multimeter, front view",
        caption: <>The Fluke 117 is the model most Klein vs Fluke shoppers end up weighing against a Klein MM-series meter.</>,
      }}
      intro={
        <>
          <p>
            For panel and industrial work, or a meter you want to last for years, Fluke is the stronger brand: its
            lineup reaches higher CAT ratings, finer resolution and logging that Klein&apos;s doesn&apos;t offer. For home,
            HVAC and light electrical work on a tighter budget, Klein&apos;s current True RMS meters, especially the
            MM720 and MM420, give you more functions per dollar, including microamp ranges and temperature that
            Fluke&apos;s similar-tier 115 and 117 leave out.
          </p>
          <p className="mt-3">
            Below we compare the two brands model by model, using only meters whose specs we&apos;ve verified against
            each maker&apos;s published data, and match each one to the kind of work it suits.
          </p>
        </>
      }
      toc={[
        { id: "at-a-glance", label: "Klein vs Fluke at a glance" },
        { id: "similarities-differences", label: "Similarities and differences" },
        { id: "fluke-117", label: "Fluke 117" },
        { id: "fluke-289", label: "Fluke 289" },
        { id: "klein-mm400", label: "Klein MM400 and its successors" },
        { id: "mm400-vs-117", label: "Klein MM400 vs Fluke 117" },
        { id: "best-fluke", label: "Best Fluke multimeters" },
        { id: "best-klein", label: "Best Klein multimeters" },
        { id: "which-to-buy", label: "Which should you buy?" },
      ]}
      faq={[
        {
          q: "Is Klein or Fluke better?",
          a: "Neither wins everywhere. Fluke covers more ground at the top: CAT IV meters like the 87V and 179, and the 289 with 50,000 counts and on-meter logging, which Klein doesn't match. In the everyday tier Klein often gives more functions, such as microamps and temperature on the MM420 and MM720, where the Fluke 115 and 117 have neither.",
        },
        {
          q: "Which is cheaper, Klein or Fluke?",
          a: "Klein is generally the lower-cost brand model for model. The MM325 and MM420 sit in a budget tier, and the MM720 brings CAT IV 600V to a price below Fluke's CAT IV meters. Fluke's 101 and 107 are its low-cost options, while the 87V and 289 are premium tools. Check the live Amazon price, as both change often.",
        },
        {
          q: "Which is easier to use, a Klein or a Fluke meter?",
          a: "For beginners, Klein has an edge on a few models: Lead-Alert lights on the MM420 and MM450 show which jacks to use, and the MM460S has a Smart mode that picks the function for you. Fluke's 117 is simple in a different way, with AutoVolt choosing AC or DC on its own. Both brands auto-range on their mainstream meters.",
        },
        {
          q: "Is a Fluke multimeter worth the money?",
          a: "It is if you work on commercial or industrial circuits, need CAT IV protection, or rely on the meter daily for years. The 87V's high-resolution mode and the 289's logging have no Klein equivalent among our picks. For occasional household checks a Klein MM420 or MM450 covers the job, and the extra spend on a Fluke buys little you'd use.",
        },
        {
          q: "Which is the best Klein multimeter?",
          a: "For electricians, the MM720: CAT IV 600V / CAT III 1000V, True RMS, 6,000 counts, LoZ and a 0.1 µA current range, with IP42 and a 2 m drop rating. For home, appliance and HVAC users, the MM420 is the better-balanced pick, with True RMS, a 400.0 µA range, temperature and 10 A in a CAT III 600V body.",
        },
        {
          q: "Is the Klein MM400 still available?",
          a: "Klein lists the MM400 as no longer in production and points buyers to the MM420. It's still sold on Amazon through third-party offers, so stock and condition vary by seller. Because it isn't True RMS and has a 4,000-count display, we'd only buy one at a clear discount; otherwise the MM420 is the safer choice.",
        },
      ]}
      next={[
        { href: "/multimeters/fluke-117-vs-klein-mm400", title: "Fluke 117 vs Klein MM400", desc: "The head-to-head most shoppers start with." },
        { href: "/multimeters/fluke-115-vs-klein-mm720", title: "Fluke 115 vs Klein MM720", desc: "Fluke's everyday meter against Klein's CAT IV model." },
        { href: "/multimeters/best-multimeters", title: "Best multimeters", desc: "Our full ranked roundup across all brands." },
        { href: "/multimeters/multimeter-buying-guide", title: "Multimeter buying guide", desc: "What each spec on the box actually means." },
      ]}
    >
      <section>
        <h2 id="at-a-glance" className="text-2xl font-semibold mb-4">Klein vs Fluke at a glance</h2>
        <p className="text-muted leading-7 mb-4">
          Both companies sell meters to electricians, and both put CAT safety ratings on everything they make. The
          difference is where each lineup starts and stops. Klein concentrates on the trades: compact True RMS meters
          rated CAT III 600V, one CAT IV model, and HVAC clamps. Fluke runs from pocket meters through the 170 and 80
          series to logging and process meters, which is why it covers jobs Klein simply doesn&apos;t make a meter for.
        </p>
        <DataTable
          head={["Point of comparison", "Klein (verified picks)", "Fluke (verified picks)"]}
          rows={[
            ["Highest safety rating", "CAT IV 600V / CAT III 1000V (MM720)", "CAT IV 600V / CAT III 1000V (87V, 179, 289)"],
            ["Highest display count", "6,000 (MM720)", "50,000 (287, 289)"],
            ["True RMS in the everyday tier", "Yes: MM420, MM450, MM460S", "Yes: 115, 117"],
            ["Microamp range, everyday tier", "Yes: 0.1 µA on MM420 and MM720", "No µA on 115/117; 0.1 µA on the HVAC 116"],
            ["Temperature, everyday tier", "Yes: MM420, MM450, MM720", "No on 115/117; yes on 116 and 179"],
            ["Low-impedance (LoZ) mode", "MM720 (and the discontinued MM700)", "117, 114, 116, 113 (VCHEK), 289"],
            ["Non-contact voltage built in", "Not on the MM-series picks", "VoltAlert on the 117"],
            ["On-meter logging", "Not offered among our picks", "TrendCapture on the 287 and 289"],
            ["Drop and ingress ratings", "2 m drop on MM420/MM450/MM720; IP42 on MM720", "IP67 and 4 m on the 87V MAX; not stated on the 117"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Read the table as a map rather than a scorecard. In the middle of the market the two brands trade
          features: Klein adds microamps and temperature, Fluke adds VoltAlert and LoZ on the 117 and a finer
          6,000-count display than most Klein models. At the top, only Fluke is present.
        </p>
      </section>

      <section>
        <h2 id="similarities-differences" className="text-2xl font-semibold mb-4">Similarities and differences between Klein and Fluke meters</h2>
        <h3 className="text-lg font-semibold mb-2">Where they&apos;re alike</h3>
        <p className="text-muted leading-7 mb-4">
          Their mainstream meters share more than the marketing suggests. The Klein MM420, MM450 and MM720 and the
          Fluke 115 and 117 are all True RMS, all auto-ranging, and all carry at least a CAT III 600V rating, which
          covers branch circuits, receptacles and distribution panels. Each brand fuses its 10 A input, uses a
          rotary dial with the common functions in similar places, and sells to working electricians first.
        </p>
        <h3 className="text-lg font-semibold mb-2">Where they differ</h3>
        <p className="text-muted leading-7 mb-4">
          The first difference is resolution. Most Klein picks use 4,000-count displays; the MM720 reaches 6,000.
          Fluke&apos;s 115 and 117 use 6,000 counts, the 87V adds a 19,999-count high-resolution mode, and the
          289 shows 50,000 counts. The chart below puts those numbers side by side.
        </p>
        <Figure caption={<>Display counts on each brand&apos;s verified meters (log scale). More counts means finer steps before the meter changes range.</>}>
          <BarChart
            log
            items={[
              { label: "Klein MM325", value: 2000, display: "2,000" },
              { label: "Klein MM420", value: 4000, display: "4,000" },
              { label: "Klein MM720", value: 6000, display: "6,000" },
              { label: "Fluke 117", value: 6000, display: "6,000" },
              { label: "Fluke 87V (hi-res)", value: 19999, display: "19,999", highlight: true },
              { label: "Fluke 289", value: 50000, display: "50,000", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          What does that mean on a real reading? A 4,000-count meter tops out at 3.999 on its lowest volts range, so a
          5 V rail jumps to the next range and shows 5.00 V, a resolution of 0.01 V. A 6,000-count meter keeps it on
          the 6 V range at 5.000 V, ten times finer. The 87V&apos;s 19,999-count mode adds more detail again, the kind
          that matters on sensor outputs and calibration checks rather than on an outlet.
        </p>
        <p className="text-muted leading-7">
          The second difference is the feature mix. Klein&apos;s everyday meters measure microamps and temperature;
          Fluke leaves microamps off the 115 and 117, puts them on models such as the HVAC 116, the 15B+ and 17B+ and the
          287 and 289, and gives the 117 VoltAlert
          non-contact detection instead. The third is breadth: Fluke has insulation testers, process meters and
          logging meters in the same family, so a crew can standardize on one brand for every job. Klein&apos;s range
          stops at general-purpose meters and clamps.
        </p>
        <div className="mt-6">
          <Figure caption={<>Where each brand&apos;s verified models sit. The dashed box marks a tier Klein doesn&apos;t fill among our picks.</>}>
            <BrandLadderDiagram />
          </Figure>
        </div>
      </section>

      <section>
        <h2 id="fluke-117" className="text-2xl font-semibold mb-4">Fluke 117: the electrician&apos;s benchmark</h2>
        <p className="text-muted leading-7 mb-4">
          The 117 is the model people mean when they ask about Klein vs Fluke. It&apos;s True RMS with a 6,000-count
          display and a 33-segment bar graph, rated CAT III 600V, and it adds two electrician features: VoltAlert
          non-contact voltage detection and AutoVolt, a low-impedance input of about 3 kΩ that drains ghost
          voltage induced on idle conductors. Current runs to 10 A, capacitance to 9,999 µF. It has no microamp or
          temperature function, weighs 550 g and runs about 400 hours on one 9 V battery, backed by a 3-year
          warranty. It carries our Hands-on Tested badge; the{" "}
          <Link href="/multimeters/fluke-117-review" className={link}>Fluke 117 review</Link> covers the details,
          and{" "}
          <Link href="/multimeters/fluke-115-vs-fluke-117" className={link}>Fluke 115 vs Fluke 117</Link> explains
          what you lose by dropping to the 115.
        </p>
      </section>

      <section>
        <h2 id="fluke-289" className="text-2xl font-semibold mb-4">Fluke 289: where Klein has no answer</h2>
        <p className="text-muted leading-7 mb-4">
          The 289 sits in a tier Klein doesn&apos;t make a meter for. It&apos;s a 50,000-count True RMS logging meter
          rated CAT IV 600V / CAT III 1000V, with a two-terminal 50 Ω range that resolves 1 mΩ for checking shunts,
          contacts and traces, and a 500 µA range at 0.01 µA. TrendCapture plots logged readings on the
          meter&apos;s own screen, so you can leave it on an intermittent fault and read back what happened. The price
          is several times that of an everyday meter, so it only makes sense if you need the resolution or the
          logging. See the <Link href="/multimeters/fluke-289-review" className={link}>Fluke 289 review</Link> and{" "}
          <Link href="/multimeters/fluke-289-vs-fluke-287" className={link}>Fluke 289 vs Fluke 287</Link>.
        </p>
      </section>

      <section>
        <h2 id="klein-mm400" className="text-2xl font-semibold mb-4">Klein MM400 and the meters that replaced it</h2>
        <p className="text-muted leading-7 mb-4">
          The MM400 made Klein&apos;s name in this category: an auto-ranging, CAT III 600V meter with a temperature
          probe, capacitance to 200 µF, duty cycle and a light 232 g body. It is not True RMS, its display is 4,000
          counts, and Klein has now discontinued it in favor of the MM420, so Amazon stock comes from third-party
          sellers. Our <Link href="/multimeters/klein-mm400-review" className={link}>Klein MM400 review</Link> has
          the full spec list.
        </p>
        <p className="text-muted leading-7">
          Its successors fix the main weakness. The MM420 is True RMS with a 400.0 µA range at 0.1 µA, current to 10
          A, capacitance to 400 µF, temperature and a 2 m drop rating. The MM450 is a slimmer True RMS meter at 258 g
          with a reverse-contrast display. Neither has LoZ or NCV; for those, Klein&apos;s answer is the MM720. Compare
          them in <Link href="/multimeters/klein-mm400-vs-klein-mm450" className={link}>Klein MM400 vs MM450</Link>{" "}
          and <Link href="/multimeters/klein-mm420-vs-klein-mm720" className={link}>Klein MM420 vs MM720</Link>.
        </p>
      </section>

      <section>
        <h2 id="mm400-vs-117" className="text-2xl font-semibold mb-4">Klein MM400 vs Fluke 117: which should you buy?</h2>
        <p className="text-muted leading-7 mb-4">
          For most buyers, the Fluke 117. It is True RMS, so it reads correctly on LED drivers, variable-speed
          blowers and other electronic loads where the MM400&apos;s average-responding circuit can be well off. It
          adds LoZ and VoltAlert, resolves 50% more steps per range and is still in production. The MM400 wins on
          three points only: a temperature input, duty cycle and less than half the weight. If you need those, look
          at the MM420 rather than a discontinued meter.
        </p>
        <DataTable
          head={["Spec", "Klein MM400", "Fluke 117"]}
          rows={[
            ["AC measurement", "Average-responding (not True RMS)", "True RMS"],
            ["Display", "4,000 counts", "6,000 counts + bar graph"],
            ["LoZ / NCV", "No / No", "AutoVolt LoZ / VoltAlert"],
            ["Capacitance", "To 200 µF", "To 9,999 µF"],
            ["Temperature", "Yes, thermocouple included", "No"],
            ["Weight", "232 g", "550 g"],
            ["Status", "Discontinued by Klein", "Current model, 3-year warranty"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          The full head-to-head, with charts, is in{" "}
          <Link href="/multimeters/fluke-117-vs-klein-mm400" className={link}>Fluke 117 vs Klein MM400</Link>; for
          the 117&apos;s sibling, see{" "}
          <Link href="/multimeters/fluke-115-vs-klein-mm400" className={link}>Fluke 115 vs Klein MM400</Link>.
        </p>
      </section>

      <section>
        <h2 id="best-fluke" className="text-2xl font-semibold mb-4">Best Fluke multimeters by job</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted leading-7">
          <li>
            <strong className="text-foreground">Fluke 117</strong> for residential and commercial electricians who want
            True RMS, LoZ and NCV in one CAT III 600V meter.
          </li>
          <li>
            <strong className="text-foreground">Fluke 115</strong> for technicians who want the 117&apos;s body and
            accuracy without the electrician extras; see the{" "}
            <Link href="/multimeters/fluke-115-review" className={link}>Fluke 115 review</Link>.
          </li>
          <li>
            <strong className="text-foreground">Fluke 87V</strong> for industrial work: CAT IV 600V, a 19,999-count
            mode and a fast bar graph; see the <Link href="/multimeters/fluke-87v-review" className={link}>Fluke 87V review</Link>.
          </li>
          <li>
            <strong className="text-foreground">Fluke 179</strong> for maintenance techs who want CAT IV and
            temperature in a 6,000-count meter; see the <Link href="/multimeters/fluke-179-review" className={link}>Fluke 179 review</Link>.
          </li>
          <li>
            <strong className="text-foreground">Fluke 116</strong> for HVAC flame-sensor work with its 0.1 µA range and
            temperature input.
          </li>
          <li>
            <strong className="text-foreground">Fluke 289</strong> for electronics and fault-finding that needs
            logging, milliohms or 0.01 µA resolution.
          </li>
        </ul>
      </section>

      <section>
        <h2 id="best-klein" className="text-2xl font-semibold mb-4">Best Klein multimeters by job</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted leading-7">
          <li>
            <strong className="text-foreground">Klein MM720</strong> for electricians on a budget: CAT IV 600V / CAT III
            1000V, True RMS, LoZ, 6,000 counts, IP42 and a 2 m drop rating; see{" "}
            <Link href="/multimeters/fluke-115-vs-klein-mm720" className={link}>Fluke 115 vs Klein MM720</Link>.
          </li>
          <li>
            <strong className="text-foreground">Klein MM420</strong> for home, appliance and HVAC users who want µA,
            temperature and 10 A in one True RMS meter.
          </li>
          <li>
            <strong className="text-foreground">Klein MM450</strong> for anyone who values a slim, light meter with an
            auto-adjusting reverse-contrast display.
          </li>
          <li>
            <strong className="text-foreground">Klein MM460S</strong> for beginners, thanks to its Smart mode that
            chooses voltage, resistance or continuity on its own.
          </li>
          <li>
            <strong className="text-foreground">Klein MM325</strong> for basic battery and outlet checks if you&apos;re
            happy ranging manually; compare it in{" "}
            <Link href="/multimeters/fluke-101-vs-klein-mm325" className={link}>Fluke 101 vs Klein MM325</Link>.
          </li>
          <li>
            <strong className="text-foreground">Klein CL445</strong> for HVAC techs who want a clamp with a 0.1 µA
            flame-sensor range, inrush and CAT IV 600V.
          </li>
        </ul>
        <div className="mt-6">
          <KeyIdea title="Compare models, not logos">
            A Klein MM720 outranks a Fluke 115 on safety rating (CAT IV 600V against CAT III 600V) and adds microamps,
            while a Fluke 117 outranks a Klein MM400 on True RMS and resolution. The brand tells you about the lineup;
            the model tells you whether a meter fits your work. Our{" "}
            <Link href="/multimeters/multimeter-buying-guide" className={link}>multimeter buying guide</Link> explains
            which specs to check first.
          </KeyIdea>
        </div>
      </section>

      <section>
        <h2 id="which-to-buy" className="text-2xl font-semibold mb-4">Which should you buy?</h2>
        <DataTable
          head={["Your work", "Better brand", "Model to look at"]}
          rows={[
            ["Outlets, switches and household circuits", "Either", "Klein MM420 or Fluke 115"],
            ["Residential and light commercial electrical", "Fluke", "Fluke 117 (LoZ + NCV)"],
            ["Service panels and feeders on a budget", "Klein", "Klein MM720 (CAT IV 600V)"],
            ["Industrial maintenance, drives, 1000 V circuits", "Fluke", "Fluke 87V or 179"],
            ["HVAC flame sensors and temperatures", "Either", "Klein MM420 / CL445 or Fluke 116"],
            ["Electronics with logging or milliohms", "Fluke", "Fluke 289"],
            ["First meter for a beginner", "Klein", "Klein MM460S or MM420"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          If you&apos;re still torn, decide by safety category first, then by the one function you can&apos;t do
          without. Electricians who open service equipment should start from CAT IV, which puts the Klein MM720 and the
          Fluke 87V and 179 on the shortlist. HVAC techs should start from a microamp range. Hobbyists and homeowners
          can let budget decide, since both brands&apos; CAT III 600V True RMS meters handle household work. For a
          ranked list across every brand, see the{" "}
          <Link href="/multimeters/best-multimeter-for-electricians" className={link}>best multimeters for electricians</Link>{" "}
          and the <Link href="/multimeters/best-multimeter-for-hvac-technicians" className={link}>best multimeters for HVAC technicians</Link>.
        </p>
        <div className="mt-6">
          <Callout title="Match the CAT rating to where you measure">
            CAT III covers branch circuits, receptacles and distribution panels; CAT IV covers the service entrance,
            meter base and outdoor feeders, where transients are larger. A CAT III 600V meter like the Fluke 117 or
            Klein MM420 isn&apos;t rated for a meter base. Test your meter on a known live source before and after
            checking a circuit you plan to touch, and call a licensed electrician for service-entrance work. Our{" "}
            <Link href="/multimeters/cat-iii-vs-cat-iv-multimeter" className={link}>CAT III vs CAT IV guide</Link>{" "}
            explains the difference.
          </Callout>
        </div>
      </section>

      <section>
        <ProductStrip
          title="Klein and Fluke meters we've verified"
          items={[
            { name: "Fluke 117", image: pick("Fluke 117").image, alt: "Fluke 117 True RMS multimeter", href: "/multimeters/fluke-117-review", note: "True RMS, LoZ and VoltAlert; CAT III 600V." },
            { name: "Fluke 87V", image: pick("Fluke 87V").image, alt: "Fluke 87V industrial multimeter", href: "/multimeters/fluke-87v-review", note: "CAT IV 600V with a 19,999-count mode." },
            { name: "Fluke 289", image: pick("Fluke 289").image, alt: "Fluke 289 logging multimeter", href: "/multimeters/fluke-289-review", note: "50,000 counts, milliohms and on-meter logging." },
            { name: "Klein Tools MM720", image: pick("Klein Tools MM720").image, alt: "Klein Tools MM720 CAT IV multimeter", href: "/multimeters/klein-mm420-vs-klein-mm720", note: "CAT IV 600V, LoZ and 0.1 µA on a budget." },
            { name: "Klein Tools MM420", image: pick("Klein Tools MM420").image, alt: "Klein Tools MM420 True RMS multimeter", href: "/multimeters/klein-mm420-vs-klein-mm720", note: "True RMS with µA, temperature and 10 A." },
            { name: "Klein Tools MM400", image: pick("Klein Tools MM400").image, alt: "Klein Tools MM400 auto-ranging multimeter", href: "/multimeters/klein-mm400-review", note: "Discontinued by Klein; not True RMS." },
          ]}
        />
      </section>
    </HowToShell>
  );
}
