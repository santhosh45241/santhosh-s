import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { profile } from "../data/profile";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta({
    title: "Page Not Found",
    description: `404 — Page not found on ${profile.name}'s portfolio.`,
    path: "/404",
  });

  return (
    <div className="mx-auto flex max-w-[1120px] flex-col items-start px-5 py-24 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        404 Error
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-base text-ink-muted">
        The link may be outdated or mistyped. You can head back home or browse my project
        case studies.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back Home
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:border-ink-subtle"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
