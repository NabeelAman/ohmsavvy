"use client";

import { useState } from "react";
import { formatEng } from "@/lib/tools/ohms-law";
import { ledResistor, POWER_MARGIN, WATTAGE_LABEL, type LedChoice } from "@/lib/tools/led";

/** Typical forward voltages at around 20 mA. Real parts vary: the datasheet value wins. */
export const LED_PRESETS = [
  { id: "ir", label: "Infrared (850–940 nm)", vf: 1.3, range: "1.2–1.5 V" },
  { id: "red", label: "Red", vf: 2.0, range: "1.8–2.2 V" },
  { id: "orange", label: "Orange", vf: 2.0, range: "1.9–2.2 V" },
  { id: "yellow", label: "Yellow", vf: 2.1, range: "2.0–2.2 V" },
  { id: "old-green", label: "Yellow-green, older type (GaP / AlInGaP)", vf: 2.2, range: "2.0–2.4 V" },
  { id: "true-green", label: "True green (InGaN)", vf: 3.2, range: "2.8–3.6 V" },
  { id: "blue", label: "Blue (InGaN)", vf: 3.1, range: "2.8–3.4 V" },
  { id: "white", label: "White (blue + phosphor)", vf: 3.1, range: "2.8–3.4 V" },
  { id: "uv", label: "UV / violet (395–405 nm)", vf: 3.3, range: "3.0–3.8 V" },
] as const;

const field =
  "w-full min-w-0 rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent";

const num = (s: string) => Number(s.replace(",", ".").trim());
const pct = (x: number) => `${(x * 100).toFixed(1).replace(/\.0$/, "")}%`;
const rating = (c: LedChoice) => (c.rating === null ? "over 2 W" : WATTAGE_LABEL[c.rating]);

