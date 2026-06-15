import { useMutation, useQuery } from "@/mock/dataClient";
import { AlertTriangle, MapPin, Navigation, Pencil, Phone, Stethoscope } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import { DirectionsButton } from "@/components/DirectionsButton";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { BRANDING } from "@/lib/branding";

export function VetPage() {
  const t = useT();
  const vet = useQuery(api.vet.get);
  const upsert = useMutation(api.vet.upsert);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ clinicName: "", phone: "", address: "", notes: "" });

  if (vet === undefined) {
    return (
      <div>
        <PageHeader title={t("vet.title")} />
        <FullScreenLoader />
      </div>
    );
  }

  const openEditor = () => {
    setForm({
      clinicName: vet?.clinicName ?? "",
      phone: vet?.phone ?? "",
      address: vet?.address ?? "",
      notes: vet?.notes ?? "",
    });
    setEditing(true);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await upsert({
      clinicName: form.clinicName,
      phone: form.phone,
      address: form.address || undefined,
      notes: form.notes || undefined,
    });
    setEditing(false);
  };

  return (
    <div className="pb-10">
      <PageHeader title={t("vet.title")} subtitle={t("vet.subtitle")} />

      <div className="px-5 pt-4 space-y-4">
        {/* SOS card */}
        <Card className="p-5 bg-destructive-soft/70 border-destructive/20">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h2 className="font-bold">{t("vet.emergencyTitle")}</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4 text-pretty">{t("vet.emergencyDesc")}</p>
          {vet ? (
            <a href={`tel:${vet.phone.replace(/\s/g, "")}`}>
              <Button variant="destructive" size="lg" className="w-full">
                <Phone className="h-5 w-5" /> {t("vet.call", { clinic: vet.clinicName })}
              </Button>
            </a>
          ) : (
            <Button variant="destructive" size="lg" className="w-full" onClick={openEditor}>
              <Phone className="h-5 w-5" /> {t("vet.addFirst")}
            </Button>
          )}
        </Card>

        {/* Saved vet */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-sm flex items-center gap-1.5">
              <Stethoscope className="h-4 w-4 text-primary" /> {t("vet.myVet")}
            </h3>
            <Button variant="ghost" size="sm" onClick={openEditor}>
              <Pencil className="h-3.5 w-3.5" /> {vet ? t("common.edit") : t("common.add")}
            </Button>
          </div>
          {vet ? (
            <div className="space-y-1.5 text-sm">
              <p className="font-bold text-base">{vet.clinicName}</p>
              <p className="flex items-center gap-1.5 text-muted-foreground">
                <Phone className="h-3.5 w-3.5" /> {vet.phone}
              </p>
              {vet.address && (
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" /> {vet.address}
                  </p>
                  <DirectionsButton query={`${vet.clinicName} ${vet.address}`}>
                    <Button variant="ghost" size="sm" className="shrink-0">
                      <Navigation className="h-3.5 w-3.5" /> {t("places.directions")}
                    </Button>
                  </DirectionsButton>
                </div>
              )}
              {vet.notes && (
                <p className="text-muted-foreground text-xs mt-2 bg-muted/60 rounded-lg p-2.5">
                  {vet.notes}
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">{t("vet.emptyDesc")}</p>
          )}
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold text-sm mb-1.5">{t("vet.notSureTitle")}</h3>
          <p className="text-sm text-muted-foreground mb-3">
            {t("vet.notSureDesc", { assistant: BRANDING.assistant.name })}
          </p>
          <Link to="/chat">
            <Button variant="outline" className="w-full">
              <Stethoscope className="h-4 w-4" />{" "}
              {t("vet.ask", { assistant: BRANDING.assistant.name })}
            </Button>
          </Link>
        </Card>
      </div>

      <Sheet open={editing} onClose={() => setEditing(false)} title={t("vet.myVet")}>
        <form onSubmit={submit} className="space-y-4 pt-2">
          <Field label={t("vet.clinicName")}>
            <Input
              required
              value={form.clinicName}
              onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
              placeholder={t("vet.clinicPlaceholder")}
            />
          </Field>
          <Field label={t("vet.phone")}>
            <Input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+1 555 123 4567"
            />
          </Field>
          <Field label={t("vet.address")}>
            <Input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </Field>
          <Field label={t("vet.notes")}>
            <Textarea
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder={t("vet.notesPlaceholder")}
            />
          </Field>
          <Button size="lg" className="w-full">
            {t("common.save")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
