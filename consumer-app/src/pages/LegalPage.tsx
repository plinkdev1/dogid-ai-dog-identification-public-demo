import { AlertTriangle } from "lucide-react";
import { useParams } from "react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { useT } from "@/i18n";
import { PRIVACY, TERMS } from "@/legal/content";

/**
 * Renders the Terms/Privacy templates (src/legal/content.ts). The banner
 * warns that these are templates the operator must adapt with counsel —
 * see the note at the top of content.ts.
 */
export function LegalPage() {
  const t = useT();
  const { doc } = useParams();
  const legal = doc === "privacy" ? PRIVACY : TERMS;

  const blocks = legal.body
    .trim()
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="pb-12">
      <PageHeader title={doc === "privacy" ? t("legal.privacy") : t("legal.terms")} />
      <div className="px-5 pt-4">
        <Card className="p-3.5 bg-amber-soft/70 border-amber-200 flex gap-2.5 items-start">
          <AlertTriangle className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-pretty">{t("legal.banner")}</p>
        </Card>

        <article className="mt-5 space-y-3">
          <p className="text-xs text-muted-foreground">
            {legal.title} · Last updated: {legal.updated}
          </p>
          {blocks.map((block, i) =>
            block.startsWith("# ") ? (
              <h2 key={i} className="font-bold text-[15px] pt-3">
                {block.slice(2)}
              </h2>
            ) : (
              <p key={i} className="text-sm leading-relaxed text-pretty text-foreground/90">
                {block}
              </p>
            ),
          )}
        </article>
      </div>
    </div>
  );
}
