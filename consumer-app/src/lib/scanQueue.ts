/**
 * Offline scan queue (phase #12). When a scan is started without a network,
 * the compressed photo is stored in IndexedDB and replayed automatically on
 * reconnect (ScanQueueFlusher). Survives reloads, holds the image bytes.
 */
const DB_NAME = "dogid";
const STORE = "scanQueue";

export type QueuedScan = {
  id: string;
  blob: Blob;
  healthConsent: boolean;
  at: number;
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE)) {
        request.result.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function tx<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const store = db.transaction(STORE, mode).objectStore(STORE);
    const req = run(store);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  }).finally(() => db.close());
}

/** Notify listeners (the offline bar) that the queue changed. */
export function notifyQueueChange(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("scanqueue:change"));
}

export async function enqueueScan(blob: Blob, healthConsent: boolean): Promise<void> {
  const item: QueuedScan = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    blob,
    healthConsent,
    at: Date.now(),
  };
  await tx("readwrite", (s) => s.add(item));
  notifyQueueChange();
}

export async function listQueuedScans(): Promise<QueuedScan[]> {
  try {
    const all = await tx<QueuedScan[]>("readonly", (s) => s.getAll() as IDBRequest<QueuedScan[]>);
    return all.sort((a, b) => a.at - b.at);
  } catch {
    return [];
  }
}

export async function removeQueuedScan(id: string): Promise<void> {
  await tx("readwrite", (s) => s.delete(id));
  notifyQueueChange();
}

export async function queuedScanCount(): Promise<number> {
  try {
    return await tx<number>("readonly", (s) => s.count());
  } catch {
    return 0;
  }
}
