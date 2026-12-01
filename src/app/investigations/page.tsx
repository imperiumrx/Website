import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { InvestigationRow } from "@/components/investigation-row";
import { INVESTIGATIONS } from "@/content/investigations";

export const metadata: Metadata = {
  title: "Investigations",
  description:
    "Open and planned Imperium investigations into institutional claims, placement data, admissions and campus reality.",
  alternates: { canonical: "/investigations" },
};

export default function InvestigationsPage() {
  const investigations = INVESTIGATIONS.filter((item) => item.kind === "investigation");

  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">The index / investigations</p>
          <h1 className="display mt-5 text-[clamp(3rem,8vw,7.5rem)]">
            Open files<span className="text-alert">.</span>
          </h1>
          <div className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-muted">
              Every investigation begins with a question, not a verdict. These are the files we are
              currently building or scoping. Nothing here is published as a finding until the
              evidence supports it.
            </p>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper hover:text-alert"
            >
              Browse reports <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="mt-12">
        {investigations.map((investigation, index) => (
          <Reveal key={investigation.slug} delay={index * 0.05}>
            <InvestigationRow investigation={investigation} index={index} />
          </Reveal>
        ))}
        <div className="border-t border-line pt-6">
          <p className="max-w-xl text-xs leading-relaxed text-muted">
            Want to help with an open file? Send documents or firsthand accounts through the tip
            form. Editors review material before anything is published.
          </p>
          <Link href="/submit" className="btn-ghost mt-6">
            Submit information <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
