import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BRANDING } from "../lib/branding";

const NAV = [
  { href: "#features", label: "Features" },
  { href: "#how", label: "How it works" },
  { href: "#business", label: "For businesses" },
  { href: "#download", label: "Get the app" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Sticky translucent header. The Login button opens the deployed consumer
 * web app (BRANDING.urls.app) — on a desktop that IS the desktop version
 * of the app, full screen, same account & realtime backend as mobile.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "bg-white/85 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={BRANDING.icon} alt="" className="h-9 w-9 rounded-xl" />
          <span className="text-lg font-extrabold tracking-tight">{BRANDING.name}</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={BRANDING.urls.pro}
            target="_blank"
            rel="noopener noreferrer"
            className="press rounded-full px-4 py-2 text-sm font-bold text-ink hover:bg-canvas"
          >
            For businesses
          </a>
          <a
            href={BRANDING.urls.app}
            target="_blank"
            rel="noopener noreferrer"
            className="press rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-strong"
          >
            Log in / Open the app
          </a>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="press rounded-xl p-2 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white px-5 pb-5 pt-2 md:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-canvas"
            >
              {item.label}
            </a>
          ))}
          <a
            href={BRANDING.urls.app}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-2 block rounded-full bg-primary px-5 py-3 text-center text-[15px] font-bold text-white"
          >
            Log in / Open the app
          </a>
        </div>
      )}
    </header>
  );
}
