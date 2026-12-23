// Educational tool page. CAT (measurement/overvoltage category) ratings are a standard IEC 61010 classification —
// well-established, non-disputed engineering fact per CONTENT_STANDARDS.md §1. Impulse figures are the transient
// test levels meter makers' safety guides publish for each category; hedged as typical. Product CAT figures reuse
// verified Picks' own stated ratings only.
import Link from "@/components/AppLink";
import { Callout, DataTable, Figure, KeyIdea, ProductStrip } from "@/components/HowTo";
import { CatRatingPicker } from "@/components/tools/CatRatingPicker";
import { ToolShell, TOOLS } from "@/components/tools/ToolShell";
import { pickByName } from "@/lib/catalog";
import { buildMetadata } from "@/lib/metadata";

const description =
  "Interactive multimeter CAT rating guide: pick where you'll measure and get the minimum CAT I–IV rating and voltage, with IEC 61010 context and a full table.";

export const metadata = buildMetadata({
  title: "Multimeter CAT Rating Guide: CAT I to CAT IV",
  description,
  path: "/tools/multimeter-cat-rating-guide",
});

const link = "text-accent hover:underline";
const fluke87v = pickByName("Fluke 87V");
const fluke179 = pickByName("Fluke 179");
const fluke117 = pickByName("Fluke 117");

/** Transient size falling with distance from the utility, with the CAT zones it passes through. */
function TransientDampingDiagram() {
  return (
    <svg
      viewBox="0 0 420 220"
      className="w-full h-auto"
      role="img"
      aria-label="A chart of transient voltage against distance from the utility supply. The curve starts high at the utility pole and service entrance, labeled CAT IV, drops as it passes the main panel and fixed wiring, labeled CAT III, and is lowest at the outlets and plug-in equipment, labeled CAT II. A separate low band at the far right marks circuits not connected to mains, formerly CAT I."
    >
      <line x1="40" y1="20" x2="40" y2="170" className="stroke-muted" strokeWidth="1.2" />
      <line x1="40" y1="170" x2="410" y2="170" className="stroke-muted" strokeWidth="1.2" />
      <text x="16" y="95" fontSize="10" textAnchor="middle" transform="rotate(-90 16 95)" className="fill-muted">
        possible transient size
      </text>
      <text x="225" y="210" fontSize="10" textAnchor="middle" className="fill-muted">distance from the utility supply →</text>
      {/* zones */}
      <rect x="40" y="20" width="90" height="150" className="fill-accent" opacity="0.18" />
      <rect x="130" y="20" width="110" height="150" className="fill-accent" opacity="0.1" />
      <rect x="240" y="20" width="100" height="150" className="fill-accent" opacity="0.04" />
      <text x="85" y="186" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">CAT IV</text>
      <text x="185" y="186" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">CAT III</text>
      <text x="290" y="186" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">CAT II</text>
      <text x="375" y="186" fontSize="11" fontWeight="700" textAnchor="middle" className="fill-foreground">CAT I / O</text>
      <text x="85" y="36" fontSize="9" textAnchor="middle" className="fill-muted">meter base,</text>
      <text x="85" y="47" fontSize="9" textAnchor="middle" className="fill-muted">service drop</text>
      <text x="185" y="36" fontSize="9" textAnchor="middle" className="fill-muted">panel, breakers,</text>
      <text x="185" y="47" fontSize="9" textAnchor="middle" className="fill-muted">fixed wiring</text>
      <text x="290" y="36" fontSize="9" textAnchor="middle" className="fill-muted">outlets, cords,</text>
      <text x="290" y="47" fontSize="9" textAnchor="middle" className="fill-muted">appliances</text>
      <text x="375" y="36" fontSize="9" textAnchor="middle" className="fill-muted">batteries,</text>
      <text x="375" y="47" fontSize="9" textAnchor="middle" className="fill-muted">electronics</text>
      <path d="M45 62 C 110 66, 140 92, 190 108 S 290 140, 335 146" fill="none" className="stroke-accent" strokeWidth="2.5" />
      <path d="M345 162 H405" className="stroke-accent" strokeWidth="2.5" strokeDasharray="5 4" />
    </svg>
  );
}

