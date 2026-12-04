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
      <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8">
        <div className="rounded-2xl border border-edge bg-surface p-8 shadow-soft">
          <h1 className="font-display text-3xl font-semibold text-charcoal">
            Project not found
          </h1>
          <p className="mt-3 text-sm text-taupe">
            No project case study matches <code>{slug}</code>.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-mocha px-5 py-2.5 text-sm font-medium text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-taupe transition-colors hover:text-mocha"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Projects
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-sand/50 px-3.5 py-1 text-xs font-medium text-charcoal">
            {project.category}
          </span>
          <span className="text-xs text-taupe">{project.period}</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-taupe sm:text-lg">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.links.code ? (
            <a
              href={project.links.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-mocha px-5 py-2.5 text-sm font-medium text-white shadow-soft hover:bg-mocha-hover"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Source Code
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-edge bg-surface px-4 py-2 text-xs text-taupe">
              <Code2 className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
              TODO: Add repository URL in src/data/projects.js
            </span>
          )}

          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-5 py-2.5 text-sm font-medium text-charcoal shadow-soft hover:border-mocha/50"
            >
              <ExternalLink className="h-4 w-4 text-mocha" aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-edge bg-surface px-4 py-2 text-xs text-taupe">
              <ExternalLink className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
              TODO: Add demo URL in src/data/projects.js
            </span>
          )}
        </div>
      </Reveal>

      <div className="mt-12 space-y-6 border-t border-edge pt-10">
        <Reveal>
          <section className="rounded-2xl border border-edge bg-surface p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-charcoal">
              1. Problem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-taupe sm:text-base">
              {project.problem}
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-edge bg-surface p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-charcoal">
              2. What I Built
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-taupe sm:text-base">
              {project.whatIBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-edge bg-surface p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-charcoal">3. Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-edge bg-beige/70 px-3.5 py-1 text-xs font-medium text-charcoal"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-edge bg-surface p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-charcoal">
              4. Decisions &amp; Trade-offs
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-taupe sm:text-base">
              {project.decisionsAndTradeoffs.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="rounded-2xl border border-edge bg-sand/35 p-7 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-charcoal">
              5. Result
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal sm:text-base">
              {project.result}
            </p>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
