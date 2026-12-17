// [musteriye sor] EN/DE translations are ours; current team list is unknown, add or remove entries here.
import type { Localized } from "./types";

export type Member = {
  id: string;
  name: string;
  /** Optional portrait under public/ (4:5). Leave unset to show the brand placeholder. */
  photo?: string;
  role: Localized<string>;
  /** Omit when no biography was provided. */
  bio?: Localized<string>;
  /** Shown in the smaller second row (support staff). */
  compact?: boolean;
};

const dentist: Localized<string> = { tr: "Diş Hekimi", en: "Dentist", de: "Zahnarzt" };

const manager: Localized<string> = { tr: "Müdire", en: "Clinic Manager", de: "Klinikleitung" };
const assistant: Localized<string> = { tr: "Diş Hekimi Asistanı", en: "Dental Assistant", de: "Zahnarzthelferin" };
const secretary: Localized<string> = { tr: "Sekreter", en: "Secretary", de: "Sekretärin" };
const support: Localized<string> = { tr: "Yardımcı Personel", en: "Support Staff", de: "Hilfspersonal" };

export const team: Member[] = [
  {
    id: "caglar-gurbuz",
    name: "Dt. Çağlar GÜRBÜZ",
    photo: "/images/team/caglar-gurbuz.webp",
    role: dentist,
  },
  { id: "mustafa-akgul", name: "Dt. Mustafa AKGÜL", photo: "/images/team/mustafa-akgul.webp", role: dentist },
  { id: "selin-kurt", name: "Dt. Selin KURT", photo: "/images/team/selin-kurt.webp", role: dentist },
  { id: "sena-yigit", name: "Sena YİĞİT", photo: "/images/team/sena-yigit.webp", role: manager, compact: true },
  { id: "fatma-candar", name: "Fatma CANDAR", photo: "/images/team/fatma-candar.webp", role: assistant, compact: true },
  { id: "reside-karakas", name: "Reşide KARAKAŞ", photo: "/images/team/reside-karakas.webp", role: secretary, compact: true },
  { id: "buket-balcioglu", name: "Buket BALCIOĞLU", photo: "/images/team/buket-balcioglu.webp", role: support, compact: true },
];
