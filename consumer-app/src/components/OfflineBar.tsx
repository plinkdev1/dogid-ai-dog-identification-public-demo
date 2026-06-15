import { CloudOff, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { useT } from "@/i18n";
import { queuedScanCount } from "@/lib/scanQueue";
import { useOnline } from "@/lib/useOnline";

/**
 * Offline indicator (phase #12). Shows a thin banner when the device is
 * offline, and surfaces how many scans are queued for the
 * reconnect-flush (ScanQueueFlusher). Hidden when online with an empty
 * queue. Lives inside the PhoneFrame so it tracks the app, not the browser.
 */
export function OfflineBar() {
  const t = useT();
  const online = useOnline();
  const [queued, setQueued] = useState(0);

  useEffect(() => {
    let alive = true;
    const refresh = () => void queuedScanCount().then((n) => alive && setQueued(n));
    refresh();
    window.addEventListener("scanqueue:change", refresh);
    window.addEventListener("online", refresh);
    return () => {
      alive = false;
      window.removeEventListener("scanqueue:change", refresh);
      window.removeEventListener("online", refresh);
    };
  }, []);

  if (online && queued === 0) return null;

  return (
    <div role="status" className={cnBanner(online)}>
      {!online ? (
        <>
          <CloudOff className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>{queued > 0 ? t("offline.queued", { count: queued }) : t("offline.banner")}</span>
        </>
      ) : (
        <>
          <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden />
          <span>{t("offline.syncing", { count: queued })}</span>
        </>
      )}
    </div>
  );
}

function cnBanner(online: boolean) {
  return [
    "flex items-center justify-center gap-2 px-4 py-1.5 text-[12px] font-semibold safe-top",
    online ? "bg-primary text-white" : "bg-amber-500 text-white",
  ].join(" ");
}
