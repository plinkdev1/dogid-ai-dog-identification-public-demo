# Changelog

## v1.2.1 — Walkthrough video

- Added `docs/videos/website-walkthrough.webm` (a screen recording of the major flows) + a **Walkthrough** section in the README. No functional changes.

## v1.2.0 — ESLint + Prettier

- Added **ESLint** (flat config + `npm run lint`, wired into CI) and
  **Prettier** (`format` / `format:check` + `eslint-config-prettier`), and
  formatted the codebase clean — ecosystem tooling parity. No functional
  changes.

## v1.1.0 — Pricing, SEO & a11y

- New **Pricing** section: the three shipped tiers (consumer Free + Premium,
  merchant Pro) with feature lists and CTAs — every number operator-tunable.
- **SEO**: full Open Graph + Twitter cards, `theme-color`, canonical,
  `robots`, and **JSON-LD** structured data (SoftwareApplication + offers);
  added `public/robots.txt` + `public/sitemap.xml` (edit the domain).
- **Accessibility**: a "Skip to content" link and a labelled `<main>`
  landmark for keyboard/screen-reader users.

## v1.0.0 — Initial release

- Complete white-label marketing landing: sticky header (Login → the
  deployed consumer web app, i.e. the desktop experience), hero with
  real-app phone mockups, stats strip, 8-feature grid, how-it-works,
  screenshot showcase, dark "For businesses" pitch (DogID Pro), ecosystem
  section, store-free Download section (web / Android APK / iOS
  Add-to-Home-Screen), FAQ, gradient CTA, footer with socials + legal
  links into the app's Terms/Privacy.
- One-file white-labeling (`branding.config.ts`): name, tagline, colors
  (CSS variables), all target URLs, socials, APK path, iOS toggle.
- Pure static output (~70 KB gzip JS) — deploys to any static host;
  `public/downloads/` ready for signed-APK hosting with a
  `latest-version.json` update-announcement pattern.
- Scroll-reveal animations, fully responsive 320 px → widescreen,
  SEO/OG meta in `index.html`.
