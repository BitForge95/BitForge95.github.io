import React, { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function EngineeringIndex({ onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return PORTFOLIO.engineeringIndex;
    return PORTFOLIO.engineeringIndex.filter(
      (item) =>
        item.category === activeFilter || item.tags.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <section id="index" className="hairline-rule py-14 sm:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 className="text-[19px] font-semibold tracking-heading text-ink">
            Engineering Index
          </h2>
          <p className="mt-1 text-[14px] text-muted">
            Additional systems, security implementations, ML pipelines, and hardware builds.
          </p>
        </div>
        <span className="font-mono text-[12px] text-muted tabular-nums">
          {String(filteredItems.length).padStart(2, "0")} /{" "}
          {String(PORTFOLIO.engineeringIndex.length).padStart(2, "0")}
        </span>
      </div>

      <div
        className="mt-5 flex flex-wrap gap-1.5"
        role="group"
        aria-label="Filter engineering index by discipline"
      >
        {PORTFOLIO.indexFilters.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "All"
              ? PORTFOLIO.engineeringIndex.length
              : PORTFOLIO.engineeringIndex.filter(
                  (i) => i.category === filter || i.tags.includes(filter)
                ).length;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[12px] tabular-nums transition-colors"
              style={{
                borderColor: isActive
                  ? "var(--accent)"
                  : "var(--border-hairline)",
                backgroundColor: isActive
                  ? "var(--bg-surface)"
                  : "transparent",
                color: isActive ? "var(--ink-primary)" : "var(--ink-secondary)",
              }}
            >
              {isActive ? (
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                  aria-hidden="true"
                />
              ) : null}
              <span>{filter}</span>
              <span className="text-[11px]">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-hairline bg-surface">
        <ul className="divide-y divide-hairline">
          {filteredItems.map((item) => (
            <li
              key={item.id}
              className="px-4 py-3.5 transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="text-[14px] font-medium text-ink">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {item.stack}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.55] text-muted">
                    {item.summary}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3 font-mono text-[12px] tabular-nums sm:justify-end">
                  <span className="text-muted">{item.year}</span>

                  {item.caseStudySlug ? (
                    <a
                      href={`#/work/${item.caseStudySlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCaseStudy(item.caseStudySlug);
                      }}
                      className="inline-flex items-center gap-0.5 text-ink accent-link"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}

                  {item.github ? (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-muted accent-link"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}

                  {item.live ? (
                    <a
                      href={item.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-muted accent-link"
                    >
                      <span>{item.liveLabel || "Live"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
