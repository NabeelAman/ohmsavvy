import Link from "@/components/AppLink";
import {
  Callout,
  DataTable,
  Figure,
  FlowDiagram,
  HowToShell,
  KeyIdea,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const all = getAllPicks("multimeters");
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const kaiweets = all.find((p) => p.name === "KAIWEETS KM200s")!;
const ut139c = all.find((p) => p.name === "UNI-T UT139C")!;

const description =
  "How to fix Christmas lights half out: why one section goes dark, how to find the loose or bad bulb in minutes, and fixes for pre-lit trees and LED sets.";

export const metadata = buildMetadata({
  title: "How to Fix Christmas Lights Half Out",
  description,
  path: "/multimeters/how-to-fix-christmas-lights-half-out",
  image: kaiweets.image,
});

const link = "text-accent hover:underline";

/** Halving search: a 50-bulb dark section, test the middle, discard the good half, repeat. */
function HalvingDiagram() {
  const rows = [
    { y: 34, from: 0, to: 50, mid: 25, label: "50 suspects" },
    { y: 84, from: 25, to: 50, mid: 37, label: "25 suspects" },
    { y: 134, from: 37, to: 50, mid: 43, label: "13 suspects" },
    { y: 184, from: 43, to: 50, mid: 46, label: "7 suspects" },
  ];
  const x = (n: number) => 20 + n * 4.8;
  return (
    <svg
      viewBox="0 0 300 210"
      className="w-full h-auto"
      role="img"
      aria-label="Halving search for the bad bulb in a dark 50-bulb section. Each test at the midpoint rules out half of the remaining bulbs: 50 suspects, then 25, then 13, then 7, so the bad bulb is found in about six checks instead of up to fifty."
    >
      {rows.map((r) => (
        <g key={r.y}>
          <rect x={x(0)} y={r.y - 9} width={x(50) - x(0)} height="18" rx="4" className="fill-surface stroke-border" strokeWidth="1" />
          <rect x={x(r.from)} y={r.y - 9} width={x(r.to) - x(r.from)} height="18" rx="4" className="fill-accent/30 stroke-accent" strokeWidth="1.4" />
          <line x1={x(r.mid)} y1={r.y - 14} x2={x(r.mid)} y2={r.y + 14} className="stroke-foreground" strokeWidth="2" />
          <text x={x(50) + 6} y={r.y + 4} fontSize="12" className="fill-muted">{r.label.split(" ")[0]}</text>
        </g>
      ))}
      <circle cx={x(47)} cy="184" r="5" className="fill-accent" />
      <text x="20" y="14" fontSize="12" className="fill-muted">bulb 1</text>
      <text x={x(50)} y="14" fontSize="12" textAnchor="end" className="fill-muted">bulb 50</text>
      <text x="20" y="206" fontSize="12" className="fill-foreground">Midpoint check each round</text>
    </svg>
  );
}

export default function HowToFixChristmasLightsHalfOutPage() {
  return (
    <HowToShell
      title="How to Fix Christmas Lights Half Out"
      description={description}
      path="/multimeters/how-to-fix-christmas-lights-half-out"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          When half of a Christmas light string is out, one bulb in the dark section is almost always loose, missing,
          broken or burned out with a shunt that failed to close, and fixing it means finding that one bulb and
          seating or replacing it. Half goes dark because most mini light strings are built as two or three separate
          series sections, so a single open bulb kills its own section and leaves the others lit. The plug fuses are
          rarely to blame here: they feed every section, so a blown fuse turns the whole string off, not half of it.
          This guide shows the quickest ways to find the culprit, from a visual sweep to a non-contact tester and a
          multimeter.
        </>
      }
      aside={{
        image: kaiweets.image,
        alt: "KAIWEETS KM200s multimeter with non-contact voltage detector for tracing a dark light section",
        caption: (
          <>
            A meter with a built-in non-contact detector can trace a dark section to the bad bulb. Full meter tests
            are in{" "}
            <Link href="/multimeters/how-to-fix-christmas-lights-with-a-multimeter" className={link}>
              how to fix Christmas lights with a multimeter
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "why-half", label: "Why exactly half goes out" },
        { id: "causes", label: "Causes, checks and fixes" },
        { id: "seat", label: "1. Push every bulb home" },
        { id: "look", label: "2. Look for the obvious bulb" },
        { id: "trace", label: "3. Trace with a non-contact tester" },
        { id: "halve", label: "4. Halve the section" },
        { id: "meter", label: "5. Confirm with the meter" },
        { id: "shunt", label: "6. Shunt repair tools" },
        { id: "prelit", label: "Pre-lit trees and LED sets" },
        { id: "prevent", label: "Stop it happening next year" },
      ]}
      faq={[
        {
          q: "Why is only half of my Christmas light string working?",
          a: "Most 100-light mini strings are two 50-bulb series sections sharing one plug. A loose, missing or open bulb breaks the circuit for its own section only, so that half goes dark while the other half stays lit. Find the bad bulb in the dark section and the whole string comes back. A blown fuse would turn off both halves.",
        },
        {
          q: "Why are there two fuses in a Christmas light plug?",
          a: "One fuse sits in each side of the line so that an overload is interrupted whichever wire carries it, protecting the thin string wire and anything plugged into the end connector. Both fuses usually have the same rating, typically printed on the fuse or the tag. If either blows, the string goes completely dark, so fuses are not the cause of a half-out string.",
        },
        {
          q: "Can one bad bulb make half the lights go out?",
          a: "Yes. That is the most common cause. Each mini bulb has a shunt meant to short it out when the filament breaks, keeping the section lit. If the shunt fails to close, or the bulb's leads don't touch the socket contacts, that one bulb opens the whole series section. A bulb that is missing entirely has the same effect.",
        },
        {
          q: "How do I find the bad bulb when half the Christmas lights are out?",
          a: "Push every bulb in the dark section firmly into its socket first. If that fails, look for a missing, cracked or blackened bulb, then trace the section with a non-contact voltage tester while the string is plugged in: it usually alerts up to the bad bulb and goes quiet after it. A multimeter in ohms mode confirms the suspect bulb is open.",
        },
        {
          q: "Do LED Christmas lights go half out too?",
          a: "They can. LED strings are also built in series sections, so a failed LED, a loose lamp or a corroded socket can darken one section. Many LED sets have lamps sealed into their sockets and no replaceable bulbs, which makes repair harder. If a sealed LED set loses a section and you can't find a loose lamp, replacing the string is usually the practical choice.",
        },
        {
          q: "Why does a section of my pre-lit tree stay dark?",
          a: "A pre-lit tree is several separate light strings, each with its own sections, and often joined through plugs or connectors in the trunk. A dark band usually means a bad bulb in that string or a tree section not fully seated on the pole connector. Re-seat the tree sections first, then treat the dark band exactly like a half-out string.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-fix-christmas-lights-with-a-multimeter",
          title: "How to Fix Christmas Lights With a Multimeter",
          desc: "Fuse tests, string resistance and bulb-by-bulb readings when the whole set won't turn on.",
        },
        {
          href: "/multimeters/how-to-test-continuity-with-a-multimeter",
          title: "How to Test Continuity With a Multimeter",
          desc: "Using the beeper to prove a bulb, socket or length of wire is complete.",
        },
      ]}
    >
      <Callout title="Mains voltage in every socket">
        Light strings run on 120 V. With the string plugged in, an empty socket in a dark section can have the full
        line voltage across its contacts, because the open circuit is where all the voltage appears. Never touch the
        contacts, use only insulated tools, and unplug the string before pulling or replacing bulbs. Discard any set
        with cracked or melted insulation rather than trying to fix it.
      </Callout>

      <section>
        <h2 id="why-half" className="text-xl font-semibold mb-3">Why exactly half the string goes out</h2>
        <p className="text-muted leading-7 mb-4">
          A 120 V outlet would instantly burn out a single 2.5 V mini bulb, so manufacturers chain the bulbs in series
          to divide the voltage. A run of about 50 bulbs at roughly 2.4 V each adds up to the 120 V line. Longer
          strings don&apos;t simply add more bulbs to the chain, because then each would get too little voltage. Instead
          they repeat the 50-bulb section and connect the sections in parallel, with an extra wire running back
          along the string. A 100-light set has two sections and a 150-light set usually has three.
        </p>
        <p className="text-muted leading-7">
          That is why the failure looks so tidy: the boundary between lit and dark is the boundary between
          sections. It also tells you where not to waste time. Everything shared between sections, such as the plug,
          its fuses and the outlet, must be working, or the lit half would be dark too. The fault is somewhere among
          the bulbs, sockets and wire of the dark section and nowhere else. On older or bargain strings the sections
          are not always equal, and some sets interleave them so alternating bulbs belong to different sections.
        </p>
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Causes, checks and fixes</h2>
        <DataTable
          head={["What you see", "Likely cause", "How to check", "Fix"]}
          rows={[
            ["One section dark, one bulb missing", "Empty socket opens the series loop", "Count sockets in the dark section", "Fit a bulb of the same voltage"],
            ["Section dark, all bulbs present", "Loose bulb or bent lead not touching", "Push and wiggle each bulb", "Straighten leads and reseat"],
            ["Section dark, one bulb black or cracked", "Open filament with a failed shunt", "Ohms test reads OL", "Replace the bulb"],
            ["Section flickers or blinks when tapped", "Corroded or loose socket contact", "Wiggle while lit; look for green crust", "Clean contacts; retire if widespread"],
            ["Section dark, every bulb tests good", "Broken wire inside insulation or at a socket", "Continuity across short runs of sockets", "Repair is rarely worth it; replace"],
            ["Whole string dark", "Fuse, outlet or every section open", "See the full multimeter guide", "Start with the plug fuses"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="seat">Push every bulb in the dark section firmly home</StepHeading>
        <p className="text-muted leading-7">
          With the string unplugged, work along the dark section and press each bulb into its socket until it stops.
          Bulbs work loose during storage, and a lead that has slipped off the contact is enough to open the section.
          If a bulb sits crooked or spins freely, pull it, check that its two thin wires are folded flat along the
          base on opposite sides, and push it back straight. Plug the string in after each handful of bulbs. This
          one step fixes a large share of half-out strings without any tools.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="look">Look for the obvious bad bulb</StepHeading>
        <p className="text-muted leading-7">
          Scan the dark section in good light. You are looking for an empty socket, a bulb with broken glass, a bulb
          that looks blackened or cloudy inside, or one whose filament is visibly snapped. Compare against lit bulbs
          from the working half if you aren&apos;t sure what a good one looks like. Replace any suspect with a spare of
          the same voltage, usually printed on the spare bulb bag or the box. Spares often sit in a small packet on the
          string itself.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="trace">Trace the section with a non-contact voltage tester</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Plug the string in and run a pen-style non-contact tester, or the NCV function on a multimeter, slowly along
          the wire of the dark section, starting at the end nearest the plug. On the live side of the break the wire
          carries voltage and the tester alerts. Past the open bulb, the wire is no longer energized in the same way
          and the alert stops or weakens sharply. The bad bulb is usually at, or one socket either side of, the point
          where the tester goes quiet.
        </p>
        <p className="text-muted leading-7">
          If the tester stays silent along the whole section, reverse the plug in the outlet (if it isn&apos;t
          polarized) or start from the far end of the section, since you may be tracing the neutral side. Results vary
          with tester sensitivity and wire layout, so treat the tester as a pointer and confirm with the next steps.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="halve">Halve the section instead of checking 50 bulbs</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Without a tester, use halving and swap in groups rather than single bulbs. Unplug the string,
          borrow about ten good bulbs from
          the working section, replace ten dark-section bulbs with them, and see whether the section lights. If it
          lights, the culprit is among the ten you removed. If not, move on to the next ten. With a multimeter you can
          go faster by testing bulbs in the middle first, so each round rules out half of the remaining suspects.
        </p>
        <Figure
          caption={
            <>
              Each midpoint check halves the list: 50 suspects drop to 25, 13 and then 7, so about six checks find the
              bulb. Checking bulbs one by one from the end can take up to 50.
            </>
          }
        >
          <HalvingDiagram />
        </Figure>
      </section>

      <section>
        <StepHeading n={5} id="meter">Confirm the bad bulb with a multimeter</StepHeading>
        <p className="text-muted leading-7">
          Unplug the string, pull the suspect bulb, straighten its leads and measure across them in the lowest ohms
          range. A good cold mini bulb reads a few ohms or less. An open bulb reads OL, and that is your culprit. A
          reading close to zero means the filament is gone but the shunt closed, so the bulb is not what darkened the
          section, though it is worth replacing. If every bulb tests good, check the sockets themselves with the
          continuity beeper, as described in our{" "}
          <Link href="/multimeters/how-to-test-continuity-with-a-multimeter" className={link}>
            continuity testing guide
          </Link>
          .
        </p>
      </section>

      <section>
        <StepHeading n={6} id="shunt">Use a shunt repair tool as a last resort</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Handheld repair guns such as the LightKeeper Pro plug into an empty socket of the dark section and fire a
          series of high-voltage pulses down the string. The idea is to force a shunt that failed to close into
          conducting, which brings the section back so you can see and replace the dead bulb. They work only on
          incandescent strings with shunted bulbs, not on LED sets, and they won&apos;t fix a missing bulb, a broken
          wire or heavy corrosion. If you are only repairing a string or two a year, the visual check, tracing and
          halving steps above usually get there without one.
        </p>
        <FlowDiagram
          steps={[
            { label: "Reseat", sub: "Push every dark bulb home" },
            { label: "Inspect", sub: "Missing, broken or black bulb" },
            { label: "Trace", sub: "NCV tester to the quiet spot" },
            { label: "Halve", sub: "Swap groups of good bulbs" },
            { label: "Confirm", sub: "Ohms test reads OL" },
          ]}
        />
      </section>

      <section>
        <h2 id="prelit" className="text-xl font-semibold mb-3">Pre-lit trees and LED sets</h2>
        <p className="text-muted leading-7 mb-4">
          A pre-lit artificial tree is several light strings woven onto the branches, each with its own sections and
          fuses. Many trees pass power between tree sections through connectors in the center pole. When a band of
          the tree goes dark, lift that tree section off and seat it again firmly before anything else, because a
          poorly seated pole connector looks exactly like a bad bulb. Then find the end plug of the dark string, check
          its fuses if it has its own plug, and work through the bulbs as above.
        </p>
        <KeyIdea title="LED strings: fewer fixes, different checks">
          LED sets still use series sections, so a single bad or loose lamp can darken one of them. But many LED
          lamps are molded into their sockets and can&apos;t be pulled, and LEDs don&apos;t have filament shunts, so
          shunt-repair guns won&apos;t help. If the lamps are removable, swap suspects with spares and test single
          lamps in diode mode; a red LED typically reads around 1.8 V, while white and blue need roughly 2.6 to 3.2 V,
          more than some meters supply. Sealed sets that lose a section are usually cheaper to replace than repair.
        </KeyIdea>
      </section>

      <section>
        <h2 id="prevent" className="text-xl font-semibold mb-3">Stop it happening next year</h2>
        <p className="text-muted leading-7 mb-4">
          Most half-out strings are made at storage time. Wrap strings loosely around a piece of cardboard or a reel
          instead of balling them up, so bulbs aren&apos;t pulled sideways in their sockets. Store them somewhere dry,
          because damp attics and garages are where socket corrosion starts. Replace dead bulbs as soon as you notice
          them, even shunted ones, since each shorted bulb raises the voltage on the rest: with 5 of 50 shorted, the
          remaining 45 each see about 120 ÷ 45 = 2.7 V instead of 2.4 V, roughly 11% more, which shortens their life.
          Finally, respect the maximum number of connected sets printed on the tag.
        </p>
        <ProductStrip
          title="Meters with a non-contact detector"
          items={[
            {
              name: "KAIWEETS KM200s",
              image: kaiweets.image,
              alt: "KAIWEETS KM200s True RMS multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Budget True RMS meter with a built-in non-contact detector for tracing a dark section to the bad bulb.",
            },
            {
              name: "UNI-T UT139C",
              image: ut139c.image,
              alt: "UNI-T UT139C True RMS digital multimeter",
              href: "/multimeters/uni-t-ut139c-review",
              note: "6,000-count True RMS meter rated CAT III 600V, with continuity and a low ohms range for bulb checks.",
            },
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS multimeter with VoltAlert",
              href: "/multimeters/fluke-117-review",
              note: "VoltAlert non-contact detection and CAT III 600V for outdoor outlets, GFCIs and the lights themselves.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
