import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function BackgroundLedger() {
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
              {entry.detail ? (
                <span className="text-body">: {entry.detail}</span>
              ) : null}
              {entry.url ? (
                <>
                  {" "}
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-mono text-[12.5px] text-muted"
                  >
                    repo ↗
                  </a>
                </>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
