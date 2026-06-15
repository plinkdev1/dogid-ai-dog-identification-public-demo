# Changelog

## v1.2.1 — Walkthrough video

- Added `docs/videos/operator-toolkit-walkthrough.webm` (a screen recording of the major flows) + a **Walkthrough** section in the README. No functional changes.

## v1.2.0 — ESLint + Prettier

- Added **ESLint** (flat config + `npm run lint`, wired into CI) and
  **Prettier** (`format` / `format:check` + `eslint-config-prettier`), and
  formatted the codebase clean — ecosystem tooling parity. No functional
  changes.

## v1.1.0 — Theme Studio

- New **Theme Studio** tool: pick brand name, monogram, colours (primary /
  accent / ink / canvas) and button style, see them apply to a **live mini
  app surface**, then **copy/download the design-token JSON** to drop into
  each app's `branding.config` (docs/BRANDING.md). Stands up a white-label
  look without touching code — 100% client-side.

## v1.0.0 — Initial release

- Revenue Estimator (real business model: subs + Pro + commissions + ads,
  compounding growth, chart + mix breakdown, multi-currency)
- Data Converter (any CSV/TSV -> admin breeds importer CSV / listings
  seed JSON; fuzzy auto-mapping, per-row validation)
- Handbook Generator (branded operator handbook from the real runbooks;
  Markdown + print/PDF export)
