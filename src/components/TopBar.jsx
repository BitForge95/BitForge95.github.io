import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function TopBar({ onNavigateSection }) {
  const { identity } = PORTFOLIO;

  return (
    <header className="pb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="font-serif text-[19px] font-semibold leading-snug text-ink">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("top");
            }}
            className="no-underline hover:text-accent transition-colors duration-150"
          >
            {identity.name}
          </a>
        </h1>

        <nav
          aria-label="Primary"
          className="flex items-baseline gap-5 font-sans text-[14px] text-muted"
        >
          <a
            href="#systems"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("systems");
            }}
            className="editorial-link"
          >
            Systems
          </a>
          <a
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("index");
            }}
            className="editorial-link"
          >
            Index
          </a>
          <a
            href={identity.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
