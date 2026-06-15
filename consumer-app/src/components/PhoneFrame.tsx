import { BRANDING } from "@/lib/branding";

/**
 * The device shell. Mobile is always full-bleed; on desktop the
 * presentation is operator-configurable (branding.config.mjs →
 * `desktopLayout`):
 *   "full"   edge-to-edge desktop app: full height, a comfortable centered
 *            reading column (≈768px) with hairline side borders — what the
 *            website's "Log in / Open the app" button lands on. Default.
 *   "frame"  the classic centered 420px phone frame (rounded + shadow),
 *            great for demos/kiosks.
 * Used by the app routes (AppShell) and the splash screen so every
 * surface — including overlays — stays shell-relative.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  if (BRANDING.desktopLayout === "frame") {
    return (
      <div className="h-full md:flex md:items-center md:justify-center md:py-5">
        <div className="relative h-full w-full overflow-hidden bg-background flex flex-col md:h-[min(900px,calc(100vh-2.5rem))] md:w-[420px] md:rounded-[2.25rem] md:border md:border-border md:shadow-2xl">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="h-full md:flex md:justify-center md:bg-muted/40">
      <div className="relative h-full w-full overflow-hidden bg-background flex flex-col md:max-w-3xl md:border-x md:border-border">
        {children}
      </div>
    </div>
  );
}
