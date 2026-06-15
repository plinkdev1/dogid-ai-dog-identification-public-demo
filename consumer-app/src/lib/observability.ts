import type { DemoClient } from "@/mock/dataClient";
import { api } from "@/generated/api";

/**
 * Client-side observability (docs/OBSERVABILITY.md):
 *
 *  1. Error telemetry — window `error` + `unhandledrejection` report
 *     silently into the backend's errorLogs (admin → Diagnostics). Never
 *     interrupts the user; throttled client-side; backend dedupes floods.
 *  2. Web analytics — when `VITE_ANALYTICS_SRC` is set, the script is
 *     injected at boot (Plausible/Umami/Matomo compatible via the
 *     standard `data-domain`/`data-website-id` attributes). No env =
 *     nothing loads; zero vendor lock-in.
 *  3. External error SaaS (Sentry/GlitchTip) is an optional drop-in per
 *     app — recipe in the doc; the first-party pipeline above is the
 *     zero-account default.
 */

const APP = "user";
let reportedRecently = 0;

export function installErrorTelemetry(client: DemoClient) {
  const report = (message: string, stack?: string, context?: string) => {
    // Client throttle: at most 5 reports/minute (backend dedupes further).
    if (reportedRecently >= 5) return;
    reportedRecently++;
    setTimeout(() => reportedRecently--, 60_000);
    client
      .mutation(api.telemetry.logError, {
        app: APP,
        message: message.slice(0, 500),
        stack,
        context,
        version: __APP_VERSION__,
        url: window.location.pathname,
      })
      .catch(() => {
        /* never let telemetry throw */
      });
  };

  window.addEventListener("error", (event) => {
    report(event.message ?? "window.onerror", event.error?.stack, "window.error");
  });
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    report(
      reason instanceof Error ? reason.message : String(reason ?? "unhandledrejection"),
      reason instanceof Error ? reason.stack : undefined,
      "unhandledrejection",
    );
  });
}

export function installAnalytics() {
  const src = import.meta.env.VITE_ANALYTICS_SRC as string | undefined;
  if (!src) return;
  const script = document.createElement("script");
  script.defer = true;
  script.src = src;
  const domain = import.meta.env.VITE_ANALYTICS_DOMAIN as string | undefined;
  if (domain) script.setAttribute("data-domain", domain); // Plausible
  const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID as string | undefined;
  if (websiteId) script.setAttribute("data-website-id", websiteId); // Umami
  document.head.appendChild(script);
}

/** Registers the push-capable service worker (no-op where unsupported). */
export function installServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* registration failures are non-fatal */
    });
  }
}
