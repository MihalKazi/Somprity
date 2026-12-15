import Image from "next/image";
import type { Dict } from "@/i18n/dict";
import { BaselineHead } from "@/components/script/baseline-head";

const TILTS = ["-3deg", "2deg", "-1.5deg", "3deg"];

export function Team({ d }: { d: Dict["team"] }) {
  return (
    <section id="team" aria-labelledby="team-title" className="scroll-mt-20 border-t border-rule py-20 lg:py-28">
      <div className="khata-pad mx-auto max-w-[90rem]">
        <BaselineHead id="team-title" title={d.title} sub={d.sub} theme="together" />
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {d.members.map((m, i) => (
            <li key={m.id} className="settle-tilt" style={{ ["--tilt" as string]: TILTS[i], ["--tilt-from" as string]: i % 2 ? "-8deg" : "8deg" }}>
              <figure className="polaroid relative">
                <span className="tape -top-3 left-1/2 -translate-x-1/2" style={{ rotate: i % 2 ? "4deg" : "-5deg" }} aria-hidden />
                <div className="relative aspect-square overflow-hidden bg-teal-wash">
                  <Image src={`/team/${m.id}.webp`} alt={m.name} fill sizes="(min-width:1024px) 20vw, 45vw" className="object-cover object-top" />
                </div>
                <figcaption className="px-1 pt-3">
                  <span className="hand block text-[1.25rem] leading-tight text-navy">{m.name}</span>
                  <span className="mt-1 block text-[0.9rem] leading-snug text-navy-soft">{m.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
