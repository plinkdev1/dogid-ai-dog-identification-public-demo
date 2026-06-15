import { Apple, Download as DownloadIcon, Globe, Smartphone } from "lucide-react";
import { BRANDING } from "../lib/branding";

export function Download() {
  return (
    <section id="download" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
            Get {BRANDING.name} on any device
          </h2>
          <p className="mt-4 text-lg text-muted">
            No app store required — straight from this site, fee-free.
          </p>
        </div>

        <div className={`grid gap-6 md:grid-cols-${BRANDING.showIos ? "3" : "2"}`}>
          <div className="reveal rounded-card bg-white p-7 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-primary-soft p-3">
              <Globe className="h-6 w-6 text-primary-strong" />
            </div>
            <h3 className="text-lg font-bold">Web app (instant)</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Works right now in any browser — phone, tablet or a full desktop experience. Install
              it from the browser menu for a home-screen icon and offline shell.
            </p>
            <a
              href={BRANDING.urls.app}
              target="_blank"
              rel="noopener noreferrer"
              className="press mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-strong"
            >
              Open the app
            </a>
          </div>

          <div className="reveal rounded-card bg-white p-7 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-primary-soft p-3">
              <Smartphone className="h-6 w-6 text-primary-strong" />
            </div>
            <h3 className="text-lg font-bold">Android APK</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Download the signed APK directly. Android asks once to allow installs from this site —
              that's it. Updates announce themselves in-app.
            </p>
            <a
              href={BRANDING.urls.apk}
              className="press mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white hover:opacity-90"
            >
              <DownloadIcon className="h-4 w-4" /> Download APK
            </a>
          </div>

          {BRANDING.showIos && (
            <div className="reveal rounded-card bg-white p-7 shadow-sm">
              <div className="mb-4 inline-flex rounded-2xl bg-primary-soft p-3">
                <Apple className="h-6 w-6 text-primary-strong" />
              </div>
              <h3 className="text-lg font-bold">iPhone & iPad</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Open the web app in Safari → Share → <b>Add to Home Screen</b>. Full-screen app with
                push notifications — no App Store needed.
              </p>
              <a
                href={BRANDING.urls.app}
                target="_blank"
                rel="noopener noreferrer"
                className="press mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink/15 px-5 py-2.5 text-sm font-bold hover:border-ink/30"
              >
                Open in Safari
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
