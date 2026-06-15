<div align="center">

<img src="public/icon.svg" width="88" alt="DogID logo" />

# DogID Website — Landing & App Distribution

**The public front door of the ecosystem: marketing landing + the gateway into the apps.**

A modern, fast, fully white-label marketing site — hero with live app
mockups, feature tour, merchant pitch, ecosystem showcase, FAQ — with
**app distribution built in**: the header's Login button opens the
deployed consumer web app (the full desktop experience), and the
Download section serves your signed Android APK and iOS install path
straight from this site, store-free.

![Version](https://img.shields.io/badge/version-1.1.0-16a34a)
![Stack](https://img.shields.io/badge/stack-Vite%207%20·%20React%2019%20·%20TypeScript%20·%20Tailwind%20v4-16a34a)
![Static](https://img.shields.io/badge/deploy-any%20static%20host-16a34a)
![License](https://img.shields.io/badge/license-proprietary%20white--label-444)

<p>
  <img src="docs/screenshots/01-hero-desktop.png" width="420" alt="Desktop hero" />
  <img src="docs/screenshots/04-hero-mobile.png" width="132" alt="Mobile hero" />
</p>
<p>
  <img src="docs/screenshots/02-business-desktop.png" width="276" alt="For businesses" />
  <img src="docs/screenshots/03-download-desktop.png" width="276" alt="Download section" />
</p>

*App #4 of the ecosystem: consumer ✅ → admin ✅ → DogID Pro ✅ → **website** ✅*

</div>

---

## 🎥 Walkthrough

A screen recording of this app's major flows: **[`docs/videos/website-walkthrough.webm`](docs/videos/website-walkthrough.webm)** — click to play on GitHub. Prefer an inline player? Upload it to YouTube/Loom and swap the link.

---

## Table of contents

- [What this is (and why it's a separate repo)](#what-this-is-and-why-its-a-separate-repo)
- [Page tour](#-page-tour)
- [Quickstart](#-quickstart)
- [White-label in minutes](#-white-label-in-minutes)
- [App distribution from this site](#-app-distribution-from-this-site)
- [Scripts](#-scripts)
- [Deploying](#-deploying)
- [Repository layout](#-repository-layout)
- [Documentation index](#-documentation-index)
- [FAQ](#-faq)

## What this is (and why it's a separate repo)

A **pure static site** — no backend, no database, no environment secrets.
Deliberately so:

- **The apps are the apps.** The consumer app is already a responsive web
  app; on a desktop browser it *is* the desktop version — same account,
  same realtime backend. So the Login button here simply opens it
  (`BRANDING.urls.app`) instead of forking a second copy of the product
  into this repo. One product codebase, zero drift — the same
  one-backend/many-clients rule the whole ecosystem follows.
- **Marketing moves at marketing speed.** Copy, campaigns and SEO change
  weekly; the product ships on its own cadence. Separate repos mean a
  landing tweak can never break the app, and the site deploys in seconds
  to any static host.
- **SEO & performance.** A ~70 KB gzip static page with no app runtime
  loads instantly and indexes cleanly — exactly what a landing page is
  for. (This mirrors how Enatega-style stacks structure it, too.)

## 🧭 Page tour

| Section | What it does |
|---|---|
| **Header** | Sticky, translucent on scroll. Nav anchors + **Log in / Open the app** → your deployed consumer app (full desktop experience) + For businesses → DogID Pro |
| **Hero** | Headline from your branding config, dual CTAs (open app / download APK), rotated phone mockups using real app screenshots |
| **Trust strip** | Four stat counters (breeds, languages, business types, realtime) |
| **Features** | 8-card grid: scanner, health check, vet chat, kennel, care tracking, marketplace, championship, SOS |
| **How it works** | Three-step story with numbered cards |
| **Showcase** | Six real app screens in a responsive gallery |
| **For businesses** | Dark merchant pitch with the real DogID Pro dashboard shot + "Apply as a partner" CTA |
| **Pricing** | The three shipped tiers (consumer Free + Premium, merchant Pro) with feature lists + CTAs; every number operator-tunable |
| **Ecosystem** | The three apps presented as one platform |
| **Download** | Web app (instant) · **Android APK** (served from this site) · iPhone (Add to Home Screen) — store-free distribution |
| **FAQ** | Six expandable answers incl. the desktop question and "why not on the app stores" |
| **CTA band + Footer** | Gradient closer, socials, legal links pointing into the app's Terms/Privacy |

Subtle scroll-reveal animations, rounded-2xl/3xl cards, brand-colored
accents, fully responsive from 320 px to widescreen.

## ⚡ Quickstart

> Requirements: **Node.js 18+** and npm.

```bash
npm install
npm run dev       # → http://localhost:5200
```

That's it — there is no backend to provision. Point the three URLs in
`branding.config.ts` at your deployments and you're live.

## 🎨 White-label in minutes

One file — **`branding.config.ts`** — controls everything a B2B client
touches:

```ts
export const BRANDING = {
  name: "PawScan",
  tagline: "Snap. Discover. Care.",
  urls: {
    app: "https://app.pawscan.com",   // ← Login button / all app CTAs
    pro: "https://pro.pawscan.com",   // ← merchant CTAs
    apk: "/downloads/app-latest.apk", // ← Android download
    contactEmail: "hello@pawscan.com",
    /* socials… (empty string hides an icon) */
  },
  colors: { primary: "oklch(0.55 0.2 260)", /* … */ },
};
```

Swap `public/icon.svg`, replace the screenshots in `public/screens/` with
your branded app's, restart dev — done. Colors propagate via CSS
variables; the title/meta update at boot. Guide: [docs/BRANDING.md](docs/BRANDING.md).

## 📲 App distribution from this site

The Download section is wired for **store-free distribution** (the
strategy doc is the user-app repo's `docs/MOBILE-PACKAGING.md`):

1. Build your signed APK (Capacitor — see that doc).
2. Drop it at `public/downloads/app-latest.apk` (or update
   `BRANDING.urls.apk`).
3. Keep `public/downloads/latest-version.json` current — shipped apps use
   it to announce updates.

iPhone users install via Safari → Add to Home Screen (full-screen PWA
with push) — no Apple review, no fees. The FAQ on the page explains both
paths to end users in plain words.

## 📜 Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port **5200** |
| `npm run build` | Typecheck + production bundle → `dist/` |
| `npm run typecheck` | TS project check |
| `npm run preview` | Serve the production build on port 5201 |

## 🚀 Deploying

`dist/` is plain static files — deploy anywhere in one command:

| Host | How |
|---|---|
| Vercel | `vercel --prod` (zero config; `vercel.json` ships with SPA-safe defaults) |
| Netlify | drag `dist/` into the dashboard or `netlify deploy --prod -d dist` |
| Cloudflare Pages | connect the repo, build `npm run build`, output `dist` |
| Any nginx/S3/CDN | upload `dist/` — APKs need `Content-Type: application/vnd.android.package-archive` |

Custom domains, HTTPS notes and the APK-hosting checklist:
[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## 🗂 Repository layout

```
branding.config.ts   ★ White-label config (name, copy, colors, URLS)
index.html           SEO/OG meta (update when rebranding)
src/
  sections/          Header · Hero · TrustStrip · Features · HowItWorks ·
                     Showcase · ForBusiness · Ecosystem · Download · Faq ·
                     CtaBand · Footer  (one file per section — edit freely)
  lib/branding.ts    Applies brand colors + scroll-reveal helper
public/
  screens/           App screenshots used by the mockups/galleries
  downloads/         Your signed APK + latest-version.json live here
docs/                SETUP · BRANDING · DEPLOYMENT · screenshots
```

## 📚 Documentation index

| Doc | Contents |
|---|---|
| [docs/SETUP.md](docs/SETUP.md) | Install, local dev, editing sections, adding/removing sections |
| [docs/BRANDING.md](docs/BRANDING.md) | Full rebrand walkthrough: config, icon, screenshots, SEO meta, per-client checklist |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Static hosting recipes, domains, APK hosting + update-announcement pattern |
| [CHANGELOG.md](CHANGELOG.md) | Version history |

## ❓ FAQ

**Why isn't the consumer app bundled into this repo as a "desktop
version"?**  Because it already runs full-screen on desktop from its own
deployment — bundling a copy here would fork the product (two codebases
drifting apart) and couple marketing deploys to app deploys. The Login
button gives users the real desktop experience with zero duplication.

**Can I add pages (blog, pricing, press)?**  Yes — it's a tiny Vite/React
site; add a section component or bring in a router if you outgrow the
single page. Sections are intentionally one-file-each.

**Does it need any API keys?**  No. It's static. The only "config" is
`branding.config.ts`.
