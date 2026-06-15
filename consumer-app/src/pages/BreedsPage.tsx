import { useQuery } from "@/mock/dataClient";
import { ChevronRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { BreedTile } from "@/components/BreedTile";
import { PageHeader } from "@/components/PageHeader";
import { RarityStars } from "@/components/RarityStars";
import { ChipRow } from "@/components/ui/chip";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";

const groups = [
  "All",
  "Sporting",
  "Hound",
  "Working",
  "Terrier",
  "Toy",
  "Non-Sporting",
  "Herding",
] as const;

export function BreedsPage() {
  const { t, locale } = useI18n();
  const breeds = useQuery(api.breeds.list, { language: locale });
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState<(typeof groups)[number]>("All");

  const filtered = useMemo(() => {
    if (!breeds) return [];
    const term = search.trim().toLowerCase();
    return breeds.filter(
      (b) =>
        (group === "All" || b.group === group) &&
        (term === "" ||
          b.name.toLowerCase().includes(term) ||
          b.origin.toLowerCase().includes(term)),
    );
  }, [breeds, search, group]);

  return (
    <div className="pb-10">
      <PageHeader
        title={t("breeds.title")}
        subtitle={t("breeds.count", { count: breeds?.length ?? "…" })}
      />

      <div className="px-5 pt-4 pb-2">
        <div className="relative">
          <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-muted-foreground" />
          <Input
            placeholder={t("breeds.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ps-11 rounded-full bg-muted border-transparent"
          />
        </div>
      </div>

      <ChipRow
        options={groups}
        value={group}
        onChange={setGroup}
        labels={Object.fromEntries(groups.map((g) => [g, t(`breeds.group.${g}`)]))}
      />

      {breeds === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-3 space-y-2.5">
          {filtered.map((breed) => (
            <Link key={breed.breedId} to={`/breeds/${breed.breedId}`}>
              <Card className="p-3 flex items-center gap-3 press mb-2.5">
                <BreedTile
                  name={breed.name}
                  group={breed.group}
                  imageUrl={breed.imageUrl}
                  className="h-14 w-14 rounded-xl shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{breed.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {breed.group} · {breed.origin}
                  </p>
                  <RarityStars rarity={breed.rarity} className="mt-1" />
                </div>
                <ChevronRight className="h-4.5 w-4.5 text-muted-foreground/50 shrink-0 rtl:rotate-180" />
              </Card>
            </Link>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-12">
              {t("breeds.noMatch", { term: search })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
