import { FaithArt } from "@/components/faith-art";
import type { Faith } from "@/data/scripture";
import type { Script } from "@/data/script-words";
import { scriptClass } from "@/data/script-words";

export const FAITH_SCRIPT: Record<Faith, Script> = { islam: "ar", hindu: "deva", buddhist: "brahmi", christian: "latin" };
const TINT: Record<Faith, string> = {
  islam: "bg-teal/[0.06]",
  hindu: "bg-orange/[0.07]",
  buddhist: "bg-[#b08a2a]/[0.08]",
  christian: "bg-navy/[0.05]",
};

export const FAITH_INK: Record<Faith, string> = {
  islam: "text-teal",
  hindu: "text-orange-ink",
  buddhist: "text-[#8a6a12]",
  christian: "text-navy",
};

const FAITH_BG: Record<Faith, string> = {
  islam: "bg-teal",
  hindu: "bg-orange",
  buddhist: "bg-[#b08a2a]",
  christian: "bg-navy",
};

const FAITH_RULE: Record<Faith, string> = {
  islam: "border-teal/30 group-hover:border-teal/70",
  hindu: "border-orange/30 group-hover:border-orange/70",
  buddhist: "border-[#b08a2a]/35 group-hover:border-[#8a6a12]/70",
  christian: "border-navy/25 group-hover:border-navy/60",
};

const SCRIPT_META: Record<Faith, { bn: string; en: string }> = {
  islam: { bn: "কুরআন", en: "Qur'an" },
  hindu: { bn: "বেদ ও গীতা", en: "Vedic" },
  buddhist: { bn: "ত্রিপিটক", en: "Tipitaka" },
  christian: { bn: "বাইবেল", en: "Bible" },
};

/**
 * A scripture passage set in the site's one-baseline system:
 * the faith's own architecture, a single theme word in its classical script,
 * clear faith crest + source tradition, quote, and reference.
 */
export function ScriptureLeaf({ faith, label, text, refText, word, lang = "bn", compact, delay = 0 }: { faith: Faith; label: string; text: string; refText: string; word?: string; lang?: "bn" | "en"; compact?: boolean; delay?: number }) {
  const sc = FAITH_SCRIPT[faith];
  if (compact) {
    return (
      <div className="rounded-md bg-sheet px-3.5 py-3 shadow-[0_0_0_1px_rgb(20_33_61/.1)]">
        <div className="flex items-baseline justify-between gap-2">
          <p className={`inline-flex items-center gap-1.5 text-[0.82rem] font-bold ${FAITH_INK[faith]}`}>
            <span className={`size-1.5 rounded-full ${FAITH_BG[faith]}`} aria-hidden />
            {label}
          </p>
          {word && (
            <span className={`${scriptClass[sc]} text-[0.95rem] ${FAITH_INK[faith]} opacity-75`} dir={sc === "ar" ? "rtl" : undefined} aria-hidden>
              {word}
            </span>
          )}
        </div>
        <blockquote className="mt-1 font-display text-[0.95rem] leading-snug text-navy">{text}</blockquote>
        <p className="mt-1 text-[0.7rem] text-navy-soft">{refText}</p>
      </div>
    );
  }

  return (
    <figure className={`group h-full overflow-hidden rounded-[6px] bg-sheet shadow-[0_0_0_1px_rgb(20_33_61/.08),0_12px_28px_-22px_rgb(20_33_61/.35)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgb(20_33_61/.14),0_18px_36px_-22px_rgb(20_33_61/.45)]`}>
      <div className={`relative overflow-hidden ${TINT[faith]}`}>
        {/* faint single-word watermark in the faith's classical script */}
        {word && (
          <span
            aria-hidden
            dir={sc === "ar" ? "rtl" : undefined}
            className={`${scriptClass[sc]} pointer-events-none absolute right-3 top-2 z-10 select-none text-[2.2rem] leading-none opacity-[0.14] transition-opacity duration-300 group-hover:opacity-[0.26] ${FAITH_INK[faith]}`}
          >
            {word}
          </span>
        )}
        {/* small tradition pill top-left for instant recognition */}
        <span className={`absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-sheet/90 px-2.5 py-0.5 text-[0.74rem] font-semibold shadow-sm backdrop-blur-[2px] ${FAITH_INK[faith]}`}>
          <span className={`size-2 rounded-full ${FAITH_BG[faith]}`} aria-hidden />
          {label}
        </span>
        <FaithArt faith={faith} delay={delay} />
      </div>
      <figcaption className="px-4 pb-4 pt-3">
        <div className={`flex items-baseline justify-between gap-2 border-b pb-2 transition-colors duration-300 ${FAITH_RULE[faith]}`}>
          <span className={`text-[0.82rem] font-semibold ${FAITH_INK[faith]}`}>
            {SCRIPT_META[faith][lang]}
          </span>
          {word && (
            <span
              dir={sc === "ar" ? "rtl" : undefined}
              className={`${scriptClass[sc]} text-[1.08rem] leading-none ${FAITH_INK[faith]}`}
              aria-hidden
            >
              {word}
            </span>
          )}
        </div>
        <blockquote className="mt-3 font-display text-[1.12rem] leading-[1.48] text-navy">{text}</blockquote>
        <p className="mt-2 text-[0.78rem] text-navy-soft">{refText}</p>
      </figcaption>
    </figure>
  );
}
