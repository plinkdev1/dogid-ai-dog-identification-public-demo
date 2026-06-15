import { ScanLine } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { useT } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";
import { BottomNav } from "./BottomNav";
import { ConsentGate } from "./ConsentGate";
import { NavDrawer } from "./NavDrawer";
import { PhoneFrame } from "./PhoneFrame";
import { OfflineBar } from "./OfflineBar";
import { TopBar } from "./TopBar";

const TOP_LEVEL_PATHS = new Set(["/", "/kennel", "/scan", "/chat", "/profile"]);

/**
 * App routes inside the phone frame (see PhoneFrame).
 *
 * Navigation chrome is white-label configurable via `BRANDING.navStyle`:
 *  - "tabs"   → bottom tab bar with raised Scan button (default)
 *  - "drawer" → top app bar + hamburger sidebar, with a floating Scan button
 * Page content is identical in both modes.
 */
export function AppShell() {
  const t = useT();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerMode = BRANDING.navStyle === "drawer";
  const isTopLevel = TOP_LEVEL_PATHS.has(location.pathname);
  // Drawer mode has no tab bar, so it always floats the scan button;
  // tabs mode floats it only when BRANDING.scanButton === "floating"
  // (BottomNav drops the Scan tab in that case).
  const floatingScan = drawerMode || BRANDING.scanButton === "floating";

  return (
    <PhoneFrame>
      <OfflineBar />
      {drawerMode && isTopLevel && <TopBar onMenu={() => setDrawerOpen(true)} />}
      <main id="app-scroll" className="flex-1 overflow-y-auto no-scrollbar overscroll-contain">
        <Outlet />
      </main>
      {!drawerMode && isTopLevel && <BottomNav />}
      {floatingScan && isTopLevel && location.pathname !== "/scan" && (
        <Link
          to="/scan"
          aria-label={t("nav.scanADog")}
          data-tour="nav-scan"
          className={cn(
            "absolute end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-(--shadow-float) press animate-(--animate-pulse-ring)",
            drawerMode ? "bottom-6" : "bottom-24", // clear the tab bar in tabs mode
          )}
        >
          <ScanLine className="h-6 w-6" />
        </Link>
      )}
      {drawerMode && <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />}
      <ConsentGate />
    </PhoneFrame>
  );
}
