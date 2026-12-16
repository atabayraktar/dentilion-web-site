import type { Localized } from "./types";

// Real clinic photos (client-supplied). Lobby + waiting room were shot in the holiday season (tree, TV scene): swap when the clinic re-shoots.
const c = (f: string) => `/images/clinic/${f}.webp`;
export const clinicPhotos: { src: string; alt: Localized<string> }[] = [
  { src: c("reception"), alt: { tr: "Dentilion resepsiyon ve altın logo", en: "Dentilion reception with the gold logo", de: "Dentilion Empfang mit goldenem Logo" } },
  { src: c("room-orange"), alt: { tr: "Turuncu tonlu muayene odası", en: "Orange-toned treatment room", de: "Behandlungsraum in Orangetönen" } },
  { src: c("waiting"), alt: { tr: "Bekleme salonu", en: "Waiting area", de: "Wartebereich" } },
  { src: c("room-blue"), alt: { tr: "Mavi tonlu muayene odası", en: "Blue-toned treatment room", de: "Behandlungsraum in Blautönen" } },
  { src: c("kids"), alt: { tr: "Çocuk oyun odası", en: "Children's play room", de: "Kinderspielzimmer" } },
  { src: c("lobby"), alt: { tr: "Giriş holü", en: "Entrance hall", de: "Eingangshalle" } },
  { src: c("room-green"), alt: { tr: "Yeşil tonlu muayene odası", en: "Green-toned treatment room", de: "Behandlungsraum in Grüntönen" } },
];
export const clinicGalleryUi: Localized<{ title: string; prev: string; next: string; close: string; open: string }> = {
  tr: { title: "Muayenehanemiz", prev: "Önceki fotoğraf", next: "Sonraki fotoğraf", close: "Kapat", open: "Fotoğrafı büyüt" },
  en: { title: "Our clinic", prev: "Previous photo", next: "Next photo", close: "Close", open: "Enlarge photo" },
  de: { title: "Unsere Praxis", prev: "Vorheriges Foto", next: "Nächstes Foto", close: "Schließen", open: "Foto vergrößern" },
};
