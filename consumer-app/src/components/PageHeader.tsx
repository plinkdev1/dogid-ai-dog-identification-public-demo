import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  subtitle,
  back = true,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  action?: React.ReactNode;
  className?: string;
}) {
  const navigate = useNavigate();
  return (
    <header
      className={cn(
        "sticky top-0 z-30 glass border-b border-border/50 px-3 py-3 flex items-center gap-1",
        className,
      )}
    >
      {back ? (
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-muted press"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
      ) : (
        <div className="w-2" />
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-[17px] font-bold leading-tight truncate">{title}</h1>
        {subtitle ? <p className="text-xs text-muted-foreground truncate">{subtitle}</p> : null}
      </div>
      {action}
    </header>
  );
}
