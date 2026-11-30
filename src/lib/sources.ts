import type { Pick } from "@/components/ReviewArticle";

/**
 * Primary sources for the "Sources & references" section on roundups, reviews
 * and comparisons (<Sources>). Rules:
 * - Only manufacturer pages/manuals/datasheets and standards or safety bodies.
 *   No retailers, affiliate sites, forums or Wikipedia.
 * - Every URL here was loaded live (HTTP 200, right document) before it was
 *   added; the check log is automation/sources-verification.json. Re-run
 *   `node automation/check-sources.mjs` after editing this file.
 * - Keys of PRODUCT_SOURCES are exact Pick names.
 */
export type SourceRef = { title: string; publisher: string; url: string };

/** Where the research summary's "How we research" link points. */
export const RESEARCH_METHOD_HREF = "/how-we-research";

const MAX_SOURCES = 10;

export const TOPIC_SOURCES = {
  "iec-61010-1": {
    title: "IEC 61010-1:2010+AMD1:2016, Safety requirements for electrical equipment for measurement, control and laboratory use, Part 1",
    publisher: "International Electrotechnical Commission (IEC)",
    url: "https://webstore.iec.ch/en/publication/59769",
  },
  "iec-61010-2-030": {
    title: "IEC 61010-2-030:2010, Particular requirements for testing and measuring circuits (measurement categories)",
    publisher: "International Electrotechnical Commission (IEC)",
    url: "https://webstore.iec.ch/en/publication/4285",
  },
  "iec-61010-2-033": {
    title: "IEC 61010-2-033:2023, Particular requirements for hand-held multimeters for domestic and professional use",
    publisher: "International Electrotechnical Commission (IEC)",
    url: "https://webstore.iec.ch/en/publication/75916",
  },
  "iec-61010-2-032": {
    title: "IEC 61010-2-032:2023, Particular requirements for hand-held and hand-manipulated current sensors (clamp meters)",
    publisher: "International Electrotechnical Commission (IEC)",
    url: "https://webstore.iec.ch/en/publication/75917",
  },
  "iec-61010-031": {
    title: "IEC 61010-031:2022, Safety requirements for hand-held and hand-manipulated probe assemblies",
    publisher: "International Electrotechnical Commission (IEC)",
    url: "https://webstore.iec.ch/en/publication/81135",
  },
  "fluke-abc": {
    title: "ABCs of multimeter safety (application note)",
    publisher: "Fluke",
    url: "https://media.fluke.com/51012112-8f43-4aa7-a30a-b2e3016e8f2f_original%20file.pdf",
  },
  "osha-electrical": {
    title: "Electrical safety overview",
    publisher: "U.S. Occupational Safety and Health Administration (OSHA)",
    url: "https://www.osha.gov/electrical",
  },
  "osha-1910-333": {
    title: "29 CFR 1910.333, Selection and use of electrical work practices",
    publisher: "U.S. Occupational Safety and Health Administration (OSHA)",
    url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
  },
  "nfpa-70e": {
    title: "NFPA 70E, Standard for Electrical Safety in the Workplace",
    publisher: "National Fire Protection Association (NFPA)",
    url: "https://www.nfpa.org/product/nfpa-70e-standard/p0070ecode",
  },
  "ipc-j-std-001": {
    title: "IPC releases J revisions of J-STD-001 (Requirements for Soldered Electrical and Electronic Assemblies) and IPC-A-610",
    publisher: "IPC (Global Electronics Association)",
    url: "https://www.electronics.org/news-release/ipc-releases-j-revisions-two-leading-standards-electronics-assembly",
  },
  "ipc-a-610": {
    title: "IPC-A-610J, Acceptability of Electronic Assemblies: table of contents (PDF)",
    publisher: "IPC (Global Electronics Association)",
    url: "https://www.electronics.org/TOC/IPC-A-610J_TOC.pdf",
  },
  "osha-lead": {
    title: "Lead: hazards and workplace exposure",
    publisher: "U.S. Occupational Safety and Health Administration (OSHA)",
    url: "https://www.osha.gov/lead",
  },
  "hse-rosin": {
    title: "Controlling health risks from rosin (colophony)-based solder flux fume (INDG249)",
    publisher: "UK Health and Safety Executive (HSE)",
    url: "https://www.hse.gov.uk/pubns/indg249.htm",
  },
} satisfies Record<string, SourceRef>;

