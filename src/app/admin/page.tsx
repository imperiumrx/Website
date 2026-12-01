import type { Metadata } from "next";
import { AdminInbox } from "@/components/admin-inbox";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Editor inbox",
  description: "Restricted editor area for reviewing Imperium tips.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};

export default function AdminPage() {
  return (
    <div className="site-shell py-16 sm:py-24">
      <Reveal>
        <div className="border-b border-line pb-10">
          <p className="eyebrow">Restricted / editors only</p>
          <h1 className="display mt-5 text-[clamp(3rem,7vw,6rem)]">Editor inbox.</h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Submission details are never exposed on public pages. Access requires the configured
            editor token and is limited to this inbox.
          </p>
        </div>
      </Reveal>

      <div className="mt-12">
        <AdminInbox />
      </div>
    </div>
  );
}
