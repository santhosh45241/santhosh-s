import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  Briefcase,
  Code2,
  Command,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  Menu,
  User,
  X,
} from "lucide-react";
import { sidebarNavItems } from "../data/navigation";
import { profile } from "../data/profile";

const ICON_MAP = {
  home: Home,
  user: User,
  code: Code2,
  briefcase: Briefcase,
  award: Award,
  mail: Mail,
};

export function Sidebar({ activeSection, onOpenPalette, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  function handleSectionClick(id) {
    setMobileOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate(`/#${id}`);
  }

  return (
    <>
      {/* Desktop Fixed Left Sidebar */}
      <aside
        aria-label="Sidebar Navigation"
        className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col border-r-2 border-edge bg-card md:flex"
      >
        {/* Top Profile Header */}
        <div className="border-b-2 border-edge bg-bg p-7 text-center">
          <div className="mx-auto h-28 w-28 overflow-hidden border-[3px] border-primary bg-card shadow-brutal">
            <img
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={112}
              height={112}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <p className="mt-4 text-xl font-black uppercase tracking-tight text-heading">
            {profile.name}
          </p>
          <span className="mt-2 inline-block border-2 border-primary bg-card px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-primary shadow-brutal-sm">
            {profile.badgeRole}
          </span>
        </div>

        {/* Navigation Buttons */}
        <nav
          aria-label="Primary Sections"
          className="flex-1 space-y-2.5 overflow-y-auto bg-card p-4"
        >
          {sidebarNavItems.map((item) => {
            const Icon = ICON_MAP[item.icon] || Home;
            const isActive =
              (pathname === "/" && activeSection === item.id) ||
              (item.id === "projects" && pathname.startsWith("/projects")) ||
              (item.id === "contact" && pathname === "/contact");

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className={`flex w-full items-center gap-2.5 border-2 px-4 py-3 text-left text-[11px] font-black tracking-widest shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 ${
                  isActive
                    ? "border-primary bg-primary text-on-primary"
                    : "border-edge bg-bg text-heading hover:border-primary hover:bg-card-hover"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-tight">{item.label}</span>
              </button>
            );
          })}

          {/* Quick Utility Row: Blog, CV, Cmd+K */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            <Link
              to="/blog"
              className={`border-2 px-2 py-2 text-center text-[10px] font-black uppercase tracking-wider shadow-brutal-sm transition-colors ${
                pathname === "/blog"
                  ? "border-primary bg-primary text-on-primary"
                  : "border-edge bg-bg text-heading hover:border-primary"
              }`}
            >
              Blog
            </Link>
            <button
              type="button"
              onClick={onOpenResume}
              className="border-2 border-edge bg-bg px-2 py-2 text-center text-[10px] font-black uppercase tracking-wider text-heading shadow-brutal-sm transition-colors hover:border-primary hover:text-primary"
            >
              CV
            </button>
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex items-center justify-center gap-1 border-2 border-edge bg-bg px-2 py-2 text-[10px] font-black uppercase text-heading shadow-brutal-sm transition-colors hover:border-primary hover:text-primary"
            >
              <Command className="h-3 w-3" aria-hidden="true" />K
            </button>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t-2 border-edge bg-bg px-4 py-4 text-center">
          <div className="flex items-center justify-center gap-3">
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center border-2 border-edge bg-card text-heading shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {profile.links.linkedin && (
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center border-2 border-edge bg-card text-heading shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onOpenResume}
              aria-label="Open Résumé"
              className="inline-flex h-10 w-10 items-center justify-center border-2 border-edge bg-card text-heading shadow-brutal-sm transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-[10px] font-black uppercase tracking-widest text-body">
            &copy; {year} {profile.name}
          </p>
        </div>
      </aside>

      {/* Mobile Fixed Top Header */}
      <header className="fixed left-0 top-0 z-40 flex h-14 w-full items-center justify-between border-b-2 border-edge bg-card px-4 md:hidden">
        <button
          type="button"
          onClick={() => handleSectionClick("home")}
          className="text-base font-black uppercase tracking-tight text-heading"
        >
          {profile.name}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex h-9 items-center gap-1 border-2 border-edge bg-bg px-2.5 text-xs font-black text-heading shadow-brutal-sm"
          >
            <Command className="h-3.5 w-3.5 text-primary" aria-hidden="true" />K
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-primary bg-primary text-on-primary shadow-brutal-sm"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-14 z-30 border-b-2 border-edge bg-bg p-4 shadow-brutal-lg md:hidden">
          <nav aria-label="Mobile Navigation" className="grid gap-2">
            {sidebarNavItems.map((item) => {
              const Icon = ICON_MAP[item.icon] || Home;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className="flex items-center gap-2.5 border-2 border-edge bg-card px-3.5 py-2.5 text-left text-xs font-black tracking-widest text-heading shadow-brutal-sm"
                >
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                to="/blog"
                onClick={() => setMobileOpen(false)}
                className="border-2 border-edge bg-card px-3 py-2 text-center text-xs font-black uppercase tracking-widest text-heading shadow-brutal-sm"
              >
                Blog
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="border-2 border-primary bg-primary px-3 py-2 text-center text-xs font-black uppercase tracking-widest text-on-primary shadow-brutal-sm"
              >
                View Résumé
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
