/**
 * ★ WHITE-LABEL CONFIG — the one file a B2B client edits.
 *
 * Everything brandable on the website lives here: names, copy hooks,
 * colors, and — critically — the URLS this site points at: the deployed
 * consumer web app (the header's "Open the app" / Login button opens it,
 * full desktop experience), DogID Pro for merchants, and the downloadable
 * builds (docs/DEPLOYMENT.md + the user-app repo's MOBILE-PACKAGING.md).
 * Colors flow through CSS variables (src/lib/branding.ts applies them at
 * boot) — keep them in sync with the apps' branding configs.
 */
export const BRANDING = {
  name: "DogID",
  tagline: "Point. Scan. Know.",
  description:
    "AI dog scanner & care companion — know any dog's breed, traits and care needs in seconds, plus a full pet-services marketplace.",

  // Where the buttons go. Point these at YOUR deployments.
  urls: {
    /** The consumer web app — header Login / "Open the app" (desktop-ready PWA). */
    app: "https://app.example.com",
    /** DogID Pro — merchant app ("For businesses" section). */
    pro: "https://pro.example.com",
    /** Android APK download (host the signed APK under public/downloads/). */
    apk: "/downloads/app-latest.apk",
    /** Public contact & socials (footer). Empty string hides an item. */
    contactEmail: "hello@example.com",
    instagram: "https://instagram.com/yourbrand",
    x: "https://x.com/yourbrand",
    facebook: "",
    youtube: "",
  },

  colors: {
    /** Primary brand color — buttons, accents, gradients. */
    primary: "oklch(0.627 0.194 149.214)",
    primaryStrong: "oklch(0.55 0.18 149.214)",
    primarySoft: "oklch(0.962 0.035 152)",
  },

  /** Logo used in the header & footer (swap the file, keep the path). */
  icon: "/icon.svg",

  /** Set false to hide the iOS column in the Download section. */
  showIos: true,
} as const;
