import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, FolderKanban, Home, Mail, Search } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";

export function CommandPalette({ open, onClose, onOpenResume }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const items = useMemo(() => {
    const base = [
      { id: "home", group: "Section", label: "Home", Icon: Home, action: () => navigate("/") },
      { id: "about", group: "Section", label: "About Me & Education", Icon: ArrowRight, action: () => navigate("/#about") },
      { id: "skills", group: "Section", label: "Technical Skills", Icon: ArrowRight, action: () => navigate("/#skills") },
      { id: "projects-sec", group: "Section", label: "Featured Projects", Icon: ArrowRight, action: () => navigate("/#projects") },
      { id: "exp", group: "Section", label: "Experience & Certifications", Icon: ArrowRight, action: () => navigate("/#experience") },
      { id: "contact-sec", group: "Section", label: "Get In Touch", Icon: Mail, action: () => navigate("/#contact") },
      { id: "projects", group: "Page", label: "Projects Archive (/projects)", Icon: FolderKanban, action: () => navigate("/projects") },
      { id: "blog", group: "Page", label: "Blog (/blog)", Icon: ArrowRight, action: () => navigate("/blog") },
      { id: "contact", group: "Page", label: "Contact Page (/contact)", Icon: Mail, action: () => navigate("/contact") },
      ...projects.map((p) => ({
        id: `project-${p.slug}`,
        group: "Case Study",
        label: p.title,
        Icon: FolderKanban,
        action: () => navigate(`/projects/${p.slug}`),
      })),
      { id: "resume", group: "Action", label: "Open Résumé Preview", Icon: FileText, action: () => onOpenResume() },
      {
        id: "copy-email",
        group: "Action",
        label: `Copy Email (${profile.email})`,
        Icon: Mail,
        action: () => navigator.clipboard?.writeText(profile.email),
      },
    ];

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [navigate, onOpenResume, query]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-lg border-[4px] border-secondary bg-white shadow-brutal-lg"
      >
        <div className="flex items-center gap-3 border-b-[3px] border-secondary bg-primary px-4 py-3">
          <Search className="h-4 w-4 text-secondary" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or résumé..."
            aria-label="Search commands"
            className="w-full bg-transparent text-sm font-bold text-secondary placeholder:text-secondary/60 focus:outline-none"
          />
          <kbd className="border-2 border-secondary bg-white px-1.5 py-0.5 text-[10px] font-black text-secondary">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {items.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm font-bold text-secondary/70">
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
                    className={`flex w-full items-center justify-between border-2 px-3 py-2.5 text-left text-sm font-bold transition-colors ${
                      isSelected
                        ? "border-secondary bg-secondary text-primary"
                        : "border-transparent text-secondary hover:bg-accent"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider ${
                        isSelected ? "text-primary" : "text-secondary/60"
                      }`}
                    >
                      {item.group}
                    </span>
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
