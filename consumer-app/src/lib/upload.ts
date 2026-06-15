/**
 * Chat image attachments. Uploads a picked image via a short-lived upload URL
 * and returns the storage id to attach to a message. Client-side guards keep
 * non-images and oversized files out before the round-trip.
 */
export const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024; // 8 MB

/** Validate a picked file is a reasonable image; returns an error key or null. */
export function attachmentError(file: File): "type" | "size" | null {
  if (!file.type.startsWith("image/")) return "type";
  if (file.size > MAX_ATTACHMENT_BYTES) return "size";
  return null;
}

/** POST the file to a freshly-minted upload URL → the new storage id. */
export async function uploadImage(file: File, uploadUrl: string): Promise<string> {
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: { "Content-Type": file.type },
    body: file,
  });
  if (!res.ok) throw new Error("Upload failed");
  const { storageId } = (await res.json()) as { storageId: string };
  return storageId;
}
