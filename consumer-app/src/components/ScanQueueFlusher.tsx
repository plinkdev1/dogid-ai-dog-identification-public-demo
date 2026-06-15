import { useMutation } from "@/mock/dataClient";
import { useEffect, useRef } from "react";
import { api } from "@/generated/api";
import type { Id } from "@/generated/dataModel";
import { listQueuedScans, removeQueuedScan } from "@/lib/scanQueue";
import { useOnline } from "@/lib/useOnline";

/**
 * Replays offline-queued scans on reconnect (phase #12). Mounted once inside
 * the authenticated app: when the network returns it uploads each queued
 * photo and creates the scan (which then analyzes server-side and lands in
 * the user's kennel/history). Failures stay queued for the next reconnect.
 */
export function ScanQueueFlusher() {
  const online = useOnline();
  const generateUploadUrl = useMutation(api.scans.generateUploadUrl);
  const createScan = useMutation(api.scans.create);
  const flushing = useRef(false);

  useEffect(() => {
    if (!online || flushing.current) return;
    let cancelled = false;
    void (async () => {
      flushing.current = true;
      try {
        const items = await listQueuedScans();
        for (const item of items) {
          if (cancelled) break;
          try {
            const uploadUrl = await generateUploadUrl({});
            const res = await fetch(uploadUrl, {
              method: "POST",
              headers: { "Content-Type": item.blob.type || "image/jpeg" },
              body: item.blob,
            });
            if (!res.ok) throw new Error("upload failed");
            const { storageId } = (await res.json()) as { storageId: Id<"_storage"> };
            await createScan({ imageId: storageId, healthConsent: item.healthConsent });
            await removeQueuedScan(item.id);
          } catch {
            break; // network flaked again — leave the rest queued
          }
        }
      } finally {
        flushing.current = false;
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [online, generateUploadUrl, createScan]);

  return null;
}
