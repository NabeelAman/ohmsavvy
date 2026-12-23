// Educational reference page. Alloy melting points are standard metallurgy values (eutectic / solidus-liquidus
// figures as commonly published by solder makers) and are hedged as typical; iron set points are typical starting
// points consistent with our other soldering guides. Product notes reuse verified Pick specs only.
import Link from "@/components/AppLink";
import { BarChart, Callout, Figure, KeyIdea, ProductStrip } from "@/components/HowTo";
import { PrintButton } from "@/components/tools/PrintButton";
import { ToolShell, TOOLS } from "@/components/tools/ToolShell";
import { pickByName } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Solder melting point chart for 63/37, 60/40, SAC305, Sn99.3Cu0.7, Sn96.5Ag3.5 and Sn42Bi58, with typical soldering iron set points in °C and °F. Printable.";

export const metadata = buildMetadata({
  title: "Solder Melting Point Chart (Leaded & Lead-Free)",
  description,
  path: "/tools/solder-melting-point-chart",
});

const link = "text-accent hover:underline";
const fx888dx = pickByName("Hakko FX-888DX");
const pinecil = pickByName("Pinecil V2");
const we1010 = pickByName("Weller WE1010NA");

type Alloy = {
  name: string;
  composition: string;
  meltC: string;
  meltF: string;
  type: string;
  ironC: string;
  ironF: string;
  notes: string;
};

const ALLOYS: Alloy[] = [
  {
    name: "Sn63Pb37 (63/37)",
    composition: "63% tin, 37% lead",
    meltC: "183",
    meltF: "361",
    type: "Eutectic",
    ironC: "300–330",
    ironF: "572–626",
    notes: "Melts and freezes at one temperature, so joints are less likely to be disturbed while setting.",
  },
  {
    name: "Sn60Pb40 (60/40)",
    composition: "60% tin, 40% lead",
    meltC: "~183–190",
    meltF: "~361–374",
    type: "Pasty range",
    ironC: "300–330",
    ironF: "572–626",
    notes: "Close to eutectic; a few degrees of pasty range, so hold the joint still as it cools.",
  },
  {
    name: "SAC305",
    composition: "96.5% tin, 3% silver, 0.5% copper",
    meltC: "~217–220",
    meltF: "~423–428",
    type: "Near-eutectic",
    ironC: "340–370",
    ironF: "644–698",
    notes: "The most common lead-free electronics alloy. Joints look duller than tin-lead; that's normal.",
  },
  {
    name: "Sn96.5Ag3.5",
    composition: "96.5% tin, 3.5% silver",
    meltC: "~221",
    meltF: "~430",
    type: "Eutectic",
    ironC: "340–370",
    ironF: "644–698",
    notes: "Tin-silver eutectic, used where a silver-bearing lead-free alloy is specified.",
  },
  {
    name: "Sn99.3Cu0.7",
    composition: "99.3% tin, 0.7% copper",
    meltC: "~227",
    meltF: "~441",
    type: "Eutectic",
    ironC: "350–380",
    ironF: "662–716",
    notes: "Low-cost lead-free alloy with no silver; wets more slowly, so it often needs a little more heat.",
  },
  {
    name: "Sn42Bi58",
    composition: "42% tin, 58% bismuth",
    meltC: "~138",
    meltF: "~280",
    type: "Eutectic",
    ironC: "250–300",
    ironF: "482–572",
    notes: "Low-temperature alloy for heat-sensitive parts and rework; joints are more brittle.",
  },
];

