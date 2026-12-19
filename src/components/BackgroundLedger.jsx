import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function BackgroundLedger() {
  return (
    <section id="background" className="border-t border-rule pt-10 pb-14">
      <h2 className="font-serif text-[17px] font-semibold text-ink">
        Background
      </h2>

      <ul className="mt-6 space-y-3.5">
        {PORTFOLIO.background.map((entry) => (
          <li
            key={`${entry.period}-${entry.text}`}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-[124px_minmax(0,1fr)] sm:items-baseline sm:gap-5"
          >
            <span className="font-mono text-[13px] text-muted tabular-nums">
              {entry.period}
            </span>
            <span className="text-[16px] leading-[1.6] text-ink">
              {entry.text}
              {entry.url ? (
                <>
                  {" "}
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-sans text-[13.5px] text-muted"
                  >
                    repo ↗
                  </a>
                </>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
