import type { EvidenceLabel } from "@/content/investigations";
import { cn } from "@/lib/utils";

const LABELS: { label: EvidenceLabel; note: string }[] = [
  { label: "VERIFIED", note: "Checked against a describable source" },
  { label: "ESTIMATE", note: "Calculated with the method shown" },
  { label: "FIRSTHAND ACCOUNT", note: "One person's experience" },
  { label: "UNVERIFIED SUBMISSION", note: "Received, not independently checked" },
  { label: "QUESTION AWAITING ANSWERS", note: "No reliable figure yet" },
];

export function EvidenceKey({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-px border border-line bg-line", className)}>
      {LABELS.map((item) => (
        <div key={item.label} className="bg-surface p-4 sm:p-5">
          <p
            className={cn(
              "font-mono text-[10px] uppercase tracking-[0.16em]",
              item.label === "VERIFIED" ? "text-alert" : "text-paper",
            )}
          >
            {item.label}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted">{item.note}</p>
        </div>
      ))}
    </div>
  );
}
