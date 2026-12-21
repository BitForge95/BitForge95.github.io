import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function OpenSourceLedger() {
  return (
    <section id="open-source" className="mt-14">
      <h2 className="mb-6 border-b border-rule pb-2 font-sans text-[13px] font-medium text-muted">
        Open Source
      </h2>

      <ul className="space-y-4">
        {PORTFOLIO.openSource.map((entry) => (
          <li
            key={`${entry.period}-${entry.repos.map((r) => r.name).join("-")}`}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-[124px_minmax(0,1fr)] sm:items-baseline sm:gap-5"
          >
            <span className="font-mono text-[13px] text-muted tabular-nums">
              {entry.period}
            </span>
            <div className="text-[16px] leading-[1.6]">
              {entry.repos.map((repo, idx) => (
                <React.Fragment key={repo.name}>
                  {idx > 0 ? <span className="text-body"> &amp; </span> : null}
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-medium text-ink"
                  >
                    {repo.name}
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </React.Fragment>
              ))}
              <span className="text-body">
                : {entry.role}: {entry.detail}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
