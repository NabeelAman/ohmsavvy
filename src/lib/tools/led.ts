// LED series-resistor math for /tools/led-resistor-calculator. Pure functions, checked by
// automation/check-tools-math.mjs. Standard circuit theory: the resistor drops whatever voltage the
// LED string doesn't, so R = (Vs − n × Vf) ÷ I.
// The two series this tool needs are repeated here (IEC 60063) rather than imported from ./resistor, so Node's
// type stripping can load this file in the math check without ".ts" import extensions the app's tsconfig rejects.
export const E_SERIES = {
  E12: [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82],
  E24: [10, 11, 12, 13, 15, 16, 18, 20, 22, 24, 27, 30, 33, 36, 39, 43, 47, 51, 56, 62, 68, 75, 82, 91],
};
export type ESeries = keyof typeof E_SERIES;

/** Common resistor power ratings, in watts (1/8, 1/4, 1/2, 1, 2 W). */
export const WATTAGES = [0.125, 0.25, 0.5, 1, 2] as const;
export const WATTAGE_LABEL: Record<number, string> = { 0.125: "1/8 W", 0.25: "1/4 W", 0.5: "1/2 W", 1: "1 W", 2: "2 W" };

/** Rated power must be at least this multiple of the power actually dissipated. */
export const POWER_MARGIN = 2;

const clean = (x: number) => Number(x.toPrecision(12));

/** Smallest value in the series that is at or above `ohms` (rounding up keeps the current at or below target). */
export function nextEUp(ohms: number, series: ESeries): number {
  const list = E_SERIES[series];
  const scale = list[0];
  const target = clean(ohms);
  const decade = Math.floor(Math.log10(target));
  let best = Infinity;
  for (const dec of [decade - 1, decade, decade + 1]) {
    for (const m of [...list, scale * 10]) {
      const v = clean((m / scale) * 10 ** dec);
      if (v >= target * (1 - 1e-9) && v < best) best = v;
    }
  }
  return best;
}

/** Smallest standard rating with at least POWER_MARGIN × the dissipated power, or null if over 2 W. */
export function recommendWattage(watts: number): number | null {
  return WATTAGES.find((w) => w >= watts * POWER_MARGIN * (1 - 1e-9)) ?? null;
}

export type LedChoice = {
  series: ESeries;
  ohms: number;
  /** Current per string with this resistor, in amps. */
  current: number;
  /** Power dissipated in the resistor, in watts. */
  resistorPower: number;
  /** Recommended rating in watts, or null when over 2 W. */
  rating: number | null;
  /** Power in the LEDs of one string, in watts. */
  ledPower: number;
};

export type LedResult =
  | {
      ok: true;
      /** Voltage left across the resistor. */
      drop: number;
      exactOhms: number;
      exactPower: number;
      e12: LedChoice;
      e24: LedChoice;
      /** LED power ÷ total power drawn: n × Vf ÷ Vs. */
      efficiency: number;
      /** Total supply current for all parallel strings, using the E12 resistor. */
      supplyCurrentE12: number;
      /** True when the resistor gets under 15% of the supply, so current swings with Vf and supply changes. */
      lowHeadroom: boolean;
    }
  | { ok: false; reason: "invalid" | "no-headroom"; stringVolts?: number };

export function ledResistor({
  supply,
  vf,
  currentMa,
  count,
  strings = 1,
}: {
  supply: number;
  vf: number;
  currentMa: number;
  count: number;
  strings?: number;
}): LedResult {
  const valid =
    [supply, vf, currentMa].every((x) => Number.isFinite(x) && x > 0) &&
    Number.isInteger(count) &&
    count >= 1 &&
    Number.isInteger(strings) &&
    strings >= 1;
  if (!valid) return { ok: false, reason: "invalid" };
  const stringVolts = clean(count * vf);
  if (stringVolts >= supply) return { ok: false, reason: "no-headroom", stringVolts };
  const drop = clean(supply - stringVolts);
  const amps = currentMa / 1000;
  const exactOhms = clean(drop / amps);
  const choose = (series: ESeries): LedChoice => {
    const ohms = nextEUp(exactOhms, series);
    const current = drop / ohms;
    const resistorPower = (drop * drop) / ohms;
    return { series, ohms, current, resistorPower, rating: recommendWattage(resistorPower), ledPower: stringVolts * current };
  };
  const e12 = choose("E12");
  return {
    ok: true,
    drop,
    exactOhms,
    exactPower: drop * amps,
    e12,
    e24: choose("E24"),
    efficiency: stringVolts / supply,
    supplyCurrentE12: e12.current * strings,
    lowHeadroom: drop / supply < 0.15,
  };
}
