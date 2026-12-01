import type { MetadataRoute } from "next";
import { INVESTIGATIONS } from "@/content/investigations";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");

  const publicPages = [
    { path: "/", priority: 1, frequency: "weekly" as const },
    { path: "/investigations", priority: 0.9, frequency: "weekly" as const },
    { path: "/reports", priority: 0.8, frequency: "weekly" as const },
    { path: "/about", priority: 0.7, frequency: "monthly" as const },
    { path: "/standards", priority: 0.6, frequency: "monthly" as const },
    { path: "/corrections", priority: 0.6, frequency: "monthly" as const },
    { path: "/privacy", priority: 0.5, frequency: "yearly" as const },
    { path: "/contact", priority: 0.5, frequency: "yearly" as const },
  ];

  return [
    ...publicPages.map((page) => ({
      url: `${base}${page.path}`,
      lastModified: new Date("2026-11-27T00:00:00Z"),
      changeFrequency: page.frequency,
      priority: page.priority,
    })),
    ...INVESTIGATIONS.map((investigation) => ({
      url: `${base}/investigations/${investigation.slug}`,
      lastModified: new Date(investigation.publishedAt ?? "2026-11-27"),
      changeFrequency: "weekly" as const,
      priority: investigation.status === "PUBLISHED" ? 0.8 : 0.6,
    })),
  ];
}
