import { RoundupHero } from "@/components/RoundupHero";
import { ContentLinks } from "@/components/ContentLinks";
import Link from "@/components/AppLink";
import { ReviewArticle, type Pick } from "@/components/ReviewArticle";
import { BarChart, DataTable, Figure } from "@/components/HowTo";
import { buildMetadata } from "@/lib/metadata";
import { SCOPE_TOPICS } from "@/lib/sources";

const linkClass = "text-accent hover:underline";

export const metadata = buildMetadata({
  title: "Best Oscilloscopes for Beginners in 2026",
  description: "Bandwidth, sample rate, and channel count explained simply — an honest comparison of the best beginner-friendly oscilloscopes.",
  path: "/oscilloscopes/best-beginner-oscilloscopes",
});

export const picks: Pick[] = [
  {
    badge: "Best Overall",
    // Specs per rigolna.com and the DS1000Z datasheet: 50MHz, 4 channels, 1 GSa/s single channel (250 MSa/s with 3–4 on), 7-inch display.
    name: "Rigol DS1054Z",
    image: "https://valuetronics.com/cdn/shop/files/rigol_ds1054z-new_grande.jpg",
    rating: 4.8,
    bottomLine: "The default beginner oscilloscope recommendation for years, and still worth it.",
    verdict:
      "The DS1054Z has been the default recommendation for beginner oscilloscopes for years, and for good reason — 4 channels and 50MHz of bandwidth at a genuinely approachable price.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Hobbyists, students, general electronics" },
    ],
    pros: ["4 channels at this price is rare", "Large, clear 7-inch display", "Strong community support and documentation"],
    cons: ["Menu navigation has a learning curve", "Bandwidth is modest for RF work"],
    ctaHref: "https://www.amazon.com/dp/B012938E76?tag=ohmsavvy-20",
    handsOnTested: true,
  },
  {
    badge: "Best Budget",
    name: "FNIRSI DSO152",
    image: "https://e42.psgsm.net/tb.com/p/916295/480/digital-oscilloscope-fnirsi-dso152-2.jpg",
    rating: 4.1,
    bottomLine: "A genuinely pocket-sized scope for quick diagnostics — not a bench replacement.",
    verdict:
      "A genuinely pocket-sized oscilloscope for basic signal checking — not a replacement for a bench scope, but a surprisingly capable tool for quick diagnostics on the go.",
    specs: [
      { label: "Bandwidth", value: "200kHz" },
      { label: "Channels", value: "1" },
      { label: "Sample rate", value: "2.5 MSa/s" },
      { label: "Best for", value: "Basic diagnostics, learning the fundamentals" },
    ],
    pros: ["Extremely affordable entry point", "Genuinely pocket-sized", "Good for learning basic waveform concepts"],
    cons: ["Single channel limits comparison work", "Bandwidth too low for anything beyond basic/audio-range signals"],
    ctaHref: "https://www.amazon.com/dp/B0FKN1S22Y?tag=ohmsavvy-20",
  },
  {
    badge: "Best for Growing Into",
    // Specs per siglentna.com (SDS1104X-E): 100MHz, 4 channels, 1 GSa/s (500 MSa/s per channel with all on).
    name: "Siglent SDS1104X-E",
    image: "https://valuetronics.com/cdn/shop/files/siglent_sds1104x-e.jpg",
    rating: 4.8,
    bottomLine: "More bandwidth and a better UI than the Rigol, for projects that will get more demanding.",
    verdict:
      "Double the Rigol's bandwidth (100MHz vs 50MHz) and twice its per-channel sample rate with three or four channels on (500 MSa/s vs 250 MSa/s), with a well-regarded user interface. A strong pick for anyone who expects their projects to get more demanding over time.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Intermediate hobbyists, future-proofing" },
    ],
    pros: ["Higher bandwidth headroom than entry-level scopes", "Well-regarded, intuitive UI", "Strong value at the 100MHz tier"],
    cons: ["Pricier than the Rigol DS1054Z", "Overkill for pure beginners"],
    ctaHref: "https://www.amazon.com/dp/B0771N1ZF9?tag=ohmsavvy-20",
    handsOnTested: true,
  },
  {
    badge: "Best Compact Bench Option",
    name: "Hantek DSO2D10",
    // Specs per hantek.com (DSO2D10): 100MHz, 2 channels, 1 GSa/s, 7-inch 800×480, 1-channel 25 MHz generator.
    // Main photo of this exact Amazon listing (ASIN in ctaHref), verified by eye.
    image: "", // Amazon-hosted photo removed 2026-12-11 (Associates image rules); no verified maker photo of this exact model
    rating: 4.3,
    bottomLine: "An oscilloscope and waveform generator in one unit — practical for space-limited benches.",
    verdict:
      "Combines an oscilloscope and waveform generator in one compact unit — a practical two-in-one for hobbyists who don't have bench space for separate instruments.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Space-limited benches, combined testing" },
    ],
    pros: ["Built-in waveform generator saves bench space", "Solid 100MHz bandwidth for the price", "Compact footprint"],
    cons: ["Only 2 channels, vs. 4 on the Rigol and Siglent", "The built-in generator is single-channel (25 MHz)"],
    ctaHref: "https://www.amazon.com/dp/B0D6B7HRMG?tag=ohmsavvy-20",
    unavailable: {
      note: "Amazon lists the Hantek DSO2D10 as currently unavailable (checked 2026-12-30). The Siglent SDS1202X-E is the closest in-stock two-channel bench alternative, though it has no built-in signal generator.",
      alternative: "Siglent SDS1202X-E",
    },
  },
  {
    badge: "Best 12-bit Upgrade",
    // Specs per rigolna.com (DHO800 series page and datasheet). Photo: main image of the exact Amazon listing (B0CGHQHQN7), panel reads "DHO804".
    name: "Rigol DHO804",
    image: "", // No verified maker photo of this exact model: rigol.com/mall.rigol.com's DHO800 photo reads "DHO814" (wrong variant); re-checked 2026-12-27 against Rigol's own DHO800_DataSheet_EN.pdf, which only shows one flagship hero photo for the whole family, labeled "DHO824" — same wrong-variant problem, no distinct DHO804 photo exists anywhere official.
    rating: 4.8,
    bottomLine: "Four channels, 12-bit resolution and a 7-inch touchscreen in a compact body that runs from USB-C power.",
    verdict:
      "The DHO804 brings 12-bit vertical resolution to a beginner budget: 70 MHz, four channels, up to 1.25 GSa/s and 25 Mpts with one channel on, a 7-inch 1024 × 600 capacitive touchscreen, HDMI output and serial decoding of UART, I2C, SPI, CAN and parallel buses. It is powered over USB-C, so it can run from a portable power source. There is no built-in signal generator or logic channels, and sample rate and memory fall as you enable more channels (312.5 MSa/s and 5 Mpts with all four on).",
    specs: [
      { label: "Bandwidth", value: "70MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1.25 GSa/s (1 ch); 312.5 MSa/s (4 ch)" },
      { label: "Best for", value: "Hobbyists who want 12-bit detail and a touchscreen" },
    ],
    pros: ["12-bit vertical resolution", "7-inch 1024 × 600 touchscreen and HDMI out", "USB-C powered, compact body"],
    cons: ["No built-in signal generator or logic channels", "Per-channel sample rate drops to 312.5 MSa/s with four channels on"],
    ctaHref: "https://www.amazon.com/dp/B0CGHQHQN7?tag=ohmsavvy-20",
    handsOnTested: true,
  },
  {
    badge: "Best 2-Channel Rigol",
    // Specs per rigolna.com and the DS1000Z-E datasheet (24 Mpts standard per the datasheet; the series page says 12M
    // standard). Photo: maker image from mall.rigol.com/oscilloscope/ds1102z-e.html (Rigol's official store), shows
    // "RIGOL DS1102 Z-E OSCILLOSCOPE".
    name: "Rigol DS1102Z-E",
    image: "https://alc-sh-ecdata.oss-cn-shanghai.aliyuncs.com/78d38ab6c71be0e71f5a5591548010fd.jpg",
    rating: 4.4,
    bottomLine: "Rigol's two-channel, 100 MHz benchtop with deep memory, for people who never need a third or fourth channel.",
    verdict:
      "The DS1102Z-E is a two-channel version of the DS1000Z platform with 100 MHz bandwidth: 1 GSa/s on one channel (500 MSa/s on two), 24 Mpts of memory per Rigol's datasheet, a 7-inch 800 × 480 display, up to 30,000 waveforms per second and standard decoding of UART, I2C, SPI and parallel buses. It has no built-in generator or digital channels. Choose it over the DS1054Z if bandwidth matters more to you than channel count.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (1 ch); 500 MSa/s (2 ch)" },
      { label: "Best for", value: "Two-channel debugging, students" },
    ],
    pros: ["100 MHz on two channels", "Deep memory: 24 Mpts per Rigol's datasheet", "Serial decoding included"],
    cons: ["Only 2 channels", "8-bit ADC (12-bit only in High Resolution mode)", "No built-in generator"],
    ctaHref: "https://www.amazon.com/dp/B08J3SDBDT?tag=ohmsavvy-20",
  },
  {
    badge: "Best 200MHz Value",
    // Specs per siglentna.com (SDS1000X-E series). Photo: official siglentna.com product image, verified by eye 2026-12-26.
    name: "Siglent SDS1202X-E",
    image: "https://siglentna.com/wp-content/uploads/2019/06/SDS1202X-1.jpg",
    rating: 4.5,
    bottomLine: "200 MHz on two channels with a fast 100,000 wfm/s update rate and standard serial decoding.",
    verdict:
      "The SDS1202X-E is the two-channel member of Siglent's X-E line with 200 MHz bandwidth: 1 GSa/s with one channel (500 MSa/s each with two), 14 Mpts of memory on one channel, 100,000 waveforms per second (400,000 in sequence mode), a 7-inch 800 × 480 display and standard I2C, SPI, UART, CAN and LIN trigger and decode. The MSO, AWG module, Bode plot and Wi-Fi options belong to the four-channel models, so don't count on them here.",
    specs: [
      { label: "Bandwidth", value: "200MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (1 ch); 500 MSa/s (2 ch)" },
      { label: "Best for", value: "Faster digital and switching work on two channels" },
    ],
    pros: ["200 MHz bandwidth", "100,000 wfm/s update rate", "Serial trigger and decode as standard"],
    cons: ["Only 2 channels", "No MSO, AWG or Bode plot (four-channel models only)", "Memory halves to 7 Mpts per channel with both on"],
    ctaHref: "https://www.amazon.com/dp/B06XZML6RD?tag=ohmsavvy-20",
  },
  {
    badge: "Best Basic Benchtop",
    // Specs per siglentna.com (SDS1000CML+ series). Siglent's Amazon listing says 1 Mpts memory; Siglent NA says 2
    // Mpts long-memory / 40 Kpts normal. Photo: maker image from siglent.com/products-overview/sds1000cml, shows
    // "SIGLENT SDS 1102CML+ Digital Storage Oscilloscope 100MHz 1GSa/s".
    name: "Siglent SDS1102CML+",
    image: "https://www.siglent.com/wp-content/uploads/2025/09/SDSCML-1.png",
    rating: 4.2,
    bottomLine: "A simple 100 MHz, two-channel benchtop with a frequency counter and pass/fail testing, but shallow memory.",
    verdict:
      "The SDS1102CML+ is an older, simpler Siglent benchtop: 100 MHz, two channels, 1 GSa/s real-time, a 7-inch 800 × 480 display, 32 automatic measurements, FFT, a 6-digit frequency counter and pass/fail testing. Its memory is the weak point: Siglent lists 40 Kpts in normal mode and 2 Mpts in long-memory mode (its Amazon listing says 1 Mpts). It suits learning the basics; for deeper captures the X-E series and Rigol's Z-E models offer far more memory.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Classrooms and basic waveform viewing" },
    ],
    pros: ["100 MHz on two channels", "6-digit frequency counter and pass/fail", "Still sold new by Siglent NA"],
    cons: ["Shallow memory: 40 Kpts normal, 2 Mpts long-memory", "Older platform without serial decoding", "Sources disagree on memory depth"],
    ctaHref: "https://www.amazon.com/dp/B01J1MQC3G?tag=ohmsavvy-20",
  },
  {
    badge: "Best 3-in-1 Handheld",
    // Specs per hantek.com (Hantek2000 series page). Photo: maker image from
    // hantek.com/products/handheld-oscilloscope/Hantek2000, shows "Hantek Hantek2D72 Handheld Oscilloscope".
    name: "Hantek 2D72",
    image: "https://www.hantek.com/uploadpic/hantek/image/20200610/20200610083644_864886636.jpg",
    rating: 4.3,
    bottomLine: "A handheld oscilloscope, multimeter and signal generator in one: 70 MHz, two channels, battery powered.",
    verdict:
      "The 2D72 combines a 70 MHz, two-channel oscilloscope (250 MSa/s on one channel), a 4,000-count multimeter and a one-channel signal generator (sine to 25 MHz) in a 624 g handheld with a stand and USB-C charging. The trade-offs are a 2.8-inch 320 × 240 screen and very short record length: 6K samples on one channel, 3K per channel with two. Hantek's site and the Amazon listing disagree on whether batteries are included.",
    specs: [
      { label: "Bandwidth", value: "70MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "250 MSa/s (1 ch); 125 MSa/s (2 ch)" },
      { label: "Best for", value: "Field service and portable kits" },
    ],
    pros: ["Scope, multimeter and generator in one handheld", "Sine output to 25 MHz", "Battery powered with USB-C charging"],
    cons: ["Small 2.8-inch screen", "Record length only 6K samples", "Battery inclusion differs between Hantek and the listing"],
    ctaHref: "https://www.amazon.com/dp/B0DYVD4YF6?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Handheld 3-in-1",
    // Specs per fnirsi.com (2C53T page) and FNIRSI's Amazon listing. Vertical resolution isn't stated by FNIRSI.
    name: "FNIRSI 2C53T",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-2c53t-50mhz-250mss-handheld-3in1-oscilloscope-multimeter-signal-generatordigital-oscilloscopefnirsifnirsi-3123073.jpg",
    rating: 4.1,
    bottomLine: "A low-cost two-channel handheld scope with a 19,999-count True RMS multimeter and a basic generator.",
    verdict:
      "The 2C53T pairs a 50 MHz, two-channel scope at 250 MS/s with a 19,999-count True RMS multimeter (to 1000V DC and 750V AC) and a simple function generator to 50 kHz, in a 300 g handheld with a 3,000 mAh battery. The scope side is basic: 1 Kpts record depth, a 2.8-inch 320 × 240 screen and a ±400V input limit, and FNIRSI doesn't state its vertical resolution. Its multimeter is stronger than the Hantek 2D72's; its scope and generator are weaker.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "250 MSa/s" },
      { label: "Best for", value: "Beginners who want a meter and scope in one" },
    ],
    pros: ["19,999-count True RMS multimeter built in", "Light: 300 g", "Built-in 3,000 mAh battery"],
    cons: ["1 Kpts record depth", "Generator tops out at 50 kHz", "Vertical resolution not stated"],
    ctaHref: "https://www.amazon.com/dp/B0D6VX6BFL?tag=ohmsavvy-20",
  },
  {
    badge: "Best Compact USB Scope",
    // Specs per picotech.com (PicoScope 2000 series page and datasheet). Photo: main image of the exact Amazon listing (B00GZMRZ3M); the case reads "PicoScope 2000 Series".
    name: "PicoScope 2204A",
    image: "", // Amazon-hosted photo removed 2026-12-11 (Associates image rules); no verified maker photo of this exact model
    rating: 4.3,
    bottomLine: "A pocket USB scope with Pico's polished software: serial decoding, spectrum analysis and a built-in generator.",
    verdict:
      "The 2204A is a two-channel, 10 MHz USB oscilloscope that uses your computer's screen through PicoScope 7 software on Windows, macOS or Linux. It samples at 100 MS/s on one channel (50 MS/s on two), has 8 kS of capture memory but can stream up to 100 MS over USB, and adds a function generator and AWG to 100 kHz, serial protocol decoding, a spectrum analyzer, mask testing and math channels. Its 10 MHz bandwidth limits it to audio, sensors and slower digital buses.",
    specs: [
      { label: "Bandwidth", value: "10MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "100 MS/s (1 ch); 50 MS/s (2 ch)" },
      { label: "Best for", value: "Laptop users, audio and slow digital buses" },
    ],
    pros: ["Polished PicoScope 7 software on Windows, macOS and Linux", "Serial decoding, spectrum analyzer and mask testing", "USB powered, under 0.2 kg"],
    cons: ["Only 10 MHz bandwidth", "8 kS capture memory (streaming aside)", "Needs a computer to use"],
    ctaHref: "https://www.amazon.com/dp/B00GZMRZ3M?tag=ohmsavvy-20",
  },
  {
    badge: "Best Lab-in-a-Box",
    // Specs per digilent.com (Analog Discovery 3 shop page). Buffer depth is not stated publicly; Digilent's spec pages were unreachable.
    name: "Digilent Analog Discovery 3",
    image: "https://cdn11.bigcommerce.com/s-7gavg/images/stencil/1280x1280/products/752/6126/AnalogDiscovery3-obl-2000__36112.1685545096.png?c=2",
    rating: 4.6,
    bottomLine: "A USB instrument that is a 14-bit two-channel scope, two-channel generator, 16-channel logic analyzer and power supply.",
    verdict:
      "The Analog Discovery 3 replaces a bench of instruments with one USB-C device and Digilent's free WaveForms software: a two-channel, 14-bit, 125 MS/s oscilloscope with 30+ MHz bandwidth (using the BNC adapter), a two-channel 14-bit waveform generator, 16 digital I/O lines for logic analysis and pattern generation with SPI, I2C, UART and CAN decoding, programmable ±5V supplies, and spectrum, network and impedance analyzers. It needs a computer, and Digilent doesn't publish its buffer size on the shop page.",
    specs: [
      { label: "Bandwidth", value: "30+ MHz (with BNC adapter)" },
      { label: "Channels", value: "2 analog + 16 digital" },
      { label: "Sample rate", value: "125 MS/s per channel" },
      { label: "Best for", value: "Students and embedded developers" },
    ],
    pros: ["14-bit scope and two-channel 14-bit generator", "16-channel logic analyzer and protocol decoding", "Programmable ±5V supplies"],
    cons: ["Needs a computer to use", "Full bandwidth needs the BNC adapter", "Buffer size not published on the shop page"],
    ctaHref: "https://www.amazon.com/dp/B0C4L59R83?tag=ohmsavvy-20",
  },
  {
    badge: "Best 2-Channel 12-bit",
    // Specs per Rigol's DHO800 datasheet (overview table). Amazon-buyable (In Stock) 2026-10-24. Photo: maker image
    // from mall.rigol.com/oscilloscope/dho802.html (Rigol's official store), shows "RIGOL DHO802 70MHz DIGITAL
    // OSCILLOSCOPE 1.25GSa/s 12bit".
    name: "Rigol DHO802",
    image: "https://alc-sh-ecdata.oss-cn-shanghai.aliyuncs.com/512c4a0a9a7897d1da9a2d86e6823745.png?x-oss-process=image/resize,w_1200,h_1200",
    rating: 4.6,
    bottomLine: "The two-channel DHO800: 12-bit resolution, a 7-inch touchscreen and USB-C power for a lower price than the four-channel DHO804.",
    verdict:
      "The DHO802 is the two-channel model of Rigol's DHO800 series: 70 MHz, 12-bit vertical resolution, 1.25 GSa/s with one channel on (625 MSa/s with both) and 25 Mpts of memory on one channel (10 Mpts on both). It has a 7-inch 1024 × 600 capacitive touchscreen, HDMI output, LAN and standard decoding of parallel, UART, I2C, SPI and CAN, and it runs from a USB-C 15 V supply. There is no built-in signal generator and no logic channels.",
    specs: [
      { label: "Bandwidth", value: "70MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1.25 GSa/s (1 ch); 625 MSa/s (2 ch)" },
      { label: "Best for", value: "Two-channel work that benefits from 12-bit detail" },
    ],
    pros: ["12-bit vertical resolution", "7-inch 1024 × 600 touchscreen with HDMI out", "Standard serial decoding (UART, I2C, SPI, CAN)"],
    cons: ["Two channels only", "No built-in signal generator or logic channels"],
    ctaHref: "https://www.amazon.com/dp/B0CGHQ2STR?tag=ohmsavvy-20",
  },
  {
    badge: "Best Basic 100MHz Bench",
    // Specs per Hantek's DSO5000P datasheet and product page (record length: datasheet says 24K, product page and
    // launch notice say 40K). Amazon-buyable 2026-10-24 (sold by a third-party seller, fulfilled by Amazon). Photo:
    // maker image from hantek.com/products/oscilloscope/DSO5000P, shows "Hantek DSO5102P 2 CHANNEL DIGITAL STORAGE
    // OSCILLOSCOPE".
    name: "Hantek DSO5102P",
    image: "https://www.hantek.com/uploadpic/hantek/image/20200606/20200606100121_212640283.jpg",
    rating: 4.2,
    bottomLine: "A plain two-channel, 100 MHz mains benchtop with a 7-inch screen, for straightforward bench measurements.",
    verdict:
      "The DSO5102P is a conventional two-channel benchtop: 100 MHz, 1 GSa/s real-time, 8-bit, a 7-inch 800 × 480 display and mains power. Hantek lists edge, pulse-width, video, slope and overtime triggers, math and FFT, 32 automatic measurements and pass/fail testing. Hantek's own record-length figures disagree (24K in the datasheet, 40K on the product page), and it lists no serial decoding, generator or logic channels.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (real-time)" },
      { label: "Best for", value: "Basic two-channel bench work on mains power" },
    ],
    pros: ["100 MHz bandwidth", "7-inch 800 × 480 display", "Math, FFT and 32 automatic measurements"],
    cons: ["Short record length (24K–40K per Hantek's own sources)", "No serial decoding, generator or logic channels listed"],
    ctaHref: "https://www.amazon.com/dp/B071P97RLC?tag=ohmsavvy-20",
  },
  {
    badge: "Best Slim Benchtop",
    // Specs per OWON's SDS1000 series product page and technical specification. No photo: neither the exact Amazon listing (B0781CXRP5) nor OWON's page shows a unit marked "SDS1102" (the main image is an SDS1022), so no image is used. Amazon-buyable (In Stock) 2026-10-24.
    // Photo (owner rule 2026-10-24: buyable on Amazon → use the listing photo): gallery image of the exact listing B0781CXRP5: an SDS1000-series front panel with a blank model badge (no model printed). The main image and other gallery shots show an SDS1022, so they are not used.
    name: "OWON SDS1102",
    image: "", // No verified maker photo of this exact model: re-checked 2026-12-27 on en.owon.com.cn's live SDS1000-series page — all 8 gallery photos (front, back, side, every angle) read "SDS1202" on the front panel, none say "SDS1102". No distinct photo exists for this model.
    rating: 4.2,
    bottomLine: "A slim, light two-channel 100 MHz benchtop with a 7-inch screen and simple controls.",
    verdict:
      "OWON's SDS1102 offers 100 MHz on two channels with 1 GSa/s real-time sampling, 8-bit resolution and a 7-inch 800 × 480 display in a slim body (OWON lists 301 × 152 × 70 mm and about 1.1 kg). Its record length is short at 10K points, triggering is limited to edge and video, and it has no generator, logic channels or serial decoding.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (real-time)" },
      { label: "Best for", value: "A compact two-channel bench scope" },
    ],
    pros: ["100 MHz on two channels", "Slim, light body (about 1.1 kg)", "7-inch 800 × 480 display"],
    cons: ["10K-point record length", "Edge and video triggers only; no serial decoding or generator"],
    ctaHref: "https://www.amazon.com/dp/B0781CXRP5?tag=ohmsavvy-20",
  },
  {
    badge: "Best Isolated USB Scope",
    // Specs per OWON's VDS series product page and datasheet (the Amazon bullets quote series-level figures that don't apply to this model; OWON lists 25 MHz, 100 MSa/s and 5K for the VDS1022I). Photo: main image of the exact Amazon listing (B07PRT5WMJ), device reads "VDS1022I". Amazon-buyable 2026-10-24.
    name: "OWON VDS1022I",
    image: "", // No verified maker photo of this exact model: re-checked 2026-12-27 — en.owon.com.cn's current site has no VDS1022(I) product page at all, only a legacy software-download reference (the model was superseded by the VDS2000 series). No photo to find.
    rating: 4.1,
    bottomLine: "A small, USB-powered two-channel PC oscilloscope with an isolated USB connection, for laptop-based work.",
    verdict:
      "The VDS1022I is a PC oscilloscope with no screen of its own: two channels at 25 MHz and 100 MSa/s, 8-bit, 5K points of memory, powered from USB with an isolated USB 2.0 link to your computer. OWON lists edge, pulse, video, slope and alternate triggers plus math and FFT, all used through OWON's PC software. It weighs 0.26 kg.",
    specs: [
      { label: "Bandwidth", value: "25MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "100 MSa/s" },
      { label: "Best for", value: "Laptop-based debugging on a small budget" },
    ],
    pros: ["USB-powered with an isolated USB connection", "Small and light (0.26 kg)", "Two channels for the price of a handheld"],
    cons: ["No built-in screen: needs a PC", "25 MHz and a 5K-point record length"],
    ctaHref: "https://www.amazon.com/dp/B07PRT5WMJ?tag=ohmsavvy-20",
  },
  {
    badge: "Best 3-in-1 Pocket Tester",
    // Specs per fnirsi.com (DSO-TC3 page) and the DSO-TC3 manual V1.9. Amazon-buyable (In Stock) 2026-10-24. Photo:
    // maker image from fnirsi.com/products/dso-tc3, shows "FNIRSI DSO-TC3".
    name: "FNIRSI DSO-TC3",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-dso-tc3-3-in-1-handheld-500khz-10mss-digital-oscilloscopes-signal-generator-transistor-testerdigital-oscilloscopefnirsifnirsi-3937133.jpg",
    rating: 4.1,
    bottomLine: "A battery-powered pocket scope, component tester and signal generator in one small box.",
    verdict:
      "The DSO-TC3 combines a 500 kHz, 10 MSa/s single-input oscilloscope with a component tester (transistors, MOSFETs, diodes, capacitance, resistance, inductance) and a 6-waveform generator up to 100 kHz, on a 2.4-inch screen with a built-in rechargeable battery and USB-C charging. FNIRSI does not state its ADC resolution or memory depth. It suits learning and quick checks, not fast digital signals.",
    specs: [
      { label: "Bandwidth", value: "500kHz" },
      { label: "Channels", value: "1" },
      { label: "Sample rate", value: "10 MSa/s" },
      { label: "Best for", value: "Beginners who want a scope, component tester and generator in one" },
    ],
    pros: ["Scope, component tester and signal generator in one", "Battery-powered with USB-C charging", "Pocket-sized with a fold-out stand"],
    cons: ["500 kHz bandwidth and a small 2.4-inch screen", "ADC resolution and memory depth not stated"],
    ctaHref: "https://www.amazon.com/dp/B0BV9X733J?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Scope + Generator",
    // Specs per fnirsi.com (1014D specification table); FNIRSI's page says both 12 and 14 standard generator signals,
    // the spec table and Amazon say 14. Amazon-buyable (In Stock) 2026-10-24. Photo: maker image from
    // fnirsi.com/products/1014d, shows "FNIRSI-1014D Dual channel digital storage oscilloscope 100MHz 1 GSa/s".
    name: "FNIRSI 1014D",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-1014d-2-in-1-dual-channel-100mhz-1gss-digital-oscilloscope-signal-generatordigital-oscilloscopefnirsifnirsi-2564419.jpg",
    rating: 4.3,
    bottomLine: "A two-channel 100 MHz benchtop with a built-in signal generator at an entry-level price.",
    verdict:
      "The 1014D pairs a two-channel, 100 MHz, 1 GSa/s, 8-bit oscilloscope with a 7-inch 800 × 480 screen and a built-in single-channel DDS generator (sine up to 10 MHz, other waveforms up to 2 MHz, 2.5 Vpp). FNIRSI lists FFT, X-Y mode, roll mode and USB export, and the Amazon kit includes two 1X/10X probes plus a 100X high-voltage probe. It runs from a 5 V adapter. FNIRSI quotes its memory as \"240Kbit\" and does not state the per-channel sample rate with both channels on.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Budget benches that need a scope and a signal source" },
    ],
    pros: ["Built-in DDS signal generator", "100 MHz, two channels and a 7-inch screen", "Kit includes a 100X high-voltage probe"],
    cons: ["Short, loosely specified memory (\"240Kbit\")", "Per-channel sample rate with both channels on not stated"],
    ctaHref: "https://www.amazon.com/dp/B097T5NRTZ?tag=ohmsavvy-20",
  },
  {
    badge: "Best 125 MHz 12-bit",
    // Specs per Rigol's DHO900 datasheet (linked from rigolna.com/products/digital-oscilloscopes/dho900/). Photo: main image of the exact Amazon listing (B0CGHQC6ZP, sold by RIGOL Official Store), panel reads "RIGOL DHO914 125MHz ... 1.25GSa/s 12bit". Amazon-buyable (In Stock) 2026-10-24.
    name: "Rigol DHO914",
    image: "", // No verified maker photo of this exact model: rigol.com/mall.rigol.com's DHO900 photo reads "DHO924S" (wrong variant); re-checked 2026-12-27 against Rigol's own DHO800_DataSheet_EN.pdf (covers the DHO900 family too), which only shows one flagship hero photo, labeled "DHO824" — no distinct DHO914 photo exists anywhere official.
    rating: 4.6,
    bottomLine: "Four 12-bit channels at 125 MHz with 16 logic inputs built in, in a compact USB-C powered body.",
    verdict:
      "The DHO914 is a four-channel, 125 MHz, 12-bit scope: 1.25 GSa/s on one channel (625 MSa/s on two, 312.5 MSa/s on three or four) and 50 Mpts of memory on one channel (25 Mpts on two, 10 Mpts on three or four). Rigol lists a 7-inch 1024 × 600 multi-touch screen, HDMI and LAN, standard parallel, UART, I2C, SPI, CAN and LIN decoding, and 16 digital channels that need the separately sold PLA2216 logic probe. It runs from a USB-C 15 V supply and weighs 1.78 kg. There is no built-in signal generator; that is the DHO914S.",
    specs: [
      { label: "Bandwidth", value: "125MHz" },
      { label: "Channels", value: "4 + 16 digital (probe sold separately)" },
      { label: "Sample rate", value: "1.25 GSa/s (1 ch); 312.5 MSa/s (4 ch)" },
      { label: "Best for", value: "Mixed analog and logic debugging on a small bench" },
    ],
    pros: ["12-bit resolution and 50 Mpts of memory", "16 digital channels built in", "Standard decoding including CAN and LIN"],
    cons: ["Logic probe (PLA2216) sold separately", "No built-in signal generator"],
    ctaHref: "https://www.amazon.com/dp/B0CGHQC6ZP?tag=ohmsavvy-20",
  },
  {
    badge: "Best 12-bit Scope + Generator",
    // Specs per Rigol's DHO900 datasheet (generator and Bode plot on S models only, datasheet footnote 7). Photo: main image of the exact Amazon listing (B0CGHRL266, sold by RIGOL Official Store), panel reads "RIGOL DHO914S 125MHz ... 1.25GSa/s 12bit" with the GI generator key. Amazon-buyable (In Stock) 2026-10-24.
    name: "Rigol DHO914S",
    image: "", // No verified maker photo of this exact model: same DHO900-family page shows the "DHO924S" photo (wrong variant); re-checked 2026-12-27 against Rigol's own DHO800_DataSheet_EN.pdf — still only the one "DHO824" flagship hero photo for the whole DHO800/900 range, no distinct DHO914S photo exists anywhere official.
    rating: 4.6,
    bottomLine: "The DHO914 plus a built-in 25 MHz signal generator and Bode plot, for a one-box home lab.",
    verdict:
      "The DHO914S has everything in the DHO914 (four 12-bit channels at 125 MHz, 1.25 GSa/s, up to 50 Mpts, 16 digital channels with the separate PLA2216 probe, standard serial decoding, a 7-inch 1024 × 600 touchscreen and USB-C power) and adds a single-channel 25 MHz arbitrary/function generator. Rigol lists sine to 25 MHz, square to 15 MHz, ramp to 150 kHz and arbitrary waveforms to 10 MHz at 156 MSa/s and 14-bit, plus a Bode plot function that uses the generator to sweep a circuit's frequency response.",
    specs: [
      { label: "Bandwidth", value: "125MHz" },
      { label: "Channels", value: "4 + 16 digital (probe sold separately)" },
      { label: "Sample rate", value: "1.25 GSa/s (1 ch); 312.5 MSa/s (4 ch)" },
      { label: "Best for", value: "A home lab that wants scope, logic and signal source in one" },
    ],
    pros: ["Built-in 25 MHz generator with Bode plot", "12-bit resolution and 50 Mpts of memory", "16 digital channels and standard decoding"],
    cons: ["Logic probe (PLA2216) sold separately", "Costs more than the DHO914"],
    ctaHref: "https://www.amazon.com/dp/B0CGHRL266?tag=ohmsavvy-20",
  },
  {
    badge: "Best 4-Channel Scope + Generator",
    // Specs per Rigol's MSO1000Z/DS1000Z datasheet and rigolna.com/products/digital-oscilloscopes/1000z/ (memory conflicts: datasheet 24 Mpts standard, series page 12 Mpts standard / 24 Mpts optional; series page lists decoding as optional). Photo: official mall.rigol.com product image (RIGOL's own online store), panel reads "RIGOL DS1104 Z Plus" with the generator "Source" key visible, verified by eye 2026-12-26.
    name: "Rigol DS1104Z-S Plus",
    image: "https://alc-sh-ecdata.oss-cn-shanghai.aliyuncs.com/160744ffabe6d10fb10628a97a04b44b.jpg",
    rating: 4.5,
    bottomLine: "A four-channel 100 MHz classic with a two-channel 25 MHz signal generator built in.",
    verdict:
      "The DS1104Z-S Plus is the 100 MHz, generator-equipped member of Rigol's DS1000Z family: four channels, 1 GSa/s on one channel (500 MSa/s on two, 250 MSa/s on three or four), 8-bit, a 7-inch 800 × 480 display and up to 30,000 waveforms per second. Its built-in generator has two 25 MHz channels at 200 MSa/s and 14-bit. Rigol's sources disagree on memory (24 Mpts standard in the datasheet, 12 Mpts standard with 24 Mpts optional on the series page), and the series page lists serial decoding as an option. It can be upgraded to 16 logic channels with the RPL1116 kit, sold separately, and runs on mains power.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1 GSa/s (1 ch); 250 MSa/s (4 ch)" },
      { label: "Best for", value: "Four-channel work that also needs two signal sources" },
    ],
    pros: ["Two-channel 25 MHz signal generator built in", "Four channels at 100 MHz", "Upgradable to 16 logic channels"],
    cons: ["8-bit with a lower-resolution 800 × 480 screen", "Rigol's memory and decoding details conflict between sources"],
    ctaHref: "https://www.amazon.com/dp/B08JGZ218X?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget 2-Channel Decoder",
    // Specs per hantek.com DSO2000 series page (products/detail/17182): DSO2C10 column shows no generator. Photo: main image of the exact Amazon listing (B09GY871QK), panel reads "Hantek DSO2C10 2 CHANNEL ... 100MHz 1GSa/s"; the shared front panel still carries WAVE GEN/GEN OUT labels. Amazon-buyable (In Stock) 2026-10-24 (third-party seller).
    name: "Hantek DSO2C10",
    image: "", // Amazon-hosted photo removed 2026-12-11 (Associates image rules); no verified maker photo of this exact model
    rating: 4.3,
    bottomLine: "The DSO2D10 without the signal generator: two 100 MHz channels with deep memory and serial decoding.",
    verdict:
      "Hantek's DSO2C10 is a two-channel, 100 MHz benchtop with 1 GSa/s on one channel (500 MSa/s on both), 8-bit resolution with a high-resolution mode up to 12-bit, 8 Mpts of memory on one channel (4 Mpts on two) and a 7-inch 800 × 480 display. Hantek lists UART, LIN, CAN, SPI and I2C triggering and decoding and 32 automatic measurements. Its spec table shows no signal generator for this model, even though the front panel shares the DSO2D10's WAVE GEN labels. It runs on mains power and weighs 1.9 kg.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (1 ch); 500 MSa/s (2 ch)" },
      { label: "Best for", value: "Low-cost serial-bus debugging on two channels" },
    ],
    pros: ["UART, I2C, SPI, CAN and LIN decoding", "8 Mpts of memory on one channel", "100 MHz at a budget price"],
    cons: ["No signal generator (unlike the DSO2D10)", "8-bit converter"],
    ctaHref: "https://www.amazon.com/dp/B09GY871QK?tag=ohmsavvy-20",
  },
  {
    badge: "Best 3-in-1 Handheld",
    // Specs per OWON's HDS200 series page (owon.com.hk/products_owon_hds200_series_digital_oscilloscope), HDS2202S column. Photo: official en.owon.com.cn HDS200-series page (https://en.owon.com.cn/productsdetail/hds200-series-2ch-digital-oscilloscope.html) hero shot, unit's LCD bezel reads "OWON HDS2202S 200MHz". The source CDN (omo-oss-image.thefastimg.com) blocks server-side/hotlink fetches with a 403, so this photo was downloaded via a real browser session (2026-12-26) and is self-hosted at /img/maker/ instead of linked remotely — this file is NOT picked up by automation/build-product-images.mjs (its `image:` value isn't an https URL), so it's stable across future re-runs. Checked the other 7 gallery photos on that page (back/side/probe angles): none show a distinct HDS272S-labeled unit, so that Pick stays on the placeholder (see below). Amazon-buyable (In Stock) 2026-10-24 (third-party seller, shipped by Amazon).
    name: "OWON HDS2202S",
    image: "/img/maker/owon-hds2202s.webp",
    rating: 4.3,
    bottomLine: "A battery handheld that combines a 200 MHz two-channel scope, a 20,000-count multimeter and a 25 MHz generator.",
    verdict:
      "The HDS2202S is a handheld with three instruments: a two-channel, 200 MHz, 1 GSa/s, 8-bit oscilloscope with an 8K record length and 10,000 waveforms per second; a 20,000-count multimeter (1000 V DC, 750 V AC, 10 A); and a single-channel generator (sine to 25 MHz, square, pulse and arbitrary to 5 MHz). It has a 3.5-inch LCD, runs 3 to 6 hours on an 18650 battery and charges over USB-C. OWON doesn't state the per-channel sample rate with both channels on or the screen resolution.",
    specs: [
      { label: "Bandwidth", value: "200MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Field work that needs a scope, meter and signal source in one" },
    ],
    pros: ["Scope, multimeter and generator in one handheld", "200 MHz on two channels", "Battery-powered with USB-C charging"],
    cons: ["Small 3.5-inch screen", "8K record length"],
    ctaHref: "https://www.amazon.com/dp/B0BJVK6RV7?tag=ohmsavvy-20",
  },
  {
    badge: "Best Deep-Memory USB Scope",
    // Specs per Pico Technology's PicoScope 2000 Series datasheet (picotech.com). No photo: the exact Amazon listing (B06WLNVPFK, sold by Tequipment) has one image, marked only "PicoScope 2000 Series", so no image is used. Amazon-buyable 2026-10-24 (low stock).
    // Photo (owner rule 2026-10-24: buyable on Amazon → use the listing photo): main image of the exact listing B06WLNVPFK, case marked "PicoScope 2000 Series".
    name: "PicoScope 2206B",
    image: "", // Amazon-hosted photo removed 2026-12-11 (Associates image rules); no verified maker photo of this exact model
    rating: 4.4,
    bottomLine: "A pocket-sized 50 MHz USB scope with 32 MS of memory and a built-in AWG, run from PicoScope 7 on your PC.",
    verdict:
      "The PicoScope 2206B is a two-channel USB oscilloscope with no screen of its own: 50 MHz, 500 MS/s with one channel (250 MS/s with two), 8-bit with resolution enhancement to 12-bit, and a 32 MS buffer. It includes a function generator and AWG (up to 1 MHz, 20 MS/s, 12-bit), is powered over USB, measures 130 × 104 × 18.8 mm and weighs under 0.2 kg. Everything is controlled from Pico's PicoScope 7 software on a PC.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "500 MS/s (1 ch); 250 MS/s (2 ch)" },
      { label: "Best for", value: "Laptop users who want deep memory and solid PC software" },
    ],
    pros: ["32 MS buffer memory", "Built-in function generator and AWG", "USB-powered and very light"],
    cons: ["No built-in screen: needs a PC", "50 MHz bandwidth"],
    ctaHref: "https://www.amazon.com/dp/B06WLNVPFK?tag=ohmsavvy-20",
  },
  {
    badge: "Cheapest PC Scope",
    // Specs per hantek.com/products/detail/31 (6022BE column; the page's memory row doesn't clearly assign a figure to this model). No photo: no image on the exact Amazon listing (B0728HBNDV) shows "6022BE" printed on the unit, so no image is used. Amazon-buyable 2026-10-24 (third-party seller, shipped by Amazon).
    // Photo (owner rule 2026-10-24: buyable on Amazon → use the listing photo): main image of the exact listing B0728HBNDV (Hantek-branded unit and kit; largest size Amazon serves).
    name: "Hantek 6022BE",
    image: "", // Amazon-hosted photo removed 2026-12-11 (Associates image rules); no verified maker photo of this exact model
    rating: 4.0,
    bottomLine: "A very low-cost two-channel 20 MHz USB oscilloscope for learning on a Windows PC.",
    verdict:
      "The 6022BE is a basic PC oscilloscope with no screen: two channels, 20 MHz bandwidth, 48 MS/s maximum sample rate and an 8-bit converter, powered entirely over USB 2.0. Inputs are 1 MΩ / 25 pF with DC coupling only and a 20 mV–5 V/div range, and Hantek lists Windows software. It has no generator or logic channels (the separate 6022BL adds 16 logic inputs). Hantek doesn't clearly state its memory depth or the sample rate with both channels on.",
    specs: [
      { label: "Bandwidth", value: "20MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "48 MS/s (max)" },
      { label: "Best for", value: "Learning scope basics on a Windows laptop for very little money" },
    ],
    pros: ["Very low price", "USB-powered, no external supply", "Two channels"],
    cons: ["20 MHz and 48 MS/s limit it to slow signals", "DC coupling only; memory depth not clearly stated"],
    ctaHref: "https://www.amazon.com/dp/B0728HBNDV?tag=ohmsavvy-20",
  },
  {
    badge: "Best Touchscreen Tablet Scope",
    // Specs per fnirsi.com/products/1013d ("1013D Plus" is FNIRSI's style option for the 1013D sold with a P4100 100X probe; FNIRSI doesn't state ADC bits or the two-channel sample rate, and quotes memory as "240 Kbit"). No photo: the exact Amazon listing (B0BHHYMVKV, sold by FNIRSI's store) shows no model number on the unit, so no image is used. Amazon-buyable (In Stock) 2026-10-24.
    // Photo: official fnirsi.com product image, "1013D Plus" style variant selected (bundled with the P4100 probe), verified by eye 2026-12-26.
    name: "FNIRSI 1013D Plus",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-1013d-tablet-dual-channel-100mhz-1gss-touchable-panel-oscilloscopedigital-oscilloscopefnirsifnirsi-2481717.jpg",
    rating: 4.1,
    bottomLine: "A battery-powered tablet oscilloscope with a 7-inch touchscreen, sold with a 100X high-voltage probe.",
    verdict:
      "The 1013D Plus is FNIRSI's 1013D tablet scope bundled with a P4100 100X probe: two channels, 100 MHz (FNIRSI notes 5 MHz with a 1X probe), 1 GSa/s and a 7-inch 800 × 480 capacitive touchscreen. It runs about 4 hours from a 6000 mAh battery, charges over USB-C and can be used while charging. FNIRSI lists FFT, Lissajous and roll modes and 1 GB of storage for screenshots and waveforms. It has no signal generator, and FNIRSI doesn't state its ADC resolution, its sample rate with both channels on, or what its \"240 Kbit\" memory figure means in points.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Portable two-channel work with a large touchscreen" },
    ],
    pros: ["7-inch touchscreen in a battery-powered tablet", "Includes a 100X high-voltage probe", "Usable while charging over USB-C"],
    cons: ["No signal generator", "ADC resolution and memory depth not clearly stated"],
    ctaHref: "https://www.amazon.com/dp/B0BHHYMVKV?tag=ohmsavvy-20",
  },
  {
    badge: "Best 150 MHz Budget Bench",
    // Specs per hantek.com DSO2000 series page (products/detail/17182), DSO2D15 column. Amazon-buyable (In Stock)
    // 2026-10-24 (third-party seller, shipped by Amazon). Photo: maker image from
    // hantek.com/products/oscilloscope/DSO2000, shows "Hantek DSO2D15 DIGITAL STORAGE OSCILLOSCOPE ... 150MHz/1GSa/s
    // 25MHz/200MSa/s".
    name: "Hantek DSO2D15",
    image: "https://www.hantek.com/uploadpic/hantek/image/20231222/20231222103847_618059155.jpg",
    rating: 4.4,
    bottomLine: "The 150 MHz version of Hantek's DSO2000 bench scope, with a 25 MHz generator and serial decoding.",
    verdict:
      "The DSO2D15 is a two-channel, 150 MHz benchtop (2.4 ns rise time) with 1 GSa/s on one channel and 500 MSa/s on two, 8-bit resolution with a 12-bit high-resolution mode, 8 Mpts of memory on one channel (4 Mpts on two) and a 7-inch 800 × 480 display. Its built-in generator reaches 25 MHz sine and 10 MHz square or arbitrary at 200 MSa/s and 12-bit. Hantek lists UART, I2C, SPI, CAN and LIN triggering and decoding and 32 automatic measurements. It runs on mains power. This listing bundles a P4100 100X probe.",
    specs: [
      { label: "Bandwidth", value: "150MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (1 ch); 500 MSa/s (2 ch)" },
      { label: "Best for", value: "A budget bench that wants extra bandwidth and a signal source" },
    ],
    pros: ["150 MHz bandwidth", "Built-in 25 MHz signal generator", "UART, I2C, SPI, CAN and LIN decoding"],
    cons: ["8-bit converter", "Two channels only"],
    ctaHref: "https://www.amazon.com/dp/B08Y6KVMSV?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget Handheld + Meter",
    // Specs per HANMATEK's HO dual-channel series user manual V1.0.1 (linked from hanmatek.com/pages/manuals-center);
    // HANMATEK doesn't state ADC bits. Amazon-buyable (In Stock) 2026-10-24. Photo: maker image from
    // hanmatek.com/products/hanmatek-handheld-50mhz-2ch-oscilloscope-multimeter-ho52-3-5tft-backlit-memory, shows
    // "HANMATEK HO52 Handheld oscilloscope".
    name: "HANMATEK HO52",
    image: "https://hanmatek.com/cdn/shop/files/hantek-2-in-1-handheld-oscilloscope-portable-testing-tool.jpg",
    rating: 4.1,
    bottomLine: "A low-cost two-channel 50 MHz handheld scope with a built-in 20,000-count multimeter.",
    verdict:
      "The HO52 is a battery handheld with a two-channel, 50 MHz oscilloscope (250 MSa/s with one channel, 125 MSa/s with two; 8K points of memory on one channel, 4K on two) and a 20,000-count true-RMS multimeter rated to 1000 V DC, 750 V AC and 10 A. It has a 3.5-inch 320 × 240 screen, runs about 4 hours on two 2200 mAh cells and charges from 5 V over USB. It has no signal generator (that is the HO52S), and HANMATEK doesn't state its ADC resolution.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "250 MSa/s (1 ch); 125 MSa/s (2 ch)" },
      { label: "Best for", value: "Field checks that need a scope and a meter on a budget" },
    ],
    pros: ["Scope and 20,000-count multimeter in one", "Two channels in a handheld", "Battery-powered with USB charging"],
    cons: ["No signal generator", "Short 8K record length and a small screen"],
    ctaHref: "https://www.amazon.com/dp/B08VRDG94N?tag=ohmsavvy-20",
  },
  {
    badge: "Best 70 MHz 3-in-1 Handheld",
    // Specs per OWON's HDS200 spec sheet (files.owon.com.cn/specifications/HDS200.pdf) and owon.com.hk HDS200 series page (the web table's column alignment is unclear; the PDF and Amazon both give 250 MSa/s). Photo: none. Re-checked 2026-12-26 with a real browser: en.owon.com.cn's HDS200-series page (https://en.owon.com.cn/productsdetail/hds200-series-2ch-digital-oscilloscope.html) only shows a front hero shot labeled "HDS2202S" (used for that Pick instead) plus 7 back/side/probe-angle photos of the same unit — no distinct HDS272S-labeled photo exists anywhere on the page. The Amazon listing photo was removed under the Associates image rules, so the card still shows the placeholder. Amazon-buyable 2026-10-24.
    name: "OWON HDS272S",
    image: "", // No verified maker photo of this exact model (re-checked 2026-12-26)
    rating: 4.2,
    bottomLine: "A two-channel 70 MHz handheld with a 20,000-count meter and a 25 MHz signal generator.",
    verdict:
      "OWON's HDS272S combines a two-channel, 70 MHz, 8-bit oscilloscope (250 MSa/s with one channel, 125 MSa/s with two, 8K record length) with a 20,000-count true-RMS multimeter and a single-channel generator (sine to 25 MHz, square and pulse to 5 MHz, 14-bit, up to 2.5 Vpp into 50 Ω). It has a 3.5-inch 320 × 240 screen, runs 3 to 6 hours on two 18650 cells and charges over USB-C, including from a power bank.",
    specs: [
      { label: "Bandwidth", value: "70MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "250 MSa/s (1 ch); 125 MSa/s (2 ch)" },
      { label: "Best for", value: "Portable work that needs a scope, meter and signal source" },
    ],
    pros: ["Scope, multimeter and generator in one", "USB-C charging, works from a power bank", "Fold-out stand"],
    cons: ["Small 3.5-inch screen", "8K record length"],
    ctaHref: "https://www.amazon.com/dp/B094FR78JB?tag=ohmsavvy-20",
  },
  {
    badge: "Best Budget 110 MHz Bench",
    // Specs per the HANMATEK DOS1102 user manual, section 5 (linked from hanmatek.com/pages/manuals-center); Amazon
    // says "500 MS/s x2", the panel and maker page say 1GSa/s (the manual: 500 MS/s per channel); ADC bits not stated.
    // Amazon-buyable (In Stock) 2026-10-24. Photo: maker image from
    // hanmatek.com/products/hanmatek-dos1102-110mhz-2ch-oscilloscope, shows "HANMATEK DOS1102 110MHz 1GSa/s".
    name: "HANMATEK DOS1102",
    image: "https://hanmatek.com/cdn/shop/files/haimmatek-digital-oscilloscope-110mhz-2-channel-with-probes.jpg",
    rating: 4.1,
    bottomLine: "A slim, low-cost two-channel 110 MHz benchtop with a 7-inch screen and simple controls.",
    verdict:
      "The DOS1102 is a two-channel, 110 MHz benchtop (rise time 3 ns or less) with 500 MS/s per channel (1 GS/s combined, per its manual), a 10K record length and a 7-inch 800 × 480 display. HANMATEK lists math (+, −, ×, ÷) and FFT, edge and video triggers, 30 automatic measurements and saving to a USB stick. It runs from a 5 V 2 A adapter and weighs about 1.1 kg. It has no signal generator (that is the DOS1102S), no serial decoding is listed, and HANMATEK doesn't state its ADC resolution.",
    specs: [
      { label: "Bandwidth", value: "110MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "500 MS/s per channel (1 GS/s combined)" },
      { label: "Best for", value: "A first two-channel bench scope on a tight budget" },
    ],
    pros: ["110 MHz on two channels", "7-inch 800 × 480 display", "Light 1.1 kg body on a 5 V adapter"],
    cons: ["10K record length", "Edge and video triggers only; no decoding listed"],
    ctaHref: "https://www.amazon.com/dp/B0833YFNKP?tag=ohmsavvy-20",
  },
  {
    badge: "Best 8-Channel Automotive USB Scope",
    // Specs per hantek.com/products/detail/13169 and the Hantek1008 manual Appendix A (100 kHz bandwidth is stated in the manual only; Hantek's 1008A/B/C pages share one spec table, including an ignition probe the Amazon kit photo doesn't show). No photo: the exact Amazon listing (B01EZWJRGG, Hantek Store byline) shows a case printed only "Hantek", so no image is used. Amazon-buyable 2026-10-24.
    // Photo: official hantek.com product image from the dedicated Hantek1008B product page, verified by eye 2026-12-26.
    name: "Hantek 1008B",
    image: "https://www.hantek.com/uploadpic/hantek/image/20200606/20200606104458_825609962.jpg",
    rating: 3.9,
    bottomLine: "An eight-channel, 12-bit USB scope for slow automotive and sensor signals, run from a Windows PC.",
    verdict:
      "The 1008B is a USB-powered PC oscilloscope with eight analog channels and 12-bit resolution, made for automotive diagnostics. Hantek lists 2.4 MSa/s with one channel on, 4K points of memory, 1 MΩ DC-coupled inputs rated to 400 V peak and, in its manual, 100 kHz bandwidth. It also has an eight-channel LVTTL square-wave generator up to 250 kHz that can simulate crankshaft and camshaft signals, plus FFT, math and over 80 automotive test functions in its Windows software. It has no screen of its own, and Hantek doesn't state the per-channel rate with all eight channels on.",
    specs: [
      { label: "Bandwidth", value: "100kHz (per manual)" },
      { label: "Channels", value: "8" },
      { label: "Sample rate", value: "2.4 MSa/s (1 ch)" },
      { label: "Best for", value: "Automotive sensor and actuator diagnostics on a laptop" },
    ],
    pros: ["Eight channels at 12-bit", "Built-in automotive test functions and signal simulator", "USB-powered"],
    cons: ["Very low bandwidth and sample rate for electronics work", "Needs a Windows PC; no screen of its own"],
    ctaHref: "https://www.amazon.com/dp/B01EZWJRGG?tag=ohmsavvy-20",
  },
  {
    badge: "Best Pocket Mixed-Signal Scope",
    // Specs per Miniware's DS213 product page (miniware.com.cn, via the Wayback Machine capture of 2023-05-28; the live site is down) plus the exact Amazon listing (B09XXBBRPF) for bandwidth and display, which Miniware's page omits. Photo: found the real manufacturer (2026-12-26) — "miniware.com.cn" is an unrelated domain; the actual maker is Guangzhou e-Design Intelligent Technology Co., Ltd (e-design.com.cn), which lists this exact unit under "Brands" as "MINIWARE DS213". Its product page photo (gcdn.meidianbang.cn CDN, fetchable directly, no hotlink block) is a clean studio shot, bezel/screen reads "MINIWARE" and "DS213". Self-hosted at /img/maker/ since it's a hand-verified source, not scanned from `image:` by automation/build-product-images.mjs. Amazon-buyable (In Stock) 2026-10-24 (third-party seller, shipped by Amazon).
    name: "MINIWARE DS213",
    image: "/img/maker/miniware-ds213.webp",
    rating: 4.0,
    bottomLine: "A 129 g pocket scope with two analog and two digital channels plus a built-in signal generator.",
    verdict:
      "The DS213 packs two analog channels and two digital channels into a 99.5 × 58.5 × 13.5 mm, 129 g case with a 1000 mAh battery. Miniware lists 100 MSa/s real-time sampling, an 8-bit converter, 4K points per channel, an 8 MB built-in USB disk for saved waveforms, and a generator with square waves to 8 MHz and sine, triangle and sawtooth to 20 MHz at 3 Vpp. The Amazon listing gives 15 MHz bandwidth and a 3-inch 320 × 240 screen. Miniware doesn't state the per-channel sample rate with several channels on.",
    specs: [
      { label: "Bandwidth", value: "15MHz (per Amazon listing)" },
      { label: "Channels", value: "2 analog + 2 digital" },
      { label: "Sample rate", value: "100 MSa/s" },
      { label: "Best for", value: "A pocket scope with logic inputs and a signal source" },
    ],
    pros: ["Two analog plus two digital channels", "Built-in signal generator", "Very small and light (129 g)"],
    cons: ["Small 3-inch screen", "Bandwidth stated only on the Amazon listing"],
    ctaHref: "https://www.amazon.com/dp/B09XXBBRPF?tag=ohmsavvy-20",
  },
  {
    badge: "Best Pocket Scope with Signal Generator",
    // Specs per fnirsi.com/products/dso-510 (10MHz, 48MS/s, 2.8" 320x240, 1000mAh). Naming caution: Amazon's own
    // "How to Choose?" comparison graphic on this listing (B0DKK5VB79) labels the matching column "DSO-153", not
    // "DSO-510", even though the title and fnirsi.com both call it "DSO-510" with identical specs — flagging the
    // conflict per CLAUDE.md rather than treating the two names as confirmed interchangeable. No physical-casing
    // photo shows any printed model number, so no image is used either way. Amazon-buyable (In Stock) 2026-10-24.
    // Photo: official fnirsi.com product image from the dedicated DSO-510 product page, verified by eye 2026-12-26 (naming caution above still applies).
    name: "FNIRSI DSO-510",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-dso-510-10mhz-48mss-mini-handheld-digital-oscilloscope-signal-generatordigital-oscilloscopefnirsifnirsi-5855665.jpg",
    rating: 4.0,
    bottomLine: "A 1-channel pocket scope with a built-in signal generator, though its own listing disputes its name.",
    verdict:
      "The DSO-510 is a single-channel pocket oscilloscope: 10 MHz bandwidth, 48 MS/s sampling, a 2.8-inch 320 × 240 screen and a ±400V (with 10X probe) input range. It doubles as a basic DDS signal generator (0–50 kHz, 13 waveform types, 0.1–3.0V amplitude) and runs about 4 hours on a 1000 mAh battery charged over USB-C. One caution: the seller's own comparison graphic on this listing names the matching spec column \"DSO-153\", not \"DSO-510\", so treat the model name with some skepticism even though FNIRSI's current site and the listing title agree on \"DSO-510\".",
    specs: [
      { label: "Bandwidth", value: "10MHz" },
      { label: "Channels", value: "1" },
      { label: "Sample rate", value: "48 MS/s" },
      { label: "Best for", value: "Quick single-channel checks with a built-in generator" },
    ],
    pros: ["Built-in DDS signal generator", "Genuinely pocket-sized (99 × 68.3 × 19.5 mm)", "USB-C charging"],
    cons: ["Single channel only", "Seller's own marketing graphic disputes the model name"],
    ctaHref: "https://www.amazon.com/dp/B0DKK5VB79?tag=ohmsavvy-20",
  },
  {
    badge: "Best 3-in-1 Handheld with Carrying Case",
    // Specs per the official Amazon listing (B0D3LMPQY3; manufacturer FNIRSI, Amazon brand "WESTOBiG", model "WB-2C53P"):
    // 50MHz/250MS/s 2-channel scope, 4.5-digit 19999-count multimeter, 12-waveform DDS generator to 10MHz, 4.3" 480x272
    // IPS touchscreen, 4000mAh battery. Photo: main image of this exact ASIN, bezel reads "FNIRSI" and "2C53P" (the
    // "Plus" in the title refers to the bundled carrying case, matching this listing's included components).
    // Amazon-buyable (In Stock) 2026-10-24.
    // Photo: official fnirsi.com product image for the FNIRSI 2C53P (same hardware sold under the Amazon brand "WESTOBiG"), bezel reads "FNIRSI" and "2C53P", verified by eye 2026-12-26.
    name: "WESTOBiG 2C53P Plus",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi-2c53p-3-in-1-50mhz-250mss-dual-channel-tablet-touchable-oscilloscope-multimeter-dds-generatordigital-oscilloscopefnirsifnirsi-8874574.jpg",
    rating: 4.2,
    bottomLine: "A 3-in-1 scope/multimeter/generator handheld bundled with a carrying case.",
    verdict:
      "This FNIRSI-made 2C53P Plus (sold under the Amazon brand WESTOBiG) combines a two-channel, 50 MHz oscilloscope at 250 MS/s with a 4.5-digit, 19999-count true-RMS multimeter and a 12-waveform DDS generator (up to 10 MHz, adjustable frequency/amplitude/duty cycle). It has a 4.3-inch 480 × 272 IPS touchscreen, a built-in high-voltage protection module rated to ±400V, FFT and Lissajous analysis, and a 4000 mAh battery good for about 4 hours. This listing bundles a carrying case.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "250 MS/s" },
      { label: "Best for", value: "Field work needing a scope, meter and generator together" },
    ],
    pros: ["Scope, multimeter and generator in one", "4.5-digit 19999-count multimeter", "Bundled carrying case"],
    cons: ["50 MHz limits it to slower signals", "Touchscreen-only controls on a small 4.3-inch display"],
    ctaHref: "https://www.amazon.com/dp/B0D3LMPQY3?tag=ohmsavvy-20",
  },
  {
    badge: "Best 4-Channel 100MHz Touchscreen",
    // Specs per rigolna.com/products/digital-oscilloscopes/dho800: 100MHz, 4 channels, 12-bit, 1.25GSa/s, 25Mpts, 1
    // Mwfms/s (UltraAcquire), 7" 1024x600 touchscreen. Rigol's page doesn't list dimensions/weight. Amazon-buyable (in
    // stock) 2026-10-24. Photo: maker image from rigolna.com/products/digital-oscilloscopes/dho800, shows "RIGOL
    // DHO814 100MHz DIGITAL OSCILLOSCOPE 1.25GSa/s 12bit".
    name: "Rigol DHO814",
    image: "https://www.rigolna.com/images/products/DHO800.jpg",
    rating: 4.6,
    bottomLine: "Four channels, 12-bit resolution and a touchscreen, one step up from the DHO804 in bandwidth.",
    verdict:
      "The DHO814 is Rigol's 100 MHz, 4-channel DHO800-series touchscreen scope: 12-bit vertical resolution, 1.25 GSa/s sample rate, 25 Mpts of memory and a waveform capture rate up to 1 Mwfms/s in UltraAcquire mode, on the same 7-inch 1024 × 600 touchscreen as the rest of the series. Rigol's page doesn't state its dimensions or weight.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1.25 GSa/s" },
      { label: "Best for", value: "Four-channel work that wants more bandwidth than the DHO804" },
    ],
    pros: ["100 MHz on all four channels", "12-bit vertical resolution", "Up to 1 Mwfms/s waveform capture rate"],
    cons: ["Pricier than the 70 MHz DHO804", "Dimensions and weight not published by Rigol"],
    ctaHref: "https://www.amazon.com/dp/B0H1HVQRBF?tag=ohmsavvy-20",
  },
  {
    badge: "Best 200MHz Two-Channel Rigol",
    // Specs per the official Amazon listing title and bullets (B0H1J12LDJ; manufacturer RIGOL TECHNOLOGIES CO., LTD.,
    // sold by reseller "GuliTech"): 200MHz, 2 channels, 1GSa/s, 24Mpts max memory, 30,000 wfms/s capture rate.
    // Amazon-buyable (in stock) 2026-10-24. Photo: maker image from
    // rigol.com/intl/products/oscilloscope/DS1000Z-E.html, shows "RIGOL DS1202 Z-E OSCILLOSCOPE".
    name: "Rigol DS1202Z-E",
    image: "https://www.rigol.com/dam/jcr:bdcbca3a-0e88-4bda-9503-d8e4091f4e7b/DS1000Z-E-front.png",
    rating: 4.5,
    bottomLine: "The 200 MHz version of Rigol's DS1000Z-E platform, for two-channel work that outgrows the DS1102Z-E.",
    verdict:
      "The DS1202Z-E doubles the DS1102Z-E's bandwidth to 200 MHz while keeping the same two-channel, 1 GSa/s, 24 Mpts DS1000Z-E platform, with up to 30,000 waveforms per second and the series' standard decoding. Choose it over the DS1102Z-E when 100 MHz isn't enough headroom but a third or fourth channel still isn't needed.",
    specs: [
      { label: "Bandwidth", value: "200MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Two-channel debugging that needs more bandwidth than 100 MHz" },
    ],
    pros: ["200 MHz on two channels", "24 Mpts of memory", "Up to 30,000 wfms/s capture rate"],
    cons: ["Only 2 channels", "Pricier than the 100 MHz DS1102Z-E"],
    ctaHref: "https://www.amazon.com/dp/B0H1J12LDJ?tag=ohmsavvy-20",
  },
  {
    badge: "Best 8-Channel Automotive Scope with Diagnostic Software",
    // Specs per hantek.com's shared 1008-series table (same source as our Hantek 1008B pick) plus the official Amazon
    // listing for this exact ASIN (B00BSR98KW): 8 channels, 12-bit, 2.4 MSa/s (1 ch), 4K points, 1 MOhm inputs to
    // 400V peak, 8-channel LVTTL generator to 250kHz, 80+ automotive diagnostic functions. Conflict to flag: Hantek's
    // shared 1008A/B/C spec table lists an ignition/HV probe as included, but this ASIN's own "Included Components"
    // (Oscilloscope, Instruction CD, Auto Probe, 4x alligator-clip cables, 4 coaxial connectors) does not mention
    // one — confirm with the seller before assuming it's in the box. No photo: like the 1008B listing, this case is
    // printed only "Hantek" with no model number, so no image is used. Amazon-buyable (in stock) 2026-10-24.
    // Photo: official hantek.com product image from the dedicated Hantek1008C product page, verified by eye 2026-12-26.
    name: "Hantek 1008C",
    image: "https://www.hantek.com/uploadpic/hantek/image/20200606/20200606104212_939515105.jpg",
    rating: 4.0,
    bottomLine: "The top tier of Hantek's shared 1008 automotive USB scope hardware, with more diagnostic software.",
    verdict:
      "The 1008C shares its underlying hardware with the 1008A and 1008B: eight 12-bit channels, 2.4 MSa/s with one channel on, 4K points of memory, 1 MΩ DC-coupled inputs to 400V peak and an eight-channel LVTTL generator to 250 kHz for simulating crank/cam signals. Hantek markets the 1008C with a larger automotive diagnostic function library (80+ listed on this ASIN) and, on its shared spec page, an ignition/HV probe — though this exact listing's included-components list doesn't itemize one, so don't assume it's in the box without checking with the seller first.",
    specs: [
      { label: "Bandwidth", value: "100kHz (per manual, shared across 1008A/B/C)" },
      { label: "Channels", value: "8" },
      { label: "Sample rate", value: "2.4 MSa/s (1 ch)" },
      { label: "Best for", value: "Automotive diagnostics needing the fuller software/function library" },
    ],
    pros: ["Eight channels at 12-bit", "80+ listed automotive diagnostic functions", "USB-powered"],
    cons: ["Ignition probe inclusion is unclear for this exact listing", "Needs a Windows PC; no screen of its own"],
    ctaHref: "https://www.amazon.com/dp/B00BSR98KW?tag=ohmsavvy-20",
  },
  {
    badge: "Best 4-in-1 Oscilloscope/Generator/Spectrum Analyzer",
    // Specs per the official Amazon listing (B0F6K8H5CT, manufacturer FNIRSI): 350MHz/1GSa/s 2-channel digital
    // phosphor scope, 50,000 wfm/s refresh, 1ns rise time, 8-16 bit high-res mode; 50MHz/10MHz DDS generator;
    // 200kHz-350MHz FFT spectrum analyzer; 100Hz-50MHz frequency response analyzer; 7" 1024x600 touchscreen.
    // Amazon-buyable (In Stock) 2026-10-24. Photo: maker image from fnirsi.com/products/dpos350p, shows "FNIRSI
    // DPOS350P ... 350MHz 1GSa/s".
    name: "FNIRSI DPOS350P",
    image: "https://www.fnirsi.com/cdn/shop/files/fnirsi_dpos350p_4-in-1_350mhz_1gsps_tablet_oscilloscope_signal_generator_spectrum_analyzer_frequency_response_analyzer_multifunction_devices_main.webp",
    rating: 4.3,
    bottomLine: "A four-in-one bench tool: 350MHz scope, generator, spectrum analyzer and frequency response analyzer.",
    verdict:
      "The DPOS350P packs four instruments into one 7-inch touchscreen unit: a 350 MHz, 2-channel digital phosphor oscilloscope (1 GSa/s, 50,000 wfm/s refresh, 1 ns rise time, 8- to 16-bit high-res mode), a 50 MHz DDS generator (14 waveforms plus custom, up to 50 MHz sine/10 MHz square), a 350 MHz spectrum analyzer (200 kHz–350 MHz FFT, 32K points, 3D waterfall) and a 50 MHz frequency response analyzer (100 Hz–50 MHz sweep). It's a lot of capability on one touchscreen, but it's a new, unproven entrant without independent testing yet.",
    specs: [
      { label: "Bandwidth", value: "350MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Benches that want a scope, generator and spectrum analyzer in one box" },
    ],
    pros: ["350 MHz scope plus generator, spectrum and frequency-response analyzers", "7-inch 1024 × 600 touchscreen", "1 ns rise time, 50,000 wfm/s refresh"],
    cons: ["New product with no independent long-term reviews yet", "Complex feature set has a learning curve"],
    ctaHref: "https://www.amazon.com/dp/B0F6K8H5CT?tag=ohmsavvy-20",
  },
  {
    badge: "Best Name-Brand Trainer Scope",
    // Specs per Keysight's InfiniiVision 1000 X-Series data sheet 5992-3484EN (Nov 2024) and keysight.com (two N2142A probes, 3-year warranty). Photo: official keysight.com product image from the dedicated EDUX1052G product page, panel reads "KEYSIGHT EDUX1052G ... 50 MHz 1 GSa/s", verified by eye 2026-12-26. Amazon-buyable 2026-10-24 from third-party sellers only; the listing's bullet points describe a different instrument and were not used.
    name: "Keysight EDUX1052G",
    image: "https://www.keysight.com/content/dam/keysight/en/img/migrated/scene7/products/1a/PROD-3049608-01.png",
    rating: 4.5,
    bottomLine: "Keysight's education scope: two 50 MHz channels, a 100,000 wfm/s update rate, a built-in 20 MHz generator, Bode plot and training signals.",
    verdict:
      "The EDUX1052G is the education model of Keysight's InfiniiVision 1000 X-Series: two channels at 50 MHz, 1 GSa/s on all channels, 8-bit (up to 12-bit in High Resolution mode), 200 kpts of memory and a 100,000 waveforms-per-second update rate on a 7-inch WVGA display. The G in the name is its built-in 20 MHz WaveGen function generator, which also drives a Bode plot / frequency-response analyzer, and Keysight adds built-in training signals, I2C and UART decoding, a digital voltmeter and a frequency counter. It runs on mains power, ships with two N2142A probes and carries a 3-year warranty. Memory is shallow next to similarly priced scopes, and there is no segmented memory on this model.",
    specs: [
      { label: "Bandwidth", value: "50MHz" },
      { label: "Channels", value: "2" },
      { label: "Sample rate", value: "1 GSa/s (all channels)" },
      { label: "Best for", value: "Students and classrooms that want built-in training signals and a generator" },
    ],
    pros: ["100,000 wfm/s update rate", "Built-in 20 MHz generator with Bode plot", "Built-in training signals and I2C/UART decoding"],
    cons: ["200 kpts memory is shallow", "Two channels at 50 MHz"],
    ctaHref: "https://www.amazon.com/dp/B08F6DYVHB?tag=ohmsavvy-20",
  },
  {
    badge: "Best 250MHz 4-Channel with Logic Analysis",
    // Specs per rigolna.com/products/digital-oscilloscopes/dho900: 250MHz, 4 channels, 12-bit, 1.25GSa/s, 50Mpts, 1
    // Mwfms/s (UltraAcquire). 16 digital channels require the separate PLA2216 logic probe (not confirmed bundled with
    // this listing). Rigol's page doesn't mention a built-in AWG for this model, though the Amazon title adds "with
    // AWG" for this specific ASIN -- noting the discrepancy rather than assuming one claim is wrong. Amazon-buyable
    // (in stock) 2026-10-25. Photo: maker image from rigolna.com/products/digital-oscilloscopes/dho900, shows "RIGOL
    // DHO924S 250MHz DIGITAL OSCILLOSCOPE 1.25GSa/s 12bit".
    name: "Rigol DHO924S",
    image: "https://www.rigolna.com/images/products/DHO900.jpg",
    rating: 4.6,
    bottomLine: "250MHz and four channels with optional logic analysis, Rigol's step up from the DHO800 series.",
    verdict:
      "The DHO924S brings 250 MHz to Rigol's touchscreen DHO-series lineup: 4 channels, 12-bit vertical resolution, 1.25 GSa/s sample rate, 50 Mpts of memory and up to 1 Mwfms/s waveform capture rate in UltraAcquire mode. The DHO900 series supports 16 digital channels with the separate PLA2216 logic probe. This Amazon listing's title adds \"with AWG\" though Rigol's own page doesn't confirm a built-in generator for this exact model -- verify before assuming one is included.",
    specs: [
      { label: "Bandwidth", value: "250MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1.25 GSa/s" },
      { label: "Best for", value: "Four-channel work that wants more bandwidth than the DHO800 series" },
    ],
    pros: ["250 MHz on four channels", "50 Mpts of memory", "Optional 16-channel logic analysis with the PLA2216 probe"],
    cons: ["Built-in generator unconfirmed by Rigol's own page", "Pricier than the DHO800 series"],
    ctaHref: "https://www.amazon.com/dp/B0H1HPY519?tag=ohmsavvy-20",
  },
  {
    badge: "Best 100MHz with Fast Capture Rate",
    // Specs per siglentna.com/digital-oscilloscopes/sds1000x-u: 100MHz, 4 channels, 1 GSa/s, up to 14 Mpts memory,
    // 100,000 wfm/s (400,000 in sequence mode), 7" 800x480 display, I2C/SPI/UART/CAN/LIN decode. Amazon-buyable (in
    // stock) 2026-10-25. Photo: maker image from siglentna.com/product/sds1104x-u, shows "SIGLENT SDS1104X-U Digital
    // Storage Oscilloscope 100 MHz 1 GSa/s".
    name: "Siglent SDS1104X-U",
    image: "https://siglentna.com/wp-content/uploads/2020/11/SDS1000XU_2.png",
    rating: 4.5,
    bottomLine: "A 100MHz four-channel scope with a very fast waveform capture rate for catching rare glitches.",
    verdict:
      "The SDS1104X-U is a 100 MHz, 4-channel member of Siglent's X-U line: 1 GSa/s sample rate, up to 14 Mpts of memory, and a waveform capture rate up to 100,000 wfm/s in normal mode (400,000 in sequence mode) on a 7-inch 800 × 480 display. It includes standard I2C, SPI, UART, CAN and LIN trigger and decode.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "1 GSa/s" },
      { label: "Best for", value: "Four-channel work that needs a fast capture rate and serial decode" },
    ],
    pros: ["100,000-400,000 wfm/s capture rate", "Standard serial trigger and decode", "Four channels at 100 MHz"],
    cons: ["14 Mpts memory is modest for this tier", "No touchscreen"],
    ctaHref: "https://www.amazon.com/dp/B08PD3WKCZ?tag=ohmsavvy-20",
  },
  {
    badge: "Best 100MHz 12-bit High-Definition",
    // Specs per siglentna.com/digital-oscilloscopes/sds800x-hd-digital-storage-oscilloscope: 100MHz, 4 channels,
    // 12-bit, 2 GSa/s, 50 Mpts per channel, 7" 1024x600 capacitive touchscreen. 16 digital channels available with the
    // optional SLA1016 logic probe. I2C/SPI/UART/CAN/LIN decode listed for the SDS800X HD series overall.
    // Amazon-buyable (16 in stock) 2026-10-25. Photo: maker image from siglentna.com/product/sds814x-hd, shows
    // "SIGLENT SDS814X HD 100 MHz 2 GSa/s 12-bit Digital Storage Oscilloscope".
    name: "Siglent SDS814X HD",
    image: "https://siglentna.com/wp-content/uploads/2024/02/SDS814X-HD-1024x670.png",
    rating: 4.6,
    bottomLine: "A 12-bit, 100MHz scope with 2 GSa/s sampling and a 1024x600 touchscreen.",
    verdict:
      "The SDS814X HD is Siglent's 12-bit \"HD\" oscilloscope: 100 MHz across 4 channels, 2 GSa/s real-time sample rate, 50 Mpts of memory per channel and a 7-inch 1024 × 600 capacitive touchscreen. It supports 16 digital channels with the optional SLA1016 logic probe, and Siglent lists I2C, SPI, UART, CAN and LIN decode for the SDS800X HD series.",
    specs: [
      { label: "Bandwidth", value: "100MHz" },
      { label: "Channels", value: "4" },
      { label: "Sample rate", value: "2 GSa/s" },
      { label: "Best for", value: "Extra vertical detail (12-bit) on a touchscreen at a mid-range price" },
    ],
    pros: ["12-bit vertical resolution", "2 GSa/s sample rate and 50 Mpts per channel", "7-inch 1024 × 600 touchscreen"],
    cons: ["Decode features listed at the series level, not confirmed per-model", "No printed model number on this listing's photo"],
    ctaHref: "https://www.amazon.com/dp/B0CZJSPQCB?tag=ohmsavvy-20",
  },
];

