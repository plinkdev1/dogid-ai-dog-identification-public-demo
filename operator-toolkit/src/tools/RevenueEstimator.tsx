import { useMemo, useState } from "react";
import { BRANDING } from "../../branding.config";
import { Badge, Card, Field, Input, Select } from "@/components/ui";

/**
 * REVENUE ESTIMATOR — projects an operator's P&L on the ecosystem's REAL
 * business model (premium subs + provider Pro subs + booking commissions
 * + ad slots), with compounding monthly growth. Fully client-side.
 */

const CURRENCIES = { USD: "$", EUR: "€", GBP: "£", BRL: "R$", AED: "د.إ" } as const;

type Inputs = {
  users: number;
  userGrowthPct: number;
  premiumConvPct: number;
  yearlyMixPct: number;
  providers: number;
  providerGrowthPct: number;
  proAdoptPct: number;
  bookingsPerProvider: number;
  avgBookingValue: number;
  adSlots: number;
  adSlotPrice: number;
  months: 6 | 12 | 24;
  currency: keyof typeof CURRENCIES;
};

const DEFAULTS: Inputs = {
  users: 2000,
  userGrowthPct: 12,
  premiumConvPct: 4,
  yearlyMixPct: 30,
  providers: 40,
  providerGrowthPct: 8,
  proAdoptPct: 25,
  bookingsPerProvider: 18,
  avgBookingValue: 32,
  adSlots: 4,
  adSlotPrice: 150,
  months: 12,
  currency: "USD",
};

