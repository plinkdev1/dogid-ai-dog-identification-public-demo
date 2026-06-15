import { ArrowRight, BadgeCheck, CalendarClock, LineChart, Megaphone } from "lucide-react";
import { BRANDING } from "../lib/branding";

const PERKS = [
  {
    icon: BadgeCheck,
    text: "Vetted onboarding — verified businesses only, so the marketplace stays trusted",
  },
  {
    icon: CalendarClock,
    text: "Bookings with direct customer chat, promo codes, events with ticketing, venue profiles",
  },
  {
    icon: LineChart,
    text: "Transparent commissions, performance points & tiers, monthly cashback quests",
  },
  { icon: Megaphone, text: "Featured-partner placement and sponsored slots to grow faster" },
];

export function ForBusiness() {
  return (
    <section id="business" className="bg-ink py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="reveal">
          <p className="mb-3 inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white/90">
            {BRANDING.name} Pro — for pet businesses
          </p>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Your pet business,
            <br />
            in front of every dog owner.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">
            Vets, groomers, trainers, walkers, stores, brands, event organizers and pet-friendly
            venues run their presence, bookings and growth from one merchant app — synced live with
            the consumer marketplace.
          </p>
          <ul className="mt-7 space-y-3.5">
            {PERKS.map((perk) => (
              <li key={perk.text} className="flex items-start gap-3 text-[15px] text-white/85">
                <perk.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {perk.text}
              </li>
            ))}
          </ul>
          <a
            href={BRANDING.urls.pro}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-[15px] font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary-strong"
          >
            Apply as a partner <ArrowRight className="h-4.5 w-4.5" />
          </a>
        </div>
        <div className="reveal overflow-hidden rounded-card border border-white/10 shadow-2xl">
          <img src="/screens/pro-dashboard.png" alt="Merchant dashboard" className="block w-full" />
        </div>
      </div>
    </section>
  );
}
