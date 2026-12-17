// Generates firebase.json from content/*.ts so rewrites/redirects never go stale.
import { readFileSync, writeFileSync } from "node:fs";

const slugs = (file) => [...readFileSync(file, "utf8").matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]);
const services = slugs("content/services.ts");
const posts = slugs("content/blog.ts");

const file = (p) => ({ source: p, destination: `/tr${p === "/" ? "" : p}.html` });
const rewrites = [{ source: "/opengraph-image", destination: "/tr/opengraph-image" }, { source: "/twitter-image", destination: "/tr/twitter-image" }, ...["/", "/hizmetler", "/blog", ...services.map((s) => `/hizmetler/${s}`), ...posts.map((s) => `/${s}`)].map(file)];

const redirects = [{ source: "/tr", destination: "/", type: 301 }, { source: "/tr/:rest*", destination: "/:rest", type: 301 }];
for (const prefix of ["", "/en", "/de"])
  for (const s of services) redirects.push({ source: `${prefix}/${s}`, destination: `${prefix}/hizmetler/${s}`, type: 301 });

// URLs of the old WordPress site that differ from ours, so Google results and bookmarks keep working.
const oldTr = {
  "agiz-dis-ve-cene-cerrahisi": "agiz-dis-cene-cerrahisi",
  "seffaf-plak-tedavisi-telsiz-ortodonti": "seffaf-plak-tedavisi",
  botoks: "botoks-tedavisi",
};
const oldEn = {
  "implant-treatment": "implant-tedavisi",
  "oral-and-maxillofacial-surgery": "agiz-dis-cene-cerrahisi",
  "teeth-whitening": "dis-beyazlatma",
  "periodontology-gum-diseases": "periodontoloji-dis-eti-hastaliklari",
  "pediatric-dentistry": "cocuk-dis-hekimligi",
  "prosthetic-treatments": "protez-tedavileri",
  "endodontics-root-canal-treatment": "endodonti-kok-kanal-tedavisi",
  "restorative-dentistry": "restoratif-dis-tedavisi",
  "orthodontics-braces-treatment": "ortodonti-tel-tedavisi",
  "braces-treatment": "ortodonti-tel-tedavisi",
  "transparent-plaque-treatment": "seffaf-plak-tedavisi",
  "transparent-plaque-treatment-wireless-orthodontics": "seffaf-plak-tedavisi",
  "botox-treatment": "botoks-tedavisi",
};
const old = (source, destination) => redirects.push({ source, destination, type: 301 });
for (const s of services) old(`/hizmet/${s}`, `/hizmetler/${s}`);
for (const [prefix, map] of [["", oldTr], ["/en", oldEn]])
  for (const [from, to] of Object.entries(map)) {
    if (!services.includes(to)) throw new Error(`old URL ${from} points at unknown service ${to}`);
    old(`${prefix}/${from}`, `${prefix}/hizmetler/${to}`);
    old(`${prefix}/hizmet/${from}`, `${prefix}/hizmetler/${to}`);
  }
for (const [from, to] of Object.entries({
  "/hakkimizda": "/#hakkimizda",
  "/iletisim": "/#iletisim",
  "/sikca-sorulan-sorular": "/#sss",
  "/category/dis-teli-tedavisi": "/hizmetler/ortodonti-tel-tedavisi",
  "/author/**": "/blog",
  "/en/homepage": "/en",
  "/en/about-us": "/en#hakkimizda",
  "/en/contact-us": "/en#iletisim",
  "/en/frequently-asked-questions": "/en#sss",
  "/en/services": "/en/hizmetler",
  "/en/blog-en": "/en/blog",
  "/en/author/**": "/en/blog",
  "/en/privacy-policy": "/en",
}))
  old(from, to);

const config = {
  hosting: {
    public: "out",
    ignore: ["firebase.json", "**/.*", "**/node_modules/**"],
    cleanUrls: true,
    trailingSlash: false,
    redirects,
    rewrites,
    // Pages revalidate on every load (a deploy must not be hidden behind a 1h cached page that points at old JS); hashed assets stay immutable (listed last so it wins).
    headers: [{ source: "**", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] }, { source: "**/opengraph-image", headers: [{ key: "Content-Type", value: "image/png" }] }, { source: "**/twitter-image", headers: [{ key: "Content-Type", value: "image/png" }] }, { source: "/_next/static/**", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }],
  },
};
writeFileSync("firebase.json", JSON.stringify(config, null, 2) + "\n");
console.log(`firebase.json: ${rewrites.length} rewrites, ${redirects.length} redirects`);