export function RevenueEstimator() {
  const [inp, setInp] = useState<Inputs>(DEFAULTS);
  const d = BRANDING.defaults;
  const sym = CURRENCIES[inp.currency];

  const series = useMemo(() => {
    const rows = [];
    let users = inp.users;
    let providers = inp.providers;
    for (let m = 1; m <= inp.months; m++) {
      const premiumUsers = users * (inp.premiumConvPct / 100);
      const subRevenue =
        premiumUsers * (1 - inp.yearlyMixPct / 100) * d.premiumMonthly +
        premiumUsers * (inp.yearlyMixPct / 100) * (d.premiumYearly / 12);
      const proProviders = providers * (inp.proAdoptPct / 100);
      const proRevenue = proProviders * d.proMonthly;
      const gtv = providers * inp.bookingsPerProvider * inp.avgBookingValue;
      const commission =
        gtv *
        ((1 - inp.proAdoptPct / 100) * (d.commissionFreePct / 100) +
          (inp.proAdoptPct / 100) * (d.commissionProPct / 100));
      const ads = inp.adSlots * inp.adSlotPrice;
      rows.push({
        m,
        users: Math.round(users),
        providers: Math.round(providers),
        gtv,
        revenue: subRevenue + proRevenue + commission + ads,
        breakdown: { subRevenue, proRevenue, commission, ads },
      });
      users *= 1 + inp.userGrowthPct / 100;
      providers *= 1 + inp.providerGrowthPct / 100;
    }
    return rows;
  }, [inp, d]);

  const total = series.reduce((s, r) => s + r.revenue, 0);
  const totalGtv = series.reduce((s, r) => s + r.gtv, 0);
  const last = series[series.length - 1];
  const fmt = (n: number) => `${sym}${Math.round(n).toLocaleString()}`;

  // Tiny dependency-free SVG chart (same approach as the consumer app).
  const chart = useMemo(() => {
    const w = 560,
      h = 150,
      pad = 8;
    const max = Math.max(...series.map((r) => r.revenue), 1);
    const pts = series.map((r, i) => {
      const x = pad + (i / Math.max(1, series.length - 1)) * (w - pad * 2);
      const y = h - pad - (r.revenue / max) * (h - pad * 2);
      return `${x},${y}`;
    });
    return {
      w,
      h,
      line: pts.join(" "),
      area: `${pad},${h - pad} ${pts.join(" ")} ${w - pad},${h - pad}`,
    };
  }, [series]);

  const set = (patch: Partial<Inputs>) => setInp({ ...inp, ...patch });
  const num = (v: string) => Number(v) || 0;

  return (
    <div className="grid gap-4 lg:grid-cols-[380px_1fr]">
      <Card>
        <div className="border-b border-border px-5 py-3.5">
          <h2 className="font-bold">Your assumptions</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 px-5 py-4">
          <Field label="Users today">
            <Input
              type="number"
              value={inp.users}
              onChange={(e) => set({ users: num(e.target.value) })}
            />
          </Field>
          <Field label="User growth %/mo">
            <Input
              type="number"
              value={inp.userGrowthPct}
              onChange={(e) => set({ userGrowthPct: num(e.target.value) })}
            />
          </Field>
          <Field label="Premium conversion %">
            <Input
              type="number"
              value={inp.premiumConvPct}
              onChange={(e) => set({ premiumConvPct: num(e.target.value) })}
            />
          </Field>
          <Field label="Yearly-plan mix %">
            <Input
              type="number"
              value={inp.yearlyMixPct}
              onChange={(e) => set({ yearlyMixPct: num(e.target.value) })}
            />
          </Field>
          <Field label="Providers today">
            <Input
              type="number"
              value={inp.providers}
              onChange={(e) => set({ providers: num(e.target.value) })}
            />
          </Field>
          <Field label="Provider growth %/mo">
            <Input
              type="number"
              value={inp.providerGrowthPct}
              onChange={(e) => set({ providerGrowthPct: num(e.target.value) })}
            />
          </Field>
          <Field label="Pro adoption %">
            <Input
              type="number"
              value={inp.proAdoptPct}
              onChange={(e) => set({ proAdoptPct: num(e.target.value) })}
            />
          </Field>
          <Field label="Bookings /provider/mo">
            <Input
              type="number"
              value={inp.bookingsPerProvider}
              onChange={(e) => set({ bookingsPerProvider: num(e.target.value) })}
            />
          </Field>
          <Field label="Avg booking value">
            <Input
              type="number"
              value={inp.avgBookingValue}
              onChange={(e) => set({ avgBookingValue: num(e.target.value) })}
            />
          </Field>
          <Field label="Ad slots sold">
            <Input
              type="number"
              max="10"
              value={inp.adSlots}
              onChange={(e) => set({ adSlots: Math.min(10, num(e.target.value)) })}
            />
          </Field>
          <Field label="Price /slot/mo">
            <Input
              type="number"
              value={inp.adSlotPrice}
              onChange={(e) => set({ adSlotPrice: num(e.target.value) })}
            />
          </Field>
          <Field label="Horizon">
            <Select
              value={inp.months}
              onChange={(e) => set({ months: Number(e.target.value) as Inputs["months"] })}
            >
              <option value={6}>6 months</option>
              <option value={12}>12 months</option>
              <option value={24}>24 months</option>
            </Select>
          </Field>
          <Field label="Currency">
            <Select
              value={inp.currency}
              onChange={(e) => set({ currency: e.target.value as Inputs["currency"] })}
            >
              {Object.keys(CURRENCIES).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
          </Field>
        </div>
        <p className="border-t border-border px-5 py-3 text-[11.5px] text-muted">
          Plan prices & commission rates come from the ecosystem defaults in
          <code className="mx-1 rounded bg-canvas px-1">branding.config.ts</code>({sym}
          {d.premiumMonthly}/mo · {sym}
          {d.premiumYearly}/yr · Pro {sym}
          {d.proMonthly}/mo · commissions {d.commissionFreePct}%/{d.commissionProPct}%) — keep them
          in sync with your admin → Settings.
        </p>
      </Card>

      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <Card className="p-4">
            <p className="text-[12px] text-muted">Total revenue ({inp.months}mo)</p>
            <p className="text-2xl font-extrabold">{fmt(total)}</p>
          </Card>
          <Card className="p-4">
            <p className="text-[12px] text-muted">Month-{inp.months} run rate</p>
            <p className="text-2xl font-extrabold">{fmt(last.revenue)}/mo</p>
          </Card>
          <Card className="p-4">
            <p className="text-[12px] text-muted">Marketplace GTV ({inp.months}mo)</p>
            <p className="text-2xl font-extrabold">{fmt(totalGtv)}</p>
          </Card>
        </div>

        <Card className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-bold">Monthly revenue</h3>
            <Badge tone="green">
              compounding {inp.userGrowthPct}% users · {inp.providerGrowthPct}% providers
            </Badge>
          </div>
          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="w-full">
            <polygon points={chart.area} fill="var(--color-primary-soft)" />
            <polyline
              points={chart.line}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-1 flex justify-between text-[11px] text-muted">
            <span>month 1</span>
            <span>month {inp.months}</span>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-3 font-bold">Month-{inp.months} revenue mix</h3>
          <div className="space-y-2 text-[13px]">
            {(
              [
                ["Consumer Premium subscriptions", last.breakdown.subRevenue],
                ["Provider Pro subscriptions", last.breakdown.proRevenue],
                ["Booking commissions", last.breakdown.commission],
                ["Sponsored ad slots", last.breakdown.ads],
              ] as const
            ).map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between">
                  <span>{label}</span>
                  <b>{fmt(value)}</b>
                </div>
                <div className="mt-1 h-2 rounded-full bg-canvas">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{
                      width: `${Math.min(100, (value / Math.max(1, last.revenue)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
