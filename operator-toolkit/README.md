<div align="center">

<img src="public/icon.svg" width="80" alt="logo" />

# DogID Operator Toolkit

**The B2B client toolbox: plan your revenue, import your data, generate your ops handbook.**

Four operator tools in ONE app — fully client-side (nothing you type
leaves the browser), white-label like everything else in the ecosystem.

![Version](https://img.shields.io/badge/version-1.1.0-16a34a)
![Stack](https://img.shields.io/badge/stack-Vite%207%20·%20React%2019%20·%20TS%20·%20Tailwind%20v4-16a34a)
![Audience](https://img.shields.io/badge/audience-B2B%20operators-16a34a)
![Privacy](https://img.shields.io/badge/data-100%25%20client--side-16a34a)

<p>
  <img src="docs/screenshots/kit-revenue.png" width="270" alt="Revenue Estimator" />
  <img src="docs/screenshots/kit-converter.png" width="270" alt="Data Converter" />
  <img src="docs/screenshots/kit-handbook.png" width="270" alt="Handbook Generator" />
</p>

</div>

---

## 🎥 Walkthrough

A screen recording of this app's major flows: **[`docs/videos/operator-toolkit-walkthrough.webm`](docs/videos/operator-toolkit-walkthrough.webm)** — click to play on GitHub. Prefer an inline player? Upload it to YouTube/Loom and swap the link.

---

## The four tools

| Tool | What it does | Feeds into |
|---|---|---|
| 📈 **Revenue Estimator** | Project 6/12/24-month P&L on the ecosystem's REAL business model: premium subscriptions (monthly/yearly mix), provider Pro subscriptions, booking commissions (free/Pro rates), sponsored ad slots — with compounding growth, run-rate, GTV, an SVG chart and a revenue-mix breakdown. Defaults mirror the shipped settings; keep them in sync with admin → Settings via `branding.config.ts`. | sales conversations, business plans |
| 🔁 **Data Converter** | Paste ANY spreadsheet (CSV/TSV straight from Excel/Sheets) → fuzzy auto column-mapping with manual override → per-row validation → download. **Breeds** mode emits the admin importer's exact 19-column CSV; **Listings** mode emits seed-ready JSON (incl. `priceAmount` for settlement). | admin → Breeds → Import · marketplace seeding |
| 📘 **Handbook Generator** | A short form (brand, URLs, support email, quota mode, gateway, championship mode, SLA) → a complete branded **Operator Handbook** built from the ecosystem's real runbooks: daily moderation/vetting/disputes, weekly KPIs, monthly prize & settlement rituals, support playbook, compliance, incident steps. Export Markdown or print-ready page (→ save as PDF). | client onboarding & team training |
| 🎨 **Theme Studio** | Pick brand name, monogram, colours (primary / accent / ink / canvas) and button style → watch them apply to a **live mini app surface** → copy/download the **design-token JSON** to drop into each app's `branding.config`. White-label setup, visually. | every app's `branding.config` (docs/BRANDING.md) |

## Quickstart

```bash
npm install
npm run dev      # → http://localhost:5220
```

No backend, no env vars, no accounts — it's a static SPA. Deploy
anywhere (`npm run build` → `dist/`), or hand the URL to clients.

## White-label

`branding.config.ts`: app name, ecosystem name, colors and the
business-model defaults the estimator/handbook use. Swap
`public/icon.svg`. Ten minutes per client, same pattern as every repo in
the ecosystem.

## Why one repo (and not six)

The concept family (revenue calculator, menu/CSV converter, handbook
generator) is rebuilt natively on the ecosystem's stack and data shapes —
the converter targets OUR import formats, the estimator runs OUR
commission model, the handbook documents OUR runbooks. One repo, one
deploy, zero third-party services.
