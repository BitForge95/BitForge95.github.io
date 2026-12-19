import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function Footer({ onOpenCommandPalette }) {
  const { identity } = PORTFOLIO;

  return (
    <footer className="hairline-rule py-10 text-[13px] text-muted">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[12px]">
          <span>Built with React + Tailwind CSS</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="text-muted accent-link"
          >
            Press ⌘K
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[13px]">
          <a
            href={identity.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 accent-link"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={identity.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 accent-link"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${identity.email}`}
            className="accent-link"
          >
            {identity.email}
          </a>
          <a
            href={identity.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-link"
          >
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
