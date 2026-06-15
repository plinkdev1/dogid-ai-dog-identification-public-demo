import { BRANDING } from "../../branding.config";

export { BRANDING };

/** Applies the brand colors as CSS variables before first paint. */
export function applyBranding() {
  const root = document.documentElement;
  root.style.setProperty("--brand-primary", BRANDING.colors.primary);
  root.style.setProperty("--brand-primary-strong", BRANDING.colors.primaryStrong);
  root.style.setProperty("--brand-primary-soft", BRANDING.colors.primarySoft);
  document.title = `${BRANDING.name} — ${BRANDING.tagline}`;
}

/** Adds .in to .reveal elements as they scroll into view. */
export function enableReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 },
  );
  for (const el of document.querySelectorAll(".reveal")) observer.observe(el);
  return () => observer.disconnect();
}
