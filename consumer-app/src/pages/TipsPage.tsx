import { useMutation, useQuery } from "@/mock/dataClient";
import { Clock, Heart } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge, ChipRow } from "@/components/ui/chip";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

const filters = ["all", "grooming", "health", "nutrition", "behavior", "training"] as const;

export function TipsPage() {
  const { t, locale } = useI18n();
  const tips = useQuery(api.tips.list, { language: locale });
  const toggleLike = useMutation(api.tips.toggleLike);
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const filtered = useMemo(
    () => tips?.filter((t) => filter === "all" || t.category === filter) ?? [],
    [tips, filter],
  );

  return (
    <div className="pb-10">
      <PageHeader title={t("tips.title")} subtitle={t("tips.subtitle")} />
      <div className="pt-3">
        <ChipRow
          options={filters}
          value={filter}
          onChange={setFilter}
          labels={Object.fromEntries(filters.map((f) => [f, t(`tips.cat.${f}`)]))}
        />
      </div>

      {tips === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-3 space-y-3.5">
          {filtered.map((tip) => (
            <Card key={tip._id} className="overflow-hidden press">
              <Link to={`/tips/${tip.slug}`} className="flex gap-3.5 p-3">
                <img
                  src={tip.image}
                  alt=""
                  loading="lazy"
                  className="h-24 w-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 py-0.5">
                  <Badge tone="green" className="mb-1.5">
                    {t(`tips.cat.${tip.category}`)}
                  </Badge>
                  <p className="font-bold text-sm leading-snug line-clamp-2">{tip.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{tip.excerpt}</p>
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" /> {t("tips.minRead", { count: tip.readMinutes })}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        void toggleLike({ tipId: tip._id });
                      }}
                      className="p-1 press"
                      aria-label="♥"
                    >
                      <Heart
                        className={cn(
                          "h-4.5 w-4.5",
                          tip.liked
                            ? "fill-destructive text-destructive"
                            : "text-muted-foreground/60",
                        )}
                      />
                    </button>
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
