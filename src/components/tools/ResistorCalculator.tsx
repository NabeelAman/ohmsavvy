"use client";

import { useMemo, useState } from "react";
import {
  colorByName,
  decodeBands,
  digitBands,
  DIGIT_COLORS,
  encodeValue,
  formatOhms,
  MULTIPLIER_COLORS,
  nearestE,
  parseOhms,
  seriesOf,
  TEMPCO_COLORS,
  toleranceColors,
  type BandCount,
  type ColorInfo,
  type ColorName,
} from "@/lib/tools/resistor";

const DEFAULTS: Record<BandCount, ColorName[]> = {
  4: ["brown", "black", "red", "gold"],
  5: ["brown", "black", "black", "brown", "brown"],
  6: ["brown", "black", "black", "brown", "brown", "brown"],
};

function bandRoles(bands: BandCount): { label: string; options: ColorInfo[] }[] {
  const d = digitBands(bands);
  const roles = Array.from({ length: d }, (_, i) => ({ label: `Digit ${i + 1}`, options: DIGIT_COLORS }));
  roles.push({ label: "Multiplier", options: MULTIPLIER_COLORS });
  roles.push({ label: "Tolerance", options: toleranceColors(bands) });
  if (bands === 6) roles.push({ label: "Tempco", options: TEMPCO_COLORS });
  return roles;
}

function optionText(c: ColorInfo, role: string): string {
  if (role.startsWith("Digit")) return `${c.label} (${c.digit})`;
  if (role === "Multiplier") return `${c.label} (×${formatOhms(10 ** c.exponent!).replace(" Ω", "").replace(" ", "")})`;
  if (role === "Tolerance") return `${c.label} (±${c.tolerance}%)`;
  return `${c.label} (${c.tempco} ppm/K)`;
}

/** Side view of a through-hole resistor with its bands painted on. */
export function ResistorDrawing({ colors, label }: { colors: ColorName[]; label: string }) {
  const n = colors.length;
  // Tolerance (and tempco) bands sit apart on the right, as on a real part.
  const lead = n - (n === 6 ? 2 : 1);
  const xs = colors.map((_, i) => (i < lead ? 92 + i * 26 : 92 + lead * 26 + 22 + (i - lead) * 26));
  return (
    <svg viewBox="0 0 360 90" className="w-full h-auto max-w-md mx-auto" role="img" aria-label={label}>
      <line x1="0" y1="45" x2="360" y2="45" stroke="#9a9a9a" strokeWidth="4" strokeLinecap="round" />
      <rect x="60" y="18" width="240" height="54" rx="22" fill="#e8d2a6" stroke="#b89a64" strokeWidth="1.5" />
      {colors.map((c, i) => {
        const info = colorByName(c);
        if (c === "none") return null;
        return (
          <rect
            key={i}
            x={xs[i]}
            y="18"
            width="14"
            height="54"
            fill={info.hex}
            stroke={c === "white" ? "#bbb" : "none"}
          />
        );
      })}
    </svg>
  );
}

const field =
  "w-full rounded-md border border-border bg-surface px-2 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent";

