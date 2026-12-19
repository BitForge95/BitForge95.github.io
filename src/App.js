import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { getFlagshipBySlug } from "./data/portfolio";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import SelectedSystems from "./components/SelectedSystems";
import EngineeringIndex from "./components/EngineeringIndex";
import BackgroundLedger from "./components/BackgroundLedger";
import TechnicalStack from "./components/TechnicalStack";
import CaseStudyView from "./components/CaseStudyView";
import CommandPalette from "./components/CommandPalette";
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
  return "dark";
}

function applyTheme(nextTheme) {
  const root = document.documentElement;
  const isDark = nextTheme === "dark";
  root.classList.toggle("dark", isDark);
  root.style.colorScheme = isDark ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", isDark ? "#0A0A0B" : "#FAFAFA");
  }
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [activeSlug, setActiveSlug] = useState(() =>
    typeof window !== "undefined"
      ? parseWorkSlugFromHash(window.location.hash)
      : null
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const savedScrollYRef = useRef(0);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      return next;
    });
  }, []);

  // Keep in sync with OS theme only if user hasn't set an explicit preference.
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
      setTheme(next);
    }

    mq.addEventListener("change", handleSystemChange);
    return () => mq.removeEventListener("change", handleSystemChange);
  }, []);

  // Hash-synced routing for #/work/<slug> with Back/Forward support.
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

  // Global Cmd+K / Ctrl+K shortcut.
  useEffect(() => {
    function handleGlobalKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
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
        `${window.location.pathname}${window.location.search}#work`
      );
    }
    setActiveSlug(null);
    requestAnimationFrame(() => {
      const workEl = document.getElementById("work");
      if (savedScrollYRef.current > 0) {
        window.scrollTo({ top: savedScrollYRef.current, behavior: "auto" });
      } else if (workEl) {
        workEl.scrollIntoView({ behavior: "auto" });
      }
    });
  }, []);

  const navigateToSection = useCallback((sectionId) => {
    const wasInCaseStudy = Boolean(parseWorkSlugFromHash(window.location.hash));
    if (wasInCaseStudy) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#${sectionId}`
      );
      setActiveSlug(null);
      requestAnimationFrame(() => {
        if (sectionId === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
          });
        }
      });
      return;
    }

    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const activeProject = activeSlug ? getFlagshipBySlug(activeSlug) : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <TopBar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
          onNavigateSection={navigateToSection}
          activeSlug={activeSlug}
        />

        <main className="mx-auto max-w-[820px] px-4 sm:px-6">
          {activeProject ? (
            <CaseStudyView
              project={activeProject}
              onBack={closeCaseStudy}
              onOpenCaseStudy={openCaseStudy}
            />
          ) : (
            <>
              <Hero />
              <SelectedSystems onOpenCaseStudy={openCaseStudy} />
              <EngineeringIndex onOpenCaseStudy={openCaseStudy} />
              <BackgroundLedger />
              <TechnicalStack />
            </>
          )}
          <Footer onOpenCommandPalette={() => setPaletteOpen(true)} />
        </main>

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateSection={navigateToSection}
          onOpenCaseStudy={openCaseStudy}
        />
      </div>
    </MotionConfig>
  );
}
