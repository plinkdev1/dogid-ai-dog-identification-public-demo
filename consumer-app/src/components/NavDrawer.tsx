import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Bell,
  CalendarDays,
  Crown,
  Dog,
  HeartHandshake,
  Home,
  Lightbulb,
  MapPin,
  MessageCircle,
  ScanLine,
  ShoppingBag,
  Stethoscope,
  Trophy,
  User,
  Weight,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { NavLink, useLocation } from "react-router";
import { RTL_LOCALES, useI18n, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";

type Section = {
  title: TKey | null;
  items: { to: string; label: TKey; icon: typeof Home }[];
};

const sections: Section[] = [
  {
    title: null,
    items: [
      { to: "/", label: "nav.home", icon: Home },
      { to: "/scan", label: "nav.scanADog", icon: ScanLine },
      { to: "/kennel", label: "nav.myKennel", icon: BookOpen },
      { to: "/chat", label: "nav.vetChat", icon: MessageCircle },
      { to: "/profile", label: "nav.profile", icon: User },
    ],
  },
  {
    title: "nav.care",
    items: [
      { to: "/breeds", label: "nav.breedLibrary", icon: Dog },
      { to: "/dogs", label: "nav.myDogs", icon: Weight },
      { to: "/tasks", label: "nav.careTasks", icon: Bell },
      { to: "/vet", label: "nav.vetSos", icon: Stethoscope },
      { to: "/tips", label: "nav.dailyTips", icon: Lightbulb },
      { to: "/places", label: "nav.places", icon: MapPin },
    ],
  },
  {
    title: "nav.community",
    items: [
      { to: "/championship", label: "nav.championship", icon: Trophy },
      { to: "/marketplace", label: "nav.marketplace", icon: ShoppingBag },
      { to: "/adopt", label: "nav.adopt", icon: HeartHandshake },
      { to: "/events", label: "nav.events", icon: CalendarDays },
    ],
  },
];

/** Sidebar navigation panel — used when `BRANDING.navStyle === "drawer"`. */
export function NavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, locale } = useI18n();
  const location = useLocation();
  // The panel sits on the inline-start edge, so it slides in from the left
  // in LTR and from the right in RTL (transforms don't follow `dir`).
  const offscreen = RTL_LOCALES.has(locale) ? "100%" : "-100%";

  // Close on navigation and on Escape.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
          <motion.aside
            className="absolute inset-y-0 start-0 w-[300px] bg-white flex flex-col shadow-2xl"
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
            aria-label="Navigation menu"
          >
            {/* Brand header */}
            <div className="bg-primary text-white px-5 pt-6 pb-5">
              <div className="flex items-start justify-between">
                <img
                  src={BRANDING.assets.icon}
                  alt=""
                  className="h-12 w-12 rounded-2xl border border-white/25"
                />
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 -me-2 -mt-1 rounded-full text-white/80 hover:bg-white/10 press"
                  aria-label={t("nav.closeMenu")}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="font-extrabold text-lg mt-3 leading-none">{BRANDING.name}</p>
              <p className="text-xs text-white/75 mt-1">{BRANDING.tagline}</p>
            </div>

            {/* Destinations */}
            <nav className="flex-1 overflow-y-auto no-scrollbar py-3">
              {sections.map((section, i) => (
                <div key={i} className="px-3 pb-1">
                  {section.title && (
                    <p className="px-3 pt-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      {t(section.title)}
                    </p>
                  )}
                  {section.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold press",
                          isActive
                            ? "bg-primary-soft text-primary-strong"
                            : "text-foreground/80 hover:bg-muted",
                        )
                      }
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {t(item.label)}
                    </NavLink>
                  ))}
                  {i < sections.length - 1 && <div className="h-px bg-border/70 mx-3 mt-2" />}
                </div>
              ))}
            </nav>

            {/* Premium footer */}
            <div className="p-3 border-t border-border/70 safe-bottom">
              <NavLink
                to="/premium"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-gradient-to-r from-primary-strong to-primary text-white font-semibold text-[15px] press"
              >
                <Crown className="h-5 w-5" />
                {BRANDING.name} Premium
              </NavLink>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
