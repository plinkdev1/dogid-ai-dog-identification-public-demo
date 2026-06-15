import { cn } from "@/lib/utils";

/** Horizontal scrollable pill filter row (PlantID-style category chips). */
export function ChipRow<T extends string>({
  options,
  value,
  onChange,
  labels,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  labels?: Partial<Record<T, string>>;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-5 py-1 -mx-0">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            "shrink-0 h-9 px-4 rounded-full text-sm font-medium press capitalize",
            option === value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "bg-white border border-border text-muted-foreground",
          )}
        >
          {labels?.[option] ?? option}
        </button>
      ))}
    </div>
  );
}

export function Badge({
  children,
  tone = "green",
  className,
}: {
  children: React.ReactNode;
  tone?: "green" | "amber" | "red" | "neutral" | "violet";
  className?: string;
}) {
  const tones = {
    green: "bg-primary-soft text-primary-strong",
    amber: "bg-amber-soft text-amber-700",
    red: "bg-destructive-soft text-destructive",
    neutral: "bg-muted text-muted-foreground",
    violet: "bg-violet-soft text-violet-700",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
