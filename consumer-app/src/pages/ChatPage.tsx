import { useMutation, useQuery } from "@/mock/dataClient";
import { MessageCirclePlus, Stethoscope, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT, type TKey } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { timeAgo } from "@/lib/utils";

const starters: TKey[] = ["chat.starter1", "chat.starter2", "chat.starter3", "chat.starter4"];

export function ChatPage() {
  const t = useT();
  const conversations = useQuery(api.chat.listConversations);
  const send = useMutation(api.chat.send);
  const removeConversation = useMutation(api.chat.removeConversation);
  const navigate = useNavigate();
  const [starting, setStarting] = useState(false);

  const startWith = async (content: string) => {
    if (starting) return;
    setStarting(true);
    try {
      const conversationId = await send({ content });
      navigate(`/chat/${conversationId}`);
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="pb-24">
      <PageHeader
        title={t("chat.title")}
        subtitle={`${BRANDING.assistant.name} — ${BRANDING.assistant.title}`}
        back={false}
      />

      {/* Quick starters */}
      <div className="px-5 pt-4">
        <Card className="p-4 bg-primary-soft/60 border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center">
              <Stethoscope className="h-4.5 w-4.5 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">
                {t("chat.askAnything", { assistant: BRANDING.assistant.name })}
              </p>
              <p className="text-xs text-muted-foreground">{t("chat.topics")}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {starters.map((starter) => (
              <button
                key={starter}
                type="button"
                disabled={starting}
                onClick={() => void startWith(t(starter))}
                className="rounded-full bg-white border border-border px-3 py-1.5 text-xs font-medium press disabled:opacity-50"
              >
                {t(starter)}
              </button>
            ))}
          </div>
        </Card>
      </div>

      {conversations === undefined ? (
        <FullScreenLoader />
      ) : conversations.length === 0 ? (
        <EmptyState
          icon={MessageCirclePlus}
          title={t("chat.emptyTitle")}
          description={t("chat.emptyDesc")}
          action={
            <Button
              onClick={() => void startWith(t("chat.hi", { assistant: BRANDING.assistant.name }))}
              disabled={starting}
            >
              <MessageCirclePlus className="h-4 w-4" /> {t("chat.newConversation")}
            </Button>
          }
        />
      ) : (
        <div className="px-5 pt-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">{t("chat.conversations")}</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => void startWith(t("chat.hi", { assistant: BRANDING.assistant.name }))}
              disabled={starting}
            >
              <MessageCirclePlus className="h-4 w-4" /> {t("common.new")}
            </Button>
          </div>
          {conversations.map((conversation) => (
            <Card key={conversation._id} className="flex items-center press">
              <Link to={`/chat/${conversation._id}`} className="flex-1 min-w-0 p-4">
                <p className="font-semibold text-sm truncate">{conversation.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {timeAgo(conversation.lastMessageAt, t)}
                </p>
              </Link>
              <button
                type="button"
                onClick={() =>
                  void removeConversation({
                    conversationId: conversation._id as Id<"conversations">,
                  })
                }
                className="p-3 me-1 text-muted-foreground/60 hover:text-destructive press"
                aria-label={t("chat.delete")}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
