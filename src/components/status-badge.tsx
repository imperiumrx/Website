import type { InvestigationStatus } from "@/content/investigations";
import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  status: InvestigationStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const isPublished = status === "PUBLISHED";
  const isActive = status === "RESEARCH IN PROGRESS";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] sm:text-[10px]",
        isPublished
          ? "border-paper/30 text-paper"
          : "border-alert/40 bg-alert-soft/40 text-[#ff7a7a]",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          isPublished ? "bg-paper" : isActive ? "bg-alert" : "bg-muted",
          isActive && "animate-pulse",
        )}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}
