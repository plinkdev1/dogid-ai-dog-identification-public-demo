import { Download, Wand2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge, Button, Card, Field, Select, Table, Td, Textarea, Th } from "@/components/ui";

/**
 * DATA CONVERTER — turns whatever spreadsheet a client has (any column
 * names, CSV/TSV) into the EXACT files the ecosystem imports:
 *   • Breeds → the admin importer's 19-column CSV template
 *   • Marketplace listings → seed-ready JSON
 * Quote-aware parsing, auto column mapping with manual override, per-row
 * validation, editable-before-export. Fully client-side.
 */

const BREED_COLUMNS = [
  "breedId",
  "name",
  "group",
  "origin",
  "size",
  "lifeSpan",
  "temperament",
  "rarity",
  "weightKgMin",
  "weightKgMax",
  "heightCmMin",
  "heightCmMax",
  "energy",
  "friendliness",
  "grooming",
  "trainability",
  "description",
  "funFact",
  "imageUrl",
] as const;

const LISTING_COLUMNS = [
  "title",
  "category",
  "price",
  "priceAmount",
  "description",
  "image",
  "address",
  "city",
] as const;

type Mode = "breeds" | "listings";

function parseTable(text: string): string[][] {
  const delimiter = text.includes("\t") ? "\t" : ",";
  const rows: string[][] = [];
  let row: string[] = [],
    field = "",
    inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === delimiter) {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((f) => f.trim() !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== "")) rows.push(row);
  return rows;
}

