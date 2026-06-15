import { useQuery } from "@/mock/dataClient";
import { motion } from "framer-motion";
import { Camera, PawPrint, Trophy } from "lucide-react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { BreedTile } from "@/components/BreedTile";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { RarityStars } from "@/components/RarityStars";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { rarityLabel } from "@/lib/breedMeta";
import { timeAgo } from "@/lib/utils";

export function KennelPage() {
  const t = useT();
  const entries = useQuery(api.kennel.list);
  const stats = useQuery(api.kennel.stats);

  return (
    <div className="pb-24">
      <PageHeader title={t("kennel.title")} subtitle={t("kennel.subtitle")} back={false} />

      {/* Stats strip */}
      {stats && (
        <div className="px-5 pt-4 grid grid-cols-3 gap-3" data-tour="kennel-stats">
          {[
            {
              label: t("kennel.discovered"),
              value: `${stats.discovered}/${stats.totalBreedsInLibrary}`,
            },
            { label: t("kennel.totalScans"), value: stats.totalScans },
            {
              label: t("kennel.rarestFind"),
              value: stats.rarestFound > 0 ? rarityLabel(stats.rarestFound, t) : "—",
            },
          ].map((s) => (
            <Card key={s.label} className="p-3 text-center">
              <p className="text-lg font-extrabold leading-tight">{s.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
            </Card>
          ))}
        </div>
      )}

      {entries === undefined ? (
        <FullScreenLoader />
      ) : entries.length === 0 ? (
        <EmptyState
          icon={PawPrint}
          title={t("kennel.emptyTitle")}
          description={t("kennel.emptyDesc")}
          action={
            <Link to="/scan">
              <Button>
                <Camera className="h-4 w-4" /> {t("kennel.scanCta")}
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="px-5 pt-5 grid grid-cols-2 gap-3" data-tour="kennel-grid">
          {entries.map((entry, i) => (
            <motion.div
              key={entry._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.04, 0.3) }}
            >
              <Link to={`/breeds/${entry.breedId}`}>
                <Card className="overflow-hidden press">
                  <div className="relative aspect-square">
                    <BreedTile
                      name={entry.breedName}
                      group={entry.group}
                      imageUrl={entry.imageUrl}
                      className="h-full w-full"
                    />
                    {entry.scanCount > 1 && (
                      <span className="absolute top-2 end-2 rounded-full bg-black/55 text-white text-[11px] font-bold px-2 py-0.5">
                        ×{entry.scanCount}
                      </span>
                    )}
                    {entry.rarity >= 4 && (
                      <span className="absolute top-2 start-2 rounded-full bg-amber-soft p-1.5">
                        <Trophy className="h-3.5 w-3.5 text-amber-600" />
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-sm leading-tight truncate">{entry.breedName}</p>
                    <div className="flex items-center justify-between mt-1.5">
                      <RarityStars rarity={entry.rarity} />
                      <span className="text-[10px] text-muted-foreground">
                        {timeAgo(entry._creationTime, t)}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
