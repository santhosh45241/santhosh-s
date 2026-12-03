import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { CommandPalette } from "./CommandPalette";
import { ResumeModal } from "./ResumeModal";
import { SeoSchema } from "./SeoSchema";
import { sidebarNavItems } from "../data/navigation";

const PortfolioUIContext = createContext({
  openResume: () => {},
  openPalette: () => {},
});

export function usePortfolioUI() {
  return useContext(PortfolioUIContext);
}

export function Layout({ children }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { pathname, hash } = useLocation();

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Scroll to hash or top on route change
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Scroll-spy for Home sections
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = sidebarNavItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const uiValue = {
    openResume: () => setResumeOpen(true),
    openPalette: () => setPaletteOpen(true),
  };

  return (
    <PortfolioUIContext.Provider value={uiValue}>
      <div className="min-h-screen bg-accent text-secondary">
        <SeoSchema />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Sidebar
          activeSection={activeSection}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="min-h-screen pt-14 md:ml-64 md:pt-0">
          {children}
        </main>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </PortfolioUIContext.Provider>
  );
}
