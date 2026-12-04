import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { ResumeModal } from "./ResumeModal";
import { SeoSchema } from "./SeoSchema";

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
  const { pathname, hash } = useLocation();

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

  const uiValue = {
    openResume: () => setResumeOpen(true),
    openPalette: () => setPaletteOpen(true),
  };

  return (
    <PortfolioUIContext.Provider value={uiValue}>
      <div className="flex min-h-screen flex-col bg-beige text-taupe">
        <SeoSchema />

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />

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
