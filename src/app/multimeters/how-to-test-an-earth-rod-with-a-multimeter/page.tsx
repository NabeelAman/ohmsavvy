import Link from "@/components/AppLink";
import {
  BarChart,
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
const fluke87v = all.find((p) => p.name === "Fluke 87V")!;
const fluke323 = all.find((p) => p.name === "Fluke 323")!;

const description =
  "How to test an earth rod with a multimeter: what a meter can and can't tell you, connection and neutral-to-earth checks, and the 25-ohm and 200-ohm targets.";

export const metadata = buildMetadata({
  title: "How to Test an Earth Rod With a Multimeter",
  description,
  path: "/multimeters/how-to-test-an-earth-rod-with-a-multimeter",
  image: fluke87v.image,
});

const link = "text-accent hover:underline";

/** Fall-of-potential layout: rod under test E, potential spike P at 62%, current spike C. */
function FallOfPotentialDiagram() {
  return (
    <svg
      viewBox="0 0 300 200"
      className="w-full h-auto"
      role="img"
      aria-label="Fall-of-potential earth test layout. The earth rod under test, E, is disconnected from the building. A current spike, C, is driven into the ground a distance away, and a potential spike, P, sits on a straight line between them at about 62 percent of the distance from E to C. A dedicated earth tester drives current between E and C and measures voltage between E and P to calculate the rod's resistance."
    >
      <rect x="0" y="80" width="300" height="120" className="fill-accent/10" />
      <line x1="0" y1="80" x2="300" y2="80" className="stroke-foreground" strokeWidth="1.6" />
      <line x1="30" y1="60" x2="30" y2="170" className="stroke-foreground" strokeWidth="4" />
      <line x1="196" y1="66" x2="196" y2="120" className="stroke-muted" strokeWidth="3" />
      <line x1="280" y1="66" x2="280" y2="120" className="stroke-accent" strokeWidth="3" />
      <rect x="110" y="18" width="70" height="30" rx="5" className="fill-surface stroke-foreground" strokeWidth="1.6" />
      <text x="145" y="38" fontSize="12" textAnchor="middle" className="fill-foreground">tester</text>
      <path d="M110 34 H30 V60" className="stroke-foreground" strokeWidth="1.2" fill="none" />
      <path d="M180 30 H280 V66" className="stroke-accent" strokeWidth="1.2" fill="none" />
      <path d="M170 48 V58 H196 V66" className="stroke-muted" strokeWidth="1.2" fill="none" />
      <text x="30" y="190" fontSize="13" fontWeight="700" textAnchor="middle" className="fill-foreground">E</text>
      <text x="196" y="138" fontSize="13" fontWeight="700" textAnchor="middle" className="fill-muted">P</text>
      <text x="280" y="138" fontSize="13" fontWeight="700" textAnchor="middle" className="fill-accent">C</text>
      <line x1="30" y1="158" x2="196" y2="158" className="stroke-muted" strokeDasharray="3 3" />
      <text x="113" y="152" fontSize="12" textAnchor="middle" className="fill-muted">62% of E to C</text>
      <text x="60" y="110" fontSize="12" className="fill-muted">rod under test</text>
    </svg>
  );
}

export default function HowToTestAnEarthRodWithAMultimeterPage() {
  return (
    <HowToShell
      title="How to Test an Earth Rod With a Multimeter"
      description={description}
      path="/multimeters/how-to-test-an-earth-rod-with-a-multimeter"
      category="multimeters"
      published="2026-11-28"
      intro={
        <>
          A multimeter can&apos;t give you a true earth rod resistance reading, because measuring a rod&apos;s resistance
          to the soil needs a dedicated earth tester that injects current through temporary spikes; what a multimeter
          can do is confirm the rod is actually connected, check the clamp and conductor for a high-resistance joint, and
          show warning signs such as voltage between neutral and earth. For an approximate figure, measuring resistance
          between the rod and a known low-resistance ground, such as a metal water service pipe, gives the two in series,
          which is an upper limit for the rod. This guide explains each check, the targets used in the US and UK, and
          when to hand the job to an electrician with proper test gear.
        </>
      }
      aside={{
        image: fluke87v.image,
        alt: "Fluke 87V multimeter for earth rod connection checks",
        caption: (
          <>
            A meter checks connections and voltages; an earth tester measures the rod. For grounding at outlets, see{" "}
            <Link href="/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter" className={link}>
              how to check an outlet for ground
            </Link>
            .
          </>
        ),
      }}
      toc={[
        { id: "what-it-does", label: "What an earth rod does" },
        { id: "limits", label: "What a multimeter can and can't measure" },
        { id: "causes", label: "Earthing problems and checks" },
        { id: "inspect", label: "1. Inspect the rod and clamp" },
        { id: "connection", label: "2. Check the connection resistance" },
        { id: "two-point", label: "3. Two-point estimate" },
        { id: "voltage", label: "4. Live readings at the panel or socket" },
        { id: "proper", label: "How a proper earth test works" },
        { id: "targets", label: "Target values" },
        { id: "meters", label: "Meters for earthing checks" },
      ]}
      faq={[
        {
          q: "Can you test an earth rod with a multimeter?",
          a: "Only partly. A multimeter can confirm continuity from the rod clamp to the grounding conductor, check for corroded joints, and estimate the rod's resistance by measuring to another known ground. It can't measure the rod's resistance to earth on its own, because that needs a tester that drives current through the soil using auxiliary spikes. For a figure you can rely on, use an earth resistance tester or call an electrician.",
        },
        {
          q: "What should a ground rod read in ohms?",
          a: "In the US, the National Electrical Code requires a single rod to have 25 ohms or less to earth, or it must be supplemented by a second electrode, commonly a second rod at least 6 feet away. In UK TT installations, guidance treats readings above about 200 ohms as possibly unstable. Lower is better, and readings vary with soil moisture and season.",
        },
        {
          q: "Does watering a ground rod help?",
          a: "Temporarily. Wet soil conducts better, so watering lowers the reading, but the effect disappears as the soil dries, so it gives a misleadingly good result. Test in normal or dry conditions to see the worst case. A permanently high reading is fixed by adding rods, driving deeper or using a different electrode type, not by watering.",
        },
        {
          q: "My ground rod is in sandy soil. How can I test it?",
          a: "Sandy and rocky soils have high resistivity, so rods in them often measure high. The test method is the same: a fall-of-potential or clamp-on earth tester. If a single rod can't meet the target, electricians typically add more rods spaced at least their own length apart, use longer sectional rods, or install a different electrode such as a concrete-encased electrode where possible.",
        },
        {
          q: "What is a good neutral-to-earth voltage?",
          a: "At the main panel, where neutral and earth are bonded, it should read close to 0 V. At an outlet on a loaded circuit, a couple of volts is common because of current in the neutral. Several volts or more, especially without heavy load, can point to a loose neutral or a poor earthing or bonding connection and is worth having an electrician check.",
        },
        {
          q: "What is Ze in a UK earth test?",
          a: "Ze is the external earth fault loop impedance: the impedance of the supply's earth path back to the transformer, measured at the origin of the installation with a loop impedance tester. Network operators commonly quote maximum values of 0.35 ohms for TN-C-S (PME) supplies and 0.8 ohms for TN-S. A multimeter can't measure Ze; it needs a dedicated loop tester.",
        },
      ]}
      next={[
        {
          href: "/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter",
          title: "How to Check an Outlet for Ground With a Multimeter",
          desc: "Hot, neutral and ground readings at the socket, and spotting bootleg grounds.",
        },
        {
          href: "/multimeters/how-to-test-a-whole-house-surge-protector",
          title: "How to Test a Whole-House Surge Protector",
          desc: "Surge protection depends on a good ground path; here's how to check the device.",
        },
      ]}
    >
      <Callout title="Never disconnect a live earth">
        The grounding electrode conductor can carry current, and disconnecting it on a live installation can expose
        you to dangerous voltage, especially if the neutral is faulty. Only disconnect a rod for testing with the main
        supply isolated by a qualified electrician, and reconnect it before power is restored. Work inside the panel
        is for electricians. If you see a broken or missing earth conductor, call one; don&apos;t try to repair it live.
      </Callout>

      <section>
        <h2 id="what-it-does" className="text-xl font-semibold mb-3">What an earth rod does</h2>
        <p className="text-muted leading-7 mb-4">
          An earth rod, called a ground rod in the US, is a copper-bonded steel rod driven into the soil near the service
          entrance, typically 8 feet (2.4 m) long in US practice. It connects the electrical system to the earth, which
          limits voltage from lightning, utility surges and accidental contact with higher-voltage lines, and keeps the
          system at a stable reference. In most US homes the rod supplements other electrodes such as a metal water
          pipe, and fault current is cleared through the bonded neutral rather than through the soil. In UK and European
          TT systems, where the supply provides no earth, the rod is the earth path, and an RCD does the fault
          protection.
        </p>
        <p className="text-muted leading-7">
          That difference is why the numbers matter more in some places than others. A rod&apos;s resistance to earth is
          rarely as low as a few ohms, so in a TT system it is the RCD, not the breaker, that disconnects a fault. In a US
          system the rod&apos;s job is mainly stability and surge diversion, and the code sets a 25 Ω target for a single
          rod.
        </p>
      </section>

      <section>
        <h2 id="limits" className="text-xl font-semibold mb-3">What a multimeter can and can&apos;t measure</h2>
        <p className="text-muted leading-7 mb-4">
          A multimeter&apos;s ohms range works by passing a small DC current between its probes. To measure a rod&apos;s
          resistance to the earth around it, you would need a second probe point that is &quot;remote earth&quot;, far
          enough away that the two don&apos;t share the same soil. Soil also polarizes under DC and stray currents in
          the ground add voltages that confuse a basic ohmmeter. Dedicated earth testers solve both problems with AC
          test current, two auxiliary spikes and a measurement method designed for soil.
        </p>
        <DataTable
          head={["Check", "Multimeter?", "Tool for the job"]}
          rows={[
            ["Rod-to-conductor clamp continuity", "Yes, low ohms", "Multimeter"],
            ["Neutral-to-earth voltage at a panel or outlet", "Yes, AC volts", "Multimeter (qualified person at the panel)"],
            ["Rough rod estimate against a water pipe", "Approximate only", "Multimeter, with caveats"],
            ["Rod resistance to earth", "No", "Fall-of-potential or clamp-on earth tester"],
            ["Earth fault loop impedance (Ze, Zs)", "No", "Loop impedance tester"],
            ["RCD trip time", "No", "RCD tester"],
          ]}
        />
      </section>

      <section>
        <h2 id="causes" className="text-xl font-semibold mb-3">Earthing problems and how to check them</h2>
        <DataTable
          head={["Symptom", "Likely cause", "How to check", "Fix or who to call"]}
          rows={[
            ["Clamp green or loose, conductor frayed", "Corrosion or mechanical damage", "Visual; low-ohm test across the clamp", "Electrician replaces clamp or conductor"],
            ["Several volts neutral to earth at outlets", "Loose neutral or poor bonding", "AC volts with loads on and off", "Electrician"],
            ["RCD trips in wet weather (TT system)", "Moisture in wiring or equipment", "Insulation test of circuits", "Electrician"],
            ["Tingle from metal fixtures", "Missing bonding or fault", "Stop using; isolate the circuit", "Electrician urgently"],
            ["Rod reading above target", "High-resistivity soil or short rod", "Earth tester", "Add rods or deeper rod"],
          ]}
        />
      </section>

      <section>
        <StepHeading n={1} id="inspect">Inspect the rod and clamp</StepHeading>
        <p className="text-muted leading-7">
          Find the rod near the meter or service entrance, often with only its top and clamp visible, sometimes under a
          small inspection cover. Check that the clamp is tight, listed for direct burial if it&apos;s underground, and
          free of heavy corrosion, and that the conductor is continuous with no breaks. Copper conductors turning
          green or a clamp that moves by hand are worth reporting. Don&apos;t loosen anything.
        </p>
      </section>

      <section>
        <StepHeading n={2} id="connection">Check the connection resistance</StepHeading>
        <p className="text-muted leading-7 mb-4">
          With the meter on its lowest ohms range and the leads nulled, measure from the bare top of the rod to the
          grounding conductor just beyond the clamp. A good mechanical joint reads close to 0 Ω, essentially the same as
          the leads shorted together. A reading of an ohm or more across a clamp means corrosion or a loose joint. This
          is safe to do with the system connected, because you&apos;re only measuring across a short joint, not
          disconnecting it.
        </p>
        <Figure caption={<>Illustrative reading across a sound clamp after nulling the leads.</>}>
          <div className="max-w-xs mx-auto">
            <MeterReadout value="0.02" unit="Ω" mode="Ω  REL  rod to clamp" />
          </div>
        </Figure>
      </section>

      <section>
        <StepHeading n={3} id="two-point">Make a two-point estimate</StepHeading>
        <p className="text-muted leading-7">
          The two-point method measures between the rod and another electrode assumed to have very low resistance, such
          as a buried metal water service pipe. The reading is the sum of both electrodes&apos; resistances plus the
          soil between them, so it gives an upper limit for the rod: if the pair reads 18 Ω, the rod is at most about
          18 Ω. It needs the rod disconnected from the system, which means the supply isolated by an electrician, and
          it is unreliable where water service pipes are plastic. Stray currents can also make the meter wander;
          reversing the leads and averaging helps a little. Treat it as a screening check, not a certification.
        </p>
      </section>

      <section>
        <StepHeading n={4} id="voltage">Live readings at the panel or socket</StepHeading>
        <p className="text-muted leading-7">
          The three readings that some guides call the earth rod test are really socket checks: live to neutral, live to
          earth and neutral to earth. On a healthy system, live to neutral and live to earth are close to the supply
          voltage and neutral to earth is close to 0 V. On a TT system with a high-resistance rod, live to earth may read
          noticeably lower than live to neutral under a high-impedance meter load. These readings show something is
          wrong but can&apos;t give the rod resistance. The method is in our{" "}
          <Link href="/multimeters/how-to-check-an-outlet-for-ground-with-a-multimeter" className={link}>
            outlet ground test
          </Link>
          .
        </p>
      </section>

      <section>
        <h2 id="proper" className="text-xl font-semibold mb-3">How a proper earth test works</h2>
        <p className="text-muted leading-7 mb-4">
          The standard method is fall-of-potential. With the rod disconnected, the tester drives AC current between the
          rod (E) and a current spike (C) pushed into the ground some distance away, often tens of feet for a single
          rod. A potential spike (P) placed in line between them measures the voltage, and the tester divides voltage by
          current. With P at about 62% of the distance from E to C, the reading approximates the rod&apos;s true
          resistance. Clamp-on testers measure without disconnecting the rod, but only where there are other parallel
          ground paths.
        </p>
        <Figure caption={<>Fall-of-potential layout. The 62% position for P comes from the theory of a hemispherical electrode in uniform soil.</>}>
          <FallOfPotentialDiagram />
        </Figure>
      </section>

      <section>
        <h2 id="targets" className="text-xl font-semibold mb-3">Target values</h2>
        <p className="text-muted leading-7 mb-4">
          Different systems use very different numbers because they rely on the earth path for different jobs. The
          chart below uses a log scale because the values span three orders of magnitude.
        </p>
        <Figure caption={<>Commonly cited limits: NEC single-rod 25 Ω; UK TT guidance above about 200 Ω may be unstable; typical network-quoted maximum Ze of 0.35 Ω (TN-C-S) and 0.8 Ω (TN-S).</>}>
          <BarChart
            log
            items={[
              { label: "UK TT rod, stability limit", value: 200, display: "200 Ω" },
              { label: "US NEC single rod", value: 25, display: "25 Ω", highlight: true },
              { label: "UK TN-S Ze (typical max)", value: 0.8, display: "0.8 Ω" },
              { label: "UK TN-C-S Ze (typical max)", value: 0.35, display: "0.35 Ω" },
            ]}
          />
        </Figure>
        <KeyIdea title="Two rods aren't twice as good unless they're far apart">
          Each rod influences the soil around it to a distance roughly equal to its length. Rods closer than that share
          the same soil and the combined resistance drops less than you&apos;d expect. That is why US practice spaces a
          supplementary rod at least 6 feet away, and why longer spacing, around twice the rod length, gives a better
          result when the site allows it.
        </KeyIdea>
      </section>

      <section>
        <h2 id="meters" className="text-xl font-semibold mb-3">Meters for earthing checks</h2>
        <p className="text-muted leading-7 mb-4">
          For the checks a multimeter can do, you want a low ohms range with a REL function for clamp resistance and a
          CAT III or CAT IV rating for readings near the service entrance. For the rod itself, rent or hire an earth
          resistance tester, or have an electrician test it.
        </p>
        <ProductStrip
          title="Meters for earthing connection checks"
          items={[
            {
              name: "Fluke 87V",
              image: fluke87v.image,
              alt: "Fluke 87V industrial multimeter",
              href: "/multimeters/fluke-87v-review",
              note: "CAT III 1000V / CAT IV 600V for checks at the service entrance, with a high-resolution mode for small readings.",
            },
            {
              name: "Fluke 117",
              image: fluke117.image,
              alt: "Fluke 117 True RMS multimeter",
              href: "/multimeters/fluke-117-review",
              note: "CAT III 600V with LoZ for reliable neutral-to-earth voltage readings at outlets.",
            },
            {
              name: "Fluke 323",
              image: fluke323.image,
              alt: "Fluke 323 True RMS clamp meter",
              href: "/multimeters/fluke-117-vs-fluke-323",
              note: "Clamp meter rated CAT IV 300V for checking whether current is flowing on the grounding conductor.",
            },
          ]}
        />
      </section>
    </HowToShell>
  );
}
