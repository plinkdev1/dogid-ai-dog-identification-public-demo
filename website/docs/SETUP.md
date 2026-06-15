# Setup & local development

## Requirements

Node.js 18+ and npm. Nothing else — this site has **no backend, no
database, no API keys**.

## Run it

```bash
npm install
npm run dev       # → http://localhost:5200
```

Production build: `npm run build` → `dist/` (verify with `npm run preview`).

## Where things are

| Want to change… | Edit |
|---|---|
| Names, copy hooks, colors, target URLs | `branding.config.ts` (the only file most clients touch) |
| A section's content/layout | `src/sections/<Section>.tsx` — one file per section |
| Section order / add / remove | `src/App.tsx` (the `<main>` list) |
| App screenshots in mockups/galleries | `public/screens/*.png` (keep filenames or update the section files) |
| SEO title/description/OG image | `index.html` |
| Theme tokens (radius, ink/muted colors) | `src/index.css` `@theme` block |

## Adding a section

1. Create `src/sections/MySection.tsx` exporting a component.
2. Add `<MySection />` where you want it in `src/App.tsx`.
3. Give animated children the `reveal` class for the scroll-in effect.

## Conventions

- Tailwind v4 utility classes; rounded-2xl/3xl cards; `press` class for
  tap feedback; brand colors via `text-primary` / `bg-primary-soft` etc.
- External links (`urls.app`, `urls.pro`) always `target="_blank"` with
  `rel="noopener noreferrer"`.
