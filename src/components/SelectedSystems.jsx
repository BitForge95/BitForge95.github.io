import React from "react";
import { PORTFOLIO } from "../data/portfolio";

export default function SelectedSystems({ onOpenCaseStudy }) {
  return (
    <section id="systems" className="border-t border-rule pt-10 pb-14">
      <h2 className="font-serif text-[17px] font-semibold text-ink">
        Selected Systems
      </h2>

      <div className="mt-7 space-y-8">
        {PORTFOLIO.flagshipProjects.map((project) => (
          <article key={project.slug}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-[17.5px] font-medium text-ink">
                <a
                  href={`#/work/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCaseStudy(project.slug);
                  }}
                  className="editorial-link"
                >
                  {project.title}
                </a>
              </h3>
              <span className="font-mono text-[13px] text-muted tabular-nums">
                {project.marker}
              </span>
            </div>
            <p className="mt-1.5 text-[16px] leading-[1.6] text-muted">
              {project.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
