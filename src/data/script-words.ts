// Single words (never verses) in the five scripts, by theme.
// Arabic: Amiri. Sanskrit: Devanagari. Pali: Brahmi. English: Latin. Bangla.
// TODO(team): native readers to confirm each word before launch.

export type Script = "ar" | "deva" | "brahmi" | "latin" | "bn";
export type ScriptWord = { script: Script; word: string; translit: string; lang_bn: string; lang_en: string };
export type WordTheme = "peace" | "truth" | "knowledge" | "harmony" | "together";

const L = {
  ar: ["আরবি", "Arabic"],
  deva: ["সংস্কৃত", "Sanskrit"],
  brahmi: ["পালি · ব্রাহ্মী", "Pali · Brahmi"],
  latin: ["ইংরেজি", "English"],
  bn: ["বাংলা", "Bangla"],
} as const;

const w = (script: Script, word: string, translit: string): ScriptWord => ({ script, word, translit, lang_bn: L[script][0], lang_en: L[script][1] });

export const scriptWords: Record<WordTheme, ScriptWord[]> = {
  peace: [w("ar", "سلام", "salām"), w("deva", "शान्ति", "śānti"), w("brahmi", "𑀲𑀦𑁆𑀢𑀺", "santi"), w("latin", "Peace", "peace"), w("bn", "শান্তি", "shanti")],
  truth: [w("ar", "حق", "ḥaqq"), w("deva", "सत्य", "satya"), w("brahmi", "𑀲𑀘𑁆𑀘", "sacca"), w("latin", "Truth", "truth"), w("bn", "সত্য", "shotto")],
  knowledge: [w("ar", "علم", "ʿilm"), w("deva", "ज्ञान", "jñāna"), w("brahmi", "𑀜𑀸𑀡", "ñāṇa"), w("latin", "Knowledge", "knowledge"), w("bn", "জ্ঞান", "gyan")],
  harmony: [w("ar", "وئام", "wiʾām"), w("deva", "सौहार्द", "sauhārda"), w("brahmi", "𑀲𑀫𑀕𑁆𑀕𑀻", "samaggī"), w("latin", "Harmony", "harmony"), w("bn", "সম্প্রীতি", "somprity")],
  together: [w("ar", "معًا", "maʿan"), w("deva", "सह", "saha"), w("brahmi", "𑀲𑀳", "saha"), w("latin", "Together", "together"), w("bn", "একসাথে", "eksathe")],
};

export const scriptClass: Record<Script, string> = {
  ar: "script-ar",
  deva: "script-deva",
  brahmi: "script-brahmi",
  latin: "script-latin",
  bn: "script-bn",
};
