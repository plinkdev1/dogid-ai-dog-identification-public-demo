import { BookOpen, Home, MessageCircle, ScanLine, User } from "lucide-react";
import { NavLink } from "react-router";
import { useT, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";

const tabs: { to: string; label: TKey; icon: typeof Home; primary?: boolean }[] = [
  { to: "/", label: "nav.home", icon: Home },
  { to: "/kennel", label: "nav.kennel", icon: BookOpen },
  { to: "/scan", label: "nav.scan", icon: ScanLine, primary: true },
  { to: "/chat", label: "nav.vetChat", icon: MessageCircle },
  { to: "/profile", label: "nav.profile", icon: User },
];

export function BottomNav() {
  const t = useT();
  // With BRANDING.scanButton === "floating", the Scan tab leaves the bar —
  // AppShell renders a floating action button above it instead.
  const visibleTabs =
    BRANDING.scanButton === "floating" ? tabs.filter((tab) => !tab.primary) : tabs;
  return (
    <nav className="glass border-t border-border/60 safe-bottom">
      <div
        className={cn(
          "grid items-end px-2 pt-1.5 pb-2",
          visibleTabs.length === 5 ? "grid-cols-5" : "grid-cols-4",
        )}
      >
        {visibleTabs.map(({ to, label, icon: Icon, primary }) =>
          primary ? (
            <NavLink
              key={to}
              to={to}
              data-tour="nav-scan"
              className="flex flex-col items-center gap-1 -mt-7"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-full text-white press",
                      "bg-primary shadow-(--shadow-float)",
                      !isActive && "animate-(--animate-pulse-ring)",
                    )}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-semibold",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {t(label)}
                  </span>
                </>
              )}
            </NavLink>
          ) : (
            <NavLink key={to} to={to} className="flex flex-col items-center gap-1 py-1 press">
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn(
                      "h-[22px] w-[22px]",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                    strokeWidth={isActive ? 2.4 : 2}
                  />
                  <span
                    className={cn(
                      "text-[10px] font-semibold",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {t(label)}
                  </span>
                </>
              )}
            </NavLink>
          ),
        )}
      </div>
    </nav>
  );
}
