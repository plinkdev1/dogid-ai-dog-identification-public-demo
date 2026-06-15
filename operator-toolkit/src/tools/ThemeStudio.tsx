import { useMemo, useState } from "react";
import { Check, Copy, Download, Palette } from "lucide-react";
import { BRANDING } from "../../branding.config";
import { Badge, Button, Card, Field, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * THEME STUDIO — stand up a white-label look without touching code: pick the
 * brand name, monogram, colours and button style, watch them apply to a live
 * mini app surface, then export the design-token JSON to drop into each app's
 * `branding.config` (the build-time white-label config, docs/BRANDING.md).
 * 100% client-side.
 */

type Btn = "pill" | "rounded" | "square";
const RADIUS: Record<Btn, string> = { pill: "9999px", rounded: "12px", square: "4px" };

function Swatch({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-canvas px-3 py-2">
      <span className="text-xs font-bold text-muted">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 w-9 cursor-pointer rounded border border-border bg-white"
          aria-label={`${label} colour`}
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-24 bg-transparent text-right text-xs font-bold text-ink outline-none"
        />
      </span>
    </label>
  );
}

export function ThemeStudio() {
  const [name, setName] = useState<string>(BRANDING.ecosystemName);
  const [monogram, setMonogram] = useState<string>(
    BRANDING.ecosystemName.slice(0, 2).toUpperCase(),
  );
  const [primary, setPrimary] = useState("#16a34a");
  const [accent, setAccent] = useState("#0ea5e9");
  const [ink, setInk] = useState("#0f172a");
  const [canvas, setCanvas] = useState("#f6f8fa");
  const [btn, setBtn] = useState<Btn>("pill");
  const [copied, setCopied] = useState(false);

  const radius = RADIUS[btn];
  const themeJson = useMemo(
    () =>
      JSON.stringify(
        {
          appName: name,
          colors: { primary, accent, ink, canvas },
          buttonStyle: btn,
          logo: { monogram },
        },
        null,
        2,
      ),
    [name, primary, accent, ink, canvas, btn, monogram],
  );

  const copy = () => {
    navigator.clipboard?.writeText(themeJson).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      },
      () => {},
    );
  };
  const download = () => {
    const blob = new Blob([themeJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.toLowerCase().replace(/\s+/g, "-")}-theme.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Controls */}
      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-base font-extrabold">
          <Palette className="h-4.5 w-4.5 text-primary" /> Your brand
        </h2>
        <div className="mt-3 space-y-3">
          <Field label="Brand name">
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Monogram (2–3 letters)">
            <Input
              value={monogram}
              maxLength={3}
              onChange={(e) => setMonogram(e.target.value.toUpperCase())}
              className="w-28"
            />
          </Field>
          <Swatch label="Primary" value={primary} onChange={setPrimary} />
          <Swatch label="Accent" value={accent} onChange={setAccent} />
          <Swatch label="Ink (text)" value={ink} onChange={setInk} />
          <Swatch label="Canvas (bg)" value={canvas} onChange={setCanvas} />
          <div>
            <p className="mb-1 text-xs font-bold text-muted">Button style</p>
            <div className="flex gap-1.5">
              {(["pill", "rounded", "square"] as Btn[]).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBtn(b)}
                  className={cn(
                    "flex-1 px-3 py-1.5 text-xs font-bold capitalize transition-colors",
                    btn === b ? "bg-primary text-white" : "bg-canvas text-muted hover:text-ink",
                  )}
                  style={{ borderRadius: RADIUS[b] }}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Preview + export */}
      <div className="space-y-4">
        <div
          className="overflow-hidden rounded-xl border border-border"
          style={{ background: canvas }}
        >
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ background: "#fff", borderBottom: "1px solid var(--color-border)" }}
          >
            <div
              className="flex h-8 w-8 items-center justify-center text-xs font-extrabold text-white"
              style={{ background: primary, borderRadius: radius }}
            >
              {monogram}
            </div>
            <span className="text-sm font-extrabold" style={{ color: ink }}>
              {name}
            </span>
          </div>
          <div className="p-4">
            <div
              className="rounded-xl bg-white p-4"
              style={{ border: "1px solid var(--color-border)" }}
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-extrabold" style={{ color: ink }}>
                  Full Groom · 60 min
                </p>
                <span className="text-xs font-bold" style={{ color: accent }}>
                  ★ 4.9
                </span>
              </div>
              <p className="mt-0.5 text-xs" style={{ color: "#6B6B76" }}>
                Bath · brush · nails · ears
              </p>
              <p className="mt-2 text-lg font-extrabold" style={{ color: ink }}>
                $48{" "}
                <span className="text-xs" style={{ color: "#6B6B76" }}>
                  / session
                </span>
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  className="px-4 py-2 text-sm font-bold text-white"
                  style={{ background: primary, borderRadius: radius }}
                >
                  Book now
                </button>
                <button
                  className="px-4 py-2 text-sm font-bold"
                  style={{
                    background: "transparent",
                    color: accent,
                    border: `1.5px solid ${accent}`,
                    borderRadius: radius,
                  }}
                >
                  Details
                </button>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span
                className="px-2.5 py-1 text-xs font-bold text-white"
                style={{ background: accent, borderRadius: radius }}
              >
                Pro partner
              </span>
              <span className="text-xs" style={{ color: "#6B6B76" }}>
                Live preview — your theme, applied
              </span>
            </div>
          </div>
        </div>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold">Export theme</h2>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" onClick={copy}>
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </Button>
              <Button size="sm" onClick={download}>
                <Download className="h-3.5 w-3.5" /> .json
              </Button>
            </div>
          </div>
          <pre className="mt-3 max-h-56 overflow-auto rounded-lg border border-border bg-canvas p-3 text-[11px] leading-snug text-ink">
            {themeJson}
          </pre>
          <p className="mt-2 text-[11px] text-muted">
            Map into each app's <b>branding.config</b> (<code>colors.primary</code>, the monogram
            and button radius) — see <b>docs/BRANDING.md</b>.{" "}
            <Badge tone="sky">all five apps</Badge>
          </p>
        </Card>
      </div>
    </div>
  );
}