// Four-channel bench scopes in the Picks above, with the per-channel sample rate each maker gives with
// three or four channels switched on (from the Picks' specs and verdicts).
const fourChannelRows: string[][] = [
  ["Rigol DS1054Z", "50 MHz", "1 GSa/s", "250 MSa/s", "Not in our data"],
  ["Rigol DHO804", "70 MHz", "1.25 GSa/s", "312.5 MSa/s", "12-bit"],
  ["Siglent SDS1104X-E", "100 MHz", "1 GSa/s", "500 MSa/s", "Not in our data"],
  ["Rigol DS1104Z-S Plus", "100 MHz", "1 GSa/s", "250 MSa/s", "8-bit"],
  ["Rigol DHO914", "125 MHz", "1.25 GSa/s", "312.5 MSa/s", "12-bit"],
  ["Rigol DHO914S", "125 MHz", "1.25 GSa/s", "312.5 MSa/s", "12-bit"],
];

// Quick-answer table for "which oscilloscope should I buy": every spec is copied from the Picks above.
const starterRows: string[][] = [
  ["First bench scope, general hobby work", "Rigol DS1054Z", "4 channels, 50 MHz, 1 GSa/s, 7-inch display; hands-on tested"],
  ["Want finer detail on ripple and audio", "Rigol DHO804", "4 channels, 70 MHz, 12-bit, 7-inch touchscreen, USB-C power; hands-on tested"],
  ["Projects will get faster", "Siglent SDS1104X-E", "4 channels, 100 MHz, 500 MSa/s per channel with all on; hands-on tested"],
  ["Only ever two signals, more bandwidth", "Rigol DS1102Z-E", "2 channels, 100 MHz, serial decoding included"],
  ["Small bench, want a signal source too", "Hantek DSO2D10", "2 channels, 100 MHz, built-in 25 MHz generator"],
  ["Student or embedded developer with a laptop", "Digilent Analog Discovery 3", "14-bit scope, 2-channel generator, 16 logic lines, ±5V supplies"],
  ["Car, field or meter-plus-scope in one", "FNIRSI 2C53T", "2-channel 50 MHz handheld with a 19,999-count True RMS meter"],
  ["Just curious, smallest budget", "FNIRSI DSO152", "Pocket single-channel 200 kHz scope for learning waveforms"],
];

