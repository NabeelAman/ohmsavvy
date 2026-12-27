import type { Pick } from "@/components/ReviewArticle";

// Multimeters verified for the use-case "Top 10" guides but not shown on the
// curated /multimeters/best-multimeters roundup. Same rules as every Pick: specs
// per the maker or the official Amazon listing (see each "Specs per" comment),
// photo checked against the exact ASIN, Amazon-buyable when added, rating 4.7
// or lower unless the owner has hands-on tested it. Looked up through
// src/lib/catalog.ts, so guides, cards and product strips find these by name.
export const multimeterCatalogPicks: Pick[] = [
  {
    badge: "Best for Low Resistance",
    // Specs per fluke.com (Fluke 289 page), the 289 datasheet and the 287/289 Users Manual spec tables. Photo: none. Re-checked 2026-12-26 with a real browser: fluke.com's gallery still has no bare-289 hero shot — the og:image is the 289 with a laptop running Fluke Connect software, and the only other 289-labeled gallery photo pairs it side-by-side with a Fluke 287 (not a clean single-unit shot); the other gallery photos (kit combos) also include extra accessories. Re-checked again 2026-12-27: fluke-direct.com (authorized reseller) hosts a "289-datasheet.pdf" with a clean bare-289-with-probe photo (no 287, no kit extras) — unlike the Fluke 787B/789 datasheet (used for the 787B Pick), this specific PDF's embedded image is low-resolution right at the model badge; zoomed in at 150%+ it reads "FLUKE 28_" with the final digit genuinely illegible (JPEG compression artifacting, not a deliberate blur). A promising lead, not yet confirmable — worth another look if better PDF-image-extraction tooling is available (poppler/pdfimages aren't installed in this environment). Still no verified maker photo; the Amazon listing photo was removed under the Associates image rules, so cards show the placeholder. Amazon-buyable 2026-10-24.
    name: "Fluke 289",
    verifiedAt: "2026-10-24",
    image: "",
    rating: 4.7,
    bottomLine: "The only handheld here with a 50 Ω range at 1 mΩ resolution, plus 0.01 µA current resolution and on-screen trend logging.",
    verdict:
      "The Fluke 289 is a 50,000-count True RMS logging meter rated CAT IV 600V / CAT III 1000V. Its two-terminal 50 Ω range resolves 1 mΩ using a 10 mA test current, and relative mode removes test-lead resistance, so you can check shunts, contacts and PCB traces without a separate milliohm meter. The 500 µA range resolves 0.01 µA with a published burden of about 102 µV per µA. TrendCapture graphs logged readings on the meter itself, and LoZ and a low-pass filter cover electrical work too. The catch is the price, roughly three times a good hobby meter.",
    specs: [
      { label: "Accuracy", value: "True RMS, 0.025% basic DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Low-ohm, µA and logged electronics work" },
    ],
    pros: ["50 Ω range with 1 mΩ resolution and REL lead zeroing", "500 µA range with 0.01 µA resolution and published burden voltage", "Logs and graphs readings on screen (TrendCapture)"],
    cons: ["Expensive, and sold here by a third-party seller", "Two-terminal low-ohm range, not true 4-wire Kelvin"],
    ctaHref: "https://www.amazon.com/dp/B0012B51HI?tag=ohmsavvy-20",
  },
  {
    badge: "Best Logging Meter for Electronics",
    // Specs per fluke.com (Fluke 287 page), the 287 datasheet and the 287/289 Users Manual. The Amazon listing's "Category I/II" wording conflicts with Fluke's CAT IV 600V / CAT III 1000V; we use Fluke. Photo: maker image from https://media.fluke.com/36140af3-0368-4c8c-9ca6-b108002ecf74_original__size.jpg, shows "FLUKE 287 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-24.
    name: "Fluke 287",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/36140af3-0368-4c8c-9ca6-b108002ecf74_original__size.jpg",
    rating: 4.6,
    bottomLine: "Fluke's electronics logging meter: 50,000 counts, 0.01 µA resolution and graphs on the meter, without the 289's industrial extras.",
    verdict:
      "The 287 shares the 289's 50,000-count display, 500 µA range with 0.01 µA resolution, 100 mF capacitance and TrendCapture logging, and it carries the same CAT IV 600V / CAT III 1000V rating. It drops the 289's 50 Ω low-ohm range, LoZ and low-pass filter, so its finest resistance resolution is 0.01 Ω on the 500 Ω range (with relative mode to zero the leads). For bench electronics, sleep-current checks and logging a drifting supply overnight, it does the job for less than the 289.",
    specs: [
      { label: "Accuracy", value: "True RMS, 0.025% basic DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Electronics design, µA and logging" },
    ],
    pros: ["0.01 µA resolution on the 500 µA range", "On-screen trend logging with real-time clock", "Limited lifetime warranty"],
    cons: ["No 50 Ω low-ohm range (that's the 289)", "Third-party seller and an Amazon listing with wrong CAT wording"],
    ctaHref: "https://www.amazon.com/dp/B0015PMU8E?tag=ohmsavvy-20",
  },
  {
    badge: "Best Brymen for Electronics",
    // Specs per the Brymen BM786 user manual (hosted by EEVblog, linked from eevblog.store). brymen.com has no BM786 page; this is the EEVblog-exclusive model. Photo: official eevblog.store product image, verified by eye 2026-12-26 (real-browser retry past the earlier HTTP 403: front-on shot clearly printed "BRYMEN BM786 AC+DC True RMS DMM / EEVBlog", matching the exact Pick).
    name: "EEVblog Brymen BM786",
    verifiedAt: "2026-10-24",
    image: "https://eevblog.store/cdn/shop/files/BM786-Front-Straight-Full2-1061x2048.jpg",
    rating: 4.6,
    bottomLine: "A 60,000-count Brymen with 0.01 µA and 0.01 Ω resolution and CAT IV 600V, for about a third of a Fluke 287.",
    verdict:
      "The BM786 is a Brymen meter made for the EEVblog: AC+DC True RMS, 60,000 counts, CAT III 1000V / CAT IV 600V, and 0.03% best DC voltage accuracy. Its 600.00 µA range resolves 0.01 µA at ±(0.075%+20 digits), and its 600.00 Ω range resolves 0.01 Ω. Brymen publishes a burden of 0.2 mV per µA, twice the BM235's, so in very low-voltage circuits it drops more voltage than you may expect. The BeepLit continuity responds in under 100 µs. It has no logging or PC link, but for hands-on bench work and PCB repair it's a strong all-rounder.",
    specs: [
      { label: "Accuracy", value: "AC+DC True RMS, 0.03% DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Bench electronics and PCB repair" },
    ],
    pros: ["0.01 µA and 0.01 Ω resolution at 60,000 counts", "Fast latching BeepLit continuity (<100 µs)", "Relative zero, Max/Min/Avg and crest capture"],
    cons: ["0.2 mV/µA burden is higher than the BM235's", "No data logging or PC connection"],
    ctaHref: "https://www.amazon.com/dp/B08N61LF4Z?tag=ohmsavvy-20",
    unavailable: {
      note: "Amazon lists the EEVblog Brymen BM786 as currently unavailable (checked 2026-11-28). The Fluke 87V is the in-stock alternative for high-resolution electronics and CAT IV work.",
      alternative: "Fluke 87V",
    },
  },
  {
    badge: "Best Budget Meter for Electronics",
    // Specs per meters.uni-trend.com (UT61+ series page) and the UT61B+/D+/E+ user manual. Photo: maker image from https://meters.uni-trend.com/wp-content/uploads/2022/04/UT61E_1.jpg, shows "UNI-T UT61E+". Amazon-buyable 2026-10-24.
    name: "UNI-T UT61E+",
    verifiedAt: "2026-10-24",
    image: "https://meters.uni-trend.com/wp-content/uploads/2022/04/UT61E_1.jpg",
    rating: 4.5,
    bottomLine: "A budget 22,000-count True RMS meter with 0.01 µA and 0.01 Ω resolution, REL mode and a USB link.",
    verdict:
      "The UT61E+ is UNI-T's 22,000-count version of the UT61+ series: True RMS, CAT III 1000V / CAT IV 600V, with a 220.00 µA range at 0.01 µA resolution and a 220.00 Ω range at 0.01 Ω (±0.5% + 10 digits). REL mode subtracts lead resistance, which UNI-T's manual tells you to do for low-ohm readings. It also adds capacitance to 220 mF, frequency to 220 MHz, hFE, NCV and a USB cable for PC readout. It has no temperature function (that's the UT61D+), and UNI-T doesn't publish its burden voltage.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.05%+5) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Arduino, hobby electronics, PCB repair" },
    ],
    pros: ["0.01 µA and 0.01 Ω resolution at a budget price", "REL mode to zero test-lead resistance", "USB PC link, capacitance to 220 mF, frequency to 220 MHz"],
    cons: ["No temperature measurement", "Burden voltage not published"],
    ctaHref: "https://www.amazon.com/dp/B093BS9MYM?tag=ohmsavvy-20",
  },
  {
    badge: "Best Color-Screen Data Logger",
    // Specs per meters.uni-trend.com (UT181A page) and the UT181 series datasheet. Per-range resolution isn't published; 0.01 µA / 0.01 Ω follow from 600 µA / 600 Ω ranges at 60,000 counts. Photo: maker image from https://meters.uni-trend.com/wp-content/uploads/2022/04/UT181A_1.jpg, shows "UNI-T ... DATA LOGGING MULTIMETER UT181A". Amazon-buyable 2026-10-24.
    name: "UNI-T UT181A",
    verifiedAt: "2026-10-24",
    image: "https://meters.uni-trend.com/wp-content/uploads/2022/04/UT181A_1.jpg",
    rating: 4.4,
    bottomLine: "A 60,000-count colour-screen logging meter that stores 20,000 readings and graphs them, for well under Fluke 287 money.",
    verdict:
      "The UT181A is a True RMS logging meter with a 3.5-inch colour TFT, 60,000 counts and CAT III 1000V / CAT IV 600V. Its lowest ranges are 600 µA and 600 Ω, so at 60,000 counts it reads to 0.01 µA and 0.01 Ω, though UNI-T doesn't print a per-range resolution. It logs 20,000 readings with a real-time clock and trend graph, measures two thermocouples at once, and runs on a rechargeable Li-ion pack. It has IP65 sealing and a 1 kHz low-pass filter. Bluetooth needs UNI-T's optional adaptor, despite what the listing implies.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.025%+5) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Logging battery drain and drift" },
    ],
    pros: ["20,000-reading logger with trend graph on a colour screen", "60,000 counts, 600 µA and 600 Ω lowest ranges", "Rechargeable battery and IP65 sealing"],
    cons: ["Bluetooth needs an optional adaptor", "UNI-T doesn't publish per-range resolution or burden voltage"],
    ctaHref: "https://www.amazon.com/dp/B08X9WXJTL?tag=ohmsavvy-20",
  },
  {
    badge: "Best Dedicated Micro-Ohm Meter",
    // Specs per meters.uni-trend.com (UT620A page) and the UT620A datasheet. The page also lists a 60 mΩ/10 A range; the datasheet and the dial in the photo start at 120 mΩ/5 A, which we use. Photo: maker image from https://meters.uni-trend.com/wp-content/uploads/2022/03/UT620A-1.jpg, shows "UNI-T UT620A Digital Micro Ohm Meters". Amazon-buyable 2026-10-24.
    name: "UNI-T UT620A",
    verifiedAt: "2026-10-24",
    image: "https://meters.uni-trend.com/wp-content/uploads/2022/03/UT620A-1.jpg",
    rating: 4.3,
    bottomLine: "A 4-wire micro-ohm meter with 10 µΩ resolution and up to 5 A test current, for resistance a multimeter can't resolve.",
    verdict:
      "The UT620A isn't a multimeter. It's a 4-wire (Kelvin) DC resistance meter that drives up to 5 A through the part on its 120 mΩ range, so lead and contact resistance drop out and it resolves 10 µΩ. Accuracy is ±(0.25% + 25 digits) from 120 mΩ to 600 Ω, on a 60,000-count display, and it ships with Kelvin clips. Zeroing, high/low limit comparison, wire-length calculation, 1,000-reading storage and USB make it suit motor windings, busbars, welds and connectors. It costs as much as a Fluke 289 and is sold by a third-party seller.",
    specs: [
      { label: "Accuracy", value: "±(0.25%+25), 4-wire DC" },
      { label: "Safety rating", value: "Not stated" },
      { label: "Auto-ranging", value: "No (manual ranges)" },
      { label: "Best for", value: "Windings, busbars, welds, contacts" },
    ],
    pros: ["True 4-wire Kelvin measurement with 10 µΩ resolution", "Up to 5 A test current on the lowest range", "Limit comparison, wire length and 1,000-reading memory"],
    cons: ["Resistance only; no voltage or current", "Expensive, heavy (1.5 kg) and sold by a third-party seller"],
    ctaHref: "https://www.amazon.com/dp/B01LXLPXW4?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Micro-Ohm Meter",
    // Specs per meters.uni-trend.com (UT620C+ page). UNI-T gives only "±0.1%FS", no per-range accuracy. Photo: maker image from https://meters.uni-trend.com/wp-content/uploads/2024/05/UT620C-1.jpg, shows "UNI-T UT620C+ Micro Ohm Meter". Amazon-buyable 2026-10-24.
    name: "UNI-T UT620C+",
    verifiedAt: "2026-10-24",
    image: "https://meters.uni-trend.com/wp-content/uploads/2024/05/UT620C-1.jpg",
    rating: 4.3,
    bottomLine: "A compact 4-wire micro-ohmmeter reading down to 1 µΩ with a 1 A test current, for about a third of the UT620A's price.",
    verdict:
      "The UT620C+ is a palm-sized 4-wire resistance meter covering 0.001 mΩ to 300 kΩ. On its lowest range it drives 1 A and resolves 0.001 mΩ (1 µΩ). UNI-T quotes accuracy only as \"up to ±0.1% FS\", with no per-range table. It stores 500 readings, connects over USB-C, is IP54 rated and runs on a rechargeable 3,200 mAh battery. Its 1 A test current is lower than the UT620A's 5 A, but it's far cheaper. The Amazon photo shows Chinese-language packaging and manual, so check what's in the box.",
    specs: [
      { label: "Accuracy", value: "Up to ±0.1% FS (4-wire DC)" },
      { label: "Safety rating", value: "Not stated (input protection 36V)" },
      { label: "Auto-ranging", value: "Yes (manual option)" },
      { label: "Best for", value: "Low-ohm checks on wires, fuses, shunts" },
    ],
    pros: ["1 µΩ resolution with 4-wire Kelvin leads", "Compact 480 g, IP54, rechargeable", "500-reading memory and USB-C"],
    cons: ["UNI-T publishes no per-range accuracy", "Kit photo shows Chinese-language manual and box"],
    ctaHref: "https://www.amazon.com/dp/B0D73NCL5S?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Bluetooth Logger",
    // Specs per owon.com.hk (B41T+ page). OWON's page gives no CAT rating; the meter's front is marked 1000V CAT III. Photo: official en.owon.com.cn B41T+ page (https://en.owon.com.cn/productsdetail/b41t-4-1-2-digit-digital-multimeter-with-bluetooth.html), unit reads "OWON B41T+", "1000V CAT III". The source CDN (omo-oss-image.thefastimg.com) blocks server-side/hotlink fetches with a 403, so this photo was downloaded via a real browser session (2026-12-26) and is self-hosted at /img/maker/ instead of linked remotely — this file is NOT picked up by automation/build-product-images.mjs (its `image:` value isn't an https URL), so it's stable across future re-runs. Amazon-buyable 2026-10-24.
    name: "OWON B41T+",
    verifiedAt: "2026-10-24",
    image: "/img/maker/owon-b41t-plus.webp",
    rating: 4.2,
    bottomLine: "A 22,000-count Bluetooth meter with 0.01 µA and 0.01 Ω resolution that logs 10,000 points by itself.",
    verdict:
      "The B41T+ is OWON's 4½-digit (22,000-count) True RMS meter. Its 220 µA range resolves 0.01 µA and its 220 Ω range resolves 0.01 Ω, both at ±(0.5% + 10 digits), and relative mode zeroes the leads. Bluetooth 4.0 sends readings to a phone app, and the \"+\" model records up to 10,000 points over as long as 168 hours with no phone attached, so it can log a project's sleep current overnight. OWON doesn't state a CAT rating on its page (the case says 1000V CAT III), AC voltage tops out at 750 V and burden voltage isn't published.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.1%+2) DC V" },
      { label: "Safety rating", value: "1000V CAT III (case marking)" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Logging µA sleep current on a budget" },
    ],
    pros: ["0.01 µA and 0.01 Ω resolution", "Offline logging of 10,000 points without a phone", "Bluetooth app, capacitance to 220 mF, temperature"],
    cons: ["OWON publishes no CAT rating or burden voltage", "AC voltage limited to 750 V"],
    ctaHref: "https://www.amazon.com/dp/B0BZCWZKJF?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget µA Meter",
    // Specs per owon.com.hk (OW18D/E page). CAT rating from the meter's front marking; OWON's page doesn't state it. Photo: official en.owon.com.cn OW18D/E page (https://en.owon.com.cn/productsdetail/ow18d/e-4-1-2-smart-digital-multimeter.html), the "OW18E"-specific hero shot (not the generic series photo), unit reads "OW18E", "TRUE RMS 20000 Counts", "1000V CAT III / 600V CAT IV". The source CDN (omo-oss-image.thefastimg.com) blocks server-side/hotlink fetches with a 403, so this photo was downloaded via a real browser session (2026-12-26) and is self-hosted at /img/maker/ instead of linked remotely — this file is NOT picked up by automation/build-product-images.mjs (its `image:` value isn't an https URL), so it's stable across future re-runs. Amazon-buyable 2026-10-24 (only 1 left at check).
    name: "OWON OW18E",
    verifiedAt: "2026-10-24",
    image: "/img/maker/owon-ow18e.webp",
    rating: 4.1,
    bottomLine: "A budget True RMS meter with a 200.00 µA range, 0.01 Ω resolution, Bluetooth and offline logging.",
    verdict:
      "The OW18E is a 19,999-count (sold as 20,000) True RMS meter. Its 200.00 µA range resolves 0.01 µA at ±(0.5% + 10 digits) DC and its 200.00 Ω range resolves 0.01 Ω. It adds NCV, a flashlight, Type-K temperature, capacitance to 20 mF and a 20 A range, plus BLE 4.0 and offline recording on the E model. The case is marked 1000V CAT III / 600V CAT IV, but OWON's page doesn't state a rating and doesn't publish burden voltage. Amazon showed only one in stock when we checked.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.1%+2) DC V" },
      { label: "Safety rating", value: "1000V CAT III / 600V CAT IV (case marking)" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Arduino and hobby electronics on a budget" },
    ],
    pros: ["0.01 µA and 0.01 Ω resolution at a budget price", "Bluetooth with offline recording", "NCV, flashlight and temperature included"],
    cons: ["Low stock on Amazon at last check", "OWON publishes no burden voltage or CAT rating"],
    ctaHref: "https://www.amazon.com/dp/B0B2QVQZR6?tag=ohmsavvy-20",
  },
  {
    badge: "Cheapest 20,000-Count µA Meter",
    // Specs per kaiweets.com (HT118E page, "Upgraded Specification"). Per-range resolution isn't published; 0.01 µA / 0.01 Ω follow from 200 µA / 200 Ω ranges at 20,000 counts. Photo: official kaiweets.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier bot check: https://kaiweets.com/products/ht118e-20000-counts-digital-multimeter now loads directly, front shot printed "KAIWEETS HT118E", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-24. Neither kaiweets.com nor the Amazon title (checked 2026-10-29) claims True RMS, so none is stated here.
    name: "KAIWEETS HT118E",
    verifiedAt: "2026-10-24",
    image: "https://kaiweets.com/cdn/shop/files/KAIWEETS-HT118E-Digital-Multimeter_69616fc9-f58b-401f-b897-2586b467098a.jpg",
    rating: 4.2,
    bottomLine: "A budget 20,000-count meter with a 200 µA range (KAIWEETS doesn't claim True RMS) and no relative mode for low-ohm work.",
    verdict:
      "The HT118E has a 20,000-count display, CAT III 1000V / CAT IV 600V and a 200 µA range at ±(0.5% + 5 digits) DC. At 20,000 counts that implies 0.01 µA resolution, though KAIWEETS doesn't print it. It covers temperature, capacitance, frequency, NCV and continuity, with lit input jacks and a flashlight. Its 200 Ω range is only ±(1.0% + 15 digits) and KAIWEETS lists no relative mode, so you have to subtract lead resistance yourself. That makes it better for sleep-current checks than for milliohm work.",
    specs: [
      { label: "Accuracy", value: "±(0.08%+5) DC V; True RMS not stated" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Beginner Arduino and µA checks" },
    ],
    pros: ["200 µA range with 20,000 counts at a budget price", "CAT III 1000V / CAT IV 600V", "Lit input jacks, NCV and flashlight"],
    cons: ["No relative mode listed for zeroing test leads", "Per-range resolution and burden voltage not published"],
    ctaHref: "https://www.amazon.com/dp/B0B7WFPB4T?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Klein True RMS",
    // Specs per kleintools.com (MM420 page) and the MM420 instruction manual (current table: 400.0 µA range, 0.1 µA). Photo: maker image from https://media.kleintools.io/images/original/klein/mm420.jpg, shows "KLEIN TOOLS ... MM420 Digital Multi-Meter ... TrueRMS". Amazon-buyable 2026-10-24 (sold by Amazon.com, $64.96).
    name: "Klein Tools MM420",
    verifiedAt: "2026-10-24",
    image: "https://media.kleintools.io/images/original/klein/mm420.jpg",
    rating: 4.5,
    bottomLine: "Klein's everyday True RMS, auto-ranging meter: µA to 10 A, temperature and capacitance, rated CAT III 600V.",
    verdict:
      "The MM420 is a 4,000-count, True RMS, auto-ranging meter rated CAT III 600V. It measures AC/DC current from a 400.0 µA range (0.1 µA resolution) up to 10 A, resistance to 50 MΩ, capacitance to 400 µF, frequency to 50 kHz and temperature from -40 to 1832°F with the included thermocouple. Lead-Alert lights show which jacks to use, it has Min/Max, a backlight and a 2 m drop rating. There's no LoZ mode or NCV, and Klein rates it for indoor use only.",
    specs: [
      { label: "Accuracy", value: "True RMS, 4,000-count" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE button)" },
      { label: "Best for", value: "Home electrical, HVAC and appliance work" },
    ],
    pros: ["µA, mA and 10 A ranges on AC and DC", "Temperature, capacitance and frequency included", "Lead-Alert jack lights help beginners"],
    cons: ["No LoZ mode or non-contact voltage detection", "CAT III 600V only, not for service-entrance work"],
    ctaHref: "https://www.amazon.com/dp/B0B57PFFYX?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Electrician's Meter",
    // Specs per kleintools.com (MM720 page) and the MM720 instruction manual (frequency to 500 kHz per manual; Klein's 04/26 selection guide shows 50 kHz). Photo: maker image from https://media.kleintools.io/images/original/klein/mm720.jpg, shows "KLEIN TOOLS ... MM720 Digital Multi-Meter ... TrueRMS". Amazon-buyable 2026-10-24 (sold by Amazon.com, $99.96).
    name: "Klein Tools MM720",
    verifiedAt: "2026-10-24",
    image: "https://media.kleintools.io/images/original/klein/mm720.jpg",
    rating: 4.6,
    bottomLine: "CAT IV 600V, 1000V, LoZ and True RMS at a budget price, the most panel-ready meter in this tier.",
    verdict:
      "The MM720 is rated CAT IV 600V / CAT III 1000V and measures up to 1000V AC/DC, with a LoZ mode for ghost voltages. It is True RMS, auto-ranging and 6,000-count, and the reverse-contrast display adjusts itself to the light. Current runs from a 600.0 µA range (0.1 µA) to 10 A. It adds 60 MΩ resistance, capacitance to 6,000 µF, temperature to 1832°F, IP42 and a 2 m drop rating, and a carrying pouch comes in the box. Klein lists no NCV.",
    specs: [
      { label: "Accuracy", value: "True RMS, 6,000-count" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE button)" },
      { label: "Best for", value: "Electricians working panels and feeders" },
    ],
    pros: ["CAT IV 600V and 1000V AC/DC", "LoZ mode for ghost voltages", "IP42, 2 m drop rating and pouch included"],
    cons: ["Priced at the top of the budget tier", "No non-contact voltage detection"],
    ctaHref: "https://www.amazon.com/dp/B0B57PDQJC?tag=ohmsavvy-20",
  },
  {
    badge: "Best Smart-Mode Klein",
    // Specs per kleintools.com (MM460S page) and the MM460S instruction manual (Smart mode, 400.0 µA range, 330 g). Photo: maker image from https://media.kleintools.io/images/original/klein/mm460s.jpg, shows "KLEIN TOOLS ... MM460S Smart Digital Multi-Meter". Amazon-buyable 2026-10-24 (sold by Amazon.com, $79.98).
    name: "Klein Tools MM460S",
    verifiedAt: "2026-10-24",
    image: "https://media.kleintools.io/images/original/klein/mm460s.jpg",
    rating: 4.4,
    bottomLine: "A True RMS Klein whose Smart mode picks AC/DC voltage, resistance or continuity for you, a gentle start for beginners.",
    verdict:
      "In Smart mode the MM460S works out whether you're measuring AC or DC voltage, resistance or continuity without turning the dial (the minimum voltage it detects there is 0.8V). Outside Smart mode it is a regular auto-ranging True RMS meter. It reads current from a 400.0 µA range up to 10 A, resistance to 50 MΩ, capacitance to 4,000 µF and temperature to 1832°F. The 4,000-count reverse-contrast display is backlit, it's rated CAT III 600V with a 2 m drop rating, and Lead-Alert gives visual and audible warnings for wrong lead placement. There's no LoZ or NCV, and it is for indoor use.",
    specs: [
      { label: "Accuracy", value: "True RMS, 4,000-count" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes, plus Smart mode" },
      { label: "Best for", value: "Beginners and quick household checks" },
    ],
    pros: ["Smart mode auto-detects V, Ω and continuity", "µA to 10 A plus temperature and capacitance", "Backlit reverse-contrast display"],
    cons: ["CAT III 600V only", "No LoZ or non-contact voltage detection"],
    ctaHref: "https://www.amazon.com/dp/B0GX22H15F?tag=ohmsavvy-20",
  },
  {
    badge: "Best Basic Manual-Ranging",
    // Specs per kleintools.com (MM325 page) and the MM325 instruction manual (2,000-count, DC-only current, 200 µA range). Not True RMS (no TRMS claim). Photo: maker image from https://media.kleintools.io/images/original/klein/mm325.jpg, shows "KLEIN TOOLS ... MM325 Digital Multi-Meter". Amazon-buyable 2026-10-24 (sold by Amazon.com, $29.98).
    name: "Klein Tools MM325",
    verifiedAt: "2026-10-24",
    image: "https://media.kleintools.io/images/original/klein/mm325.jpg",
    rating: 4.1,
    bottomLine: "A low-cost Klein for checking outlets, batteries and continuity, as long as you're happy picking ranges yourself.",
    verdict:
      "The MM325 is a manual-ranging, 2,000-count meter rated CAT III 600V. It reads AC/DC voltage to 600V, DC current from a 200 µA range up to 10 A, and resistance to 2 MΩ, and it has diode, continuity and a 1.5V/9V battery test. Lead-Alert lights, a backlight and a 2 m drop rating come from Klein's pricier meters. Klein doesn't claim True RMS for it, it can't measure AC current, and you have to choose each range on the dial.",
    specs: [
      { label: "Accuracy", value: "Not True RMS (2,000-count)" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "No (manual ranging)" },
      { label: "Best for", value: "Basic household and battery checks" },
    ],
    pros: ["Low cost from a major tool brand", "Battery test for 1.5V and 9V cells", "Lead-Alert lights and backlit display"],
    cons: ["Manual ranging and not True RMS", "No AC current, capacitance or temperature"],
    ctaHref: "https://www.amazon.com/dp/B0B57L9FNL?tag=ohmsavvy-20",
  },
  {
    badge: "Best Low-Cost True RMS",
    // Specs per the KAIWEETS HT118A user manual (spec tables: 1000V DC / 750V AC, 600 µA range at 0.1 µA, 2 x AA) and kaiweets.com (3-year warranty). kaiweets.com product text says 600V AC/DC, which conflicts with the manual, Amazon listing and meter face. Photo: official kaiweets.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier bot check: https://kaiweets.com/products/ht118a-digital-multimeter now loads directly, front shot printed "KAIWEETS HT118A T-RMS", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-24 (sold by KAIWEETS Direct, $37.99).
    name: "KAIWEETS HT118A",
    verifiedAt: "2026-10-24",
    image: "https://kaiweets.com/cdn/shop/files/KAIWEETS-HT118A-T-RMS-Digital-Multimeter_8d08d112-f131-44ee-8a21-e56d41a3e1e5.jpg",
    rating: 4.4,
    bottomLine: "True RMS, CAT III 1000V and µA current with NCV and temperature at a low price.",
    verdict:
      "The HT118A is a 6,000-count, auto-ranging True RMS meter with an analog bar. KAIWEETS's manual rates it CAT III 1000V / CAT IV 600V for up to 1000V DC and 750V AC, and current runs from a 600 µA range (0.1 µA) to 10 A. It also measures resistance to 60 MΩ, capacitance, frequency to 10 MHz, duty cycle and temperature, and adds NCV, a Live-wire test, Min/Max, jack lights, a flashlight and a kickstand. KAIWEETS gives a 3-year warranty. Its own product page lists 600V AC/DC, which disagrees with the manual and the meter face.",
    specs: [
      { label: "Accuracy", value: "True RMS, 6,000-count" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Budget all-rounder for home, car and hobby" },
    ],
    pros: ["µA, mA and 10 A ranges", "NCV, temperature and Min/Max included", "3-year warranty"],
    cons: ["Maker's product page and manual disagree on max voltage", "Bulky compared with slim meters"],
    ctaHref: "https://www.amazon.com/dp/B07SHLS639?tag=ohmsavvy-20",
  },
  {
    badge: "Best Rechargeable Smart Meter",
    // Specs per the KAIWEETS KM602 user manual (general and accuracy tables: CAT III 600V, 600V max, 600 mA/6 A/10 A current, 3.7V Li-ion) and kaiweets.com (3-year warranty). Amazon and kaiweets.com claim CAT III 1000V / CAT IV 600V; the manual and the printed meter face say CAT III 600V, used here. Photo: official kaiweets.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier bot check: https://kaiweets.com/products/km602-smart-digital-multimeter now loads directly, front shot printed "KAIWEETS KM602", "SMART", "TRUE RMS", "600V CAT III", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-24 (sold by KAIWEETS Direct, $52.24).
    name: "KAIWEETS KM602",
    verifiedAt: "2026-10-24",
    image: "https://kaiweets.com/cdn/shop/files/KAIWEETS-KM602-Smart-Digital-Multimeter.jpg",
    rating: 4.2,
    bottomLine: "A rechargeable True RMS meter whose Smart mode measures voltage, resistance or continuity without turning a dial.",
    verdict:
      "The KM602 starts in Smart mode, where it detects voltage, resistance and continuity on its own, and a FUNC button switches to manual mode. It has a full-screen colour display, 6,000 counts with an analog bar, True RMS, and a built-in 1,200 mAh lithium battery that charges by cable. It measures up to 600V AC/DC, current on 600 mA, 6 A and 10 A ranges (no µA), resistance to 60 MΩ, capacitance, frequency, duty cycle and temperature, and it has NCV, Live, Max/Min/Avg and a flashlight. KAIWEETS's manual rates it CAT III 600V, lower than the 1000V figure on its listing.",
    specs: [
      { label: "Accuracy", value: "True RMS, 6,000-count" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes, plus Smart mode" },
      { label: "Best for", value: "Beginners who want a no-dial, rechargeable meter" },
    ],
    pros: ["Smart mode plus manual mode", "Rechargeable, no batteries to buy", "NCV, temperature and Max/Min/Avg"],
    cons: ["No µA range; smallest current resolution 0.1 mA", "Listing's CAT IV claim isn't backed by the manual"],
    ctaHref: "https://www.amazon.com/dp/B0C53BLWKC?tag=ohmsavvy-20",
  },
  {
    badge: "Best Waterproof Voltage Checker",
    // Specs per southwire.com (16030A page) and the 16030A operating manual (True RMS, 4,000-count, 600V, IP67, no current function, 2-year warranty). Photo: maker image from https://assets.southwire.com/adaptivemedia/rendition?id=7de07fa664816322b566c39e8b358863531fa9fe&prid=01200Wx1200H&clid=SAPDAM&prclid=productpictures, shows "Southwire 16030A ... Autoselecting ... Multimeter ... IP67". Amazon-buyable 2026-10-24 (sold by Amazon.com, $48.22, only 1 left).
    name: "Southwire 16030A",
    verifiedAt: "2026-10-24",
    image: "https://assets.southwire.com/adaptivemedia/rendition?id=7de07fa664816322b566c39e8b358863531fa9fe&prid=01200Wx1200H&clid=SAPDAM&prclid=productpictures",
    rating: 4.0,
    bottomLine: "A rugged CAT IV 600V, IP67 voltage-and-continuity meter that picks AC or DC for you, with no current ranges at all.",
    verdict:
      "The 16030A is a simplified True RMS meter for electricians who mostly check voltage. One button cycles between voltage, resistance and continuity. In voltage mode it picks AC or DC itself, and in resistance or continuity it switches to voltage if the circuit is live (above 2.6V). It reads to 600V AC/DC on a 4,000-count backlit display and resistance to 400 kΩ, and it adds a 100-600V non-contact detector, a flashlight and Autohold. The housing is IP67 and the rating is CAT IV 600V. It cannot measure current, capacitance or frequency. Southwire gives a two-year warranty.",
    specs: [
      { label: "Accuracy", value: "True RMS, 4,000-count" },
      { label: "Safety rating", value: "CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (auto-selects AC/DC)" },
      { label: "Best for", value: "Quick voltage and continuity checks on the job" },
    ],
    pros: ["CAT IV 600V and IP67 waterproof housing", "Automatic AC/DC selection and Autohold", "Built-in NCV and flashlight"],
    cons: ["No current, capacitance or frequency measurement", "Resistance tops out at 400 kΩ"],
    ctaHref: "https://www.amazon.com/dp/B01MDMAHMJ?tag=ohmsavvy-20",
  },
  {
    badge: "Best HVAC Multimeter",
    // Specs per fluke.com (Fluke 116 product page and spec table). Photo: maker image from https://media.fluke.com/0efe57de-b20b-4794-a44f-b10800310448_original__size.jpg, shows "FLUKE 116 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-24.
    name: "Fluke 116",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/0efe57de-b20b-4794-a44f-b10800310448_original__size.jpg",
    rating: 4.6,
    bottomLine: "Fluke's HVAC multimeter: a 0.1 µA flame-sensor range, temperature, capacitance and LoZ in a CAT III 600V body.",
    verdict:
      "The 116 is built around HVAC controls work. It has a 600.0 µA AC/DC range with 0.1 µA resolution for flame-rod checks, a Type K temperature input (-40 to 400 °C), capacitance to 9,999 µF for run and start capacitors, and an AUTO-V/LoZ mode that cuts ghost-voltage readings. It is True RMS with a 6,000-count backlit display and Min/Max/Average. The catch is that it has no mA or amp ranges at all, so you need a clamp meter for motor and compressor current.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Not stated by Fluke (manual RANGE button)" },
      { label: "Best for", value: "HVAC flame sensors, capacitors, controls" },
    ],
    pros: ["600.0 µA range with 0.1 µA resolution for flame sensors", "Temperature and capacitance built in", "AUTO-V/LoZ against ghost voltages"],
    cons: ["No mA or amp ranges, so current needs a separate clamp", "CAT III 600V only"],
    ctaHref: "https://www.amazon.com/dp/B000NI69YA?tag=ohmsavvy-20",
  },
  {
    badge: "Best HVAC Clamp Meter",
    // Specs per fluke.com (Fluke 902 FC product page). fluke.com lists temperature as -40 to 400 °C in the table but -10 to 400 °C in the features. Photo: maker image from https://media.fluke.com/ed7cd351-e63d-4a86-86ec-b108002e540b_original__size.jpg, shows "FLUKE 902FC HVAC CLAMP METER TRUE RMS" (box-contents shot with manual and leads). Amazon-buyable 2026-10-24.
    name: "Fluke 902 FC",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/ed7cd351-e63d-4a86-86ec-b108002e540b_original__size.jpg",
    rating: 4.5,
    bottomLine: "A True RMS HVAC clamp with a 200 µA flame-sensor range, capacitance, temperature and Fluke Connect wireless.",
    verdict:
      "The 902 FC combines a 600 A AC clamp with a DC µA range (200 µA, 0.1 µA resolution) for flame rectification, capacitance to 1,000 µF, contact temperature and Min/Max recording. Readings can be sent to a phone with Fluke Connect. Its CAT III 600V / CAT IV 300V rating and 600 V limit suit residential and light-commercial equipment. Fluke doesn't list a LoZ mode, DC amps or inrush, and resistance stops at 60 kΩ.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT III 600V / CAT IV 300V" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "HVAC service: amps, flame sensors, capacitors" },
    ],
    pros: ["DC µA range (200 µA, 0.1 µA) for flame sensors", "Capacitance to 1,000 µF and temperature", "Fluke Connect wireless logging"],
    cons: ["No DC amps, inrush or LoZ listed", "Resistance only to 60 kΩ"],
    ctaHref: "https://www.amazon.com/dp/B01BENTS7M?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget HVAC Clamp",
    // Specs per kleintools.com (CL445 product page and datasheet) and the CL445 instruction manual. Photo: maker image from https://media.kleintools.io/images/original/klein/cl445.jpg, shows "KLEIN TOOLS CL445" (kit shot with pouch, leads and probe). Amazon-buyable 2026-10-24.
    name: "Klein Tools CL445",
    verifiedAt: "2026-10-24",
    image: "https://media.kleintools.io/images/original/klein/cl445.jpg",
    rating: 4.4,
    bottomLine: "An HVAC clamp with a 0.1 µA flame-sensor range, inrush, NCV and temperature, rated CAT IV 600V.",
    verdict:
      "The CL445 is Klein's HVAC clamp. It measures AC current to 600 A with an inrush mode, and through the test leads it reads DC microamps (600.0 µA, 0.1 µA resolution) for flame sensors, capacitance to 6 mF and temperature from -148 to 1832 °F. It shows volts and amps at the same time, has NCV in the jaw, a backlit 6,000-count display and a worklight. AC voltage stops at 750 V, DC at 600 V, and it can't clamp DC current.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 750V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "HVAC techs: amps, inrush, flame sensors" },
    ],
    pros: ["DC µA range with 0.1 µA resolution", "Inrush mode and simultaneous V + A display", "NCV, backlight and worklight"],
    cons: ["No DC amps through the clamp", "No LoZ mode listed"],
    ctaHref: "https://www.amazon.com/dp/B0BL42ZS1P?tag=ohmsavvy-20",
  },
  {
    badge: "Best Compact HVAC Clamp",
    // Specs per the Fieldpiece SC260 operator's manual (v22) and fieldpiece.com product page. The manual lists no µA range. Photo: maker image from https://resources.fieldpiece.com/wp-content/uploads/2021/01/SC260-SRC-product.png, shows "Fieldpiece ... SC260". Amazon-buyable 2026-10-24.
    name: "Fieldpiece SC260",
    verifiedAt: "2026-10-24",
    image: "https://resources.fieldpiece.com/wp-content/uploads/2021/01/SC260-SRC-product.png",
    rating: 4.2,
    bottomLine: "A small True RMS HVACR clamp with capacitance, temperature and NCV, but no microamp range.",
    verdict:
      "The SC260 is Fieldpiece's pocket-sized HVACR clamp: 400 A AC, 600 V AC/DC, capacitance from 4 nF to 4 mF for run caps, Type K temperature from -30 to 752 °F, NCV and a blue backlight, with a swivel magnet for hanging. Auto Select picks the measurement from what the leads detect. Fieldpiece's manual lists no microamp range, so it can't check flame sensors, and it has a 4,000-count display and a one-year warranty.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes (Auto Select)" },
      { label: "Best for", value: "A compact backup clamp for AC/R service" },
    ],
    pros: ["Capacitance to 4 mF for run and start caps", "Temperature and NCV built in", "Small, with a swivel magnet"],
    cons: ["No microamp range for flame sensors", "4,000-count display and one-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B00KLYJG78?tag=ohmsavvy-20",
  },
  {
    badge: "Best Wireless HVAC Clamp",
    // Specs per the Fieldpiece SC480 operator's manual (v18). Photo: maker image from https://resources.fieldpiece.com/wp-content/uploads/2021/01/SC480-SRC-Product.png, shows "Fieldpiece ... SC480". Amazon-buyable 2026-10-24.
    name: "Fieldpiece SC480",
    verifiedAt: "2026-10-24",
    image: "https://resources.fieldpiece.com/wp-content/uploads/2021/01/SC480-SRC-Product.png",
    rating: 4.5,
    bottomLine: "An HVACR power clamp that measures watts and power factor, checks phase rotation and sends readings to the Job Link app.",
    verdict:
      "The SC480 does more than a standard HVAC clamp. Besides 600 A AC, inrush, a 1000 µA DC range (0.1 µA) for flame sensors, capacitance to 10 mF and temperature from -58 to 2372 °F, it measures active power (W), VA, VAr and power factor, checks 3-phase rotation, and has a low-pass filter for VFD voltage. Readings go to the Job Link app over Bluetooth. It is CAT IV 600V / CAT III 1000V with a 10,000-count dual display, but it can't clamp DC current and the warranty is one year.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual Range button)" },
      { label: "Best for", value: "HVACR techs who need power, phase rotation and app logging" },
    ],
    pros: ["Watts, VA, VAr and power factor", "Phase rotation, inrush and VFD low-pass filter", "µA DC range and Job Link wireless"],
    cons: ["No DC amps through the clamp", "One-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B0848S9YWT?tag=ohmsavvy-20",
  },
  {
    badge: "Best for Solar PV",
    // Specs per fluke.com (Fluke 393 FC product page and spec table; fluke.com labels the DC power ranges in kVA). Photo: maker image from https://media.fluke.com/1b90e1d8-510a-4ae8-9e32-b108002e2413_original__size.jpg, shows "FLUKE 393 FC CAT III 1500V TRMS CLAMP METER". Amazon-buyable 2026-10-24.
    name: "Fluke 393 FC",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/1b90e1d8-510a-4ae8-9e32-b108002e2413_original__size.jpg",
    rating: 4.7,
    bottomLine: "Fluke's solar clamp: CAT III 1500V, 1500 V DC, 999.9 A DC through the jaw and DC power, in an IP54 body.",
    verdict:
      "The 393 FC is built for PV arrays. It is rated CAT III 1500 V / CAT IV 600 V, measures up to 1500 V DC and 1000 V AC, clamps up to 999.9 A AC or DC with a zero function for DC, and the included 18-inch iFlex extends AC current to 2500 A. It calculates DC power, sounds an audio polarity alarm to catch miswired strings, and its continuity check lights the display green. It is IP54 and logs to Fluke Connect. It has no temperature or µA function and costs far more than a general clamp.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT III 1500V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "Solar PV installation and service" },
    ],
    pros: ["1500 V DC and CAT III 1500V rating", "DC clamp to 999.9 A plus DC power", "Audio polarity alarm, IP54 and iFlex included"],
    cons: ["Expensive for anyone not working on PV", "No temperature or µA function"],
    ctaHref: "https://www.amazon.com/dp/B09BHJNMZK?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget AC/DC Clamp",
    // Specs per kaiweets.com (HT208D product page and parameter table; the table lists AC voltage to 750 V and DC to 1000 V). Photo: official kaiweets.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier bot check: https://kaiweets.com/products/ht208d-1000a-inrush-clamp-meter now loads directly, clamp printed "KAIWEETS HT208D", "TRUE RMS AC/DC CLAMP METER", "CAT III 1000V", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-24.
    name: "KAIWEETS HT208D",
    verifiedAt: "2026-10-24",
    image: "https://kaiweets.com/cdn/shop/files/HT208D-Clamp-meter.jpg",
    rating: 4.2,
    bottomLine: "A low-cost 1000 A AC/DC clamp with 1000 V DC, CAT III 1000V, LoZ, VFD and inrush modes.",
    verdict:
      "The HT208D clamps AC and DC current to 1000 A and measures DC voltage to 1000 V (AC to 750 V), with a CAT IV 600V / CAT III 1000V rating. That makes it an affordable way to read DC string current on small solar systems. It adds LoZ, a VFD filter, AC inrush, NCV, temperature to 1000 °C, capacitance and a color 6,000-count display. KAIWEETS doesn't publish resolution figures on its page, the current accuracy is ±(2.5% + 5), and there is no µA range or solar-specific function such as polarity alarm or DC power.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RAN button)" },
      { label: "Best for", value: "Budget DC current and small solar checks" },
    ],
    pros: ["AC and DC clamp current to 1000 A", "1000 V DC and CAT III 1000V", "LoZ, VFD filter, inrush and NCV"],
    cons: ["No µA range or PV-specific functions", "Resolution not published; ±(2.5% + 5) current accuracy"],
    ctaHref: "https://www.amazon.com/dp/B08CX6VHWV?tag=ohmsavvy-20",
  },
  {
    badge: "Best for 4-20 mA Loops",
    // Specs per fluke.com (Fluke 789 ProcessMeter product page and spec table). Photo: maker image from https://media.fluke.com/52ef16ff-4507-42ac-8d77-b108002bce14_original__size.jpg, shows "FLUKE 789 PROCESSMETER". Amazon-buyable 2026-10-24 (third-party seller, 1 left); re-checked 2026-11-28: In Stock with add-to-cart at ZIP 10001.
    name: "Fluke 789",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/52ef16ff-4507-42ac-8d77-b108002bce14_original__size.jpg",
    rating: 4.7,
    bottomLine: "A full multimeter that also sources, simulates and powers 4-20 mA loops, with 0.001 mA resolution.",
    verdict:
      "The 789 ProcessMeter is a 1000 V CAT IV 600V / CAT III 1000V multimeter with a process calibrator built in. It measures DC mA to 30 mA with 0.001 mA resolution and 0.05% accuracy, and it sources or simulates 0-20 or 4-20 mA at the same resolution, with 24 V compliance. A built-in 24 V loop supply powers a transmitter, the 250 Ω HART resistor is selectable, % of span shows next to the mA reading, and SpanCheck, step and ramp make valve and transmitter checks quick. It is expensive for anyone who doesn't work on 4-20 mA loops.",
    specs: [
      { label: "Accuracy", value: "True RMS AC volts; 0.05% DC mA" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Instrument techs: 4-20 mA loops and transmitters" },
    ],
    pros: ["0.001 mA measure and source resolution", "24 V loop power and 250 Ω HART resistor", "% of span, SpanCheck, step and ramp"],
    cons: ["Expensive for a single-function-group meter", "Its sourcing and loop features are wasted outside process and instrumentation work"],
    ctaHref: "https://www.amazon.com/dp/B000R8ETKW?tag=ohmsavvy-20",
  },
  {
    badge: "Best mA Clamp",
    // Specs per fluke.com (Fluke 771 product page). Photo: maker image from https://media.fluke.com/78209300-b37f-4cb3-b32b-b108002bcc4e_original__size.jpg, shows "FLUKE 771". Amazon-buyable 2026-10-24.
    name: "Fluke 771",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/78209300-b37f-4cb3-b32b-b108002bcc4e_original__size.jpg",
    rating: 4.6,
    bottomLine: "Reads 4-20 mA loop current through a clamp, so you don't have to break the loop.",
    verdict:
      "The 771 measures DC milliamps through a small clamp: 0 to 20.99 mA at 0.2% + 2 counts and up to 100 mA, with 0.01 mA resolution. The dual backlit display shows mA and % of the 4-20 mA span together. The detachable jaw on an extension cable reaches conductors up to 4.5 mm in crowded cabinets, and an LED spotlight helps in dark enclosures. It only measures: it can't source, simulate or power a loop (that's the 772 and 773), and Fluke doesn't list a CAT rating for it.",
    specs: [
      { label: "Accuracy", value: "0.2% + 2 counts (0-20.99 mA)" },
      { label: "Safety rating", value: "Not stated by Fluke" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "Checking 4-20 mA loops without breaking them" },
    ],
    pros: ["Clamp-on mA reading with 0.01 mA resolution", "Shows mA and % of 4-20 mA span", "Detachable jaw and LED spotlight"],
    cons: ["Measure only: no source, simulate or loop power", "Costs more than many full multimeters"],
    ctaHref: "https://www.amazon.com/dp/B000R81ARM?tag=ohmsavvy-20",
  },
  {
    badge: "Best mA Clamp with Loop Power",
    // Specs per fluke.com (Fluke 772 product page and functional specifications). Photo: maker image from https://media.fluke.com/a6ba9d3c-026c-430a-bca8-b108002bcccd_original__size.jpg, shows "FLUKE 772 MILLIAMP PROCESS CLAMP METER". Amazon-buyable 2026-10-24.
    name: "Fluke 772",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/a6ba9d3c-026c-430a-bca8-b108002bcccd_original__size.jpg",
    rating: 4.6,
    bottomLine: "A mA clamp that also sources, simulates and powers 4-20 mA loops with 24 V.",
    verdict:
      "The 772 adds calibrator functions to the 771's clamp. It measures 0 to 20.99 mA through the jaw at 0.2% + 5 counts, or 0 to 24.00 mA in series at 0.2% + 2 counts. It sources 0-24 mA (24 mA into 1,000 Ω), simulates a transmitter, and powers one from its 24 V loop supply. Linear ramp and 25% steps, plus a mA and % of span display, cover valve stroking and transmitter checks. Fluke lists no voltage measurement or CAT rating, and the price is high.",
    specs: [
      { label: "Accuracy", value: "0.2% + 2 counts in series; 0.2% + 5 clamp" },
      { label: "Safety rating", value: "Not stated by Fluke" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "Loop troubleshooting and transmitter checks" },
    ],
    pros: ["Clamp, in-series measure, source and simulate", "24 V loop power", "Ramp, 25% steps and % of span display"],
    cons: ["Expensive", "No voltage measurement"],
    ctaHref: "https://www.amazon.com/dp/B002EL4LIK?tag=ohmsavvy-20",
  },
  {
    badge: "Best HVAC Clamp with LoZ",
    // Specs per the UEi DL579 data sheet (ueitest.com). Amazon's title says "AC/DC", but UEi lists AC amps only through the jaw. Photo: none. Re-checked 2026-12-26 with a real browser: ueitest.com (including the product URL found via Google, /ECommerce/product/dl579, and the staging.ueitest.com mirror, which redirects back to the main domain) is genuinely unreachable end to end — the browser shows a connection error, not a bot block, so this isn't something a real browser can get past. No verified maker photo; the Amazon listing photo was removed under the Associates image rules, so cards show the placeholder. Amazon-buyable 2026-10-24.
    name: "UEi DL579",
    verifiedAt: "2026-10-24",
    image: "",
    rating: 4.3,
    bottomLine: "An HVAC/R clamp with AC/DC microamps, Low Z, LRA inrush and two temperature probes.",
    verdict:
      "The DL579 targets HVAC/R troubleshooting. It clamps AC current to 600 A, reads AC and DC microamps (600.0 µA at 0.1 µA, up to 2,000 µA) for flame sensors, and has Low Z, NCV and LRA inrush. Capacitance runs to 6,000 µF, temperature from -328 to 2462 °F, and the kit includes two K-type probes. It has a backlit dual display, auto and manual ranging, and reads 1000 V DC / 750 V AC. Its CAT IV 300V / CAT III 600V rating is lower than some rivals, the warranty is one year, and the clamp doesn't read DC amps.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT IV 300V / CAT III 600V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "HVAC/R techs who want µA, Low Z and inrush" },
    ],
    pros: ["AC/DC µA ranges with 0.1 µA resolution", "Low Z, NCV and LRA inrush", "Two K-type temperature probes included"],
    cons: ["No DC amps through the clamp", "CAT IV only to 300V; one-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B0BCVLP8MQ?tag=ohmsavvy-20",
  },
  {
    badge: "Best Value Automotive",
    // Specs per innova.com (Innova 3340 product page + FAQs) and the official Amazon listing. CAT II 600V is read off the meter face in the listing photo; Innova's text doesn't state a CAT rating. Photo: official innova.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier HTTP 403: https://www.innova.com/collections/all/products/automotive-dmm-3340, titled "Innova 3340 Digital Multimeter", $129; the clean studio photo prints "INNOVA 3340a" on the meter face — the "a" is Innova's current hardware-revision suffix for this exact model on its own current listing, not a different product). Amazon-buyable 2026-10-24.
    name: "Innova 3340",
    verifiedAt: "2026-10-24",
    image: "https://www.innova.com/cdn/shop/products/Innova_DIgitalMultimeter_DMM_3340.png",
    rating: 4.5,
    bottomLine: "A proper engine-analyzer meter (RPM, dwell, duty cycle, pulse width, temperature) with the inductive pickup in the box.",
    verdict:
      "The Innova 3340 is built for car work: it reads RPM from 0 to 10,000 with the included inductive clamp (conventional, DIS and coil-on-plug), plus dwell, duty cycle, millisecond pulse width, frequency and temperature with the supplied probe. It's auto-ranging with Min/Max and Hold and a 10 MΩ input that's safe around ECUs. Innova doesn't claim True RMS, the meter face shows only CAT II 600V, and the 15 A input is unfused (15-second tests with a 15-minute rest).",
    specs: [
      { label: "Accuracy", value: "True RMS not stated" },
      { label: "Safety rating", value: "CAT II 600V (marked on meter)" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "DIY engine diagnostics" },
    ],
    pros: ["Inductive RPM pickup and temperature probe included", "RPM, dwell, duty cycle and pulse width", "Min/Max and Hold for catching drops"],
    cons: ["Only CAT II 600V: not for household panel work", "15 A input is unfused and limited to 15-second tests"],
    ctaHref: "https://www.amazon.com/dp/B000KIMHRQ?tag=ohmsavvy-20",
  },
  {
    badge: "Best Professional Automotive",
    // Specs per fluke.com (Fluke 88V page + spec tab) and the Fluke 88V Users Manual (average responding, 6,000 counts / 19,999 HiRes, 600.0 µA range). Photo: maker image from https://media.fluke.com/a2d94fb1-9b13-4ed9-a888-b108002bd8c2_original__size.jpg, shows "FLUKE 88V AUTOMOTIVE MULTIMETER". Amazon-buyable 2026-10-24.
    name: "Fluke 88V",
    verifiedAt: "2026-10-24",
    image: "https://media.fluke.com/a2d94fb1-9b13-4ed9-a888-b108002bd8c2_original__size.jpg",
    rating: 4.7,
    bottomLine: "Fluke's top automotive meter: CAT IV 600V, 0.1% DC accuracy, 250 µs peak capture and a lifetime warranty.",
    verdict:
      "The 88V adds the automotive functions to Fluke's 80-series core: millisecond pulse width for injectors, duty cycle to 99.9%, RPM with an inductive pickup and temperature with a probe. Min/Max/Average recording with a 250 µs Peak Min/Max catches cranking dips and intermittent dropouts, and it's rated CAT III 1000V / CAT IV 600V, which matters on hybrid systems. Two things to know: it's average-responding, not True RMS, and Fluke lists the inductive pickup and temperature probe as optional for the bare 88V.",
    specs: [
      { label: "Accuracy", value: "Average-responding, ±(0.1% + 1) DC" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Professional and hybrid-vehicle work" },
    ],
    pros: ["250 µs Peak Min/Max catches fast glitches", "10 A continuous, 20 A for 30 seconds", "Limited lifetime warranty"],
    cons: ["Not True RMS", "Expensive, and the RPM pickup and temperature probe are sold separately"],
    ctaHref: "https://www.amazon.com/dp/B000WTB67K?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Battery Checker",
    // Specs per innova.com (Innova 3320 product page + FAQs) and the official Amazon listing; CAT I and the 1.5/6/9/12V battery-load positions are read off the meter face. Photo: the earlier "dropped from the site" finding was a wrong URL guess (/collections/all/products/automotive-dmm-3320) — the real live page is innova.com/products/auto-ranging-dmm-3320 (found 2026-12-26), unit reads "INNOVA 3320". Amazon-buyable 2026-10-24.
    name: "Innova 3320",
    verifiedAt: "2026-10-24",
    image: "https://www.innova.com/cdn/shop/products/auto-ranging-dmm-3320-1.png",
    rating: 4.2,
    bottomLine: "A simple auto-ranging meter with green/yellow/red battery-load LEDs that make quick battery checks easy.",
    verdict:
      "The 3320 keeps things simple: auto-ranging DC/AC volts, resistance, diode and continuity, AC/DC milliamps and a 10 A DC input, plus a battery-load test with color LEDs (Innova calls it a \"small battery load test\"; the dial has 1.5, 6, 9 and 12 V positions). The 10 MΩ input is ECU-safe. It has no RPM, temperature or Min/Max, it's marked only CAT I, and the 10 A input is unfused (15 seconds on, 15 minutes off).",
    specs: [
      { label: "Accuracy", value: "True RMS not stated" },
      { label: "Safety rating", value: "CAT I (marked on meter)" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Quick battery and fuse checks" },
    ],
    pros: ["Color LED battery-load test", "Auto-ranging and easy for beginners", "ECU-safe 10 MΩ input"],
    cons: ["CAT I only: keep it off mains wiring", "No RPM, temperature or Min/Max"],
    ctaHref: "https://www.amazon.com/dp/B000EVYGZA?tag=ohmsavvy-20",
  },
  {
    badge: "Best Guided Battery & Charging Tests",
    // Specs per powerprobe.com (DM300AUTO page) and the DM300AUTO User Manual (spec tables, 2-year warranty). Photo: maker image from https://powerprobe.com/wp-content/uploads/2025/06/20241014190846542-scaled.jpg, shows "AUTOMOTIVE TEST METER ... DM300AUTO TRUE RMS ... POWER PROBE". Amazon-buyable 2026-10-24 (sold by ForgeLane Group).
    name: "Power Probe DM300AUTO",
    verifiedAt: "2026-10-24",
    image: "https://powerprobe.com/wp-content/uploads/2025/06/20241014190846542-scaled.jpg",
    rating: 4.3,
    bottomLine: "An automotive meter that walks you through cranking-voltage and alternator tests and reads current through a fuse without pulling it.",
    verdict:
      "The DM300AUTO's guided modes are the selling point: a cranking-voltage test and normal or smart alternator charging tests for 12 V and 24 V systems, each with on-screen pass/fail, plus a fuse-current mode that estimates current through MINI, ATC and MAXI fuses up to 80 A from the voltage drop. It's True RMS, CAT III 1000V / CAT IV 600V, with a 6,000-count color screen and 30 A in-line current with the 30 A probe. The trade-offs are basic: voltage accuracy is ±(2% + 3 digits), there's no RPM, temperature or Min/Max, and it costs a lot more than a regular meter.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(2% + 3) voltage" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Battery, starter and alternator checks" },
    ],
    pros: ["Guided cranking and alternator tests with pass/fail", "Reads current through fuses without removing them", "30 A in-line current with the 30 A probe"],
    cons: ["Coarse ±2% voltage accuracy for the price", "No RPM, temperature or Min/Max"],
    ctaHref: "https://www.amazon.com/dp/B0DNTZQGJ9?tag=ohmsavvy-20",
  },
  {
    badge: "Most Rugged",
    // Specs per powerprobe.com (DM600MAX page) and the DM600MAX User Manual (IP67, 0.03% DCV, 400.0 µA range, 2-year warranty). Conflict: the manual lists the 30A probe as optional; Amazon says it's included. Photo: maker image from https://powerprobe.com/wp-content/uploads/2025/06/20250201050507644.png, shows "HIGH PERFORMANCE MULTIMETER ... DM600MAX TRUE RMS ... POWER PROBE". Amazon-buyable 2026-10-24.
    name: "Power Probe DM600MAX",
    verifiedAt: "2026-10-24",
    image: "https://powerprobe.com/wp-content/uploads/2025/06/20250201050507644.png",
    rating: 4.5,
    bottomLine: "An IP67, True RMS shop meter with 0.03% DC accuracy, LoZ, Bluetooth logging and temperature to 1,200 °C.",
    verdict:
      "The DM600MAX is a high-end general meter that Power Probe sells to automotive techs. It's IP67 and drop-rated to 4 ft, True RMS, with a 4,000-count (40,000 high-resolution) color screen, DC voltage accuracy as good as ±(0.03% + 1), a 400.0 µA range for parasitic-draw work, LoZ for ghost voltages, frequency and duty cycle to 100 kHz, Min/Max/Average, Peak Hold, 40,000-reading memory and Bluetooth to the Power Probe Link app. It has no RPM or dwell, and the 30 A probe is listed as optional in the manual even though the Amazon listing says it's included.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.03% + 1) DC" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Pro techs who need a tough meter" },
    ],
    pros: ["IP67 and 4 ft drop rating", "µA range, LoZ and Bluetooth logging", "Temperature to 1,200 °C with included thermocouple"],
    cons: ["Costs more than most automotive meters", "No RPM or dwell functions"],
    ctaHref: "https://www.amazon.com/dp/B0DWTD82L8?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Engine Analyzer",
    // Specs per the official Amazon listing (no BTMETER maker page found). The listing gives RPM as 600–12,000 in one place and 300–1,200 in another; the BT-705A inductive clamp is NOT included. Photo: none. Re-checked 2026-12-26 with a real browser: btmeter.com still redirects straight to a domain-parking sales page (domains.atom.com) — still no maker site at all, so no maker photo exists to find; the Amazon listing photo was removed under the Associates image rules, so cards show the placeholder. Amazon-buyable 2026-10-24.
    name: "BTMETER BT-770K",
    verifiedAt: "2026-10-24",
    image: "",
    rating: 4.2,
    bottomLine: "True RMS plus dwell, pulse width, duty cycle and RPM (with an extra clamp) at a budget price.",
    verdict:
      "The BT-770K packs automotive functions into a 6,000-count True RMS meter: dwell for 4/5/6/8 cylinders, 0.1–10 ms injector pulse width, duty cycle, temperature with the included thermocouple, 20 A current, Min/Max with peak hold and NCV, plus a rear magnet and auto backlight for under-hood work. RPM needs BTMETER's BT-705A inductive clamp, which isn't in the box, and the listing gives two different RPM ranges. It's marked CAT III 1000V. All specs come from the Amazon listing because BTMETER has no product page.",
    specs: [
      { label: "Accuracy", value: "True RMS" },
      { label: "Safety rating", value: "CAT III 1000V (marked on meter)" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Budget engine diagnostics" },
    ],
    pros: ["Dwell, pulse width and duty cycle", "20 A current and temperature", "Magnet and auto backlight for under-hood use"],
    cons: ["RPM clamp sold separately", "Specs come only from the Amazon listing, which contradicts itself in places"],
    ctaHref: "https://www.amazon.com/dp/B07WVX4L8K?tag=ohmsavvy-20",
  },
  {
    badge: "Cheapest With RPM & Dwell",
    // Specs per the official Amazon listing (no ANENG maker spec page found); CAT III 600V / CAT II 1000V and dial ranges read off the meter face. Photo: none. Re-checked 2026-12-26 with a real browser: ANENG has no single official global site (just unaffiliated storefronts like aneng.co, anengmultimeterstore.com, "ANENG Tools"), and the SZ26 doesn't appear in any of their catalogs (anengmultimeterstore.com's own search for it 404s) — still no maker site or maker photo to find; the Amazon listing photo was removed under the Associates image rules, so cards show the placeholder. Amazon-buyable 2026-10-24.
    name: "ANENG SZ26",
    verifiedAt: "2026-10-24",
    image: "",
    rating: 3.9,
    bottomLine: "An old-school manual-range engine analyzer with RPM and dwell for 4, 6 and 8 cylinders, plus a big probe kit.",
    verdict:
      "The SZ26 is a classic engine-analyzer layout: a 1,999-count manual-ranging meter with RPM (500–10,000) and dwell for 4, 6 and 8-cylinder engines, duty cycle, DC/AC voltage, DC current to 10 A, resistance, diode and continuity. It comes with alligator clips, back-probe pins and piercing probes. It has no auto-ranging, AC current, Min/Max or listed True RMS, ANENG doesn't say how RPM is picked up, and the specs come only from the Amazon listing.",
    specs: [
      { label: "Accuracy", value: "True RMS not stated" },
      { label: "Safety rating", value: "CAT III 600V / CAT II 1000V" },
      { label: "Auto-ranging", value: "No (manual)" },
      { label: "Best for", value: "Older carbureted cars and small engines" },
    ],
    pros: ["RPM and dwell for 4/6/8 cylinders", "Big accessory kit with back-probe pins", "Very low price"],
    cons: ["Manual ranging and only 1,999 counts", "No AC current or Min/Max"],
    ctaHref: "https://www.amazon.com/dp/B0DMK53DQC?tag=ohmsavvy-20",
  },
  {
    badge: "Cheapest Glovebox Meter",
    // Specs per astroai.com (AM33D page: CAT II 600V / CAT III 300V, manual range, 2000 counts, not True RMS) and the official Amazon listing. Photo: official astroai.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier script-rendering gap: https://www.astroai.com/digital-multimeter-2000-counts-am33d/ap/100071 now renders a clean studio shot printed "ASTROAI AM33D" on the dial, matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-24.
    name: "AstroAI AM33D",
    verifiedAt: "2026-10-24",
    image: "https://cdn.astroai.com/astroai-banner/video/02ce440d-6098-7a49-2f97-fa2b8c6e0bcf_20261106.webp",
    rating: 3.8,
    bottomLine: "A basic manual-range meter for checking battery voltage, fuses and continuity on the road.",
    verdict:
      "The AM33D is a 2,000-count manual-ranging meter for basic checks: DC and AC voltage to 600 V, DC current from a 2000 µA range up to 10 A, resistance, diode and continuity, with a backlight and data hold. That covers resting battery voltage, charging voltage and blown fuses. It can't measure AC current and has no auto-ranging, Min/Max, temperature or automotive functions. AstroAI rates it CAT II 600V / CAT III 300V.",
    specs: [
      { label: "Accuracy", value: "Average-responding (not True RMS)" },
      { label: "Safety rating", value: "CAT II 600V / CAT III 300V" },
      { label: "Auto-ranging", value: "No (manual)" },
      { label: "Best for", value: "Glovebox battery and fuse checks" },
    ],
    pros: ["Very low price", "Backlit display with data hold", "2000 µA range for small current checks"],
    cons: ["Manual ranging with no Min/Max to catch cranking dips", "No AC current or automotive functions"],
    ctaHref: "https://www.amazon.com/dp/B01ISAMUA6?tag=ohmsavvy-20",
  },
  {
    badge: "Best Ultra-Budget Pick",
    // Specs per the official Amazon listing (accuracy table, CAT III 600V); no KM100 page on kaiweets.com. Photo: none. Re-checked 2026-12-26 with a real browser (past the earlier bot check, which no longer blocks kaiweets.com): https://kaiweets.com/products/km100-digital-multimeter is a genuine 404, and the live site search for "KM100" returns no product result either, so there is still no maker page or maker photo for this exact model; the Amazon listing photo was removed under the Associates image rules, so cards show the placeholder. Amazon-buyable 2026-10-24.
    name: "KAIWEETS KM100",
    verifiedAt: "2026-10-24",
    image: "",
    rating: 3.8,
    bottomLine: "A cheap CAT III 600V manual-range meter with a case, good enough for battery voltage and fuse checks.",
    verdict:
      "The KM100 is a 2,000-count manual-ranging meter: DC and AC voltage to 600 V at ±(1.0% + 5), DC current at 20 mA, 200 mA and 10 A, resistance, diode and continuity, with a backlight, data hold, double fuses and a carrying case. It's rated CAT III 600V, higher than most meters at this price. It can't measure AC current and has no auto-ranging, Min/Max, temperature or automotive functions, and KAIWEETS's own site doesn't list it, so the specs come from the Amazon listing.",
    specs: [
      { label: "Accuracy", value: "±(1.0% + 5) DC V (True RMS not stated)" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "No (manual)" },
      { label: "Best for", value: "Basic battery and fuse checks" },
    ],
    pros: ["Lowest price here", "CAT III 600V with double fuses", "Comes with a carrying case"],
    cons: ["Manual ranging, 2,000 counts", "No AC current, Min/Max or temperature"],
    ctaHref: "https://www.amazon.com/dp/B08CX9W7G3?tag=ohmsavvy-20",
  },
  {
    badge: "Best Fluke Utility Meter with VCHEK",
    // Specs per fluke.com (Fluke 113 product/spec page) and the official Amazon listing (B004Q05ODI). Conflict: fluke.com gives IEC 61010-2-033 CAT IV 600 V and the meter is printed "CAT IV 600V", but an Amazon bullet says CAT III 600 V / CAT IV 300 V; we use Fluke. True RMS per the Amazon title and the meter's front label (fluke.com spec page doesn't state it). Photo: maker image from https://media.fluke.com/9308ee59-4d6d-4702-848f-b108002ad3f0_original__size.jpg, shows "FLUKE 113 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 113",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/9308ee59-4d6d-4702-848f-b108002ad3f0_original__size.jpg",
    rating: 4.4,
    bottomLine: "A 6000-count utility meter built around VCHEK: one LoZ dial position that reads voltage and drops to continuity when the circuit is dead.",
    verdict:
      "The Fluke 113 is a two-jack, 6000-count meter for utility and service work. Its VCHEK position is a low-impedance (about 3 kΩ) voltage test on 6, 60 and 600 V ranges at ±(2.0% + 3), and it switches to a continuity check when no voltage is present, which helps sort ghost voltage from a live feed. It also measures resistance to 60 kΩ and capacitance up to 9999 µF, with min/max and a backlit display, and Fluke rates it CAT IV 600V. It has no current ranges at all, and Fluke warns that LoZ readings phase-to-earth can trip a GFCI or RCD.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(2.0% + 3) VCHEK volts" },
      { label: "Safety rating", value: "CAT IV 600V (per Fluke)" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Utility and ghost-voltage checks" },
    ],
    pros: ["VCHEK LoZ voltage test that falls back to continuity", "Capacitance up to 9999 µF on a two-jack meter", "Fluke rates it CAT IV 600V"],
    cons: ["No current measurement", "Resistance tops out at 60 kΩ", "Amazon listing quotes a lower CAT rating than Fluke does"],
    ctaHref: "https://www.amazon.com/dp/B004Q05ODI?tag=ohmsavvy-20",
  },
  {
    badge: "Best Go/No-Go Electrician Meter",
    // Specs per fluke.com (Fluke 114 product/spec page) and the official Amazon listing (B000IZ9FD0). fluke.com's overview mentions "current" but its spec table lists no current ranges and the meter has only COM/+ jacks; we treat it as voltage/resistance only. Weight: Fluke 550 g, Amazon 0.51 kg. Photo: maker image from https://media.fluke.com/444a1fab-35df-4d92-bbbf-b108002ad581_original__size.jpg, shows "FLUKE 114 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 114",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/444a1fab-35df-4d92-bbbf-b108002ad581_original__size.jpg",
    rating: 4.5,
    bottomLine: "A True RMS voltage-and-continuity meter with AutoVolt LoZ, made for quick go/no-go checks on 600 V circuits.",
    verdict:
      "The Fluke 114 does voltage, resistance and continuity, and nothing else. AutoVolt picks AC or DC on its own on a low-impedance input, so ghost voltage from long cable runs reads near zero instead of fooling you. The regular ranges are better: DC volts at ±(0.5% + 2) and True RMS AC volts at ±(1.0% + 3) from 45 to 500 Hz, plus resistance to 40 MΩ. Min/Max/Average with elapsed time, a white LED backlight and a 3-year warranty round it out. There's no current, capacitance or temperature, and it's rated CAT III 600V, not CAT IV.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.5% + 2) DC V" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Electrician go/no-go voltage checks" },
    ],
    pros: ["AutoVolt AC/DC selection on a LoZ input", "Min/Max/Average with elapsed time", "Resistance up to 40 MΩ"],
    cons: ["No current or capacitance", "CAT III 600V only", "3-year warranty, not lifetime"],
    ctaHref: "https://www.amazon.com/dp/B000IZ9FD0?tag=ohmsavvy-20",
  },
  {
    badge: "Best No-Frills Fluke 170 Series",
    // Specs per fluke.com (Fluke 175 product/spec page) and the official Amazon listing (B00012Z0UM, "Fluke 175 ESFP"). 6,000 counts and 33-segment bar graph per the Fluke 170 Series detailed specifications (Pub 10824-eng, farnell.com/datasheets/2631819.pdf), which list the backlight on the 177 and 179 only; the photo shows no backlight button. Photo: maker image from https://media.fluke.com/c60d3e93-fa4b-4769-abf2-b108002eca1d_original__size.jpg, shows "FLUKE 175 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 175",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/c60d3e93-fa4b-4769-abf2-b108002eca1d_original__size.jpg",
    rating: 4.5,
    bottomLine: "The entry 170-series Fluke: True RMS volts and amps to 10 A, CAT IV 600V and a lifetime warranty, minus the 177's backlight.",
    verdict:
      "The Fluke 175 covers the full general-purpose set: True RMS AC volts and amps, DC volts at ±(0.15% + 2), current to 10 A on fused 400 mA and 10 A jacks, resistance to 50 MΩ, capacitance to 10,000 µF and frequency to 100 kHz. Display Hold, Auto Hold and Min/Max-average recording are there, and it carries CAT III 1000V / CAT IV 600V ratings with a lifetime warranty. Compared with the 177 it gives up some DC accuracy (0.15% against 0.09%) and Fluke doesn't list a backlight. Battery life is about 200 hours on a 9 V cell.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.15% + 2) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "General electrical and electronic repair" },
    ],
    pros: ["True RMS volts and amps, current to 10 A", "CAT III 1000V / CAT IV 600V", "Lifetime warranty"],
    cons: ["No backlight (the 177 and 179 have one)", "No temperature (that's the 179)", "About 200 h battery life on a 9 V"],
    ctaHref: "https://www.amazon.com/dp/B00012Z0UM?tag=ohmsavvy-20",
  },
  {
    badge: "Best Backlit Everyday Fluke",
    // Specs per fluke.com (Fluke 177 product/spec page) and the official Amazon listing (B005WFW26S). Amazon's "1.81 g" item weight is a listing error; Fluke states 420 g. Photo: maker image from https://media.fluke.com/5fce04ba-759a-4bb6-9b42-b108002df2fa_original__size.jpg, shows "FLUKE 177 TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 177",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/5fce04ba-759a-4bb6-9b42-b108002df2fa_original__size.jpg",
    rating: 4.6,
    bottomLine: "The middle 170-series meter: 0.09% DC volts, True RMS to 10 A and a backlight, without paying for the 179's thermometer.",
    verdict:
      "The Fluke 177 adds a backlight and tighter DC accuracy, ±(0.09% + 2), to the 175's feature set. It's a 6000-count True RMS meter with a 33-segment bar graph, AC and DC current to 10 A, resistance to 50 MΩ, capacitance to 10,000 µF and frequency to 100 kHz, plus Hold, Auto Hold and Min/Max/Average. It's rated CAT III 1000V / CAT IV 600V and carries a lifetime warranty. There's no temperature input, no LoZ and no low-pass filter, so it's a general troubleshooting meter rather than a VFD or HVAC tool.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.09% + 2) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Everyday electrical troubleshooting" },
    ],
    pros: ["0.09% basic DC volts accuracy", "Backlight and fast 33-segment bar graph", "Lifetime warranty"],
    cons: ["No temperature (the 179 has it)", "No LoZ or low-pass filter", "9 V battery, about 200 h"],
    ctaHref: "https://www.amazon.com/dp/B005WFW26S?tag=ohmsavvy-20",
  },
  {
    badge: "Best Rugged Industrial Meter",
    // Specs per fluke.com (Fluke 87V MAX product/spec page) and the official Amazon listing (B07YQSBJSB, bare meter with TL175 leads; B0B6R4J4RP is the MC4/solar lead kit). LoZ isn't listed by Fluke for this model. Photo: maker image from https://media.fluke.com/a3b284ce-d6b9-4952-93e6-b108002edea5_original__size.jpg, shows "FLUKE 87V MAX TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 87V MAX",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/a3b284ce-d6b9-4952-93e6-b108002edea5_original__size.jpg",
    rating: 4.7,
    bottomLine: "The 87V's measurement set in an IP67 case rated for a 4 m drop, with 800-hour AA battery life and a backlit keypad.",
    verdict:
      "Fluke lists the 87V MAX at ±(0.05% + 1) DC volts, ±(0.7% + 4) True RMS AC volts, 0.1 µA to 10 A current, frequency to 199.99 kHz and a 19,999-count hi-res mode, plus a low-pass filter for VFD work, 250 µs Peak Min/Max and a −200 to 1090 °C temperature input with the included 80BK-A probe. It's rated CAT IV 600V / CAT III 1000V, sealed to IP67 and drop-tested to 4 m, and runs about 800 hours on three AAs. It comes with TL175 TwistGuard leads and a lifetime warranty. Fluke doesn't list LoZ, and it costs more than a standard 87V.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.05% + 1) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Industrial, outdoor and VFD work" },
    ],
    pros: ["IP67 and 4 m drop rating", "Low-pass filter, 250 µs peak capture and temperature", "About 800 h on three AA cells"],
    cons: ["No LoZ listed by Fluke", "Costs more than the standard 87V"],
    ctaHref: "https://www.amazon.com/dp/B07YQSBJSB?tag=ohmsavvy-20",
  },
  {
    badge: "Best IP67 Meter for Mining and Field Work",
    // Specs per fluke.com (Fluke 28 II product/spec page) and the official Amazon listing (B002X9ISWI; listing says the unit ships with a NIST-traceable calibration certificate; sold by a third party). Amazon's "300 g" weight conflicts with Fluke's 698.5 g with holster; we use Fluke. Not the 28 II EX (B00C2DVKPC). Photo: maker image from https://media.fluke.com/69e99b5a-a40e-4fb3-94f4-b1080044c238_original__size.jpg, shows "FLUKE 28 II TRUE RMS MULTIMETER". Amazon-buyable 2026-10-27.
    name: "Fluke 28 II",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/69e99b5a-a40e-4fb3-94f4-b1080044c238_original__size.jpg",
    rating: 4.6,
    bottomLine: "An IP67, MSHA-approved True RMS meter with 87V-class volts accuracy, a low-pass filter and a 3 m drop rating.",
    verdict:
      "The Fluke 28 II publishes ±(0.05% + 1) DC volts and ±(0.7% + 4) True RMS AC volts over 15 Hz to 20 kHz, current from 0.1 µA to 10 A, frequency to 199.99 kHz and temperature from −200 to +1090 °C with the included 80BK-A probe. It adds a low-pass filter, 250 µs peak capture, Min/Max/Avg and a 20,000-count hi-res mode. It's IP67, MSHA approved, rated CAT IV 600V / CAT III 1000V and drop-tested to 3 m, and runs 800 hours on three AAs with a lifetime warranty. Fluke doesn't list LoZ, and the Amazon offer is from a third-party seller.",
    specs: [
      { label: "Accuracy", value: "True RMS, 0.05% + 1 DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Wet, dusty and mining sites" },
    ],
    pros: ["IP67 and MSHA approved", "Low-pass filter, peak capture and temperature", "Listing includes a NIST-traceable calibration certificate"],
    cons: ["3 m drop rating (the 87V MAX is rated 4 m)", "Third-party seller on Amazon", "No LoZ listed by Fluke"],
    ctaHref: "https://www.amazon.com/dp/B002X9ISWI?tag=ohmsavvy-20",
  },
  {
    badge: "Best Insulation Multimeter",
    // Specs per fluke.com (Fluke 1587 FC product/spec page) and the Fluke 1587 FC/1577 technical data sheet (6000-count display), plus the official Amazon listing (B017OVC2UI, bare meter; the I400, 62MAX+ and MDT kits are separate ASINs). fluke.com lists the case as both "soft" and "hard"; Amazon's 1645 g item weight conflicts with Fluke's 550 g. Photo: maker image from https://media.fluke.com/7a15a3b0-2d88-4352-8e92-b1080035aa18_original__size.jpg, shows "FLUKE 1587 FC" (box-contents shot with case, leads and probes). Amazon-buyable 2026-10-27.
    name: "Fluke 1587 FC",
    verifiedAt: "2026-10-27",
    image: "https://media.fluke.com/7a15a3b0-2d88-4352-8e92-b1080035aa18_original__size.jpg",
    rating: 4.6,
    bottomLine: "A True RMS multimeter and 50–1000 V insulation tester in one, with PI/DAR tests and Fluke Connect logging to your phone.",
    verdict:
      "The 1587 FC tests insulation at 50, 100, 250, 500 and 1000 V from 0.01 MΩ to 2 GΩ, runs PI and DAR timed ratio tests, and won't start a test if it sees more than 30 V on the terminals. Over Fluke Connect it saves readings to the app with TrendIt graphs and temperature compensation. As a meter it's 6000-count True RMS with ±(0.09% + 2) DC volts, a low-pass filter for VFDs, capacitance to 9999 µF and temperature from −40 to 537 °C. It's rated CAT IV 600V / CAT III 1000V. Current tops out at 400 mA with no 10 A jack, the case is only IP40 and the warranty is 3 years.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.09% + 2) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual override)" },
      { label: "Best for", value: "Motor, cable and insulation testing" },
    ],
    pros: ["Insulation test 50–1000 V up to 2 GΩ with PI/DAR", "Fluke Connect wireless logging and trend graphs", "Low-pass filter and temperature input"],
    cons: ["mA current only (400 mA max), no 10 A input", "IP40 case and 3-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B017OVC2UI?tag=ohmsavvy-20",
  },
  {
    badge: "Best Rugged Non-RMS Fluke",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-27-ii) and the official Amazon listing (B002X9IPB2, "Fluke 27II AVG Multimeter"). Average responding per the Amazon title/bullet ("AVG multimeter"); fluke.com's spec table doesn't state RMS type. Amazon overview's "Corded Electric" power source conflicts with Fluke's 3 × AA; we use Fluke. Photo: maker image from https://media.fluke.com/3b338e0b-ab2f-47e1-8335-b108002b1598_original__size.jpg, shows "FLUKE 27 II MULTIMETER". Amazon-buyable 2026-10-28 (sold by Amazon.com).
    name: "Fluke 27 II",
    verifiedAt: "2026-10-28",
    image: "https://media.fluke.com/3b338e0b-ab2f-47e1-8335-b108002b1598_original__size.jpg",
    rating: 4.4,
    bottomLine: "The 28 II's IP67, 3 m-drop body with average-responding AC, for harsh sites where the loads are plain sine waves.",
    verdict:
      "The Fluke 27 II is built for wet, dusty and cold work: IP67 sealing, a 3 m (10 ft) drop rating, MSHA approval and an operating range of −15 to +55 °C, with −40 °C allowed for 20 minutes. It's a 6000-count meter with DC volts at ±(0.1% + 1), AC volts at ±(0.5% + 3) across a 40 Hz to 30 kHz bandwidth, current from 0.1 µA to 10 A, capacitance to 9999 µF and frequency to 199.99 kHz. Min/Max/Avg, Relative and a backlight are included, and three AA cells last about 800 hours. AC is average responding, not True RMS, so readings on VFD outputs or other distorted waveforms will be off. If you need True RMS, look at the 28 II.",
    specs: [
      { label: "Accuracy", value: "Average responding, ±(0.1% + 1) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Wet, dusty or cold sites with sine-wave loads" },
    ],
    pros: ["IP67, 3 m drop and MSHA approval", "0.1 µA to 10 A current and 40 Hz–30 kHz AC bandwidth", "Limited lifetime warranty, about 800 h on 3 × AA"],
    cons: ["Average responding, not True RMS", "No temperature function", "Heavy at about 700 g with holster"],
    ctaHref: "https://www.amazon.com/dp/B002X9IPB2?tag=ohmsavvy-20",
  },
  {
    badge: "Best Basic Insulation Multimeter",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/electrical-testing/insulation-testers/fluke-1577) and the official Amazon listing (B000VRJFPI). Conflict: an Amazon bullet says "550V and 1000V" test voltages; Fluke, the Amazon description and the dial say 500 V and 1000 V, which we use. fluke.com's spec table also lists 50/100/250 V rows (shared with the 1587), but the 1577 tests only at 500 V and 1000 V. Display count not stated. Photo: maker image from https://media.fluke.com/f5da69c6-7890-4ce7-820f-b108002de062_original__size.jpg, shows "FLUKE 1577 INSULATION MULTIMETER". Amazon-buyable 2026-10-28 (Granny's Picks, fulfilled by Amazon; other new offers).
    name: "Fluke 1577",
    verifiedAt: "2026-10-28",
    image: "https://media.fluke.com/f5da69c6-7890-4ce7-820f-b108002de062_original__size.jpg",
    rating: 4.5,
    bottomLine: "A True RMS multimeter with a 500 V / 1000 V insulation tester built in, for motor, cable and switchgear checks.",
    verdict:
      "The Fluke 1577 combines a True RMS multimeter with an insulation tester. It applies 500 V or 1000 V and reads insulation resistance from 0.1 to 600 MΩ at ±(2.0% + 5). It won't start a test if more than 30 V is on the circuit, and it discharges capacitive voltage when the test ends. A remote probe is included. The meter side covers volts to 1000 V (DC ±(0.2% + 2)), current to 400 mA and resistance to 50 MΩ, and Fluke rates it CAT IV 600V / CAT III 1000V with a 3-year warranty. Four AA cells give about 1000 insulation tests. Compared with the 1587 FC it has only two test voltages, a 600 MΩ ceiling, no 10 A input and IP40 sealing.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.2% + 2) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Motor, cable and switchgear insulation checks" },
    ],
    pros: ["500 V and 1000 V insulation tests to 600 MΩ", "Live-circuit lockout above 30 V and auto discharge", "About 1000 insulation tests on 4 × AA"],
    cons: ["Only two test voltages and a 600 MΩ ceiling", "Current tops out at 400 mA", "IP40 only; 3-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B000VRJFPI?tag=ohmsavvy-20",
  },
  {
    badge: "Best mA Source Without the 789's Price",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/calibration-tools/ma-loop-calibrators/fluke-787b) and the official Amazon listing (B071ZPSQ88). fluke.com doesn't state a built-in 24 V loop supply or HART resistor for the 787B (the 789 has both); simulate mode needs an external 15–48 V supply. Display count not stated. Amazon bullet gives only "CAT III 1000 V"; Fluke and the meter say CAT IV 600V / CAT III 1000V. Photo: fluke.com's own gallery photo is still blurred on the model label, but Fluke's authorized reseller fluke-direct.com hosts an official "Fluke 787B and 789 ProcessMeter" datasheet PDF (found 2026-12-27) with an unblurred photo of both units together; cropped to the front (787B) unit, panel clearly reads "FLUKE 787B PROCESSMETER". Self-hosted at /img/maker/ (cropped from the official PDF asset, not re-illustrated). Amazon-buyable 2026-10-28 (buy box seller "Amazan-Warehouse", a third party; other new offers).
    name: "Fluke 787B",
    verifiedAt: "2026-10-28",
    image: "/img/maker/fluke-787b.webp",
    rating: 4.6,
    bottomLine: "A True RMS ProcessMeter that measures, sources and simulates 0-20 or 4-20 mA, without the 789's built-in loop supply.",
    verdict:
      "The Fluke 787B puts an mA loop calibrator into a 1000 V True RMS multimeter. It sources or simulates 0–20 or 4–20 mA (to 24 mA over-range) at ±0.05% of span, drives up to 1,200 Ω at 20 mA, and steps or ramps the output automatically. The 0% and 100% keys jump straight to span ends. On the meter side you get DC volts at ±(0.1% + 1), a 30 mA range at ±(0.05% + 2), a 1 A range (0.44 A continuous) and frequency to 20 kHz on a backlit dual display. Fluke lists CAT IV 600V / CAT III 1000V and a 3-year warranty. Unlike the 789, Fluke doesn't list a built-in 24 V loop supply, so simulate mode needs an external 15–48 V supply. There's no 10 A input, and sourcing at 12 mA runs about 10 hours on 4 × AA.",
    specs: [
      { label: "Accuracy", value: "True RMS; 0.05% of span mA source" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Sourcing and simulating 4-20 mA signals" },
    ],
    pros: ["Sources and simulates 0-20 / 4-20 mA at 0.05% of span", "Auto step, ramp and 0%/100% span keys", "True RMS DMM with a 30 mA range at ±(0.05% + 2)"],
    cons: ["No built-in 24 V loop supply listed (the 789 has one)", "Current tops out at 1 A, no 10 A input", "About 10 h battery life while sourcing"],
    ctaHref: "https://www.amazon.com/dp/B071ZPSQ88?tag=ohmsavvy-20",
  },
  {
    badge: "Best Average-Responding Fluke Workhorse",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-77-iv) and the official Amazon listing (B000U8WQ4U, "Fluke 77-4 Automotive Digital Multimeter"). fluke.com says "Average responding AC measurements", so not True RMS. Warranty, IP and drop not stated on the fluke.com page. Photo: maker image from https://media.fluke.com/be72d543-426c-4505-9f2e-b108002c4e07_original__size.jpg, shows "FLUKE 77 IV MULTIMETER". Amazon-buyable 2026-10-28 (ships from Amazon, sold by kandk-co).
    name: "Fluke 77 IV",
    verifiedAt: "2026-10-28",
    image: "https://media.fluke.com/be72d543-426c-4505-9f2e-b108002c4e07_original__size.jpg",
    rating: 4.3,
    bottomLine: "The updated Fluke 77: a 6000-count, 10 A, 1000 V meter with capacitance and a backlight, but average-responding AC.",
    verdict:
      "The Fluke 77 IV replaces the original 77. It reads 6000 counts with a fast 33-segment bar graph and covers DC volts to 1000 V at ±(0.3% + 1), current to 10 A on fused 400 mA and 10 A inputs, resistance to 50 MΩ, capacitance to 9,999 µF and frequency to about 100 kHz. Min/Max, a backlight and auto or manual ranging are included, and Fluke rates it CAT III 1000V / CAT IV 600V. A 9 V battery lasts about 400 hours. AC is average responding, not True RMS, and AC volts at ±(2.0% + 2) is loose. Amazon lists it as an automotive meter, but it has no RPM, duty cycle or temperature functions, which the 88V has.",
    specs: [
      { label: "Accuracy", value: "Average responding, ±(0.3% + 1) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "General electrical and electronic repair" },
    ],
    pros: ["10 A current on fused 400 mA and 10 A inputs", "Capacitance to 9,999 µF and frequency to ~100 kHz", "CAT III 1000V / CAT IV 600V, about 400 h on a 9 V"],
    cons: ["Average responding, not True RMS", "AC volts only ±(2.0% + 2)", "No temperature, duty cycle or RPM despite the 'automotive' listing"],
    ctaHref: "https://www.amazon.com/dp/B000U8WQ4U?tag=ohmsavvy-20",
  },
  {
    badge: "Best Wireless Fluke Connect Meter",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/fluke-3000-fc) and the official Amazon listing (B00JJQ3Y6S). fluke.com lists DC V accuracy as 0.09% + 2 and 0.15% + 2 without mapping them to ranges; we quote the best figure. Current is 400 mA max (no 10 A jack, confirmed on the photo). Drop rating not stated. Temperature needs the separate t3000 FC module. Photo: maker image from https://media.fluke.com/42e50b18-ccca-4e62-964a-b10800453d5c_original__size.jpg, shows "FLUKE 3000 FC TRUE RMS MULTIMETER" with test leads. Amazon-buyable 2026-10-28 (sold by Amazon.com).
    name: "Fluke 3000 FC",
    verifiedAt: "2026-10-28",
    image: "https://media.fluke.com/42e50b18-ccca-4e62-964a-b10800453d5c_original__size.jpg",
    rating: 4.4,
    bottomLine: "A True RMS meter that sends readings to the Fluke Connect app and shows up to three wireless modules on its own screen.",
    verdict:
      "The Fluke 3000 FC is a 6000-count True RMS meter with Fluke Connect. It sends readings to a phone up to 20 m away in open air (about 6.5 m through drywall), where you can trend and share them. It can also show its own reading plus up to three wireless modules on screen at once, which helps when the panel and the equipment are in different places. Fluke names it as the replacement for the discontinued 233 remote-display meter. DC volts reach 1000 V at a best ±(0.09% + 2), and it adds capacitance to 9999 µF, frequency to 99.99 kHz, Min/Max and a backlight. Fluke rates it CAT III 1000V / CAT IV 600V and IP54, with a 3-year warranty. Current stops at 400 mA, temperature needs the separate t3000 FC module, and there's no logging memory in the meter.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.09% + 2) DC V" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Remote readings and multi-point checks via app" },
    ],
    pros: ["Fluke Connect, up to 20 m open-air range", "Shows its own reading plus three wireless modules", "IP54, 340 g, 250 h on 3 × AA"],
    cons: ["Current only to 400 mA, no 10 A input", "Temperature needs the t3000 FC module", "No in-meter logging memory"],
    ctaHref: "https://www.amazon.com/dp/B00JJQ3Y6S?tag=ohmsavvy-20",
  },
  {
    badge: "Best for 1500 V Solar Strings",
    // Specs per fluke.com (https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/283-fcpv-solar-digital-multimeter) and the official Amazon listing (B0DGBYD8ZK). KIT: no bare 283 FC is listed on Amazon.com, so this Pick is the 283 FC/PV kit (283 FC meter + a283 FC wireless 60 A AC/DC clamp + MC4 and TL175-HV leads). The meter has no current jacks; current is via the clamp only. Amazon item weight "16 ounces" conflicts with Fluke's 0.7 kg for the meter; we use Fluke. Photo: maker image from https://media.fluke.com/e64429ef-bf9b-4195-b258-b29d01579798_original__size.jpg, shows "FLUKE 283 FC TRUE RMS 1500V MULTIMETER" and the "a283 FC" clamp (kit shot). Amazon-buyable 2026-10-28 (sold by Amazon.com).
    name: "Fluke 283 FC/PV",
    verifiedAt: "2026-10-28",
    image: "https://media.fluke.com/e64429ef-bf9b-4195-b258-b29d01579798_original__size.jpg",
    rating: 4.5,
    bottomLine: "A CAT III 1500V True RMS meter and wireless 60 A AC/DC clamp kit with MC4 leads for solar PV strings.",
    verdict:
      "The Fluke 283 FC/PV kit is built for DC systems up to 1500 V, such as solar strings, wind, rail and data centers. The 6000-count True RMS meter reads DC to 1500 V at ±(0.09% + 3) up to 600 V and ±(0.15% + 2) on the 1500 V range, with CAT III 1500V / CAT IV 1000V ratings. The a283 FC clamp sends 0–60 A AC/DC current (±(1.5% + 0.15 A)) to the meter wirelessly, so the meter can show volts, amps and calculated VA together. Polarity alerts, a user limit gauge, a readiness self-check, time-stamped logging and Fluke Connect are built in, and the kit includes Stäubli MC4 leads. The meter has no current jacks of its own, it's rated only IP52 with a 2 m drop, and the clamp's warranty is 1 year against the meter's limited lifetime.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(0.09% + 3) DC V" },
      { label: "Safety rating", value: "CAT III 1500V / CAT IV 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Solar PV strings and 1500 V DC systems" },
    ],
    pros: ["1500 V DC range with CAT III 1500V rating", "Wireless 60 A AC/DC clamp and MC4 leads included", "Polarity alerts, limit gauge, self-check and logging"],
    cons: ["Sold only as a kit on Amazon", "No current jacks on the meter; current only via the clamp", "IP52 and 2 m drop; clamp has a 1-year warranty"],
    ctaHref: "https://www.amazon.com/dp/B0DGBYD8ZK?tag=ohmsavvy-20",
  },
  {
    badge: "Best Discontinued Klein CAT IV Meter",
    // Specs per kleintools.com (https://www.kleintools.com/catalog/multimeters/digital-multimeter-trmslow-impedance-1000v, "This product is no longer in production", successor MM720) and the MM700 instruction manual (MM700_1390112ART_WEB.pdf): 4000 counts, True RMS, CAT IV 600V / CAT III 1000V, 1000 V AC/DC, 400.0 µA to 10.00 A AC/DC, 40 MΩ, 4000 µF, 500 kHz, duty cycle, 0–1500°F, LoZ >3 kΩ (600 V max), AC 50–400 Hz, IP42, 2 m drop, 2 × AAA. Weight conflict: manual 414 g vs Klein page 408 g. NCV and warranty length not stated. Photo: maker image from https://media.kleintools.io/images/original/klein/mm700.jpg, shows "KLEIN TOOLS MM700". Amazon-buyable 2026-10-29 (third-party seller, low stock).
    name: "Klein Tools MM700",
    verifiedAt: "2026-10-29",
    image: "https://media.kleintools.io/images/original/klein/mm700.jpg",
    rating: 4.3,
    bottomLine: "A discontinued Klein CAT IV 600V meter with LoZ, µA ranges and temperature, still sold on Amazon; the MM720 replaces it.",
    verdict:
      "Klein has discontinued the MM700 and names the MM720 as its successor, but Amazon still sells it through third-party sellers. It is a 4000-count True RMS meter rated CAT IV 600V / CAT III 1000V, reading 1000 V AC/DC with DC accuracy of ±(1.0% + 3) on the 4–400 V ranges. Current runs from a 400.0 µA range to 10 A, and it adds a LoZ input (above 3 kΩ, 600 V max), 40 MΩ resistance, capacitance to 4000 µF, frequency to 500 kHz, duty cycle and temperature to 1500°F. Klein's manual specifies AC volts and amps for 50–400 Hz only. It is IP42 with a 2 m drop rating. Klein's manual gives 414 g and its product page 408 g; NCV is not listed and warranty length is not stated.",
    specs: [
      { label: "Accuracy", value: "True RMS, 4,000-count, ±(1.0% + 3) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Electricians who want CAT IV and LoZ on a budget" },
    ],
    pros: ["CAT IV 600V / CAT III 1000V, 1000 V AC/DC", "LoZ input plus a 400.0 µA range", "IP42, 2 m drop, temperature to 1500°F"],
    cons: ["Discontinued by Klein (the MM720 replaces it)", "4,000 counts; AC specified only 50–400 Hz", "No NCV listed; warranty length not stated"],
    ctaHref: "https://www.amazon.com/dp/B018CMKWSC?tag=ohmsavvy-20",
    unavailable: {
      note: "Amazon lists the Klein Tools MM700 as currently unavailable (checked 2026-11-28; Klein has also discontinued it). The Klein Tools MM450 is the closest in-stock Klein alternative.",
      alternative: "Klein Tools MM450",
    },
  },
  {
    badge: "Best Compact Extech with LoZ and NCV",
    // Specs per extech.com (https://www.extech.com/products/ex355/), the EX350 Series datasheet (flir.netx.net asset 51819) and the EX35x user manual (V1.5, flir.netx.net asset 49131): True RMS, CAT III 600V, 600 V AC/DC, 600.0 µA to 10.00 A, 60.00 mF, 10 MHz, Type K -40 to 1000°C, LoZ (3 kΩ), LPF for VFD signals, NCV, basic DCV ±0.5%, AC 45–400 Hz, 3-year warranty, 130 h battery. Conflicts: counts 6000 (datasheet) vs 4000 (extech.com table); resistance 60 MΩ (datasheet, manual) vs 40 MΩ (extech.com); batteries 2 × AA (manual, datasheet) vs 2 × AAA (extech.com); weight 370 g (datasheet) vs 407 g (manual). IP and drop not stated. Photo: official extech.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier HTTP 403: https://www.extech.com/products/ex355/ now loads directly, clean studio shot printed "EXTECH", "True RMS MultiMeter", "EX355", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-29 (ships from Amazon).
    name: "Extech EX355",
    verifiedAt: "2026-10-29",
    image: "https://www.extech.com/netx-assets/ex355_web/",
    rating: 4.4,
    bottomLine: "A compact True RMS meter with LoZ, a low-pass filter, NCV, µA ranges and temperature, rated CAT III 600V.",
    verdict:
      "The Extech EX355 packs LoZ for ghost voltages, a low-pass filter for drive outputs, a built-in non-contact voltage detector and a Type K input (-40 to 1000°C) into a CAT III 600V meter. Current starts at a 600.0 µA range and runs to 10 A, capacitance reaches 60.00 mF and frequency 10 MHz, and Extech quotes ±0.5% basic DC volts with a 3-year warranty. Extech's own documents disagree on several basics: the datasheet says 6000 counts and 60 MΩ while extech.com's table says 4000 counts and 40 MΩ; the manual says 2 × AA while the web page says 2 × AAA; and the weight is 370 g in the datasheet against 407 g in the manual. IP and drop ratings are not stated, and it stops at 600 V with no CAT IV rating.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±0.5% basic DC V" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes" },
      { label: "Best for", value: "Field techs on branch circuits, drives and HVAC" },
    ],
    pros: ["LoZ, low-pass filter and NCV in one meter", "600.0 µA range plus Type K temperature", "3-year warranty, about 130 h battery life"],
    cons: ["CAT III 600V only, no CAT IV", "Extech's sources conflict on counts, resistance range and battery type", "IP and drop ratings not stated"],
    ctaHref: "https://www.amazon.com/dp/B01AIUCPM2?tag=ohmsavvy-20",
  },
  {
    badge: "Best Waterproof Industrial Extech",
    // Specs per extech.com (https://www.extech.com/products/ex505a/), the EX5xxA Series datasheet (Rev. 1/24/24, flir.netx.net asset 61332) and the EX505A user manual (flir.netx.net asset 62804): 6000 counts, True RMS, CAT IV 600V / CAT III 1000V (manual), 1000 V AC/DC, DC V ±(0.5% + 5), 600.0 µA to 10.00 A, 60 MΩ, 99.99 mF, frequency to 10 MHz, Type K -20 to 760°C (supplied probe rated 250°C), AC V bandwidth 50 Hz–1 kHz sine or 50/60 Hz all waveforms, one 9 V, IP67, 2 m drop, 365 g, 3-year warranty. Datasheet: LoZ and low-pass filter "--" on the EX505A (EX520A/EX530A only). Conflicts: resistance 60 MΩ (datasheet, manual) vs 40 MΩ (extech.com); a datasheet bullet says 0.09% accuracy while its table says ±0.5% (we use the manual's ±(0.5% + 5)). NCV not stated. Photo: official extech.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier HTTP 403: https://www.extech.com/products/ex505a/ now loads directly, clean studio shot printed "EXTECH", "True RMS Industrial MultiMeter", "EX505A", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-29 (FBA, low stock).
    name: "Extech EX505A",
    verifiedAt: "2026-10-29",
    image: "https://www.extech.com/netx-assets/ex505a_web/",
    rating: 4.5,
    bottomLine: "An IP67, CAT IV 600V True RMS meter that survives a 2 m drop, with µA to 10 A and temperature, but no LoZ or filter.",
    verdict:
      "The Extech EX505A replaces the discontinued EX505. It is a 6000-count True RMS meter in a double-molded IP67 housing, drop-tested to 2 m and rated CAT IV 600V / CAT III 1000V per its manual. It reads 1000 V AC/DC at ±(0.5% + 5) DC, current from a 600.0 µA range to 10 A, resistance to 60 MΩ, capacitance to 99.99 mF, frequency, duty cycle and Type K temperature (-20 to 760°C, though the supplied probe is rated to 250°C). It runs on one 9 V battery, weighs 365 g and carries a 3-year warranty. Extech's datasheet gives LoZ and the low-pass filter only to the EX520A and EX530A, and AC volts are specified for 50 Hz–1 kHz sine or 50/60 Hz for other waveforms. One datasheet bullet claims 0.09% accuracy (that's the EX520A's figure), and extech.com lists 40 MΩ against 60 MΩ in the manual.",
    specs: [
      { label: "Accuracy", value: "True RMS, 6,000-count, ±(0.5% + 5) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Wet, dusty or rough industrial sites" },
    ],
    pros: ["IP67 waterproof and dustproof, 2 m drop", "CAT IV 600V / CAT III 1000V, 1000 V AC/DC", "600.0 µA to 10 A, temperature, 3-year warranty"],
    cons: ["No LoZ or low-pass filter (EX520A/EX530A only)", "AC specified only to 1 kHz sine, 50/60 Hz otherwise", "Supplied thermocouple rated only to 250°C"],
    ctaHref: "https://www.amazon.com/dp/B0D42GP9J8?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Extech for Microamps and Temperature",
    // Specs per extech.com (https://www.extech.com/products/ex430a/), the EX400A Series datasheet (Rev. 1/9/18, flir.netx.net asset 51812) and the EX430A user manual (v6.0 7/16, flir.netx.net asset 67303): 4000 counts, True RMS, autoranging, CAT III 600V, 600 V AC/DC, 400 µA to 10 A ranges at 0.1 µA resolution, 40 MΩ, 100 µF, 10 MHz, duty cycle 0.1–99.9%, Type K -20 to 750°C, DC V ±(0.3% + 2) on 400 mV, ACV bandwidth 50 Hz–1 kHz, one 9 V, 342 g with holster. Conflicts: resistance 40 MΩ (datasheet) vs 20 MΩ (extech.com table); DCV ±0.3% (datasheet, manual 400 mV range) vs ±0.5% (extech.com); warranty 1 year (manual) vs 2 years (extech.com) vs 3 years (datasheet). LoZ, NCV and logging not stated. Photo: official extech.com product image, verified by eye 2026-12-26 (real-browser retry past the earlier HTTP 403: https://www.extech.com/products/ex430a/ now loads directly, clean studio shot printed "EXTECH", "True RMS Multimeter", "EX430A", matching the exact Pick). The Amazon listing photo was removed under the Associates image rules; this maker photo replaces the placeholder. Amazon-buyable 2026-10-29 (FBA).
    name: "Extech EX430A",
    verifiedAt: "2026-10-29",
    image: "https://www.extech.com/netx-assets/ex430a_web/",
    rating: 4.2,
    bottomLine: "A 4000-count True RMS Extech with 0.1 µA resolution, temperature and 10 MHz frequency, rated CAT III 600V.",
    verdict:
      "The Extech EX430A is a 4000-count, autoranging True RMS meter rated CAT III 600V. Its current input starts at a 400 µA range with 0.1 µA resolution and runs to 10 A, and it adds capacitance to 100 µF, frequency to 10 MHz, duty cycle and Type K temperature (-20 to 750°C) with a bead probe in the box. The manual gives ±(0.3% + 2) on the 400 mV DC range. Extech's sources disagree: extech.com lists ±0.5% DC volts and 20 MΩ, the datasheet ±0.3% and 40 MΩ, and the warranty appears as 1 year (manual), 2 years (web page) and 3 years (datasheet). LoZ and NCV are not stated, capacitance stops at 100 µF, and it runs on one 9 V battery at 342 g with holster.",
    specs: [
      { label: "Accuracy", value: "True RMS, 4,000-count, ±(0.3% + 2) on 400 mV DC" },
      { label: "Safety rating", value: "CAT III 600V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "HVAC controls, flame sensors and bench work" },
    ],
    pros: ["0.1 µA resolution on a 400 µA range", "Type K temperature probe and 10 MHz frequency", "Holster with test lead holder and tilt stand"],
    cons: ["CAT III 600V only, no CAT IV", "Capacitance tops out at 100 µF", "Warranty stated as 1, 2 or 3 years depending on the Extech source"],
    ctaHref: "https://www.amazon.com/dp/B0000WU1AC?tag=ohmsavvy-20",
  },
  {
    badge: "Best Hioki for Drives and Instrumentation",
    // Specs per hioki.com (https://www.hioki.com/sg-en/products/testers/dmm-3/id_5777) and the Hioki DT4200 series brochure (https://www.hioki.com/sg-en/download/32992): 6000 counts, True RMS, CAT IV 600V / CAT III 1000V, 1000 V AC/DC, DC V ±(0.3% rdg + 3 dgt), DC A 60.00 mA to 10.00 A, AC A 600.0 mA to 10.00 A (no µA), 60 MΩ, 10.00 mF, frequency to 99.99 kHz, no temperature, AUTO V low-impedance mode (900 kΩ), AC voltage detection (Hi 40–600 V, Lo 80–600 V), low-pass filter (digital, 100/500 Hz pass-band), 4–20 mA percentage display, AC clamp input with optional probes (10–1000 A), USB via optional DT4900-01, 4 × AAA (LR03), about 130 h, 390 g with batteries and holster, IP40 (operating), drop proof (height not stated), operating -25 to 65°C, 3-year warranty. Brochure DC A table has a DT4256-only footnote of ±(1.8% rdg + 15 dgt) whose range is ambiguous. Photo: maker image from https://www.hioki.com/system/files/image/2021-06/DT4256_1__0.png, shows "HIOKI ... True RMS DT4256 DIGITAL MULTIMETER ... CAT IV 600V CAT III 1000V". Amazon-buyable 2026-10-29 (FBA, low stock).
    name: "Hioki DT4256",
    verifiedAt: "2026-10-29",
    image: "https://www.hioki.com/system/files/image/2021-06/DT4256_1__0.png",
    rating: 4.6,
    bottomLine: "A CAT IV 600V Hioki with a low-pass filter, AUTO V low-impedance mode, voltage detection and a 4–20 mA percent display.",
    verdict:
      "The Hioki DT4256 is a 6000-count True RMS meter rated CAT IV 600V / CAT III 1000V, built around electrical and instrumentation work. It reads 1000 V AC/DC at ±(0.3% rdg + 3 dgt) DC, has a digital low-pass filter (100 Hz or 500 Hz pass-band) for inverter outputs, an AUTO V low-impedance mode (900 kΩ) that picks AC or DC itself, built-in AC voltage detection, and a dual display that shows a 4–20 mA signal as a percentage of span. DC current runs from a 60.00 mA range to 10 A and AC current from 600.0 mA, so there is no microamp range, and there is no temperature function. It adds 60 MΩ, capacitance to 10.00 mF, frequency to 99.99 kHz and an input for Hioki's optional AC clamp probes. Hioki rates it IP40 and drop proof (height not stated), with a 3-year warranty, 4 × AAA cells and 390 g with holster. USB needs the optional DT4900-01 package.",
    specs: [
      { label: "Accuracy", value: "True RMS, 6,000-count, ±(0.3% + 3) DC V" },
      { label: "Safety rating", value: "CAT IV 600V / CAT III 1000V" },
      { label: "Auto-ranging", value: "Yes (manual RANGE)" },
      { label: "Best for", value: "Drives, panels and 4–20 mA instrumentation" },
    ],
    pros: ["Low-pass filter plus AUTO V low-impedance mode", "4–20 mA percentage display and AC voltage detection", "CAT IV 600V, 3-year warranty, -25 to 65°C operation"],
    cons: ["No microamp range; DC current starts at 60 mA", "No temperature function", "IP40 only; drop height not stated"],
    ctaHref: "https://www.amazon.com/dp/B011DESFZS?tag=ohmsavvy-20",
  },
  {
    badge: "Best Standalone Insulation Tester",
    // Specs per fluke.com (Fluke 1507 product page and spec table, checked 2026-11-28): insulation test 50/100/250/500/1000 V (+20% / -0%), 0.01 MΩ to 10 GΩ, accuracy ±(3% + 5) at 50/100 V, ±(1.5% + 5) at 250/500 V and at 1000 V to 2000 MΩ, ±(10% + 3) above 2000 MΩ; 1 mA nominal test current; max capacitive load 1 µF; auto discharge <0.5 s for 1 µF or less; test inhibited above 30 V; automatic PI and DAR; Compare (pass/fail); earth bond 20.00 Ω to 20.00 kΩ, ±(1.5% + 3), >200 mA, open-circuit 4-8 V; AC/DC volts 600.0 V range, ±(2% + 3) at 50-400 Hz, 3 MΩ input; remote probe included; CAT IV 600V; IP40; 4 × AA, at least 1000 insulation tests and 2500 earth-bond measurements; 5.0 x 10.0 x 20.3 cm; 550 g; one-year warranty. Not a multimeter: no current, capacitance or frequency. Photo: maker image from https://media.fluke.com/2882fbd6-a477-4823-8210-b108002ddc22_original__size.jpg, shows "FLUKE 1507 INSULATION TESTER". Amazon-buyable 2026-11-28.
    name: "Fluke 1507",
    verifiedAt: "2026-11-28",
    image: "https://media.fluke.com/2882fbd6-a477-4823-8210-b108002ddc22_original__size.jpg",
    rating: 4.5,
    bottomLine: "A dedicated 50–1000 V insulation tester reading to 10 GΩ, with PI/DAR, pass/fail compare and a 200 mA earth-bond test.",
    verdict:
      "The Fluke 1507 is a megohmmeter, not a multimeter. It tests insulation at 50, 100, 250, 500 and 1000 V from 0.01 MΩ to 10 GΩ, works out polarization index and dielectric absorption ratio automatically, and has a Compare function that flags pass or fail against a limit for repetitive tests. A low-resistance earth-bond range from 20.00 Ω to 20.00 kΩ uses more than 200 mA of test current, and a remote probe is included. It also reads AC/DC voltage to 600 V at ±(2% + 3) to confirm a circuit is dead. It doesn't measure current, capacitance or frequency, and Fluke gives it a one-year warranty.",
    specs: [
      { label: "Accuracy", value: "±(1.5% + 5) at 250–1000 V (to 2000 MΩ)" },
      { label: "Safety rating", value: "CAT IV 600V" },
      { label: "Auto-ranging", value: "Yes (insulation ranges)" },
      { label: "Best for", value: "Motor, cable and panel insulation tests" },
    ],
    pros: ["Five test voltages, 50 V to 1000 V, up to 10 GΩ", "Automatic PI/DAR and pass/fail Compare", "200 mA earth-bond resistance test and remote probe"],
    cons: ["Not a multimeter: no current, capacitance or frequency", "One-year warranty", "Voltage reading only ±(2% + 3)"],
    ctaHref: "https://www.amazon.com/dp/B000X4O9WI?tag=ohmsavvy-20",
  },
  {
    badge: "Best Compact AC/DC Clamp",
    // Specs per fluke.com (Fluke 325 product page and spec table, checked 2026-11-28): True RMS; AC current 40.00 / 400.0 A, ±(2% + 5) 45-65 Hz, ±(2.5% + 5) 65-400 Hz; DC current 40.00 / 400.0 A, ±(2% + 5); AC V 600.0 V ±(1.5% + 5); DC V 600.0 V ±(1.0% + 5); resistance 400.0 Ω / 4000 Ω / 40.00 kΩ ±(1.0% + 5); continuity ≤30 Ω; capacitance to 1000 µF; frequency 5.0-500.0 Hz; contact temperature -10.0 to 400.0 °C with Type K thermocouple included; max wire 30 mm (600 MCM); backlight, hold, Min/Max; CAT III 600V / CAT IV 300V; 2 × AAA; 207 x 75 x 34 mm; 283 g; two-year warranty; TL75 leads and soft case included. Display counts and battery life not stated. Photo: maker image from https://media.fluke.com/f713fa00-6533-4029-96ce-b108002e0aa5_original__size.jpg, shows "FLUKE 325 TRUE RMS CLAMP METER". Amazon-buyable 2026-11-28.
    name: "Fluke 325",
    verifiedAt: "2026-11-28",
    image: "https://media.fluke.com/f713fa00-6533-4029-96ce-b108002e0aa5_original__size.jpg",
    rating: 4.6,
    bottomLine: "Fluke's smallest AC/DC clamp: 400 A both ways, plus temperature, capacitance, frequency and Min/Max in 283 g.",
    verdict:
      "The Fluke 325 adds DC current to the 323's formula. It clamps 400 A AC or DC, reads 600 V AC/DC, resistance to 40 kΩ, capacitance to 1000 µF, frequency from 5 to 500 Hz and contact temperature from -10 to 400 °C with the included Type K probe, and it has a backlight, Min/Max and hold. The jaws take a conductor up to 30 mm. It is rated CAT III 600V / CAT IV 300V and runs on two AAA cells with a two-year warranty. The limits are the 600 V ceiling, no inrush, no LoZ and no wireless logging, which is where the 375 FC comes in.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(2% + 5) A at 45–65 Hz" },
      { label: "Safety rating", value: "CAT III 600V / CAT IV 300V" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "AC/DC current, HVAC and solar DC checks" },
    ],
    pros: ["Clamps DC as well as AC current, to 400 A", "Temperature, capacitance and frequency built in", "Backlight and Min/Max in a 283 g body"],
    cons: ["600 V maximum and CAT IV only to 300 V", "No inrush, LoZ or wireless logging", "Display counts and battery life not stated"],
    ctaHref: "https://www.amazon.com/dp/B0091EXB2A?tag=ohmsavvy-20",
  },
  {
    badge: "Best 600 A Wireless Clamp",
    // Specs per fluke.com (Fluke 375 FC product page and spec table, checked 2026-11-28): True RMS; AC current (jaw) 600.0 A, ±(2% + 5) 10-100 Hz, ±(2.5% + 5) 100-500 Hz; DC current 600.0 A ±(2% + 5); AC to 2500 A with the optional iFlex probe (not included), ±(3% + 5) 5-500 Hz; AC V 1000 V ±(1.5% + 5) 20-500 Hz; DC V 1000 V ±(1% + 5); mV DC 500.0 mV; resistance 60 kΩ ±(1% + 5); capacitance 1000 µF ±(1% + 4); frequency 5.0-500.0 Hz; Min/Max/Avg and inrush; VFD low-pass filter; jaw opening 34 mm; Fluke Connect over Bluetooth; CAT III 1000V / CAT IV 600V; IP30 (non-operating); 2 × AA; 249 x 85 x 45 mm; 395 g; three-year warranty; TL75 leads and soft case included. No temperature function; display counts, LoZ and battery life not stated. Photo: maker image from https://media.fluke.com/6cdecd59-cb0b-43ed-aafa-b108002e1b3d_original__size.jpg, shows "FLUKE 375 FC TRMS CLAMP METER". Amazon-buyable 2026-11-28.
    name: "Fluke 375 FC",
    verifiedAt: "2026-11-28",
    image: "https://media.fluke.com/6cdecd59-cb0b-43ed-aafa-b108002e1b3d_original__size.jpg",
    rating: 4.6,
    bottomLine: "A 600 A AC/DC clamp rated to 1000 V with inrush, a VFD filter and Fluke Connect logging; iFlex extends it to 2500 A.",
    verdict:
      "The 375 FC is the industrial step up from Fluke's 32x clamps. Its jaws read 600 A AC or DC, voltage goes to 1000 V AC/DC, and the safety rating is CAT III 1000V / CAT IV 600V, so it suits commercial panels, drives and solar arrays. It records inrush and Min/Max/Avg, has a low-pass filter for variable-frequency drive outputs, measures millivolts, resistance to 60 kΩ, capacitance to 1000 µF and frequency, and sends readings to a phone over Fluke Connect. An optional iFlex probe, sold separately, reads AC current to 2500 A on big or awkward conductors. It has no temperature function and the case is only IP30.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(2% + 5) A at 10–100 Hz" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "Commercial panels, motors, drives, PV" },
    ],
    pros: ["600 A AC/DC jaw, 1000 V AC/DC, CAT IV 600V", "Inrush, Min/Max/Avg and a VFD low-pass filter", "Fluke Connect logging; iFlex input to 2500 A"],
    cons: ["iFlex probe not included", "No temperature measurement", "IP30 only (non-operating)"],
    ctaHref: "https://www.amazon.com/dp/B017OVC1U4?tag=ohmsavvy-20",
  },
  {
    badge: "Best High-Current Clamp with iFlex",
    // Specs per fluke.com (Fluke 376 FC product page and spec table, checked 2026-11-28): True RMS; AC current (jaw) 999.9 A, ±(2% + 5) 10-100 Hz, ±(2.5% + 5) 100-500 Hz; DC current 999.9 A ±(2% + 5); iFlex AC to 2500 A, ±(3% + 5) 5-500 Hz, iFlex probe included (18 in or 36 in by model); AC V 1000 V ±(1% + 5) 20-500 Hz; DC V 1000 V ±(1% + 5); mV DC 500.0 mV; resistance 60 kΩ ±(1% + 5); capacitance 1000 µF ±(1% + 4); frequency 5.0-500.0 Hz; inrush and Min/Max/Avg; low-pass (VFD) filter; jaw opening 34 mm; Fluke Connect over Bluetooth; CAT III 1000V / CAT IV 600V; IP30 (non-operating); 2 × AA; 249 x 85 x 45 mm; 395 g; TL75 leads, TPAK magnetic strap and soft case included. Warranty, temperature function, display counts and battery life not stated on the product page. Photo: maker image from https://media.fluke.com/e4e8693a-6956-4629-b009-b108002e8701_original__size.jpg, shows "FLUKE 376 FC TRMS CLAMP METER" (box-contents shot with iFlex probe, case and leads). Amazon-buyable 2026-11-28.
    name: "Fluke 376 FC",
    verifiedAt: "2026-11-28",
    image: "https://media.fluke.com/e4e8693a-6956-4629-b009-b108002e8701_original__size.jpg",
    rating: 4.6,
    bottomLine: "A 999.9 A AC/DC clamp rated CAT IV 600V, shipped with an iFlex probe for AC current to 2500 A and Fluke Connect logging.",
    verdict:
      "The 376 FC is built for big conductors. The jaws read 999.9 A AC or DC, and the included iFlex flexible probe wraps around bus bars and bundled cables to read AC current up to 2500 A. Voltage goes to 1000 V AC/DC at ±(1% + 5), and it adds inrush, Min/Max/Avg, a low-pass filter for drive outputs, millivolts, resistance to 60 kΩ, capacitance to 1000 µF and frequency. Readings go to a phone over Fluke Connect, and a magnetic strap is in the box. It is rated CAT III 1000V / CAT IV 600V. It has no temperature or microamp function, so it isn't an HVAC flame-sensor tool, and the case is only IP30.",
    specs: [
      { label: "Accuracy", value: "True RMS, ±(2% + 5) A at 10–100 Hz" },
      { label: "Safety rating", value: "CAT III 1000V / CAT IV 600V" },
      { label: "Auto-ranging", value: "Not stated" },
      { label: "Best for", value: "Switchgear, feeders, large motors and PV" },
    ],
    pros: ["999.9 A AC/DC jaw plus included iFlex to 2500 A AC", "Inrush, Min/Max/Avg, VFD filter and Fluke Connect", "CAT IV 600V with a TPAK magnetic strap"],
    cons: ["No temperature or microamp range", "Warranty not stated on Fluke's product page", "IP30 only (non-operating)"],
    ctaHref: "https://www.amazon.com/dp/B017OVC2QM?tag=ohmsavvy-20",
  },
];
