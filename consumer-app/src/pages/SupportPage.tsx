import { useMutation, useQuery } from "@/mock/dataClient";
import { LifeBuoy, Plus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "@/generated/api";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT, type TKey } from "@/i18n";
import { timeAgo } from "@/lib/utils";

const STATUS_TONE: Record<string, "neutral" | "green" | "amber" | "violet"> = {
  open: "amber",
  pending: "violet",
  resolved: "green",
  closed: "neutral",
};

/** Support tickets — realtime threads with the operator's staff (admin Inbox). */
export function SupportPage() {
  const t = useT();
  const navigate = useNavigate();
  const tickets = useQuery(api.support.myTickets);
  const create = useMutation(api.support.create);
  const [creating, setCreating] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const ticketId = await create({ subject, body });
      setCreating(false);
      setSubject("");
      setBody("");
      navigate(`/support/${ticketId}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="pb-10">
      <PageHeader
        title={t("support.title")}
        subtitle={t("support.subtitle")}
        action={
          <Button size="sm" onClick={() => setCreating(true)}>
            <Plus className="h-4 w-4" /> {t("support.new")}
          </Button>
        }
      />
      {tickets === undefined ? (
        <FullScreenLoader />
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={LifeBuoy}
          title={t("support.title")}
          description={t("support.empty")}
          action={
            <Button onClick={() => setCreating(true)}>
              <Plus className="h-4 w-4" /> {t("support.new")}
            </Button>
          }
        />
      ) : (
        <div className="px-5 pt-4 space-y-2.5">
          {tickets.map((ticket) => (
            <Link key={ticket._id} to={`/support/${ticket._id}`}>
              <Card className="p-4 press mb-2.5 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">
                    {ticket.awaitingMe && (
                      <span className="me-1.5 inline-block h-2 w-2 rounded-full bg-primary" />
                    )}
                    {ticket.subject}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {timeAgo(ticket.lastMessageAt, t)}
                  </p>
                </div>
                <Badge tone={STATUS_TONE[ticket.status] ?? "neutral"}>
                  {t(`support.status.${ticket.status}` as TKey)}
                </Badge>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <Sheet open={creating} onClose={() => setCreating(false)} title={t("support.new")}>
        <form onSubmit={submit} className="space-y-4 pt-2">
          <Field label={t("support.subject")}>
            <Input
              required
              minLength={3}
              maxLength={120}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </Field>
          <Field label={t("support.message")}>
            <Textarea required rows={4} value={body} onChange={(e) => setBody(e.target.value)} />
          </Field>
          <Button size="lg" className="w-full" disabled={busy}>
            {t("support.send")}
          </Button>
        </form>
      </Sheet>
    </div>
  );
}
