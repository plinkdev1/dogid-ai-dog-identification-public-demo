import { useMutation, useQuery } from "@/mock/dataClient";
import { CheckCircle2, ImagePlus, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useParams } from "react-router";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { FullScreenLoader } from "@/components/ui/spinner";
import { useT, type TKey } from "@/i18n";
import { cn } from "@/lib/utils";
import { attachmentError, uploadImage } from "@/lib/upload";

/** One support thread — realtime; staff replies appear instantly. */
export function SupportThreadPage() {
  const t = useT();
  const { ticketId } = useParams();
  const id = ticketId as Id<"tickets">;
  const thread = useQuery(api.support.thread, { ticketId: id });
  const reply = useMutation(api.support.reply);
  const getUploadUrl = useMutation(api.support.generateUploadUrl);
  const fileInput = useRef<HTMLInputElement>(null);
  const close = useMutation(api.support.close);
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);

  if (thread === undefined) {
    return (
      <div>
        <PageHeader title={t("support.title")} />
        <FullScreenLoader />
      </div>
    );
  }
  if (thread === null) {
    return (
      <div>
        <PageHeader title={t("support.title")} />
        <p className="text-center text-muted-foreground py-16">{t("support.empty")}</p>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    setBusy(true);
    try {
      await reply({ ticketId: id, body });
      setBody("");
    } finally {
      setBusy(false);
    }
  };

  // Pick an image → upload to storage → attach to a reply.
  const onPickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const err = attachmentError(file);
    if (err === "size") return window.alert(t("chat.imageTooLarge"));
    if (err === "type") return;
    setBusy(true);
    try {
      const url = await getUploadUrl({});
      const storageId = await uploadImage(file, url);
      await reply({ ticketId: id, body: "", attachmentId: storageId as Id<"_storage"> });
    } finally {
      setBusy(false);
    }
  };

  const closed = thread.status === "closed";

  return (
    <div className="flex min-h-full flex-col pb-6">
      <PageHeader
        title={thread.subject}
        subtitle={t(`support.status.${thread.status}` as TKey)}
        action={
          !closed ? (
            <Button size="sm" variant="outline" onClick={() => void close({ ticketId: id })}>
              <CheckCircle2 className="h-4 w-4" /> {t("support.close")}
            </Button>
          ) : undefined
        }
      />

      <div className="flex-1 space-y-3 px-5 pt-4">
        {thread.messages.map((message) => (
          <div
            key={message._id}
            className={cn("flex", message.staff ? "justify-start" : "justify-end")}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap",
                message.staff ? "bg-muted rounded-es-md" : "bg-primary text-white rounded-ee-md",
              )}
            >
              {message.staff && (
                <Badge tone="violet" className="mb-1">
                  {t("support.title")}
                </Badge>
              )}
              {message.attachmentUrl && (
                <a href={message.attachmentUrl} target="_blank" rel="noreferrer">
                  <img
                    src={message.attachmentUrl}
                    alt={t("chat.attachPhoto")}
                    className={cn("max-h-60 rounded-lg", message.body && "mb-1.5")}
                  />
                </a>
              )}
              {message.body && <p>{message.body}</p>}
            </div>
          </div>
        ))}
      </div>

      {!closed && (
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
      )}
    </div>
  );
}
