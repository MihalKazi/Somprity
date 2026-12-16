/**
 * BBS-inspired stitched side-margin line-art gutters (desktop xl+ only).
 * Rendered as direct siblings (no isolated z-index wrapper) so mix-blend-multiply
 * blends the pure-white background straight into the warm cream paper behind it.
 */
export function MarginGutters() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 left-0 w-16 select-none opacity-[0.14] mix-blend-multiply sm:w-24 sm:opacity-[0.17] md:w-28 xl:w-44 xl:opacity-[0.22] 2xl:w-56"
        style={{
          backgroundImage: 'url("/art/side-gutter-v2.webp")',
          backgroundRepeat: "repeat-y",
          backgroundSize: "135% auto",
          backgroundPosition: "center -120px",
          maskImage: "linear-gradient(to right, black 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 72%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 right-0 w-16 -scale-x-100 select-none opacity-[0.14] mix-blend-multiply sm:w-24 sm:opacity-[0.17] md:w-28 xl:w-44 xl:opacity-[0.22] 2xl:w-56"
        style={{
          backgroundImage: 'url("/art/side-gutter-v2.webp")',
          backgroundRepeat: "repeat-y",
          backgroundSize: "135% auto",
          backgroundPosition: "center -120px",
          maskImage: "linear-gradient(to right, black 72%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, black 72%, transparent 100%)",
        }}
      />
    </>
  );
}