/** Fuzzy header → target column auto-mapping. */
function autoMap(headers: string[], targets: readonly string[]) {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const map: Record<string, number> = {};
  for (const target of targets) {
    const tn = norm(target);
    const idx = headers.findIndex((h) => {
      const hn = norm(h);
      return hn === tn || hn.includes(tn) || tn.includes(hn);
    });
    if (idx >= 0) map[target] = idx;
  }
  return map;
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
const csvEscape = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export function ListingsConverter() {
  const [mode, setMode] = useState<Mode>("breeds");
  const [raw, setRaw] = useState("");
  const [mapOverride, setMapOverride] = useState<Record<string, number>>({});

  const targets = mode === "breeds" ? BREED_COLUMNS : LISTING_COLUMNS;
  const table = useMemo(() => parseTable(raw), [raw]);
  const headers = table[0] ?? [];
  const body = table.slice(1);
  const mapping = useMemo(
    () => ({ ...autoMap(headers, targets), ...mapOverride }),
    [headers, targets, mapOverride],
  );

  const rows = useMemo(() => {
    return body.map((r) => {
      const get = (t: string) => (mapping[t] !== undefined ? (r[mapping[t]] ?? "").trim() : "");
      const out: Record<string, string> = {};
      for (const t of targets) out[t] = get(t);
      if (mode === "breeds" && !out.breedId && out.name) out.breedId = slug(out.name);
      const problems: string[] = [];
      if (mode === "breeds") {
        if (!out.name) problems.push("name missing");
        if (out.breedId && !/^[a-z0-9-]+$/.test(out.breedId)) problems.push("breedId not a slug");
        for (const n of ["energy", "friendliness", "grooming", "trainability"] as const) {
          if (out[n] && (Number(out[n]) < 1 || Number(out[n]) > 5)) problems.push(`${n} not 1–5`);
        }
      } else {
        if (!out.title) problems.push("title missing");
        if (out.priceAmount && isNaN(Number(out.priceAmount)))
          problems.push("priceAmount not numeric");
      }
      return { out, problems };
    });
  }, [body, mapping, targets, mode]);

  const valid = rows.filter((r) => r.problems.length === 0);

  const download = () => {
    let blob: Blob, name: string;
    if (mode === "breeds") {
      const lines = [BREED_COLUMNS.join(",")];
      for (const r of valid)
        lines.push(BREED_COLUMNS.map((c) => csvEscape(r.out[c] ?? "")).join(","));
      blob = new Blob([lines.join("\n")], { type: "text/csv" });
      name = "breeds-import.csv";
    } else {
      const items = valid.map((r) => ({
        title: r.out.title,
        category: r.out.category || "services",
        price: r.out.price || "",
        priceAmount: r.out.priceAmount ? Number(r.out.priceAmount) : undefined,
        description: r.out.description || undefined,
        image: r.out.image || "/images/marketplace/service.jpg",
        address: r.out.address || undefined,
        city: r.out.city || undefined,
      }));
      blob = new Blob([JSON.stringify(items, null, 2)], { type: "application/json" });
      name = "listings-import.json";
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <h2 className="font-bold">Paste your spreadsheet</h2>
          <div className="flex items-center gap-2">
            <Badge tone="neutral">CSV or TSV (paste straight from Excel/Sheets)</Badge>
            <Select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value as Mode);
                setMapOverride({});
              }}
            >
              <option value="breeds">Breeds → admin importer CSV</option>
              <option value="listings">Listings → seed JSON</option>
            </Select>
          </div>
        </div>
        <div className="p-5">
          <Textarea
            rows={6}
            value={raw}
            onChange={(e) => {
              setRaw(e.target.value);
              setMapOverride({});
            }}
            placeholder={
              mode === "breeds"
                ? "Breed Name,Group,Country,Size,Life Span,Temperament,…\nGolden Retriever,Sporting,Scotland,large,10-12 years,Friendly|Devoted,…"
                : "Service,Category,Price,Amount,City\nFull Grooming,services,from $35,35,Lisbon"
            }
          />
        </div>
      </Card>

      {headers.length > 0 && (
        <Card>
          <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
            <Wand2 className="h-4.5 w-4.5 text-primary" />
            <h2 className="font-bold">Column mapping</h2>
            <Badge tone="green">auto-detected — adjust any column</Badge>
          </div>
          <div className="grid gap-3 px-5 py-4 sm:grid-cols-4">
            {targets.map((t) => (
              <Field key={t} label={t}>
                <Select
                  value={mapping[t] ?? -1}
                  onChange={(e) => setMapOverride({ ...mapOverride, [t]: Number(e.target.value) })}
                >
                  <option value={-1}>— skip —</option>
                  {headers.map((h, i) => (
                    <option key={i} value={i}>
                      {h || `column ${i + 1}`}
                    </option>
                  ))}
                </Select>
              </Field>
            ))}
          </div>
        </Card>
      )}

      {rows.length > 0 && (
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
            <h2 className="font-bold">Preview</h2>
            <div className="flex items-center gap-2">
              <Badge tone={valid.length === rows.length ? "green" : "amber"}>
                {valid.length}/{rows.length} rows valid
              </Badge>
              <Button onClick={download} disabled={valid.length === 0}>
                <Download className="h-4 w-4" />
                {mode === "breeds" ? "Download importer CSV" : "Download seed JSON"}
              </Button>
            </div>
          </div>
          <div className="max-h-80 overflow-auto">
            <Table>
              <thead>
                <tr>
                  <Th>OK</Th>
                  {targets.slice(0, 6).map((t) => (
                    <Th key={t}>{t}</Th>
                  ))}
                  <Th>problems</Th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, 50).map((r, i) => (
                  <tr key={i} className="hover:bg-canvas">
                    <Td>
                      {r.problems.length === 0 ? (
                        <Badge tone="green">✓</Badge>
                      ) : (
                        <Badge tone="red">✗</Badge>
                      )}
                    </Td>
                    {targets.slice(0, 6).map((t) => (
                      <Td key={t} className="max-w-40 truncate">
                        {r.out[t]}
                      </Td>
                    ))}
                    <Td className="text-[11.5px] text-red-600">{r.problems.join("; ")}</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <p className="border-t border-border px-5 py-3 text-[11.5px] text-muted">
            Breeds CSV feeds <b>admin → Breeds → Import</b> (same 19-column template, ≤200 rows per
            import). Listings JSON matches the marketplace seed shape — paste it into your seed or
            create items via admin → Content → Marketplace.
          </p>
        </Card>
      )}
    </div>
  );
}
