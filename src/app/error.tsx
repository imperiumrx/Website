"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="site-shell flex min-h-[60vh] flex-col justify-center py-20">
      <p className="eyebrow">Error / unexpected</p>
      <h1 className="display mt-5 text-[clamp(2.75rem,9vw,7rem)]">
        Something broke<span className="text-alert">.</span>
      </h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
        The page could not be rendered. Try again; if the problem continues, the investigation index
        remains available.
      </p>
      <button type="button" onClick={reset} className="btn-primary mt-8 w-fit">
        Try again
      </button>
    </div>
  );
}
