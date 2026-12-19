import React, { useCallback, useEffect, useRef, useState } from "react";
import { getFlagshipBySlug } from "./data/portfolio";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import SelectedSystems from "./components/SelectedSystems";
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
    return document.documentElement.classList.contains("dark")
      ? "dark"
      : "light";
  }
  return "light";
}

function applyTheme(nextTheme) {
  const root = document.documentElement;
  const isDark = nextTheme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#111113" : "#FDFDFB");
  }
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
  const savedScrollYRef = useRef(0);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mq) return undefined;

    function handleSystemChange(e) {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        // Proceed with system theme
      }
      const next = e.matches ? "dark" : "light";
      const root = document.documentElement;
      root.classList.toggle("dark", e.matches);
      root.style.colorScheme = next;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", e.matches ? "#111113" : "#FDFDFB");
      }
      setTheme(next);
    }

    mq.addEventListener("change", handleSystemChange);
    return () => mq.removeEventListener("change", handleSystemChange);
  }, []);

  useEffect(() => {
    function handleHashChange() {
      const slug = parseWorkSlugFromHash(window.location.hash);
      setActiveSlug(slug);
      if (slug) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const openCaseStudy = useCallback((slug) => {
    const project = getFlagshipBySlug(slug);
    if (!project) return;
    if (!parseWorkSlugFromHash(window.location.hash)) {
      savedScrollYRef.current = window.scrollY;
    }
    const targetHash = `#/work/${slug}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveSlug(slug);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const closeCaseStudy = useCallback(() => {
    if (window.location.hash.startsWith("#/work/")) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#systems`
      );
    }
    setActiveSlug(null);
    requestAnimationFrame(() => {
      if (savedScrollYRef.current > 0) {
        window.scrollTo({ top: savedScrollYRef.current, behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  }, []);

  const navigateToSection = useCallback((sectionId) => {
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "auto" });
  }, []);

  const activeProject = activeSlug ? getFlagshipBySlug(activeSlug) : null;

  return (
    <div className="min-h-screen bg-ground text-ink">
      {activeProject ? (
        <div className="mx-auto max-w-[960px] px-5 pt-12 sm:px-6 sm:pt-20">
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
            <EngineeringIndex />
            <BackgroundLedger />
          </main>
          <Footer theme={theme} onToggleTheme={toggleTheme} />
        </div>
      )}
    </div>
  );
}
