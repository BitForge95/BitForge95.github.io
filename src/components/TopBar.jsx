import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function TopBar({ onNavigateSection, isCaseStudy = false }) {
  const { identity } = PORTFOLIO;

  const brandContent = (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        onNavigateSection("top");
      }}
      className="no-underline text-ink transition-colors duration-150 hover:text-accent"
    >
      {identity.name}
    </a>
  );

  return (
    <header className="pb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        {isCaseStudy ? (
          <div className="font-serif text-[19px] font-semibold leading-snug text-ink">
            {brandContent}
          </div>
        ) : (
          <h1 className="font-serif text-[19px] font-semibold leading-snug text-ink">
            {brandContent}
          </h1>
        )}

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-sans text-[14px] text-muted sm:gap-x-5"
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
            href="#open-source"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("open-source");
            }}
            className="editorial-link"
          >
            Open Source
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
