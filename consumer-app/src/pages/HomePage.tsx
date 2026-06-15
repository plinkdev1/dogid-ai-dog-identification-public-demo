import { useAuthState, useQuery } from "@/mock/dataClient";
import { motion } from "framer-motion";
import {
  Bell,
  BookOpen,
  CalendarDays,
  Crown,
  Dog,
  HeartHandshake,
  HeartPulse,
  Lightbulb,
  MapPin,
  PawPrint,
  ScanLine,
  ShoppingBag,
  Stethoscope,
  Trophy,
  Weight,
} from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { BannerCarousel } from "@/components/BannerCarousel";
import { Badge } from "@/components/ui/chip";
import { Card } from "@/components/ui/card";
import { useI18n, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn, timeAgo } from "@/lib/utils";
import { runTour, tourDoneKey } from "@/tours";

const features: { to: string; icon: typeof Dog; label: TKey; desc: TKey; tone: string }[] = [
  {
    to: "/breeds",
    icon: Dog,
    label: "nav.breedLibrary",
    desc: "home.featureBreedsDesc",
    tone: "bg-primary-soft text-primary",
  },
  {
    to: "/vet",
    icon: Stethoscope,
    label: "nav.vetSos",
    desc: "home.featureVetDesc",
    tone: "bg-destructive-soft text-destructive",
  },
  {
    to: "/dogs",
    icon: Weight,
    label: "nav.myDogs",
    desc: "home.featureDogsDesc",
    tone: "bg-sky-soft text-sky-600",
  },
  {
    to: "/tasks",
    icon: Bell,
    label: "nav.careTasks",
    desc: "home.featureTasksDesc",
    tone: "bg-amber-soft text-amber-600",
  },
  {
    to: "/places",
    icon: MapPin,
    label: "nav.places",
    desc: "home.featurePlacesDesc",
    tone: "bg-violet-soft text-violet-600",
  },
  {
    to: "/tips",
    icon: Lightbulb,
    label: "nav.dailyTips",
    desc: "home.featureTipsDesc",
    tone: "bg-primary-soft text-primary",
  },
];

const community: { to: string; icon: typeof Trophy; label: TKey }[] = [
  { to: "/championship", icon: Trophy, label: "nav.championship" },
  { to: "/marketplace", icon: ShoppingBag, label: "nav.marketplace" },
  { to: "/adopt", icon: HeartHandshake, label: "nav.adopt" },
  { to: "/events", icon: CalendarDays, label: "nav.events" },
];

