import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Imperium is an independent investigative collective focused on institutional transparency, accountability, and student experience.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Independence",
    body: "Imperium is not affiliated with the institutions it investigates. We do not publish paid placement, and we do not trade access for favourable coverage.",
  },
  {
    number: "02",
    title: "Evidence",
    body: "We separate verified facts, estimates, firsthand accounts, and unverified submissions. A claim does not become a fact because it is repeated often.",
  },
  {
    number: "03",
    title: "Context",
    body: "Numbers need definitions, dates, and denominators. We publish the conditions under which a figure is true rather than the figure alone.",
  },
  {
    number: "04",
    title: "Right of response",
    body: "Before publishing findings about a specific institution, we give it a clear opportunity to respond. Responses are presented with the same care as the original material.",
  },
  {
    number: "05",
    title: "Correction",
    body: "We log corrections with a date and a description of the change. We do not quietly rewrite published claims.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="border-b border-line">
        <div className="site-shell py-16 sm:py-24">
          <Reveal>
            <p className="eyebrow">About / Imperium</p>
            <h1 className="display mt-5 max-w-6xl text-[clamp(3rem,8vw,7.5rem)]">
              We question what others take for granted.
            </h1>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[#d6d5d0]">
              Imperium is an independent investigative collective focused on institutional
              transparency and accountability. We investigate the gap between what institutions
              promise and what people actually experience.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="site-shell py-16 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Mission</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Behind every claim, there&apos;s a story.</h2>
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                Our first area of work is placement data: the numbers institutions publish, the
                numbers they do not, and the experiences that sit between them.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-6 text-base leading-[1.9] text-[#d6d5d0]">
              <p>
                Colleges, universities and other institutions make public claims about outcomes,
                facilities, admissions and student life. Those claims shape decisions. They are also
                produced by the institution itself, often in a format designed to persuade rather
                than to inform.
              </p>
              <p>
                Imperium exists to ask what sits behind those claims. We read reports, collect
                documents, speak to people with firsthand experience, and publish only what we can
                describe with precision. When evidence is missing, we say so. When a source is
                anonymous, we label it as such.
              </p>
              <p>
                We are not a student union, a ranking body, or an official watchdog. We are an
                independent publication built on open methods. Our work is useful only if readers
                can check it, challenge it, and hold us to the same standard we apply to others.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="site-shell py-16 sm:py-24">
          <Reveal>
            <p className="eyebrow">Editorial principles</p>
            <h2 className="display mt-4 text-[clamp(2.5rem,5.5vw,4.75rem)]">
              How we work<span className="text-alert">.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.04}>
                <div className="h-full bg-surface p-6 sm:p-8">
                  <span className="font-mono text-[11px] text-alert">{principle.number}</span>
                  <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-[-0.02em] text-paper">
                    {principle.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="panel p-6 sm:p-8">
              <p className="eyebrow">Methodology</p>
              <p className="mt-5 text-base leading-relaxed text-[#d6d5d0]">
                We begin with a claim, not a conclusion. We record the source, date and definition of
                every figure. We check documents against other documents where possible. Firsthand
                accounts are published as accounts, never converted into statistics.
              </p>
              <Link
                href="/investigations/reading-a-placement-report"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
              >
                Read our field guide <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="panel p-6 sm:p-8">
              <p className="eyebrow">Contribute</p>
              <p className="mt-5 text-base leading-relaxed text-[#d6d5d0]">
                We welcome documents, data and firsthand accounts. You do not need to publish your
                identity to contribute, but we cannot promise absolute anonymity. Editors review
                every submission before publication and redact unnecessary personal details.
              </p>
              <Link
                href="/submit"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
              >
                Submit information <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
