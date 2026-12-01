const WORDS = ["INVESTIGATE", "DOCUMENT", "QUESTION", "PUBLISH"];

function TickerRun() {
  return (
    <div className="flex shrink-0 items-center">
      {WORDS.map((word, index) => (
        <span key={`${word}-${index}`} className="flex items-center">
          <span className="px-6 font-mono text-[10px] uppercase tracking-[0.28em] text-muted sm:text-[11px]">
            {word}
          </span>
          <span className="text-alert" aria-hidden="true">
            /
          </span>
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface py-3" aria-hidden="true">
      <div className="ticker-track">
        <TickerRun />
        <TickerRun />
      </div>
    </div>
  );
}
