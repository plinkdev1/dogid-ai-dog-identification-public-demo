# 📱 DogID — Consumer App (interactive demo)

**Snap a photo of any dog → get the breed, traits, health notes and care tips
in seconds.** Then collect breeds in your kennel, browse the breed library,
book pet services, and join the monthly photo championship — in 17 languages.

This is a **fully interactive demo**: it runs entirely in your browser on
bundled sample data, so there's nothing to install or sign up for. Click
through the whole experience exactly as a real user would.

<p>
  <img src="docs/screenshots/onboarding.png" width="19%" alt="Onboarding" />
  <img src="docs/screenshots/home.png" width="19%" alt="Home" />
  <img src="docs/screenshots/scan-result.png" width="19%" alt="Breed result" />
  <img src="docs/screenshots/breeds.png" width="19%" alt="Breed library" />
  <img src="docs/screenshots/marketplace.png" width="19%" alt="Marketplace" />
</p>

## Run it

```bash
npm install
npm run dev      # open the printed localhost URL
```

That's the whole setup — no accounts, no keys, no services.

```bash
npm run build    # production build → dist/ (deploys to any static host)
npm run preview  # serve the production build
npm run lint     # ESLint (CI runs this + the build)
```

## What you can do

- **Onboard & sign in** — any email/password (or "continue as guest") drops you
  straight into the app.
- **Scan a dog** — pick any photo and watch the analysis resolve to a breed
  result with a confidence ring, look-alike breeds, physical specs,
  temperament, care tips and a health note.
- **Browse 68 breeds**, your **kennel**, the **marketplace**, the monthly
  **championship**, tips, vet info, dogs, tasks and premium — every screen
  populated with realistic sample content.
- **17 languages**, full white-label theming (`branding.config.*`), and an
  installable PWA — the complete polished front end.

<table>
  <tr>
    <td align="center" width="20%"><img src="docs/screenshots/auth.png" alt="Sign up" /><br/><b>Sign up</b></td>
    <td align="center" width="20%"><img src="docs/screenshots/scan-result.png" alt="Breed result" /><br/><b>Breed result</b></td>
    <td align="center" width="20%"><img src="docs/screenshots/kennel.png" alt="Kennel" /><br/><b>Kennel</b></td>
    <td align="center" width="20%"><img src="docs/screenshots/championship.png" alt="Championship" /><br/><b>Championship</b></td>
    <td align="center" width="20%"><img src="docs/screenshots/profile.png" alt="Profile" /><br/><b>Profile</b></td>
  </tr>
</table>

## Good to know

It's a demo: everything runs on bundled sample data, so there's no live service
behind it and actions that would normally persist (saving, posting, payments)
are illustrative. The goal is to show the experience end to end. It's a
self-contained front end — safe to fork, host and share.

## 🚀 Want the real thing?

This is the front-end demo. The full DogID is a complete, brandable
**white-label product** — the live app plus the whole pet-services ecosystem
around it — available under licence.

**Licensing, pricing & a live walkthrough → [your-company-website.example](https://your-company-website.example)**
<sub> ← replace with your own website / contact.</sub>

See the [repository README](../README.md) and [`LICENSE`](./LICENSE). The
production product is proprietary and not included here.