// Buying advice for "what oscilloscope do I need", "which oscilloscope to buy" and budget-cap searches.
// Values come from the Picks above; the 5x bandwidth rule is the standard rule of thumb.
const advice = [
  {
    heading: "What oscilloscope do I need? Start from your fastest signal",
    body:
      "List the projects you plan for the next couple of years and note the fastest clock or edge in each. Multiply by about five for bandwidth: a 1 MHz signal needs 5 MHz, a 10 MHz SPI clock about 50 MHz, a 16 MHz microcontroller clock about 80 MHz. Then check the sample rate with all the channels you need switched on, because the DS1054Z drops to 250 MSa/s per channel with three or four on while the SDS1104X-E keeps 500 MSa/s.",
  },
  {
    heading: "Bench, handheld or USB: choose the form first",
    body:
      "A benchtop scope gives the biggest screen, the most channels and front-panel knobs that make learning easier, which is why the top of this list is benchtop. Handhelds such as the FNIRSI 2C53T run on a battery and add a multimeter, but record only 1 Kpts. USB scopes like the PicoScope 2204A and Analog Discovery 3 use your computer's screen and polished software, and need the laptop every time you measure.",
  },
  {
    heading: "Shopping with a budget cap such as $500 or $1,000",
    body:
      "We don't list prices because they change daily, so shop by tier and check the live Amazon figure. Pocket and handheld scopes sit at the bottom. Two-channel benchtops like the Hantek DSO2D10 and Rigol DS1102Z-E come next, then four-channel scopes such as the DS1054Z, DHO804 and SDS1104X-E. Higher-bandwidth 12-bit models like the DHO914S and DHO924S sit above them. Whatever the cap, four channels at modest bandwidth usually serve a beginner better than two at high bandwidth.",
  },
  {
    heading: "Budget for probes and a first project",
    body:
      "Benchtop scopes ship with passive probes, but check how many: you want one per channel you plan to use. Compensate each probe on the scope's calibration output before your first measurement, because a badly compensated probe rounds or overshoots square waves. A simple first project, such as checking a PWM signal's duty cycle from an Arduino, teaches triggering, timebase and cursors in one evening.",
  },
];

