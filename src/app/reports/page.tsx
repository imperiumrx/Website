import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchiveBrowser } from "@/components/archive-browser";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Reports & archive",
  description:
    "Search the Imperium archive of published guides, open investigations, and files awaiting verification.",
  alternates: { canonical: "/reports" },
};

export default function ReportsPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Publication / archive</p>
          <h1 className="display mt-5 text-[clamp(3rem,8vw,7.5rem)]">
            Reports<span className="text-alert">.</span>
          </h1>
          <div className="mt-8 grid gap-8 border-t border-line pt-6 lg:grid-cols-[1.4fr_0.6fr]">
            <p className="max-w-2xl text-base leading-relaxed text-muted">
              A searchable index of what Imperium has published and what is still being worked on.
              Status is shown on every entry. Open files are not findings.
            </p>
            <div className="border-l-2 border-alert pl-5">
              <p className="mono-label text-alert">Read this first</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Our published field guide explains how we treat placement numbers before we use
                them as evidence.
              </p>
              <Link
                href="/investigations/reading-a-placement-report"
                className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper hover:text-alert"
              >
                Open field guide <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-12">
        <ArchiveBrowser />
      </div>
    </div>
  );
}
