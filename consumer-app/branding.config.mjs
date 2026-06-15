/**
 * ─────────────────────────────────────────────────────────────────────────
 *  WHITE-LABEL BRANDING — single source of truth
 * ─────────────────────────────────────────────────────────────────────────
 *  Edit this file to rebrand the entire app (names, tagline, AI assistant,
 *  colors). Consumed by the frontend, the backend AI prompts, and
 *  `npm run brand` (which regenerates manifest + HTML meta).
 *
 *  Full rebrand checklist (incl. logo files): docs/BRANDING.md
 *
 * @typedef {import('./branding.config.d.mts').Branding} Branding
 * @type {Branding}
 */
export const BRANDING = {
  /** Product name — headers, splash, onboarding, prompts, page title. */
  name: "DogID",
  /** Short name for the PWA home-screen icon (≤ 12 chars). */
  shortName: "DogID",
  /** One-liner under the logo on splash/auth screens. */
  tagline: "Your AI dog scanner & care companion",
  /** Longer description — manifest + <meta name="description">. */
  description:
    "Point your camera at any dog and instantly learn its breed, traits and care needs. Collect breeds, track your dogs' health and chat with an AI vet assistant.",

  /** The AI care assistant's persona (chat screens + system prompts). */
  assistant: {
    name: "Dr. Pawsky",
    title: "AI vet assistant",
  },

  /**
   * Navigation style — content is identical in both, only the chrome changes:
   *   "tabs"    bottom tab bar with a raised center Scan button (PlantID-style)
   *   "drawer"  top app bar with a hamburger that opens a sidebar drawer
   *             listing every destination (+ a floating Scan button).
   *             Scales better if a client plans to add many more sections.
   */
  navStyle: "tabs",

  /**
   * Scan button placement — independent of navStyle:
   *   "docked"    raised center button inside the bottom tab bar
   *               (PlantID-style; the classic look). Default.
   *   "floating"  the Scan tab leaves the bar (4 tabs remain) and a
   *               floating action button hovers above it instead.
   * Note: "drawer" navigation has no tab bar, so it always uses the
   * floating button and ignores this setting.
   */
  scanButton: "docked",

  /**
   * How the app presents on DESKTOP browsers (mobile is always full-bleed):
   *   "full"   edge-to-edge desktop app — full height, comfortable centered
   *            reading column (the website's Login button lands here). Default.
   *   "frame"  centered 420px device frame (rounded, shadowed) — a polished
   *            phone-mockup look some brands prefer for demos/kiosks.
   */
  desktopLayout: "full",

  /**
   * Brand colors (CSS color strings — oklch recommended, hex works too).
   * Applied at runtime over the defaults in src/index.css; every
   * primary-colored surface (buttons, nav, rings, gradients) follows.
   *
   *   primary       main brand color
   *   primaryStrong darker shade (hover states, gradient ends)
   *   primarySoft   very light tint (icon chips, selected fills)
   */
  colors: {
    primary: "oklch(0.627 0.194 149.214)",
    primaryStrong: "oklch(0.55 0.18 149.214)",
    primarySoft: "oklch(0.962 0.035 152)",
  },
  /** Hex version of `primary` — manifest + <meta name="theme-color">. */
  themeColorHex: "#16a34a",

  /**
   * Logo assets (paths under public/).
   *   icon  rounded-square app icon — favicon, PWA icon, onboarding/auth
   *   mark  white transparent-background mark — splash screen (sits on the
   *         primary color), headers on colored surfaces
   */
  assets: {
    icon: "/icon.svg",
    mark: "/brand/mark.svg",
  },
};
