import Image from "next/image";
import { home } from "@/content/home";
import { team, type Member } from "@/content/team";
import type { Locale } from "@/lib/i18n";
import ClinicGallery from "@/components/home/ClinicGallery";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

function Placeholder() {
  return (
    <div className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-ui bg-gradient-to-br from-accent/30 via-aqua/25 to-accent/10">
      <svg viewBox="0 0 48 56" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" className="h-1/3 text-accent/50" aria-hidden>
        <path d="M24 9c-4-4-14-4-16 6-1 8 4 12 5 20 .7 6 2 14 5 14 3 0 3-10 6-10s3 10 6 10c3 0 4.3-8 5-14 1-8 6-12 5-20-2-10-12-10-16-6Z" />
      </svg>
    </div>
  );
}

function TeamGrid({ list, locale, compact = false }: { list: Member[]; locale: Locale; compact?: boolean }) {
  return (
    <ul className={`mt-8 grid gap-4 md:gap-6 ${compact ? "team-grid-compact grid-cols-2 md:mt-6 md:grid-cols-4" : "team-grid grid-cols-2 md:grid-cols-3"}`}>
      {list.map((m, i) => (
        <li key={m.id} className={!compact && i === 0 ? "col-span-2 md:col-span-1" : undefined}>
          <Reveal delay={i * 60} className="h-full">
            <article className={`h-full rounded-ui border border-line bg-bg ${compact ? "p-2" : i === 0 ? "p-3" : "p-2 md:p-3"}`}>
              {m.photo ? (
                <Image src={m.photo} alt={m.name} width={800} height={1000} sizes={compact || i > 0 ? "(min-width:1024px) 30vw, (min-width:768px) 32vw, 46vw" : "(min-width:1024px) 30vw, (min-width:768px) 32vw, 92vw"} className="aspect-[4/5] w-full rounded-ui object-cover object-top" />
              ) : (
                <Placeholder />
              )}
              <div className={compact ? "px-1 pb-2 pt-3" : i === 0 ? "px-2 pb-3 pt-5" : "px-1 pb-2 pt-3 md:px-2 md:pb-3 md:pt-5"}>
                <h4 className={compact ? "text-base leading-tight" : i === 0 ? "text-xl leading-tight" : "text-base leading-tight md:text-xl"}>{m.name}</h4>
                <p className={`mt-1 text-accent ${compact ? "text-xs" : i === 0 ? "text-sm" : "text-xs md:text-sm"}`}>{m.role[locale]}</p>
                {m.bio && <p className={`text-muted ${i === 0 ? "mt-4" : "mt-2 max-md:text-xs max-md:leading-snug md:mt-4"}`}>{m.bio[locale]}</p>}
              </div>
            </article>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function AboutTeam({ locale }: { locale: Locale }) {
  const c = home[locale];
  return (
    <Section id="hakkimizda" className="bg-surface">
      <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
        <Reveal className="order-2 md:order-none md:col-span-7">
          <h2 className="text-[clamp(1.75rem,3.4vw,3.5rem)]">{c.about.title}</h2>
          <p className="mt-8 max-w-2xl text-lg">{c.about.text}</p>
        </Reveal>
        <Reveal className="order-1 md:order-none md:col-span-5" delay={80}>
          <div data-hash-top className="grid border border-aqua/30 bg-[#eefcfd] dark:border-line dark:bg-bg aspect-[16/9] place-items-center rounded-ui p-[10%] md:aspect-[4/3]">
            <Logo className="h-full w-auto max-w-full" />
          </div>
        </Reveal>
      </div>
      <Reveal>
        <h3 className="mt-16 max-w-3xl text-[clamp(1.5rem,2.8vw,2.5rem)] md:mt-24">{c.team.title}</h3>
      </Reveal>
      <TeamGrid list={team.filter((m) => !m.compact)} locale={locale} />
      <TeamGrid list={team.filter((m) => m.compact)} locale={locale} compact />
      <ClinicGallery locale={locale} />
    </Section>
  );
}
