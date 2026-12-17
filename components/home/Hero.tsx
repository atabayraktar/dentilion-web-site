import Image from "next/image";
import Link from "next/link";
import Quiz from "@/components/Quiz";
import ArrowCircle from "@/components/ui/ArrowCircle";
import { home } from "@/content/home";
import { localePath, type Locale } from "@/lib/i18n";

const TILES = [
  {
    href: "/#hizmetlerimiz",
    src: "/images/clinic/room-orange.webp",
    pos: "50% 68%",
    label: { tr: "Hizmetlerimiz", en: "Our services", de: "Leistungen" },
    alt: { tr: "Dentilion muayene odası ve tedavi koltuğu", en: "Dentilion treatment room and dental chair", de: "Dentilion Behandlungsraum mit Behandlungsstuhl" },
    sizes: "(min-width: 1280px) 40vw, (min-width: 1280px) 60vw, (min-width: 1024px) 100vw, 150vw",
  },
  {
    href: "/#blog",
    src: "/images/stock/xray-tablet.webp",
    pos: "50% 50%",
    label: { tr: "Blog", en: "Blog", de: "Blog" },
    alt: { tr: "Tablette panoramik diş röntgeni", en: "Panoramic dental X-ray on a tablet", de: "Zahnärztliches Panoramaröntgenbild auf einem Tablet" },
    sizes: "(min-width: 1280px) 40vw, (min-width: 1280px) 60vw, (min-width: 1024px) 100vw, 150vw",
  },
  {
    href: "/#iletisim",
    src: "/images/clinic/reception.webp",
    pos: "50% 50%",
    label: { tr: "İletişim", en: "Contact", de: "Kontakt" },
    alt: { tr: "Dentilion resepsiyon", en: "Dentilion reception", de: "Dentilion Empfang" },
    sizes: "(min-width: 1280px) 60vw, (min-width: 1024px) 100vw, 150vw",
  },
] as const;

export default function Hero({ locale }: { locale: Locale }) {
  const c = home[locale].hero;
  return (
    <section data-hero className="hero relative isolate overflow-hidden">
      <svg aria-hidden viewBox="0 0 48 56" fill="none" stroke="currentColor" strokeWidth={0.5} strokeLinejoin="round" className="hero-tooth"><path pathLength={1} d="M24 9c-4-4-14-4-16 6-1 8 4 12 5 20 .7 6 2 14 5 14 3 0 3-10 6-10s3 10 6 10c3 0 4.3-8 5-14 1-8 6-12 5-20-2-10-12-10-16-6Z" /></svg>
      <div className="wrap grid items-center gap-6 pb-16 md:gap-10 lg:landscape:min-h-svh pt-28 lg:gap-12 lg:pt-32 lg:landscape:grid-cols-12 lg:portrait:min-h-0">
        <div className="hero-copy lg:landscape:col-span-6">
          <h1 className="hero-title"><span className="hero-title-grad">{c.title}</span></h1>
          <p className="mt-6 max-w-[44ch] text-muted md:text-lg">{c.text}</p>
          <div className="hero-quiz mt-8 max-w-xl">
            <Quiz locale={locale} />
          </div>
        </div>
        <ul className="hero-tiles order-first lg:landscape:order-none lg:landscape:col-span-6">
          {TILES.map((t, i) => (
            <li key={t.href} className={i === 2 ? "col-span-2" : undefined} style={{ "--i": i } as React.CSSProperties}>
              <Link href={localePath(locale, t.href)} className="hero-tile group">
                <Image src={t.src} alt={t.alt[locale]} fill quality={85} priority={i === 0} sizes={t.sizes} className="object-cover" style={{ objectPosition: t.pos }} />
                <span className="hero-tile-cap">
                  {t.label[locale]}
                  <ArrowCircle />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
