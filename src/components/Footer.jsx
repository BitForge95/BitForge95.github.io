import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function Footer({ theme, onToggleTheme }) {
  const { identity } = PORTFOLIO;

  return (
    <footer className="border-t border-rule pt-6 pb-16 font-sans text-[13px] text-muted">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <span>
          {identity.name} · {identity.location}
        </span>

        <button
          type="button"
          onClick={onToggleTheme}
          className="editorial-link font-sans text-[13px] text-muted"
        >
          {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
        </button>
      </div>
    </footer>
  );
}
