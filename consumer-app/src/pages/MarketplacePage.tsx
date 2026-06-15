import { useMutation, useQuery } from "@/mock/dataClient";
import { CalendarPlus, Navigation, Star, Tag, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { BannerCarousel } from "@/components/BannerCarousel";
import { DirectionsButton } from "@/components/DirectionsButton";
import { PageHeader } from "@/components/PageHeader";
import { Badge, ChipRow } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";

/** Local "YYYY-MM-DD" (provider-local wall clock; matches scheduling.ts). */
function localYmd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function MarketplacePage() {
  const { t, locale } = useI18n();
  const items = useQuery(api.community.marketplace);
  // Categories are operator-extensible (admin dashboard → Categories).
  const dbCategories = useQuery(api.community.categories);
  const book = useMutation(api.bookings.create);
  const [category, setCategory] = useState("all");
  const [bookingItem, setBookingItem] = useState<{ _id: string; title: string } | null>(null);
  const [reviewsFor, setReviewsFor] = useState<{ id: Id<"marketplace">; title: string } | null>(
    null,
  );
  const reviews = useQuery(api.reviews.forItem, reviewsFor ? { itemId: reviewsFor.id } : "skip");
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  // Scheduling: the picked day + slot. Slots come from the provider's
  // availability windows; when a provider has none, the query reports
  // schedulingEnabled:false and we fall back to free text.
  const [slotDate, setSlotDate] = useState("");
  const [slotStart, setSlotStart] = useState<number | null>(null);
  const slots = useQuery(
    api.scheduling.availableSlots,
    bookingItem && slotDate
      ? { itemId: bookingItem._id as Id<"marketplace">, date: slotDate }
      : "skip",
  );

  // Next 14 days as selectable chips (localized labels).
  const dateOptions = useMemo(() => {
    const out: { value: string; label: string }[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      out.push({
        value: localYmd(d),
        label: d.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" }),
      });
    }
    return out;
  }, [locale]);
  const todayYmd = dateOptions[0]?.value;
  // Hide slots already in the past when the selected day is today.
  const visibleSlots = useMemo(() => {
    const all = slots?.slots ?? [];
    if (slotDate !== todayYmd) return all;
    const nowMin = new Date().getHours() * 60 + new Date().getMinutes();
    return all.filter((s) => s.startMinute > nowMin);
  }, [slots, slotDate, todayYmd]);

  const openBooking = (item: { _id: string; title: string }) => {
    setSent(false);
    setWhen("");
    setNote("");
    setSlotStart(null);
    setSlotDate(todayYmd ?? localYmd(new Date()));
    setBookingItem(item);
  };

  const categories = useMemo(
    () => ["all", ...(dbCategories ?? []).map((c) => c.slug)],
    [dbCategories],
  );
  const categoryLabels = useMemo(() => {
    const labels: Record<string, string> = { all: t("marketplace.cat.all") };
    for (const c of dbCategories ?? []) labels[c.slug] = c.label;
    return labels;
  }, [dbCategories, t]);

  const filtered = useMemo(
    () => items?.filter((i) => category === "all" || i.category === category) ?? [],
    [items, category],
  );

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingItem) return;
    setBusy(true);
    try {
      if (slots?.schedulingEnabled) {
        if (slotStart === null) return;
        await book({
          itemId: bookingItem._id as never,
          slotDate,
          slotStartMinute: slotStart,
          note: note || undefined,
        });
      } else {
        await book({
          itemId: bookingItem._id as never,
          dateText: when,
          note: note || undefined,
        });
      }
      setSent(true);
      setWhen("");
      setNote("");
      setSlotStart(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pb-10">
      <PageHeader title={t("marketplace.title")} subtitle={t("marketplace.subtitle")} />

      {/* Featured-partner slots — provider ads, operator-managed (docs/ADS.md) */}
      <div className="px-5 pt-3">
        <BannerCarousel placement="marketplace" />
      </div>

      <div className="pt-3">
        <ChipRow
          options={categories}
          value={category}
          onChange={setCategory}
          labels={categoryLabels}
        />
      </div>

      {items === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-3 grid grid-cols-2 gap-3">
          {filtered.map((item) => (
            <Card key={item._id} className="overflow-hidden flex flex-col">
              <div className="relative">
                <img src={item.image} alt="" loading="lazy" className="h-28 w-full object-cover" />
                {item.badge && (
                  <Badge tone="amber" className="absolute top-2 start-2">
                    {item.badge}
                  </Badge>
                )}
              </div>
              <div className="p-3 flex flex-col flex-1">
                <p className="font-bold text-[13px] leading-snug line-clamp-2">{item.title}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{item.vendor}</p>
                <button
                  type="button"
                  className="flex items-center gap-1 mt-1 text-xs font-semibold press w-fit disabled:opacity-100"
                  disabled={!item.reviewCount}
                  onClick={() =>
                    setReviewsFor({ id: item._id as Id<"marketplace">, title: item.title })
                  }
                >
                  <Star className="h-3.5 w-3.5 fill-amber text-amber" />
                  {item.rating}
                  {item.reviewCount > 0 && (
                    <span className="text-muted-foreground font-medium underline underline-offset-2">
                      ({item.reviewCount})
                    </span>
                  )}
                </button>
                {item.fastResponder && (
                  <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-bold text-primary-strong">
                    <Zap className="h-3 w-3" /> {t("market.fastResponder")}
                  </span>
                )}
                {item.address && (
                  <DirectionsButton
                    query={`${item.vendor} ${item.address} ${item.city ?? ""}`}
                  >
                    <button
                      type="button"
                      className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-sky-soft px-2 py-0.5 text-[10px] font-bold text-sky-700 press"
                    >
                      <Navigation className="h-3 w-3" /> {t("places.directions")}
                    </button>
                  </DirectionsButton>
                )}
                {item.promo && (
                  <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-violet-soft px-2 py-0.5 text-[10px] font-bold text-violet-700">
                    <Tag className="h-3 w-3" /> {item.promo.code} · -{item.promo.percentOff}%
                  </span>
                )}
                <div className="flex items-center justify-between mt-auto pt-2.5">
                  <span className="font-extrabold text-sm">{item.price}</span>
                  {item.bookable ? (
                    <Button
                      size="sm"
                      onClick={() => openBooking({ _id: item._id, title: item.title })}
                    >
                      <CalendarPlus className="h-3.5 w-3.5" /> {t("market.book")}
                    </Button>
                  ) : (
                    <Button size="sm" variant="secondary">
                      {t("common.view")}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <p className="text-center text-[11px] text-muted-foreground px-8 pt-4 text-pretty">
        {t("marketplace.sampleNote")}
      </p>

      <Sheet
        open={bookingItem !== null}
        onClose={() => setBookingItem(null)}
        title={t("market.bookTitle")}
      >
        {sent ? (
          <p className="rounded-xl bg-primary-soft p-4 text-sm font-semibold text-primary-strong">
            ✓ {t("market.bookSent")}
          </p>
        ) : (
          <form onSubmit={submitBooking} className="space-y-4 pt-2">
            <p className="text-sm font-bold">{bookingItem?.title}</p>

            {slots === undefined ? (
              <div className="py-6 text-center text-sm text-muted-foreground">…</div>
            ) : slots.schedulingEnabled ? (
              <>
                {/* Day picker (next 14 days) */}
                <div>
                  <p className="mb-1.5 text-xs font-semibold text-muted-foreground">
                    {t("market.bookPickDay")}
                  </p>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {dateOptions.map((d) => (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => {
                          setSlotDate(d.value);
                          setSlotStart(null);
                        }}
                        className={cn(
                          "shrink-0 rounded-xl border px-3 py-2 text-xs font-bold press",
                          slotDate === d.value
                            ? "border-primary bg-primary text-white"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Slot grid */}
                {visibleSlots.length === 0 ? (
                  <p className="rounded-xl bg-muted/60 p-3 text-xs text-muted-foreground">
                    {t("market.bookNoSlots")}
                  </p>
                ) : (
                  <div>
                    <p className="mb-1.5 text-xs font-semibold text-muted-foreground">
                      {t("market.bookPickTime")}
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {visibleSlots.map((s) => (
                        <button
                          key={s.startMinute}
                          type="button"
                          onClick={() => setSlotStart(s.startMinute)}
                          className={cn(
                            "rounded-xl border py-2 text-sm font-bold press",
                            slotStart === s.startMinute
                              ? "border-primary bg-primary text-white"
                              : "border-border",
                          )}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <Field label={t("market.bookWhen")}>
                <Input
                  required
                  value={when}
                  onChange={(e) => setWhen(e.target.value)}
                  placeholder={t("market.bookWhenPlaceholder")}
                />
              </Field>
            )}

            <Field label={t("market.bookNote")}>
              <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
            </Field>
            <Button
              size="lg"
              className="w-full"
              disabled={
                busy ||
                (slots?.schedulingEnabled === true && slotStart === null) ||
                (slots?.schedulingEnabled === false && !when.trim())
              }
            >
              {t("market.bookSend")}
            </Button>
          </form>
        )}
      </Sheet>

      {/* Live customer reviews (api.reviews.forItem — completed bookings only) */}
      <Sheet
        open={reviewsFor !== null}
        onClose={() => setReviewsFor(null)}
        title={t("reviews.listTitle")}
      >
        <p className="text-sm font-bold mb-3">{reviewsFor?.title}</p>
        {reviews === undefined ? (
          <div className="py-6 text-center text-sm text-muted-foreground">…</div>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("reviews.empty")}</p>
        ) : (
          <div className="space-y-3 max-h-[50vh] overflow-y-auto pb-2">
            {reviews.map((review) => (
              <div key={review._id} className="rounded-xl bg-muted/60 p-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={
                          n <= review.rating
                            ? "h-3.5 w-3.5 fill-amber text-amber"
                            : "h-3.5 w-3.5 text-muted-foreground/30"
                        }
                      />
                    ))}
                  </span>
                  <span className="text-[11px] text-muted-foreground font-medium">
                    {review.author}
                  </span>
                </div>
                {review.text && <p className="text-xs mt-1.5 leading-relaxed">{review.text}</p>}
              </div>
            ))}
          </div>
        )}
      </Sheet>
    </div>
  );
}
