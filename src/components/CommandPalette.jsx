import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { PORTFOLIO } from "../data/portfolio";

export default function CommandPalette({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onNavigateSection,
  onOpenCaseStudy,
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);

  const commands = useMemo(() => {
    const { identity, flagshipProjects } = PORTFOLIO;

    const caseStudies = flagshipProjects.map((project) => ({
      id: `case-${project.slug}`,
      group: "Case Studies",
      label: `${project.index} · ${project.title}`,
      hint: project.subtitle,
      icon: FolderGit2,
      run: () => {
        onOpenCaseStudy(project.slug);
        onClose();
      },
    }));

    const sections = [
      {
        id: "nav-work",
        group: "Sections",
        label: "Jump to Selected Systems",
        hint: "#work",
        icon: Hash,
        run: () => {
          onNavigateSection("work");
          onClose();
        },
      },
      {
        id: "nav-index",
        group: "Sections",
        label: "Jump to Engineering Index",
        hint: "#index",
        icon: Hash,
        run: () => {
          onNavigateSection("index");
          onClose();
        },
      },
      {
        id: "nav-background",
        group: "Sections",
        label: "Jump to Achievements & Background",
        hint: "#background",
        icon: Hash,
        run: () => {
          onNavigateSection("background");
          onClose();
        },
      },
      {
        id: "nav-stack",
        group: "Sections",
        label: "Jump to Technical Stack",
        hint: "#stack",
        icon: Hash,
        run: () => {
          onNavigateSection("stack");
          onClose();
        },
      },
    ];

    const actions = [
      {
        id: "act-copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied Email" : "Copy Email",
        hint: identity.email,
        icon: copiedEmail ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(identity.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 600);
          } catch {
            window.location.href = `mailto:${identity.email}`;
            onClose();
          }
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume PDF",
        hint: "resume.pdf",
        icon: FileText,
        run: () => {
          window.open(identity.links.resume, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "BitForge95",
        icon: ArrowUpRight,
        run: () => {
          window.open(identity.links.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "Charan Sai Guttula",
        icon: ArrowUpRight,
        run: () => {
          window.open(identity.links.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label:
          theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Theme",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...caseStudies, ...sections, ...actions];
  }, [
    copiedEmail,
    onClose,
    onNavigateSection,
    onOpenCaseStudy,
    onToggleTheme,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useLayoutEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      setQuery("");
      setActiveIndex(0);
      setCopiedEmail(false);
      inputRef.current?.focus();
    } else if (previousFocusRef.current instanceof HTMLElement) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
        return;
      }
      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-[540px] overflow-hidden rounded-xl border border-hairline bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-hairline px-3.5 py-3">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a case study, section, or action..."
            aria-label="Search commands"
            className="w-full bg-transparent text-[14px] text-ink placeholder:text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-hairline px-1.5 py-0.5 font-mono text-[11px] text-muted hover:text-ink"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-1.5" role="listbox">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-[13px] text-muted">
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.run}
                  className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left transition-colors"
                  style={{
                    backgroundColor: isSelected
                      ? "var(--bg-subtle)"
                      : "transparent",
                  }}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-muted"
                      style={
                        isSelected ? { color: "var(--accent)" } : undefined
                      }
                      aria-hidden="true"
                    />
                    <span className="truncate text-[13.5px] font-medium text-ink">
                      {item.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-hairline px-3.5 py-2 font-mono text-[11px] text-muted">
          <span>↑↓ navigate · ↵ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
}
