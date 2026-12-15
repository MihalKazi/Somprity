import { scriptWords, scriptClass } from "@/data/script-words";

const LEFT_WORDS = [
  ...scriptWords.peace,
  ...scriptWords.truth,
  ...scriptWords.harmony,
];

const RIGHT_WORDS = [
  ...scriptWords.together,
  ...scriptWords.knowledge,
  ...scriptWords.peace,
];

/** Stitched botanical/geometric divider motif echoed in the side gutters. */
function StitchMotif() {
  return (
    <svg viewBox="0 0 36 72" className="h-16 w-9 shrink-0 text-navy/35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2.5 3" strokeLinecap="round" aria-hidden>
      <path d="M18 2 V18" />
      <polygon points="18,22 28,36 18,50 8,36" />
      <circle cx="18" cy="36" r="4" />
      <path d="M18 54 V70" />
    </svg>
  );
}

/**
 * Subtle stitched side-margin rails inspired by Bangladeshi editorial/portal gutters.
 * Desktop-only (xl+), pointer-events-none, single classical-script WORDS only (per PRODUCT.md).
 */
export function MarginGutters() {
  return (
    <div className="pointer-events-none fixed inset-y-0 inset-x-0 z-0 hidden select-none xl:block" aria-hidden>
      {/* Left stitched script rail */}
      <div className="absolute bottom-0 left-2 top-0 flex w-10 flex-col items-center justify-around overflow-hidden border-r border-dashed border-navy/[0.12] opacity-[0.38] 2xl:left-4 2xl:w-12">
        {LEFT_WORDS.map((w, i) => (
          <div key={`l-${i}`} className="flex flex-col items-center gap-3">
            <span
              className={`${scriptClass[w.script]} whitespace-nowrap text-[0.95rem] tracking-wide text-navy [writing-mode:vertical-rl] rotate-180`}
              dir={w.script === "ar" ? "rtl" : undefined}
            >
              {w.word}
            </span>
            {i % 2 === 1 && <StitchMotif />}
          </div>
        ))}
      </div>

      {/* Right stitched script rail */}
      <div className="absolute bottom-0 right-2 top-0 flex w-10 flex-col items-center justify-around overflow-hidden border-l border-dashed border-navy/[0.12] opacity-[0.38] 2xl:right-4 2xl:w-12">
        {RIGHT_WORDS.map((w, i) => (
          <div key={`r-${i}`} className="flex flex-col items-center gap-3">
            {i % 2 === 0 && <StitchMotif />}
            <span
              className={`${scriptClass[w.script]} whitespace-nowrap text-[0.95rem] tracking-wide text-navy [writing-mode:vertical-rl]`}
              dir={w.script === "ar" ? "rtl" : undefined}
            >
              {w.word}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