/** Temperature ladder: solid, pasty range and liquid for 60/40, with the iron set point far above. */
function MeltingLadderDiagram() {
  // y = 175 - (T - 100) * 0.6, so 100 °C sits at y=175 and 350 °C at y=25.
  const y = (t: number) => 175 - (t - 100) * 0.6;
  return (
    <svg
      viewBox="0 0 460 200"
      className="w-full h-auto"
      role="img"
      aria-label="A vertical temperature scale from 100 to 350 degrees Celsius. For 60/40 tin-lead solder, everything below 183 degrees is solid, 183 to about 190 is the pasty range where the alloy is part solid and part liquid, and above about 190 it is fully liquid. 63/37 has no pasty range: it switches from solid to liquid at 183 degrees. A typical iron set point of 300 to 330 degrees sits well above, because the tip has to push heat into the pad and lead fast enough to keep the joint above the liquidus."
    >
      {[100, 150, 200, 250, 300, 350].map((t) => (
        <g key={t}>
          <line x1="58" y1={y(t)} x2="64" y2={y(t)} className="stroke-muted" strokeWidth="1" />
          <text x="54" y={y(t) + 4} fontSize="10" textAnchor="end" className="fill-muted">{t} °C</text>
        </g>
      ))}
      <line x1="64" y1={y(100)} x2="64" y2={y(350)} className="stroke-muted" strokeWidth="1" />
      {/* 60/40 column */}
      <text x="120" y="195" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">60/40</text>
      <rect x="90" y={y(183)} width="60" height={y(100) - y(183)} fill="#8a8a8a" opacity="0.45" />
      <rect x="90" y={y(190)} width="60" height={y(183) - y(190)} className="fill-accent" opacity="0.55" />
      <rect x="90" y={y(260)} width="60" height={y(190) - y(260)} fill="#f57c00" opacity="0.25" />
      <text x="120" y={y(140)} fontSize="10" textAnchor="middle" className="fill-foreground">solid</text>
      <text x="120" y={y(225)} fontSize="10" textAnchor="middle" className="fill-foreground">liquid</text>
      <path d={`M155 ${y(186.5)} H180`} className="stroke-accent" strokeWidth="1.2" />
      <text x="184" y={y(186.5) + 4} fontSize="10" className="fill-accent">pasty 183–190 °C</text>
      {/* 63/37 column */}
      <text x="330" y="195" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">63/37</text>
      <rect x="300" y={y(183)} width="60" height={y(100) - y(183)} fill="#8a8a8a" opacity="0.45" />
      <rect x="300" y={y(260)} width="60" height={y(183) - y(260)} fill="#f57c00" opacity="0.25" />
      <line x1="300" y1={y(183)} x2="360" y2={y(183)} className="stroke-foreground" strokeWidth="2" />
      <text x="365" y={y(183) + 4} fontSize="10" className="fill-foreground">one point: 183 °C</text>
      {/* iron set point band */}
      <rect x="90" y={y(330)} width="270" height={y(300) - y(330)} className="fill-accent" opacity="0.15" />
      <text x="225" y={y(315) + 4} fontSize="10" textAnchor="middle" className="fill-foreground">
        typical iron set point 300–330 °C
      </text>
    </svg>
  );
}

