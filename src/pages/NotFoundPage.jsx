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
    <div className="mx-auto max-w-4xl px-6 py-24 sm:px-12">
      <div className="border-2 border-primary bg-card p-8 shadow-brutal-lg sm:p-12">
        <span className="inline-block border border-primary bg-primary px-3 py-1 text-xs font-black uppercase tracking-widest text-on-primary shadow-brutal-sm">
          404 ERROR
        </span>
        <h1 className="mt-5 text-4xl font-black uppercase text-heading sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base font-medium text-body">
          The route you opened does not exist. Head back home or view my projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border-2 border-primary bg-primary px-5 py-3 text-xs font-black uppercase tracking-widest text-on-primary shadow-brutal-sm hover:bg-primary-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center border-2 border-edge bg-bg px-5 py-3 text-xs font-black uppercase tracking-widest text-heading shadow-brutal-sm hover:border-primary hover:text-primary"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
