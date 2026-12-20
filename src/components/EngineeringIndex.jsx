import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function EngineeringIndex() {
  return (
    <section id="index" className="mt-14">
      <h2 className="mb-6 border-b border-rule pb-2 font-sans text-[13px] font-medium text-muted">
        Other Work
      </h2>

      <ul className="space-y-4">
        {PORTFOLIO.otherWork.map((item) => (
          <li
            key={item.name}
            className="grid grid-cols-1 gap-0.5 sm:grid-cols-[124px_minmax(0,1fr)] sm:items-baseline sm:gap-5"
          >
            <span className="font-mono text-[13px] text-muted tabular-nums">
              {item.year}
            </span>
            <div className="text-[16px] leading-[1.6]">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-medium text-ink"
                >
                  {item.name}
                  <span aria-hidden="true"> ↗</span>
                </a>
              ) : (
                <span className="font-medium text-ink">{item.name}</span>
              )}
              <span className="text-body">: {item.note}</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