export function LedResistorCalculator() {
  const [supply, setSupply] = useState("5");
  const [preset, setPreset] = useState<string>("red");
  const [vf, setVf] = useState("2.0");
  const [ma, setMa] = useState("20");
  const [count, setCount] = useState("1");
  const [strings, setStrings] = useState("1");

  const inputs = { supply: num(supply), vf: num(vf), currentMa: num(ma), count: num(count), strings: num(strings) };
  const r = [supply, vf, ma, count, strings].some((s) => s.trim() === "") ? null : ledResistor(inputs);
  const presetInfo = LED_PRESETS.find((p) => p.id === preset);

  const rows: [string, (c: LedChoice) => string][] = [
    ["Resistor", (c) => formatEng(c.ohms, "Ω")],
    ["Actual LED current", (c) => formatEng(c.current, "A")],
    ["Resistor power", (c) => formatEng(c.resistorPower, "W")],
    [`Rating (≥ ${POWER_MARGIN}× margin)`, rating],
    ["Power in the LEDs", (c) => formatEng(c.ledPower, "W")],
  ];

  return (
    <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="led-vs" className="text-xs text-muted mb-1 block">Supply voltage (V)</label>
          <input id="led-vs" className={`${field} font-mono`} inputMode="decimal" autoComplete="off" value={supply} onChange={(e) => setSupply(e.target.value)} />
        </div>
        <div className="min-w-0">
          <label htmlFor="led-color" className="text-xs text-muted mb-1 block">LED color (sets a typical Vf)</label>
          <select
            id="led-color"
            className={field}
            value={preset}
            onChange={(e) => {
              setPreset(e.target.value);
              const p = LED_PRESETS.find((x) => x.id === e.target.value);
              if (p) setVf(p.vf.toFixed(1));
            }}
          >
            {LED_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}: {p.vf.toFixed(1)} V
              </option>
            ))}
            <option value="custom">Custom (from datasheet)</option>
          </select>
        </div>
        <div className="min-w-0">
          <label htmlFor="led-vf" className="text-xs text-muted mb-1 block">LED forward voltage, Vf (V)</label>
          <input
            id="led-vf"
            className={`${field} font-mono`}
            inputMode="decimal"
            autoComplete="off"
            value={vf}
            onChange={(e) => {
              setVf(e.target.value);
              setPreset("custom");
            }}
          />
          <p className="mt-1 text-xs text-muted">
            {presetInfo ? `Typical ${presetInfo.label.toLowerCase()} range: ${presetInfo.range}. ` : ""}Check the datasheet.
          </p>
        </div>
        <div className="min-w-0">
          <label htmlFor="led-ma" className="text-xs text-muted mb-1 block">LED current (mA)</label>
          <input id="led-ma" className={`${field} font-mono`} inputMode="decimal" autoComplete="off" value={ma} onChange={(e) => setMa(e.target.value)} />
        </div>
        <div className="min-w-0">
          <label htmlFor="led-n" className="text-xs text-muted mb-1 block">LEDs in series (per string)</label>
          <input id="led-n" className={`${field} font-mono`} inputMode="numeric" autoComplete="off" value={count} onChange={(e) => setCount(e.target.value)} />
        </div>
        <div className="min-w-0">
          <label htmlFor="led-strings" className="text-xs text-muted mb-1 block">Parallel strings (optional)</label>
          <input id="led-strings" className={`${field} font-mono`} inputMode="numeric" autoComplete="off" value={strings} onChange={(e) => setStrings(e.target.value)} />
        </div>
      </div>

      <div className="mt-5 rounded-md border border-border bg-surface p-4" aria-live="polite">
        {!r ? (
          <p className="text-sm text-muted">Fill in every box to see the resistor.</p>
        ) : !r.ok && r.reason === "invalid" ? (
          <p className="text-sm text-muted">
            Use positive numbers (a decimal point is fine), and whole numbers of at least 1 for the LED and string counts.
          </p>
        ) : !r.ok ? (
          <div className="text-sm leading-6">
            <p className="font-semibold text-foreground">The supply is too low for this string.</p>
            <p className="mt-1 text-muted">
              {inputs.count} × {inputs.vf} V = {r.stringVolts} V of LED forward voltage, which is at or above the {inputs.supply} V
              supply, so there is nothing left for a resistor and the LEDs won&apos;t reach their current. Use fewer LEDs per
              string (split them into parallel strings, each with its own resistor) or a higher supply voltage.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-xs text-muted">Exact resistance</span>
              <span className="font-mono text-2xl font-semibold text-foreground">{formatEng(r.exactOhms, "Ω")}</span>
            </div>
            <p className="mt-1 font-mono text-xs text-muted break-words">
              R = ({inputs.supply} − {inputs.count} × {inputs.vf}) V ÷ {inputs.currentMa} mA = {formatEng(r.drop, "V")} ÷{" "}
              {formatEng(inputs.currentMa / 1000, "A")}
            </p>
            <table className="mt-4 w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted">
                  <th className="py-2 pr-2 font-normal">Nearest value at or above</th>
                  <th className="py-2 px-2 font-normal">E12</th>
                  <th className="py-2 pl-2 font-normal">E24</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, f], i) => (
                  <tr key={label} className="border-b border-border last:border-0">
                    <th scope="row" className="py-2 pr-2 text-left font-normal text-muted">{label}</th>
                    <td className={`py-2 px-2 font-mono whitespace-nowrap ${i === 0 ? "font-semibold text-foreground" : ""}`}>{f(r.e12)}</td>
                    <td className={`py-2 pl-2 font-mono whitespace-nowrap ${i === 0 ? "font-semibold text-foreground" : ""}`}>{f(r.e24)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
              <div>
                <dt className="text-xs text-muted">Efficiency (LED share of supply power)</dt>
                <dd className="font-mono text-lg font-semibold text-foreground">{pct(r.efficiency)}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">
                  Total supply current{inputs.strings > 1 ? `, ${inputs.strings} strings (E12)` : " (E12)"}
                </dt>
                <dd className="font-mono text-lg font-semibold text-foreground">{formatEng(r.supplyCurrentE12, "A")}</dd>
              </div>
            </dl>
            {inputs.strings > 1 && (
              <p className="mt-3 text-xs text-muted leading-5">
                Fit one resistor of this value to each of the {inputs.strings} strings. Don&apos;t share one resistor between
                parallel strings: small Vf differences make one string hog the current.
              </p>
            )}
            {r.lowHeadroom && (
              <p className="mt-3 text-xs leading-5 text-foreground">
                Only {pct(r.drop / inputs.supply)} of the supply is left for the resistor, so the current will swing a lot with
                normal Vf and supply variation. Use one fewer LED per string, a higher supply or a constant-current driver.
              </p>
            )}
            {r.e12.rating === null && (
              <p className="mt-3 text-xs leading-5 text-foreground">
                The resistor would burn more than 1 W, so no rating up to 2 W gives a {POWER_MARGIN}× margin. A resistor is a poor
                fit at this power: use more LEDs in series to use up the voltage, or a constant-current LED driver.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
