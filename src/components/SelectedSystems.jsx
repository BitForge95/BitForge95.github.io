import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function SelectedSystems({ onOpenCaseStudy }) {
  return (
    <section id="systems" className="mt-14">
      <h2 className="mb-6 border-b border-rule pb-2 font-sans text-[13px] font-medium text-muted">
        Selected Systems
      </h2>

      <div className="space-y-8">
        {PORTFOLIO.flagshipProjects.map((project) => (
          <article key={project.slug}>
            <div className="flex flex-col gap-0.5 min-[520px]:flex-row min-[520px]:items-baseline min-[520px]:justify-between min-[520px]:gap-4">
              <h3 className="font-serif text-[17.5px] font-medium text-ink">
                <a
                  href={`#/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(project.slug);
                  }}
                  className="group editorial-link inline-flex items-baseline"
                >
                  <span>{project.title}</span>
                  <span className="system-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </h3>
              <span className="font-mono text-[13px] text-muted tabular-nums">
                {project.marker}
              </span>
            </div>
            <p className="mt-1.5 text-[16.5px] leading-[1.6] text-body">
              {project.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
