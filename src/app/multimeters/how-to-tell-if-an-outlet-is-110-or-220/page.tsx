import Link from "@/components/AppLink";
import {
  Callout,
  DataTable,
  Figure,
  HowToShell,
  KeyIdea,
  MeterReadout,
  ProductStrip,
  StepHeading,
} from "@/components/HowTo";
import { getAllPicks } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const all = getAllPicks("multimeters");
const fluke117 = all.find((p) => p.name === "Fluke 117")!;
const kaiweets = all.find((p) => p.name === "KAIWEETS KM200s")!;
const mm450 = all.find((p) => p.name === "Klein Tools MM450")!;

const description =
  "How to tell if an outlet is 110 or 220: read the slot shape and breaker, check the label, then confirm with a multimeter. Includes a US outlet shape chart.";

export const metadata = buildMetadata({
  title: "How to Tell if an Outlet Is 110 or 220",
  description,
  path: "/multimeters/how-to-tell-if-an-outlet-is-110-or-220",
  image: fluke117.image,
});

const link = "text-accent hover:underline";

type Slot = { x: number; y: number; w: number; h: number; r?: number; rot?: number; hot?: boolean };

function Face({ cx, label, sub, slots, ground }: { cx: number; label: string; sub: string; slots: Slot[]; ground?: { x: number; y: number } }) {
  return (
    <g>
      <circle cx={cx} cy="70" r="40" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      {slots.map((s, i) => (
        <rect
          key={i}
          x={cx + s.x - s.w / 2}
          y={70 + s.y - s.h / 2}
          width={s.w}
          height={s.h}
          rx="1.5"
          transform={s.rot ? `rotate(${s.rot} ${cx + s.x} ${70 + s.y})` : undefined}
          className={s.hot ? "fill-accent" : "fill-foreground"}
        />
      ))}
      {ground && <path d={`M${cx + ground.x - 6} ${70 + ground.y + 4} a6 6 0 0 1 12 0 v6 h-12 Z`} className="fill-foreground" />}
      <text x={cx} y="130" fontSize="13" fontWeight="700" textAnchor="middle" className="fill-foreground">{label}</text>
      <text x={cx} y="147" fontSize="12" textAnchor="middle" className="fill-muted">{sub}</text>
    </g>
  );
}

/** Four common US receptacle faces: 5-15, 6-20, 14-30 and 14-50. */
function OutletShapes() {
  return (
    <svg
      viewBox="0 0 300 330"
      className="w-full h-auto"
      role="img"
      aria-label="Four common US outlet faces. NEMA 5-15 is the ordinary 120 volt outlet with two vertical slots and a round ground. NEMA 6-20 is a 240 volt outlet with two hot slots, one horizontal, and a ground. NEMA 14-30 is the four-prong 240 volt dryer outlet with two angled hots, an L-shaped neutral and a ground. NEMA 14-50 is the 240 volt range or EV outlet with two straight hots, a wide neutral and a ground. Hot slots are highlighted."
    >
      <g>
        <Face cx={75} label="5-15" sub="120 V outlet" slots={[{ x: -9, y: -6, w: 5, h: 18, hot: false }, { x: 9, y: -6, w: 5, h: 14, hot: true }]} ground={{ x: 0, y: 12 }} />
        <Face cx={225} label="6-20" sub="240 V, 20 A" slots={[{ x: -10, y: -6, w: 5, h: 15, hot: true }, { x: 10, y: -6, w: 15, h: 5, hot: true }]} ground={{ x: 0, y: 12 }} />
      </g>
      <g transform="translate(0 165)">
        <Face cx={75} label="14-30" sub="240 V dryer" slots={[{ x: -16, y: -8, w: 5, h: 16, rot: 20, hot: true }, { x: 16, y: -8, w: 5, h: 16, rot: -20, hot: true }, { x: 0, y: 18, w: 5, h: 12, hot: false }, { x: 4, y: 22, w: 9, h: 4, hot: false }]} ground={{ x: 0, y: -24 }} />
        <Face cx={225} label="14-50" sub="240 V range / EV" slots={[{ x: -17, y: -2, w: 5, h: 18, hot: true }, { x: 17, y: -2, w: 5, h: 18, hot: true }, { x: 0, y: 20, w: 12, h: 5, hot: false }]} ground={{ x: 0, y: -24 }} />
      </g>
    </svg>
  );
}

