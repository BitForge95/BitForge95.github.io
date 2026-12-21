import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function BackgroundLedger({ onOpenCaseStudy }) {
  return (
    <section id="background" className="mt-14 pb-14">
      <h2 className="mb-6 border-b border-rule pb-2 font-sans text-[13px] font-medium text-muted">
        Background
      </h2>

      <ul className="space-y-4">
        {PORTFOLIO.background.map((entry) => (
          <li
            key={`${entry.period}-${entry.title}`}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-[124px_minmax(0,1fr)] sm:items-baseline sm:gap-5"
          >
            <span className="font-mono text-[13px] text-muted tabular-nums">
              {entry.period}
            </span>
            <div className="text-[16px] leading-[1.6]">
              <span className="font-medium text-ink">{entry.title}</span>
              {entry.caseStudySlug ? (
                <span className="text-body">
                  : {entry.detailPrefix}
                  <a
                    href={`#/work/${entry.caseStudySlug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(entry.caseStudySlug);
                    }}
                    className="editorial-link font-medium text-ink"
                  >
                    {entry.caseStudyLabel}
                  </a>
                  {entry.detailSuffix}
                </span>
              ) : entry.detail ? (
                <span className="text-body">: {entry.detail}</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
