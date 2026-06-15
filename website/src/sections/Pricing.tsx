import { ArrowRight, Check } from "lucide-react";
import { BRANDING } from "../lib/branding";

/**
 * Pricing — the three real tiers of the shipped business model (consumer Free
 * + Premium, and the merchant Pro plan). Numbers are the ecosystem's defaults;
 * every one is operator-tunable in the admin dashboard, so a B2B client can
 * edit the copy here to match whatever they set. Pure presentational section.
 */

type Tier = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  cta: { label: string; href: string };
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    blurb: "Everything to identify and care for your dog.",
    features: [
      "Daily AI breed scans",
      "Breed library & your kennel collection",
      "Care tasks, reminders & vet directory",
      "Browse the marketplace, events & championships",
    ],
    cta: { label: "Open the app", href: BRANDING.urls.app },
  },
  {
    name: "Premium",
    price: "$4.99",
    cadence: "/ month",
    blurb: "For owners who want the full picture.",
    features: [
      "Unlimited AI scans",
      "Full health screening on every scan",
      "Unlimited “Dr. Pawsky” vet chat",
      "Priority support · ad-free",
    ],
    cta: { label: "Go Premium", href: BRANDING.urls.app },
    featured: true,
  },
  {
    name: "Pro",
    price: "$29",
    cadence: "/ month",
    blurb: "For vets, groomers, trainers, stores & venues.",
    features: [
      "Lower commission (12% vs 20%)",
      "Bookings, listings, events & promos",
      "Featured-partner placement",
      "Performance tiers & cashback quests",
    ],
    cta: { label: "Apply as a partner", href: BRANDING.urls.pro },
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-canvas py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex rounded-full bg-primary-soft px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary-strong">
            Simple pricing
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
            Free to start. Worth it to upgrade.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Every number is operator-tunable — these are {BRANDING.name}'s shipped defaults.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={
                "reveal flex flex-col rounded-card border p-7 " +
                (tier.featured
                  ? "border-primary bg-white shadow-2xl shadow-primary/10 md:-mt-3 md:mb-3"
                  : "border-border bg-white shadow-sm")
              }
            >
              {tier.featured && (
                <span className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-extrabold text-ink">{tier.name}</h3>
              <p className="mt-1 text-sm text-muted">{tier.blurb}</p>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight text-ink">
                  {tier.price}
                </span>
                <span className="pb-1 text-sm text-muted">{tier.cadence}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[14.5px] text-ink/85">
                    <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={tier.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  "press mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold " +
                  (tier.featured
                    ? "bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-strong"
                    : "border border-border bg-white text-ink hover:border-primary/40")
                }
              >
                {tier.cta.label} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
