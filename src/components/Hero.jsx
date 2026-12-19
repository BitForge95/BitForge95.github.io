import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function Hero() {
  const { identity } = PORTFOLIO;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${identity.email}`;
    }
  }

  return (
    <section id="top" className="pb-14 pt-12 sm:pb-16 sm:pt-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[11px] text-muted">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: "var(--accent)" }}
          aria-hidden="true"
        />
        <span>{identity.status}</span>
      </div>

      <h1 className="mt-5 text-[28px] font-semibold leading-[1.15] tracking-heading text-ink sm:text-[34px]">
        {identity.name}
      </h1>

      <p className="mt-1.5 font-mono text-[13px] text-muted tabular-nums">
        {identity.affiliation}
      </p>

      <p className="mt-5 max-w-[65ch] text-[15px] leading-[1.65] text-ink">
        {identity.positioning}
      </p>
      <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.65] text-muted">
        {identity.subPositioning}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <a
          href={identity.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-ink px-3.5 py-1.5 text-[13px] font-medium text-canvas transition-opacity hover:opacity-90"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Resume</span>
        </a>

        <a
          href={identity.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink accent-link"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        </a>

        <a
          href={identity.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-hairline bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink accent-link"
        >
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface px-3.5 py-1.5 text-[13px] font-medium text-ink accent-link"
        >
          {copied ? (
            <Check
              className="h-3.5 w-3.5"
              style={{ color: "var(--accent)" }}
              aria-hidden="true"
            />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          )}
          <span>{copied ? "Copied" : "Copy Email"}</span>
        </button>

        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${identity.email} to clipboard` : ""}
        </span>
      </div>
    </section>
  );
}
