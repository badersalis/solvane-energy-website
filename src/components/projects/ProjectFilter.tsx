"use client";

import { useState } from "react";
import type { ProjectCategory } from "@/content/projects";

type Filter = "all" | ProjectCategory;

/**
 * Filters server-rendered project cards in place. Every card is in the HTML,
 * so without JavaScript the full list is simply shown.
 */
export function ProjectFilter({
  label,
  filters,
  counts,
  countLabel,
  empty,
  children,
}: {
  label: string;
  filters: Record<Filter, string>;
  counts: Record<Filter, number>;
  countLabel: string;
  empty: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState<Filter>("all");
  const keys = Object.keys(filters) as Filter[];
  const n = counts[active];

  return (
    <div data-filter={active}>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={active === k}
            disabled={k !== "all" && counts[k] === 0}
            onClick={() => setActive(k)}
            className="min-h-11 rounded-full border border-ink/12 px-5 text-sm font-medium text-ink transition-colors hover:border-ink/40 disabled:opacity-40 aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white"
          >
            {filters[k]}
            <span className="tabular ml-2 text-xs opacity-60">{counts[k]}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {n === 0 ? empty : countLabel.replace("{n}", String(n))}
      </p>
      <style>{`[data-filter]:not([data-filter="all"]) [data-category]{display:none}
${keys.map((k) => `[data-filter="${k}"] [data-category="${k}"]{display:block}`).join("\n")}`}</style>
      <div className="mt-10">{children}</div>
    </div>
  );
}
