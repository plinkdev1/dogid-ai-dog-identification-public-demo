import { useMutation, useQuery } from "@/mock/dataClient";
import { motion } from "framer-motion";
import { ArrowUp, Stethoscope } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { useT } from "@/i18n";
import { BRANDING } from "@/lib/branding";
import { cn } from "@/lib/utils";

export function ChatThreadPage() {
  const t = useT();
  const { conversationId } = useParams();
  const id = conversationId as Id<"conversations">;
  const messages = useQuery(api.chat.listMessages, { conversationId: id });
  const send = useMutation(api.chat.send);
  const quota = useQuery(api.chat.quota);
  const quotaReached = Boolean(quota && quota.limit !== null && quota.used >= quota.limit);
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages?.length, messages?.at(-1)?.pending]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = draft.trim();
    if (!content) return;
    setDraft("");
    await send({ conversationId: id, content });
  };

  const waiting = messages?.some((m) => m.pending) ?? false;

  return (
    <div className="flex flex-col min-h-full">
      <PageHeader
        title={BRANDING.assistant.name}
        subtitle={t("chat.notARealVet", { title: BRANDING.assistant.title })}
      />

      <div className="flex-1 px-4 py-4 space-y-3">
        {messages?.map((message) =>
          message.role === "user" ? (
            <motion.div
              key={message._id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end"
            >
              <div className="max-w-[80%] rounded-2xl rounded-ee-md bg-primary text-white px-4 py-2.5 text-[15px] whitespace-pre-wrap">
                {message.content}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={message._id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2.5 items-end"
            >
              <div className="h-8 w-8 rounded-full bg-primary-soft flex items-center justify-center shrink-0">
                <Stethoscope className="h-4 w-4 text-primary" />
              </div>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl rounded-es-md bg-white border border-border/70 px-4 py-2.5 text-[15px] whitespace-pre-wrap shadow-(--shadow-card)",
                )}
              >
                {message.pending ? (
                  <span className="flex gap-1 py-1.5 px-1" aria-label="…">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-muted-foreground/50"
                        animate={{ y: [0, -4, 0] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: i * 0.15,
                        }}
                      />
                    ))}
                  </span>
                ) : (
                  <>
                    {message.content}
                    {message.demo && (
                      <Badge tone="violet" className="mt-2 block w-fit">
                        {t("chat.demoReply")}
                      </Badge>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          ),
        )}
        <div ref={bottomRef} />
      </div>

      {quota?.guest ? (
        <Link
          to="/profile"
          className="mx-4 mb-3 block rounded-xl border border-primary/30 bg-primary-soft/60 px-3 py-2.5 text-xs font-semibold text-primary press"
        >
          {t("chat.guestNotice")} →
        </Link>
      ) : quotaReached ? (
        <Link
          to="/premium"
          className="mx-4 mb-2 block rounded-xl border border-amber-300 bg-amber-soft/70 px-3 py-2 text-xs font-semibold text-amber-800 press"
        >
          👑 {t("chat.quotaBanner", { limit: quota?.limit ?? 0 })}
        </Link>
      ) : null}

      <form
        onSubmit={submit}
        className="sticky bottom-0 glass border-t border-border/60 p-3 safe-bottom"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void submit(e);
              }
            }}
            rows={1}
            disabled={Boolean(quota?.guest)}
            placeholder={t("chat.inputPlaceholder")}
            className="flex-1 max-h-28 resize-none rounded-2xl border border-input bg-white px-4 py-3 text-[15px] focus:outline-2 focus:outline-ring/60 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!draft.trim() || waiting || Boolean(quota?.guest)}
            className="h-11 w-11 shrink-0 rounded-full bg-primary text-white flex items-center justify-center press disabled:opacity-40"
            aria-label={t("chat.send")}
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