export type SourceTopic = keyof typeof TOPIC_SOURCES;

/** Topic sets used across the money pages. */
export const MULTIMETER_TOPICS: SourceTopic[] = ["iec-61010-1", "iec-61010-2-033", "fluke-abc", "osha-electrical"];
export const ELECTRICIAN_TOPICS: SourceTopic[] = [...MULTIMETER_TOPICS, "nfpa-70e"];
export const CLAMP_TOPICS: SourceTopic[] = ["iec-61010-1", "iec-61010-2-032", "fluke-abc", "osha-electrical", "nfpa-70e"];
/** Pages that pit a multimeter against a clamp meter or tester. */
export const MIXED_TOPICS: SourceTopic[] = ["iec-61010-1", "iec-61010-2-033", "iec-61010-2-032", "fluke-abc", "osha-electrical"];
export const SCOPE_TOPICS: SourceTopic[] = ["iec-61010-1", "iec-61010-2-030", "iec-61010-031"];
export const SOLDERING_TOPICS: SourceTopic[] = ["ipc-j-std-001", "ipc-a-610", "osha-lead", "hse-rosin"];

const FLUKE_DMM = "https://www.fluke.com/en-us/product/electrical-testing/digital-multimeters/";
const fluke = (model: string, path: string, what = "product page and specifications"): SourceRef[] => [
  { title: `${model} ${what}`, publisher: "Fluke", url: path.startsWith("http") ? path : FLUKE_DMM + path },
];