const faqs = [
  {
    question: "How much bandwidth do I actually need?",
    answer:
      "For general electronics, Arduino/microcontroller work, and audio circuits, 50-100MHz is plenty. You only need higher bandwidth (200MHz+) for RF work or very high-speed digital signals. A common rule of thumb is a bandwidth about five times the highest frequency you need to see clearly, so square edges keep their shape instead of rounding off.",
  },
  {
    question: "Does channel count matter for a beginner?",
    answer:
      "Yes, more than people expect. Even basic debugging often benefits from comparing two signals at once (e.g., clock vs. data line), so we'd recommend at least 2 channels, with 4 giving real long-term flexibility. Four channels let you watch an SPI bus's clock, data and chip-select lines together, or a power supply's input, output and switching node in one capture.",
  },
  {
    question: "What is the difference between an 8-bit and a 12-bit oscilloscope?",
    answer:
      "Bit depth sets how finely the scope slices the vertical scale. An 8-bit converter has 256 levels and a 12-bit one has 4,096. Across an 8 V full screen, that is about 31 mV per step versus about 2 mV, so 12-bit scopes like the Rigol DHO800 series show small ripple and noise that an 8-bit scope blurs into a thick trace. For logic and timing work, 8-bit is fine.",
  },
  {
    question: "How much memory depth does a beginner oscilloscope need?",
    answer:
      "Memory decides how long the scope can capture at full speed: capture time equals memory divided by sample rate. At 1 GSa/s, 24 Mpts holds 24 ms, while a 10K-point record holds just 10 µs before the scope must slow its sampling. Deep memory matters for serial packets, power-up sequences and intermittent glitches. For looking at repeating waveforms, a shallow record is less of a handicap.",
  },
  {
    question: "Can I measure mains voltage with a beginner oscilloscope?",
    answer:
      "Not directly with standard probes. On a mains-powered bench scope, every probe's ground clip is tied to earth, so clipping it onto a live or neutral conductor can create a short circuit, destroy the probe and injure you. Use a properly rated differential probe or an isolated instrument, and treat a 100X probe as extra voltage range, not isolation. If you are unsure, have a qualified electrician take the measurement.",
  },
  {
    question: "Is a handheld or USB oscilloscope good enough to learn on?",
    answer:
      "For learning the basics, yes, with limits. Handhelds like the FNIRSI 2C53T or OWON HDS272S are portable and add a multimeter, but their small screens and short records make detail hard to see. USB scopes such as the PicoScope 2204A use your laptop's screen and polished software but need a computer. If you will mostly work at a bench, a 7-inch benchtop is easier to learn on.",
  },
  {
    question: "Should I buy an analog or a digital oscilloscope?",
    answer:
      "Buy digital. Every scope on this page is a digital storage oscilloscope, which can freeze a waveform, measure frequency and amplitude automatically, capture one-off events and decode serial buses. Analog scopes draw the trace directly on a CRT and still show fast repeating signals smoothly, but they can't store a single event and are now mostly secondhand. Our analog vs digital guide covers the details.",
  },
  {
    question: "What is the best oscilloscope overall?",
    answer:
      "There isn't one best oscilloscope for everyone, because bandwidth, channels and budget depend on the work. For most people starting out, a four-channel digital scope such as the Rigol DHO804, Siglent SDS1104X-E or Rigol DS1054Z, all three of which we have bought and tested, is the best balance. The ranking on this page orders all of them for beginners and hobbyists.",
  },
  {
    question: "Is an entry-level oscilloscope good enough for Arduino and Raspberry Pi projects?",
    answer:
      "Yes. A 50 to 100 MHz benchtop such as the Rigol DS1054Z or Hantek DSO2D10 shows PWM, servo pulses, UART, I2C and SPI clearly, and most bench picks here decode serial buses. Where it runs short is very fast GPIO toggling on a Raspberry Pi or high-speed SPI, where edges need more bandwidth. A pocket 200 kHz scope like the FNIRSI DSO152 is too slow for anything but PWM and audio.",
  },
  {
    question: "What is the best oscilloscope for students?",
    answer:
      "If you already carry a laptop, the Digilent Analog Discovery 3 replaces a whole lab bench: a 14-bit two-channel scope, a two-channel generator, 16 logic lines and ±5V supplies through free software. It needs a computer and its full 30+ MHz needs the BNC adapter. Students with desk space are better served by a four-channel benchtop such as the Rigol DS1054Z, which is quicker to operate with physical knobs.",
  },
];

