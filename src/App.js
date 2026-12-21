import React, { useCallback, useEffect, useState } from "react";
import { getFlagshipBySlug } from "./data/portfolio";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import SelectedSystems from "./components/SelectedSystems";
import OpenSourceLedger from "./components/OpenSourceLedger";
import EngineeringIndex from "./components/EngineeringIndex";
import BackgroundLedger from "./components/BackgroundLedger";
import CaseStudyView from "./components/CaseStudyView";
import Footer from "./components/Footer";

function parseWorkSlugFromHash(hash) {
  if (!hash) return null;
  const match = /^#\/work\/([a-z0-9-]+)\/?$/i.exec(hash.trim());
  if (!match) return null;
  const project = getFlagshipBySlug(match[1]);
  return project ? project.slug : null;
}

function getInitialTheme() {
  if (typeof document !== "undefined") {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        return stored;
      }
    } catch {
      // Ignore storage errors
    }
    if (document.documentElement.classList.contains("dark")) {
      return "dark";
    }
  }
  return "dark";
}

function syncDocumentTheme(theme) {
  const root = document.documentElement;
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#111113" : "#FDFDFB");
  }
}

function applyTheme(nextTheme) {
  syncDocumentTheme(nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // Ignore storage errors
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSlug, setActiveSlug] = useState(() =>
    typeof window !== "undefined"
      ? parseWorkSlugFromHash(window.location.hash)
      : null
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  }, []);

  useEffect(() => {
    syncDocumentTheme(theme);
  }, [theme]);

  useEffect(() => {
    function handleHashChange() {
      const slug = parseWorkSlugFromHash(window.location.hash);
      setActiveSlug(slug);
      if (slug) {
        window.scrollTo(0, 0);
      }
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (activeSlug) {
      window.scrollTo(0, 0);
    }
  }, [activeSlug]);

  const openCaseStudy = useCallback((slug) => {
    const project = getFlagshipBySlug(slug);
    if (!project) return;
    const targetHash = `#/work/${slug}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActiveSlug(slug);
    window.scrollTo(0, 0);
  }, []);

  const closeCaseStudy = useCallback(() => {
    if (window.location.hash.startsWith("#/work/")) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
    setActiveSlug(null);
    window.scrollTo(0, 0);
  }, []);

  const navigateToSection = useCallback(
    (sectionId) => {
      const targetHash = sectionId === "top" ? "" : `#${sectionId}`;
      if (activeSlug) {
        window.history.pushState(
          null,
          "",
          `${window.location.pathname}${window.location.search}${targetHash}`
        );
        setActiveSlug(null);
        requestAnimationFrame(() => {
          if (sectionId === "top") {
            window.scrollTo(0, 0);
          } else {
            document
              .getElementById(sectionId)
              ?.scrollIntoView({ behavior: "auto" });
          }
        });
        return;
      }

      if (sectionId === "top") {
        window.scrollTo(0, 0);
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "auto" });
    },
    [activeSlug]
  );

  const activeProject = activeSlug ? getFlagshipBySlug(activeSlug) : null;

  return (
    <div className="min-h-screen bg-ground text-ink">
      {activeProject ? (
        <div className="mx-auto max-w-[960px] px-5 pt-12 sm:px-6 sm:pt-20">
          <div className="max-w-[62ch]">
            <TopBar onNavigateSection={navigateToSection} isCaseStudy />
          </div>
          <main>
            <CaseStudyView
              project={activeProject}
              onBack={closeCaseStudy}
              onOpenCaseStudy={openCaseStudy}
            />
          </main>
          <div className="max-w-[62ch]">
            <Footer theme={theme} onToggleTheme={toggleTheme} />
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[640px] px-5 pt-12 sm:px-6 sm:pt-20">
          <TopBar onNavigateSection={navigateToSection} />
          <main>
            <Hero />
            <SelectedSystems onOpenCaseStudy={openCaseStudy} />
            <OpenSourceLedger />
            <EngineeringIndex />
            <BackgroundLedger onOpenCaseStudy={openCaseStudy} />
          </main>
          <Footer theme={theme} onToggleTheme={toggleTheme} />
        </div>
      )}
    </div>
  );
}
