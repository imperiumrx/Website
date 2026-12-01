"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 16);
      if (menuOpen) {
        lastY = currentY;
        return;
      }
      if (currentY > 140 && currentY > lastY + 6) setHidden(true);
      if (currentY < lastY - 6) setHidden(false);
      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-ink/95 transition-transform duration-300",
        scrolled || menuOpen ? "border-line" : "border-transparent",
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="site-shell flex h-16 items-center justify-between gap-6 sm:h-[72px]">
        <Link
          href="/"
          className="group flex items-center gap-3"
        >
          <span className="relative flex h-7 w-7 items-center justify-center border border-alert">
            <span className="font-display text-sm font-bold text-alert">I</span>
          </span>
          <span className="font-display text-base font-bold uppercase tracking-[0.18em] text-paper sm:text-lg">
            Imperium
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setHidden(false)}
                className={cn(
                  "link-underline font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                  active ? "text-alert" : "text-muted hover:text-paper",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-alert" aria-hidden="true" />
            {SITE.statusLine}
          </span>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center border border-line text-paper lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-line bg-ink lg:hidden"
          aria-label="Mobile"
        >
          <div className="site-shell flex flex-col py-2">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMenuOpen(false);
                  setHidden(false);
                }}
                className="flex items-center justify-between border-b border-line/70 py-4 last:border-b-0"
              >
                <span className="font-display text-xl font-semibold uppercase tracking-[-0.02em] text-paper">
                  {link.label}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  0{index + 1} / {pathname === link.href ? "ACTIVE" : "OPEN"}
                </span>
              </Link>
            ))}
            <div className="flex items-center gap-2 py-5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-alert" aria-hidden="true" />
              {SITE.statusLine}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
