import Link from "@/components/AppLink";
import {
  BarChart,
  Callout,
  DataTable,
  Figure,
  FlowDiagram,
  HowToShell,
  KeyIdea,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { picks } from "../best-soldering-irons/page";

const description =
  "Why a soldering iron won't melt solder, in order of likelihood: a dirty tip, too low a temperature, not enough wattage, or lead-free solder.";

export const metadata = buildMetadata({
  title: "Why Won't My Soldering Iron Melt Solder?",
  description,
  path: "/soldering-irons/soldering-iron-not-melting-solder",
});

const yihua = picks.find((p) => p.name === "YIHUA 862BD+")!;
const hakko = picks.find((p) => p.name === "Hakko FX-888DX")!;
const weller = picks.find((p) => p.name === "Weller WE1010NA")!;
const pinecil = picks.find((p) => p.name === "Pinecil V2")!;

const link = "text-accent hover:underline";

export default function SolderingIronNotMeltingSolderPage() {
  return (
    <HowToShell
      title="Why Won't My Soldering Iron Melt Solder?"
      description={description}
      path="/soldering-irons/soldering-iron-not-melting-solder"
      category="soldering-irons"
      published="2026-10-21"
      updated="2026-12-05"
      intro={
        <>
          A soldering iron that won&apos;t melt solder is almost never actually broken. In the large
          majority of cases the cause is a dirty tip, a temperature set too low for the solder you&apos;re
          using, or an iron that simply doesn&apos;t have enough wattage for the joint you&apos;re asking
          it to heat. This guide works through the causes in the order worth checking them, from the
          quickest fix to the least likely.
        </>
      }
      aside={{
        image: yihua.image,
        alt: "YIHUA 862BD+ soldering iron and hot air rework station",
        caption: (
          <>
            On a 2-in-1 unit like the YIHUA 862BD+, the iron and hot air sides have separate heating
            elements — see the note on this below. Full{" "}
            <Link href="/soldering-irons/yihua-862bd-plus-review" className={link}>
              review here
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "check-order", label: "The order to check things in" },
        { id: "dirty-tip", label: "1. Oxidized or dirty tip" },
        { id: "wrong-temperature", label: "2. Temperature set too low" },
        { id: "not-enough-power", label: "3. Not enough wattage for the joint" },
        { id: "lead-free-solder", label: "4. Lead-free solder needs more heat" },
        { id: "power-fault", label: "5. A power or element fault" },
        { id: "cordless", label: "Cordless or USB-C iron not getting hot" },
        { id: "quick-reference", label: "Quick reference table" },
        { id: "irons", label: "Replacement irons with temperature you can read" },
      ]}
      faq={[
        {
          q: "Why won't my solder melt even though the iron is on?",
          a: "Usually the tip is hot but can't pass its heat on. An oxidized tip, a setting too close to the solder's melting point, or a joint with lots of copper all stop heat reaching the solder. Clean and re-tin the tip, set around 315–345 °C for leaded or 345–370 °C for lead-free as a starting point, and touch the tip to the joint, then feed solder into the joint.",
        },
        {
          q: "What temperature should a soldering iron be to melt solder?",
          a: "Solder itself melts at about 183–191 °C for leaded 63/37 and 60/40, and about 217–220 °C for common lead-free alloys. The iron needs to run much hotter to keep up with heat loss into the joint. Typical starting settings are roughly 315–345 °C for leaded and 345–370 °C for lead-free; the solder maker's datasheet gives its own recommendation.",
        },
        {
          q: "My iron melts solder fine on the tip but not on the actual joint — what's wrong?",
          a: "This points specifically at a thermal mass problem, not the iron itself: the joint (often a ground plane, thick wire, or large connector pin) is pulling heat away faster than the iron tip can supply it. The tip alone has far less thermal mass than a real joint. Increase dwell time slightly, use a larger tip for better contact area, or move to a higher-wattage iron for that class of joint.",
        },
        {
          q: "Is it normal for solder to take a few seconds to start melting?",
          a: "A brief delay while the tip and joint come up to temperature is normal, generally under two seconds on a properly heated, clean tip touching a typical through-hole joint. If you're routinely waiting five or more seconds, something on this page's list is the cause rather than normal behavior.",
        },
        {
          q: "Can old solder itself be the problem, not the iron?",
          a: "Yes, in two ways. Very old solder wire can have degraded, less-active flux, making it harder to get a clean melt and wet. Separately, mixing lead-free and leaded solder on the same joint raises the effective melting point of the mix, which can make an iron set for leaded solder seem suddenly underpowered.",
        },
        {
          q: "How do I know if the heating element itself has failed, not just the tip?",
          a: "If the iron no longer reaches a noticeably hot temperature at all — the tip stays close to room temperature, or barely warms after several minutes powered on, even with a known-good, freshly cleaned tip installed — that points to the heating element or its control circuit rather than tip condition. At that point the fix is repair or replacement, not cleaning.",
        },
        {
          q: "Can more than one of these causes be happening at the same time?",
          a: "Yes, and it's one reason the problem can seem to persist after a single fix — a dirty tip combined with a slightly-too-low temperature setting is a common pairing, since both make heat transfer worse together. If cleaning the tip improves things but doesn't fully resolve it, move on to the next cause on the list rather than assuming the cleaning didn't work.",
        },
      ]}
      next={[
        {
          href: "/soldering-irons/soldering-iron-tip-care",
          title: "Soldering Iron Tip Care",
          desc: "The full cleaning, tinning, and replacement routine behind cause #1 on this list.",
        },
        {
          href: "/soldering-irons/how-to-use-a-soldering-iron",
          title: "How to Use a Soldering Iron",
          desc: "The correct heat-the-joint-not-the-solder technique, step by step.",
        },
      ]}
    >
      <Callout title="Don't force it">
        If solder isn&apos;t melting, pressing harder or holding the tip against the joint far longer
        than usual doesn&apos;t help — it risks heat-damaging the component or lifting a PCB pad, since
        heat is being applied for much longer than a properly functioning joint requires. Work through
        the causes below instead of pushing past the normal dwell time. While you troubleshoot, treat
        the tip as hot even when it seems not to be working: a tip that can&apos;t melt solder can still
        be well over 200 °C, enough to burn skin instantly. Keep it in its stand, unplug the iron and let
        it cool before swapping tips or inspecting the cord, and stop using any iron with a cracked handle
        or damaged cord.
      </Callout>

      <section>
        <h2 id="check-order" className="text-xl font-semibold mb-3">Check these in order</h2>
        <p className="text-muted leading-7 mb-4">
          The causes below are ordered from most common and quickest to rule out, to least common.
          Work through them in order rather than jumping straight to &quot;the iron is broken,&quot;
          which is actually the least likely explanation.
        </p>
        <Figure
          caption={
            <>
              Melting points of common solder alloys against typical starting tip settings. The tip has
              to run well above the melting point because the joint pulls heat away the moment they
              touch. Tip settings are common starting points, not a rule; check your solder maker&apos;s
              recommendation.
            </>
          }
        >
          <BarChart
            items={[
              { label: "63/37 leaded: melts", value: 183, display: "183 °C" },
              { label: "60/40 leaded: fully liquid", value: 191, display: "≈ 191 °C" },
              { label: "SAC lead-free: melts", value: 217, display: "≈ 217–220 °C" },
              { label: "Typical tip setting, leaded", value: 330, display: "≈ 315–345 °C", highlight: true },
              { label: "Typical tip setting, lead-free", value: 360, display: "≈ 345–370 °C", highlight: true },
            ]}
          />
        </Figure>
        <p className="text-muted leading-7 mt-4 mb-4">
          The gap between those bars is the whole story. A clean tip at about 330 °C has roughly 140 °C
          of headroom over leaded solder&apos;s 191 °C liquidus, which is enough to stay hot while a
          joint soaks up heat. Drop the setting to 250 °C, or switch to lead-free solder without changing
          it, and the headroom shrinks to a few tens of degrees, so the tip cools below the melting point
          as soon as it touches copper. That is why the solder &quot;won&apos;t melt&quot; even though the
          display says the iron is far hotter than the solder needs.
        </p>
        <Figure
          caption={
            <>
              The practical elimination order: each step is quick to check, so work left to right
              rather than guessing which cause applies first.
            </>
          }
        >
          <FlowDiagram
            steps={[
              { label: "Clean & re-tin tip", sub: "Rules out the #1 cause in seconds" },
              { label: "Check temperature", sub: "Confirm setpoint matches your solder" },
              { label: "Check wattage vs. joint", sub: "Ground planes need more headroom" },
              { label: "Check solder type", sub: "Lead-free needs a hotter setting" },
              { label: "Suspect hardware fault", sub: "Only once the above are ruled out" },
            ]}
          />
        </Figure>
      </section>

      <section>
        <StepHeading n={1} id="dirty-tip">Oxidized or dirty tip — the most common cause by far</StepHeading>
        <p className="text-muted leading-7 mb-3">
          A tip covered in oxide or old, burnt flux barely transfers heat into the joint even when the
          iron itself is at full temperature — the oxide layer insulates the actual metal from whatever
          it touches. This is the first thing to rule out, every time.
        </p>
        <Figure caption="Why an oxidized tip won't melt solder: on a clean, tinned tip a film of molten solder bridges tip and joint and carries heat across; oxide and burnt flux insulate the tip, so the joint stays cold even at full temperature.">
          <svg
            viewBox="0 0 340 160"
            className="w-full h-auto"
            role="img"
            aria-label="Two-panel diagram. Left: a clean tinned soldering iron tip touches a pad through a thin layer of molten solder, with arrows showing heat flowing into the pad and the solder melting. Right: an oxidized tip with a dark oxide layer touches the pad at a single point, with only a small arrow of heat crossing and the solder wire staying solid."
          >
            <g className="stroke-foreground" strokeWidth="1.4">
              <path d="M40 20 L100 20 L80 92 L60 92 Z" className="fill-surface" />
              <path d="M210 20 L270 20 L250 92 L230 92 Z" className="fill-surface" />
              <rect x="20" y="112" width="120" height="10" className="fill-muted/40" />
              <rect x="190" y="112" width="120" height="10" className="fill-muted/40" />
            </g>
            <path d="M56 92 L84 92 L92 112 L48 112 Z" className="fill-accent/50" />
            <path d="M226 92 L254 92 L254 96 L226 96 Z" className="fill-foreground" />
            <g className="stroke-accent" strokeWidth="2">
              <line x1="62" y1="96" x2="62" y2="110" />
              <line x1="70" y1="96" x2="70" y2="110" />
              <line x1="78" y1="96" x2="78" y2="110" />
              <line x1="240" y1="100" x2="240" y2="110" />
            </g>
            <line x1="120" y1="60" x2="96" y2="104" className="stroke-muted" strokeWidth="4" strokeLinecap="round" />
            <line x1="292" y1="60" x2="262" y2="106" className="stroke-muted" strokeWidth="4" strokeLinecap="round" />
            <g fontSize="9.5" className="fill-foreground" textAnchor="middle">
              <text x="70" y="140">Clean, tinned tip</text>
              <text x="250" y="140">Oxidized tip</text>
            </g>
            <g fontSize="9" className="fill-muted" textAnchor="middle">
              <text x="70" y="153">molten solder bridge carries heat</text>
              <text x="250" y="153">oxide layer blocks heat; solder stays solid</text>
              <text x="126" y="56">solder</text>
              <text x="300" y="56">solder</text>
            </g>
          </svg>
        </Figure>
        <p className="text-muted leading-7 mt-4">
          <strong className="text-foreground">Fix:</strong> wipe the tip on a damp sponge or brass wool
          and re-tin it with fresh solder before testing again. Full details in our{" "}
          <Link href="/soldering-irons/soldering-iron-tip-care" className={link}>tip care guide</Link>, and
          the re-tinning routine itself is in{" "}
          <Link href="/soldering-irons/how-to-tin-a-soldering-iron-tip" className={link}>
            how to tin a soldering iron tip
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={2} id="wrong-temperature">Temperature set too low for your solder</StepHeading>
        <p className="text-muted leading-7">
          Leaded solders (60/40 and 63/37) fully melt in the 183–191°C range, so an iron set below
          roughly 280–300°C at the tip often struggles against normal heat loss into the joint, even
          though that&apos;s well above solder&apos;s melting point on paper. Lead-free solders typically
          need higher iron settings still — see cause 4 below. If your iron has an adjustable
          temperature dial or digital setpoint, confirm it&apos;s actually set where you think it is,
          not accidentally turned down.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="not-enough-power">Not enough wattage for the specific joint</StepHeading>
        <p className="text-muted leading-7 mb-3">
          Wattage determines how fast an iron can replace the heat a joint pulls away from the tip.
          A joint with a lot of connected copper — a ground plane, a thick gauge wire, a large connector
          pin — draws heat away faster than a small isolated pad does. A 15–30W iron that handles small
          signal joints fine can genuinely fail to bring a ground-plane joint up to melting temperature
          at all, not because anything is faulty, but because it&apos;s underpowered for that specific
          joint&apos;s thermal mass.
        </p>
        <p className="text-muted leading-7">
          <strong className="text-foreground">Fix:</strong> for general electronics work, 60–75W gives
          enough headroom for most ground-plane and larger joints — see our{" "}
          <Link href="/soldering-irons/soldering-iron-buying-guide" className={link}>buying guide</Link>{" "}
          for wattage guidance by use case.
        </p>
        <KeyIdea title="A quick test to tell wattage apart from tip condition">
          With a freshly cleaned, re-tinned tip, try a small isolated pad first. If that melts solder
          normally within a second or two but a ground-plane or thick-wire joint next to it still
          won&apos;t, the tip itself is ruled out and the problem is almost certainly thermal mass
          outrunning the iron&apos;s wattage, not a dirty or cold tip.
        </KeyIdea>
      </section>

      <section>
        <StepHeading n={4} id="lead-free-solder">Lead-free solder needs more heat than you expect</StepHeading>
        <p className="text-muted leading-7">
          Common lead-free alloys (tin-silver-copper blends) melt at roughly 217–220°C — noticeably
          higher than leaded solder&apos;s 183–191°C range, and the practical iron tip temperature needed
          to work with it comfortably is correspondingly higher too. If an iron setting that always
          worked with leaded solder suddenly seems too cold, confirm you haven&apos;t switched to a
          lead-free spool without raising the temperature to match. See our{" "}
          <Link href="/soldering-irons/60-40-vs-63-37-solder" className={link}>
            solder alloy comparison
          </Link>{" "}
          for the exact melting ranges.
        </p>
      </section>

      <section>
        <StepHeading n={5} id="power-fault">A genuine power or heating-element fault</StepHeading>
        <p className="text-muted leading-7">
          Only once the four causes above are ruled out does an actual hardware fault become the likely
          explanation — a failed heating element, a damaged power cord or plug, or (on a two-part
          station) a bad connection between the base unit and the handpiece. The telltale sign is an
          iron that stays close to room temperature, or heats only slightly, no matter how long it&apos;s
          left plugged in with a known-clean tip installed.
        </p>
      </section>

      <section>
        <h2 id="cordless" className="text-xl font-semibold mb-3">
          Cordless or USB-C soldering iron not getting hot
        </h2>
        <p className="text-muted leading-7 mb-4">
          A battery or USB-powered iron that won&apos;t melt solder is usually short of power, not broken.
          Tool-battery irons, such as the cordless models Milwaukee and other power-tool brands sell for
          their battery platforms, can slow down or cut out as the pack runs low or gets cold, so try a fully
          charged pack first. Also check that the tip is pushed fully home; a tip that is not seated on
          the heater barely warms at its end.
        </p>
        <p className="text-muted leading-7">
          {/* Pinecil V2 power per the Pick (pine64.com): up to 88W at 24V DC, about 60W from 20V USB-C PD */}
          USB-C irons depend on the charger. The{" "}
          <Link href="/soldering-irons/pinecil-v2-review" className={link}>Pinecil V2</Link>, for example, is rated up to 88W at 24V DC but
          about 60W from a 20V USB-C PD supply, and a phone charger that only negotiates 5V or 9V leaves
          it far weaker. If a USB-C iron heats slowly or sags on big joints, use a PD supply that offers
          20V at the wattage the maker lists. If it still stays lukewarm on a good supply with a clean,
          seated tip, contact the maker under warranty. If the iron won&apos;t warm at all rather than
          just struggling, our guide to a{" "}
          <Link href="/soldering-irons/soldering-iron-not-heating-up" className={link}>
            soldering iron not heating up
          </Link>{" "}
          covers dead elements and power faults, and{" "}
          <Link href="/soldering-irons/why-does-my-soldering-iron-temperature-keep-dropping" className={link}>
            why the temperature keeps dropping
          </Link>{" "}
          covers irons that heat up and then sag.
        </p>
      </section>

      <KeyIdea title="A 2-in-1 station adds one more variable">
        On a combined soldering iron and hot air rework station such as the{" "}
        <Link href="/soldering-irons/yihua-862bd-plus-review" className={link}>YIHUA 862BD+</Link>, the
        iron and hot air gun have independent heating elements and temperature controls. If only the
        iron side won&apos;t melt solder while the hot air side works normally, that narrows the fault
        specifically to the iron handpiece or its own setpoint, not the unit as a whole.
      </KeyIdea>

      <section>
        <h2 id="quick-reference" className="text-xl font-semibold mb-3">Quick reference</h2>
        <DataTable
          head={["Symptom", "Most likely cause", "How to check", "Fix"]}
          rows={[
            ["Tip looks dull/black, solder beads up and rolls off", "Oxidized tip", "Wipe the tip: bright silver means clean, black or gray means oxide", "Clean on sponge/brass wool, re-tin"],
            ["Works on small joints, fails on ground planes/thick wire", "Not enough wattage for that joint's thermal mass", "Try an isolated pad next to it; if that melts, it's thermal mass", "Use a higher-wattage iron, or extend dwell slightly with a larger tip"],
            ["Solder melts slowly or only partially", "Temperature set too low for your solder alloy", "Read the setpoint and the alloy printed on the spool", "Raise the temperature setpoint; confirm leaded vs. lead-free setting"],
            ["Cordless or USB iron stays lukewarm", "Low battery, or a power supply that can't deliver enough voltage or watts", "Try a freshly charged battery or a higher-rated USB-C PD supply", "Use the supply the maker specifies"],
            ["Solder melts on the tip but won't flow onto the joint", "Oxidized or dirty component lead or pad, or spent flux", "Look for dull, dark leads; add fresh flux and retry", "Clean the lead, add flux, or use fresh flux-core solder"],
            ["Iron barely warms up at all over several minutes", "Power or heating-element fault", "Known-clean tip still cold after five minutes", "Check the cord/plug; if the element itself is dead, repair or replace"],
          ]}
        />
      </section>
      <section>
        <h2 id="irons" className="text-xl font-semibold mb-3">Replacement irons with temperature you can read</h2>
        <p className="text-muted leading-7 mb-6">
          If cleaning and re-tinning do not revive your iron, a replacement with a digital setpoint removes the guesswork about whether the tip is hot enough for your alloy.
        </p>
        <ProductStrip
          title="Irons that show their setpoint"
          items={[
            {
              name: "Hakko FX-888DX",
              image: hakko.image,
              alt: "Hakko FX-888DX digital soldering station with FX-8801 iron",
              href: "/soldering-irons/best-soldering-irons#hakko-fx-888dx",
              note: "Hakko quotes ±1°C idle stability across 50–480°C, plus a parameter lock so nobody quietly changes the calibration.",
            },
            {
              name: "Weller WE1010NA",
              image: weller.image,
              alt: "Weller WE1010NA digital soldering station",
              href: "/soldering-irons/weller-we1010na-review",
              note: "A 70W digital station whose display shows the real setpoint, ruling out a dial knocked too low.",
            },
            {
              name: "Pinecil V2",
              image: pinecil.image,
              alt: "Pinecil V2 USB-C portable soldering iron",
              href: "/soldering-irons/pinecil-v2-review",
              note: "An OLED screen reports tip temperature directly; give it a 20V or higher PD supply for full heat.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
