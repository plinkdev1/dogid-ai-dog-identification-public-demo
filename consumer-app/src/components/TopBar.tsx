import { Menu } from "lucide-react";
import { useT } from "@/i18n";
import { BRANDING } from "@/lib/branding";

/** Top app bar with hamburger — used when `BRANDING.navStyle === "drawer"`. */
export function TopBar({ onMenu }: { onMenu: () => void }) {
  const t = useT();
  return (
    <header className="sticky top-0 z-30 glass border-b border-border/50 px-2.5 py-2.5 flex items-center gap-2">
      <button
        type="button"
        onClick={onMenu}
        className="p-2.5 rounded-xl hover:bg-muted press"
        aria-label={t("nav.openMenu")}
      >
        <Menu className="h-5.5 w-5.5" />
      </button>
      <img src={BRANDING.assets.icon} alt="" className="h-7 w-7 rounded-lg" />
      <span className="font-extrabold text-[17px] tracking-tight">{BRANDING.name}</span>
    </header>
  );
}
