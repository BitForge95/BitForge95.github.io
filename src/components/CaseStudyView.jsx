import React from "react";
import { PORTFOLIO } from "../data/portfolio";

function SidenoteRef({ n }) {
  return (
    <sup className="ml-0.5 font-mono text-[11px] font-medium text-accent tabular-nums">
      [{n}]
    </sup>
  );
}

function SidenoteMargin({ sidenote }) {
  if (!sidenote) return null;
  return (
    <aside
      aria-label={`Margin note ${sidenote.n}`}
      className="mt-2.5 mb-2 border-l border-rule pl-3 font-sans text-[13px] leading-[1.5] text-muted lg:col-start-2 lg:my-0 lg:border-l-0 lg:pl-0"
    >
      <span className="mr-1.5 font-mono text-[11px] font-medium text-accent tabular-nums">
        [{sidenote.n}]
      </span>
      <span>{sidenote.text}</span>
    </aside>
  );
}

export default function CaseStudyView({
  project,
  onBack,
  onOpenCaseStudy,
}) {
  const { caseStudy } = project;
  const projects = PORTFOLIO.flagshipProjects;
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? projects[idx - 1] : null;
  const nextProject =
    idx >= 0 && idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <article className="pb-16 [overflow-wrap:anywhere]">
      {/* 1. Static back link + Title + 1-line factual metadata */}
      <header className="max-w-[62ch] pb-10 border-b border-rule">
        <p className="font-sans text-[14px] text-muted">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="editorial-link"
          >
            ← Back to index
          </a>
        </p>

        <h1 className="mt-7 font-serif text-[26px] font-semibold leading-[1.2] text-ink sm:text-[30px]">
          {project.title}
        </h1>

        <p className="mt-2 font-sans text-[14px] leading-[1.6] text-muted">
          <span className="font-mono text-[13px] tabular-nums">
            {caseStudy.date}
          </span>
          {" · "}
          <span>{caseStudy.scope}</span>
          {caseStudy.repoUrl ? (
            <>
              {" · "}
              <a
                href={caseStudy.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-mono text-[13px] text-ink"
              >
                {caseStudy.repoLabel} ↗
              </a>
            </>
          ) : caseStudy.repoNote ? (
            <>
              {" · "}
              <span>{caseStudy.repoNote}</span>
            </>
          ) : null}
        </p>
      </header>

      <div className="mt-10 space-y-12">
        {/* 2. Problem & Constraints */}
        <section>
          <div className="lg:grid lg:grid-cols-[minmax(0,62ch)_240px] lg:gap-x-12">
            <h2 className="font-serif text-[19px] font-semibold text-ink lg:col-start-1">
              Problem &amp; Constraints
            </h2>
          </div>

          <div className="mt-4 space-y-5">
            {caseStudy.problem.map((para) => (
              <div
                key={para.text}
                className="lg:grid lg:grid-cols-[minmax(0,62ch)_240px] lg:items-start lg:gap-x-12"
              >
                <p className="text-[17.5px] leading-[1.65] text-ink lg:col-start-1">
                  {para.text}
                  {para.sidenote ? <SidenoteRef n={para.sidenote.n} /> : null}
                </p>
                <SidenoteMargin sidenote={para.sidenote} />
              </div>
            ))}
          </div>
        </section>

        {/* 3. Primary Engineering Artifact (wide breakout up to 86ch) */}
        <section className="max-w-[86ch]">
          <h2 className="font-serif text-[19px] font-semibold text-ink">
            {caseStudy.artifact.title}
          </h2>
          <p className="mt-1.5 font-sans text-[13.5px] text-muted">
            {caseStudy.artifact.caption}
          </p>

          {caseStudy.artifact.type === "table" ? (
            <div
              tabIndex={0}
              role="region"
              aria-label={caseStudy.artifact.title}
              className="mt-4 overflow-x-auto border-y border-rule bg-artifact"
            >
              <table className="w-full min-w-[540px] border-collapse text-left font-sans text-[13.5px]">
                <thead>
                  <tr className="border-b border-rule text-muted">
                    {caseStudy.artifact.columns.map((col) => (
                      <th
                        key={col}
                        scope="col"
                        className="px-3.5 py-2.5 font-semibold"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule text-ink">
                  {caseStudy.artifact.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={`${row[0]}-${cellIdx}`}
                          className={`px-3.5 py-2.5 align-top leading-[1.5] ${
                            cellIdx === 0 ? "font-mono text-[12.5px] font-medium" : ""
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div
              tabIndex={0}
              role="region"
              aria-label={caseStudy.artifact.title}
              className="mt-4 overflow-x-auto border-y border-rule bg-artifact px-4 py-3.5"
            >
              <pre className="m-0 font-mono text-[13px] leading-[1.6] text-ink">
                <code>{caseStudy.artifact.code}</code>
              </pre>
            </div>
          )}

          {caseStudy.figure && caseStudy.figure.src ? (
            <figure className="mt-6">
              <img
                src={caseStudy.figure.src}
                alt={caseStudy.figure.alt || project.title}
                className="w-full border border-rule"
              />
              {caseStudy.figure.caption ? (
                <figcaption className="mt-2 font-sans text-[13px] italic text-muted">
                  {caseStudy.figure.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </section>

        {/* 4. Key Engineering Trade-Offs */}
        <section>
          <div className="lg:grid lg:grid-cols-[minmax(0,62ch)_240px] lg:gap-x-12">
            <h2 className="font-serif text-[19px] font-semibold text-ink lg:col-start-1">
              Key Engineering Trade-Offs
            </h2>
          </div>

          <div className="mt-5 space-y-6">
            {caseStudy.tradeoffs.map((item) => (
              <div
                key={item.title}
                className="lg:grid lg:grid-cols-[minmax(0,62ch)_240px] lg:items-start lg:gap-x-12"
              >
                <div className="lg:col-start-1">
                  <h3 className="font-serif text-[17.5px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[17.5px] leading-[1.65] text-ink">
                    {item.body}
                    {item.sidenote ? <SidenoteRef n={item.sidenote.n} /> : null}
                  </p>
                </div>
                <SidenoteMargin sidenote={item.sidenote} />
              </div>
            ))}
          </div>
        </section>

        {/* 5. Verification & Outcome */}
        <section className="max-w-[62ch]">
          <h2 className="font-serif text-[19px] font-semibold text-ink">
            Verification &amp; Outcome
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[17.5px] leading-[1.65] text-ink">
            {caseStudy.verification.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {/* 6. What I'd Change Next */}
        <section className="max-w-[62ch]">
          <h2 className="font-serif text-[19px] font-semibold text-ink">
            What I’d Change Next
          </h2>
          <p className="mt-3 text-[17.5px] leading-[1.65] text-ink">
            {caseStudy.nextChange}
          </p>
        </section>
      </div>

      {/* Monograph prev/next navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-14 flex max-w-[62ch] flex-wrap items-baseline justify-between gap-4 border-t border-rule pt-6 font-sans text-[14px] text-muted"
      >
        {prevProject ? (
          <a
            href={`#/work/${prevProject.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenCaseStudy(prevProject.slug);
            }}
            className="editorial-link"
          >
            ← {prevProject.title}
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
            className="editorial-link text-ink"
          >
            {nextProject.title} →
          </a>
        ) : null}
      </nav>
    </article>
  );
}
