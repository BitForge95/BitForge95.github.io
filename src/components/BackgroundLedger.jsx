import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function BackgroundLedger() {
  return (
    <section id="background" className="hairline-rule py-14 sm:py-16">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-[19px] font-semibold tracking-heading text-ink">
            Achievements &amp; Background
          </h2>
          <p className="mt-1 text-[14px] text-muted">
            Chronological record of filings, open-source maintenance, competitions, and academics.
          </p>
        </div>
        <span className="font-mono text-[12px] text-muted tabular-nums">
          {String(PORTFOLIO.ledger.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-6 divide-y divide-hairline border-y border-hairline">
        {PORTFOLIO.ledger.map((entry) => (
          <div
            key={`${entry.period}-${entry.title}`}
            className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-6"
          >
            <div className="font-mono text-[12px] text-muted tabular-nums pt-0.5">
              {entry.period}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[14px] font-medium text-ink">
                  {entry.title}
                </h3>
                {entry.link ? (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[11px] text-muted accent-link"
                  >
                    <span>{entry.linkLabel || "Verify"}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              <p className="mt-1 text-[13px] leading-[1.6] text-muted">
                {entry.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
