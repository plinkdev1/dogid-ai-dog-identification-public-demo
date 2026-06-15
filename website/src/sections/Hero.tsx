import { ArrowRight, Download, ShieldCheck, Sparkles, Star } from "lucide-react";
import { BRANDING } from "../lib/branding";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
      {/* soft brand glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-130 w-[60rem] -translate-x-1/2 rounded-full bg-primary-soft blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 md:grid-cols-2 md:pb-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-bold text-primary-strong">
            <Sparkles className="h-3.5 w-3.5" /> AI vision · 17 languages · web, Android & iOS
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
            {BRANDING.tagline
              .split(".")
              .filter(Boolean)
              .map((part, i) => (
                <span key={i} className={i === 1 ? "text-primary" : undefined}>
                  {part.trim()}.{" "}
                </span>
              ))}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{BRANDING.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={BRANDING.urls.app}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary-strong"
            >
              Open the app <ArrowRight className="h-4.5 w-4.5" />
            </a>
            <a
              href="#download"
              className="press inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-6 py-3 text-[15px] font-bold hover:border-ink/20"
            >
              <Download className="h-4.5 w-4.5" /> Download for Android
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> 300+ breeds recognized
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Privacy-first health checks
            </span>
          </div>
        </div>

        {/* phone mockups */}
        <div className="relative mx-auto flex items-end justify-center">
          <div className="relative z-10 w-56 -rotate-3 overflow-hidden rounded-[2.2rem] border-8 border-ink/90 shadow-2xl md:w-64">
            <img src="/screens/07-scan-result.png" alt="AI scan result" className="block w-full" />
          </div>
          <div className="relative -ml-14 w-48 rotate-6 overflow-hidden rounded-[2rem] border-8 border-ink/90 shadow-xl md:w-56">
            <img src="/screens/03-home.png" alt="Home screen" className="block w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
