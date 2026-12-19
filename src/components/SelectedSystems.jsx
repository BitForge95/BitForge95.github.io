import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function SelectedSystems({ onOpenCaseStudy }) {
  return (
    <section id="work" className="hairline-rule py-14 sm:py-16">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h2 className="text-[19px] font-semibold tracking-heading text-ink">
            Selected Systems
          </h2>
          <p className="mt-1 text-[14px] text-muted">
            Flagship projects with architecture diagrams, engineering tradeoffs, and verification notes.
          </p>
        </div>
        <span className="font-mono text-[12px] text-muted tabular-nums">
          {String(PORTFOLIO.flagshipProjects.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-7 grid gap-4">
        {PORTFOLIO.flagshipProjects.map((project) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="surface-panel rounded-lg p-5 transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[12px] text-muted tabular-nums">
                  {project.index}
                </span>
                <h3 className="text-[16px] font-semibold tracking-heading text-ink">
                  <a
                    href={`#/work/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCaseStudy(project.slug);
                    }}
                    className="accent-link"
                  >
                    {project.title}
                  </a>
                </h3>
              </div>
              <span className="font-mono text-[12px] text-muted tabular-nums">
                {project.period}
              </span>
            </div>

            <p className="mt-2 text-[14px] leading-[1.6] text-ink">
              {project.summary}
            </p>

            <p className="mt-2 text-[13px] leading-[1.55] text-muted">
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Outcome:{" "}
              </span>
              {project.outcome}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 hairline-rule">
              <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} stack`}>
                {project.stack.slice(0, 5).map((chip) => (
                  <li
                    key={chip}
                    className="rounded border border-hairline px-2 py-0.5 font-mono text-[11px] text-muted"
                    style={{ backgroundColor: "var(--bg-subtle)" }}
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 text-[13px] font-medium">
                <a
                  href={`#/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(project.slug);
                  }}
                  className="inline-flex items-center gap-1 text-ink accent-link"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {project.links.github ? (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-muted accent-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {project.links.live ? (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-muted accent-link"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
