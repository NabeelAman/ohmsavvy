// Resistor color code math (IEC 60062 band colors). Pure functions, no imports, so
// automation/check-tools-math.mjs can load this file directly with Node's type stripping.

export type BandCount = 4 | 5 | 6;

export type ColorName =
  | "black"
  | "brown"
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "blue"
  | "violet"
  | "grey"
  | "white"
  | "gold"
  | "silver"
  | "none";

export type ColorInfo = {
  name: ColorName;
  label: string;
  /** Swatch fill (CSS color) and a text color that stays readable on it. */
  hex: string;
  ink: string;
  digit?: number;
  /** Power-of-ten exponent when used as the multiplier band. */
  exponent?: number;
  /** Tolerance in percent (±). */
  tolerance?: number;
  /** Temperature coefficient in ppm/K (6-band resistors only). */
  tempco?: number;
};

// Tolerance letters follow IEC 60062:2016. Older charts list grey as ±0.05% and leave
// orange/yellow out; the page says so next to the calculator.
export const COLORS: ColorInfo[] = [
  { name: "black", label: "Black", hex: "#1a1a1a", ink: "#ffffff", digit: 0, exponent: 0, tempco: 250 },
  { name: "brown", label: "Brown", hex: "#7b4a24", ink: "#ffffff", digit: 1, exponent: 1, tolerance: 1, tempco: 100 },
  { name: "red", label: "Red", hex: "#d32f2f", ink: "#ffffff", digit: 2, exponent: 2, tolerance: 2, tempco: 50 },
  { name: "orange", label: "Orange", hex: "#f57c00", ink: "#1a1a1a", digit: 3, exponent: 3, tolerance: 0.05, tempco: 15 },
  { name: "yellow", label: "Yellow", hex: "#fbc02d", ink: "#1a1a1a", digit: 4, exponent: 4, tolerance: 0.02, tempco: 25 },
  { name: "green", label: "Green", hex: "#388e3c", ink: "#ffffff", digit: 5, exponent: 5, tolerance: 0.5, tempco: 20 },
  { name: "blue", label: "Blue", hex: "#1976d2", ink: "#ffffff", digit: 6, exponent: 6, tolerance: 0.25, tempco: 10 },
  { name: "violet", label: "Violet", hex: "#7b1fa2", ink: "#ffffff", digit: 7, exponent: 7, tolerance: 0.1, tempco: 5 },
  { name: "grey", label: "Gray", hex: "#8a8a8a", ink: "#1a1a1a", digit: 8, exponent: 8, tolerance: 0.01, tempco: 1 },
  { name: "white", label: "White", hex: "#f5f5f5", ink: "#1a1a1a", digit: 9, exponent: 9 },
  { name: "gold", label: "Gold", hex: "#c9a227", ink: "#1a1a1a", exponent: -1, tolerance: 5 },
  { name: "silver", label: "Silver", hex: "#b8b8b8", ink: "#1a1a1a", exponent: -2, tolerance: 10 },
  { name: "none", label: "None", hex: "transparent", ink: "currentColor", tolerance: 20 },
];

export const colorByName = (name: ColorName): ColorInfo => COLORS.find((c) => c.name === name)!;

export const DIGIT_COLORS = COLORS.filter((c) => c.digit !== undefined);
export const MULTIPLIER_COLORS = COLORS.filter((c) => c.exponent !== undefined);
export const TEMPCO_COLORS = COLORS.filter((c) => c.tempco !== undefined);
/** "None" (±20%) only exists on 4-band resistors. */
export const toleranceColors = (bands: BandCount) =>
  COLORS.filter((c) => c.tolerance !== undefined && (bands === 4 || c.name !== "none"));

/** Number of significant-digit bands for a band count. */
export const digitBands = (bands: BandCount) => (bands === 4 ? 2 : 3);

/** Removes floating-point dust such as 4.7000000000000002. */
const clean = (x: number) => Number(x.toPrecision(12));

export type Decoded = {
  ohms: number;
  tolerance: number;
  tempco?: number;
  min: number;
  max: number;
};

/** Decodes bands listed left to right: digits, multiplier, tolerance, then (6-band) tempco. */
export function decodeBands(colors: ColorName[]): Decoded {
  const n = colors.length;
  if (n !== 4 && n !== 5 && n !== 6) throw new Error(`Expected 4, 5 or 6 bands, got ${n}`);
  const d = digitBands(n as BandCount);
  let sig = 0;
  for (let i = 0; i < d; i++) {
    const c = colorByName(colors[i]);
    if (c.digit === undefined) throw new Error(`${c.label} is not a digit band`);
    sig = sig * 10 + c.digit;
  }
  const mult = colorByName(colors[d]);
  if (mult.exponent === undefined) throw new Error(`${mult.label} is not a multiplier band`);
  const tol = colorByName(colors[d + 1]);
  if (tol.tolerance === undefined) throw new Error(`${tol.label} is not a tolerance band`);
  if (tol.name === "none" && n !== 4) throw new Error("Only 4-band resistors can have no tolerance band");
  const ohms = clean(sig * 10 ** mult.exponent);
  const result: Decoded = {
    ohms,
    tolerance: tol.tolerance,
    min: clean(ohms * (1 - tol.tolerance / 100)),
    max: clean(ohms * (1 + tol.tolerance / 100)),
  };
  if (n === 6) {
    const tc = colorByName(colors[5]);
    if (tc.tempco === undefined) throw new Error(`${tc.label} is not a temperature-coefficient band`);
    result.tempco = tc.tempco;
  }
  return result;
}

