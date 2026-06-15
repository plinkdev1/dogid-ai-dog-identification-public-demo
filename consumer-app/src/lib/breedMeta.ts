/** Deterministic visual identity per breed group — used for breed tiles. */
const GROUP_STYLES: Record<string, { gradient: string; emoji: string }> = {
  Sporting: { gradient: "from-emerald-400 to-teal-600", emoji: "🦮" },
  Hound: { gradient: "from-amber-400 to-orange-600", emoji: "🐕" },
  Working: { gradient: "from-sky-400 to-blue-600", emoji: "🐕‍🦺" },
  Terrier: { gradient: "from-rose-400 to-red-500", emoji: "🐶" },
  Toy: { gradient: "from-pink-400 to-fuchsia-500", emoji: "🐩" },
  "Non-Sporting": { gradient: "from-violet-400 to-purple-600", emoji: "🐶" },
  Herding: { gradient: "from-lime-400 to-green-600", emoji: "🐑" },
};

export function breedStyle(group: string | null | undefined) {
  return (
    GROUP_STYLES[group ?? ""] ?? {
      gradient: "from-slate-400 to-slate-600",
      emoji: "🐾",
    }
  );
}

import type { TFunction } from "@/i18n";

export function rarityLabel(rarity: number, t: TFunction): string {
  switch (Math.round(rarity)) {
    case 1:
      return t("rarity.common");
    case 2:
      return t("rarity.uncommon");
    case 3:
      return t("rarity.rare");
    case 4:
      return t("rarity.veryRare");
    case 5:
      return t("rarity.legendary");
    default:
      return t("rarity.unknown");
  }
}
