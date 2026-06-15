import { useAuthActions } from "@/mock/auth";
import { useAction, useDataClient, useMutation, useQuery } from "@/mock/dataClient";
import {
  Bell,
  BellRing,
  CalendarDays,
  Check,
  ChevronRight,
  Compass,
  Crown,
  Dog,
  Download,
  Globe,
  HeartPulse,
  Info,
  LifeBuoy,
  LogOut,
  Pencil,
  ScrollText,
  Stethoscope,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { LOCALES, useI18n, type Locale } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";
import { MIGRATION_TOKEN_KEY } from "@/lib/guestMigration";

export function ProfilePage() {
  const { t, locale, setLocale } = useI18n();
  const me = useQuery(api.profiles.me);
  const stats = useQuery(api.kennel.stats);
  const update = useMutation(api.profiles.update);
  const deleteAccount = useMutation(api.profiles.deleteAccount);
  const { signOut } = useAuthActions();
  const [editing, setEditing] = useState(false);
  const [pickingLanguage, setPickingLanguage] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [name, setName] = useState("");
  const prepareMigration = useMutation(api.migration.prepare);
  const vapidKey = useQuery(api.push.publicKey);
  const subCount = useQuery(api.push.mySubscriptionCount);
  const subscribePush = useMutation(api.push.subscribe);
  const sendTestPush = useAction(api.pushNode.sendTest);
  const [pushBusy, setPushBusy] = useState(false);
  const [pushNote, setPushNote] = useState<string | null>(null);
  // GDPR/CCPA data export (phase #8) — on-demand fetch, no subscription.
  const client = useDataClient();
  const [exporting, setExporting] = useState(false);

  const downloadMyData = async () => {
    setExporting(true);
    try {
      const data = await client.query(api.dataExport.myData, {});
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${BRANDING.name.toLowerCase().replace(/\W+/g, "-")}-my-data-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  const keepDataAndSignUp = async () => {
    try {
      const token = await prepareMigration({});
      localStorage.setItem(MIGRATION_TOKEN_KEY, token);
    } catch {
      /* fall through — worst case the user signs up without migration */
    }
    await signOut();
  };

  const enablePush = async () => {
    setPushBusy(true);
    setPushNote(null);
    try {
      if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
        setPushNote(t("notif.unsupported"));
        return;
      }
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setPushNote(t("notif.denied"));
        return;
      }
      const registration = await navigator.serviceWorker.ready;
      const raw = atob((vapidKey ?? "").replace(/-/g, "+").replace(/_/g, "/"));
      const applicationServerKey = Uint8Array.from(raw, (c) => c.charCodeAt(0));
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey,
      });
      const json = sub.toJSON() as { endpoint: string; keys: { p256dh: string; auth: string } };
      await subscribePush({
        endpoint: json.endpoint,
        keys: json.keys,
        userAgent: navigator.userAgent,
      });
      setPushNote(t("notif.enabled"));
    } catch {
      setPushNote(t("notif.denied"));
    } finally {
      setPushBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!window.confirm(t("profile.deleteConfirm"))) return;
    setDeleting(true);
    try {
      await deleteAccount({});
      await signOut();
    } finally {
      setDeleting(false);
    }
  };

  const chooseLocale = (next: Locale) => {
    setLocale(next);
    void update({ language: next });
    setPickingLanguage(false);
  };

  if (me === undefined) {
    return (
      <div>
        <PageHeader title={t("profile.title")} back={false} />
        <FullScreenLoader />
      </div>
    );
  }

  const profile = me?.profile;

  const saveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) await update({ displayName: name.trim() });
    setEditing(false);
  };

  return (
    <div className="pb-24">
      <PageHeader title={t("profile.title")} back={false} />

      {/* Identity card */}
      <div className="px-5 pt-4">
        <Card className="p-5 flex items-center gap-4">
          <div
            className="h-16 w-16 rounded-full flex items-center justify-center text-white text-2xl font-extrabold shrink-0"
            style={{
              backgroundColor: profile?.avatarColor ?? "var(--color-primary)",
            }}
          >
            {(profile?.displayName ?? "D").charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold truncate">
                {profile?.displayName ?? "Dog Lover"}
              </h2>
              <button
                type="button"
                className="p-1 text-muted-foreground press"
                onClick={() => {
                  setName(profile?.displayName ?? "");
                  setEditing(true);
                }}
                aria-label={t("profile.editName")}
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {me?.isAnonymous ? t("profile.guest") : me?.email}
            </p>
            <div className="mt-1.5">
              {profile?.isPremium ? (
                <Badge tone="amber">
                  <Crown className="h-3 w-3" /> Premium
                </Badge>
              ) : (
                <Badge tone="neutral">{t("profile.freePlan")}</Badge>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Stats */}
      {stats && (
        <div className="px-5 pt-3 grid grid-cols-3 gap-3">
          {[
            { value: stats.totalScans, label: t("profile.scans") },
            { value: stats.discovered, label: t("profile.breeds") },
            {
              value: `${Math.round((stats.discovered / Math.max(1, stats.totalBreedsInLibrary)) * 100)}%`,
              label: t("profile.collection"),
            },
          ].map((s) => (
            <Card key={s.label} className="p-3 text-center">
              <p className="text-lg font-extrabold">{s.value}</p>
              <p className="text-[11px] text-muted-foreground">{s.label}</p>
            </Card>
          ))}
        </div>
      )}

      {/* Settings list */}
      <div className="px-5 pt-5 space-y-2.5">
        {[
          { to: "/dogs", icon: Dog, label: t("nav.myDogs"), desc: t("profile.myDogsDesc") },
          { to: "/vet", icon: Stethoscope, label: t("nav.vetSos"), desc: t("profile.vetDesc") },
          { to: "/tasks", icon: Bell, label: t("nav.careTasks"), desc: t("profile.tasksDesc") },
          {
            to: "/bookings",
            icon: CalendarDays,
            label: t("bookings.title"),
            desc: t("profile.bookingsDesc"),
          },
          { to: "/support", icon: LifeBuoy, label: t("support.title"), desc: t("support.desc") },
          {
            to: "/premium",
            icon: Crown,
            label: t("profile.premiumLabel", { name: BRANDING.name }),
            desc: profile?.isPremium ? t("profile.managePlan") : t("profile.upgrade"),
          },
        ].map((item) => (
          <Link key={item.to} to={item.to}>
            <Card className="p-4 flex items-center gap-3 press mb-2.5">
              <div className="h-10 w-10 rounded-xl bg-primary-soft flex items-center justify-center shrink-0">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <ChevronRight className="h-4.5 w-4.5 text-muted-foreground/50 rtl:rotate-180" />
            </Card>
          </Link>
        ))}

        {/* Language picker */}
        <button
          type="button"
          onClick={() => setPickingLanguage(true)}
          className="w-full text-start"
        >
          <Card className="p-4 flex items-center gap-3 press">
            <div className="h-10 w-10 rounded-xl bg-violet-soft flex items-center justify-center shrink-0">
              <Globe className="h-5 w-5 text-violet-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{t("profile.language")}</p>
              <p className="text-xs text-muted-foreground">{t("profile.languageDesc")}</p>
            </div>
            <span className="text-sm font-semibold text-muted-foreground">
              {LOCALES[locale].flag} {LOCALES[locale].native}
            </span>
          </Card>
        </button>

        {/* Privacy default toggle */}
        <Card className="p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-sky-soft flex items-center justify-center shrink-0">
            <HeartPulse className="h-5 w-5 text-sky-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">{t("profile.healthDefaultTitle")}</p>
            <p className="text-xs text-muted-foreground">{t("profile.healthDefaultDesc")}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={profile?.healthAnalysisDefault ?? false}
            onClick={() =>
              void update({
                healthAnalysisDefault: !(profile?.healthAnalysisDefault ?? false),
              })
            }
            className={cn(
              "h-7 w-12 rounded-full p-1 transition-colors press shrink-0",
              profile?.healthAnalysisDefault ? "bg-primary" : "bg-border",
            )}
          >
            <span
              className={cn(
                "block h-5 w-5 rounded-full bg-white shadow transition-transform",
                profile?.healthAnalysisDefault && "translate-x-5",
              )}
            />
          </button>
        </Card>

        <Card className="p-4 flex gap-3 items-start bg-muted/40">
          <Info className="h-4.5 w-4.5 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground text-pretty">
            {t("profile.disclaimer", { name: BRANDING.name, version: __APP_VERSION__ })}
          </p>
        </Card>

        {/* Guest → account upgrade (keeps their data) */}
        {me?.isAnonymous && (
          <Card className="p-4 border-primary/40 bg-primary-soft/50">
            <p className="flex items-center gap-1.5 font-semibold text-sm">
              <UserPlus className="h-4.5 w-4.5 text-primary" /> {t("guest.keepTitle")}
            </p>
            <p className="text-xs text-muted-foreground mt-1 text-pretty">{t("guest.keepDesc")}</p>
            <Button className="w-full mt-3" onClick={() => void keepDataAndSignUp()}>
              {t("guest.keepCta")}
            </Button>
          </Card>
        )}

        {/* Push reminders — renders only when the operator enabled VAPID keys */}
        {!me?.isAnonymous && vapidKey && (
          <Card className="p-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary-soft flex items-center justify-center shrink-0">
              <BellRing className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{t("notif.title")}</p>
              <p className="text-xs text-muted-foreground">
                {pushNote ?? (subCount ? t("notif.enabled") : t("notif.desc"))}
              </p>
            </div>
            {subCount ? (
              <Button
                variant="outline"
                size="sm"
                disabled={pushBusy}
                onClick={() => {
                  setPushBusy(true);
                  sendTestPush({})
                    .then(() => setPushNote(t("notif.testSent")))
                    .catch(() => setPushNote(t("notif.denied")))
                    .finally(() => setPushBusy(false));
                }}
              >
                {t("notif.test")}
              </Button>
            ) : (
              <Button size="sm" disabled={pushBusy} onClick={() => void enablePush()}>
                {t("notif.enable")}
              </Button>
            )}
          </Card>
        )}

        {/* Guided tours */}
        <Link to="/tours">
          <Card className="p-4 flex items-center gap-3 press mb-2.5">
            <div className="h-10 w-10 rounded-xl bg-amber-soft flex items-center justify-center shrink-0">
              <Compass className="h-5 w-5 text-amber-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">{t("profile.toursLabel")}</p>
              <p className="text-xs text-muted-foreground">{t("profile.toursDesc")}</p>
            </div>
            <ChevronRight className="h-4.5 w-4.5 text-muted-foreground/50 rtl:rotate-180" />
          </Card>
        </Link>

        <Link to="/legal/terms">
          <Card className="p-4 flex items-center gap-3 press">
            <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center shrink-0">
              <ScrollText className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="font-semibold text-sm flex-1">{t("profile.legal")}</p>
            <ChevronRight className="h-4.5 w-4.5 text-muted-foreground/50 rtl:rotate-180" />
          </Card>
        </Link>

        <Button
          variant="outline"
          className="w-full text-destructive border-destructive/30 mt-2"
          onClick={() => void signOut()}
        >
          <LogOut className="h-4 w-4" /> {t("profile.signOut")}
        </Button>

        {/* Data export — GDPR/CCPA "right to data portability" (docs/COMPLIANCE.md) */}
        <Card className="p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-sky-soft flex items-center justify-center shrink-0">
            <Download className="h-5 w-5 text-sky-700" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">{t("profile.exportData")}</p>
            <p className="text-xs text-muted-foreground">{t("profile.exportDesc")}</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="shrink-0"
            disabled={exporting}
            onClick={() => void downloadMyData()}
          >
            {t("profile.exportCta")}
          </Button>
        </Card>

        {/* Account deletion — GDPR/CCPA "right to erasure" (docs/COMPLIANCE.md) */}
        <Card className="p-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-destructive-soft flex items-center justify-center shrink-0">
            <Trash2 className="h-5 w-5 text-destructive" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm">{t("profile.deleteAccount")}</p>
            <p className="text-xs text-muted-foreground">{t("profile.deleteDesc")}</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="text-destructive border-destructive/30 shrink-0"
            disabled={deleting}
            onClick={() => void confirmDelete()}
          >
            {t("profile.deleteAccount")}
          </Button>
        </Card>
      </div>

      <Sheet
        open={pickingLanguage}
        onClose={() => setPickingLanguage(false)}
        title={t("profile.chooseLanguage")}
      >
        <div className="grid grid-cols-2 gap-2 pt-2">
          {(Object.keys(LOCALES) as Locale[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => chooseLocale(code)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-semibold press text-start",
                code === locale ? "border-primary bg-primary-soft" : "border-border bg-white",
              )}
            >
              <span className="text-lg">{LOCALES[code].flag}</span>
              <span className="flex-1 truncate">{LOCALES[code].native}</span>
              {code === locale && <Check className="h-4 w-4 text-primary shrink-0" />}
            </button>
          ))}
        </div>
      </Sheet>

      <Sheet open={editing} onClose={() => setEditing(false)} title={t("profile.editName")}>
        <form onSubmit={saveName} className="space-y-4 pt-2">
          <Field label={t("profile.displayName")}>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              autoFocus
            />
          </Field>
          <Button size="lg" className="w-full">
            {t("common.save")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
