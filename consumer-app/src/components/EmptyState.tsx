import type { LucideIcon } from "lucide-react";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-8 py-16 gap-3">
      <div className="h-16 w-16 rounded-2xl bg-primary-soft flex items-center justify-center">
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-[26ch]">{description}</p>
      {action}
    </div>
  );
}
