import { LockKeyhole } from "lucide-react";

const METRICS = [
  "Batch size",
  "Placed students",
  "Placement percentage",
  "Median package",
  "Highest package",
  "Still seeking employment",
];

export function DataPlaceholder() {
  return (
    <div className="border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <p className="eyebrow">Data panel / 2023 batch</p>
        <span className="inline-flex items-center gap-2 border border-line px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          <LockKeyhole size={12} aria-hidden="true" />
          Awaiting verified data
        </span>
      </div>
      <div className="grid-lines grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {METRICS.map((metric) => (
          <div key={metric} className="min-h-[132px] bg-surface p-5 sm:p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{metric}</p>
            <div className="mt-7 flex items-end gap-1.5" aria-hidden="true">
              {[22, 38, 30, 52, 44, 64, 48, 32].map((height, index) => (
                <span
                  key={index}
                  className="w-full border-t border-dashed border-[#3a3a3a]"
                  style={{ height }}
                />
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6f6f]">
              No figure published
            </p>
          </div>
        ))}
      </div>
      <p className="border-t border-line px-5 py-4 text-xs leading-relaxed text-muted sm:px-6">
        This panel deliberately contains no numbers. Charts will be added only when a source can be
        named and the calculation can be reproduced.
      </p>
    </div>
  );
}
