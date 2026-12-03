import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, FolderKanban, Home, Mail, Monitor, Moon, Search, Sun } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";

export function CommandPalette({ open, onClose, onOpenResume, setTheme }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const items = useMemo(() => {
    const base = [
      { id: "home", group: "Navigate", label: "Home", Icon: Home, action: () => navigate("/") },
      { id: "about", group: "Navigate", label: "About & Education", Icon: ArrowRight, action: () => navigate("/#about") },
      { id: "exp", group: "Navigate", label: "Experience & Certifications", Icon: ArrowRight, action: () => navigate("/#experience") },
      { id: "skills", group: "Navigate", label: "Skills", Icon: ArrowRight, action: () => navigate("/#skills") },
      { id: "projects", group: "Navigate", label: "All Projects", Icon: FolderKanban, action: () => navigate("/projects") },
      { id: "blog", group: "Navigate", label: "Blog", Icon: ArrowRight, action: () => navigate("/blog") },
      { id: "contact", group: "Navigate", label: "Contact", Icon: Mail, action: () => navigate("/contact") },
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        group: "Projects",
        label: p.title,
        Icon: FolderKanban,
        action: () => navigate(`/projects/${p.slug}`),
      })),
      { id: "resume", group: "Actions", label: "Open Résumé Preview", Icon: FileText, action: () => onOpenResume() },
      {
        id: "copy-email",
        group: "Actions",
        label: `Copy Email (${profile.email})`,
        Icon: Mail,
        action: () => navigator.clipboard?.writeText(profile.email),
      },
      { id: "theme-light", group: "Theme", label: "Switch to Light Theme", Icon: Sun, action: () => setTheme("light") },
      { id: "theme-dark", group: "Theme", label: "Switch to Dark Theme", Icon: Moon, action: () => setTheme("dark") },
      { id: "theme-system", group: "Theme", label: "Use System Theme", Icon: Monitor, action: () => setTheme("system") },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [navigate, onOpenResume, query, setTheme]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function runItem(item) {
    onClose();
    item.action();
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (items.length ? (prev - 1 + items.length) % items.length : 0));
      return;
    }
    if (e.key === "Enter" && items[activeIndex]) {
      e.preventDefault();
      runItem(items[activeIndex]);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-md border border-border-strong bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-ink-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, résumé, or theme..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
          />
          <kbd className="rounded border border-border px-1.5 py-0.5 text-[11px] text-ink-subtle">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {items.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-ink-muted">
              No matching commands found.
            </li>
          ) : (
            items.map((item, idx) => {
              const Icon = item.Icon;
              const isSelected = idx === activeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => runItem(item)}
                    className={`flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? "bg-surface-muted text-accent"
                        : "text-ink hover:bg-surface-muted"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span className="text-xs text-ink-subtle">{item.group}</span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