export default function MultimeterCatRatingGuidePage() {
  return (
    <ToolShell
      title="Multimeter CAT Rating Guide"
      description={description}
      path="/tools/multimeter-cat-rating-guide"
      published="2026-12-23"
      related="multimeters"
      intro={
        <>
          The CAT rating you need depends on where you measure, not just the voltage: plug-in equipment is CAT II,
          panels and fixed wiring are CAT III, and the service entrance and utility side are CAT IV. Pair the category
          with a voltage at least as high as the system you&apos;re working on. Tick your work locations below and the
          guide gives the minimum rating to look for on the meter and leads.
        </>
      }
      toc={[
        { id: "picker", label: "Find your minimum CAT rating" },
        { id: "table", label: "CAT I to CAT IV at a glance" },
        { id: "how-it-works", label: "Why location matters" },
        { id: "impulse", label: "What the rating is tested against" },
        { id: "marking", label: "Reading the marking on a meter" },
        { id: "meters", label: "Meters by rating" },
      ]}
      faq={[
        {
          q: "What does CAT mean on a multimeter?",
          a: "CAT stands for measurement category, a classification from the IEC 61010 safety standard. It tells you which part of an electrical installation the meter is designed to survive, based on the size of voltage spikes that can occur there. The number runs from II to IV, with higher categories closer to the utility supply.",
        },
        {
          q: "Is CAT I still used?",
          a: "Older meters and many guides still mention CAT I for circuits not connected to mains, such as battery-powered electronics. Newer editions of IEC 61010 dropped the CAT I label; equipment for those circuits is marked as not rated for CAT II, III or IV measurements, sometimes shown as O. The practical meaning hasn't changed.",
        },
        {
          q: "What CAT rating do I need for an electric car charger?",
          a: "A hardwired Level 2 charger and the circuit feeding it are part of the fixed installation, so CAT III is the usual minimum, with a voltage rating of at least 300 V for a 240 V US circuit; most people buy CAT III 600 V. Testing at the meter base or service entrance that feeds it calls for CAT IV.",
        },
        {
          q: "Does a CAT IV meter work for electronics hobby use?",
          a: "Yes. A higher category covers every lower one at the same or lower voltage, so a CAT IV meter is perfectly safe on an Arduino or a car battery. The trade-off is usually size and cost rather than capability, though very fine electronics work can favor meters with more resolution or smaller probe tips.",
        },
        {
          q: "Do test leads need a CAT rating too?",
          a: "Yes. The system is only as safe as its weakest part, so leads, probes and clips should carry a rating at least equal to the meter's for the job. Leads often show two ratings: one with the shrouds or tip caps fitted, which is usually higher, and one with the bare long tips exposed.",
        },
        {
          q: "Is a 600 V meter enough for 480 V work?",
          a: "A 600 V rating covers a 480 V system on paper, but many technicians working on 480 V three-phase prefer CAT III 1000 V for extra margin against transients. Whatever you choose, the category must match the location: 480 V switchgear and feeders are at least CAT III, and service equipment is CAT IV.",
        },
      ]}
      next={[
        {
          href: "/multimeters/what-cat-rating-do-i-need-for-home-wiring",
          title: "What CAT Rating Do I Need for Home Wiring?",
          desc: "Room-by-room answer for US houses.",
        },
        {
          href: "/multimeters/cat-iii-vs-cat-iv-multimeter",
          title: "CAT III vs CAT IV Multimeter",
          desc: "The impulse numbers and where each rating applies.",
        },
      ]}
    >
      <Callout title="A rating is not permission to work live">
        <ul className="space-y-2 list-disc pl-5">
          <li>De-energize and verify dead whenever you can; a correctly rated meter reduces risk, it doesn&apos;t remove it.</li>
          <li>Test the meter on a known live source before and after a dead check, so a failed meter can&apos;t fool you.</li>
          <li>Work at the meter base, service entrance or utility conductors belongs to licensed electricians and the utility.</li>
          <li>If someone receives a shock, don&apos;t touch them until the power is off, then call 911.</li>
        </ul>
      </Callout>

      <section id="picker">
        <h2 className="text-xl font-semibold mb-3">Find your minimum CAT rating</h2>
        <p className="text-muted leading-7 mb-5">
          Tick every place the meter is likely to go, not just today&apos;s job. The guide takes the most demanding
          location you choose and combines it with the voltage you pick, because a meter has to be rated for the worst
          spot it will ever touch.
        </p>
        <CatRatingPicker />
      </section>

      <section id="table">
        <h2 className="text-xl font-semibold mb-3">CAT I to CAT IV at a glance</h2>
        <p className="text-muted leading-7 mb-4">
          Each category describes a zone of the electrical system. The boundaries below follow the descriptions meter
          makers give in their safety guides; local practice may draw them slightly differently.
        </p>
        <DataTable
          head={["Category", "Where it applies", "Typical examples"]}
          rows={[
            ["CAT I (now O)", "Circuits not connected to mains", "Battery packs, Arduino and USB projects, car 12 V circuits, protected low-voltage electronics"],
            ["CAT II", "Single-phase loads connected by a plug", "Outlets on long branch circuits, appliances, power tools, lamps, computers"],
            ["CAT III", "The building's fixed installation", "Distribution panels, breakers, feeders, hardwired motors, HVAC units, outlets near the panel"],
            ["CAT IV", "The origin of the installation", "Utility meter, service entrance, main disconnect, overhead and underground service conductors"],
          ]}
        />
      </section>

      <section id="how-it-works">
        <h2 className="text-xl font-semibold mb-3">How it works: why location matters</h2>
        <p className="text-muted leading-7 mb-4">
          The danger a CAT rating guards against isn&apos;t the steady 120 V or 240 V on the wire. It&apos;s the brief
          spike that rides on top of it when lightning strikes a line nearby or a large load switches off. Those
          spikes can reach thousands of volts for microseconds. If one arrives while your probes are on a conductor,
          a poorly protected meter can arc internally, and the arc can draw a sustained fault current from the supply
          that burns the meter and the hand holding it.
        </p>
        <Figure caption="Illustrative: transients shrink as they travel through wiring and transformers, so the closer you measure to the utility, the larger the spike your meter must withstand.">
          <TransientDampingDiagram />
        </Figure>
        <p className="text-muted leading-7 mt-4">
          Every meter of wire, every connection and every transformer between the utility and your probes soaks up
          some of that energy. That&apos;s why an outlet at the end of a long branch circuit is a gentler place to
          measure than the breaker that feeds it, and why the service entrance, with almost nothing upstream to
          absorb a surge, gets its own category. The voltage number tells you how high a working voltage the meter
          handles; the category tells you how violent a location it can survive at that voltage.
        </p>
        <KeyIdea title="Rate for the worst spot, not the usual one">
          A homeowner who mostly checks outlets but occasionally opens the panel needs a CAT III meter, because the
          meter in the drawer is the one that goes to the panel. Buying for the riskiest job you&apos;ll do is cheap
          insurance.
        </KeyIdea>
      </section>

      <section id="impulse">
        <h2 className="text-xl font-semibold mb-3">What the rating is tested against</h2>
        <p className="text-muted leading-7 mb-4">
          Under IEC 61010, a meter&apos;s rating is backed by a transient test: the meter must withstand an impulse of a
          set peak voltage for its category and working voltage. These are the levels meter makers commonly publish;
          they show why the category matters as much as the voltage.
        </p>
        <DataTable
          head={["Rating", "Test impulse (peak)", "Rating", "Test impulse (peak)"]}
          mono={[1, 3]}
          rows={[
            ["CAT I 600 V", "2,500 V", "CAT I 1000 V", "4,000 V"],
            ["CAT II 600 V", "4,000 V", "CAT II 1000 V", "6,000 V"],
            ["CAT III 600 V", "6,000 V", "CAT III 1000 V", "8,000 V"],
            ["CAT IV 600 V", "8,000 V", "CAT IV 1000 V", "12,000 V"],
          ]}
        />
        <p className="text-muted leading-7 mt-4">
          Notice the diagonal: CAT III 1000 V and CAT IV 600 V face the same 8,000 V test, and CAT II 1000 V matches
          CAT III 600 V. That&apos;s why a meter labeled with a big voltage but a low category isn&apos;t automatically
          safer than one with a smaller voltage and a higher category.
        </p>
      </section>

      <section id="marking">
        <h2 className="text-xl font-semibold mb-3">Reading the marking on a meter</h2>
        <p className="text-muted leading-7 mb-4">
          Look near the input jacks for the full rating, such as &quot;CAT III 1000V / CAT IV 600V&quot;. Each pair is
          a complete rating on its own; a meter may carry two. Check that the same rating appears on the leads, and
          look for a mark from an independent test lab such as UL, CSA or TÜV, which shows a third party verified the
          claim rather than the maker alone. For a room-by-room answer on house wiring, see{" "}
          <Link href="/multimeters/what-cat-rating-do-i-need-for-home-wiring" className={link}>
            what CAT rating you need for home wiring
          </Link>
          ; for the gap between the top two categories, read{" "}
          <Link href="/multimeters/cat-iii-vs-cat-iv-multimeter" className={link}>
            CAT III vs CAT IV
          </Link>
          ; and before you buy leads, see{" "}
          <Link href="/multimeters/how-to-choose-multimeter-test-leads" className={link}>
            how to choose multimeter test leads
          </Link>
          . The{" "}
          <Link href="/multimeters/multimeter-buying-guide" className={link}>
            multimeter buying guide
          </Link>{" "}
          puts the CAT rating alongside True RMS, resolution and the rest.
        </p>
      </section>

      <section id="meters">
        <h2 className="text-xl font-semibold mb-3">Meters by rating</h2>
        <p className="text-muted leading-7 mb-5">
          Three meters we&apos;ve covered, from a solid CAT III choice for panel work to dual-rated meters that also
          reach CAT IV. Ratings are as each maker publishes them. For more options, see the{" "}
          <Link href="/multimeters/best-multimeter-for-electricians" className={link}>
            best multimeters for electricians
          </Link>
          .
        </p>
        <ProductStrip
          title="CAT III and CAT IV meters"
          items={[
            {
              name: "Fluke 117",
              image: fluke117?.image,
              alt: "Fluke 117 electrician's True RMS multimeter",
              href: "/multimeters/fluke-117-review",
              note: "CAT III 600V with non-contact voltage detection. Hands-on tested.",
            },
            {
              name: "Fluke 179",
              image: fluke179?.image,
              alt: "Fluke 179 True RMS multimeter",
              href: "/multimeters/fluke-179-review",
              note: "CAT III 1000V / CAT IV 600V, True RMS, temperature and Min/Max-Average.",
            },
            {
              name: "Fluke 87V",
              image: fluke87v?.image,
              alt: "Fluke 87V industrial multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "CAT III 1000V / CAT IV 600V with a 19,999-count high-resolution mode. Hands-on tested.",
            },
          ]}
        />
      </section>

      <section id="more-tools">
        <h2 className="text-xl font-semibold mb-3">More free electronics tools</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {TOOLS.filter((t) => t.href !== "/tools/multimeter-cat-rating-guide").slice(0, 3).map((t) => (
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
