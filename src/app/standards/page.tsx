import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EvidenceKey } from "@/components/evidence-key";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Editorial Standards",
  description: "The verification, labelling and correction standards used by Imperium.",
  alternates: { canonical: "/standards" },
};

const STANDARDS = [
  {
    title: "Claims are not findings",
    body: "An institutional claim is the starting point of an investigation. We do not restate it as fact, and we do not invert it into an accusation.",
  },
  {
    title: "Definitions before numbers",
    body: "We do not publish a percentage, median or total without stating the denominator, the time period and the definition used by the source.",
  },
  {
    title: "Sources are describable",
    body: "For every material fact we can describe the source type and date. Anonymous material is labelled as such and is never the sole basis for a claim about a named institution.",
  },
  {
    title: "Accounts stay accounts",
    body: "A firsthand account is evidence of one person's experience. We do not present it as representative of a batch, campus or institution unless we can show the basis for that claim.",
  },
  {
    title: "Right of response",
    body: "Before publishing findings about a named institution, we give it a clear opportunity to respond. We publish the substance of a response with the report.",
  },
  {
    title: "Corrections in the open",
    body: "Errors are corrected on the page and recorded in the corrections log with a date and an explanation. We do not silently overwrite published figures.",
  },
];

export default function StandardsPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Policy / editorial standards</p>
          <h1 className="display mt-5 text-[clamp(3rem,7vw,6.5rem)]">
            Evidence before outrage<span className="text-alert">.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
            These standards apply to every Imperium investigation, report and correction. They are
            meant to be checked by readers, not just asserted by us.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          {STANDARDS.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.03}>
              <section className="grid gap-4 border-b border-line py-7 sm:grid-cols-[50px_1fr]">
                <span className="font-mono text-[11px] text-alert">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold uppercase tracking-[-0.01em] text-paper">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.85] text-[#d6d5d0]">{item.body}</p>
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <aside>
            <p className="eyebrow mb-4">Label vocabulary</p>
            <EvidenceKey />
            <Link
              href="/investigations/reading-a-placement-report"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
            >
              Read the field guide <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </aside>
        </Reveal>
      </div>
    </div>
  );
}
