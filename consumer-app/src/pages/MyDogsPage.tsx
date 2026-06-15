import { useMutation, useQuery } from "@/mock/dataClient";
import { ChevronRight, Dog, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { ageLabel, cn } from "@/lib/utils";

export function MyDogsPage() {
  const t = useT();
  const dogs = useQuery(api.dogs.list);
  const breeds = useQuery(api.breeds.list, {});
  const create = useMutation(api.dogs.create);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    name: "",
    breedId: "",
    sex: "male" as "male" | "female",
    birthDate: "",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const breed = breeds?.find((b) => b.breedId === form.breedId);
    await create({
      name: form.name,
      sex: form.sex,
      breedId: breed?.breedId,
      breedName: breed?.name,
      birthDate: form.birthDate || undefined,
    });
    setAdding(false);
    setForm({ name: "", breedId: "", sex: "male", birthDate: "" });
  };

  return (
    <div className="pb-10">
      <PageHeader
        title={t("dogs.title")}
        action={
          <Button size="sm" onClick={() => setAdding(true)}>
            <Plus className="h-4 w-4" /> {t("common.add")}
          </Button>
        }
      />

      {dogs === undefined ? (
        <FullScreenLoader />
      ) : dogs.length === 0 ? (
        <EmptyState
          icon={Dog}
          title={t("dogs.emptyTitle")}
          description={t("dogs.emptyDesc")}
          action={
            <Button onClick={() => setAdding(true)}>
              <Plus className="h-4 w-4" /> {t("dogs.addYourDog")}
            </Button>
          }
        />
      ) : (
        <div className="px-5 pt-4 space-y-2.5">
          {dogs.map((dog) => (
            <Link key={dog._id} to={`/dogs/${dog._id}`}>
              <Card className="p-4 flex items-center gap-3.5 press mb-2.5">
                <div
                  className="h-13 w-13 rounded-2xl flex items-center justify-center text-white text-xl font-extrabold shrink-0"
                  style={{ backgroundColor: dog.avatarColor }}
                >
                  {dog.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold">{dog.name}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {[
                      dog.breedName ?? t("dogs.mixedUnknownBreed"),
                      dog.birthDate ? ageLabel(dog.birthDate, t) : null,
                      dog.sex === "male" ? "♂" : "♀",
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  {dog.latestWeightKg !== null && (
                    <p className="text-xs font-semibold text-primary mt-0.5">
                      {dog.latestWeightKg} kg
                    </p>
                  )}
                </div>
                <ChevronRight className="h-4.5 w-4.5 text-muted-foreground/50 rtl:rotate-180" />
              </Card>
            </Link>
          ))}
        </div>
      )}

      <Sheet open={adding} onClose={() => setAdding(false)} title={t("dogs.addDog")}>
        <form onSubmit={submit} className="space-y-4 pt-2">
          <Field label={t("dogs.name")}>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={t("dogs.namePlaceholder")}
              maxLength={30}
            />
          </Field>
          <Field label={t("dogs.breedOptional")}>
            <select
              value={form.breedId}
              onChange={(e) => setForm({ ...form, breedId: e.target.value })}
              className="h-12 w-full rounded-xl border border-input bg-white px-3.5 text-[15px] focus:outline-2 focus:outline-ring/60"
            >
              <option value="">{t("dogs.mixedUnknown")}</option>
              {breeds?.map((b) => (
                <option key={b.breedId} value={b.breedId}>
                  {b.name}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t("dogs.sex")}>
              <div className="grid grid-cols-2 rounded-xl bg-muted p-1">
                {(["male", "female"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setForm({ ...form, sex: s })}
                    className={cn(
                      "h-10 rounded-lg text-sm font-semibold capitalize press",
                      form.sex === s ? "bg-white shadow-sm" : "text-muted-foreground",
                    )}
                  >
                    {s === "male" ? `♂ ${t("dogs.male")}` : `♀ ${t("dogs.female")}`}
                  </button>
                ))}
              </div>
            </Field>
            <Field label={t("dogs.birthDate")}>
              <Input
                type="date"
                value={form.birthDate}
                onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                max={new Date().toISOString().slice(0, 10)}
              />
            </Field>
          </div>
          <Button size="lg" className="w-full">
            {t("dogs.add")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
