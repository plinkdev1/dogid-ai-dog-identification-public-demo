# White-label branding guide

Rebranding this site for a client takes ~10 minutes. It mirrors the
branding system used across the whole ecosystem (one config file per
repo, colors via CSS variables).

## 1. The config

Edit **`branding.config.ts`**:

| Field | What it drives |
|---|---|
| `name` | Header, footer, business section, page title |
| `tagline` | The hero headline (split on "." — the 2nd phrase gets the brand color) and the title bar |
| `description` | Hero paragraph, footer, and should match your `index.html` meta |
| `urls.app` | **The Login / "Open the app" buttons** — your deployed consumer app (it runs full-screen on desktop; that IS the desktop version) |
| `urls.pro` | Merchant CTAs → your DogID Pro deployment |
| `urls.apk` | The Android download button (file under `public/downloads/` or an absolute URL) |
| `urls.contactEmail` + socials | Footer (empty string hides an item) |
| `colors.*` | Buttons, accents, gradients, soft backgrounds (CSS variables applied at boot) |
| `showIos` | Hide the iPhone column where irrelevant |

## 2. Assets

- **Logo**: replace `public/icon.svg` (square, any size — it renders
  rounded).
- **Screenshots**: replace the files in `public/screens/` with YOUR
  branded app's screens (run the apps with the client's branding, capture
  at phone size, keep the same filenames for zero code changes).
  - `03-home` `07-scan-result` `09-kennel` `13-chat-thread`
    `16-championship` `24-marketplace-featured` — consumer app
  - `pro-dashboard.png` — DogID Pro home
  - `admin-overview.png` — operator console

## 3. SEO meta

`index.html`: title, description, `og:title/description/image`,
favicon already points at `/icon.svg`. Update the OG image to the
client's best screenshot.

## 4. Per-client checklist

- [ ] `branding.config.ts` — name/tagline/description/colors/URLs
- [ ] `public/icon.svg` swapped
- [ ] `public/screens/*` re-captured from the branded apps
- [ ] `index.html` meta + OG image updated
- [ ] Signed APK at `public/downloads/` + `latest-version.json` bumped
- [ ] `npm run build` clean → deploy (docs/DEPLOYMENT.md)
