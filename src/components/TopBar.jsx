import React from "react";
import { Command, Moon, Sun } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function TopBar({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onNavigateSection,
  activeSlug,
}) {
  const { identity } = PORTFOLIO;

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-elevated)",
        borderColor: "var(--border-hairline)",
      }}
    >
      <div className="mx-auto flex max-w-[820px] items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection("top");
          }}
          className="inline-flex shrink-0 items-center gap-2 text-[13px] font-medium tracking-tight text-ink accent-link"
          aria-label={`${identity.name} — Home`}
        >
          <span className="inline-flex h-6 w-8 items-center justify-center rounded border border-hairline bg-surface font-mono text-[11px] font-semibold tracking-tight text-ink">
            {identity.monogram}
          </span>
          <span className="hidden sm:inline">{identity.name}</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex items-center gap-2.5 text-[12px] text-muted sm:gap-5 sm:text-[13px]"
        >
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("work");
            }}
            className={`accent-link ${activeSlug ? "text-ink" : ""}`}
          >
            Work
          </a>
          <a
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("index");
            }}
            className="accent-link"
          >
            Index
          </a>
          <a
            href="#background"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection("background");
            }}
            className="accent-link"
          >
            Background
          </a>
          <a
            href={identity.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="accent-link"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1 rounded border border-hairline bg-surface px-1.5 py-1 font-mono text-[11px] text-muted transition-colors hover:text-ink sm:px-2"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            title={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-7 w-7 items-center justify-center rounded border border-hairline bg-surface text-muted transition-colors hover:text-ink"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
