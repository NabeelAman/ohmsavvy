// Ohm's law + power: given any two of V, I, R, P, solve the other two. Pure functions, no imports,
// so automation/check-tools-math.mjs can load this file directly with Node's type stripping.

export type Quantity = "V" | "I" | "R" | "P";

export type Solved = { V: number; I: number; R: number; P: number; formulas: Record<Quantity, string> };

/** Solves from exactly two known, positive values. Returns null for any other input. */
export function solve(known: Partial<Record<Quantity, number>>): Solved | null {
  const keys = (Object.keys(known) as Quantity[]).filter((k) => known[k] !== undefined);
  if (keys.length !== 2) return null;
  if (keys.some((k) => !(known[k]! > 0) || !Number.isFinite(known[k]!))) return null;
  const has = (k: Quantity) => keys.includes(k);
  const { V, I, R, P } = known as Record<Quantity, number>;
  const given = (q: Quantity) => `${q} (given)`;

  if (has("V") && has("I"))
    return { V, I, R: V / I, P: V * I, formulas: { V: given("V"), I: given("I"), R: "R = V ÷ I", P: "P = V × I" } };
  if (has("V") && has("R"))
    return { V, R, I: V / R, P: (V * V) / R, formulas: { V: given("V"), R: given("R"), I: "I = V ÷ R", P: "P = V² ÷ R" } };
  if (has("V") && has("P"))
    return { V, P, I: P / V, R: (V * V) / P, formulas: { V: given("V"), P: given("P"), I: "I = P ÷ V", R: "R = V² ÷ P" } };
  if (has("I") && has("R"))
    return { I, R, V: I * R, P: I * I * R, formulas: { I: given("I"), R: given("R"), V: "V = I × R", P: "P = I² × R" } };
  if (has("I") && has("P"))
    return { I, P, V: P / I, R: P / (I * I), formulas: { I: given("I"), P: given("P"), V: "V = P ÷ I", R: "R = P ÷ I²" } };
  // R and P
  return {
    R,
    P,
    V: Math.sqrt(P * R),
    I: Math.sqrt(P / R),
    formulas: { R: given("R"), P: given("P"), V: "V = √(P × R)", I: "I = √(P ÷ R)" },
  };
}

export const UNIT: Record<Quantity, string> = { V: "V", I: "A", R: "Ω", P: "W" };

export const PREFIXES: { label: string; factor: number }[] = [
  { label: "G", factor: 1e9 },
  { label: "M", factor: 1e6 },
  { label: "k", factor: 1e3 },
  { label: "", factor: 1 },
  { label: "m", factor: 1e-3 },
  { label: "µ", factor: 1e-6 },
  { label: "n", factor: 1e-9 },
];

/** 0.0047 A -> "4.7 mA"; 4 significant digits, engineering prefixes. */
export function formatEng(value: number, unit: string): string {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return `0 ${unit}`;
  const abs = Math.abs(value);
  const p = PREFIXES.find((x) => abs >= x.factor * 0.99995) ?? PREFIXES[PREFIXES.length - 1];
  let scaled = Number((value / p.factor).toPrecision(4));
  // Rounding can carry 999.96 up to 1000: step to the next prefix.
  const idx = PREFIXES.indexOf(p);
  if (Math.abs(scaled) >= 1000 && idx > 0) {
    const up = PREFIXES[idx - 1];
    scaled = Number((value / up.factor).toPrecision(4));
    return `${scaled} ${up.label}${unit}`;
  }
  return `${scaled} ${p.label}${unit}`;
}
