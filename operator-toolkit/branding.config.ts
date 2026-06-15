/**
 * ★ WHITE-LABEL CONFIG — rebrand the toolkit for each client in one file.
 * `name` should match the client's ecosystem brand; defaults feed the
 * revenue estimator and the handbook generator.
 */
export const BRANDING = {
  appName: "DogID Operator Toolkit",
  ecosystemName: "DogID",
  tagline: "Plan · import · operate",
  colors: {
    primary: "oklch(0.627 0.194 149.214)",
    primaryStrong: "oklch(0.55 0.18 149.214)",
    primarySoft: "oklch(0.962 0.035 152)",
  },
  icon: "/icon.svg",
  /** Default business-model numbers (the ecosystem's shipped defaults). */
  defaults: {
    premiumMonthly: 4.99,
    premiumYearly: 39.99,
    proMonthly: 29,
    commissionFreePct: 20,
    commissionProPct: 12,
  },
} as const;

export function applyBranding() {
  const root = document.documentElement.style;
  root.setProperty("--color-primary", BRANDING.colors.primary);
  root.setProperty("--color-primary-strong", BRANDING.colors.primaryStrong);
  root.setProperty("--color-primary-soft", BRANDING.colors.primarySoft);
  document.title = `${BRANDING.appName} — ${BRANDING.tagline}`;
  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (favicon) favicon.href = BRANDING.icon;
}
