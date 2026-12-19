import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function TechnicalStack() {
  return (
    <section id="stack" className="hairline-rule py-14 sm:py-16">
      <h2 className="text-[19px] font-semibold tracking-heading text-ink">
        Technical Stack
      </h2>

      <div className="mt-6 overflow-hidden rounded-lg border border-hairline bg-surface">
        <dl className="divide-y divide-hairline">
          {PORTFOLIO.stackTable.map((row) => (
            <div
              key={row.category}
              className="grid grid-cols-1 gap-1.5 px-4 py-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
            >
              <dt className="font-mono text-[12px] font-medium text-muted">
                {row.category}
              </dt>
              <dd className="font-mono text-[12.5px] leading-[1.6] text-ink">
                {row.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
