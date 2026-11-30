import Image from "next/image";
import { productImageSrc, skipOptimizer } from "@/lib/images";
import { ContentLinks } from "@/components/ContentLinks";
import Link from "@/components/AppLink";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { picks } from "../best-multimeters/page";
import { buildMetadata } from "@/lib/metadata";
import { PhotoPlaceholder } from "@/components/PhotoPlaceholder";
import { BarChart, DataTable, Figure } from "@/components/HowTo";

export const metadata = buildMetadata({
  title: "Multimeter Buying Guide",
  description: "What CAT rating, True RMS, resolution, and input impedance actually mean, and how to match a multimeter to your actual use case before you buy.",
  path: "/multimeters/multimeter-buying-guide",
});

const featured = ["Fluke 117", "KAIWEETS KM200s", "Fluke 87V"].map(
  (name) => picks.find((p) => p.name === name)!
);

const faqs = [
  {
    q: "What is a good multimeter?",
    a: "One matched to your actual work: a CAT III 600V rating if you'll ever test household outlets or panels, True RMS if you work on anything beyond a clean wall outlet, and a resolution/accuracy pair that's actually published, not just a high count number. Beyond that, auto-ranging and non-contact voltage detection make everyday use faster and safer. See our full roundup below for specific picks.",
  },
  {
    q: "What CAT rating do I need for home wiring?",
    a: "CAT III 600V covers fixed building wiring — distribution panels, circuit breakers, and hardwired equipment — which is what most home electrical work involves. CAT II 600V is enough for plug-in appliances and receptacle outlets only. Buying a higher CAT rating than you need isn't wasted money; buying a lower one than the job requires is a genuine safety risk.",
  },
  {
    q: "Do I need True RMS on a multimeter?",
    a: "Yes, if you work on anything beyond a clean wall outlet. Variable-frequency drives, dimmer switches, UPS output, and most modern electronics produce distorted, non-sinusoidal AC, and a non-True-RMS meter can read meaningfully wrong on those loads. For basic DC checks and simple AC outlets, a non-True-RMS meter is accurate enough.",
  },
  {
    q: "What does multimeter resolution (count) actually tell you?",
    a: "The count is how finely the display can distinguish between two close values, not how accurate the meter is — that's a separate published spec, usually ±% of reading plus a number of digits. A 6,000-count meter shows a USB rail to the millivolt where a 4,000-count meter stops at 10 mV, but on a car battery or outlet voltage the two often read identically. Check both numbers before buying on resolution alone.",
  },
  {
    q: "Should I get a 10A or 20A multimeter?",
    a: "Most standard multimeters, including Fluke's 110 Series, top out at a 10A continuous current range with a 20A overload allowed for only 30 seconds — there isn't usually a distinct \"20A meter\" category. If you regularly measure loads near or above 10A (a space heater, a large motor), breaking the circuit to measure in series isn't practical anyway; a clamp meter is the better tool, since it reads higher currents without opening the circuit at all.",
  },
  {
    q: "Does a clamp meter replace a standard multimeter?",
    a: "No — a clamp meter measures current without breaking the circuit open, which is faster and safer for everyday checks, but it's less practical for resistance, continuity, diode test, and low-current work. Most electricians carry both; see our clamp meter buying guide for when a clamp function is worth prioritizing.",
  },
  {
    q: "How much should you spend on a multimeter?",
    a: "Spend enough to get a genuine CAT rating that fits the highest-energy circuit you will touch, then stop. For batteries, electronics and plug-in appliances, a budget meter rated CAT II or CAT III does the job. For household wiring, a mid-range CAT III 600V True RMS meter is the sweet spot. Panel, service-entrance and industrial work justifies a professional CAT IV meter with a long warranty.",
  },
  {
    q: "Can you ruin a multimeter by using it wrong?",
    a: "Yes. The classic mistake is leaving the red lead in the amps jack and touching a voltage source, which shorts the source through the meter's fuse; a meter with properly rated HBC fuses survives that, a cheap one may not. Measuring resistance on a live circuit, exceeding the voltage rating and dropping it onto concrete are the other common killers. Lead Alert or jack lights help prevent the first one.",
  },
  {
    q: "Does a multimeter complete a circuit when you measure?",
    a: "Only when you measure current. On the amps setting the meter is placed in series and the current flows through it, so it does complete the circuit, which is why the amps jack has a fuse. On volts the meter connects in parallel through a high input impedance, typically 10 MΩ, and draws almost nothing. On resistance and continuity it supplies its own small test current to an unpowered part.",
  },
  {
    q: "How do you use a manual-ranging multimeter?",
    a: "Pick the function, then start on a range higher than the value you expect and step down until the reading shows the most digits without going over-range (OL). To check a 12 V battery, for example, choose the 20 V range rather than 200 V for finer resolution. Manual ranging is slower than auto-ranging but steadier on readings that hover near a range boundary.",
  },
];