export function HomePage() {
  const { t, locale } = useI18n();
  const { isAuthenticated } = useAuthState();
  const me = useQuery(api.profiles.me);
  const stats = useQuery(api.kennel.stats);
  const recentScans = useQuery(api.scans.listRecent, { limit: 5 });
  const tips = useQuery(api.tips.list, { language: locale });
  const consent = useQuery(api.legal.status, isAuthenticated ? {} : "skip");

  const firstName = me?.profile?.displayName?.split(" ")[0] ?? "👋";
  const tipOfTheDay = tips?.[new Date().getDate() % (tips.length || 1)];

  // First-visit guided tour — waits for terms acceptance so the two
  // overlays never stack; replayable anytime from /tours.
  useEffect(() => {
    if (!consent?.accepted || localStorage.getItem(tourDoneKey("home"))) return;
    const timer = setTimeout(() => runTour("home", t), 900);
    return () => clearTimeout(timer);
  }, [consent?.accepted, t]);

  return (
    <div className="pb-6">
      {/* Header */}
      <header className="px-5 pt-6 pb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{t("home.hello", { name: firstName })}</p>
          <h1 className="text-2xl font-extrabold tracking-tight">{t("home.title")}</h1>
        </div>
        <Link
          to="/profile"
          className="h-11 w-11 rounded-full flex items-center justify-center text-white font-bold press shrink-0"
          style={{
            backgroundColor: me?.profile?.avatarColor ?? "var(--color-primary)",
          }}
        >
          {firstName.charAt(0).toUpperCase()}
        </Link>
      </header>

      {/* Hero scan card */}
      <div className="px-5" data-tour="scan-hero">
        <Link to="/scan">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl bg-primary text-white p-5 shadow-(--shadow-float) press"
          >
            <div className="relative z-10 flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center">
                <ScanLine className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-lg leading-tight">{t("home.scanCardTitle")}</h2>
                <p className="text-white/85 text-sm">{t("home.scanCardSub")}</p>
              </div>
              <PawPrint className="h-6 w-6 text-white/70" />
            </div>
            <PawPrint className="absolute -end-4 -bottom-6 h-28 w-28 text-white/10 rotate-12" />
          </motion.div>
        </Link>
      </div>

      {/* Kennel progress */}
      {stats && (
        <div className="px-5 mt-4" data-tour="kennel-progress">
          <Link to="/kennel">
            <Card className="p-4 flex items-center gap-4 press">
              <div className="h-11 w-11 rounded-xl bg-amber-soft flex items-center justify-center">
                <BookOpen className="h-5.5 w-5.5 text-amber-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between text-sm font-semibold mb-1.5">
                  <span>{t("home.kennelCollection")}</span>
                  <span className="text-muted-foreground">
                    {stats.discovered}/{stats.totalBreedsInLibrary}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{
                      width: `${Math.min(100, (stats.discovered / Math.max(1, stats.totalBreedsInLibrary)) * 100)}%`,
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            </Card>
          </Link>
        </div>
      )}

      {/* Premium banner */}
      {me?.profile && !me.profile.isPremium && (
        <div className="px-5 mt-4">
          <Link to="/premium">
            <div className="rounded-2xl bg-gradient-to-r from-primary-strong to-primary text-white p-4 flex items-center gap-3 press">
              <Crown className="h-6 w-6 shrink-0" />
              <div className="flex-1">
                <p className="font-bold text-sm">
                  {t("home.premiumTitle", { name: BRANDING.name })}
                </p>
                <p className="text-xs text-white/85">{t("home.premiumSub")}</p>
              </div>
              <span className="rounded-full bg-white text-primary-strong text-xs font-bold px-3 py-1.5">
                {t("home.getIt")}
              </span>
            </div>
          </Link>
        </div>
      )}

      {/* Sponsored banner carousel — operator-managed, max 5 slots (docs/ADS.md) */}
      <div className="px-5 mt-4">
        <BannerCarousel placement="home" />
      </div>

      {/* Feature grid */}
      <section className="px-5 mt-6" data-tour="features">
        <h3 className="font-bold text-lg mb-3">{t("home.allFeatures")}</h3>
        <div className="grid grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.to}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i }}
            >
              <Link to={f.to}>
                <Card className="p-4 press h-full">
                  <div
                    className={cn(
                      "h-10 w-10 rounded-xl flex items-center justify-center mb-2.5",
                      f.tone,
                    )}
                  >
                    <f.icon className="h-5 w-5" />
                  </div>
                  <p className="font-semibold text-sm">{t(f.label)}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {f.desc === "home.featureBreedsDesc"
                      ? t(f.desc, { count: stats?.totalBreedsInLibrary ?? 100 })
                      : t(f.desc)}
                  </p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Community row */}
      <section className="px-5 mt-6" data-tour="community">
        <h3 className="font-bold text-lg mb-3">{t("nav.community")}</h3>
        <div className="grid grid-cols-4 gap-2">
          {community.map((c) => (
            <Link key={c.to} to={c.to} className="press">
              <div className="flex flex-col items-center gap-1.5 rounded-2xl bg-white border border-border/70 py-3">
                <c.icon className="h-5 w-5 text-primary" />
                <span className="text-[11px] font-semibold text-muted-foreground">
                  {t(c.label)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent scans */}
      {recentScans && recentScans.length > 0 && (
        <section className="px-5 mt-6">
          <h3 className="font-bold text-lg mb-3">{t("home.recentScans")}</h3>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5">
            {recentScans.map((scan) => (
              <Link
                key={scan._id}
                to={scan.result ? `/scan/${scan._id}` : "/kennel"}
                className="shrink-0 press"
              >
                <div className="w-32">
                  <div className="h-32 w-32 rounded-2xl overflow-hidden bg-muted">
                    {scan.imageUrl ? (
                      <img src={scan.imageUrl} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <PawPrint className="h-8 w-8 text-muted-foreground/40" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm font-semibold mt-1.5 truncate">
                    {scan.result?.breed.name ?? t("home.analyzing")}
                  </p>
                  <p className="text-xs text-muted-foreground">{timeAgo(scan._creationTime, t)}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tip of the day */}
      {tipOfTheDay && (
        <section className="px-5 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg">{t("home.tipOfTheDay")}</h3>
            <Link to="/tips" className="text-sm font-semibold text-primary press">
              {t("common.seeAll")}
            </Link>
          </div>
          <Link to={`/tips/${tipOfTheDay.slug}`}>
            <Card className="overflow-hidden press">
              <img src={tipOfTheDay.image} alt="" className="h-36 w-full object-cover" />
              <div className="p-4">
                <Badge tone="green" className="mb-2 capitalize">
                  <HeartPulse className="h-3 w-3" />
                  {tipOfTheDay.category}
                </Badge>
                <p className="font-bold leading-snug">{tipOfTheDay.title}</p>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {tipOfTheDay.excerpt}
                </p>
              </div>
            </Card>
          </Link>
        </section>
      )}
    </div>
  );
}
