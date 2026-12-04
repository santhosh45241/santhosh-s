import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Command, FileText, Menu, X } from "lucide-react";
import { navItems } from "../data/navigation";
import { profile } from "../data/profile";

export function Navbar({ onOpenPalette, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-3 font-display text-xl font-semibold text-charcoal"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sand/50 font-sans text-xs font-semibold text-mocha">
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive ? "text-mocha" : "text-taupe hover:text-charcoal"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-beige/60 px-3 py-1.5 text-xs font-medium text-taupe transition-colors hover:border-mocha/40 hover:text-charcoal"
          >
            <Command className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden items-center gap-1.5 rounded-full bg-mocha px-4 py-2 text-xs font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Résumé
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-edge bg-surface text-charcoal md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-edge bg-surface px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-beige text-mocha"
                      : "text-taupe hover:bg-beige/60 hover:text-charcoal"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-3 border-t border-edge pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-mocha px-4 py-2.5 text-xs font-medium text-white"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              View Résumé
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
