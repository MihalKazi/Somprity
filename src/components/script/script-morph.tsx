"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ScriptWord } from "@/data/script-words";
import { scriptClass } from "@/data/script-words";
import type { Locale } from "@/lib/i18n";

const LANG_ATTR = { ar: "ar", deva: "sa", brahmi: "pi", latin: "en", bn: "bn" } as const;

/**
 * Signature interaction: one huge word on a shared baseline that writes itself in each
 * script in turn (Arabic right-to-left, the rest left-to-right). The baseline and guides
 * run past the column edge (`bleed`) so the line crosses whatever sits beside it.
 * Sized by the smaller of width and height so it fits any screen.
 */
export function ScriptMorph({ words, lang, interval = 2600 }: { words: ScriptWord[]; lang: Locale; interval?: number }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [paused, reduce, interval, words.length]);

  const cur = words[i];
  const rtl = cur.script === "ar";

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <div className="relative h-[clamp(5.5rem,min(22vw,20svh),12.5rem)]">
        {/* one gold brush stroke for the words to stand on (no ruled lines) */}
        <svg viewBox="0 0 400 24" preserveAspectRatio="none" className="absolute bottom-[14%] left-0 h-[clamp(0.6rem,1.4svh,1rem)] w-[min(100%,28rem)] text-gold" aria-hidden>
          <path d="M4 15 C 70 6, 150 20, 230 11 S 360 9, 396 13" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity=".85" />
        </svg>
        <AnimatePresence mode="wait">
          <motion.p
            key={cur.script}
            lang={LANG_ATTR[cur.script]}
            dir={rtl ? "rtl" : "ltr"}
            className={`absolute bottom-[24%] left-0 translate-y-[0.2em] whitespace-nowrap leading-none text-navy ${scriptClass[cur.script]} text-[clamp(3.6rem,min(14vw,15svh),10.5rem)]`}
            initial={{ clipPath: rtl ? "inset(-40% 0 -40% 100%)" : "inset(-40% 100% -40% 0)", filter: "blur(6px)", opacity: 0.4 }}
            animate={{ clipPath: "inset(-40% 0% -40% 0%)", filter: "blur(0px)", opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)", y: -10, transition: { duration: 0.35 } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {cur.word}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* index: the five scripts, active one in ink */}
      <ul className="mt-[clamp(0.75rem,2.5svh,1.75rem)] flex gap-x-[clamp(0.9rem,2.6vw,2.2rem)]">
        {words.map((w, n) => (
          <li key={w.script}>
            <button
              type="button"
              onClick={() => { setI(n); setPaused(true); }}
              aria-pressed={n === i}
              className={`flex flex-col items-start transition-colors ${n === i ? "text-navy" : "text-navy-soft/55 hover:text-navy-soft"}`}
            >
              <span className={`text-[clamp(1.05rem,2.2svh,1.4rem)] leading-tight ${scriptClass[w.script]}`} lang={LANG_ATTR[w.script]} dir={w.script === "ar" ? "rtl" : undefined}>
                {w.word}
              </span>
              <span className="mt-0.5 text-[0.68rem] font-semibold tracking-wide">{lang === "bn" ? w.lang_bn : w.lang_en}</span>
              <motion.span className="mt-1 h-0.5 rounded-full bg-orange" initial={false} animate={{ width: n === i ? 20 : 0 }} transition={{ duration: 0.4 }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
