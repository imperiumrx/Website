import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Imperium handles information submitted through its tip line.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS = [
  {
    title: "What we collect",
    body: "When you submit a tip we receive the fields you enter: subject, institution, category, description, an optional contact method, and any files you choose to attach. We also record a submission reference, a timestamp, and basic technical information needed to prevent abuse.",
  },
  {
    title: "Where it is stored",
    body: "In this implementation, submissions and attachments are written to a private directory on the application server, outside the public website folder. Editor access is restricted by a server-side access token. If the site is deployed on a serverless platform, this storage must be replaced with a private object store and database before production use.",
  },
  {
    title: "Who can see it",
    body: "Only editors with the configured access token can open submissions. Submission details are not exposed in public pages, sitemaps, search indexes, or APIs available to visitors.",
  },
  {
    title: "What we do not promise",
    body: "We do not promise absolute anonymity, end-to-end encryption, or that a platform operator cannot access stored material. Transport security depends on the hosting environment. Do not submit information you are not permitted to share.",
  },
  {
    title: "How we use it",
    body: "Material is used only to review, verify and report on a story. We redact unnecessary personal details before publication. A submission is never published automatically; an editor reviews it first.",
  },
  {
    title: "Retention and requests",
    body: "We keep submitted material only as long as it is needed for review and verification. You can ask us to delete a submission by using the tip form with 'privacy request' in the subject and including your submission reference. We will confirm what we can do without compromising an ongoing investigation.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Policy / privacy</p>
          <h1 className="display mt-5 text-[clamp(3rem,7vw,6.5rem)]">Privacy policy.</h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
            This policy explains what happens to information you send to Imperium. It is written to
            describe the system as it actually works, not as we might wish it worked.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 max-w-3xl">
        {SECTIONS.map((section, index) => (
          <Reveal key={section.title} delay={index * 0.03}>
            <section className="grid gap-4 border-b border-line py-8 sm:grid-cols-[60px_1fr]">
              <span className="font-mono text-[11px] text-alert">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold uppercase tracking-[-0.01em] text-paper">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-[1.85] text-[#d6d5d0]">{section.body}</p>
              </div>
            </section>
          </Reveal>
        ))}

        <Link
          href="/submit"
          className="mt-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-alert hover:text-paper"
        >
          Go to tip form <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
