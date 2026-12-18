# Dentilion

Website for Dentilion, a dental clinic in Çanakkale, Turkey. I redesigned and rebuilt their old WordPress site from scratch.

**Live:** https://canakkaledis.net

## How I built it

1. **Layout:** I started by sketching the design layout of the site.
2. **Pipeline:** I fed the layout and design details into my own Claude Code pipeline, where separate agents handle planning, development, QA and design critique.
3. **Taste:** A taste profile and rules drawn from my past work steered the design.
4. **Feedback rounds:** I reviewed the result on desktop, tablet and mobile and polished it round by round.

The content (services, blog, FAQ) was carried over from the old site; the UI is all new.

## What changed

- New color palette, typography and an animated hero
- Light and dark theme
- Turkish, English and German
- Booking modal, sticky contact buttons on mobile, "open now" badge
- Draggable before/after gallery with real patient photos
- SEO: sitemap, structured data, `llms.txt`, 301 redirects from the old URLs

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Hosting | Firebase Hosting (static export) |
| Tooling | Claude Code + my own agent pipeline |

## Running it

```bash
npm install
npm run dev              # http://localhost:3000
npm run build:firebase   # static output: out/
npm run deploy:firebase
```

Content lives in `content/`, components in `components/`, pages in `app/[locale]/`.
