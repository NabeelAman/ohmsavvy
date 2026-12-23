"use client";

import { useState } from "react";
import { formatEng, solve, UNIT, type Quantity } from "@/lib/tools/ohms-law";

const FIELDS: { q: Quantity; name: string; prefixes: { label: string; factor: number }[] }[] = [
  {
    q: "V",
    name: "Voltage",
    prefixes: [
      { label: "kV", factor: 1e3 },
      { label: "V", factor: 1 },
      { label: "mV", factor: 1e-3 },
      { label: "µV", factor: 1e-6 },
    ],
  },
  {
    q: "I",
    name: "Current",
    prefixes: [
      { label: "kA", factor: 1e3 },
      { label: "A", factor: 1 },
      { label: "mA", factor: 1e-3 },
      { label: "µA", factor: 1e-6 },
      { label: "nA", factor: 1e-9 },
    ],
  },
  {
    q: "R",
    name: "Resistance",
    prefixes: [
      { label: "MΩ", factor: 1e6 },
      { label: "kΩ", factor: 1e3 },
      { label: "Ω", factor: 1 },
      { label: "mΩ", factor: 1e-3 },
    ],
  },
  {
    q: "P",
    name: "Power",
    prefixes: [
      { label: "MW", factor: 1e6 },
      { label: "kW", factor: 1e3 },
      { label: "W", factor: 1 },
      { label: "mW", factor: 1e-3 },
      { label: "µW", factor: 1e-6 },
    ],
  },
];

const BASE_INDEX: Record<Quantity, number> = { V: 1, I: 1, R: 2, P: 2 };

const field =
  "rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent";

export function OhmsLawCalculator() {
  const [values, setValues] = useState<Record<Quantity, string>>({ V: "12", I: "", R: "220", P: "" });
  const [prefix, setPrefix] = useState<Record<Quantity, number>>(BASE_INDEX);

  const filled = FIELDS.filter((f) => values[f.q].trim() !== "");
  const known: Partial<Record<Quantity, number>> = {};
  let invalid = false;
  for (const f of filled) {
    const n = Number(values[f.q].replace(",", "."));
    if (!(n > 0) || !Number.isFinite(n)) invalid = true;
    known[f.q] = n * f.prefixes[prefix[f.q]].factor;
  }
  const result = !invalid && filled.length === 2 ? solve(known) : null;

  let message = "";
  if (invalid) message = "Use positive numbers only (a decimal point is fine).";
  else if (filled.length < 2) message = `Enter ${2 - filled.length} more value${filled.length === 1 ? "" : "s"}: any two of the four.`;
  else if (filled.length > 2) message = "Enter exactly two values. Clear the others to solve.";

  return (
    <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => {
          const isOutput = result && values[f.q].trim() === "";
          return (
            <div key={f.q} className="min-w-0">
              <label htmlFor={`ohm-${f.q}`} className="text-xs text-muted mb-1 block">
                {f.name} ({f.q})
              </label>
              <div className="flex gap-2">
                <input
                  id={`ohm-${f.q}`}
                  className={`${field} min-w-0 flex-1 font-mono`}
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder={isOutput ? "" : "—"}
                  value={values[f.q]}
                  onChange={(e) => setValues({ ...values, [f.q]: e.target.value })}
                />
                <select
                  aria-label={`${f.name} unit`}
                  className={`${field} w-20 shrink-0`}
                  value={prefix[f.q]}
                  onChange={(e) => setPrefix({ ...prefix, [f.q]: Number(e.target.value) })}
                >
                  {f.prefixes.map((p, i) => (
                    <option key={p.label} value={i}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setValues({ V: "", I: "", R: "", P: "" })}
          className="rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-accent transition-colors"
        >
          Clear all
        </button>
        {message && <p className="text-sm text-muted">{message}</p>}
      </div>

      <div className="mt-5 rounded-md border border-border bg-surface p-4" aria-live="polite">
        {result ? (
          <dl className="grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.q} className="min-w-0">
                <dt className="text-xs text-muted">{f.name}</dt>
                <dd className="font-mono text-xl font-semibold text-foreground break-words">{formatEng(result[f.q], UNIT[f.q])}</dd>
                <dd className="font-mono text-xs text-muted">{result.formulas[f.q]}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-sm text-muted">Results appear here once exactly two values are entered.</p>
        )}
      </div>
    </div>
  );
}
