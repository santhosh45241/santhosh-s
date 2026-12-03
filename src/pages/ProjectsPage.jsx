import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProjectsPage() {
  usePageMeta({
    title: "Projects",
    description: `Projects and engineering case studies by ${profile.name}.`,
    path: "/projects",
  });

  return (
    <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Work Archive
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink sm:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-base text-ink-muted">
          Projects built and documented from my coursework and personal learning. Each entry
          links to a structured case study.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delayMs={idx * 60}>
            <article className="rounded-md border border-border bg-surface p-6 transition-colors hover:border-border-strong sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {project.category}
                </span>
                <span className="text-xs text-ink-subtle">{project.period}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                <Link
                  to={`/projects/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm bg-surface-muted px-2.5 py-1 text-xs font-medium text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Open Case Study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