export default function HowToTellIfAnOutletIs110Or220Page() {
  return (
    <HowToShell
      title="How to Tell if an Outlet Is 110 or 220"
      description={description}
      path="/multimeters/how-to-tell-if-an-outlet-is-110-or-220"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          You can usually tell if an outlet is 110 or 220 volts by its shape: the ordinary two-slot outlet with a round
          ground hole is 110-120 V, while 220-240 V outlets are larger and have a horizontal, angled or L-shaped slot,
          and they are fed from a double-pole breaker in the panel. To be certain, measure it: a multimeter on AC volts
          reads about 120 V across a 110 V outlet and about 240 V (or 208 V in some buildings) between the two hot slots
          of a 220 V outlet. This guide covers shape, breaker and label clues, the meter test, and what to do if you
          need 220 V where you only have 110.
        </>
      }
      aside={{
        image: fluke117.image,
        alt: "Fluke 117 multimeter for confirming outlet voltage",
        caption: (
          <>
            Shape gives you a strong hint; the meter gives you the answer. Full 240 V procedure:{" "}
            <Link href="/multimeters/how-to-check-240-voltage-with-a-multimeter" className={link}>
              how to check 240 voltage with a multimeter
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "names", label: "110, 120, 220, 240: the names" },
        { id: "shapes", label: "Outlet shapes at a glance" },
        { id: "clues", label: "Clues and how to confirm them" },
        { id: "look", label: "1. Read the outlet face" },
        { id: "breaker", label: "2. Check the breaker" },
        { id: "label", label: "3. Read the labels" },
        { id: "measure", label: "4. Confirm with a multimeter" },
        { id: "convert", label: "Need 220 V where you have 110?" },
        { id: "devices", label: "Plugging in devices safely" },
        { id: "meters", label: "Meters for outlet checks" },
      ]}
      faq={[
        {
          q: "Is 110 the same as 120 volts?",
          a: "Yes, for practical purposes. US outlet voltage was nominally 110 V early last century and was raised in steps to today's 120 V standard. People, appliance labels and store shelves still say 110 V, 115 V and 120 V interchangeably for the same ordinary household outlet. A meter will typically read somewhere between about 114 and 126 V.",
        },
        {
          q: "Is 220 the same as 240 volts?",
          a: "In US homes, yes: 220 V, 230 V and 240 V usually refer to the same split-phase circuit, which is nominally 240 V today. A receptacle marked 250 V is stating its maximum rating, not the supply. Outside North America, 220 to 240 V single-phase is the ordinary outlet voltage, and the outlet shape is completely different.",
        },
        {
          q: "Can I tell if an outlet is 220 by looking at the breaker?",
          a: "Usually. A 240 V circuit uses a double-pole breaker: one wide breaker, or two side-by-side breakers joined with a single handle tie, often rated 20, 30, 40 or 50 A. A single-width breaker is 120 V. It's a good clue but not proof, because panels are sometimes mislabeled, so confirm with a meter at the outlet.",
        },
        {
          q: "What kind of converter do I need for a TV or monitor?",
          a: "Probably none. Most TVs, monitors, laptops and phone chargers have universal power supplies rated 100-240 V, 50/60 Hz, printed on the label or adapter. They work on either voltage with just a plug adapter. Check that label first. Heating appliances like hair dryers and kettles are usually single-voltage and need a properly sized step-up or step-down transformer, or a local replacement.",
        },
        {
          q: "What happens if I plug a 110 V appliance into a 220 V outlet?",
          a: "US plug shapes are designed to prevent it, so you would need an adapter, and you shouldn't use one. A 120 V heating element on 240 V sees double the voltage and about four times its rated power, so it overheats or fails within seconds; motors and electronics can be destroyed. Always match the appliance's rated voltage to the outlet.",
        },
        {
          q: "Can I convert a 110 V outlet to 220 V myself?",
          a: "It's a job for a licensed electrician and usually needs a permit. Converting means a double-pole breaker, a receptacle of the right type and amp rating, and wire sized for the new load, often a new cable run. Reusing the existing 120 V wiring is only possible in specific cases, such as a dedicated circuit with no other outlets, and the neutral has to be handled correctly.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-240-voltage-with-a-multimeter",
          title: "How to Check 240 Voltage With a Multimeter",
          desc: "Dryer, range and AC circuits: hot-to-hot and leg readings, and testing bare 220V wires.",
        },
        {
          href: "/multimeters/how-to-test-ac-voltage-with-a-multimeter",
          title: "How to Test AC Voltage With a Multimeter",
          desc: "Dial, jacks and safe probe order for any outlet, with normal readings.",
        },
      ]}
    >
      <Callout title="Don't guess with live outlets">
        Both 120 V and 240 V can kill. Never test an outlet by plugging in an appliance &quot;to see&quot;, and never
        force a plug into an outlet it doesn&apos;t fit. Use a meter rated at least CAT II for outlets, hold probes by
        their insulated grips, and call a licensed electrician for any change to the wiring or breaker.
      </Callout>

      <section>
        <h2 id="names" className="text-xl font-semibold mb-3">110, 115, 120, 220, 240: what the names mean</h2>
        <p className="text-muted leading-7 mb-4">
          The confusion is mostly history. US utilities once supplied around 110 V, then raised the standard in steps,
          so 110, 115 and 120 V all describe the same ordinary outlet; 120 V is the current nominal value. Likewise,
          220, 230 and 240 V describe the same large-appliance circuit, which today is nominally 240 V. American homes
          get both from one split-phase supply: each hot leg is 120 V to neutral, and the two legs together give
          240 V. A 220 V outlet is simply one that is wired to both legs.
        </p>
        <p className="text-muted leading-7">
          Some apartment and commercial buildings are fed from three-phase service, where two hots measure 208 V
          instead of 240 V. Appliances often list 208/240 V for this reason. That still counts as a &quot;220&quot;
          outlet in everyday speech, but heating appliances produce about 25% less heat on it.
        </p>
      </section>

      <section>
        <h2 id="shapes" className="text-xl font-semibold mb-3">Outlet shapes at a glance</h2>
        <p className="text-muted leading-7 mb-4">
          US receptacles follow NEMA configurations. The first number tells you the wiring: 5 means 120 V with ground,
          6 means 240 V with ground and no neutral, 10 is an older 120/240 V type with no ground, and 14 means 120/240 V
          with both neutral and ground. The second number is the amp rating.
        </p>
        <Figure caption={<>Four of the most common US receptacles. Highlighted slots are the hot connections.</>}>
          <OutletShapes />
        </Figure>
        <DataTable
          head={["NEMA type", "Voltage", "Typical use", "Slots"]}
          rows={[
            ["5-15 / 5-20", "120 V", "Ordinary outlets; 5-20 has a T-shaped neutral", "2 + round ground"],
            ["6-15 / 6-20", "240 V", "Window AC, shop tools", "2 hots (one horizontal on 6-20) + ground"],
            ["6-50", "240 V", "Welders, some EV chargers", "2 large hots + ground"],
            ["10-30", "120/240 V", "Older three-prong dryers", "2 angled hots + L neutral, no ground"],
            ["14-30", "120/240 V", "Four-prong dryers", "2 hots + L neutral + ground"],
            ["14-50", "120/240 V", "Ranges, RV parks, EV charging", "2 straight hots + neutral + ground"],
          ]}
        />
      </section>

      <section>
        <h2 id="clues" className="text-xl font-semibold mb-3">Clues and how to confirm them</h2>
        <DataTable
          head={["What you notice", "What it suggests", "How to confirm", "Next step"]}
          rows={[
            ["Two vertical slots, round ground", "120 V outlet", "Meter: hot to neutral about 120 V", "Use for 120 V devices"],
            ["One horizontal or angled slot", "240 V outlet", "Meter: hot to hot about 240 or 208 V", "Match plug type exactly"],
            ["Large 3- or 4-hole round outlet near laundry or kitchen", "240 V dryer or range", "Meter both legs and between", "See the 240 V guide"],
            ["Double-pole breaker, 30 A or more", "240 V circuit", "Trace label to outlet; meter it", "Don't swap to a 120 V receptacle"],
            ["Outlet shape doesn't match the panel label", "Mislabeled panel or modified circuit", "Meter at the outlet", "Electrician to correct labels"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="look">Read the outlet face</StepHeading>
        <p className="text-muted leading-7">
          Compare the outlet with the chart. A standard 120 V outlet has two vertical slots, the left one taller
          (neutral), with a half-round ground hole below. Anything with a horizontal slot, angled slots, an L-shaped
          slot or a much larger round face is almost certainly a 240 V receptacle. Many receptacles also have the
          voltage and amp rating molded into the face, such as &quot;30A 125/250V&quot;, which tells you the device&apos;s
          maximum rating and strongly suggests the circuit type.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="breaker">Check the breaker that feeds it</StepHeading>
        <p className="text-muted leading-7">
          At the panel, find the breaker labeled for that outlet or room. A double-pole breaker takes up two spaces and
          has one handle, or two handles tied together, often marked 20, 30, 40 or 50. That is a 240 V circuit. A
          single-space breaker is 120 V. Don&apos;t remove the panel cover to look at the wires; the handle and its
          label are enough.
        </p>
      </section>

      <section>
        <StepHeading n={3} id="label">Read the labels on the appliance and outlet</StepHeading>
        <p className="text-muted leading-7">
          The appliance that normally plugs in there tells you a lot. Its rating plate lists volts, amps or watts, for
          example &quot;240 V, 30 A&quot; on a dryer or &quot;115 V, 12 A&quot; on a window air conditioner. If the plug
          of a 240 V appliance fits the outlet, the outlet is meant for 240 V. Labels are clues, not measurements, so
          finish with the meter.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="measure">Confirm with a multimeter</StepHeading>
        <p className="text-muted leading-7 mb-4">
          Set the meter to AC volts and prove it on a known working outlet. On a 120 V outlet, measure from the short
          (hot) slot to the tall (neutral) slot: about 120 V. On a 240 V outlet, measure between the two hot slots:
          about 240 V, or about 208 V in a three-phase building. Then measure each hot to ground; both should be about
          120 V. A 240 V outlet that reads only 120 V between its hots has a missing leg. Detailed probe placement is
          in{" "}
          <Link href="/multimeters/how-to-test-ac-voltage-with-a-multimeter" className={link}>
            how to test AC voltage with a multimeter
          </Link>
          .
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Figure caption={<>Illustrative reading, 120 V outlet, hot to neutral.</>}>
            <MeterReadout value="120.6" unit="V~" mode="5-15  H → N" />
          </Figure>
          <Figure caption={<>Illustrative reading, 240 V outlet, hot to hot.</>}>
            <MeterReadout value="241.9" unit="V~" mode="14-30  L1 → L2" />
          </Figure>
        </div>
      </section>

      <section>
        <h2 id="convert" className="text-xl font-semibold mb-3">Need 220 V where you only have 110?</h2>
        <p className="text-muted leading-7 mb-4">
          Changing a 120 V outlet to 240 V is not a receptacle swap. The circuit needs a double-pole breaker, a
          receptacle matched to the appliance&apos;s plug and amp rating, and conductors sized for the current: as a
          rule of thumb, 14 AWG copper for 15 A, 12 AWG for 20 A and 10 AWG for 30 A circuits. A licensed electrician
          will check the panel has two spare spaces and enough capacity, pull a new cable if the old one is too small
          or shared with other outlets, and re-mark any white conductor used as a hot. Most areas require a permit.
        </p>
        <KeyIdea title="The amp rating matters as much as the voltage">
          Two outlets can both be 240 V and still be incompatible. A 6-20 is a 20 A circuit, a 14-30 is a 30 A circuit
          and a 14-50 is 50 A, and the plug shapes differ precisely so that a 30 A dryer can&apos;t be plugged into a
          20 A circuit. Never use an adapter to force a fit; get the right receptacle installed for the load.
        </KeyIdea>
      </section>

      <section>
        <h2 id="devices" className="text-xl font-semibold mb-3">Plugging in devices safely</h2>
        <p className="text-muted leading-7">
          Before you plug anything into an unfamiliar outlet, at home or abroad, read the device&apos;s rating label.
          &quot;100-240V ~ 50/60Hz&quot; means it is universal and only needs a plug adapter. A single voltage such as
          &quot;120V&quot; means it must have 120 V. Putting a 120 V heater on 240 V applies four times its rated power,
          since power scales with voltage squared: (240 ÷ 120)² = 4. Running a 240 V device on 120 V usually just
          leaves it weak or dead, but motors can overheat trying to start.
        </p>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for checking outlet voltage</h2>
        <ProductStrip
          title="Meters for outlet voltage checks"
          items={[
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS multimeter",
              href: "/multimeters/fluke-117-review",
              note: "CAT III 600V with VoltAlert non-contact detection and LoZ, for 120 V and 240 V outlets alike.",
            },
            {
              name: "Klein Tools MM450",
              image: mm450.image,
              alt: "Klein Tools MM450 True RMS multimeter",
              href: "/multimeters/klein-mm400-vs-klein-mm450",
              note: "True RMS, CAT III 600V meter from an electrician's tool brand, suited to household outlet checks.",
            },
            {
              name: "KAIWEETS KM200s",
              image: kaiweets.image,
              alt: "KAIWEETS KM200s True RMS multimeter",
              href: "/multimeters/kaiweets-km200s-review",
              note: "Budget True RMS meter with NCV for occasional checks; CAT II 600V, so use it at outlets, not panels.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
