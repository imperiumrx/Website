import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Ticker } from "@/components/ticker";
import { StatusBadge } from "@/components/status-badge";
import { InvestigationRow } from "@/components/investigation-row";
import { FEATURED, INVESTIGATIONS } from "@/content/investigations";

export default function HomePage() {
  const investigations = INVESTIGATIONS.filter((item) => item.kind === "investigation");

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-alert/[0.04] blur-3xl" aria-hidden="true" />

        <div className="site-shell relative pb-14 pt-16 sm:pb-16 sm:pt-24 lg:pt-28">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-alert" aria-hidden="true" />
              <p className="eyebrow">Independent investigative collective</p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end lg:gap-16">
            <Reveal delay={0.06}>
              <h1 className="display text-[clamp(3.35rem,9.4vw,9.5rem)]">
                <span className="block">The truth</span>
                <span className="block">doesn&apos;t</span>
                <span className="block">publish</span>
                <span className="block">
                  itself<span className="text-alert">.</span>
                </span>
              </h1>
              <p className="mt-9 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                We investigate institutional claims, document overlooked experiences, and publish
                information that deserves public attention.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/investigations" className="btn-primary">
                  Explore investigations <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link href="/submit" className="btn-ghost">
                  Submit information <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border border-line bg-panel/80 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="mono-label">Dossier</span>
                  <span className="font-mono text-[10px] text-alert">IMP / 000</span>
                </div>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className="mono-label">Position</dt>
                    <dd className="mt-1.5 text-sm text-paper">Independent. Not affiliated.</dd>
                  </div>
                  <div>
                    <dt className="mono-label">Method</dt>
                    <dd className="mt-1.5 text-sm text-paper">Investigate / Document / Publish</dd>
                  </div>
                  <div>
                    <dt className="mono-label">Standard</dt>
                    <dd className="mt-1.5 text-sm text-paper">Evidence before conclusion.</dd>
                  </div>
                </dl>
                <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-alert" aria-hidden="true" />
                  Independent. Always.
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Ticker />
      </section>

      <section className="border-b border-line" aria-labelledby="featured-heading">
        <div className="site-shell py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
              <p className="eyebrow">Current investigation / 001</p>
              <StatusBadge status={FEATURED.status} />
            </div>
          </Reveal>

          <div className="grid gap-10 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <Reveal delay={0.06}>
              <span className="font-display text-[clamp(5rem,14vw,12rem)] font-bold leading-none tracking-[-0.07em] text-line" aria-hidden="true">
                001
              </span>
              <h2
                id="featured-heading"
                className="display mt-[-0.35em] text-[clamp(2.6rem,6vw,5.75rem)] sm:mt-[-0.25em]"
              >
                The 2023 placement reality check
              </h2>
              <p className="mt-7 max-w-xl text-base leading-[1.8] text-muted sm:text-lg">
                {FEATURED.summary}
              </p>
              <Link
                href={`/investigations/${FEATURED.slug}`}
                className="mt-9 inline-flex items-center gap-2 border-b border-alert pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:text-alert"
              >
                View investigation <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="border border-line bg-surface">
                <div className="border-b border-line px-5 py-4 sm:px-6">
                  <p className="eyebrow">Research categories</p>
                </div>
                <ul className="divide-y divide-line">
                  {FEATURED.scope.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-panel sm:px-6"
                    >
                      <span className="text-sm text-paper">{item}</span>
                      <span className="font-mono text-[10px] text-[#6f6f6f]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-line px-5 py-4 sm:px-6">
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                    <Search size={14} className="mt-0.5 shrink-0 text-alert" aria-hidden="true" />
                    No figures are published yet. We are collecting source material before drawing
                    conclusions.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-line" aria-labelledby="latest-heading">
        <div className="site-shell py-16 sm:py-24">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">The index</p>
                <h2 id="latest-heading" className="display mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">
                  Latest investigations
                </h2>
              </div>
              <Link
                href="/investigations"
                className="link-underline font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-paper"
              >
                View full index →
              </Link>
            </div>
          </Reveal>

          <div>
            {investigations.map((investigation, index) => (
              <Reveal key={investigation.slug} delay={index * 0.05}>
                <InvestigationRow investigation={investigation} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface" aria-labelledby="approach-heading">
        <div className="site-shell py-16 sm:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Our approach</p>
              <h2 id="approach-heading" className="display mt-4 text-[clamp(2.5rem,6vw,5.5rem)]">
                We don&apos;t start with conclusions.
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Investigate",
                body: "We examine claims, records, public information and available evidence.",
              },
              {
                number: "02",
                title: "Document",
                body: "We collect firsthand accounts, student experiences and supporting material.",
              },
              {
                number: "03",
                title: "Publish",
                body: "We present findings with context, sources and an opportunity for responses.",
              },
            ].map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <div className="flex h-full min-h-[280px] flex-col bg-surface p-6 sm:p-8">
                  <span className="font-display text-[5rem] font-bold leading-none tracking-[-0.08em] text-line sm:text-[6.5rem]">
                    {step.number}
                  </span>
                  <h3 className="mt-auto font-display text-2xl font-semibold uppercase tracking-[-0.02em] text-paper">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden" aria-labelledby="submit-heading">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="site-shell relative py-16 sm:py-24">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <p className="eyebrow">Contribute / confidential handling</p>
                <h2 id="submit-heading" className="display mt-4 text-[clamp(2.6rem,6.5vw,6rem)]">
                  Know something worth investigating?
                </h2>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                  Have documents, placement data, firsthand experiences or information about an
                  institutional issue? Share it with Imperium.
                </p>
                <Link href="/submit" className="btn-primary mt-9">
                  Send us a tip <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
              <div className="border-l-2 border-alert pl-6">
                <p className="mono-label text-alert">Before you send</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Avoid submitting unnecessary personal or sensitive information. Redact names,
                  roll numbers and contact details in documents. We review every submission before
                  publication and do not promise absolute anonymity or end-to-end encryption.
                </p>
                <Link
                  href="/privacy"
                  className="link-underline mt-5 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-paper"
                >
                  Read how we handle tips →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
