import { cn } from "@/lib/utils";

/** 1–5 dot meter for breed traits (energy, grooming, …). */
export function RatingDots({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className={cn("h-2 w-5 rounded-full", i <= value ? "bg-primary" : "bg-muted")}
          />
        ))}
      </div>
    </div>
  );
}
