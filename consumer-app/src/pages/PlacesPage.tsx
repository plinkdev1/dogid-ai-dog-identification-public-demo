import { useQuery } from "@/mock/dataClient";
import { ExternalLink, MapPin, Navigation, Star } from "lucide-react";
import { useMemo, useState } from "react";
import { api } from "@/generated/api";
import { DirectionsButton } from "@/components/DirectionsButton";
import { PageHeader } from "@/components/PageHeader";
import { Badge, ChipRow } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";

const categories = ["beach", "hotel", "restaurant", "park"] as const;

export function PlacesPage() {
  const t = useT();
  const places = useQuery(api.places.list);
  const [category, setCategory] = useState<(typeof categories)[number]>("beach");

  const filtered = useMemo(
    () => places?.filter((p) => p.category === category) ?? [],
    [places, category],
  );

  const mapsUrl = (query: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div className="pb-10">
      <PageHeader title={t("places.title")} subtitle={t("places.subtitle")} />
      <div className="pt-3">
        <ChipRow
          options={categories}
          value={category}
          onChange={setCategory}
          labels={{
            beach: t("places.beaches"),
            hotel: t("places.hotels"),
            restaurant: t("places.restaurants"),
            park: t("places.parks"),
          }}
        />
      </div>

      {places === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-3 space-y-3.5">
          {filtered.map((place) => (
            <Card key={place._id} className="overflow-hidden">
              <div className="flex gap-3.5 p-3">
                <img
                  src={place.image}
                  alt=""
                  loading="lazy"
                  className="h-24 w-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 py-0.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-[15px] leading-tight">{place.name}</p>
                    <span className="flex items-center gap-1 text-sm font-bold shrink-0">
                      <Star className="h-4 w-4 fill-amber text-amber" />
                      {place.rating}
                    </span>
                  </div>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {place.address}, {place.city}
                  </p>
                  <Badge tone="green" className="mt-2">
                    {place.note}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 px-3 pb-3">
                <DirectionsButton query={`${place.name} ${place.address} ${place.city}`}>
                  <Button variant="outline" size="sm" className="w-full">
                    <Navigation className="h-3.5 w-3.5" /> {t("places.directions")}
                  </Button>
                </DirectionsButton>
                <a href={mapsUrl(`${place.name} ${place.city}`)} target="_blank" rel="noreferrer">
                  <Button size="sm" className="w-full">
                    <ExternalLink className="h-3.5 w-3.5" /> {t("places.details")}
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
