import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { hasLocale, href } from "@/lib/i18n";
import { getDictionary } from "@/i18n/dict";
import { incidents } from "@/data/samples";
import { Hero, MapSection } from "@/components/home/hero";
import { FaithFacts } from "@/components/home/faith-facts";
import { Harmony } from "@/components/home/harmony";
import { Team } from "@/components/home/team";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const chapters = [
    {
      to: href(lang, "/resources"),
      title: d.resources.title,
      desc: d.resources.sub,
      art: "/art/fact-step-context.webp",
      w: 900,
      h: 600,
      script: "ज्ञान",
      scriptCls: "script-deva text-orange-ink",
    },
    {
      to: href(lang, "/campaigns"),
      title: d.campaign.title,
      desc: d.campaign.sub,
      art: "/art/fact-step-faiths.webp",
      w: 960,
      h: 440,
      script: "سلام",
      scriptCls: "script-ar text-navy",
    },
  ];
  return (
    <>
      <Hero lang={lang} d={d} />
      <MapSection lang={lang} d={d} incidents={incidents} />
      <FaithFacts lang={lang} d={d.facts} />
      <Harmony d={d.harmony} />

      {/* Open editorial chapter index — zero boxed SaaS cards */}
      <section aria-label={lang === "bn" ? "আরও বিভাগ" : "More sections"} className="py-16 lg:py-24">
        <div className="khata-pad mx-auto max-w-[80rem]">
          <ul className="border-t border-guide">
            {chapters.map((ch) => (
              <li key={ch.to} className="settle border-b border-guide">
                <Link
                  href={ch.to}
                  className="group grid items-center gap-6 py-8 no-underline transition-colors hover:bg-sheet/40 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:px-3 lg:gap-10 lg:py-9"
                >
                  <div className="relative aspect-[3/2] w-40 shrink-0 overflow-hidden sm:w-full">
                    <Image
                      src={ch.art}
                      alt=""
                      fill
                      sizes="(min-width:640px) 11rem, 10rem"
                      className="object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h2 className="font-display text-[clamp(1.9rem,3vw,2.6rem)] font-normal leading-[1.15] text-navy transition-colors group-hover:text-teal">
                        {ch.title}
                      </h2>
                      <span className={`${ch.scriptCls} text-[1.2rem] opacity-70 transition-opacity group-hover:opacity-100`} aria-hidden>
                        {ch.script}
                      </span>
                    </div>
                    <p className="mt-2 max-w-[52ch] text-[1.02rem] leading-relaxed text-navy-soft">{ch.desc}</p>
                  </div>
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-navy/20 text-navy transition-all duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-sheet">
                    <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Team d={d.team} />
    </>
  );
}
