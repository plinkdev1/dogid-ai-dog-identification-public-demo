import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { TFunction } from "@/i18n";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function timeAgo(timestamp: number, t: TFunction): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return t("time.justNow");
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return t("time.minutes", { count: minutes });
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("time.hours", { count: hours });
  const days = Math.floor(hours / 24);
  if (days < 7) return t("time.days", { count: days });
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Localized age label from an ISO birth date, e.g. "2 yrs" / "7 mo". */
export function ageLabel(birthDate: string, t: TFunction): string | null {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return null;
  const months = (Date.now() - birth.getTime()) / (1000 * 60 * 60 * 24 * 30.44);
  if (months < 1) return t("age.newborn");
  if (months < 12) return t("age.months", { count: Math.floor(months) });
  const years = Math.floor(months / 12);
  return years === 1 ? t("age.year", { count: 1 }) : t("age.years", { count: years });
}

export function confidenceLabel(confidence: number, t: TFunction): string {
  if (confidence >= 0.85) return t("confidence.very");
  if (confidence >= 0.65) return t("confidence.confident");
  if (confidence >= 0.45) return t("confidence.fairly");
  return t("confidence.guess");
}
