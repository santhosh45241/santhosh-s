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
      <div className="mx-auto max-w-4xl px-6 py-20 sm:px-12">
        <div className="border-[3px] border-secondary bg-white p-8 shadow-brutal">
          <h1 className="text-3xl font-black uppercase text-secondary">Project not found</h1>
          <p className="mt-3 text-sm font-bold text-secondary/80">
            No project case study matches <code>{slug}</code>.
          </p>
          <Link
            to="/projects"
            className="mt-6 inline-flex items-center gap-2 border-2 border-secondary bg-primary px-4 py-2 text-xs font-black uppercase text-secondary shadow-brutal-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-16 sm:px-12 sm:py-20">
      <Reveal>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 border-2 border-secondary bg-white px-3.5 py-2 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm hover:bg-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All Projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span className="border-2 border-secondary bg-primary px-3 py-1 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal-sm">
            {project.category}
          </span>
          <span className="border-2 border-secondary bg-white px-3 py-1 text-xs font-black uppercase text-secondary shadow-brutal-sm">
            {project.period}
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-black uppercase leading-tight text-secondary sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 text-base font-bold leading-relaxed text-secondary/80 sm:text-lg">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {project.links.code ? (
            <a
              href={project.links.code}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-[3px] border-secondary bg-primary px-4 py-2.5 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm hover:bg-secondary hover:text-primary"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Source Code
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 border-2 border-dashed border-secondary/50 bg-white px-4 py-2 text-xs font-bold text-secondary/70">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              TODO: Add repository URL in src/data/projects.js
            </span>
          )}

          {project.links.demo ? (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-[3px] border-secondary bg-white px-4 py-2.5 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm hover:bg-primary"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Live Demo
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 border-2 border-dashed border-secondary/50 bg-white px-4 py-2 text-xs font-bold text-secondary/70">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              TODO: Add demo URL in src/data/projects.js
            </span>
          )}
        </div>
      </Reveal>

      <div className="mt-12 space-y-8 border-t-[4px] border-secondary pt-10">
        <Reveal>
          <section className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
            <h2 className="text-lg font-black uppercase text-secondary">1. Problem</h2>
            <p className="mt-3 text-sm font-semibold leading-relaxed text-secondary/80 sm:text-base">
              {project.problem}
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
            <h2 className="text-lg font-black uppercase text-secondary">2. What I Built</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-semibold leading-relaxed text-secondary/80 sm:text-base">
              {project.whatIBuilt.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
            <h2 className="text-lg font-black uppercase text-secondary">3. Stack</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border-2 border-secondary bg-primary px-3 py-1.5 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
            <h2 className="text-lg font-black uppercase text-secondary">
              4. Decisions &amp; Trade-offs
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-semibold leading-relaxed text-secondary/80 sm:text-base">
              {project.decisionsAndTradeoffs.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section className="border-[3px] border-secondary bg-primary p-6 shadow-brutal">
            <h2 className="text-lg font-black uppercase text-secondary">5. Result</h2>
            <p className="mt-3 text-sm font-bold leading-relaxed text-secondary sm:text-base">
              {project.result}
            </p>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
