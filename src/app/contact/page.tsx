import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to contact Imperium about tips, corrections, privacy requests or responses.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  {
    title: "Tips and documents",
    body: "Use the tip form. You can leave contact details blank. Redact unnecessary personal information before uploading files.",
    href: "/submit",
    cta: "Open tip form",
  },
  {
    title: "Corrections",
    body: "Use the tip form with 'correction' in the subject and name the page and claim you believe is wrong.",
    href: "/corrections",
    cta: "Read corrections policy",
  },
  {
    title: "Institutional responses",
    body: "Institutions can use the tip form with 'institutional response' in the subject. We will record the response and publish it with the relevant report.",
    href: "/standards",
    cta: "Read editorial standards",
  },
  {
    title: "Privacy requests",
    body: "Use the tip form with 'privacy request' in the subject and include your submission reference.",
    href: "/privacy",
    cta: "Read privacy policy",
  },
];

export default function ContactPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Contact / Imperium</p>
          <h1 className="display mt-5 text-[clamp(3rem,7vw,6.5rem)]">Get in touch.</h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted">
            We do not publish a public inbox in this build. Use the appropriate channel below so
            material reaches the right place and is handled consistently.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
        {CHANNELS.map((channel, index) => (
          <Reveal key={channel.title} delay={index * 0.04}>
            <div className="flex h-full flex-col bg-surface p-6 sm:p-8">
              <span className="font-mono text-[10px] text-alert">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-6 font-display text-2xl font-semibold uppercase tracking-[-0.01em] text-paper">
                {channel.title}
              </h2>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{channel.body}</p>
              <Link
                href={channel.href}
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
              >
                {channel.cta} <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
