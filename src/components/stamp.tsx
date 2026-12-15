"use client";

import { motion } from "motion/react";
import { BadgeCheck, CircleDashed, CircleX, TriangleAlert } from "lucide-react";
import type { Verification } from "@/data/samples";

const STYLE: Record<Verification, { color: string; Icon: typeof BadgeCheck; tilt: number }> = {
  verified: { color: "var(--color-teal)", Icon: BadgeCheck, tilt: -4 },
  awaiting: { color: "var(--color-orange-ink)", Icon: CircleDashed, tilt: 3 },
  misleading: { color: "var(--color-orange-ink)", Icon: TriangleAlert, tilt: -3 },
  false: { color: "var(--color-overprint)", Icon: CircleX, tilt: 4 },
};

/** Rubber-stamp verdict. `animate` presses it onto the paper. */
export function Stamp({ status, label, small, animate }: { status: Verification; label: string; small?: boolean; animate?: boolean }) {
  const { color, Icon, tilt } = STYLE[status];
  return (
    <motion.span
      className={`stamp ${small ? "text-[0.85rem]" : "text-[1rem]"}`}
      style={{ color }}
      initial={animate ? { scale: 1.6, opacity: 0 } : false}
      animate={{ scale: 1, opacity: 0.92 }}
      transition={{ type: "spring", stiffness: 520, damping: 20, delay: animate ? 0.18 : 0 }}
    >
      <Icon size={small ? 14 : 17} strokeWidth={2.4} aria-hidden />
      {label}
    </motion.span>
  );
}
