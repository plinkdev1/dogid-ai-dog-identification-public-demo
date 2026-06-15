import { useMutation, useQuery } from "@/mock/dataClient";
import { CalendarDays, MapPin, Ticket, Users } from "lucide-react";
import { api } from "@/generated/api";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT } from "@/i18n";

export function EventsPage() {
  const t = useT();
  const events = useQuery(api.community.events);
  const rsvp = useMutation(api.community.rsvp);

  return (
    <div className="pb-10">
      <PageHeader title={t("events.title")} subtitle={t("events.subtitle")} />

      {events === undefined ? (
        <FullScreenLoader />
      ) : (
        <div className="px-5 pt-4 space-y-3.5">
          {events.map((event) => {
            const date = new Date(event.date);
            return (
              <Card key={event._id} className="flex overflow-hidden">
                <div className="w-20 shrink-0 bg-primary-soft flex flex-col items-center justify-center py-4">
                  <span className="text-2xl font-extrabold text-primary leading-none">
                    {date.getDate()}
                  </span>
                  <span className="text-xs font-bold text-primary/70 uppercase mt-1">
                    {date.toLocaleDateString(undefined, { month: "short" })}
                  </span>
                </div>
                <div className="p-3.5 flex-1 min-w-0">
                  <Badge tone="violet" className="mb-1.5">
                    {event.category}
                  </Badge>
                  <p className="font-bold text-sm leading-snug">{event.title}</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {event.venue}, {event.city}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between mt-2.5">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
                      <Users className="h-3.5 w-3.5" />
                      {t("events.going", { count: event.rsvpCount })}
                      {event.ticketsEnabled && event.spotsLeft !== null && !event.soldOut && (
                        <> · {t("events.spotsLeft", { count: event.spotsLeft })}</>
                      )}
                    </span>
                    {event.ticketsEnabled ? (
                      event.myCode ? (
                        <Badge tone="green">
                          <Ticket className="h-3 w-3" />{" "}
                          {t("events.ticketCode", { code: event.myCode })}
                        </Badge>
                      ) : event.soldOut ? (
                        <Badge tone="neutral">{t("events.soldOut")}</Badge>
                      ) : (
                        <Button size="sm" onClick={() => void rsvp({ eventId: event._id, qty: 1 })}>
                          <Ticket className="h-3.5 w-3.5" />
                          {event.ticketPrice
                            ? `${t("events.tickets")} · ${event.ticketPrice}`
                            : t("events.tickets")}
                        </Button>
                      )
                    ) : (
                      <Button
                        size="sm"
                        variant={event.rsvped ? "secondary" : "outline"}
                        onClick={() => void rsvp({ eventId: event._id })}
                      >
                        {event.rsvped ? t("events.rsvped") : t("events.rsvp")}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
          <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-1">
            <CalendarDays className="h-3.5 w-3.5" /> {t("events.sampleNote")}
          </p>
        </div>
      )}
    </div>
  );
}