export default function SolderMeltingPointChartPage() {
  return (
    <ToolShell
      title="Solder Melting Point Chart"
      eyebrow="FREE REFERENCE CHART"
      description={description}
      path="/tools/solder-melting-point-chart"
      published="2026-12-23"
      related="soldering-irons"
      printable
      intro={
        <>
          Leaded 63/37 solder melts at 183 °C (361 °F), 60/40 at about 183–190 °C, and the common lead-free alloy
          SAC305 at about 217–220 °C (423–428 °F). Your iron runs well above those figures, typically 300–330 °C for
          leaded solder and 340–370 °C for lead-free, because the tip has to heat the pad and lead, not just the
          wire. The chart below covers six common alloys and prints on one page.
        </>
      }
      toc={[
        { id: "chart", label: "Melting point chart" },
        { id: "compare", label: "Melting points compared" },
        { id: "how-it-works", label: "Eutectic vs pasty range" },
        { id: "set-point", label: "Choosing an iron temperature" },
        { id: "switching", label: "Switching between leaded and lead-free" },
      ]}
      faq={[
        {
          q: "What temperature does solder melt at?",
          a: "It depends on the alloy. Tin-lead 63/37 melts at 183 °C (361 °F) and 60/40 over roughly 183–190 °C. Common lead-free alloys melt at about 217–227 °C, and low-temperature tin-bismuth at about 138 °C. The spool label or datasheet names the alloy, so check it before setting your iron.",
        },
        {
          q: "Why is my soldering iron so much hotter than the solder's melting point?",
          a: "The tip loses heat into the joint the moment it touches. A pad tied to a ground plane, a thick lead and the solder itself all pull heat away, so the tip needs a margin of roughly 100–150 °C above the melting point to bring the whole joint past the liquidus within two or three seconds.",
        },
        {
          q: "Is 63/37 better than 60/40 solder?",
          a: "For hand soldering electronics, 63/37 is slightly easier because it's eutectic: it goes from liquid to solid at one temperature, so a joint nudged while cooling is less likely to set grainy or cracked. 60/40 has a short pasty range of a few degrees. Both work well; the difference shows mostly on joints that move as they cool.",
        },
        {
          q: "What temperature should I use for lead-free solder?",
          a: "A typical starting point is 340–370 °C (644–698 °F) for SAC305 and similar alloys, a little higher for tin-copper. Start low, and raise the temperature in 10–20 °C steps only if solder flows slowly. If joints take more than a few seconds, a larger tip usually helps more than extra heat does.",
        },
        {
          q: "Can you mix leaded and lead-free solder?",
          a: "It's best avoided. Mixing alloys gives a joint with an unpredictable melting range, and bismuth-bearing lead-free solder combined with lead can form a phase that melts far lower, under 100 °C, which weakens joints. When reworking, remove the old solder with braid or a pump and use the same alloy as the original, or clean the joint fully first.",
        },
        {
          q: "What is the lowest melting point solder?",
          a: "Among common electronics solders, tin-bismuth Sn42Bi58 at about 138 °C is the lowest widely sold. It's popular for heat-sensitive parts and for lowering the melting point of stubborn joints during rework. Specialty alloys containing indium melt lower still, but they cost more and are rarely needed for hobby work.",
        },
      ]}
      next={[
        {
          href: "/soldering-irons/soldering-iron-temperature-by-metal",
          title: "Soldering Iron Temperature by Metal",
          desc: "Set points for copper, brass, steel and big ground planes.",
        },
        {
          href: "/soldering-irons/soldering-iron-not-melting-solder",
          title: "Soldering Iron Not Melting Solder?",
          desc: "The causes, from oxidized tips to underpowered irons.",
        },
      ]}
    >
      <section id="chart" className="print-break">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="text-xl font-semibold">Solder melting point chart</h2>
          <PrintButton />
        </div>
        <p className="text-muted leading-7 mb-4">
          Melting figures are typical published values for each alloy; iron set points are typical starting points
          for general through-hole and SMD work. Check your solder&apos;s datasheet, because flux chemistry and wire
          diameter change what works best.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <caption className="sr-only">Solder alloys with melting point and typical soldering iron temperature</caption>
            <thead>
              <tr className="bg-surface-raised border-b border-border text-left">
                {["Alloy", "Melting point", "Type", "Typical iron set point", "Notes"].map((h) => (
                  <th key={h} scope="col" className="py-2.5 px-4 font-display text-xs text-muted uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ALLOYS.map((a) => (
                <tr key={a.name} className="border-b border-border last:border-0 align-top">
                  <th scope="row" className="py-2.5 px-4 text-left font-medium">
                    {a.name}
                    <span className="block text-xs font-normal text-muted">{a.composition}</span>
                  </th>
                  <td className="py-2.5 px-4 font-mono whitespace-nowrap">
                    {a.meltC} °C
                    <span className="block text-xs text-muted">{a.meltF} °F</span>
                  </td>
                  <td className="py-2.5 px-4 text-muted">{a.type}</td>
                  <td className="py-2.5 px-4 font-mono whitespace-nowrap">
                    {a.ironC} °C
                    <span className="block text-xs text-muted">{a.ironF} °F</span>
                  </td>
                  <td className="py-2.5 px-4 text-muted min-w-[14rem]">{a.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted leading-5">
          °F = °C × 9 ÷ 5 + 32. Values are typical and rounded; the solder maker&apos;s datasheet is the authority for
          your exact product.
        </p>
      </section>

      <section id="compare" className="print-break">
        <h2 className="text-xl font-semibold mb-3">Melting points compared</h2>
        <p className="text-muted leading-7 mb-4">
          The gap between tin-bismuth and tin-copper is almost 90 °C, which is why one iron setting can&apos;t suit
          every spool. Where an alloy has a range, the bar shows where it starts to melt.
        </p>
        <Figure caption="Typical melting point (solidus, where the alloy starts to melt) for each alloy in °C. Lead-free alloys sit roughly 35–45 °C above tin-lead.">
          <BarChart
            items={[
              { label: "Sn42Bi58", value: 138, display: "~138 °C" },
              { label: "63/37 tin-lead", value: 183, display: "183 °C", highlight: true },
              { label: "60/40 tin-lead", value: 183, display: "~183–190 °C" },
              { label: "SAC305", value: 217, display: "~217–220 °C" },
              { label: "Sn96.5Ag3.5", value: 221, display: "~221 °C" },
              { label: "Sn99.3Cu0.7", value: 227, display: "~227 °C" },
            ]}
          />
        </Figure>
      </section>

      <section id="how-it-works" className="print-break">
        <h2 className="text-xl font-semibold mb-3">How it works: eutectic vs pasty range</h2>
        <p className="text-muted leading-7 mb-4">
          Most alloys don&apos;t melt at a single temperature. They start to soften at the solidus, are a slushy mix of
          crystals and liquid through the pasty range, and are fully liquid only above the liquidus. A eutectic
          alloy is the special mix where solidus and liquidus meet, so it switches cleanly from solid to liquid. That
          is the whole reason 63/37 exists: it&apos;s the tin-lead eutectic.
        </p>
        <Figure caption="60/40 passes through a short pasty range on the way to liquid; 63/37 switches at a single point. The iron set point sits far above both so heat flows into the joint quickly.">
          <MeltingLadderDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Why it matters at the bench: if a joint in the pasty range is moved, the half-frozen alloy sets with a
          grainy, dull, sometimes cracked surface, the classic disturbed joint. A eutectic alloy freezes in an
          instant, which leaves less time for that to happen. Our guide on{" "}
          <Link href="/soldering-irons/how-to-fix-a-cold-solder-joint-on-a-circuit-board" className={link}>
            fixing a cold solder joint
          </Link>{" "}
          shows how to spot and redo one.
        </p>
        <KeyIdea title="Melting point is not set point">
          The melting point tells you what the joint must reach. The iron set point is what the tip must hold while
          losing heat into copper, so it&apos;s always well above. Think of the gap as your heat budget, not a typo.
        </KeyIdea>
      </section>

      <section id="set-point" className="print-break">
        <h2 className="text-xl font-semibold mb-3">Choosing an iron temperature</h2>
        <p className="text-muted leading-7 mb-4">
          Start at the low end of the range in the chart and watch how the solder behaves. Good flow means the solder
          wets the pad and lead within two or three seconds and forms a smooth concave fillet. If it balls up or
          takes longer, try a larger tip first, because a bigger tip holds and delivers more heat without
          cooking the flux. Raise the temperature in 10–20 °C steps only after that. Our guide to{" "}
          <Link href="/soldering-irons/soldering-iron-temperature-by-metal" className={link}>
            soldering iron temperature by metal
          </Link>{" "}
          covers heavy joints such as brass terminals and ground planes, and{" "}
          <Link href="/soldering-irons/solder-wire-diameter-guide" className={link}>
            the solder wire diameter guide
          </Link>{" "}
          explains why thin wire melts faster at the same setting. If solder won&apos;t melt at all, work through{" "}
          <Link href="/soldering-irons/soldering-iron-not-melting-solder" className={link}>
            why a soldering iron won&apos;t melt solder
          </Link>
          .
        </p>
        <Callout title="Heat, fumes and lead">
          <ul className="space-y-2 list-disc pl-5">
            <li>Tips at 300–380 °C burn skin instantly. Park the iron in its stand every time and switch it off when you walk away.</li>
            <li>Flux smoke irritates the lungs: solder with ventilation or a fume extractor pulling smoke away from your face.</li>
            <li>Wash your hands after handling leaded solder, and keep food and drink off the bench.</li>
            <li>For a burn larger than a coin, or any burn to the face or eyes, get medical help; call 911 for a fire you can&apos;t put out at once.</li>
          </ul>
        </Callout>
      </section>

      <section id="switching" className="print-break">
        <h2 className="text-xl font-semibold mb-3">Switching between leaded and lead-free</h2>
        <p className="text-muted leading-7 mb-4">
          Most consumer electronics built since Europe&apos;s RoHS rules took effect in 2006 use lead-free solder, so
          repair work often means meeting SAC305 or tin-copper on the board even if your spool is 63/37. Add fresh flux,
          remove as much old solder as you can, and set the iron for the higher-melting alloy until the old solder is
          gone. Tips also wear faster at lead-free temperatures; keep them tinned between joints, as our guide to{" "}
          <Link href="/soldering-irons/how-to-tin-a-soldering-iron-tip" className={link}>
            tinning a soldering iron tip
          </Link>{" "}
          explains.
        </p>
        <div className="print-hide">
          <ProductStrip
            title="Temperature-controlled irons for any alloy"
            items={[
              {
                name: "Hakko FX-888DX",
                image: fx888dx?.image,
                alt: "Hakko FX-888DX digital soldering station",
                href: "/soldering-irons/best-soldering-irons",
                note: "Digital closed-loop control from 50–480 °C with five presets; 100W station.",
              },
              {
                name: "Weller WE1010NA",
                image: we1010?.image,
                alt: "Weller WE1010NA digital soldering station",
                href: "/soldering-irons/weller-we1010na-review",
                note: "Digital 100–450 °C, ESD-safe, 85W station driving a 70W iron.",
              },
              {
                name: "Pinecil V2",
                image: pinecil?.image,
                alt: "Pinecil V2 portable soldering iron",
                href: "/soldering-irons/pinecil-v2-review",
                note: "Portable: up to 88W at 24V DC, about 60W from 20V USB-C PD.",
              },
            ]}
          />
        </div>
      </section>

      <section id="more-tools" className="print-hide">
        <h2 className="text-xl font-semibold mb-3">More free electronics tools</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TOOLS.filter((t) => t.href !== "/tools/solder-melting-point-chart").slice(0, 3).map((t) => (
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
