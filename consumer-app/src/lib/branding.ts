import { BRANDING } from "../../branding.config.mjs";

export { BRANDING };

/**
 * Applies branding.config.mjs at runtime: document title, theme color,
 * favicon and the brand color tokens. Every `primary`-based utility
 * (buttons, nav, rings, gradients, glows) follows automatically because
 * the Tailwind theme resolves to these CSS variables.
 */
export function applyBranding() {
  document.title = `${BRANDING.name} — ${BRANDING.tagline}`;

  const root = document.documentElement.style;
  root.setProperty("--color-primary", BRANDING.colors.primary);
  root.setProperty("--color-primary-strong", BRANDING.colors.primaryStrong);
  root.setProperty("--color-primary-soft", BRANDING.colors.primarySoft);
  root.setProperty("--color-ring", BRANDING.colors.primary);

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", BRANDING.themeColorHex);

  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (favicon) favicon.href = BRANDING.assets.icon;
}
