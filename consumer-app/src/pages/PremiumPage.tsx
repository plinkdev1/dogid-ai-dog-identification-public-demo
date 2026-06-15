import { useAction, useMutation, useQuery } from "@/mock/dataClient";
import { Check, Crown, ExternalLink, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useT, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";

const perks: TKey[] = [
  "premium.perk1",
  "premium.perk2",
  "premium.perk3",
  "premium.perk4",
  "premium.perk5",
  "premium.perk6",
];

const plans = [
  {
    id: "monthly",
    product: "premium_monthly",
    label: "premium.monthly" as TKey,
    price: "$4.99",
    period: "premium.perMonth" as TKey,
    note: null,
  },
  {
    id: "yearly",
    product: "premium_yearly",
    label: "premium.yearly" as TKey,
    price: "$39.99",
    period: "premium.perYear" as TKey,
    note: "premium.save" as TKey,
  },
] as const;

export function PremiumPage() {
  const t = useT();
  const me = useQuery(api.profiles.me);
  const setPremium = useMutation(api.profiles.setPremium);
  const paymentsConfig = useQuery(api.payments.config);
  const billing = useQuery(api.payments.myBilling);
  const createCheckout = useAction(api.paymentsNode.createCheckout);
  const [plan, setPlan] = useState<(typeof plans)[number]["id"]>("yearly");
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const isPremium = me?.profile?.isPremium ?? false;

  const selected = plans.find((p) => p.id === plan) ?? plans[1];
  // Real Lemon Squeezy checkout once the operator wires credentials
  // (docs/PAYMENTS.md); until then the clearly-marked demo toggle below.
  const liveCheckout = Boolean(paymentsConfig?.live[selected.product]);
  const portalUrl = billing?.find((b) => b.portalUrl)?.portalUrl ?? null;

  const startCheckout = async () => {
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const url = await createCheckout({ product: selected.product });
      window.open(url, "_blank", "noopener");
    } catch (err) {
      setCheckoutError(
        err instanceof Error
          ? err.message.replace(/^.*Uncaught Error:\s*/s, "").split("\n")[0]
          : String(err),
      );
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="pb-12">
      <PageHeader title={t("profile.premiumLabel", { name: BRANDING.name })} />

      <div className="px-5 pt-4 space-y-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-strong via-primary to-primary text-white p-6">
          <Crown className="h-10 w-10 mb-3" />
          <h1 className="text-2xl font-extrabold leading-tight">
            {t("premium.heroTitle", { name: BRANDING.name })}
          </h1>
          <p className="text-white/85 text-sm mt-1.5">{t("premium.heroSub")}</p>
          <Sparkles className="absolute -end-3 -top-3 h-24 w-24 text-white/10" />
        </div>

        {isPremium ? (
          <Card className="p-5 text-center space-y-3">
            <Badge tone="amber" className="mx-auto">
              <Crown className="h-3.5 w-3.5" /> {t("premium.active")}
            </Badge>
            <p className="text-sm text-muted-foreground">
              {t("premium.activeDesc", { name: BRANDING.name })}
            </p>
            {portalUrl ? (
              <Button
                className="w-full"
                onClick={() => window.open(portalUrl, "_blank", "noopener")}
              >
                <ExternalLink className="h-4 w-4" /> {t("premium.manageBilling")}
              </Button>
            ) : (
              <Button
                variant="outline"
                className="w-full"
                onClick={() => void setPremium({ isPremium: false })}
              >
                {t("premium.cancelDemo")}
              </Button>
            )}
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlan(p.id)}
                  className={cn(
                    "relative rounded-2xl border-2 p-4 text-start press",
                    plan === p.id ? "border-primary bg-primary-soft" : "border-border bg-white",
                  )}
                >
                  {p.note && (
                    <Badge tone="amber" className="absolute -top-2.5 end-3">
                      {t(p.note)}
                    </Badge>
                  )}
                  <p className="text-sm font-semibold">{t(p.label)}</p>
                  <p className="mt-1">
                    <span className="text-xl font-extrabold">{p.price}</span>
                    <span className="text-xs text-muted-foreground">{t(p.period)}</span>
                  </p>
                </button>
              ))}
            </div>

            <Card className="p-4">
              <ul className="space-y-2.5">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5 text-sm">
                    <span className="h-5 w-5 rounded-full bg-primary-soft flex items-center justify-center shrink-0">
                      <Check className="h-3.5 w-3.5 text-primary" />
                    </span>
                    {t(perk)}
                  </li>
                ))}
              </ul>
            </Card>

            {liveCheckout ? (
              <>
                <Button
                  size="lg"
                  className="w-full"
                  disabled={checkingOut}
                  onClick={() => void startCheckout()}
                >
                  <Crown className="h-5 w-5" /> {t("premium.checkout")}
                </Button>
                {checkoutError && (
                  <p className="text-center text-xs text-destructive">{checkoutError}</p>
                )}
                <p className="text-center text-[11px] text-muted-foreground text-pretty flex items-center justify-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  {t("premium.securedByName", {
                    name: paymentsConfig?.providerLabel ?? "Lemon Squeezy",
                  })}
                </p>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => void setPremium({ isPremium: true })}
                >
                  <Crown className="h-5 w-5" /> {t("premium.startDemo")}
                </Button>
                <p className="text-center text-[11px] text-muted-foreground text-pretty">
                  {t("premium.demoNote")}
                </p>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
