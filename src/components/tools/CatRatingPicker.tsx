"use client";

import { useState } from "react";

// Location -> measurement category, per the IEC 61010 overvoltage categories as commonly
// summarized in meter makers' safety guides. Standard, hedged values only.
type Cat = 0 | 2 | 3 | 4;

const LOCATIONS: { id: string; label: string; cat: Cat; why: string }[] = [
  {
    id: "electronics",
    label: "Battery-powered or low-voltage electronics (Arduino, USB, 12 V car circuits)",
    cat: 0,
    why: "Circuits not connected to mains see no utility transients. Older meters call this CAT I; newer editions of IEC 61010 mark it as \"not CAT II, III or IV\" (often shown as O).",
  },
  {
    id: "plug-in",
    label: "Plug-in appliances, power tools and anything with a cord",
    cat: 2,
    why: "Equipment fed from a receptacle sits behind the branch-circuit wiring, which damps transients before they arrive.",
  },
  {
    id: "outlet",
    label: "Wall outlets on long branch circuits",
    cat: 2,
    why: "Receptacles far from the panel (commonly given as more than about 10 m / 30 ft from a CAT III source) are CAT II locations.",
  },
  {
    id: "outlet-near",
    label: "Outlets close to the panel, and hardwired lighting",
    cat: 3,
    why: "Within a short run of the panel there's too little wiring to soak up a transient, so the location counts as CAT III.",
  },
  {
    id: "panel",
    label: "Breaker panel, breakers and fixed branch-circuit wiring",
    cat: 3,
    why: "Distribution panels and the fixed wiring leaving them are the textbook CAT III location.",
  },
  {
    id: "hardwired",
    label: "Hardwired equipment: furnace, HVAC condenser, water heater, motors",
    cat: 3,
    why: "Permanently connected loads and their disconnects are part of the fixed installation, so CAT III applies.",
  },
  {
    id: "service",
    label: "Utility meter base, service entrance, main disconnect",
    cat: 4,
    why: "This is where utility power enters the building, with almost no wiring between you and grid transients.",
  },
  {
    id: "outdoor",
    label: "Overhead or underground service drop, outdoor feeders",
    cat: 4,
    why: "Conductors on the utility side of the main disconnect are CAT IV, the most severe category.",
  },
];

const SYSTEMS: { id: string; label: string; minV: number }[] = [
  { id: "lv", label: "Low-voltage DC only (under 60 V)", minV: 0 },
  { id: "res", label: "US home: 120/240 V split phase", minV: 300 },
  { id: "com", label: "Commercial: 208 V or 277/480 V three-phase", minV: 600 },
  { id: "hv", label: "Above 600 V (some solar arrays, industrial)", minV: 1000 },
];

const CAT_NAME: Record<Cat, string> = { 0: "CAT I / not mains", 2: "CAT II", 3: "CAT III", 4: "CAT IV" };

const field =
  "w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent";

export function CatRatingPicker() {
  const [selected, setSelected] = useState<string[]>(["panel"]);
  const [system, setSystem] = useState("res");

  const picks = LOCATIONS.filter((l) => selected.includes(l.id));
  const worst = picks.reduce<Cat>((m, l) => (l.cat > m ? l.cat : m), 0);
  const sys = SYSTEMS.find((s) => s.id === system)!;
  const worstPick = picks.find((l) => l.cat === worst);
  const mainsLocation = worst > 0;
  const lowVoltageMismatch = mainsLocation && sys.minV === 0;
  const volts = lowVoltageMismatch ? 300 : sys.minV;

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4 sm:p-6">
      <fieldset>
        <legend className="font-display text-xs uppercase tracking-wide text-accent mb-3">
          1. Where will you measure? Tick every place you might use the meter
        </legend>
        <div className="grid gap-2">
          {LOCATIONS.map((l) => (
            <label
              key={l.id}
              className={`flex items-start gap-3 rounded-md border px-3 py-2.5 text-sm cursor-pointer transition-colors ${
                selected.includes(l.id) ? "border-accent bg-surface" : "border-border hover:border-accent"
              }`}
            >
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
                checked={selected.includes(l.id)}
                onChange={() => toggle(l.id)}
              />
              <span className="min-w-0">{l.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="font-display text-xs uppercase tracking-wide text-accent mb-2 block">
          2. What&apos;s the highest-voltage system you&apos;ll touch?
        </span>
        <select className={field} value={system} onChange={(e) => setSystem(e.target.value)}>
          {SYSTEMS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-6 rounded-md border border-border bg-surface p-4" aria-live="polite">
        {picks.length === 0 ? (
          <p className="text-sm text-muted">Tick at least one location to see the rating you need.</p>
        ) : (
          <>
            <p className="text-sm text-muted">Minimum rating to look for</p>
            <p className="font-mono text-3xl font-semibold text-foreground">
              {mainsLocation ? `${CAT_NAME[worst]} ${volts} V` : "No CAT rating required"}
            </p>
            {mainsLocation && sys.minV < 1000 && (
              <p className="mt-1 text-sm text-muted">
                Many technicians buy one step higher in voltage ({sys.minV < 600 ? "600 V" : "1000 V"}) for extra margin.
              </p>
            )}
            <p className="mt-3 text-sm leading-6 text-muted">
              <span className="text-foreground font-medium">Why: </span>
              {worstPick?.why}
            </p>
            {!mainsLocation && (
              <p className="mt-2 text-sm leading-6 text-muted">
                Any decent meter will do here. If the same meter might ever go near an outlet or panel, buy for that job
                instead: a CAT III 600 V meter costs little more.
              </p>
            )}
            {lowVoltageMismatch && (
              <p className="mt-2 text-sm leading-6 text-muted">
                You picked a mains location with a low-voltage system, so the result assumes at least 300 V. Choose the
                actual system voltage above for a firmer answer.
              </p>
            )}
            <p className="mt-3 text-xs leading-5 text-muted">
              A higher category covers every lower one at the same or lower voltage. Your test leads need the same
              rating as the meter.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
