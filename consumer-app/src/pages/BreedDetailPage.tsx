import { useQuery } from "@/mock/dataClient";
import { Camera, CheckCircle2, Lightbulb, MapPin, Ruler, Weight } from "lucide-react";
import { Link, useParams } from "react-router";
import { api } from "@/generated/api";
import { BreedTile } from "@/components/BreedTile";
import { PageHeader } from "@/components/PageHeader";
import { RarityStars } from "@/components/RarityStars";
import { RatingDots } from "@/components/RatingDots";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";
import { rarityLabel } from "@/lib/breedMeta";

export function BreedDetailPage() {
  const { t, locale } = useI18n();
  const { breedId = "" } = useParams();
  const breed = useQuery(api.breeds.get, { breedId, language: locale });
  const kennel = useQuery(api.kennel.list);

  if (breed === undefined) {
    return (
      <div>
        <PageHeader title={t("breeds.title")} />
        <FullScreenLoader />
      </div>
    );
  }

  if (breed === null) {
    return (
      <div>
        <PageHeader title={t("breeds.title")} />
        <div className="px-6 py-16 text-center space-y-4">
          <p className="text-3xl">🐾</p>
          <h2 className="font-bold text-lg">{t("breeds.notFoundTitle")}</h2>
          <p className="text-sm text-muted-foreground">{t("breeds.notFoundDesc")}</p>
          <Link to="/scan">
            <Button>
              <Camera className="h-4 w-4" /> {t("breeds.keepScanning")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const spotted = kennel?.find((entry) => entry.breedId === breed.breedId);

  return (
    <div className="pb-10">
      <PageHeader title={breed.name} subtitle={t("scan.group", { group: breed.group })} />

      <div className="px-5 pt-4 space-y-4">
        <div className="relative rounded-3xl overflow-hidden">
          <BreedTile
            name={breed.name}
            group={breed.group}
            imageUrl={spotted?.imageUrl ?? breed.imageUrl}
            className="h-52 w-full"
          />
          <div className="absolute top-3 end-3">
            {spotted ? (
              <Badge tone="green">
                <CheckCircle2 className="h-3.5 w-3.5" /> {t("breeds.inKennel")}
              </Badge>
            ) : (
              <Badge tone="neutral">{t("breeds.notSpotted")}</Badge>
            )}
          </div>
        </div>

        <Card className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold">{breed.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                <MapPin className="h-3.5 w-3.5" /> {breed.origin}
              </p>
            </div>
            <div className="text-end">
              <RarityStars rarity={breed.rarity} />
              <p className="text-[11px] text-muted-foreground mt-1">
                {rarityLabel(breed.rarity, t)}
              </p>
            </div>
          </div>
          <p className="text-sm mt-3 text-pretty">{breed.description}</p>
          <div className="flex gap-1.5 flex-wrap mt-3">
            {breed.temperament.map((t) => (
              <Badge key={t} tone="green">
                {t}
              </Badge>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-3">
          {[
            {
              icon: Ruler,
              label: t("breeds.height"),
              value: `${breed.heightCm.min}–${breed.heightCm.max} cm`,
            },
            {
              icon: Weight,
              label: t("breeds.weight"),
              value: `${breed.weightKg.min}–${breed.weightKg.max} kg`,
            },
            { icon: CheckCircle2, label: t("breeds.lifeSpan"), value: breed.lifeSpan },
          ].map((item) => (
            <Card key={item.label} className="p-3 text-center">
              <item.icon className="h-4.5 w-4.5 text-primary mx-auto" />
              <p className="text-[13px] font-bold mt-1.5 leading-tight">{item.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{item.label}</p>
            </Card>
          ))}
        </div>

        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-1">{t("breeds.traits")}</h3>
          <RatingDots value={breed.energy} label={t("breeds.energy")} />
          <RatingDots value={breed.friendliness} label={t("breeds.friendliness")} />
          <RatingDots value={breed.trainability} label={t("breeds.trainability")} />
          <RatingDots value={breed.grooming} label={t("breeds.groomingNeeds")} />
        </Card>

        <Card className="p-4 bg-amber-soft/60 border-amber-200">
          <h3 className="font-semibold text-sm mb-1.5 flex items-center gap-1.5">
            <Lightbulb className="h-4 w-4 text-amber-600" /> {t("breeds.funFact")}
          </h3>
          <p className="text-sm text-pretty">{breed.funFact}</p>
        </Card>

        {!spotted && (
          <Link to="/scan">
            <Button size="lg" className="w-full">
              <Camera className="h-5 w-5" /> {t("breeds.spotToCollect")}
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
