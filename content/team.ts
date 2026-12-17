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
    bio: {
      tr: "1969 yılında Merzifon’da doğdu. Ortaokul ve Lise eğitimini Saint-Joseph Fransız Erkek Lisesi’nde tamamladı. 1996 yılında İstanbul Üniversitesi Çapa Diş Hekimliği Fakültesi'ni bitirdi.",
      en: "Born in Merzifon in 1969. Completed middle and high school at Saint-Joseph French Boys' High School. Graduated from Istanbul University Çapa Faculty of Dentistry in 1996.",
      de: "1969 in Merzifon geboren. Mittel- und Oberschule am Französischen Knabengymnasium Saint-Joseph abgeschlossen. 1996 Abschluss an der Zahnmedizinischen Fakultät Çapa der Universität Istanbul.",
    },
  },
  {
    id: "mustafa-akgul",
    name: "Dt. Mustafa AKGÜL",
    photo: "/images/team/mustafa-akgul.webp",
    role: dentist,
    bio: {
      tr: "1999 yılında Samsun'da doğdu. Lise eğitimini Samsun Anadolu Lisesi'nde tamamladı. 2022 yılında İstanbul Üniversitesi Çapa Diş Hekimliği Fakültesi'ni bitirdi.",
      en: "Born in Samsun in 1999. Completed high school at Samsun Anatolian High School. Graduated from Istanbul University Çapa Faculty of Dentistry in 2022.",
      de: "1999 in Samsun geboren. Die Schulausbildung am Anatolischen Gymnasium Samsun abgeschlossen. 2022 Abschluss an der Zahnmedizinischen Fakultät Çapa der Universität Istanbul.",
    },
  },
  {
    id: "selin-kurt",
    name: "Dt. Selin KURT",
    photo: "/images/team/selin-kurt.webp",
    role: dentist,
    bio: {
      tr: "2003 yılında Çanakkale’de doğdu. Lise eğitimini Biga İçdaş Fen Lisesi’nde tamamladı. 2026 yılında Kütahya Sağlık Bilimleri Üniversitesi Diş Hekimliği Fakültesi’ni bitirdi.",
      en: "Born in Çanakkale in 2003. Completed high school at Biga İçdaş Science High School. Graduated from Kütahya Health Sciences University Faculty of Dentistry in 2026.",
      de: "2003 in Çanakkale geboren. Die Schulausbildung am Naturwissenschaftlichen Gymnasium Biga İçdaş abgeschlossen. 2026 Abschluss an der Zahnmedizinischen Fakultät der Gesundheitswissenschaftlichen Universität Kütahya.",
    },
  },
  { id: "sena-yigit", name: "Sena YİĞİT", photo: "/images/team/sena-yigit.webp", role: manager, compact: true },
  { id: "fatma-candar", name: "Fatma CANDAR", photo: "/images/team/fatma-candar.webp", role: assistant, compact: true },
  { id: "reside-karakas", name: "Reşide KARAKAŞ", photo: "/images/team/reside-karakas.webp", role: secretary, compact: true },
  { id: "buket-balcioglu", name: "Buket BALCIOĞLU", photo: "/images/team/buket-balcioglu.webp", role: support, compact: true },
];
