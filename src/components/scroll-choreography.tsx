"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Site-wide scroll motion synced to Lenis via GSAP ScrollTrigger. Off under prefers-reduced-motion. */
export function ScrollChoreography() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Staggered soft reveal for headings, copy, and list rows.
      gsap.utils.toArray<HTMLElement>(".settle").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      // 2. Continuous subtle vertical parallax on framed artworks & team cards.
      gsap.utils.toArray<HTMLElement>(".settle-tilt").forEach((el, i) => {
        const shift = i % 2 === 0 ? -24 : 24;
        gsap.fromTo(
          el,
          { y: -shift, opacity: 0.85 },
          {
            y: shift,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });

      // 3. Draw every gold baseline rule left → right when entering view.
      gsap.utils.toArray<HTMLElement>("[data-rule-draw]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "0% 50%",
          duration: 1.0,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
