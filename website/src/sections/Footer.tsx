import { Facebook, Instagram, Mail, Twitter, Youtube } from "lucide-react";
import { BRANDING } from "../lib/branding";

export function Footer() {
  const socials = [
    { href: BRANDING.urls.instagram, icon: Instagram, label: "Instagram" },
    { href: BRANDING.urls.x, icon: Twitter, label: "X" },
    { href: BRANDING.urls.facebook, icon: Facebook, label: "Facebook" },
    { href: BRANDING.urls.youtube, icon: Youtube, label: "YouTube" },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-black/5 bg-canvas">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <img src={BRANDING.icon} alt="" className="h-9 w-9 rounded-xl" />
            <span className="text-lg font-extrabold">{BRANDING.name}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{BRANDING.description}</p>
          {socials.length > 0 && (
            <div className="mt-5 flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="press rounded-full border border-black/10 bg-white p-2.5 hover:border-black/25"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-extrabold uppercase tracking-wider text-muted">Product</p>
          <ul className="space-y-2.5 text-sm font-semibold">
            <li>
              <a className="hover:text-primary-strong" href="#features">
                Features
              </a>
            </li>
            <li>
              <a className="hover:text-primary-strong" href="#how">
                How it works
              </a>
            </li>
            <li>
              <a className="hover:text-primary-strong" href="#download">
                Get the app
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary-strong"
                href={BRANDING.urls.app}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the web app
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-extrabold uppercase tracking-wider text-muted">
            Partners & legal
          </p>
          <ul className="space-y-2.5 text-sm font-semibold">
            <li>
              <a
                className="hover:text-primary-strong"
                href={BRANDING.urls.pro}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BRANDING.name} Pro (businesses)
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary-strong"
                href={`${BRANDING.urls.app}/legal/terms`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary-strong"
                href={`${BRANDING.urls.app}/legal/privacy`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
            </li>
            {BRANDING.urls.contactEmail && (
              <li>
                <a
                  className="inline-flex items-center gap-1.5 hover:text-primary-strong"
                  href={`mailto:${BRANDING.urls.contactEmail}`}
                >
                  <Mail className="h-4 w-4" /> {BRANDING.urls.contactEmail}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} {BRANDING.name}. All rights reserved. · v{__SITE_VERSION__}
      </div>
    </footer>
  );
}
