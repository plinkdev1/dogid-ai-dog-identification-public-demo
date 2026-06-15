import { LayoutDashboard, Smartphone, Store } from "lucide-react";
import { BRANDING } from "../lib/branding";

const APPS = [
  {
    icon: Smartphone,
    name: `${BRANDING.name} (consumer)`,
    text: "Scanner, kennel, vet chat, care tracking, marketplace, championships — web, Android & iOS.",
    shot: "/screens/03-home.png",
  },
  {
    icon: Store,
    name: `${BRANDING.name} Pro (merchants)`,
    text: "Applications & vetting, listings, bookings with customer chat, promos, events & tickets, plan & points.",
    shot: "/screens/pro-dashboard.png",
  },
  {
    icon: LayoutDashboard,
    name: "Operator console",
    text: "Users, providers, content CMS, moderation with AI screening, payments, finance & compliance — full RBAC.",
    shot: "/screens/admin-overview.png",
  },
];

export function Ecosystem() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="reveal mx-auto mb-12 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
          One backend. <span className="text-primary">Three apps.</span>
        </h2>
        <p className="mt-4 text-lg text-muted">
          A complete two-sided ecosystem — everything updates everywhere, the same second, in
          realtime.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {APPS.map((app) => (
          <div
            key={app.name}
            className="reveal overflow-hidden rounded-card border border-black/5 bg-white shadow-sm transition-shadow hover:shadow-lg"
          >
            <div className="h-44 overflow-hidden bg-canvas">
              <img
                src={app.shot}
                alt=""
                loading="lazy"
                className="block w-full object-cover object-top"
              />
            </div>
            <div className="p-6">
              <div className="mb-3 inline-flex rounded-2xl bg-primary-soft p-2.5">
                <app.icon className="h-5 w-5 text-primary-strong" />
              </div>
              <h3 className="font-bold">{app.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{app.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
