import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function CaseStudyView({
  project,
  onBack,
  onOpenCaseStudy,
}) {
  const projects = PORTFOLIO.flagshipProjects;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? projects[idx - 1] : null;
  const nextProject = idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <motion.article
      key={project.slug}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 sm:py-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted accent-link"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Work</span>
        </button>

        <div className="flex items-center gap-3 font-mono text-[12px] text-muted tabular-nums">
          <span>Case Study {project.index}</span>
          <span>·</span>
          <span>{project.period}</span>
        </div>
      </div>

      <header className="mt-6 pb-8 border-b border-hairline">
        <h1 className="text-[26px] font-semibold leading-[1.18] tracking-heading text-ink sm:text-[32px]">
          {project.title}
        </h1>
        <p className="mt-1.5 font-mono text-[13px] text-muted">
          {project.subtitle}
        </p>
        <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.65] text-ink">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {project.stack.map((chip) => (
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
            {project.links.github ? (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-hairline bg-surface px-3 py-1 text-ink accent-link"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
            ) : null}
            {project.links.live ? (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded border border-hairline bg-surface px-3 py-1 text-ink accent-link"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-lg border border-hairline bg-surface p-4 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Scope
            </dt>
            <dd className="mt-0.5 text-ink">{project.caseStudy.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Runtime &amp; Boundaries
            </dt>
            <dd className="mt-0.5 font-mono text-[12px] text-ink">
              {project.caseStudy.environment}
            </dd>
          </div>
        </dl>
      </header>

      <section className="mt-8 space-y-8">
        <div>
          <h2 className="text-[16px] font-semibold tracking-heading text-ink">
            1. Problem
          </h2>
          <p className="mt-2.5 max-w-[68ch] text-[15px] leading-[1.65] text-muted">
            {project.caseStudy.problem}
          </p>
        </div>

        <div>
          <h2 className="text-[16px] font-semibold tracking-heading text-ink">
            2. System Architecture
          </h2>
          <div className="mt-3">
            <ArchitectureDiagram id={project.caseStudy.diagramId} />
          </div>
        </div>

        <div>
          <h2 className="text-[16px] font-semibold tracking-heading text-ink">
            3. Key Engineering Decisions &amp; Tradeoffs
          </h2>
          <div className="mt-3 space-y-3">
            {project.caseStudy.decisions.map((item) => (
              <div
                key={item.title}
                className="surface-panel rounded-lg p-4"
              >
                <h3 className="text-[14px] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[16px] font-semibold tracking-heading text-ink">
            4. Verification &amp; Outcome
          </h2>
          <ul className="mt-3 space-y-2.5">
            {project.caseStudy.verification.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 text-[14px] leading-[1.6] text-ink"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav
        aria-label="Case study pagination"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6 text-[13px]"
      >
        {prevProject ? (
          <a
            href={`#/work/${prevProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenCaseStudy(prevProject.slug);
            }}
            className="inline-flex items-center gap-1.5 text-muted accent-link"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{prevProject.title}</span>
          </a>
        ) : (
          <span />
        )}

        {nextProject ? (
          <a
            href={`#/work/${nextProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenCaseStudy(nextProject.slug);
            }}
            className="inline-flex items-center gap-1.5 text-ink accent-link"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </nav>
    </motion.article>
  );
}
