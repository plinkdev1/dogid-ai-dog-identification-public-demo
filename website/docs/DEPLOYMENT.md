# Deploying the website

`npm run build` produces a fully static `dist/` — host it anywhere.

## One-command hosts

| Host | Steps |
|---|---|
| **Vercel** | `npm i -g vercel && vercel --prod` (the shipped `vercel.json` serves the SPA + downloads correctly) |
| **Netlify** | `netlify deploy --prod -d dist` or drag-and-drop `dist/` |
| **Cloudflare Pages** | Connect the repo · build command `npm run build` · output `dist` |
| **GitHub Pages** | Push `dist/` to a `gh-pages` branch (or use an action) |
| **Any nginx / S3+CDN** | Upload `dist/` as the web root |

## Custom domain

Point your apex/`www` at the host per their docs; always serve over
HTTPS (APK downloads should never ship over plain HTTP).

## Hosting the Android APK

1. Place the signed APK at `public/downloads/app-latest.apk` **before**
   building (it gets copied into `dist/`), or host it on a CDN and set
   `BRANDING.urls.apk` to the absolute URL.
2. Ensure the file is served with
   `Content-Type: application/vnd.android.package-archive`
   (Vercel/Netlify do this automatically; for nginx add a `types` entry).
3. Keep `public/downloads/latest-version.json` in sync with each release:

```json
{ "version": "2.1.0", "apk": "/downloads/app-latest.apk" }
```

Shipped apps poll this file to show their "new version available" banner
(pattern documented in the user-app repo's docs/MOBILE-PACKAGING.md).

## The Login button

`BRANDING.urls.app` must point at your deployed consumer app (see the
user-app repo's docs/DEPLOYMENT.md for deploying it). On desktop browsers
that app runs full-screen — the website and the "desktop app" are two
deployments working as one front door + product.
