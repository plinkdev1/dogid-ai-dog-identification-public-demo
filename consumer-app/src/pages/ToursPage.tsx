import { BookOpen, Home, Play, ScanLine } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useT } from "@/i18n";
import { TOURS, useTours, type TourId } from "@/tours";

const icons: Record<TourId, typeof Home> = {
  home: Home,
  scan: ScanLine,
  kennel: BookOpen,
};

/**
 * The tours catalog — every guided walkthrough in one place, replayable
 * anytime. New tours added to src/tours/index.ts appear here automatically.
 */
export function ToursPage() {
  const t = useT();
  const { start } = useTours();

  return (
    <div className="pb-10">
      <PageHeader title={t("tours.pageTitle")} subtitle={t("tours.pageSubtitle")} />
      <div className="px-5 pt-4 space-y-3">
        {(Object.keys(TOURS) as TourId[]).map((id) => {
          const tour = TOURS[id];
          const Icon = icons[id];
          return (
            <Card key={id} className="p-4 flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-primary-soft flex items-center justify-center shrink-0">
                <Icon className="h-5.5 w-5.5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm">{t(tour.name)}</p>
                <p className="text-xs text-muted-foreground">{t(tour.desc)}</p>
              </div>
              <Button size="sm" onClick={() => start(id)}>
                <Play className="h-3.5 w-3.5" /> {t("tours.start")}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