export function ResistorCalculator() {
  const [bands, setBands] = useState<BandCount>(4);
  const [colors, setColors] = useState<ColorName[]>(DEFAULTS[4]);

  const roles = bandRoles(bands);
  const result = useMemo(() => {
    try {
      return decodeBands(colors);
    } catch {
      return null;
    }
  }, [colors]);
  const series = result ? seriesOf(result.ohms) : null;

  const changeBands = (b: BandCount) => {
    setBands(b);
    setColors(DEFAULTS[b]);
  };

  return (
    <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4 sm:p-6">
      <fieldset>
        <legend className="font-display text-xs uppercase tracking-wide text-accent mb-3">Number of bands</legend>
        <div className="flex gap-2">
          {([4, 5, 6] as BandCount[]).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => changeBands(b)}
              aria-pressed={bands === b}
              className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
                bands === b ? "border-accent bg-accent text-accent-foreground" : "border-border bg-surface hover:border-accent"
              }`}
            >
              {b}-band
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <ResistorDrawing
          colors={colors}
          label={`Resistor with bands ${colors.map((c) => colorByName(c).label).join(", ")}`}
        />
      </div>

      <div className={`mt-5 grid gap-3 grid-cols-2 ${bands === 4 ? "sm:grid-cols-4" : bands === 5 ? "sm:grid-cols-5" : "sm:grid-cols-6"}`}>
        {roles.map((role, i) => {
          const current = colorByName(colors[i]);
          return (
            <label key={`${bands}-${i}`} className="block min-w-0">
              <span className="flex items-center gap-1.5 text-xs text-muted mb-1">
                <span
                  aria-hidden="true"
                  className="inline-block h-3 w-3 shrink-0 rounded-sm border border-border"
                  style={{ background: current.name === "none" ? "transparent" : current.hex }}
                />
                Band {i + 1}: {role.label}
              </span>
              <select
                className={field}
                value={colors[i]}
                onChange={(e) => {
                  const next = [...colors];
                  next[i] = e.target.value as ColorName;
                  setColors(next);
                }}
              >
                {role.options.map((c) => (
                  <option key={c.name} value={c.name}>
                    {optionText(c, role.label)}
                  </option>
                ))}
              </select>
            </label>
          );
        })}
      </div>

      <div className="mt-6 rounded-md border border-border bg-surface p-4" aria-live="polite">
        {result ? (
          <>
            <p className="text-sm text-muted">Resistance</p>
            <p className="font-mono text-3xl font-semibold text-foreground">
              {formatOhms(result.ohms)} <span className="text-xl">±{result.tolerance}%</span>
            </p>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <div className="flex justify-between gap-3 sm:block">
                <dt className="text-muted inline">Allowed range: </dt>
                <dd className="font-mono inline">
                  {formatOhms(result.min)} to {formatOhms(result.max)}
                </dd>
              </div>
              {result.tempco !== undefined && (
                <div className="flex justify-between gap-3 sm:block">
                  <dt className="text-muted inline">Temp. coefficient: </dt>
                  <dd className="font-mono inline">{result.tempco} ppm/K</dd>
                </div>
              )}
              <div className="flex justify-between gap-3 sm:block">
                <dt className="text-muted inline">E-series: </dt>
                <dd className="inline">
                  {series ? `standard ${series} value` : `not a standard value (nearest E24: ${formatOhms(nearestE(result.ohms, "E24"))})`}
                </dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="text-sm text-muted">That band combination isn&apos;t a valid code.</p>
        )}
      </div>
    </div>
  );
}

export function ResistorReverseLookup() {
  const [input, setInput] = useState("4.7k");
  const [bands, setBands] = useState<BandCount>(4);
  const [tol, setTol] = useState<ColorName>("gold");
  const [tempco, setTempco] = useState<ColorName>("brown");

  const ohms = parseOhms(input);
  const enc = ohms ? encodeValue(ohms, bands) : null;
  const tolOptions = toleranceColors(bands);
  const tolValue = tolOptions.some((c) => c.name === tol) ? tol : "brown";
  const colors: ColorName[] | null = enc ? [...enc.colors, tolValue, ...(bands === 6 ? [tempco] : [])] : null;
  const series = ohms ? seriesOf(ohms) : null;

  return (
    <div className="rounded-lg border border-border bg-surface-raised shadow-sm p-4 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr_1fr]">
        <label className="block">
          <span className="text-xs text-muted mb-1 block">Resistance (e.g. 220, 4.7k, 4k7, 1M)</span>
          <input
            className={`${field} font-mono`}
            value={input}
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setInput(e.target.value)}
          />
        </label>
        <label className="block">
          <span className="text-xs text-muted mb-1 block">Bands</span>
          <select className={field} value={bands} onChange={(e) => setBands(Number(e.target.value) as BandCount)}>
            <option value={4}>4-band (2 digits)</option>
            <option value={5}>5-band (3 digits)</option>
            <option value={6}>6-band (3 digits + tempco)</option>
          </select>
        </label>
        <label className="block">
          <span className="text-xs text-muted mb-1 block">Tolerance</span>
          <select className={field} value={tolValue} onChange={(e) => setTol(e.target.value as ColorName)}>
            {tolOptions.map((c) => (
              <option key={c.name} value={c.name}>
                ±{c.tolerance}% ({c.label})
              </option>
            ))}
          </select>
        </label>
        {bands === 6 && (
          <label className="block sm:col-start-3">
            <span className="text-xs text-muted mb-1 block">Temp. coefficient</span>
            <select className={field} value={tempco} onChange={(e) => setTempco(e.target.value as ColorName)}>
              {TEMPCO_COLORS.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.tempco} ppm/K ({c.label})
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="mt-5 rounded-md border border-border bg-surface p-4" aria-live="polite">
        {!ohms ? (
          <p className="text-sm text-muted">Type a resistance such as 330, 4.7k or 2M2.</p>
        ) : !enc || !colors ? (
          <p className="text-sm text-muted">
            {formatOhms(ohms)} is outside what a {bands}-band code can show (smallest multiplier ×0.01, largest
            ×1,000,000,000).
          </p>
        ) : (
          <>
            <ResistorDrawing
              colors={colors}
              label={`Color bands for ${formatOhms(enc.ohms)}: ${colors.map((c) => colorByName(c).label).join(", ")}`}
            />
            <ol className="mt-4 flex flex-wrap gap-2 text-sm">
              {colors.map((c, i) => {
                const info = colorByName(c);
                return (
                  <li key={i} className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 rounded-sm border border-border"
                      style={{ background: info.hex }}
                    />
                    {info.label}
                  </li>
                );
              })}
            </ol>
            {!enc.exact && (
              <p className="mt-3 text-sm text-muted">
                {formatOhms(ohms)} needs more digits than a {bands}-band code has, so these bands show{" "}
                <span className="font-mono text-foreground">{formatOhms(enc.ohms)}</span>.
              </p>
            )}
            <p className="mt-3 text-sm text-muted">
              {series
                ? `${formatOhms(ohms)} is a standard ${series} value, so it's easy to buy.`
                : `${formatOhms(ohms)} isn't a standard E-series value. Nearest stock values: ${formatOhms(nearestE(ohms, "E12"))} (E12), ${formatOhms(nearestE(ohms, "E24"))} (E24), ${formatOhms(nearestE(ohms, "E96"))} (E96).`}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
