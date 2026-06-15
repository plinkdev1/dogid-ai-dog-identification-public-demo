import { useQuery } from "@/mock/dataClient";
import { HeartHandshake, MapPin } from "lucide-react";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";

export function AdoptPage() {
  const t = useT();
  const adoptions = useQuery(api.community.adoptions);

  return (
    <div className="pb-10">
      <PageHeader title={t("adopt.title")} subtitle={t("adopt.subtitle")} />

      {adoptions === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-4 space-y-3.5">
          {adoptions.map((dog) => (
            <Card key={dog._id} className="overflow-hidden">
              <img
                src={dog.image}
                alt={dog.name}
                loading="lazy"
                className="h-44 w-full object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg">
                    {dog.name}{" "}
                    <span className="text-sm font-medium text-muted-foreground">
                      {dog.sex === "male" ? "♂" : "♀"} · {dog.ageLabel}
                    </span>
                  </h3>
                  <Badge tone="neutral">
                    <MapPin className="h-3 w-3" /> {dog.distanceKm} km
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {dog.breedName} · {dog.shelter}
                </p>
                <p className="text-sm mt-2 text-pretty">{dog.description}</p>
                <Button className="w-full mt-3.5">
                  <HeartHandshake className="h-4 w-4" /> {t("adopt.meet", { name: dog.name })}
                </Button>
              </div>
            </Card>
          ))}
          <p className="text-center text-[11px] text-muted-foreground px-8 text-pretty">
            {t("adopt.sampleNote")}
          </p>
        </div>
      )}
    </div>
  );
}
