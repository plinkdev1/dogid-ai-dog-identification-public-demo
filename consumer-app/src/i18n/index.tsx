import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./locales/en";

/**
 * Lightweight typed i18n.
 *
 * - `en` is the source of truth; every locale file must implement the full
 *   key set (`Record<TKey, string>`) — missing keys fail the TypeScript build.
 * - Non-English locales are lazy-loaded (code-split per language).
 * - `{param}` placeholders are interpolated by `t(key, params)`.
 * - The active locale also steers AI replies (stored on the user profile) and
 *   is persisted in localStorage.
 *
 * RTL: Arabic and Hebrew flip the document direction automatically (see
 * RTL_LOCALES below); the layout uses logical CSS properties throughout.
 *
 * Scope: all UI chrome is translated. Seeded CONTENT (tip articles and breed
 * descriptions) can be localized too via `npm run translate:content`, which
 * stores per-locale overrides in the database — see docs/I18N.md. The legal
 * templates stay in English by design (operators must adapt them anyway).
 */

export type TKey = keyof typeof en;

export const LOCALES = {
  en: { native: "English", flag: "🇬🇧" },
  es: { native: "Español", flag: "🇪🇸" },
  pt: { native: "Português", flag: "🇵🇹" },
  fr: { native: "Français", flag: "🇫🇷" },
  de: { native: "Deutsch", flag: "🇩🇪" },
  it: { native: "Italiano", flag: "🇮🇹" },
  nl: { native: "Nederlands", flag: "🇳🇱" },
  pl: { native: "Polski", flag: "🇵🇱" },
  sv: { native: "Svenska", flag: "🇸🇪" },
  da: { native: "Dansk", flag: "🇩🇰" },
  tr: { native: "Türkçe", flag: "🇹🇷" },
  ru: { native: "Русский", flag: "🇷🇺" },
  ja: { native: "日本語", flag: "🇯🇵" },
  ko: { native: "한국어", flag: "🇰🇷" },
  zh: { native: "中文", flag: "🇨🇳" },
  ar: { native: "العربية", flag: "🇸🇦" },
  he: { native: "עברית", flag: "🇮🇱" },
} as const;

export type Locale = keyof typeof LOCALES;

/** Locales rendered right-to-left — drives `<html dir>` and layout flip. */
export const RTL_LOCALES: ReadonlySet<Locale> = new Set(["ar", "he"]);

const loaders: Record<Locale, () => Promise<{ default: Record<TKey, string> }>> = {
  en: () => Promise.resolve({ default: en }),
  es: () => import("./locales/es"),
  pt: () => import("./locales/pt"),
  fr: () => import("./locales/fr"),
  de: () => import("./locales/de"),
  it: () => import("./locales/it"),
  nl: () => import("./locales/nl"),
  pl: () => import("./locales/pl"),
  sv: () => import("./locales/sv"),
  da: () => import("./locales/da"),
  tr: () => import("./locales/tr"),
  ru: () => import("./locales/ru"),
  ja: () => import("./locales/ja"),
  ko: () => import("./locales/ko"),
  zh: () => import("./locales/zh"),
  ar: () => import("./locales/ar"),
  he: () => import("./locales/he"),
};

const STORAGE_KEY = "dogid.locale";

function detectLocale(): Locale {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && stored in LOCALES) return stored as Locale;
  for (const lang of navigator.languages ?? [navigator.language]) {
    const base = lang?.slice(0, 2).toLowerCase();
    if (base && base in LOCALES) return base as Locale;
  }
  return "en";
}

export type TFunction = (key: TKey, params?: Record<string, string | number>) => string;

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TFunction;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);
  const [dict, setDict] = useState<Record<TKey, string>>(en);

  useEffect(() => {
    let cancelled = false;
    void loaders[locale]().then((module) => {
      if (!cancelled) setDict(module.default);
    });
    document.documentElement.lang = locale;
    document.documentElement.dir = RTL_LOCALES.has(locale) ? "rtl" : "ltr";
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    localStorage.setItem(STORAGE_KEY, next);
    setLocaleState(next);
  }, []);

  const t = useCallback<TFunction>(
    (key, params) => {
      let text = dict[key] ?? en[key] ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          text = text.replaceAll(`{${name}}`, String(value));
        }
      }
      return text;
    },
    [dict],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}

/** Shorthand when only the translate function is needed. */
export function useT(): TFunction {
  return useI18n().t;
}
