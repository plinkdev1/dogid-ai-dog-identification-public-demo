import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RarityStars({ rarity, className }: { rarity: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5", className)} title={`Rarity ${rarity}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(
            "h-3.5 w-3.5",
            i <= rarity ? "fill-amber text-amber" : "fill-muted text-muted",
          )}
        />
      ))}
    </div>
  );
}
