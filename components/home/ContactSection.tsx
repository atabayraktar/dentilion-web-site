import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { getDict } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import ContactForm from "@/components/ContactForm";
import MapFacade from "@/components/MapFacade";
import OpenBadge from "@/components/OpenBadge";
import { ClockIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";

const row =
  "flex min-h-14 items-center gap-1.5 whitespace-nowrap rounded-ui border border-line bg-bg px-1.5 py-3 text-[clamp(0.8125rem,4vw,1.125rem)] transition-colors duration-200 hover:border-accent sm:gap-3 sm:whitespace-normal sm:px-4 sm:text-base";
const chip = "grid h-7 w-7 shrink-0 place-items-center rounded-ui bg-accent/10 text-accent sm:h-10 sm:w-10 [&>svg]:size-4 sm:[&>svg]:size-[1.375rem]";

export default function ContactSection({ locale }: { locale: Locale }) {
  const t = contact[locale];
  const u = getDict(locale);
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <section id="iletisim" className="contact py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-[clamp(2rem,5vw,4rem)]">{t.title}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-[clamp(3rem,6vw,8rem)]">
          <div className="flex min-w-0 flex-col gap-6">
            <div className="rounded-ui border border-line bg-bg p-5">
              <h3 className="flex items-center gap-3 text-lg max-sm:justify-center"><span className={chip}><ClockIcon /></span>{u.hours}<OpenBadge openLabel={u.openNow} closedLabel={u.closedNow} /></h3>
              <ul className="mt-3">
                {site.hours.map((h) => (
                  <li key={h.open + h.close} className="flex justify-between gap-4 border-b border-line py-2 last:border-0">
                    <span>{h.label[locale]}</span>
                    <span>{h.open} - {h.close}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:max-xl:grid-cols-1">
              <a href={`https://wa.me/${site.whatsapp}`} {...ext} className={`${row} max-sm:justify-center`}><span className={chip}><WhatsAppIcon fill="currentColor" /></span>{site.whatsappDisplay}</a>
              <a href={`tel:${site.phone.tel}`} className={`${row} max-sm:justify-center`}><span className={chip}><PhoneIcon /></span>{site.phone.display}</a>
              <a href={`mailto:${site.email}`} {...ext} className={`${row} min-w-0 sm:break-all max-sm:col-span-2 max-sm:justify-center`}><span className={chip}><MailIcon /></span>{site.email}</a>
              <a href={site.instagram} {...ext} className={`${row} min-w-0 sm:break-all max-sm:col-span-2 max-sm:justify-center`}><span className={chip}><InstagramIcon /></span>@dentilioncanakkale</a>
            </div>
            <address className="not-italic">
              <a href={site.mapUrl} {...ext} className={`${row} justify-center`}>
                <span className={chip}><PinIcon /></span>
                <span className="text-[clamp(0.5rem,3.1vw,0.875rem)] sm:text-base">{site.address.short}</span>
              </a>
            </address>
            <MapFacade title={t.mapTitle} className="!min-h-[26rem] flex-1 sm:!min-h-72" />
          </div>
          <ContactForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