export default function MultimeterBuyingGuidePage() {
  return (
    <>
    <article className="mx-auto max-w-3xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Eyebrow>BUYING GUIDE</Eyebrow>
      <h1 className="text-3xl sm:text-4xl leading-tight">Multimeter Buying Guide</h1>
      <p className="mt-5 text-lg text-muted leading-7">
        A multimeter looks like a simple tool — a dial, two probes, a screen — but the spec sheet
        behind it decides whether it keeps you safe, reads accurately, and actually fits the work
        you&apos;re doing. This guide walks through the terms that matter before you compare
        models, so the numbers on our{" "}
        <Link href="/multimeters/best-multimeters" className="text-accent hover:underline">
          Best Multimeters
        </Link>{" "}
        comparison actually mean something to you.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-4">
        {featured.map((p) => (
          <div key={p.name} className="rounded-lg border border-border bg-surface-raised overflow-hidden">
            <div className="h-1.5 bg-accent" />
            {p.image ? (
              <div className="relative h-32 bg-surface">
                <Image src={productImageSrc(p.image, 160)} unoptimized={skipOptimizer(p.image)} alt={p.name} fill sizes="160px" loading="eager" className="object-contain p-3" />
              </div>
            ) : (
              <div className="relative h-32">
                <PhotoPlaceholder category="multimeters" size="sm" />
              </div>
            )}
            <div className="p-3">
              <p className="text-xs text-muted uppercase tracking-wide">{p.badge}</p>
              <p className="font-medium text-sm mt-0.5">{p.name}</p>
              <Button href={p.ctaHref} className="mt-2 w-full">
                Check price →
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 space-y-10">
        <section>
          <h2 className="text-xl font-semibold mb-3">What a multimeter actually measures</h2>
          <p className="text-muted leading-7">
            At minimum, every digital multimeter measures voltage (AC and DC), resistance, and
            continuity. Most also measure current, and many add capacitance, frequency,
            temperature, and a diode test. The core job is the same across every price tier —
            the differences that matter are how safely it does that job, how accurately, and how
            conveniently.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">CAT safety ratings — the one spec you can&apos;t skip</h2>
          <p className="text-muted leading-7">
            CAT (Category) ratings, defined by the IEC 61010 standard, describe how much
            transient voltage spike a meter is built to survive without the probes or the meter
            itself becoming dangerous. This isn&apos;t a marketing number — it&apos;s a real
            electrical safety boundary.
          </p>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-surface-raised border-b border-border text-left">
                  <th className="py-2.5 px-4 font-display text-xs text-muted uppercase">CAT</th>
                  <th className="py-2.5 px-4 font-display text-xs text-muted uppercase">Covers</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["CAT I", "Protected, low-energy electronic circuits (signal-level work, not mains-connected)"],
                  ["CAT II", "Single-phase receptacle outlets and plug-in equipment (lamps, small appliances)"],
                  ["CAT III", "Fixed building wiring — distribution panels, circuit breakers, hardwired equipment"],
                  ["CAT IV", "The origin of the installation — the utility connection, overhead/underground service entrance"],
                ].map(([cat, covers]) => (
                  <tr key={cat} className="border-b border-border last:border-0">
                    <td className="py-2.5 px-4 font-medium">{cat}</td>
                    <td className="py-2.5 px-4 text-muted">{covers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-muted leading-7">
            The number after the category (e.g. &quot;CAT III 600V&quot;) is the maximum voltage
            the meter is rated for at that category. A CAT III 600V meter is NOT automatically
            safe for CAT IV work — category and voltage both have to match the environment.
            Buying a higher CAT rating than you&apos;ll ever use isn&apos;t wasted money; buying a
            lower one than the job requires is a genuine safety risk, not just a spec mismatch.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">True RMS vs. average-responding</h2>
          <p className="text-muted leading-7">
            A True RMS (root-mean-square) meter calculates the actual effective value of an AC
            signal, including non-sinusoidal waveforms. An average-responding meter is calibrated
            assuming a clean sine wave — it&apos;s only accurate on signals that actually look
            like one.
          </p>
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4">
              <svg viewBox="0 0 160 70" className="w-full h-auto text-muted" aria-hidden="true">
                <path d="M5 35 C 25 5, 45 5, 65 35 S 105 65, 125 35 S 145 5, 155 35" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line x1="5" y1="35" x2="155" y2="35" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
              </svg>
              <p className="mt-2 text-xs text-muted leading-5 text-center">
                Clean sine wave — both meter types read this one accurately.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4">
              <svg viewBox="0 0 160 70" className="w-full h-auto text-muted" aria-hidden="true">
                <path d="M5 50 L5 15 L40 15 L40 50 L45 50 L45 20 L80 20 L80 50 L85 50 L85 10 L120 10 L120 50 L125 50 L125 25 L155 25" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line x1="5" y1="50" x2="155" y2="50" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 2" />
              </svg>
              <p className="mt-2 text-xs text-muted leading-5 text-center">
                Chopped/distorted waveform (dimmer, VFD) — only a True RMS meter reads this correctly.
              </p>
            </div>
          </div>
          <p className="mt-3 text-muted leading-7">
            This matters more than it used to. Variable-frequency drives, dimmer switches, UPS
            output, and most modern electronics all produce distorted, non-sinusoidal AC. On
            those loads, a non-True-RMS meter can read meaningfully wrong — not slightly off,
            actually wrong — while a True RMS meter stays accurate. If you work on anything beyond
            a clean wall outlet, True RMS stops being a nice-to-have.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Auto-ranging vs. manual ranging</h2>
          <p className="text-muted leading-7">
            An auto-ranging meter detects the approximate magnitude of what you&apos;re measuring
            and picks the correct range automatically. A manual-ranging meter requires you to
            select the range yourself before taking a reading. Auto-ranging is faster and more
            forgiving for most users — especially when you don&apos;t know roughly what value to
            expect. Manual ranging can be marginally faster for an experienced user doing repeated
            measurements in a known range, but it&apos;s a smaller advantage than it used to be
            now that auto-ranging response times have improved across most modern meters.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Resolution and accuracy aren&apos;t the same thing</h2>
          <p className="text-muted leading-7">
            Resolution (often advertised as a &quot;count,&quot; like 6,000-count or
            20,000-count) is how finely the display can distinguish between two close values —
            essentially how many distinct steps the screen can show. Accuracy is a separate
            published spec, usually expressed as a percentage of the reading plus a number of
            digits (e.g. ±0.5% + 2 digits). A higher count gives you a more finely-grained
            display, but it doesn&apos;t automatically mean a more accurate measurement — check
            both numbers, not just the one that&apos;s easier to market.
          </p>
          <p className="mt-4 text-muted leading-7 mb-4">
            The count decides the finest step the display can show on each range. Meters usually
            step their ranges by factors of ten from the top count, so a 4,000-count meter has
            4 V, 40 V and 400 V ranges and a 6,000-count meter has 6 V, 60 V and 600 V. That
            seemingly small difference matters at some voltages and not at others, as the table
            shows. Range layouts vary, so check the manual for any meter you&apos;re considering.
          </p>
          <DataTable
            head={["Display", "USB 5 V", "Car battery 12.6 V", "US outlet 120 V"]}
            mono={[1, 2, 3]}
            rows={[
              ["4,000-count", "5.00 V (40 V range)", "12.60 V (40 V range)", "120.0 V (400 V range)"],
              ["6,000-count", "5.000 V (6 V range)", "12.60 V (60 V range)", "120.0 V (600 V range)"],
              ["20,000-count", "5.000 V (20 V range)", "12.600 V (20 V range)", "120.00 V (200 V range)"],
            ]}
          />
          <p className="mt-4 text-muted leading-7 mb-4">
            So a 6,000-count meter shows a USB rail to the millivolt where a 4,000-count meter
            stops at 10 mV, while on a car battery or an outlet the two read identically. Accuracy
            then sets how far you can trust that last digit. With an example spec of ±(0.5% + 2
            digits), a 12.60 V reading on the 0.01 V step is good to 0.5% × 12.60 = 0.063 V plus
            2 × 0.01 = 0.02 V, or ±0.083 V. The true voltage lies somewhere between about 12.52 V
            and 12.68 V, which is the difference between a battery that&apos;s nearly full and one
            that&apos;s noticeably discharged. That worked example is illustrative; use the real
            figures from your meter&apos;s datasheet.
          </p>
          <Figure caption="Display counts of meters in our roundup, per each maker. The Fluke 87V reaches 19,999 counts only in its high-resolution mode; its normal display is 6,000 counts.">
            <BarChart
              items={[
                { label: "Klein Tools MM450", value: 4000, display: "4,000" },
                { label: "Fluke 17B+", value: 4000, display: "4,000" },
                { label: "Fluke 115", value: 6000, display: "6,000" },
                { label: "UNI-T UT139C", value: 6000, display: "6,000" },
                { label: "Fluke 87V (hi-res mode)", value: 19999, display: "19,999", highlight: true },
              ]}
            />
          </Figure>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Input impedance: the spec that protects sensitive circuits</h2>
          <p className="text-muted leading-7">
            Input impedance describes how much the meter itself loads the circuit it&apos;s
            measuring. A low-impedance meter can noticeably skew voltage readings on
            high-impedance circuits (sensitive electronics, some control systems) simply by being
            connected. Most modern digital multimeters use a high input impedance (commonly
            10 MΩ) specifically to avoid this, but it&apos;s worth confirming on any meter you&apos;re
            considering for electronics work rather than general electrical troubleshooting.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Features worth checking for your specific work</h2>
          <ul className="mt-1 space-y-2 text-muted leading-7 list-disc pl-5">
            <li>
              <strong className="text-foreground">Continuity and diode test</strong> — standard on
              nearly every meter; useful for checking fuses, cables, and basic component health.
            </li>
            <li>
              <strong className="text-foreground">Capacitance and frequency measurement</strong> —
              useful for electronics work and motor/drive diagnostics.
            </li>
            <li>
              <strong className="text-foreground">Non-contact voltage (NCV) detection</strong> —
              a fast first check before you even attach probes, common on home/DIY-oriented
              meters.
            </li>
            <li>
              <strong className="text-foreground">Clamp function</strong> — measures current by
              clamping around a conductor instead of breaking the circuit open. See our{" "}
              <Link href="/multimeters/clamp-meter-buying-guide" className="text-accent hover:underline">
                clamp meter buying guide
              </Link>{" "}
              for whether a clamp meter should replace or supplement a standard multimeter for
              your work.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Build quality and certification marks</h2>
          <p className="text-muted leading-7">
            A CAT rating only means something if it&apos;s backed by actual third-party safety
            certification — look for a recognized listing mark (UL, CSA, or TÜV, depending on
            region) printed on the meter itself, not just claimed in the product description.
            Beyond certification, physical build quality matters more for a multimeter than most
            tools, because it&apos;s frequently used one-handed near live circuits: a textured,
            over-molded case that won&apos;t slip, a kickstand for hands-free bench use, and probe
            leads with adequate insulation thickness for the CAT rating they&apos;re sold with.
            Cheap replacement leads sold separately don&apos;t always carry the same rating as the
            meter they&apos;re plugged into — if you swap leads, match the rating, not just the
            connector size.
          </p>
          <p className="mt-3 text-muted leading-7">
            Battery type and life matter more in practice than they first appear. A meter that
            auto-powers-off after a few minutes of inactivity will outlast one that doesn&apos;t,
            and a meter using a common battery size (AA, 9V) is cheaper to keep running long-term
            than one requiring a proprietary rechargeable pack, even if the pack looks more modern
            on the spec sheet.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Calibration and when a meter stops being trustworthy</h2>
          <p className="text-muted leading-7">
            Consumer and prosumer multimeters don&apos;t require routine calibration the way lab
            or industrial calibration-certified instruments do, but accuracy does drift over time
            and after physical shocks — a meter that&apos;s been dropped, had its leads crushed in
            a toolbox, or been exposed to moisture is worth cross-checking against a known-good
            reference (a wall outlet&apos;s nominal voltage, for instance) before you trust a
            reading that matters. If a meter starts reading inconsistently on a value you know
            should be stable, that&apos;s a sign to retire it, not a quirk to work around.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Things to consider before buying a multimeter: a checklist</h2>
          <p className="text-muted leading-7">
            If you only have five minutes before ordering, work down this list in order. The early items decide
            whether the meter is safe and useful for your work; the later ones decide whether it is pleasant to use.
          </p>
          <ol className="mt-3 space-y-2 text-muted leading-7 list-decimal pl-5">
            <li>
              <strong className="text-foreground">What you will measure.</strong> List the jobs: outlets, batteries,
              car sensors, circuit boards, HVAC controls. Each one points to specific functions, such as µA for flame
              sensors or duty cycle for injectors.
            </li>
            <li>
              <strong className="text-foreground">The CAT rating for the worst place you will probe.</strong> CAT II for
              plug-in equipment, CAT III 600V for building wiring, CAT IV for service entrances and outdoor feeders.
            </li>
            <li>
              <strong className="text-foreground">True RMS or not.</strong> Needed for dimmers, drives, LED drivers and
              inverters; not needed for batteries and clean mains.
            </li>
            <li>
              <strong className="text-foreground">The four core functions.</strong> Voltage, resistance, continuity and
              current are what electricians use most. Check that the current ranges cover your loads, or plan on a
              clamp.
            </li>
            <li>
              <strong className="text-foreground">Ranging.</strong> Auto-ranging for speed and beginners; a manual
              Range button for readings that hover near a boundary.
            </li>
            <li>
              <strong className="text-foreground">Durability.</strong> A holster or over-molded case, a published drop
              height, an IP rating if you work outdoors, and fused current inputs with high-breaking-capacity fuses.
            </li>
            <li>
              <strong className="text-foreground">Display and usability.</strong> Backlight, display count, a stand or
              magnetic hanger and jack warnings such as Lead Alert.
            </li>
            <li>
              <strong className="text-foreground">Budget and running costs.</strong> Battery type, fuse cost and
              availability, and the warranty length.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">How much should you spend on a multimeter?</h2>
          <p className="text-muted leading-7">
            Price follows safety rating and build more than measurement count. We avoid quoting dollar figures because
            Amazon prices move daily, so the table describes the three tiers by what you get. A budget meter is enough
            for most hobby and household work if its CAT rating is printed on the case. Professional meters cost
            several times more, mainly for higher CAT ratings, tougher cases, tighter accuracy and longer warranties.
          </p>
          <div className="mt-4">
            <DataTable
              head={["Tier", "What you typically get", "Good for", "Examples we rank"]}
              rows={[
                ["Budget", "CAT II or CAT III 600V, 2,000 to 6,000 counts, often True RMS at the upper end", "Batteries, electronics, plug-in appliances, occasional outlet checks", "KAIWEETS KM200s, Klein Tools MM325, AstroAI DM6000AR"],
                ["Mid-range", "CAT III 600V or CAT IV 600V, True RMS, LoZ or temperature, sturdier case", "Household wiring, HVAC, automotive, serious hobby work", "Klein Tools MM720, Klein Tools MM420, UNI-T UT61E+"],
                ["Professional", "CAT IV 600V / CAT III 1000V, high accuracy, Min/Max or logging, long warranty", "Electricians, industrial maintenance, bench engineering", "Fluke 179, Fluke 87V, Fluke 289"],
              ]}
            />
          </div>
          <p className="mt-3 text-muted leading-7">
            For ranked lists at each level, see our{" "}
            <Link href="/multimeters/best-budget-multimeters" className="text-accent hover:underline">
              best budget multimeters
            </Link>
            , the{" "}
            <Link href="/multimeters/best-multimeter-under-100" className="text-accent hover:underline">
              best multimeters under $100
            </Link>{" "}
            and, at the top end, the{" "}
            <Link href="/multimeters/best-fluke-multimeters" className="text-accent hover:underline">
              best Fluke multimeters
            </Link>
            . If brand reputation matters to you, our guide to the{" "}
            <Link href="/multimeters/best-multimeter-brands" className="text-accent hover:underline">
              best multimeter brands
            </Link>{" "}
            compares warranties and support.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Matching a meter to what you actually do</h2>
          <p className="text-muted leading-7">
            The &quot;best&quot; multimeter changes depending on the work, which is why a single
            overall ranking only gets you partway there. We maintain separate, narrower
            comparisons for the most common use cases:
          </p>
          <ul className="mt-3 space-y-2 text-muted leading-7 list-disc pl-5">
            <li>
              <Link href="/multimeters/best-multimeter-for-electricians" className="text-accent hover:underline">
                Best Multimeter for Electricians
              </Link>{" "}
              — CAT III/IV picks built for panel and fixed-wiring work.
            </li>
            <li>
              <Link href="/multimeters/best-multimeter-for-automotive" className="text-accent hover:underline">
                Best Multimeter for Automotive Diagnostics
              </Link>{" "}
              — RPM, dwell, and duty-cycle functions for engine and electrical system work.
            </li>
            <li>
              <Link href="/multimeters/best-multimeter-for-home-use" className="text-accent hover:underline">
                Best Multimeter for Home Use & DIY
              </Link>{" "}
              — easy, affordable picks without CAT IV-level overkill for occasional use.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Reading the display: symbols worth knowing before you buy</h2>
          <p className="text-muted leading-7">
            Most multimeter displays use a consistent set of symbols across brands, which makes
            switching between meters easier once you know them. A sine wave icon (∿) or
            &quot;ACV&quot; indicates AC voltage mode; a straight line with a dashed line beneath
            it (or &quot;DCV&quot;) indicates DC. Ω is resistance, a diode symbol activates
            continuity/diode test mode, and F indicates capacitance. A small battery icon warns of
            low internal battery — on a meter you&apos;re trusting for safety-relevant readings,
            replace the battery at the first warning rather than waiting for it to die, since
            accuracy can degrade before the meter actually shuts off.
          </p>
          <p className="mt-3 text-muted leading-7">
            One practical habit worth adopting regardless of which meter you buy: verify the meter
            is working correctly before every safety-critical measurement by first testing it on a
            known live source (a known-good outlet, for instance), confirming continuity on a
            short between the leads, then taking your actual measurement. This single habit — test,
            measure, test again — catches a dead battery or blown fuse before it gives you a false
            &quot;no voltage present&quot; reading on a circuit that&apos;s actually live.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Common mistakes buyers make</h2>
          <ul className="mt-1 space-y-2 text-muted leading-7 list-disc pl-5">
            <li>
              Buying on resolution (count) alone and ignoring the published accuracy spec.
            </li>
            <li>
              Assuming any digital multimeter is automatically True RMS — many budget meters
              still aren&apos;t, and it&apos;s stated explicitly in the spec sheet, not implied.
            </li>
            <li>
              Choosing a CAT rating based on price instead of the actual environment it&apos;ll be
              used in — this is the one place where under-spec&apos;ing is a safety issue, not
              just a convenience one.
            </li>
            <li>
              Overlooking fuse protection on the current-measurement inputs — a meter without
              properly rated internal fuses can fail unsafely if a current input is
              over-ranged or miswired.
            </li>
          </ul>
        </section>

        <section className="scroll-mt-28" id="faq">
          <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
          <div className="divide-y divide-border rounded-lg border border-border">
            {faqs.map((f) => (
              <div key={f.q} className="p-5">
                <h3 className="font-medium">{f.q}</h3>
                <p className="mt-2 text-muted leading-7">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3">Where to go next</h2>
          <p className="text-muted leading-7">
            With these terms in hand, the spec columns in our{" "}
            <Link href="/multimeters/best-multimeters" className="text-accent hover:underline">
              full multimeter roundup
            </Link>{" "}
            should read less like marketing copy and more like the actual safety and accuracy
            trade-offs they represent. Every spec in that comparison is checked against the
            manufacturer&apos;s own datasheet or official listing — see{" "}
            <Link href="/about" className="text-accent hover:underline">
              how we verify products
            </Link>{" "}
            for the full methodology.
          </p>
        </section>
      </div>
    </article>
    <ContentLinks category="multimeters" current="/multimeters/multimeter-buying-guide" />
    </>
  );
}
