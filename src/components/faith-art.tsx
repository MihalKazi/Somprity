"use client";

import Image from "next/image";
import { motion } from "motion/react";
import type { Faith } from "@/data/scripture";

const SRC: Record<Faith, string> = {
  islam: "/art/faith-islam-v3.webp",
  hindu: "/art/faith-hindu-v3.webp",
  buddhist: "/art/faith-buddhist-v3.webp",
  christian: "/art/faith-christian-v3.webp",
};

/** Watercolor + ink Bangladeshi architectural vignette per faith, matching the #f6eddd paper ground. */
export function FaithArt({ faith, delay = 0, small }: { faith: Faith; delay?: number; small?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-full overflow-hidden ${small ? "h-20" : "aspect-[16/10]"}`}
    >
      <Image
        src={SRC[faith]}
        alt=""
        fill
        sizes={small ? "160px" : "(min-width: 640px) 280px, 90vw"}
        className="object-cover object-center mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </motion.div>
  );
}
