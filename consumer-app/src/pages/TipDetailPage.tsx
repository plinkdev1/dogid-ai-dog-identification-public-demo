import { useMutation, useQuery } from "@/mock/dataClient";
import { Clock, Heart } from "lucide-react";
import { useParams } from "react-router";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

export function TipDetailPage() {
  const { t, locale } = useI18n();
  const { slug = "" } = useParams();
  const tip = useQuery(api.tips.get, { slug, language: locale });
  const toggleLike = useMutation(api.tips.toggleLike);

  if (tip === undefined) {
    return (
      <div>
        <PageHeader title={t("tips.title")} />
        <FullScreenLoader />
      </div>
    );
  }
  if (tip === null) {
    return (
      <div>
        <PageHeader title={t("tips.title")} />
        <p className="text-center text-muted-foreground py-16">{t("tips.notFound")}</p>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <PageHeader
        title={t("tips.title")}
        action={
          <button
            type="button"
            onClick={() => void toggleLike({ tipId: tip._id })}
            className="p-2 press"
            aria-label="♥"
          >
            <Heart
              className={cn(
                "h-5 w-5",
                tip.liked ? "fill-destructive text-destructive" : "text-muted-foreground",
              )}
            />
          </button>
        }
      />
      <img src={tip.image} alt="" className="h-56 w-full object-cover" />
      <article className="px-5 pt-5">
        <div className="flex items-center gap-2.5">
          <Badge tone="green">{t(`tips.cat.${tip.category}`)}</Badge>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {t("tips.minRead", { count: tip.readMinutes })}
          </span>
        </div>
        <h1 className="text-2xl font-extrabold leading-tight mt-3 text-balance">{tip.title}</h1>
        <div className="mt-4 space-y-4">
          {tip.content.map((paragraph, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}
