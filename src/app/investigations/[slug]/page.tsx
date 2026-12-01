import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileQuestion, Inbox } from "lucide-react";
import { DataPlaceholder } from "@/components/data-placeholder";
import { EvidenceKey } from "@/components/evidence-key";
import { Reveal } from "@/components/reveal";
import { StatusBadge } from "@/components/status-badge";
import { getInvestigation, INVESTIGATIONS } from "@/content/investigations";
import { categoryLabel, SITE } from "@/content/site";
import { jsonLdString } from "@/lib/json-ld";
import PlacementMethodology from "@/content/mdx/placement-methodology.mdx";
import PlacementFieldGuide from "@/content/mdx/placement-field-guide.mdx";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INVESTIGATIONS.map((investigation) => ({ slug: investigation.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const investigation = getInvestigation(slug);
  if (!investigation) return { title: "Investigation not found" };

  return {
    title: investigation.title,
    description: investigation.summary,
    alternates: { canonical: `/investigations/${investigation.slug}` },
    openGraph: {
      type: "article",
      title: investigation.title,
      description: investigation.summary,
      url: `/investigations/${investigation.slug}`,
      publishedTime: investigation.publishedAt,
    },
  };
}

const SECTIONS = [
  { id: "why-it-matters", label: "Why it matters" },
  { id: "key-questions", label: "Key questions" },
  { id: "methodology", label: "Data & methodology" },
  { id: "findings", label: "Findings" },
  { id: "sources", label: "Sources requested" },
  { id: "response", label: "Institutional response" },
  { id: "unanswered", label: "Unanswered" },
  { id: "corrections", label: "Corrections" },
];

export default async function InvestigationPage({ params }: PageProps) {
  const { slug } = await params;
  const investigation = getInvestigation(slug);
  if (!investigation) notFound();

  const isFieldGuide = investigation.slug === "reading-a-placement-report";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: investigation.title,
    description: investigation.summary,
    datePublished: investigation.publishedAt ?? undefined,
    dateModified: investigation.publishedAt ?? undefined,
    inLanguage: "en-GB",
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/investigations/${investigation.slug}`,
  };

  return (
    <article className="pb-24">
      {investigation.publishedAt && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
        />
      )}

      <header className="border-b border-line">
        <div className="site-shell py-12 sm:py-20">
          <Link
            href="/investigations"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-paper"
          >
            <ArrowLeft size={13} aria-hidden="true" /> Back to index
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="border border-alert px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-alert">
              {investigation.id}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {categoryLabel(investigation.category)}
            </span>
            <StatusBadge status={investigation.status} />
          </div>

          <h1 className="display mt-8 max-w-5xl text-[clamp(2.9rem,8vw,7.5rem)]">
            {investigation.title}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#d6d5d0] sm:text-xl">
            {investigation.summary}
          </p>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>File / {investigation.id}</span>
            <span>{investigation.updatedLabel}</span>
            <span>{investigation.readingTime} read</span>
            <span>Evidence-led</span>
          </div>
        </div>
      </header>

      <div className="site-shell grid gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20 lg:py-20">
        <div className="min-w-0">
          <Reveal>
            <p className="text-lg leading-[1.8] text-paper sm:text-xl">{investigation.intro}</p>
          </Reveal>

          <section id="why-it-matters" className="mt-16 scroll-mt-28">
            <SectionLabel number="01" title="Why this matters" />
            <p className="mt-6 max-w-2xl text-base leading-[1.9] text-[#d6d5d0]">
              {investigation.whyItMatters}
            </p>
          </section>

          <section id="key-questions" className="mt-16 scroll-mt-28">
            <SectionLabel number="02" title="Key questions" />
            <ol className="mt-6 divide-y divide-line border-y border-line">
              {investigation.keyQuestions.map((question, index) => (
                <li key={question} className="grid gap-3 py-5 sm:grid-cols-[40px_1fr]">
                  <span className="font-mono text-[11px] text-alert">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[15px] leading-relaxed text-paper">{question}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="methodology" className="mt-16 scroll-mt-28">
            <SectionLabel number="03" title="Data & methodology" />
            <div className="prose-editorial mt-6 max-w-2xl">
              {isFieldGuide ? <PlacementFieldGuide /> : <PlacementMethodology />}
            </div>
            {!isFieldGuide && (
              <div className="mt-10">
                <DataPlaceholder />
              </div>
            )}
          </section>

          <section id="findings" className="mt-16 scroll-mt-28">
            <SectionLabel number="04" title="Findings" />
            <div className="mt-6 border border-line bg-surface p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <FileQuestion className="mt-0.5 shrink-0 text-alert" size={20} aria-hidden="true" />
                <div>
                  <p className="font-display text-xl font-semibold uppercase tracking-[-0.01em] text-paper">
                    {investigation.status === "PUBLISHED"
                      ? "Published material"
                      : "No findings published yet"}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                    {investigation.status === "PUBLISHED"
                      ? "This page is a published methodology guide. It does not contain institutional statistics, allegations, or unverified claims."
                      : "Nothing on this page should be read as a conclusion. Figures will appear here only after the underlying source, definition and calculation have been checked."}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="sources" className="mt-16 scroll-mt-28">
            <SectionLabel number="05" title="Supporting documents & sources" />
            <div className="mt-6 border-t border-line">
              {investigation.dataRequests.map((item) => (
                <div
                  key={item}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4"
                >
                  <p className="text-sm text-paper">{item}</p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Requested
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="/submit"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alert hover:text-paper"
            >
              Send a document <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </section>

          <section id="response" className="mt-16 scroll-mt-28">
            <SectionLabel number="06" title="Institutional response" />
            <div className="mt-6 flex items-start gap-4 border-l-2 border-alert bg-surface p-6">
              <Inbox className="mt-0.5 shrink-0 text-alert" size={20} aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-semibold uppercase text-paper">
                  Awaiting a response opportunity
                </p>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  Before publishing findings about a specific institution, we will give it a clear
                  opportunity to respond. No response has been requested for this open file yet.
                </p>
              </div>
            </div>
          </section>

          <section id="unanswered" className="mt-16 scroll-mt-28">
            <SectionLabel number="07" title="What remains unanswered" />
            <p className="mt-6 max-w-2xl text-base leading-[1.9] text-[#d6d5d0]">
              The questions listed in section 02 remain open. We are not treating a missing answer as
              evidence of a wrong answer. If you can provide material that resolves one of them, use
              the tip form.
            </p>
          </section>

          <section id="corrections" className="mt-16 scroll-mt-28">
            <SectionLabel number="08" title="Corrections & updates" />
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
              No corrections have been recorded for this file. Corrections are logged with a date and
              a description of the change.
            </p>
            <Link
              href="/corrections"
              className="link-underline mt-4 inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-paper"
            >
              View corrections policy →
            </Link>
          </section>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-line bg-surface p-5 sm:p-6">
            <p className="eyebrow">Contents</p>
            <nav className="mt-5" aria-label="On this page">
              <ul className="space-y-3">
                {SECTIONS.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-paper"
                    >
                      <span className="text-alert">{String(index + 1).padStart(2, "0")}</span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-6">
            <p className="eyebrow mb-4">Evidence labels</p>
            <EvidenceKey />
          </div>
        </aside>
      </div>
    </article>
  );
}

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[11px] text-alert">{number}</span>
      <h2 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-paper sm:text-3xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  );
}
