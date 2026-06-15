import { useMutation, useQuery } from "@/mock/dataClient";
import { Plus, Scale, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { LineChart } from "@/components/LineChart";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { ageLabel, formatDate } from "@/lib/utils";

export function DogDetailPage() {
  const t = useT();
  const { dogId } = useParams();
  const id = dogId as Id<"dogs">;
  const navigate = useNavigate();
  const dog = useQuery(api.dogs.get, { dogId: id });
  const weights = useQuery(api.weights.listByDog, { dogId: id });
  const breed = useQuery(api.breeds.get, dog?.breedId ? { breedId: dog.breedId } : "skip");
  const addWeight = useMutation(api.weights.add);
  const removeWeight = useMutation(api.weights.remove);
  const removeDog = useMutation(api.dogs.remove);
  const [addingWeight, setAddingWeight] = useState(false);
  const [weightValue, setWeightValue] = useState("");

  if (dog === undefined || weights === undefined) {
    return (
      <div>
        <PageHeader title={t("dogs.title")} />
        <FullScreenLoader />
      </div>
    );
  }
  if (dog === null) {
    return (
      <div>
        <PageHeader title={t("dogs.title")} />
        <p className="text-center text-muted-foreground py-16">{t("dogs.notFound")}</p>
      </div>
    );
  }

  const latest = weights.at(-1);
  const idealRange = breed ? `${breed.weightKg.min}–${breed.weightKg.max} kg` : null;
  const weightStatus =
    latest && breed
      ? latest.weightKg < breed.weightKg.min
        ? { label: t("dogs.belowRange"), tone: "amber" as const }
        : latest.weightKg > breed.weightKg.max
          ? { label: t("dogs.aboveRange"), tone: "red" as const }
          : { label: t("dogs.withinRange"), tone: "green" as const }
      : null;

  const submitWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number.parseFloat(weightValue.replace(",", "."));
    if (Number.isNaN(value)) return;
    await addWeight({ dogId: id, weightKg: value });
    setWeightValue("");
    setAddingWeight(false);
  };

  return (
    <div className="pb-10">
      <PageHeader title={dog.name} subtitle={dog.breedName ?? t("dogs.mixedUnknownBreed")} />

      <div className="px-5 pt-4 space-y-4">
        {/* Identity */}
        <Card className="p-5 flex items-center gap-4">
          <div
            className="h-16 w-16 rounded-2xl flex items-center justify-center text-white text-2xl font-extrabold"
            style={{ backgroundColor: dog.avatarColor }}
          >
            {dog.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-extrabold">{dog.name}</h2>
            <p className="text-sm text-muted-foreground">
              {[
                dog.sex === "male" ? t("dogs.male") : t("dogs.female"),
                dog.birthDate ? t("dogs.old", { age: ageLabel(dog.birthDate, t) ?? "" }) : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            {dog.breedId && (
              <Link
                to={`/breeds/${dog.breedId}`}
                className="text-sm font-semibold text-primary press"
              >
                {t("dogs.viewBreed")}
              </Link>
            )}
          </div>
        </Card>

        {/* Weight tracker */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-semibold text-sm flex items-center gap-1.5">
              <Scale className="h-4 w-4 text-primary" /> {t("dogs.weightTracker")}
            </h3>
            <Button size="sm" variant="secondary" onClick={() => setAddingWeight(true)}>
              <Plus className="h-4 w-4" /> {t("dogs.log")}
            </Button>
          </div>

          {latest ? (
            <>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold">{latest.weightKg}</span>
                <span className="text-muted-foreground text-sm">kg</span>
                {weightStatus && (
                  <Badge tone={weightStatus.tone} className="ms-auto">
                    {weightStatus.label}
                  </Badge>
                )}
              </div>
              {idealRange && (
                <p className="text-xs text-muted-foreground mt-1">
                  {t("dogs.breedIdeal", { range: idealRange })}
                </p>
              )}
              {weights.length >= 2 && (
                <div className="mt-3">
                  <LineChart points={weights.map((w) => ({ x: w.recordedAt, y: w.weightKg }))} />
                </div>
              )}
              <ul className="mt-3 divide-y divide-border/60">
                {[...weights]
                  .reverse()
                  .slice(0, 6)
                  .map((w) => (
                    <li key={w._id} className="flex items-center py-2 text-sm">
                      <span className="font-semibold">{w.weightKg} kg</span>
                      <span className="text-muted-foreground text-xs ms-auto">
                        {formatDate(w.recordedAt)}
                      </span>
                      <button
                        type="button"
                        onClick={() => void removeWeight({ weightId: w._id })}
                        className="p-1.5 ms-2 text-muted-foreground/50 hover:text-destructive press"
                        aria-label={t("dogs.deleteEntry")}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted-foreground mt-2">
              {t("dogs.firstWeighIn")}
              {idealRange ? ` ${t("dogs.breedIdeal", { range: idealRange })}.` : ""}
            </p>
          )}
        </Card>

        <Button
          variant="outline"
          className="w-full text-destructive border-destructive/30"
          onClick={async () => {
            if (confirm(t("dogs.removeConfirm", { name: dog.name }))) {
              await removeDog({ dogId: id });
              navigate("/dogs");
            }
          }}
        >
          <Trash2 className="h-4 w-4" /> {t("dogs.removeDog")}
        </Button>
      </div>

      <Sheet
        open={addingWeight}
        onClose={() => setAddingWeight(false)}
        title={t("dogs.logWeight", { name: dog.name })}
      >
        <form onSubmit={submitWeight} className="space-y-4 pt-2">
          <Field label={t("dogs.weightKg")}>
            <Input
              required
              inputMode="decimal"
              placeholder={t("dogs.weightPlaceholder")}
              value={weightValue}
              onChange={(e) => setWeightValue(e.target.value)}
              autoFocus
            />
          </Field>
          <Button size="lg" className="w-full">
            {t("dogs.saveWeighIn")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