const PREFIXES: [number, string][] = [
  [1e9, "G"],
  [1e6, "M"],
  [1e3, "k"],
  [1, ""],
];

/** 4700 -> "4.7 kΩ", 0.47 -> "0.47 Ω", 1e6 -> "1 MΩ". */
export function formatOhms(ohms: number): string {
  if (!Number.isFinite(ohms)) return "—";
  for (const [p, s] of PREFIXES) {
    if (Math.abs(ohms) >= p) return `${clean(ohms / p)} ${s}Ω`;
  }
  return `${clean(ohms)} Ω`;
}

/** Parses "4.7k", "4k7", "47 kΩ", "1M", "2R2", "0.47", "220 ohm". Returns ohms or null. */
export function parseOhms(input: string): number | null {
  let s = input.trim().replace(/\s+/g, "").replace(/ohms?|Ω/gi, "");
  if (!s) return null;
  // RKM code: 4k7, 2R2, 1M5.
  const rkm = s.match(/^(\d+)([RrKkMmGg])(\d+)$/);
  if (rkm) s = `${rkm[1]}.${rkm[3]}${rkm[2].toLowerCase() === "r" ? "" : rkm[2]}`;
  const m = s.match(/^(\d+(?:\.\d+)?|\.\d+)([kKmMgGrR]?)$/);
  if (!m) return null;
  const base = parseFloat(m[1]);
  const unit = m[2];
  // Lowercase m means milli in SI, but nobody buys milliohm color-coded resistors:
  // treat m/M as mega, the convention every resistor marking uses.
  const mult = unit === "" || /r/i.test(unit) ? 1 : /k/i.test(unit) ? 1e3 : /m/i.test(unit) ? 1e6 : 1e9;
  const ohms = clean(base * mult);
  return ohms > 0 ? ohms : null;
}

export type Encoded = {
  colors: ColorName[];
  /** The value those bands actually show (may be rounded from the request). */
  ohms: number;
  exact: boolean;
};

/**
 * Value -> digit + multiplier bands (tolerance/tempco bands are chosen separately).
 * Rounds to the available significant digits and reports whether that was exact.
 * Returns null when the value is outside what a multiplier band can express.
 */
export function encodeValue(ohms: number, bands: BandCount): Encoded | null {
  if (!(ohms > 0) || !Number.isFinite(ohms)) return null;
  const d = digitBands(bands);
  let exp = Math.floor(Math.log10(ohms)) - (d - 1);
  let sig = Math.round(clean(ohms / 10 ** exp));
  if (sig >= 10 ** d) {
    sig = Math.round(sig / 10);
    exp += 1;
  }
  // Silver (×0.01) is the smallest multiplier and white (×10^9) the largest.
  if (exp < -2 || exp > 9) return null;
  const digits = String(sig).split("").map(Number);
  const digitColors = digits.map((x) => DIGIT_COLORS.find((c) => c.digit === x)!.name);
  const multColor = MULTIPLIER_COLORS.find((c) => c.exponent === exp)!.name;
  const shown = clean(sig * 10 ** exp);
  return { colors: [...digitColors, multColor], ohms: shown, exact: Math.abs(shown - ohms) / ohms < 1e-9 };
}

// E-series preferred numbers (IEC 60063), one decade, as 2- or 3-digit mantissas.
export const E_SERIES: Record<"E6" | "E12" | "E24" | "E96", number[]> = {
  E6: [10, 15, 22, 33, 47, 68],
  E12: [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82],
  E24: [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91],
  E96: [
    100, 102, 105, 107, 110, 113, 115, 118, 121, 124, 127, 130, 133, 137, 140, 143, 147, 150, 154, 158, 162, 165,
    169, 174, 178, 182, 187, 191, 196, 200, 205, 210, 215, 221, 226, 232, 237, 243, 249, 255, 261, 267, 274, 280,
    287, 294, 301, 309, 316, 324, 332, 340, 348, 357, 365, 374, 383, 392, 402, 412, 422, 432, 442, 453, 464, 475,
    487, 499, 511, 523, 536, 549, 562, 576, 590, 604, 619, 634, 649, 665, 681, 698, 715, 732, 750, 768, 787, 806,
    825, 845, 866, 887, 909, 931, 953, 976,
  ],
};
export type ESeries = keyof typeof E_SERIES;

/** Nearest preferred value in a series (searches the decade below and above too). */
export function nearestE(ohms: number, series: ESeries): number {
  const list = E_SERIES[series];
  const scale = list[0]; // 10 or 100: mantissa of 1.0
  const decade = Math.floor(Math.log10(ohms));
  let best = Infinity;
  for (const dec of [decade - 1, decade, decade + 1]) {
    for (const m of [...list, scale * 10]) {
      const v = clean((m / scale) * 10 ** dec);
      if (Math.abs(Math.log(v / ohms)) < Math.abs(Math.log(best / ohms))) best = v;
    }
  }
  return best;
}

/** The smallest series (E6 → E96) that contains this exact value, or null. */
export function seriesOf(ohms: number): ESeries | null {
  for (const s of ["E6", "E12", "E24", "E96"] as ESeries[]) {
    if (Math.abs(nearestE(ohms, s) - ohms) / ohms < 1e-9) return s;
  }
  return null;
}
