// Real patient photos from the clinic's Instagram (@dentilioncanakkale): posts DgsHHFIDTef, DgkX2S2RVaa, Dgu2yEHjeyV.
import type { Localized } from "./types";

export const beforeAfterLabels: Localized<{ before: string; after: string; slider: string }> = {
  tr: { before: "Önce", after: "Sonra", slider: "Önce ve sonra karşılaştırma" },
  en: { before: "Before", after: "After", slider: "Before and after comparison" },
  de: { before: "Vorher", after: "Nachher", slider: "Vorher-Nachher-Vergleich" },
};

export type Pair = { id: string; before: string; after: string; title: Localized<string> };

const dir = "/images/before-after";
export const pairs: Pair[] = [
  { id: "porcelain", before: `${dir}/porcelain_before.webp`, after: `${dir}/porcelain_after.webp`, title: { tr: "Porselen Kaplama", en: "Porcelain crowns", de: "Porzellankronen" } },
  { id: "zirconium", before: `${dir}/zirconium_before.webp`, after: `${dir}/zirconium_after.webp`, title: { tr: "Zirkonyum Kaplama", en: "Zirconia crowns", de: "Zirkonkronen" } },
  { id: "toothgem", before: `${dir}/toothgem_before.webp`, after: `${dir}/toothgem_after.webp`, title: { tr: "Diş Pırlantası", en: "Tooth gem", de: "Zahnschmuck" } },
];
