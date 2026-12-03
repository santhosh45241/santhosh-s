import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  usePageMeta({
    title: project ? project.title : "Project Not Found",
    description: project ? project.summary : `Projects by ${profile.name}.`,
    path: project ? `/projects/${project.slug}` : "/projects",
  });

  if (!project) {
    return (
      <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8">
        <h1 className="font-display text-3xl font-bold text-ink">Project not found</h1>
        <p className="mt-3 text-sm text-ink-muted">
          No project case study matches <code>{slug}</code>.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-[900px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-accent">
          <span>{project.category}</span>
          <span className="text-ink-subtle">&middot;</span>
          <span className="text-ink-subtle">{project.period}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.links.code ? (
            <a
              href={project.links.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Source Code
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-border-strong px-4 py-2 text-xs text-ink-subtle">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              TODO: Add repository URL in src/data/projects.js
            </span>
          )}

          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink-subtle"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-sm border border-dashed border-border-strong px-4 py-2 text-xs text-ink-subtle">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              TODO: Add demo URL in src/data/projects.js
            </span>
          )}
        </div>
      </Reveal>

      {/* Case Study Sections */}
      <div className="mt-12 space-y-10 border-t border-border pt-10">
        <Reveal>
          <section>
            <h2 className="font-display text-xl font-bold text-ink">1. Problem</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {project.problem}
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2 className="font-display text-xl font-bold text-ink">2. What I Built</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-muted">
              {project.whatIBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2 className="font-display text-xl font-bold text-ink">3. Stack</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section>
            <h2 className="font-display text-xl font-bold text-ink">
              4. Decisions &amp; Trade-offs
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-muted">
              {project.decisionsAndTradeoffs.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-md border border-border bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">5. Result</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {project.result}
            </p>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
