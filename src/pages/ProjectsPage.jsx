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
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
          Work Archive
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-2xl text-base text-taupe">
          Projects built and documented from my coursework and personal engineering work.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delayMs={idx * 70}>
            <article className="rounded-2xl border border-edge bg-surface p-7 shadow-soft transition-shadow duration-200 hover:shadow-soft-hover sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-sand/50 px-3 py-1 text-xs font-medium text-charcoal">
                  {project.category}
                </span>
                <span className="text-xs text-taupe">{project.period}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                <Link
                  to={`/projects/${project.slug}`}
                  className="transition-colors hover:text-mocha"
                >
                  {project.title}
                </Link>
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-taupe sm:text-base">
                {project.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge bg-beige/60 px-3 py-1 text-xs font-medium text-taupe"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-mocha px-5 py-2 text-xs font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover"
                >
                  Open Case Study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
