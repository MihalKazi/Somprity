import Image from "next/image";
import Link from "next/link";
import { HandHeart, Megaphone, Film } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { href, numberFmt } from "@/lib/i18n";
import type { Dict } from "@/i18n/dict";

export function SiteFooter({ lang, d }: { lang: Locale; d: Dict }) {
  const home = href(lang, "/");
  const join = lang === "bn"
    ? { title: "যুক্ত হোন", sub: "ফর্মগুলো শিগগিরই চালু হবে।", items: [
        { Icon: Megaphone, label: "গুজব বা ঘটনা জানান" },
        { Icon: HandHeart, label: "স্বেচ্ছাসেবক হোন" },
        { Icon: Film, label: "রিলের লিংক জমা দিন" },
      ] }
    : { title: "Get involved", sub: "Forms open soon.", items: [
        { Icon: Megaphone, label: "Report a rumour or incident" },
        { Icon: HandHeart, label: "Volunteer" },
        { Icon: Film, label: "Submit your reel link" },
      ] };
  return (
    <footer className="torn-top">
      <section id="join" aria-labelledby="join-title" className="scroll-mt-20 mx-auto max-w-[90rem] px-5 pb-12 pt-20 sm:px-8 lg:px-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end">
          <div>
            <h2 id="join-title" className="text-[clamp(2.1rem,3.8vw,3.4rem)] font-[900] text-navy">{join.title}</h2>
            <p className="hand mt-2 text-[1.3rem] text-orange-ink">{join.sub}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {join.items.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-md border-2 border-dashed border-navy/25 px-4 py-4 text-[1.02rem] font-semibold text-navy-soft">
                <Icon size={22} className="shrink-0 text-teal" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Image src="/art/footer-skyline.webp" alt="" width={1600} height={420} sizes="100vw" className="h-auto w-full opacity-95 mix-blend-multiply" aria-hidden />

      <div className="bg-navy text-sheet/80">
        <div className="mx-auto grid max-w-[90rem] gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] lg:px-16">
          <div>
            <img
              src={`/brand/Somprity-${lang}-Reverse.svg`}
              alt={lang === "bn" ? "সম্প্রীতি" : "Somprity"}
              className="h-9 w-auto"
            />
            <p className="hand mt-3 text-[1.25rem] text-orange">{d.footer.tagline}</p>
            <p className="mt-4 text-[0.95rem]">{d.footer.built}</p>
          </div>
          <nav aria-label={d.footer.links}>
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-[1rem]">
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={`${home}#map`}>{d.nav.incidents}</Link></li>
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={href(lang, "/faith-facts")}>{d.nav.facts}</Link></li>
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={href(lang, "/resources")}>{d.nav.resources}</Link></li>
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={href(lang, "/campaigns")}>{d.nav.campaigns}</Link></li>
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={`${home}#team`}>{lang === "bn" ? "আমাদের টিম" : "Our team"}</Link></li>
              <li><Link className="text-sheet/85 no-underline hover:text-orange" href={`${home}#join`}>{d.nav.join}</Link></li>
            </ul>
          </nav>
          <p className="border-t border-sheet/15 pt-5 text-[0.85rem] md:col-span-2">
            © {numberFmt(lang).format(2026).replace(/[,٬]/g, "")} {d.footer.rights} · somprity.org
          </p>
        </div>
      </div>
    </footer>
  );
}
