// Checks the /tools calculators' math against known values: resistor color codes (decode and
// reverse lookup), E-series tables and Ohm's law/power. Node 22.18+ loads the .ts modules
// directly (type stripping). Run: node automation/check-tools-math.mjs
import {
  decodeBands,
  encodeValue,
  parseOhms,
  formatOhms,
  nearestE,
  seriesOf,
  E_SERIES,
} from "../src/lib/tools/resistor.ts";
import { solve, formatEng } from "../src/lib/tools/ohms-law.ts";

let failures = 0;
let passes = 0;
function eq(label, actual, expected) {
  const ok =
    typeof expected === "number"
      ? Math.abs(actual - expected) <= Math.abs(expected) * 1e-9
      : JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passes++;
  else {
    failures++;
    console.error(`FAIL ${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

// --- Resistor decode ---
const d1 = decodeBands(["brown", "black", "red", "gold"]);
eq("brown-black-red-gold ohms", d1.ohms, 1000);
eq("brown-black-red-gold tolerance", d1.tolerance, 5);
eq("brown-black-red-gold min", d1.min, 950);
eq("brown-black-red-gold max", d1.max, 1050);
eq("yellow-violet-orange-gold", decodeBands(["yellow", "violet", "orange", "gold"]).ohms, 47000);
eq("red-red-brown-gold = 220", decodeBands(["red", "red", "brown", "gold"]).ohms, 220);
eq("brown-black-yellow-silver = 100k", decodeBands(["brown", "black", "yellow", "silver"]).ohms, 100000);
eq("silver tolerance", decodeBands(["brown", "black", "yellow", "silver"]).tolerance, 10);
eq("no band = 20%", decodeBands(["brown", "black", "red", "none"]).tolerance, 20);
eq("yellow-violet-gold-gold = 4.7", decodeBands(["yellow", "violet", "gold", "gold"]).ohms, 4.7);
eq("yellow-violet-silver-gold = 0.47", decodeBands(["yellow", "violet", "silver", "gold"]).ohms, 0.47);
eq("brown-green-green-gold = 1.5M", decodeBands(["brown", "green", "green", "gold"]).ohms, 1.5e6);
// 5-band: brown-black-black-brown-brown = 100 x 10 = 1 kΩ ±1%
const d5 = decodeBands(["brown", "black", "black", "brown", "brown"]);
eq("5-band 1k", d5.ohms, 1000);
eq("5-band 1%", d5.tolerance, 1);
eq("5-band orange-orange-black-black-brown = 330", decodeBands(["orange", "orange", "black", "black", "brown"]).ohms, 330);
eq("5-band yellow-violet-black-red-brown = 47k", decodeBands(["yellow", "violet", "black", "red", "brown"]).ohms, 47000);
eq("5-band brown-black-black-gold-brown = 10", decodeBands(["brown", "black", "black", "gold", "brown"]).ohms, 10);
// 6-band: red-red-black-black-brown-brown = 220 Ω ±1%, 100 ppm/K
const d6 = decodeBands(["red", "red", "black", "black", "brown", "brown"]);
eq("6-band 220", d6.ohms, 220);
eq("6-band tempco", d6.tempco, 100);
eq("6-band red tempco", decodeBands(["red", "red", "black", "black", "brown", "red"]).tempco, 50);
let threw = false;
try {
  decodeBands(["gold", "black", "red", "gold"]);
} catch {
  threw = true;
}
eq("gold as first digit throws", threw, true);

// --- Parse / format ---
eq("parse 4.7k", parseOhms("4.7k"), 4700);
eq("parse 4k7", parseOhms("4k7"), 4700);
eq("parse 2R2", parseOhms("2R2"), 2.2);
eq("parse 47 kΩ", parseOhms("47 kΩ"), 47000);
eq("parse 1M", parseOhms("1M"), 1e6);
eq("parse 220 ohm", parseOhms("220 ohm"), 220);
eq("parse junk", parseOhms("abc"), null);
eq("format 4700", formatOhms(4700), "4.7 kΩ");
eq("format 1e6", formatOhms(1e6), "1 MΩ");
eq("format 0.47", formatOhms(0.47), "0.47 Ω");
eq("format 220", formatOhms(220), "220 Ω");

// --- Reverse lookup ---
eq("encode 1k 4-band", encodeValue(1000, 4)?.colors, ["brown", "black", "red"]);
eq("encode 47k 4-band", encodeValue(47000, 4)?.colors, ["yellow", "violet", "orange"]);
eq("encode 4.7 4-band", encodeValue(4.7, 4)?.colors, ["yellow", "violet", "gold"]);
eq("encode 0.47 4-band", encodeValue(0.47, 4)?.colors, ["yellow", "violet", "silver"]);
eq("encode 10 4-band", encodeValue(10, 4)?.colors, ["brown", "black", "black"]);
eq("encode 1k 5-band", encodeValue(1000, 5)?.colors, ["brown", "black", "black", "brown"]);
eq("encode 4.99k 5-band", encodeValue(4990, 5)?.colors, ["yellow", "white", "white", "brown"]);
eq("encode 4.99k 4-band rounds to 5k", encodeValue(4990, 4)?.ohms, 5000);
eq("encode 4.99k 4-band inexact", encodeValue(4990, 4)?.exact, false);
eq("encode 1k exact", encodeValue(1000, 4)?.exact, true);
eq("encode 0.001 null", encodeValue(0.001, 4), null);
eq("encode 0.47 5-band null", encodeValue(0.47, 5), null);
// Round trip every E24 value across six decades, 4-band and 5-band.
for (const m of E_SERIES.E24) {
  for (let dec = -1; dec <= 5; dec++) {
    const v = Number(((m / 10) * 10 ** dec).toPrecision(12));
    // Silver (x0.01) is the smallest multiplier, so a 5-band code bottoms out at 1.00 ohm.
    for (const bands of dec < 0 ? [4] : [4, 5]) {
      const enc = encodeValue(v, bands);
      const tol = bands === 4 ? "gold" : "brown";
      eq(`round trip ${v} ${bands}-band`, decodeBands([...enc.colors, tol]).ohms, v);
    }
  }
}

// --- E-series ---
eq("E6 has 6", E_SERIES.E6.length, 6);
eq("E12 has 12", E_SERIES.E12.length, 12);
eq("E24 has 24", E_SERIES.E24.length, 24);
eq("E96 has 96", E_SERIES.E96.length, 96);
eq("E96 ascending", E_SERIES.E96.every((x, i, a) => i === 0 || x > a[i - 1]), true);
eq("nearest E12 to 5000", nearestE(5000, "E12"), 4700);
eq("nearest E24 to 5000", nearestE(5000, "E24"), 5100);
eq("nearest E96 to 5000", nearestE(5000, "E96"), 4990);
eq("nearest E12 to 9500", nearestE(9500, "E12"), 10000);
eq("series of 4.7k", seriesOf(4700), "E6");
eq("series of 5.6k", seriesOf(5600), "E12");
eq("series of 5.1k", seriesOf(5100), "E24");
eq("series of 4.99k", seriesOf(4990), "E96");
eq("series of 5k", seriesOf(5000), null);

// --- Ohm's law ---
const a = solve({ V: 12, I: 2 });
eq("12V 2A -> R", a.R, 6);
eq("12V 2A -> P", a.P, 24);
const b = solve({ V: 5, R: 220 });
eq("5V 220R -> I", b.I, 5 / 220);
eq("5V 220R -> P", b.P, 25 / 220);
const c = solve({ V: 120, P: 60 });
eq("120V 60W -> I", c.I, 0.5);
eq("120V 60W -> R", c.R, 240);
const dd = solve({ I: 0.02, R: 150 });
eq("20mA 150R -> V", dd.V, 3);
eq("20mA 150R -> P", dd.P, 0.06);
const e = solve({ I: 10, P: 1200 });
eq("10A 1200W -> V", e.V, 120);
eq("10A 1200W -> R", e.R, 12);
const f = solve({ R: 8, P: 50 });
eq("8R 50W -> V", f.V, 20);
eq("8R 50W -> I", f.I, 2.5);
eq("one input -> null", solve({ V: 5 }), null);
eq("three inputs -> null", solve({ V: 5, I: 1, R: 5 }), null);
eq("zero -> null", solve({ V: 0, I: 1 }), null);
eq("formula shown", b.formulas.P, "P = V² ÷ R");
eq("formatEng 0.0227", formatEng(5 / 220, "A"), "22.73 mA");
eq("formatEng 4700", formatEng(4700, "Ω"), "4.7 kΩ");
eq("formatEng 0.06", formatEng(0.06, "W"), "60 mW");
eq("formatEng 999.96", formatEng(999.96, "V"), "1 kV");
eq("formatEng 1e-6", formatEng(1e-6, "A"), "1 µA");

console.log(`${passes} checks passed, ${failures} failed.`);
if (failures) process.exit(1);
