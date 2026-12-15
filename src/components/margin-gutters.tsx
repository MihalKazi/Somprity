/** Stitched geometric motif placeholder in the side gutters. */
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

const SLOTS = [0, 1, 2, 3, 4];

/**
 * Subtle stitched side-margin rails reserved for future bespoke BD line-art illustrations.
 * Desktop-only (xl+), pointer-events-none, zero text.
 */
export function MarginGutters() {
  return (
    <div className="pointer-events-none fixed inset-y-0 inset-x-0 z-0 hidden select-none xl:block" aria-hidden>
      <div className="absolute bottom-0 left-2 top-0 flex w-10 flex-col items-center justify-around overflow-hidden border-r border-dashed border-navy/[0.12] opacity-[0.38] 2xl:left-4 2xl:w-12">
        {SLOTS.map((i) => (
          <StitchMotif key={`l-${i}`} />
        ))}
      </div>

      <div className="absolute bottom-0 right-2 top-0 flex w-10 flex-col items-center justify-around overflow-hidden border-l border-dashed border-navy/[0.12] opacity-[0.38] 2xl:right-4 2xl:w-12">
        {SLOTS.map((i) => (
          <StitchMotif key={`r-${i}`} />
        ))}
      </div>
    </div>
  );
}
