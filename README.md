# Meridian International School

A fictional premium international school website, built from scratch with new branding,
copy, layout composition, and a custom design system. Created as a design/engineering
exercise — not a copy of any real institution.

## Stack

- React 18 + Vite
- Tailwind CSS (custom navy / gold / soft-blue / off-white token system)
- React Router v6
- Framer Motion (scroll reveals, mobile menu, gallery lightbox)
- Lucide Icons

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── assets/            placeholder for local images/illustrations
├── components/
│   ├── layout/         Navbar, Footer, PageHero (shared shell)
│   ├── ui/              Container, Button, Eyebrow, Reveal, Mark, StatBlock
│   └── home/           the 13 individual Home page sections
├── data/
│   └── siteData.js     every piece of dummy content (single source of truth)
├── hooks/
│   └── useLockBodyScroll.js
├── utils/
│   └── cn.js
├── pages/               Home, About, Academics, Admissions, NewsPage, Gallery,
│                        Facilities, Contact
├── App.jsx              routes + layout shell
├── main.jsx              app entry point
└── index.css             Tailwind layers + global base styles
```

## Design notes

- **Brand mark / signature device**: a four-point compass star (`CompassMark`), used
  as a logo glyph, eyebrow bullet, and section divider. The "find your bearings" /
  wayfinding theme also names every major building (The Atheneum, The Observatory,
  The Lighthouse Theatre, The Anchorage, The Galley, The Harbor) and the four boarding
  houses (Polaris, Magellan, Compass, Meridian).
- **Type system**: Fraunces (display/editorial headings + italic pull-quotes), Inter
  (body), IBM Plex Mono (eyebrows, captions, data labels).
- **Color tokens**: deep navy (primary), warm gold (secondary / the one "loud" accent,
  used deliberately once on the Statistics band), soft blue ("mist", used for small
  labels), warm off-white background, dark slate text. No gradients-as-decoration, no
  glassmorphism, no neon.
- **Layout rhythm**: every Home section uses a different composition on purpose —
  asymmetrical split, diagonal/offset mosaic, horizontal scroll strip, alternating
  zig-zag timeline, a single bold stat band, staggered testimonial panels, a magazine
  news grid, and a diagonal closing CTA. No card pattern repeats twice in a row.

## Content

All copy, names, statistics, and images are placeholder content for a fictional
school. Unsplash photo URLs are used for imagery; swap in your own assets via
`src/data/siteData.js` and the `public/` folder as needed.