/** Maker sources per Pick name, most useful first (product page, then manual/datasheet). */
export const PRODUCT_SOURCES: Record<string, SourceRef[]> = {
  // Fluke
  "Fluke 101": fluke("Fluke 101", "https://www.fluke.com/en-in/product/electrical-testing/digital-multimeters/fluke-101"),
  "Fluke 106": fluke("Fluke 106", "fluke-106"),
  "Fluke 107": fluke("Fluke 107", "pocket-107"),
  "Fluke 113": fluke("Fluke 113", "fluke-113"),
  "Fluke 114": fluke("Fluke 114", "fluke-114"),
  "Fluke 115": fluke("Fluke 115", "fluke-115"),
  "Fluke 116": fluke("Fluke 116", "fluke-116"),
  "Fluke 117": fluke("Fluke 117", "fluke-117"),
  "Fluke 117/323 Kit": fluke("Fluke 117/323 kit", "fluke-117-323-kit"),
  "Fluke 15B+": fluke("Fluke 15B+", "fluke-15b-plus"),
  "Fluke 17B+": fluke("Fluke 17B+", "fluke-17b-plus"),
  "Fluke 179": fluke("Fluke 179", "fluke-179"),
  "Fluke 175": fluke("Fluke 175", "fluke-175"),
  "Fluke 177": fluke("Fluke 177", "fluke-177"),
  "Fluke 287": fluke("Fluke 287", "fluke-287"),
  "Fluke 289": fluke("Fluke 289", "fluke-289"),
  "Fluke 87V": fluke("Fluke 87V", "fluke-87v"),
  "Fluke 88V": fluke("Fluke 88V", "fluke-88v"),
  "Fluke 323": fluke("Fluke 323", "https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-323"),
  "Fluke 902 FC": fluke("Fluke 902 FC", "https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/fluke-902-fc"),
  "Fluke 393 FC": fluke("Fluke 393 FC", "https://www.fluke.com/en-us/product/electrical-testing/clamp-meters/393-fc"),
  "Fluke T5-600": fluke("Fluke T5-600", "https://www.fluke.com/en-us/product/electrical-testing/basic-testers/fluke-t5-600"),
  "Fluke 1587 FC": fluke("Fluke 1587 FC", "https://www.fluke.com/en-us/product/electrical-testing/insulation-testers/fluke-1587-fc"),
  "Fluke 789": fluke("Fluke 789", "https://www.fluke.com/en-us/product/calibration-tools/ma-loop-calibrators/fluke-789"),
  "Fluke 771": fluke("Fluke 771", "https://www.fluke.com/en-us/product/calibration-tools/ma-loop-calibrators/fluke-771"),
  "Fluke 772": fluke("Fluke 772", "https://www.fluke.com/en-us/product/calibration-tools/ma-loop-calibrators/fluke-772"),

  // Other multimeter and clamp-meter makers
  "Klein Tools MM400": [
    { title: "Klein Tools MM400 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/catalog/multimeters/digital-multimeter-auto-ranging-600v" },
    { title: "Klein Tools MM400 instruction manual (PDF)", publisher: "Klein Tools", url: "https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/MM400_1390110ART_WEB.pdf" },
  ],
  "Klein Tools MM450": [
    { title: "Klein Tools MM450 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/MM450" },
    { title: "Klein Tools MM450 instruction manual (PDF)", publisher: "Klein Tools", url: "https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/MM450%20Instructions_web.pdf" },
  ],
  "Klein Tools MM420": [{ title: "Klein Tools MM420 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/MM420" }],
  "Klein Tools MM720": [
    { title: "Klein Tools MM720 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/MM720" },
    { title: "Klein Tools MM720 manual (PDF)", publisher: "Klein Tools", url: "https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/MM720_Manual_Web.pdf" },
  ],
  "Klein Tools MM325": [
    { title: "Klein Tools MM325 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/MM325" },
    { title: "Klein Tools MM325 instruction manual (PDF)", publisher: "Klein Tools", url: "https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/MM325%20Instructions_web.pdf" },
  ],
  "Klein Tools MM460S": [{ title: "Klein Tools MM460S product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/MM460S" }],
  "Klein Tools CL445": [{ title: "Klein Tools CL445 product page", publisher: "Klein Tools", url: "https://www.kleintools.com/product/CL445" }],
  "Milwaukee 2235-20": [{ title: "Milwaukee 2235-20 400 A clamp meter product page", publisher: "Milwaukee Tool", url: "https://www.milwaukeetool.com/products/details/400-amp-clamp-meter/2235-20" }],
  "Southwire 14070T": [{ title: "Southwire 14070T TechPro TRMS multimeter product page", publisher: "Southwire", url: "https://www.southwire.com/tools-equipment/test-measurement/14070t-multimeter-techpro-trms/p/63018240" }],
  "Southwire 16030A": [{ title: "Southwire 16030A AutoSelect multimeter product page", publisher: "Southwire", url: "https://www.southwire.com/tools-equipment/test-measurement/16030a-multimeter-autoselect/p/63019140" }],
  "Craftsman CMMT14171": [{ title: "Craftsman CMMT14171 600V auto digital multimeter product page", publisher: "Craftsman", url: "https://www.craftsman.com/en-us/product/cmmt14171/600v-max-auto-digital-multimeter" }],
  "Extech EX330": [{ title: "Extech EX330 product page", publisher: "Extech (Teledyne FLIR)", url: "https://www.extech.com/products/ex330/" }],
  "Extech EX355": [{ title: "Extech EX355 product page", publisher: "Extech (Teledyne FLIR)", url: "https://www.extech.com/products/ex355/" }],
  "AstroAI DM6000AR": [{ title: "AstroAI DM6000AR product page", publisher: "AstroAI", url: "https://www.astroai.com/astroai-digital-multimeter-trms-6000-counts/ap/100019" }],
  "AstroAI AM33D": [{ title: "AstroAI AM33D product page", publisher: "AstroAI", url: "https://www.astroai.com/digital-multimeter-2000-counts-am33d/ap/100071" }],
  "Brymen BM235": [
    { title: "Brymen BM230/BM235 product page", publisher: "Brymen", url: "https://www.brymen.com/PD02BM230_235.html" },
    { title: "Brymen BM230 series catalog (PDF)", publisher: "Brymen", url: "http://www.brymen.com/images/ProductsList/BM230_List/BM230_Catalog.pdf" },
  ],
  "UNI-T UT139C": [{ title: "UNI-T UT139 series product page", publisher: "UNI-T (Uni-Trend)", url: "https://meters.uni-trend.com/product/ut139-series/" }],
  "UNI-T UT181A": [{ title: "UNI-T UT181A product page", publisher: "UNI-T (Uni-Trend)", url: "https://meters.uni-trend.com/product/ut181a/" }],
  "UNI-T UT61E+": [{ title: "UNI-T UT61+ series product page", publisher: "UNI-T (Uni-Trend)", url: "https://meters.uni-trend.com/product/ut61plus-series/" }],
  "UNI-T UT620A": [{ title: "UNI-T UT620A micro-ohm meter product page", publisher: "UNI-T (Uni-Trend)", url: "https://meters.uni-trend.com/product/ut620a/" }],
  "UNI-T UT620C+": [{ title: "UNI-T UT620C+ micro-ohmmeter product page", publisher: "UNI-T (Uni-Trend)", url: "https://meters.uni-trend.com/product/ut620cplus-micro-ohmmeter/" }],
  "Fieldpiece SC260": [{ title: "Fieldpiece SC260 clamp meter product page", publisher: "Fieldpiece Instruments", url: "https://www.fieldpiece.com/product/sc260-compact-clamp-meter-with-true-rms/" }],
  "Fieldpiece SC480": [{ title: "Fieldpiece SC480 clamp meter product page", publisher: "Fieldpiece Instruments", url: "https://www.fieldpiece.com/product/sc480-wireless-power-clamp-meter/" }],
  "Hioki DT4256": [
    { title: "Hioki DT4256 digital multimeter product page", publisher: "Hioki", url: "https://www.hioki.com/us-en/products/testers/dmm-3/id_5777" },
    { title: "Hioki DT4250 series instruction manual (PDF)", publisher: "Hioki", url: "https://www.hioki.com/sites/default/files/2021-04/DT4251A981-04.pdf" },
  ],
  "UEi DL579": [
    { title: "UEi DL579 clamp meter product page", publisher: "UEi Test Instruments", url: "https://www.ueitest.com/ECommerce/product/dl579/600a-dual-display-trms-clamp-w-tempcapacitance" },
    { title: "UEi DL579 instruction manual (PDF)", publisher: "UEi Test Instruments", url: "https://www.ueitest.com/ecommerce/site/content/PDFs/DL579/DL579_MAN_ENG_202153.pdf" },
  ],
  "Innova 3320": [{ title: "Innova 3320 auto-ranging multimeter product page", publisher: "Innova", url: "https://www.innova.com/products/auto-ranging-dmm-3320" }],
  "Innova 3340": [{ title: "Innova 3340 automotive multimeter product page", publisher: "Innova", url: "https://www.innova.com/products/automotive-dmm-3340" }],
  "Power Probe DM300AUTO": [{ title: "Power Probe DM300AUTO automotive multimeter page", publisher: "Power Probe", url: "https://powerprobe.com/en/dm300auto-your-new-power-probe-automotive-multimeter/" }],
  "KAIWEETS HT118A": [{ title: "KAIWEETS HT118A product page", publisher: "KAIWEETS", url: "https://kaiweets.com/products/ht118a-digital-multimeter" }],
  "KAIWEETS HT118E": [{ title: "KAIWEETS HT118E product page", publisher: "KAIWEETS", url: "https://kaiweets.com/products/ht118e-20000-counts-digital-multimeter" }],
  "KAIWEETS HT208D": [{ title: "KAIWEETS HT208D clamp meter product page", publisher: "KAIWEETS", url: "https://kaiweets.com/products/ht208d-1000a-inrush-clamp-meter" }],

  // Oscilloscopes
  "Rigol DS1054Z": [
    { title: "Rigol DS1000Z series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/1000z/" },
    { title: "Rigol DS1000Z series datasheet (PDF)", publisher: "Rigol", url: "https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf" },
  ],
  "Rigol DS1104Z-S Plus": [
    { title: "Rigol DS1000Z series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/1000z/" },
    { title: "Rigol DS1000Z series datasheet (PDF)", publisher: "Rigol", url: "https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z_DataSheet_EN.pdf" },
  ],
  "Rigol DS1102Z-E": [{ title: "Rigol DS1000Z-E series datasheet (PDF)", publisher: "Rigol", url: "https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z-E_DataSheet_EN.pdf" }],
  "Rigol DS1202Z-E": [{ title: "Rigol DS1000Z-E series datasheet (PDF)", publisher: "Rigol", url: "https://www.rigol.com/dam/global/downloads/brochures/en/data-sheet/oscilloscopes/DS1000Z-E_DataSheet_EN.pdf" }],
  "Rigol DHO804": [
    { title: "Rigol DHO800 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho800/" },
    { title: "Rigol DHO800 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf" },
  ],
  "Rigol DHO802": [
    { title: "Rigol DHO800 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho800/" },
    { title: "Rigol DHO800 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf" },
  ],
  "Rigol DHO814": [
    { title: "Rigol DHO800 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho800/" },
    { title: "Rigol DHO800 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-11201b15-e890-4a0d-ba67-cbbc4c525562/1/-/-/-/-/DHO800_DataSheet_EN.pdf" },
  ],
  "Rigol DHO914": [
    { title: "Rigol DHO900 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho900/" },
    { title: "Rigol DHO900 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-bea3b849-2334-4a6c-8bb3-ed67dc16b97f/1/-/-/-/-/DHO900_DataSheet_EN.pdf" },
  ],
  "Rigol DHO914S": [
    { title: "Rigol DHO900 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho900/" },
    { title: "Rigol DHO900 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-bea3b849-2334-4a6c-8bb3-ed67dc16b97f/1/-/-/-/-/DHO900_DataSheet_EN.pdf" },
  ],
  "Rigol DHO924S": [
    { title: "Rigol DHO900 series product page", publisher: "Rigol", url: "https://www.rigolna.com/products/digital-oscilloscopes/dho900/" },
    { title: "Rigol DHO900 series datasheet (PDF)", publisher: "Rigol", url: "https://beyondmeasure.rigoltech.com/acton/attachment/1579/f-bea3b849-2334-4a6c-8bb3-ed67dc16b97f/1/-/-/-/-/DHO900_DataSheet_EN.pdf" },
  ],
  "Siglent SDS1104X-E": [
    { title: "Siglent SDS1000X-E series product page", publisher: "Siglent", url: "https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/" },
    { title: "Siglent SDS1000X-E series datasheet (PDF)", publisher: "Siglent", url: "https://siglentna.com/download/22005/" },
  ],
  "Siglent SDS1202X-E": [
    { title: "Siglent SDS1000X-E series product page", publisher: "Siglent", url: "https://siglentna.com/digital-oscilloscopes/sds1000x-e-series-super-phosphor-oscilloscopes/" },
    { title: "Siglent SDS1000X-E series datasheet (PDF)", publisher: "Siglent", url: "https://siglentna.com/download/22005/" },
  ],
  "Siglent SDS1104X-U": [
    { title: "Siglent SDS1000X-U series product page", publisher: "Siglent", url: "https://siglentna.com/digital-oscilloscopes/sds1000x-u/" },
    { title: "Siglent SDS1000X-U series datasheet (PDF)", publisher: "Siglent", url: "https://siglentna.com/download/19383/" },
  ],
  "Siglent SDS1102CML+": [{ title: "Siglent SDS1000CML+ series product page", publisher: "Siglent", url: "https://siglentna.com/digital-oscilloscopes/sds1000cml-series-digital-storage-oscilloscope/" }],
  "Siglent SDS814X HD": [
    { title: "Siglent SDS800X HD series product page", publisher: "Siglent", url: "https://siglentna.com/digital-oscilloscopes/sds800x-hd-digital-storage-oscilloscope/" },
    { title: "Siglent SDS800X HD datasheet (PDF)", publisher: "Siglent", url: "https://siglentna.com/download/42432/" },
  ],
  "Keysight EDUX1052G": [
    { title: "Keysight InfiniiVision 1000 X-Series datasheet (PDF)", publisher: "Keysight", url: "https://www.keysight.com/content/dam/keysight/en/doc/ungate/data-sheets/5992-3484.pdf" },
  ],
  "Hantek DSO2D10": [
    { title: "Hantek DSO2000 series product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/17182" },
    { title: "Hantek DSO2000 series user manual (PDF)", publisher: "Hantek", url: "https://www.hantek.com/uploadpic/hantek/files/20250326/DSO2000%20Series%20Digital%20Storage%20Oscilloscope%20User%20Manual20250326154940.pdf" },
  ],
  "Hantek DSO2C10": [
    { title: "Hantek DSO2000 series product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/17182" },
    { title: "Hantek DSO2000 series user manual (PDF)", publisher: "Hantek", url: "https://www.hantek.com/uploadpic/hantek/files/20250326/DSO2000%20Series%20Digital%20Storage%20Oscilloscope%20User%20Manual20250326154940.pdf" },
  ],
  "Hantek DSO2D15": [
    { title: "Hantek DSO2000 series product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/17182" },
    { title: "Hantek DSO2000 series user manual (PDF)", publisher: "Hantek", url: "https://www.hantek.com/uploadpic/hantek/files/20250326/DSO2000%20Series%20Digital%20Storage%20Oscilloscope%20User%20Manual20250326154940.pdf" },
  ],
  "Hantek DSO5102P": [
    { title: "Hantek DSO5102P product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/96" },
    { title: "Hantek DSO5000P series datasheet (PDF)", publisher: "Hantek", url: "https://www.hantek.com/product/datasheet/dso5000p_datasheet.pdf" },
  ],
  "Hantek 6022BE": [
    { title: "Hantek 6022BE product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/118" },
    { title: "Hantek 6022BE user manual (PDF)", publisher: "Hantek", url: "https://www.hantek.com/uploadpic/hantek/files/20210609/Hantek6022BE_Manual_EN.pdf" },
  ],
  "Hantek 2D72": [
    { title: "Hantek 2000 series handheld scopemeter product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/13174" },
    { title: "Hantek 2000 series handheld scopemeter manual (PDF)", publisher: "Hantek", url: "https://api.e.hantek.com/upload/2018/10/10/Hantek2000%C2%A0Series%C2%A0Handheld%C2%A0Scopemeter%C2%A0Manual_EN%C2%A0V1.1.pdf" },
  ],
  "Hantek 1008B": [{ title: "Hantek 1008B product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/13169" }],
  "Hantek 1008C": [{ title: "Hantek 1008C product page", publisher: "Hantek", url: "https://www.hantek.com/products/detail/13170" }],
  "PicoScope 2204A": [
    { title: "PicoScope 2000 Series product page", publisher: "Pico Technology", url: "https://www.picotech.com/oscilloscope/2000/picoscope-2000-series" },
    { title: "PicoScope 2000 Series datasheet (PDF)", publisher: "Pico Technology", url: "https://www.picotech.com/download/datasheets/picoscope-2000-series-data-sheet-en.pdf" },
  ],
  "PicoScope 2206B": [
    { title: "PicoScope 2000 Series product page", publisher: "Pico Technology", url: "https://www.picotech.com/oscilloscope/2000/picoscope-2000-series" },
    { title: "PicoScope 2000 Series datasheet (PDF)", publisher: "Pico Technology", url: "https://www.picotech.com/download/datasheets/picoscope-2000-series-data-sheet-en.pdf" },
  ],
  "Digilent Analog Discovery 3": [
    { title: "Analog Discovery 3 datasheet (PDF)", publisher: "Digilent", url: "https://files.digilent.com/datasheets/Analog-Discovery-3-Datasheet.pdf" },
  ],
  "FNIRSI DSO152": [{ title: "FNIRSI DSO152 product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/dso-152" }],
  "FNIRSI 2C53T": [{ title: "FNIRSI 2C53T product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/2c53t" }],
  "FNIRSI DSO-TC3": [{ title: "FNIRSI DSO-TC3 product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/dso-tc3" }],
  "FNIRSI 1014D": [{ title: "FNIRSI 1014D product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/1014d" }],
  "FNIRSI DSO-510": [{ title: "FNIRSI DSO-510 product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/dso-510" }],
  "FNIRSI DPOS350P": [{ title: "FNIRSI DPOS350P product page", publisher: "FNIRSI", url: "https://www.fnirsi.com/products/dpos350p" }],
  "HANMATEK DOS1102": [{ title: "HANMATEK DOS1102 product page", publisher: "HANMATEK", url: "https://hanmatek.com/products/hanmatek-dos1102-110mhz-2ch-oscilloscope" }],

  // Soldering
  "Hakko FX-888DX": [{ title: "Hakko FX-888DX soldering station product page", publisher: "American Hakko", url: "https://hakkousa.com/fx-888dx.html" }],
  "Hakko FX888D": [{ title: "Hakko FX-888D soldering station product page", publisher: "American Hakko", url: "https://hakkousa.com/fx888d-digital-soldering-station.html" }],
  "Pinecil V2": [
    { title: "Pinecil documentation", publisher: "PINE64", url: "https://pine64.org/documentation/Pinecil/" },
    { title: "Pinecil specifications", publisher: "PINE64", url: "https://pine64.org/documentation/Pinecil/Further_information/Specifications/" },
  ],
  "Weller WE1010NA": [{ title: "Weller WE1010NA soldering station product page", publisher: "Weller", url: "https://www.weller-tools.com/us/en/industrial-soldering/products/soldering-stations/we1010na-120v" }],
  "YIHUA 862BD+": [{ title: "YIHUA 862BD+ hot air rework station product page", publisher: "YIHUA", url: "https://yihua-soldering.com/product-1-3-1-hot-air-rework-station-en/147662/" }],
  "YIHUA 926 III": [{ title: "YIHUA 926LED III / IV soldering station product page", publisher: "YIHUA", url: "https://www.yihua-soldering.com/9-1-yihua-926led-iii-926led-iv-digital-soldering-iron-station.html" }],
  "YIHUA 939D+": [{ title: "YIHUA 936A II / 939D III soldering station product page", publisher: "YIHUA", url: "https://www.yihua-soldering.com/9-3-yihua-936a-ii-939d-iii-constant-temperature-soldering-station.html" }],
  "X-Tronic 3020-XTS": [
    { title: "X-Tronic 3020-XTS soldering station product page", publisher: "X-Tronic", url: "https://xtronicusa.com/X-Tronic-Model-3020-XTS-LED-Soldering-Station-p74220205" },
    { title: "X-Tronic 3020-XTS instructions", publisher: "X-Tronic", url: "https://xtronicusa.com/support/manuals/22-x-tronic-3020-xts-instructions/file" },
  ],
};

/**
 * The page's source list: each featured Pick's primary maker source first (in
 * page order), then the topic sources, then second maker sources (manuals,
 * datasheets) while there's room. Deduplicated by URL and capped at 10.
 */
export function buildSourceList(picks: Pick[], topics: SourceTopic[]): SourceRef[] {
  const out: SourceRef[] = [];
  const seen = new Set<string>();
  const add = (s: SourceRef | undefined, limit = MAX_SOURCES) => {
    if (!s || seen.has(s.url) || out.length >= limit) return;
    seen.add(s.url);
    out.push(s);
  };
  const topicRefs = topics.map((t) => TOPIC_SOURCES[t]);
  const productRoom = Math.max(MAX_SOURCES - topicRefs.length, 3);
  const product = picks.map((p) => PRODUCT_SOURCES[p.name] ?? []);
  for (const list of product) add(list[0], productRoom);
  for (const list of product) for (const s of list.slice(1)) add(s, productRoom);
  for (const t of topicRefs) add(t);
  return out;
}
