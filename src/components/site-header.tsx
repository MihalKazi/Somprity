"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Globe, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/i18n";
import type { Dict } from "@/i18n/dict";

export function SiteHeader({ lang, d }: { lang: Locale; d: Dict["nav"] }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Server render sees internal /bn path; browser sees public URL. Strip either prefix.
  const bare = pathname.replace(/^\/(en|bn)(?=\/|$)/, "") || "/";
  const otherHref = href(lang === "bn" ? "en" : "bn", bare);
  const home = href(lang, "/");

  const items = [
    { label: d.incidents, to: `${home}#map`, key: "home", active: bare === "/" },
    { label: d.facts, to: href(lang, "/faith-facts"), key: "facts", active: bare.startsWith("/faith-facts") },
    { label: d.resources, to: href(lang, "/resources"), key: "resources", active: bare.startsWith("/resources") },
    { label: d.campaigns, to: href(lang, "/campaigns"), key: "campaigns", active: bare.startsWith("/campaigns") },
  ];

  return (
    <header className="sticky top-0 z-50 px-3 pt-2.5 sm:px-6 lg:pt-3">
      <div
        className={`mx-auto flex h-14 max-w-[82rem] items-center gap-4 px-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 lg:h-[3.85rem] ${
          scrolled
            ? "rounded-full border border-sheet/15 bg-navy/95 text-sheet shadow-[0_18px_40px_-14px_rgb(20_33_61/0.65)] backdrop-blur-md"
            : "rounded-full border border-transparent bg-transparent text-navy"
        }`}
      >
        {/* Brand wordmark */}
        <Link href={home} className={`group flex shrink-0 items-center gap-2 no-underline ${scrolled ? "text-sheet" : "text-navy"}`} aria-label="Somprity">
          <span className="font-display text-[1.55rem] leading-none">
            {lang === "bn" ? "সম্প্রীতি" : "Somprity"}
          </span>
          <span className="size-1.5 translate-y-[1px] rounded-full bg-orange transition-transform duration-300 group-hover:scale-150" aria-hidden />
        </Link>

        {/* Center desktop nav with sliding active capsule */}
        <nav aria-label="Primary" className="mx-auto hidden lg:block">
          <ul
            className={`flex items-center gap-1 rounded-full p-1 transition-colors ${
              scrolled ? "border border-sheet/12 bg-sheet/[0.08]" : "border border-navy/[0.08] bg-sheet/65 backdrop-blur-sm"
            }`}
          >
            {items.map((it) => (
              <li key={it.key}>
                <Link
                  href={it.to}
                  className={`relative inline-flex rounded-full px-3.5 py-1.5 text-[0.94rem] font-medium no-underline transition-colors ${
                    scrolled
                      ? it.active
                        ? "text-navy"
                        : "text-sheet/80 hover:text-sheet"
                      : it.active
                        ? "text-navy"
                        : "text-navy-soft hover:text-navy"
                  }`}
                >
                  {it.active && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        scrolled ? "bg-sheet shadow-sm" : "bg-sheet shadow-[0_2px_8px_-3px_rgb(20_33_61/0.25)] ring-1 ring-navy/[0.08]"
                      }`}
                    />
                  )}
                  {it.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <Link
            href={otherHref}
            hrefLang={lang === "bn" ? "en" : "bn"}
            aria-label={d.switchLangLabel}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.86rem] font-semibold no-underline transition-colors ${
              scrolled
                ? "border-sheet/25 bg-sheet/[0.08] text-sheet/90 hover:border-sheet/50 hover:text-sheet"
                : "border-navy/15 bg-paper/60 text-navy-soft hover:border-navy/35 hover:text-navy"
            }`}
          >
            <Globe size={14} strokeWidth={2} aria-hidden />
            {d.switchLang}
          </Link>
          <Link
            href={`${home}#join`}
            className={`ink-btn hidden !px-4 !py-1.5 !text-[0.92rem] sm:inline-flex ${
              scrolled ? "bg-orange text-sheet hover:bg-orange-ink" : "ink-btn-primary"
            }`}
          >
            {d.join}
          </Link>
          <button
            type="button"
            className={`grid size-10 place-items-center rounded-full border lg:hidden ${
              scrolled ? "border-sheet/25 bg-sheet/10 text-sheet" : "border-navy/15 bg-sheet/70 text-navy"
            }`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? d.close : d.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile frosted sheet */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-[82rem] overflow-hidden rounded-2xl border border-navy/12 bg-sheet/95 shadow-[0_24px_48px_-20px_rgb(20_33_61/0.45)] backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-rule/60 px-4 py-2">
              {items.map((it, i) => (
                <motion.li
                  key={it.key}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.04 }}
                >
                  <Link
                    href={it.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3 font-display text-[1.25rem] text-navy no-underline"
                  >
                    <span>{it.label}</span>
                    {it.active && <span className="size-2 rounded-full bg-orange" aria-hidden />}
                  </Link>
                </motion.li>
              ))}
              <li className="py-3">
                <Link
                  href={`${home}#join`}
                  onClick={() => setOpen(false)}
                  className="ink-btn ink-btn-primary w-full justify-center"
                >
                  {d.join}
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
