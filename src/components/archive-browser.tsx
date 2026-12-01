"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { InvestigationRow } from "@/components/investigation-row";
import { INVESTIGATIONS, type InvestigationStatus } from "@/content/investigations";
import { CATEGORIES } from "@/content/site";

const STATUSES: InvestigationStatus[] = [
  "RESEARCH IN PROGRESS",
  "SCOPING",
  "AWAITING VERIFICATION",
  "PUBLISHED",
];

type SortOrder = "newest" | "oldest" | "id";

export function ArchiveBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState<SortOrder>("newest");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = INVESTIGATIONS.filter((item) => {
      const matchesQuery =
        !needle ||
        `${item.title} ${item.summary} ${item.category} ${item.id}`.toLowerCase().includes(needle);
      const matchesCategory = category === "all" || item.category === category;
      const matchesStatus = status === "all" || item.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });

    return filtered.sort((a, b) => {
      if (sort === "id") return a.id.localeCompare(b.id);
      const aDate = a.publishedAt ?? "2026-11-27";
      const bDate = b.publishedAt ?? "2026-11-27";
      return sort === "newest" ? bDate.localeCompare(aDate) : aDate.localeCompare(bDate);
    });
  }, [query, category, status, sort]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setStatus("all");
    setSort("newest");
  };

  const hasFilters = query || category !== "all" || status !== "all" || sort !== "newest";

  return (
    <div>
      <div className="border border-line bg-surface p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <label htmlFor="archive-search" className="field-label">
              Search the archive
            </label>
            <div className="relative">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, category or file number"
                className="field pl-10"
              />
            </div>
          </div>

          <div>
            <label htmlFor="archive-category" className="field-label">
              Category
            </label>
            <select
              id="archive-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="field"
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="archive-status" className="field-label">
              Status
            </label>
            <select
              id="archive-status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="field"
            >
              <option value="all">All statuses</option>
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="archive-sort" className="field-label">
              Sort
            </label>
            <select
              id="archive-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOrder)}
              className="field"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="id">File number</option>
            </select>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            {results.length} {results.length === 1 ? "entry" : "entries"}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alert hover:text-paper"
            >
              <X size={12} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-10">
        {results.length > 0 ? (
          results.map((item, index) => (
            <InvestigationRow key={item.slug} investigation={item} index={index} compact />
          ))
        ) : (
          <div className="border border-line bg-surface p-10 text-center">
            <p className="font-display text-2xl font-semibold uppercase text-paper">
              No matching entries
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              Try a different search term or clear the filters. The archive only contains material
              we can describe accurately.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
