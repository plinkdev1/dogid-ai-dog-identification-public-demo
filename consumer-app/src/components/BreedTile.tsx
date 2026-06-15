import { breedStyle } from "@/lib/breedMeta";
import { cn } from "@/lib/utils";

/**
 * Gradient identity tile for a breed (used where we have no photo).
 * Color-coded by kennel-club group so the library feels organized.
 */
export function BreedTile({
  name,
  group,
  imageUrl,
  className,
}: {
  name: string;
  group?: string | null;
  imageUrl?: string | null;
  className?: string;
}) {
  if (imageUrl) {
    return (
      <img src={imageUrl} alt={name} loading="lazy" className={cn("object-cover", className)} />
    );
  }
  const style = breedStyle(group);
  return (
    <div
      className={cn(
        "bg-gradient-to-br flex items-center justify-center",
        style.gradient,
        className,
      )}
    >
      <span className="text-3xl drop-shadow-sm" aria-hidden>
        {style.emoji}
      </span>
    </div>
  );
}
