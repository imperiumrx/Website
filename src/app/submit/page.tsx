import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { TipForm } from "@/components/tip-form";

export const metadata: Metadata = {
  title: "Submit a Tip",
  description:
    "Send documents, placement data or firsthand experiences to Imperium. Editors review every submission before publication.",
  alternates: { canonical: "/submit" },
  robots: { index: false, follow: true },
};

const NOTES = [
  {
    title: "Review before publication",
    body: "No submission is published automatically. An editor checks the material, its source, and whether personal details need redaction.",
  },
  {
    title: "Private storage",
    body: "Submissions and attachments are stored outside the public website directory. Editor access is restricted by an access token.",
  },
  {
    title: "Honest limits",
    body: "We do not promise absolute anonymity or end-to-end encryption. Transport depends on the hosting environment, and a determined platform operator could access stored files.",
  },
];

export default function SubmitPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Contribute / tip line</p>
          <h1 className="display mt-5 max-w-5xl text-[clamp(3rem,8vw,7.5rem)]">
            Tell us what you know<span className="text-alert">.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted">
            Have documents, placement data, firsthand experiences or information about an
            institutional issue? Share it with Imperium. You can leave contact details blank.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <Reveal>
          <TipForm />
        </Reveal>

        <Reveal delay={0.1}>
          <aside className="space-y-6">
            <div className="border border-line bg-surface p-6">
              <p className="eyebrow">Before you send</p>
              <ul className="mt-5 space-y-4">
                {NOTES.map((note, index) => (
                  <li key={note.title} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-alert">
                      0{index + 1} / {note.title}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{note.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-alert bg-panel p-6">
              <p className="font-display text-lg font-semibold uppercase text-paper">
                Redact before uploading
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Remove names, roll numbers, phone numbers, addresses and other details that are not
                needed to understand the evidence.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-muted">
              Read the{" "}
              <a href="/privacy" className="text-paper underline decoration-alert underline-offset-4">
                privacy policy
              </a>{" "}
              and{" "}
              <a href="/standards" className="text-paper underline decoration-alert underline-offset-4">
                editorial standards
              </a>{" "}
              before contributing.
            </p>
          </aside>
        </Reveal>
      </div>
    </div>
  );
}
