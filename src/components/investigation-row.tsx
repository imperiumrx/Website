import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Investigation } from "@/content/investigations";
import { categoryLabel } from "@/content/site";
import { StatusBadge } from "@/components/status-badge";
import { cn } from "@/lib/utils";

type InvestigationRowProps = {
  investigation: Investigation;
  index?: number;
  compact?: boolean;
};

export function InvestigationRow({
  investigation,
  index,
  compact = false,
}: InvestigationRowProps) {
  return (
    <Link
      href={`/investigations/${investigation.slug}`}
      className={cn(
        "group relative block border-t border-line transition-colors hover:border-alert",
        compact && "py-5",
      )}
    >
      <div
        className={cn(
          "grid gap-5 py-7 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-8",
          compact && "py-5",
        )}
      >
        <div className="flex items-center gap-3 sm:block">
          <span className="font-mono text-[11px] tracking-[0.14em] text-alert">
            {investigation.id}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:mt-2 sm:block">
            {categoryLabel(investigation.category)}
          </span>
        </div>

        <div>
          <h3
            className={cn(
              "font-display font-semibold uppercase leading-[1.05] tracking-[-0.03em] text-paper transition-colors group-hover:text-alert",
              compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-4xl",
            )}
          >
            {investigation.title}
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            {investigation.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">
            <span>{investigation.publishedAt ? `Published ${investigation.publishedAt}` : investigation.updatedLabel}</span>
            <span>{investigation.readingTime} read</span>
            {typeof index === "number" && <span>Index {String(index + 1).padStart(2, "0")}</span>}
          </div>
        </div>

        <div className="flex items-start justify-between gap-4 sm:flex-col sm:items-end">
          <StatusBadge status={investigation.status} />
          <ArrowUpRight
            size={22}
            className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-alert"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
