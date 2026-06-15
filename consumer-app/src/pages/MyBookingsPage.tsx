import { useMutation, useQuery } from "@/mock/dataClient";
import { CalendarDays, Star } from "lucide-react";
import { useState } from "react";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Textarea } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { Link } from "react-router";
import { useT, type TKey } from "@/i18n";
import { cn, formatDate } from "@/lib/utils";

const STATUS_TONE: Record<string, "neutral" | "green" | "amber" | "violet"> = {
  requested: "amber",
  accepted: "green",
  declined: "neutral",
  completed: "violet",
  cancelled: "neutral",
};

/** Service requests sent to providers — the user side of the booking loop. */
export function MyBookingsPage() {
  const t = useT();
  const bookings = useQuery(api.bookings.listMine);
  const reviewed = useQuery(api.reviews.myReviewedBookings);
  const cancel = useMutation(api.bookings.cancel);
  const submitReview = useMutation(api.reviews.submit);

  // Review sheet (completed bookings only — enforced server-side).
  const [reviewing, setReviewing] = useState<{ id: Id<"bookings">; title: string } | null>(null);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [thanks, setThanks] = useState(false);

  const sendReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewing) return;
    setBusy(true);
    try {
      await submitReview({
        bookingId: reviewing.id,
        rating: stars,
        text: text.trim() || undefined,
      });
      setThanks(true);
      setText("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pb-10">
      <PageHeader title={t("bookings.title")} subtitle={t("bookings.subtitle")} />
      {bookings === undefined ? (
        <FullScreenLoader />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title={t("bookings.title")}
          description={t("bookings.empty")}
        />
      ) : (
        <div className="px-5 pt-4 space-y-2.5">
          {bookings.map((booking) => (
            <Card key={booking._id} className="p-4">
              <Link to={`/bookings/${booking._id}`} className="block press">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-sm">{booking.itemTitle}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {booking.providerName} · {booking.dateText}
                    </p>
                    {booking.note && (
                      <p className="text-xs text-muted-foreground mt-1 italic">"{booking.note}"</p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge tone={STATUS_TONE[booking.status] ?? "neutral"}>
                      {t(`bookings.status.${booking.status}` as TKey)}
                    </Badge>
                    {booking.disputeStatus && (
                      <Badge
                        tone={
                          booking.disputeStatus === "open" ||
                          booking.disputeStatus === "under_review"
                            ? "amber"
                            : "green"
                        }
                      >
                        {booking.disputeStatus === "open" ||
                        booking.disputeStatus === "under_review"
                          ? t("bookings.disputeOpen")
                          : t("bookings.disputeResolved")}
                      </Badge>
                    )}
                  </div>
                </div>
              </Link>
              <div className="flex items-center justify-between mt-2.5">
                <span className="text-[11px] text-muted-foreground">
                  {formatDate(booking.createdAt)}
                </span>
                {(booking.status === "requested" || booking.status === "accepted") && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="text-destructive border-destructive/30"
                    onClick={() => void cancel({ bookingId: booking._id })}
                  >
                    {t("bookings.cancel")}
                  </Button>
                )}
                {booking.status === "completed" &&
                  (reviewed?.includes(booking._id) ? (
                    <Badge tone="green">{t("reviews.rated")}</Badge>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setThanks(false);
                        setStars(5);
                        setReviewing({ id: booking._id, title: booking.itemTitle });
                      }}
                    >
                      <Star className="h-3.5 w-3.5" /> {t("reviews.rate")}
                    </Button>
                  ))}
              </div>
            </Card>
          ))}
        </div>
      )}

      <Sheet
        open={reviewing !== null}
        onClose={() => setReviewing(null)}
        title={t("reviews.title")}
      >
        {thanks ? (
          <p className="rounded-xl bg-primary-soft p-4 text-sm font-semibold text-primary-strong">
            ✓ {t("reviews.thanks")}
          </p>
        ) : (
          <form onSubmit={sendReview} className="space-y-4 pt-2">
            <p className="text-sm font-bold">{reviewing?.title}</p>
            <div className="flex items-center justify-center gap-2 py-1" role="radiogroup">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={stars === n}
                  aria-label={`${n}/5`}
                  className="press"
                  onClick={() => setStars(n)}
                >
                  <Star
                    className={cn(
                      "h-8 w-8",
                      n <= stars ? "fill-amber text-amber" : "text-muted-foreground/30",
                    )}
                  />
                </button>
              ))}
            </div>
            <Field label={t("reviews.commentLabel")}>
              <Textarea
                rows={3}
                maxLength={600}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </Field>
            <Button size="lg" className="w-full" disabled={busy}>
              {t("reviews.submit")}
            </Button>
          </form>
        )}
      </Sheet>
    </div>
  );
}
