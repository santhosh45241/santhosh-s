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
    <div className="mx-auto max-w-4xl px-6 py-24 sm:px-8">
      <div className="rounded-3xl border border-edge bg-surface p-10 shadow-soft sm:p-12">
        <span className="inline-block rounded-full bg-sand/50 px-3.5 py-1 text-xs font-medium text-mocha">
          404 Error
        </span>
        <h1 className="mt-4 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          This page could not be found.
        </h1>
        <p className="mt-4 max-w-md text-base text-taupe">
          The link may be mistyped or moved. You can head back home or view my projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-mocha px-6 py-3 text-sm font-medium text-white shadow-soft hover:bg-mocha-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium text-charcoal shadow-soft hover:border-mocha/50"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
