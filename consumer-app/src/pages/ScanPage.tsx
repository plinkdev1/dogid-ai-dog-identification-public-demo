import { useMutation, useQuery } from "@/mock/dataClient";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BookOpen,
  Camera,
  CheckCircle2,
  CloudOff,
  HeartPulse,
  ImagePlus,
  Info,
  MapPin,
  PawPrint,
  RotateCcw,
  ScanLine,
  Sparkles,
  UserPlus,
  X,
  Crown,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { ConfidenceRing } from "@/components/ConfidenceRing";
import { PageHeader } from "@/components/PageHeader";
import { RarityStars } from "@/components/RarityStars";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useT } from "@/i18n";
import { compressImage } from "@/lib/image";
import { enqueueScan } from "@/lib/scanQueue";
import { preCheckDog } from "@/lib/preClassify";
import { cn, confidenceLabel } from "@/lib/utils";

type Stage = "idle" | "preview" | "analyzing" | "result" | "queued" | "notDog";

export function ScanPage() {
  const t = useT();
  const quota = useQuery(api.scans.quota);
  const [stage, setStage] = useState<Stage>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [healthConsent, setHealthConsent] = useState(false);
  const [scanId, setScanId] = useState<Id<"scans"> | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const me = useQuery(api.profiles.me);
  const generateUploadUrl = useMutation(api.scans.generateUploadUrl);
  const createScan = useMutation(api.scans.create);
  const scan = useQuery(api.scans.get, scanId ? { scanId } : "skip");

  // Default the consent toggle to the user's saved preference.
  useEffect(() => {
    if (me?.profile && stage === "idle") {
      setHealthConsent(me.profile.healthAnalysisDefault);
    }
  }, [me?.profile, stage]);

  // Move to the result stage when analysis lands.
  useEffect(() => {
    if (stage === "analyzing" && scan && scan.status !== "analyzing") {
      setStage("result");
    }
  }, [scan, stage]);

  const pickFile = (picked: File | null) => {
    if (!picked) return;
    setFile(picked);
    setPreviewUrl(URL.createObjectURL(picked));
    setStage("preview");
  };

  const reset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setStage("idle");
    setFile(null);
    setPreviewUrl(null);
    setScanId(null);
    setUploadError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const analyze = async () => {
    if (!file) return;
    setStage("analyzing");
    setUploadError(null);
    let blob: Blob;
    try {
      blob = await compressImage(file);
    } catch {
      setUploadError(t("scan.uploadError"));
      setStage("preview");
      return;
    }
    // Offline (phase #12): queue the photo locally; ScanQueueFlusher uploads
    // it automatically on reconnect.
    if (!navigator.onLine) {
      await enqueueScan(blob, healthConsent);
      setStage("queued");
      return;
    }
    // Optional on-device pre-screen: skip obvious non-dog photos locally.
    // Fail-open — only a confident "notDog" short-circuits; everything else
    // proceeds. (Disabled in this demo.)
    if (quota?.preClassifier?.enabled) {
      const decision = await preCheckDog(blob, quota.preClassifier.minConfidence);
      if (decision === "notDog") {
        setStage("notDog");
        return;
      }
    }
    try {
      const uploadUrl = await generateUploadUrl({});
      const response = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": blob.type || "image/jpeg" },
        body: blob,
      });
      if (!response.ok) throw new Error("Upload failed");
      const { storageId } = (await response.json()) as {
        storageId: Id<"_storage">;
      };
      setScanId(await createScan({ imageId: storageId, healthConsent }));
    } catch {
      if (!navigator.onLine) {
        await enqueueScan(blob, healthConsent);
        setStage("queued");
        return;
      }
      setUploadError(t("scan.uploadError"));
      setStage("preview");
    }
  };

  const result = scan?.status === "complete" ? scan.result : undefined;

  return (
    <div className="flex min-h-full flex-col pb-24">
      <PageHeader title={t("scan.title")} subtitle={t("scan.subtitle")} back={false} />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
      />

      <AnimatePresence mode="wait">
        {/* ------------------------------------------------ idle */}
        {stage === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col items-center px-6 pt-10"
          >
            <button
              type="button"
              onClick={() => {
                if (quota?.guest) return; // guests: the card below explains
                inputRef.current?.click();
              }}
              className="relative h-52 w-52 rounded-full bg-primary-soft flex items-center justify-center press animate-(--animate-pulse-ring)"
              aria-label={t("scan.tapToScan")}
              data-tour="scan-button"
            >
              <div className="h-40 w-40 rounded-full bg-primary flex flex-col items-center justify-center gap-1.5 text-white shadow-(--shadow-float)">
                <Camera className="h-10 w-10" />
                <span className="text-sm font-bold">{t("scan.tapToScan")}</span>
              </div>
              <span className="absolute inset-5 rounded-full border-2 border-dashed border-primary/40" />
            </button>

            {quota && !quota.guest && (
              <p className="mt-4 text-xs font-semibold text-muted-foreground">
                {quota.limit === null
                  ? t("scan.quotaUnlimited")
                  : quota.mode === "lifetime"
                    ? t("scan.quotaLifetime", { used: quota.used, limit: quota.limit })
                    : t("scan.quota", { used: quota.used, limit: quota.limit })}
              </p>
            )}

            {quota?.guest && (
              <Link to="/profile" className="mt-4 w-full">
                <div className="rounded-2xl border border-primary/30 bg-primary-soft/60 p-4 press">
                  <p className="flex items-center gap-1.5 font-bold text-sm">
                    <UserPlus className="h-4 w-4 text-primary" />
                    {t("guest.title")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 text-pretty">
                    {t("guest.desc")}
                  </p>
                  <p className="text-xs font-bold text-primary mt-2">{t("guest.cta")} →</p>
                </div>
              </Link>
            )}

            {quota && !quota.guest && quota.limit !== null && quota.used >= quota.limit && (
              <Link to="/premium" className="mt-3 w-full">
                <div className="rounded-2xl border border-amber-300 bg-amber-soft/70 p-4 press">
                  <p className="flex items-center gap-1.5 font-bold text-sm">
                    <Crown className="h-4 w-4 text-amber-600" />
                    {t("scan.quotaReachedTitle")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("scan.quotaReachedDesc", { limit: quota.limit })}
                  </p>
                </div>
              </Link>
            )}

            {!quota?.guest && (
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => inputRef.current?.click()}
                data-tour="scan-gallery"
              >
                <ImagePlus className="h-4.5 w-4.5" />
                {t("scan.chooseGallery")}
              </Button>
            )}

            <Card className="mt-8 w-full p-4" data-tour="scan-tips">
              <h3 className="font-semibold text-sm mb-2.5">{t("scan.tipsTitle")}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[t("scan.tip1"), t("scan.tip2"), t("scan.tip3")].map((tip) => (
                  <li key={tip} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        )}

        {/* ------------------------------------------------ preview */}
        {stage === "preview" && previewUrl && (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col px-5 pt-4 gap-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-black aspect-[3/4]">
              <img src={previewUrl} alt="Selected dog" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={reset}
                className="absolute top-3 end-3 p-2 rounded-full bg-black/50 text-white press"
                aria-label={t("scan.removePhoto")}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Privacy-gated health analysis opt-in */}
            <button
              type="button"
              onClick={() => {
                if (quota && !quota.isPremium) return; // premium perk
                setHealthConsent(!healthConsent);
              }}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-4 text-start press",
                healthConsent ? "border-primary bg-primary-soft" : "border-border bg-white",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2",
                  healthConsent ? "border-primary bg-primary text-white" : "border-border",
                )}
              >
                {healthConsent && <CheckCircle2 className="h-4 w-4" />}
              </span>
              <span>
                <span className="flex items-center gap-1.5 font-semibold text-sm">
                  <HeartPulse className="h-4 w-4 text-primary" />
                  {t("scan.healthTitle")}
                </span>
                <span className="block text-xs text-muted-foreground mt-1">
                  {t("scan.healthDesc")}
                </span>
                {quota && !quota.isPremium && (
                  <Link
                    to="/premium"
                    className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-soft px-2 py-0.5 text-[11px] font-bold text-amber-700 press"
                  >
                    <Crown className="h-3 w-3" /> {t("scan.healthPremiumHint")}
                  </Link>
                )}
              </span>
            </button>

            {uploadError ? (
              <p className="text-sm font-medium text-destructive">{uploadError}</p>
            ) : null}

            <Button size="lg" className="w-full" onClick={analyze}>
              <ScanLine className="h-5 w-5" />
              {t("scan.identify")}
            </Button>
          </motion.div>
        )}

        {/* ------------------------------------------------ analyzing */}
        {stage === "analyzing" && previewUrl && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col px-5 pt-4"
          >
            <div className="relative rounded-3xl overflow-hidden bg-black aspect-[3/4]">
              <img src={previewUrl} alt="" className="h-full w-full object-cover opacity-80" />
              <motion.div
                className="absolute inset-x-0 h-1 bg-primary/90 glow-primary"
                animate={{ top: ["8%", "88%", "8%"] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 gap-2 bg-gradient-to-t from-black/60 via-transparent">
                <Sparkles className="h-6 w-6 text-white animate-pulse" />
                <p className="text-white font-semibold">{t("scan.analyzing")}</p>
                <p className="text-white/70 text-xs">
                  {healthConsent ? t("scan.analyzingSubHealth") : t("scan.analyzingSub")}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* ------------------------------------------------ queued (offline) */}
        {stage === "queued" && (
          <motion.div
            key="queued"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col px-5 pt-10"
          >
            <Card className="p-6 text-center space-y-3">
              <CloudOff className="h-10 w-10 text-amber-500 mx-auto" />
              <h2 className="font-bold text-lg">{t("scan.queuedTitle")}</h2>
              <p className="text-sm text-muted-foreground text-pretty">{t("scan.queuedDesc")}</p>
              <Button onClick={reset} className="w-full">
                <Camera className="h-4 w-4" /> {t("scan.scanAnother")}
              </Button>
            </Card>
          </motion.div>
        )}

        {/* ------------------------------- not a dog (on-device, no API call) */}
        {stage === "notDog" && (
          <motion.div
            key="notDog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-1 flex-col px-5 pt-10"
          >
            <Card className="p-6 text-center space-y-3">
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt=""
                  className="h-40 w-40 object-cover rounded-2xl mx-auto"
                />
              )}
              <h2 className="font-bold text-lg">{t("scan.noDogTitle")}</h2>
              <p className="text-sm text-muted-foreground text-pretty">{t("scan.noDogDesc")}</p>
              <Button onClick={reset} className="w-full">
                <Camera className="h-4 w-4" /> {t("scan.scanAnotherPhoto")}
              </Button>
            </Card>
          </motion.div>
        )}

        {/* ------------------------------------------------ result */}
        {stage === "result" && scan && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-1 flex-col px-5 pt-4 gap-4"
          >
            {scan.status === "failed" && (
              <Card className="p-6 text-center space-y-3">
                <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto" />
                <h2 className="font-bold text-lg">{t("scan.failedTitle")}</h2>
                <p className="text-sm text-muted-foreground">{scan.error}</p>
                <Button onClick={reset} className="w-full">
                  <RotateCcw className="h-4 w-4" /> {t("scan.tryAgain")}
                </Button>
              </Card>
            )}

            {result && !result.isDog && (
              <Card className="p-6 text-center space-y-3">
                {scan.imageUrl && (
                  <img
                    src={scan.imageUrl}
                    alt=""
                    className="h-40 w-40 object-cover rounded-2xl mx-auto"
                  />
                )}
                <h2 className="font-bold text-lg">{t("scan.noDogTitle")}</h2>
                <p className="text-sm text-muted-foreground text-pretty">
                  {result.notDogReason ?? t("scan.noDogDesc")}
                </p>
                <Button onClick={reset} className="w-full">
                  <Camera className="h-4 w-4" /> {t("scan.scanAnotherPhoto")}
                </Button>
              </Card>
            )}

            {result?.isDog && (
              <>
                {/* Hero */}
                <div className="relative rounded-3xl overflow-hidden aspect-square bg-muted">
                  {scan.imageUrl && (
                    <img
                      src={scan.imageUrl}
                      alt={result.breed.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", delay: 0.15 }}
                      className="flex items-center gap-2 text-white"
                    >
                      <PawPrint className="h-4 w-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">
                        {t("scan.addedToKennel")}
                      </span>
                    </motion.div>
                  </div>
                  {scan.demo && (
                    <Badge tone="violet" className="absolute top-3 start-3">
                      {t("scan.demoResult")}
                    </Badge>
                  )}
                </div>

                {/* Identity */}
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

                {result.breed.secondaryBreeds.length > 0 && (
                  <Card className="p-4">
                    <h3 className="font-semibold text-sm mb-2">{t("scan.couldAlsoBe")}</h3>
                    <div className="space-y-2">
                      {result.breed.secondaryBreeds.map((b) => (
                        <div key={b.name} className="flex items-center gap-3">
                          <div className="flex-1 text-sm">{b.name}</div>
                          <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full bg-primary/60 rounded-full"
                              style={{ width: `${Math.round(b.confidence * 100)}%` }}
                            />
                          </div>
                          <span className="text-xs text-muted-foreground w-8 text-end">
                            {Math.round(b.confidence * 100)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Physical specs */}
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
                  {result.physical.colors.length > 0 && (
                    <div className="flex gap-1.5 mt-3 flex-wrap">
                      {result.physical.colors.map((color) => (
                        <Badge key={color} tone="neutral">
                          {color}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>

                {/* Temperament */}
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

                {/* Care tips */}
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

                {/* Health (consent-gated) */}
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
                    {result.health.recommendations.length > 0 && (
                      <ul className="space-y-1.5">
                        {result.health.recommendations.map((rec) => (
                          <li key={rec} className="text-sm text-muted-foreground flex gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    )}
                    <p className="flex gap-1.5 text-[11px] text-muted-foreground mt-3 items-start">
                      <Info className="h-3.5 w-3.5 shrink-0 mt-px" />
                      {t("scan.healthDisclaimer")}
                    </p>
                  </Card>
                )}

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <Link to={`/breeds/${result.breed.breedId}`}>
                    <Button variant="outline" className="w-full">
                      <BookOpen className="h-4 w-4" /> {t("scan.breedInfo")}
                    </Button>
                  </Link>
                  <Button onClick={reset}>
                    <Camera className="h-4 w-4" /> {t("scan.scanAnother")}
                  </Button>
                </div>
                <Link
                  to="/places"
                  className="flex items-center justify-center gap-1.5 text-sm font-semibold text-primary py-1 press"
                >
                  <MapPin className="h-4 w-4" /> {t("scan.findPlaces")}
                </Link>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
