import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { BRANDING } from "../lib/branding";

const FAQS = [
  {
    q: "Is it free?",
    a: "Yes — scanning, the breed library, care tracking and the community are free to start. Premium unlocks unlimited AI scans, health screening on every scan, priority vet chat and zero ads.",
  },
  {
    q: "How accurate is the breed scanner?",
    a: "It uses frontier AI vision with calibrated confidence scores and honest mixed-breed breakdowns — including rare breeds. You always see how sure it is, never just a guess.",
  },
  {
    q: "Is the health check a diagnosis?",
    a: "No. It's an opt-in, informational screening of visible condition (coat, eyes, posture) designed to tell you when a vet visit is worth it. Always consult a veterinarian for medical concerns.",
  },
  {
    q: "Does it work on desktop?",
    a: "Yes — the same app runs full-screen in any desktop browser with the same account and realtime data. The Log in button on this page takes you straight there.",
  },
  {
    q: "Why isn't it on the app stores?",
    a: "It can be — but distributing from this website keeps it instantly updatable and fee-free. Android users download the APK; iPhone users add it from Safari in two taps.",
  },
  {
    q: "I run a pet business — how do I join?",
    a: `Apply in the ${BRANDING.name} Pro app (button in the "For businesses" section). Applications are reviewed for quality; once approved, your listings go live in the marketplace instantly.`,
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <div className="reveal mb-10 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">Questions, answered</h2>
      </div>
      <div className="space-y-3">
        {FAQS.map((faq, i) => (
          <div
            key={faq.q}
            className="reveal overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
          >
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between px-6 py-4.5 text-left font-bold"
            >
              {faq.q}
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-muted transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </button>
            {open === i && (
              <p className="px-6 pb-5 text-[15px] leading-relaxed text-muted">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
