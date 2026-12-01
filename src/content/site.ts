const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE = {
  name: "IMPERIUM",
  tagline: "Question everything. Verify everything.",
  description:
    "An independent investigative collective examining the gap between institutional claims and lived experience.",
  // Set NEXT_PUBLIC_SITE_URL before building production. The fallback keeps
  // local builds usable but is not a real public domain.
  url: (configuredSiteUrl || "https://imperium.example").replace(/\/+$/, ""),
  footerTagline: "NO BLIND TRUST. NO MANUFACTURED OUTRAGE.",
  statusLine: "INDEPENDENT. ALWAYS.",
} as const;

export const CATEGORIES = [
  { slug: "placements", label: "Placements" },
  { slug: "admissions", label: "Admissions" },
  { slug: "academics", label: "Academics" },
  { slug: "fees", label: "Fees" },
  { slug: "infrastructure", label: "Infrastructure" },
  { slug: "administration", label: "Administration" },
  { slug: "student-experiences", label: "Student experiences" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((category) => category.slug === slug)?.label ?? slug;
}

export const NAV_LINKS = [
  { href: "/investigations", label: "Investigations" },
  { href: "/reports", label: "Reports" },
  { href: "/submit", label: "Submit a Tip" },
  { href: "/about", label: "About" },
] as const;
