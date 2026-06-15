import { useMutation, useQuery } from "@/mock/dataClient";
import { AlertTriangle, Ban, ImagePlus, Lock, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useParams } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT, type TKey } from "@/i18n";
import { cn } from "@/lib/utils";
import { attachmentError, uploadImage } from "@/lib/upload";

/** Abuse-report categories (mirrors the server's report reasons). */
const REPORT_REASONS = [
  "spam",
  "harassment",
  "scam",
  "inappropriate",
  "offplatform",
  "other",
] as const;

/**
 * Booking detail + the Uber-style direct chat with the provider. The chat
 * unlocks when the provider accepts (pre-payments proxy for "paid"),
 * closes when the booking ends, and re-opens while a dispute is active.
 * Staff can read the full transcript for dispute resolution.
 */
export function BookingChatPage() {
  const t = useT();
  const { bookingId } = useParams();
  const id = bookingId as Id<"bookings">;
  const thread = useQuery(api.bookingChat.thread, { bookingId: id });
  const send = useMutation(api.bookingChat.send);
  const getUploadUrl = useMutation(api.bookingChat.generateUploadUrl);
  const fileInput = useRef<HTMLInputElement>(null);
  const openDispute = useMutation(api.disputes.open);
  const report = useMutation(api.safety.report);
  const blockCounterparty = useMutation(api.safety.blockCounterparty);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [disputing, setDisputing] = useState(false);
  const [reason, setReason] = useState("");
  const [disputeError, setDisputeError] = useState<string | null>(null);
  // Safety (phase #6): report a tapped message / block the other party.
  const [reportTarget, setReportTarget] = useState<{ messageId?: string; body?: string } | null>(
    null,
  );
  const [reportReason, setReportReason] = useState<(typeof REPORT_REASONS)[number]>("harassment");
  const [reportNote, setReportNote] = useState("");
  const [reportDone, setReportDone] = useState(false);

  if (thread === undefined) {
    return (
      <div>
        <PageHeader title={t("bookings.title")} />
        <FullScreenLoader />
      </div>
    );
  }
  if (thread === null) {
    return (
      <div>
        <PageHeader title={t("bookings.title")} />
        <p className="text-center text-muted-foreground py-16">{t("bookings.empty")}</p>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    try {
      await send({ bookingId: id, body });
      setBody("");
    } finally {
      setBusy(false);
    }
  };

  // Pick an image → upload to storage → send as an attachment.
  const onPickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const err = attachmentError(file);
    if (err === "size") return window.alert(t("chat.imageTooLarge"));
    if (err === "type") return;
    setBusy(true);
    try {
      const url = await getUploadUrl({ bookingId: id });
      const storageId = await uploadImage(file, url);
      await send({ bookingId: id, body: "", attachmentId: storageId as Id<"_storage"> });
    } finally {
      setBusy(false);
    }
  };

  const submitDispute = async (e: React.FormEvent) => {
    e.preventDefault();
    setDisputeError(null);
    try {
      await openDispute({ bookingId: id, reason });
      setDisputing(false);
      setReason("");
    } catch (err) {
      setDisputeError(
        err instanceof Error
          ? err.message.replace(/^.*Uncaught Error:\s*/s, "").split("\n")[0]
          : String(err),
      );
    }
  };

  const disputeActive =
    thread.dispute &&
    (thread.dispute.status === "open" || thread.dispute.status === "under_review");

  const submitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    await report({
      bookingId: id,
      messageId: reportTarget?.messageId,
      reason: reportReason,
      note: reportNote.trim() || undefined,
    });
    setReportNote("");
    setReportDone(true);
  };

  const toggleBlock = async () => {
    if (!thread.iBlocked && !window.confirm(t("safety.blockConfirm"))) return;
    await blockCounterparty({ bookingId: id, blocked: !thread.iBlocked });
  };

  return (
    <div className="flex min-h-full flex-col pb-6">
      <PageHeader
        title={thread.providerName}
        subtitle={`${thread.itemTitle} · ${thread.dateText}`}
        action={
          !thread.dispute && thread.status !== "requested" ? (
            <Button
              size="sm"
              variant="outline"
              className="text-destructive border-destructive/30"
              onClick={() => setDisputing(true)}
            >
              <AlertTriangle className="h-4 w-4" /> {t("bookings.dispute")}
            </Button>
          ) : undefined
        }
      />

      <div className="px-5 pt-2 flex gap-1.5 flex-wrap">
        <Badge tone="violet">{t(`bookings.status.${thread.status}` as TKey)}</Badge>
        {thread.dispute && (
          <Badge tone={disputeActive ? "amber" : "green"}>
            {disputeActive ? t("bookings.disputeOpen") : t("bookings.disputeResolved")}
          </Badge>
        )}
      </div>

      <div className="flex-1 space-y-3 px-5 pt-4">
        {thread.chat === "locked" ? (
          <p className="flex items-center justify-center gap-2 rounded-2xl bg-muted/60 p-5 text-sm text-muted-foreground text-center">
            <Lock className="h-4 w-4 shrink-0" /> {t("bookings.chatLocked")}
          </p>
        ) : (
          thread.messages.map((message) => {
            const mine = thread.viewerIsProvider === message.fromProvider;
            if (message.hidden) {
              return (
                <div
                  key={message._id}
                  className={cn("flex", mine ? "justify-end" : "justify-start")}
                >
                  <div className="max-w-[85%] rounded-2xl bg-muted/60 px-4 py-2.5 text-sm italic text-muted-foreground">
                    {t("safety.messageRemoved")}
                  </div>
                </div>
              );
            }
            const bubble = (
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap text-start",
                  mine ? "bg-primary text-white rounded-ee-md" : "bg-muted rounded-es-md",
                )}
              >
                {message.attachmentUrl && (
                  <a href={message.attachmentUrl} target="_blank" rel="noreferrer">
                    <img
                      src={message.attachmentUrl}
                      alt={t("chat.attachPhoto")}
                      className={cn("max-h-60 rounded-lg", message.body && "mb-1.5")}
                    />
                  </a>
                )}
                {message.body}
              </div>
            );
            return (
              <div key={message._id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                {mine ? (
                  bubble
                ) : (
                  // Tap an incoming message to report it (phase #6).
                  <button
                    type="button"
                    className="press"
                    onClick={() => {
                      setReportDone(false);
                      setReportReason("harassment");
                      setReportTarget({ messageId: message._id, body: message.body });
                    }}
                    aria-label={t("safety.report")}
                  >
                    {bubble}
                  </button>
                )}
              </div>
            );
          })
        )}
        {thread.chat === "readonly" && !thread.blocked && (
          <p className="text-center text-[12px] text-muted-foreground pt-2">
            {t("bookings.chatEnded")}
          </p>
        )}
        {thread.chat !== "locked" && thread.messages.length > 0 && !thread.blocked && (
          <p className="text-center text-[11px] text-muted-foreground/70 pt-1">
            {t("safety.tapHint")}
          </p>
        )}
      </div>

      {thread.blocked ? (
        <div className="px-5 pt-4">
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-muted/60 p-4 text-center">
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Ban className="h-4 w-4 shrink-0" /> {t("safety.blocked")}
            </p>
            {thread.iBlocked && (
              <Button size="sm" variant="outline" onClick={() => void toggleBlock()}>
                {t("safety.unblock")}
              </Button>
            )}
          </div>
        </div>
      ) : (
        thread.chat === "open" && (
          <>
            <form onSubmit={submit} className="flex items-center gap-2 px-5 pt-4">
              <input ref={fileInput} type="file" accept="image/*" hidden onChange={onPickImage} />
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                disabled={busy}
                aria-label={t("chat.attachPhoto")}
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-input text-muted-foreground press disabled:opacity-50"
              >
                <ImagePlus className="h-5 w-5" />
              </button>
              <input
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={t("support.reply")}
                className="h-12 flex-1 rounded-full border border-input bg-white px-4 text-[15px] focus:outline-2 focus:outline-ring/60"
              />
              <Button size="lg" className="h-12 w-12 rounded-full p-0" disabled={busy}>
                <Send className="h-5 w-5" />
              </Button>
            </form>
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => void toggleBlock()}
                className="text-[11px] font-medium text-muted-foreground/70 underline-offset-2 hover:underline press"
              >
                {t("safety.block")}
              </button>
            </div>
          </>
        )
      )}

      {/* Report sheet (phase #6) */}
      <Sheet
        open={reportTarget !== null}
        onClose={() => setReportTarget(null)}
        title={reportTarget?.messageId ? t("safety.report") : t("safety.reportConversation")}
      >
        {reportDone ? (
          <p className="rounded-xl bg-primary-soft p-4 text-sm font-semibold text-primary-strong">
            ✓ {t("safety.reported")}
          </p>
        ) : (
          <form onSubmit={submitReport} className="space-y-4 pt-2">
            {reportTarget?.body && (
              <p className="rounded-xl bg-muted/60 p-3 text-xs text-muted-foreground line-clamp-3">
                "{reportTarget.body}"
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {REPORT_REASONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setReportReason(r)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-bold press border",
                    reportReason === r
                      ? "border-primary bg-primary text-white"
                      : "border-border text-muted-foreground",
                  )}
                >
                  {t(`safety.reason.${r}` as TKey)}
                </button>
              ))}
            </div>
            <Field label={t("safety.noteLabel")}>
              <Textarea
                rows={3}
                maxLength={1000}
                value={reportNote}
                onChange={(e) => setReportNote(e.target.value)}
              />
            </Field>
            <Button size="lg" className="w-full">
              {t("safety.reportCta")}
            </Button>
          </form>
        )}
      </Sheet>

      <Sheet open={disputing} onClose={() => setDisputing(false)} title={t("bookings.dispute")}>
        <form onSubmit={submitDispute} className="space-y-4 pt-2">
          <Field label={t("support.message")}>
            <Textarea
              required
              minLength={10}
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </Field>
          {disputeError && <p className="text-sm font-medium text-destructive">{disputeError}</p>}
          <Button size="lg" className="w-full">
            {t("support.send")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