export default function BestOscilloscopesPage() {
  return (
    <>
      <RoundupHero
        category="oscilloscopes"
        label="Oscilloscopes"
        path="/oscilloscopes/best-beginner-oscilloscopes"
        heading="Best Beginner Oscilloscopes: Which One Should You Buy?"
        description="For most beginners the best oscilloscope is the Rigol DS1054Z: four 50 MHz channels, a 7-inch screen and years of tutorials, and we have tested it. Want 12-bit detail and a touchscreen? The Rigol DHO804 is the step up. Below, bandwidth, sample rate and channels explained simply, with picks for every budget."
        updated="2026-10-21"
        picks={picks.filter((p) => !p.unavailable).slice(0, 10)}
      />
      <section className="mx-auto max-w-6xl px-6 pt-12">
        <div className="max-w-4xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold">Which oscilloscope should a beginner buy?</h2>
            <p className="text-muted leading-7">
              Buy a four-channel benchtop scope if you can: the Rigol DS1054Z is the proven starter, the DHO804 adds
              12-bit resolution, and the Siglent SDS1104X-E doubles the bandwidth to 100 MHz. All three are scopes we
              have bought and tested. Pick a handheld, pocket or USB scope only if portability or a laptop matters more
              to you than screen size, channels and memory.
            </p>
            <DataTable head={["Your situation", "Start with", "What you get"]} rows={starterRows} />
            <p className="text-muted leading-7">
              A good starter oscilloscope for a hobbyist is simply one that covers your fastest signal with room to spare
              and has enough channels to compare signals. A 16 MHz Arduino clock, for example, wants roughly 5 × 16 =
              80 MHz to keep its edges square, while PWM, audio and I2C at 100 or 400 kHz look fine on any bench scope
              here. The buying advice further down works through bandwidth, channels and budget step by step, and{" "}
              <Link href="/oscilloscopes/50mhz-vs-100mhz-oscilloscope" className={linkClass}>
                50 MHz vs 100 MHz
              </Link>{" "}
              settles the most common upgrade question.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold">Read the three headline specs before the rankings</h2>
            <p className="text-muted leading-7">
              Every scope below is sold on bandwidth, sample rate and channel count, and beginners are often oversold
              on the first while overlooking how the second falls when more channels are switched on. If those terms
              are new, start with{" "}
              <Link href="/oscilloscopes/what-is-oscilloscope-bandwidth" className={linkClass}>
                what oscilloscope bandwidth means
              </Link>{" "}
              and{" "}
              <Link href="/oscilloscopes/what-does-gsa-s-mean" className={linkClass}>
                what GSa/s means
              </Link>
              , then the{" "}
              <Link href="/oscilloscopes/oscilloscope-buying-guide" className={linkClass}>
                oscilloscope buying guide
              </Link>{" "}
              for memory depth, triggering and probes. Not sure you need a scope at all? Our{" "}
              <Link href="/oscilloscopes/oscilloscope-vs-multimeter" className={linkClass}>
                oscilloscope vs multimeter
              </Link>{" "}
              comparison shows what each tool can and can&apos;t see.
            </p>
            <p className="text-muted leading-7">
              Our three hands-on tested picks each have a deeper write-up: the{" "}
              <Link href="/oscilloscopes/rigol-ds1054z-review" className={linkClass}>
                Rigol DS1054Z review
              </Link>
              , the{" "}
              <Link href="/oscilloscopes/siglent-sds1104x-e-review" className={linkClass}>
                Siglent SDS1104X-E review
              </Link>{" "}
              and{" "}
              <Link href="/oscilloscopes/rigol-dho804-vs-rigol-ds1054z" className={linkClass}>
                Rigol DHO804 vs DS1054Z
              </Link>
              , which weighs 12-bit resolution against the older classic. If your first projects are microcontrollers,
              the{" "}
              <Link href="/oscilloscopes/best-oscilloscope-for-arduino-projects" className={linkClass}>
                best oscilloscope for Arduino projects
              </Link>{" "}
              ranks for that work, and the{" "}
              <Link href="/oscilloscopes/best-oscilloscope-for-home-electronics-lab" className={linkClass}>
                home electronics lab guide
              </Link>{" "}
              looks at a scope as part of a full bench. When it arrives,{" "}
              <Link href="/oscilloscopes/how-to-use-an-oscilloscope" className={linkClass}>
                how to use an oscilloscope
              </Link>{" "}
              takes you from probe compensation to your first stable trigger.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold">Bandwidth across the range</h2>
            <p className="text-muted leading-7">
              The picks span more than three orders of magnitude, from pocket testers rated in kilohertz to benchtops
              rated in hundreds of megahertz. The kilohertz-class tools are fine for audio, sensors and learning what a
              waveform looks like, but they can&apos;t show a microcontroller&apos;s clock edges. Anything from about 50
              MHz up handles the typical hobby bench.
            </p>
            <Figure
              caption={
                <>
                  Rated bandwidth in MHz for a representative spread of the picks, on a log scale. The Hantek 1008B
                  figure comes from its manual and the Analog Discovery 3 is left out because Digilent quotes &quot;30+
                  MHz&quot; with an adapter.
                </>
              }
            >
              <BarChart
                log
                items={[
                  { label: "Hantek 1008B", value: 0.1, display: "100 kHz" },
                  { label: "FNIRSI DSO152", value: 0.2, display: "200 kHz" },
                  { label: "FNIRSI DSO-TC3", value: 0.5, display: "500 kHz" },
                  { label: "PicoScope 2204A", value: 10, display: "10 MHz" },
                  { label: "Hantek 6022BE", value: 20, display: "20 MHz" },
                  { label: "Rigol DS1054Z", value: 50, display: "50 MHz", highlight: true },
                  { label: "Rigol DHO804", value: 70, display: "70 MHz" },
                  { label: "Siglent SDS1104X-E", value: 100, display: "100 MHz" },
                  { label: "Hantek DSO2D15", value: 150, display: "150 MHz" },
                  { label: "Siglent SDS1202X-E", value: 200, display: "200 MHz" },
                  { label: "Rigol DHO924S", value: 250, display: "250 MHz" },
                  { label: "FNIRSI DPOS350P", value: 350, display: "350 MHz" },
                ]}
              />
            </Figure>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold">What happens to sample rate with four channels on</h2>
            <p className="text-muted leading-7">
              The headline sample rate usually applies to one channel. Most scopes share their converters, so the rate
              per channel drops as you switch channels on. With all four in use, the Siglent SDS1104X-E keeps 500 MSa/s
              per channel, twice the DS1054Z&apos;s 250 MSa/s. As a rough check, a scope wants several samples per
              cycle of the fastest signal: 250 MSa/s on a 25 MHz signal gives 10 samples per cycle, enough to see its
              shape.
            </p>
            <Figure caption={<>Per-channel sample rate in MSa/s with three or four channels on, as each maker states it.</>}>
              <BarChart
                items={[
                  { label: "Siglent SDS1104X-E", value: 500, display: "500 MSa/s", highlight: true },
                  { label: "Rigol DHO804", value: 312.5, display: "312.5 MSa/s" },
                  { label: "Rigol DHO914", value: 312.5, display: "312.5 MSa/s" },
                  { label: "Rigol DHO914S", value: 312.5, display: "312.5 MSa/s" },
                  { label: "Rigol DS1054Z", value: 250, display: "250 MSa/s" },
                  { label: "Rigol DS1104Z-S Plus", value: 250, display: "250 MSa/s" },
                ]}
              />
            </Figure>
            <DataTable
              head={["Scope", "Bandwidth", "1-channel rate", "4-channel rate", "ADC"]}
              rows={fourChannelRows}
            />
            <p className="text-xs text-muted leading-5">
              From the maker&apos;s page or datasheet for each model. &quot;Not in our data&quot; means we haven&apos;t
              verified the converter resolution for that model, not that it is unusual.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold">Analog vs digital: which kind of oscilloscope to buy</h2>
            <p className="text-muted leading-7">
              Every oscilloscope ranked here is digital, and that is the right choice for nearly every buyer today. An
              analog oscilloscope steers an electron beam across a CRT in real time, so a fast repeating signal looks
              smooth and continuous, but it can&apos;t store a one-off event or calculate measurements. A digital storage
              oscilloscope samples the input, keeps it in memory and draws it on an LCD, which lets it freeze a glitch,
              measure frequency, rise time and amplitude for you, decode I2C or UART traffic and save screenshots.
            </p>
            <DataTable
              head={["", "Analog oscilloscope", "Digital storage oscilloscope"]}
              rows={[
                ["Capturing a single event", "No; the trace fades", "Yes, with single-shot trigger"],
                ["Automatic measurements", "No; read the graticule", "Yes: frequency, Vpp, rise time and more"],
                ["Serial decoding", "No", "Available on most picks here"],
                ["Display of fast repeating signals", "Continuous and smooth", "Depends on update rate and memory"],
                ["Availability", "Mostly secondhand", "New, with warranty"],
              ]}
            />
            <p className="text-muted leading-7">
              The full explanation, including when an old analog scope is still worth having on the bench, is in our{" "}
              <Link href="/oscilloscopes/analog-vs-digital-oscilloscope" className="text-accent hover:underline">
                analog vs digital oscilloscope
              </Link>{" "}
              guide. If you are new to the instrument altogether, start with{" "}
              <Link href="/oscilloscopes/what-is-an-oscilloscope" className="text-accent hover:underline">
                what an oscilloscope is
              </Link>{" "}
              and the{" "}
              <Link href="/oscilloscopes/oscilloscope-buying-guide" className="text-accent hover:underline">
                oscilloscope buying guide
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <ReviewArticle sources={SCOPE_TOPICS}
        hideByline
        picks={picks}
        maxRanked={10}
        faqs={faqs}
        advice={advice}
        howWeChose="We compared bandwidth, channel count, and sample rate against the signals beginners and hobbyists actually measure, from audio-range work to microcontroller debugging."
      />
      <ContentLinks category="oscilloscopes" />
    </>
  );
}
