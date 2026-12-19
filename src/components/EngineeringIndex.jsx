import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function EngineeringIndex() {
  return (
    <section id="index" className="border-t border-rule pt-10 pb-14">
      <h2 className="font-serif text-[17px] font-semibold text-ink">
        Other Work
      </h2>

      <ul className="mt-6 space-y-4">
        {PORTFOLIO.otherWork.map((item) => (
          <li
            key={item.name}
            className="text-[16px] leading-[1.6] text-muted"
          >
            <span className="font-mono text-[13px] text-muted tabular-nums">
              {item.year}
            </span>
            {" · "}
            {item.url ? (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-medium text-ink"
              >
                {item.name}
              </a>
            ) : (
              <span className="font-medium text-ink">{item.name}</span>
            )}
            {" — "}
            <span>{item.note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
