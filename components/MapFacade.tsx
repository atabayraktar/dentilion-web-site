/* eslint-disable @next/next/no-img-element */
import { site } from "@/content/site";

/**
 * Map built from raster tiles (plain <img>s, no cross-origin iframe: those render clipped at high DPR
 * in Chrome device emulation). Tiles are positioned around the clinic, so the box can be any size.
 */
const [lat, lng] = site.mapCenter;
const Z = 16;
const n = 256 * 2 ** Z;
const px = ((lng + 180) / 360) * n;
const r = (lat * Math.PI) / 180;
const py = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n;
const tx = Math.floor(px / 256);
const ty = Math.floor(py / 256);
const tiles: { x: number; y: number; left: number; top: number }[] = [];
for (let dy = -3; dy <= 3; dy++)
  for (let dx = -4; dx <= 4; dx++) tiles.push({ x: tx + dx, y: ty + dy, left: (tx + dx) * 256 - px, top: (ty + dy) * 256 - py });

export default function MapFacade({ title, className = "" }: { title: string; className?: string }) {
  return (
    <div className={`group relative isolate min-h-72 overflow-hidden rounded-ui border border-line bg-[#f2efe9] transition-colors duration-300 hover:border-accent dark:bg-[#1c1d22] ${className}`}>
      <div aria-hidden className="absolute left-1/2 top-1/2 [filter:saturate(0.8)_hue-rotate(10deg)] dark:[filter:invert(0.9)_hue-rotate(205deg)_saturate(1.1)_brightness(0.85)_contrast(1.05)]">
        {tiles.map((t) => (
          <img
            key={`${t.x}-${t.y}`}
            src={`https://tile.openstreetmap.org/${Z}/${t.x}/${t.y}.png`}
            alt=""
            width={256}
            height={256}
            loading="lazy"
            decoding="async"
            className="absolute max-w-none"
            style={{ left: t.left, top: t.top, width: 256, height: 256 }}
          />
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-accent/20 mix-blend-color dark:bg-accent/45" />
      {/* Classic red map marker; its tip sits on the clinic coordinates (box centre). */}
      <svg aria-hidden viewBox="0 0 24 36" className="absolute left-1/2 top-1/2 h-12 w-8 -translate-x-1/2 -translate-y-full drop-shadow-md">
        <path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0Z" fill="#ea4335" />
        <circle cx="12" cy="12" r="4.8" fill="#b31412" />
      </svg>
      <span className="absolute bottom-1 right-2 text-[0.625rem] text-muted">© OpenStreetMap</span>
      <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" aria-label={title} className="absolute inset-0 z-10 transition-colors duration-300 group-hover:bg-accent/5" />
    </div>
  );
}
