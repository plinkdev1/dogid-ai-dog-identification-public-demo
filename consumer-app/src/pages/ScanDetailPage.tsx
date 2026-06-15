import { useQuery } from "@/mock/dataClient";
import { AlertTriangle, BookOpen, CheckCircle2, HeartPulse, Info } from "lucide-react";
import { Link, useParams } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { ConfidenceRing } from "@/components/ConfidenceRing";
import { PageHeader } from "@/components/PageHeader";
import { RarityStars } from "@/components/RarityStars";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { cn, confidenceLabel, formatDate } from "@/lib/utils";

/** Revisit any past scan from history — same result data, read-only view. */
export function ScanDetailPage() {
  const t = useT();
  const { scanId } = useParams();
  const scan = useQuery(api.scans.get, { scanId: scanId as Id<"scans"> });

  if (scan === undefined) {
    return (
      <div>
        <PageHeader title={t("scan.detailTitle")} />
        <FullScreenLoader />
      </div>
    );
  }
  if (scan === null || scan.status !== "complete" || !scan.result) {
    return (
      <div>
        <PageHeader title={t("scan.detailTitle")} />
        <p className="text-center text-muted-foreground py-16">{t("scan.failedTitle")}</p>
      </div>
    );
  }

  const result = scan.result;

  return (
    <div className="pb-10">
      <PageHeader
        title={result.isDog ? result.breed.name : t("scan.noDogTitle")}
        subtitle={formatDate(scan._creationTime)}
      />
      <div className="px-5 pt-4 space-y-4">
        {scan.imageUrl && (
          <div className="relative rounded-3xl overflow-hidden aspect-square bg-muted">
            <img src={scan.imageUrl} alt="" className="h-full w-full object-cover" />
            {scan.demo && (
              <Badge tone="violet" className="absolute top-3 start-3">
                {t("scan.demoResult")}
              </Badge>
            )}
          </div>
        )}

        {!result.isDog ? (
          <Card className="p-5 text-center">
            <p className="text-sm text-muted-foreground text-pretty">
              {result.notDogReason ?? t("scan.noDogDesc")}
            </p>
          </Card>
        ) : (
          <>
            <Card className="p-4 flex items-center gap-4">
              <ConfidenceRing confidence={result.breed.confidence} />
              <div className="min-w-0">
                <h2 className="text-xl font-extrabold leading-tight">{result.breed.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {confidenceLabel(result.breed.confidence, t)} ·{" "}
                  {t("scan.group", { group: result.breed.group })}
                </p>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <RarityStars rarity={result.rarity} />
                  {result.breed.isMixed && <Badge tone="amber">{t("scan.mixedBreed")}</Badge>}
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-semibold text-sm mb-3">{t("scan.aboutDog")}</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  [t("scan.size"), result.physical.size],
                  [t("scan.ageEstimate"), result.physical.estimatedAge],
                  [t("scan.coat"), result.physical.coatType],
                  [t("scan.origin"), result.breed.origin],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-muted/60 p-3">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="font-semibold mt-0.5 text-[13px] leading-snug">{value}</p>
                  </div>
                ))}
              </div>
            </Card>

            {result.temperament.length > 0 && (
              <Card className="p-4">
                <h3 className="font-semibold text-sm mb-2.5">{t("scan.temperament")}</h3>
                <div className="flex gap-1.5 flex-wrap">
                  {result.temperament.map((trait) => (
                    <Badge key={trait} tone="green">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </Card>
            )}

            {result.careTips.length > 0 && (
              <Card className="p-4">
                <h3 className="font-semibold text-sm mb-2.5">{t("scan.careTips")}</h3>
                <ul className="space-y-2.5">
                  {result.careTips.map((tip) => (
                    <li key={tip} className="flex gap-2.5 text-sm">
                      <CheckCircle2 className="h-4.5 w-4.5 text-primary shrink-0 mt-0.5" />
                      <span className="text-pretty">{tip}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {result.health && (
              <Card
                className={cn(
                  "p-4",
                  result.health.detected
                    ? "border-amber-300 bg-amber-soft/60"
                    : "border-primary/30 bg-primary-soft/50",
                )}
              >
                <h3 className="font-semibold text-sm mb-2.5 flex items-center gap-1.5">
                  <HeartPulse className="h-4 w-4 text-primary" />
                  {t("scan.healthCheck")}
                </h3>
                {result.health.concerns.length > 0 ? (
                  <ul className="space-y-2 mb-3">
                    {result.health.concerns.map((concern) => (
                      <li key={concern} className="flex gap-2 text-sm">
                        <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        {concern}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm mb-3">{t("scan.healthClean")}</p>
                )}
                {result.health.recommendations.map((rec) => (
                  <p key={rec} className="text-sm text-muted-foreground flex gap-2 mb-1.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    {rec}
                  </p>
                ))}
                <p className="flex gap-1.5 text-[11px] text-muted-foreground mt-2 items-start">
                  <Info className="h-3.5 w-3.5 shrink-0 mt-px" />
                  {t("scan.healthDisclaimer")}
                </p>
              </Card>
            )}

            <Link to={`/breeds/${result.breed.breedId}`}>
              <Button variant="outline" className="w-full">
                <BookOpen className="h-4 w-4" /> {t("scan.breedInfo")}
              </Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
