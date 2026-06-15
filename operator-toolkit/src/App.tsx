import { BookOpenText, FileSpreadsheet, Palette, TrendingUp } from "lucide-react";
import { useState } from "react";
import { BRANDING } from "../branding.config";
import { cn } from "@/lib/utils";
import { RevenueEstimator } from "@/tools/RevenueEstimator";
import { ListingsConverter } from "@/tools/ListingsConverter";
import { HandbookGenerator } from "@/tools/HandbookGenerator";
import { ThemeStudio } from "@/tools/ThemeStudio";

const TOOLS = [
  { id: "revenue", label: "Revenue Estimator", icon: TrendingUp },
  { id: "converter", label: "Data Converter", icon: FileSpreadsheet },
  { id: "handbook", label: "Handbook Generator", icon: BookOpenText },
  { id: "theme", label: "Theme Studio", icon: Palette },
] as const;

type ToolId = (typeof TOOLS)[number]["id"];

export default function App() {
  const [tool, setTool] = useState<ToolId>("revenue");

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3 py-5">
        <div className="flex items-center gap-2.5">
          <img src={BRANDING.icon} alt="" className="h-9 w-9 rounded-xl" />
          <div className="leading-tight">
            <p className="font-extrabold">{BRANDING.appName}</p>
            <p className="text-[11px] text-muted">
              {BRANDING.tagline} · v{__APP_VERSION__}
            </p>
          </div>
        </div>
        <p className="text-[11.5px] text-muted">
          100% client-side — nothing you type leaves this browser.
        </p>
      </header>

      <nav className="mb-5 flex flex-wrap gap-2">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTool(t.id)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors",
              tool === t.id
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface hover:border-primary/40",
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </nav>

      {tool === "revenue" && <RevenueEstimator />}
      {tool === "converter" && <ListingsConverter />}
      {tool === "handbook" && <HandbookGenerator />}
      {tool === "theme" && <ThemeStudio />}

      <footer className="mt-12 border-t border-border pt-4 text-center text-[11.5px] text-muted">
        Part of the {BRANDING.ecosystemName} ecosystem — converter output feeds the admin importer;
        estimator mirrors the live business-model settings; handbook mirrors the runbooks.
      </footer>
    </div>
  );
}
