import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-edge bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-taupe sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-base font-semibold text-charcoal">
            {profile.name}
          </p>
          <p className="mt-0.5 text-xs text-taupe">
            {profile.role} &middot; {profile.location} &middot; &copy; {year}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-mocha">
            {profile.email}
          </a>
          {profile.links.github && (
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-mocha"
            >
              GitHub
            </a>
          )}
          {profile.links.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-mocha"
            >
              LinkedIn
            </a>
          )}
          <Link to="/contact" className="transition-colors hover:text-mocha">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
