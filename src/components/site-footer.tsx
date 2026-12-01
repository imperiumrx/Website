import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/content/site";

const FOOTER_GROUPS = [
  {
    title: "Publication",
    links: [
      { href: "/investigations", label: "Investigations" },
      { href: "/reports", label: "Reports" },
      { href: "/about", label: "About Imperium" },
    ],
  },
  {
    title: "Contribute",
    links: [
      { href: "/submit", label: "Submit a Tip" },
      { href: "/standards", label: "Editorial Standards" },
      { href: "/corrections", label: "Corrections Policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-ink">
      <div className="site-shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-alert">
                <span className="font-display text-base font-bold text-alert">I</span>
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-[0.18em]">
                Imperium
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.description}
            </p>
            <p className="mt-8 font-display text-lg font-bold uppercase tracking-[-0.02em] text-paper sm:text-2xl">
              {SITE.footerTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="eyebrow mb-5">{group.title}</p>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={13}
                          className="text-alert opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Imperium — Independent investigative collective</span>
          <span>No blind trust. No manufactured outrage.</span>
        </div>
      </div>
    </footer>
  );
}
