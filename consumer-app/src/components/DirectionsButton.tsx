import { Navigation, Navigation2 } from "lucide-react";
import { cloneElement, isValidElement, useState, type ReactElement } from "react";
import { Sheet } from "@/components/ui/sheet";
import { useT } from "@/i18n";

/**
 * "Get directions" chooser. Wraps any trigger element (a Button, a pill, a
 * link) and, on tap, opens a bottom sheet offering **Google Maps** or **Waze**
 * — the user's choice. Pass the destination as `query` (a place name +
 * address); both providers accept a free-text destination.
 *
 *   <DirectionsButton query="Happy Paws 12 Main St, Lisbon">
 *     <Button variant="outline" size="sm">Directions</Button>
 *   </DirectionsButton>
 */
const mapsUrl = (q: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
const wazeUrl = (q: string) => `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`;

export function DirectionsButton({ query, children }: { query: string; children: ReactElement }) {
  const t = useT();
  const [open, setOpen] = useState(false);

  const launch = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<{ onClick?: (e: React.MouseEvent) => void }>, {
        onClick: (e: React.MouseEvent) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        },
      })
    : children;

  return (
    <>
      {trigger}
      <Sheet open={open} onClose={() => setOpen(false)} title={t("places.directions")}>
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => launch(mapsUrl(query))}
            className="flex w-full items-center gap-3 rounded-2xl border border-border p-4 text-start press"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky-soft text-sky-700">
              <Navigation className="h-5 w-5" />
            </span>
            <span className="font-semibold">Google Maps</span>
          </button>
          <button
            type="button"
            onClick={() => launch(wazeUrl(query))}
            className="flex w-full items-center gap-3 rounded-2xl border border-border p-4 text-start press"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
              <Navigation2 className="h-5 w-5" />
            </span>
            <span className="font-semibold">Waze</span>
          </button>
        </div>
      </Sheet>
    </>
  );
}
