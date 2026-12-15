"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAMES = [
  { src: "/art/youth-table.webp", w: 1072, h: 691 },
  { src: "/art/reel-photos.webp", w: 1152, h: 581 },
  { src: "/art/community-board.webp", w: 672, h: 681 },
  { src: "/art/polaroid-river.webp", w: 440, h: 291 },
];

/** A strip of film frames that drifts sideways as the page scrolls (GSAP ScrollTrigger scrub). */
export function Filmstrip() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelector(".strip"), { xPercent: 4, rotate: -5 }, {
        xPercent: -22, rotate: -2, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative -mx-5 overflow-hidden py-6 sm:mx-0" aria-hidden>
      <div className="strip flex w-max -rotate-3 gap-0 bg-[#0e1a33] px-3 py-7 shadow-[0_20px_40px_-20px_rgb(0_0_0/.6)]" style={{ backgroundImage: "radial-gradient(circle, #f4eddf 36%, transparent 40%), radial-gradient(circle, #f4eddf 36%, transparent 40%)", backgroundSize: "26px 13px, 26px 13px", backgroundRepeat: "repeat-x", backgroundPosition: "0 8px, 0 calc(100% - 8px)" }}>
        {[...FRAMES, ...FRAMES].map((f, i) => (
          <div key={i} className="relative mx-1.5 h-40 w-56 shrink-0 overflow-hidden bg-navy sm:h-48 sm:w-64">
            <Image src={f.src} alt="" fill sizes="16rem" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
