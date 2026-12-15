import type { ReactNode } from "react";
import type { WordTheme } from "@/data/script-words";
import { scriptClass, scriptWords } from "@/data/script-words";

/**
 * Section heading set on the shared gold baseline, with the theme word in all five
 * scripts sitting on the same line at the right. The system's recurring signature.
 */
export function BaselineHead({ id, title, sub, theme, tone = "light" }: { id: string; title: ReactNode; sub?: ReactNode; theme: WordTheme; tone?: "light" | "dark" }) {
  const words = scriptWords[theme];
  const ink = tone === "dark" ? "text-sheet" : "text-navy";
  const soft = tone === "dark" ? "text-sheet/55" : "text-navy-soft/70";
  return (
    <div className="settle">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id={id} className={`text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.05] ${ink}`}>
          {title}
        </h2>
        <p className={`flex flex-wrap items-baseline gap-x-4 gap-y-1 pb-1 text-[clamp(1.1rem,1.7vw,1.45rem)] ${soft}`} aria-hidden>
          {words.map((w) => (
            <span key={w.script} className={scriptClass[w.script]} dir={w.script === "ar" ? "rtl" : undefined}>
              {w.word}
            </span>
          ))}
        </p>
      </div>
      <div data-rule-draw className="mt-2 h-px bg-gold/80" aria-hidden />
      {sub && <p className={`mt-4 max-w-[46ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.65] ${tone === "dark" ? "text-sheet/80" : "text-navy-soft"}`}>{sub}</p>}
    </div>
  );
}
