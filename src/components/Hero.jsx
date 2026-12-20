import React, { useEffect, useRef, useState } from "react";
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
    <section id="top" className="pb-4">
      <div className="space-y-4 text-[17.5px] leading-[1.65] text-ink">
        {identity.introParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <p className="pt-1 font-sans text-[14.5px] leading-[1.65] text-body">
          <a
            href={identity.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-ink"
          >
            Resume (PDF)
          </a>
          <span className="text-muted">{" · "}</span>
          <a
            href={identity.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-ink"
          >
            GitHub
          </a>
          <span className="text-muted">{" · "}</span>
          <a
            href={identity.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-ink"
          >
            LinkedIn
          </a>
          <span className="text-muted">{" · "}</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="editorial-link font-mono text-[13.5px] text-ink"
          >
            {identity.email}
          </button>
          {copied ? (
            <span className="ml-1.5 font-sans text-[13.5px] text-accent">
              (copied)
            </span>
          ) : null}
          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${identity.email} to clipboard` : ""}
          </span>
        </p>
      </div>
    </section>
  );
}
