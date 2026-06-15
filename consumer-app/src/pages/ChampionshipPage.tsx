import { useMutation, useQuery } from "@/mock/dataClient";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  Camera,
  Crown,
  Gift,
  Heart,
  Hourglass,
  Medal,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FullScreenLoader, Spinner } from "@/components/ui/spinner";
import { useT } from "@/i18n";
import { cn } from "@/lib/utils";

const medals = ["text-amber-500", "text-slate-400", "text-amber-700"];

export function ChampionshipPage() {
  const t = useT();
  const data = useQuery(api.community.championship);
  const vote = useMutation(api.community.vote);
  const enter = useMutation(api.community.enterChampionship);
  const [entering, setEntering] = useState(false);
  const candidates = useQuery(api.community.myEntryCandidates, entering ? {} : "skip");
  const [selectedScan, setSelectedScan] = useState<string | null>(null);
  const [dogName, setDogName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const monthLabel = data
    ? new Date(`${data.month}-15`).toLocaleDateString(undefined, {
        month: "long",
        year: "numeric",
      })
    : "";

  const submitEntry = async () => {
    if (!selectedScan) return;
    setBusy(true);
    setError(null);
    try {
      await enter({ scanId: selectedScan as Id<"scans">, dogName });
      setEntering(false);
      setSelectedScan(null);
      setDogName("");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message.replace(/^.*Uncaught Error:\s*/s, "").split("\n")[0]
          : String(err);
      setError(message.replace(/^(LIMIT|GUEST):\s*/, ""));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pb-10">
      <PageHeader
        title={t("championship.title")}
        subtitle={t("championship.subtitle", { month: monthLabel })}
      />

      <div className="px-5 pt-4 space-y-3.5">
        <Card className="p-4 bg-amber-soft/70 border-amber-200 flex items-center gap-3">
          <Trophy className="h-8 w-8 text-amber-500 shrink-0" />
          <p className="text-sm text-pretty">{t("championship.info")}</p>
        </Card>

        {data?.prize && (
          <Card className="p-4 flex items-start gap-3 border-primary/40 bg-primary-soft/50">
            <Gift className="h-8 w-8 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                {t("championship.prizeTitle")}
              </p>
              <p className="font-bold">{data.prize.title}</p>
              <p className="text-xs text-muted-foreground text-pretty">{data.prize.description}</p>
              {data.prize.sponsor && (
                <p className="text-[11px] text-muted-foreground mt-1">
                  {t("championship.sponsoredBy", { name: data.prize.sponsor })}
                </p>
              )}
            </div>
          </Card>
        )}

        {/* Jury transparency: the ambassador panel is public, by design. */}
        {data && data.jury.length > 0 && (
          <Card className="p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
              <Users className="h-3.5 w-3.5" /> {t("championship.jury")}
            </p>
            <p className="text-xs text-muted-foreground mt-1 text-pretty">
              {t("championship.juryNote")}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {data.jury.map((juror, i) => (
                <span key={i} className="rounded-full bg-muted px-3 py-1.5 text-xs font-semibold">
                  {juror.link ? (
                    <a
                      href={juror.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      {juror.name}
                    </a>
                  ) : (
                    juror.name
                  )}
                  {juror.title && (
                    <span className="text-muted-foreground font-normal"> · {juror.title}</span>
                  )}
                </span>
              ))}
            </div>
          </Card>
        )}

        {data?.lastWinner && (
          <Card className="overflow-hidden">
            <div className="flex items-center gap-3 p-3.5">
              <div className="relative shrink-0">
                <img
                  src={data.lastWinner.image}
                  alt={data.lastWinner.dogName}
                  loading="lazy"
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <Crown className="absolute -top-2 -end-1.5 h-5 w-5 text-amber-500 fill-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-amber-600">
                  {t("championship.lastWinner")}
                </p>
                <p className="font-bold truncate">
                  {data.lastWinner.dogName}
                  <span className="text-xs text-muted-foreground font-medium">
                    {" "}
                    · {data.lastWinner.breedName}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("championship.wonWith", { count: data.lastWinner.votes })}
                  {data.lastWinner.prizeTitle ? ` — ${data.lastWinner.prizeTitle}` : ""}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Enter your dog — members only, capped per month, screened. */}
        {data && data.canEnter && !entering && (
          <Button className="w-full" onClick={() => setEntering(true)}>
            <Camera className="h-4.5 w-4.5" /> {t("championship.enterCta")}
          </Button>
        )}
        {data && !data.canEnter && !data.isGuest && data.myEntries >= data.entryLimit && (
          <p className="text-center text-xs text-muted-foreground">
            {t("championship.entryLimit", { limit: data.entryLimit })}
          </p>
        )}

        {data && data.myPending.length > 0 && (
          <Card className="p-3.5 flex items-center gap-3 border-dashed">
            <img
              src={data.myPending[0].image}
              alt=""
              className="h-11 w-11 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{data.myPending[0].dogName}</p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Hourglass className="h-3 w-3" /> {t("championship.entryPending")}
              </p>
            </div>
          </Card>
        )}

        {entering && (
          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-bold text-sm">{t("championship.enterCta")}</p>
              <button
                type="button"
                aria-label="close"
                onClick={() => setEntering(false)}
                className="rounded-full bg-muted p-1.5 press"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground text-pretty">
              {t("championship.enterFromScan")}
            </p>
            {candidates === undefined ? (
              <div className="flex justify-center py-4">
                <Spinner />
              </div>
            ) : candidates.length === 0 ? (
              <Link to="/scan" className="block">
                <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground press">
                  {t("championship.noScans")}
                </div>
              </Link>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {candidates.map((candidate) => (
                    <button
                      key={candidate.scanId}
                      type="button"
                      onClick={() => setSelectedScan(candidate.scanId)}
                      className={cn(
                        "relative overflow-hidden rounded-xl border-2 press",
                        selectedScan === candidate.scanId ? "border-primary" : "border-transparent",
                      )}
                    >
                      <img src={candidate.image} alt="" className="h-20 w-full object-cover" />
                      {selectedScan === candidate.scanId && (
                        <BadgeCheck className="absolute top-1 end-1 h-5 w-5 text-primary fill-white" />
                      )}
                    </button>
                  ))}
                </div>
                <Input
                  placeholder={t("championship.dogNamePlaceholder")}
                  value={dogName}
                  onChange={(e) => setDogName(e.target.value)}
                />
                {error && <p className="text-xs text-destructive font-medium">{error}</p>}
                <Button
                  className="w-full"
                  disabled={!selectedScan || dogName.trim().length < 2 || busy}
                  onClick={() => void submitEntry()}
                >
                  {busy ? (
                    <Spinner className="border-white border-t-transparent" />
                  ) : (
                    t("championship.submitEntry")
                  )}
                </Button>
              </>
            )}
          </Card>
        )}
      </div>

      {data === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-4 space-y-3.5">
          {data.entries.map((entry, i) => {
            const voted = data.votedEntryId === entry._id;
            return (
              <motion.div
                key={entry._id}
                layout
                transition={{ type: "spring", damping: 26, stiffness: 300 }}
              >
                <Card className={cn("overflow-hidden", voted && "border-primary")}>
                  <div className="relative">
                    <img
                      src={entry.image}
                      alt={entry.dogName}
                      loading="lazy"
                      className="h-44 w-full object-cover"
                    />
                    {i < 3 && (
                      <span className="absolute top-3 start-3 rounded-full bg-white/90 p-2">
                        <Medal className={cn("h-5 w-5", medals[i])} />
                      </span>
                    )}
                    <div className="absolute top-3 end-3 flex gap-1.5">
                      {entry.isFinalist && <Badge tone="amber">{t("championship.finalist")}</Badge>}
                      {voted && <Badge tone="green">{t("championship.yourVote")}</Badge>}
                    </div>
                  </div>
                  <div className="p-4 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold">{entry.dogName}</p>
                      <p className="text-xs text-muted-foreground">
                        {t("championship.by", { breed: entry.breedName, author: entry.authorName })}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={data.isGuest}
                      title={data.isGuest ? t("auth.guestCaveat") : undefined}
                      onClick={() => void vote({ entryId: entry._id }).catch(() => {})}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-4 py-2 font-bold text-sm press disabled:opacity-50",
                        voted ? "bg-primary text-white" : "bg-muted text-foreground",
                      )}
                    >
                      <Heart className={cn("h-4 w-4", voted && "fill-white")} />
                      {entry.votes}
                    </button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
