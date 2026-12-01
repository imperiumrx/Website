import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Corrections Policy",
  description: "How Imperium records and publishes corrections.",
  alternates: { canonical: "/corrections" },
};

export default function CorrectionsPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Policy / corrections</p>
          <h1 className="display mt-5 text-[clamp(3rem,7vw,6.5rem)]">Corrections log.</h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
            We correct errors visibly. Each entry records what changed, when it changed, and why.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="border border-line bg-surface p-6 sm:p-8">
            <p className="eyebrow">Current log</p>
            <p className="mt-5 text-base leading-relaxed text-paper">No corrections recorded.</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              This log will be updated if a published figure, source description or claim is
              corrected.
            </p>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-2xl font-semibold uppercase text-paper">
              How we handle a correction
            </h2>
            <ol className="mt-5 divide-y divide-line border-y border-line">
              {[
                "A reader, source or editor identifies a possible error.",
                "We check the original source and the calculation behind the claim.",
                "The affected page is updated with the corrected information.",
                "An entry is added here with the date, the change and the reason.",
              ].map((step, index) => (
                <li key={step} className="grid gap-3 py-5 sm:grid-cols-[40px_1fr]">
                  <span className="font-mono text-[11px] text-alert">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-[#d6d5d0]">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="border-l-2 border-alert pl-6">
          <p className="mono-label text-alert">Found an error?</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tell us which page and claim you mean, and include the source you believe is correct.
            Use the tip form with &quot;correction&quot; in the subject.
          </p>
          <Link
            href="/submit"
            className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
          >
            Report a correction <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
