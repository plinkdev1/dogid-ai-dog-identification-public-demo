import { ArrowRight } from "lucide-react";
import { BRANDING } from "../lib/branding";

export function CtaBand() {
  return (
    <section className="px-5 pb-20 md:pb-28">
      <div className="reveal mx-auto max-w-6xl overflow-hidden rounded-card bg-gradient-to-br from-primary-strong via-primary to-primary p-10 text-center text-white shadow-xl shadow-primary/25 md:p-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Meet a dog. Know the dog.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
          Join {BRANDING.name} free — your first scans are on us.
        </p>
        <a
          href={BRANDING.urls.app}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[15px] font-extrabold text-primary-strong shadow-lg hover:bg-white/95"
        >
          Open the app <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
