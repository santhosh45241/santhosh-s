import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { usePageMeta } from "../hooks/usePageMeta";

export function ProjectsPage() {
  usePageMeta({
    title: "Projects",
    description: `Projects and engineering case studies by ${profile.name}.`,
    path: "/projects",
  });

  return (
    <div className="bg-accent px-6 py-16 sm:px-12 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading prefix="WORK" highlight="ARCHIVE" />
          <p className="mx-auto -mt-8 mb-12 max-w-2xl text-center text-sm font-bold text-secondary/80 sm:text-base">
            Projects built and documented from coursework and hands-on engineering work.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delayMs={idx * 60}>
              <article className="flex h-full flex-col border-[3px] border-secondary bg-white p-6 shadow-brutal transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black uppercase tracking-widest text-secondary/60">
                  <span>{project.category}</span>
                  <span>{project.period}</span>
                </div>

                <h2 className="mt-3 text-2xl font-black uppercase tracking-tight text-secondary">
                  <Link to={`/projects/${project.slug}`} className="hover:underline">
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-grow text-sm font-semibold leading-relaxed text-secondary/80 sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-secondary bg-primary px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-secondary shadow-brutal-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t-[3px] border-secondary pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 border-2 border-secondary bg-secondary px-4 py-2 text-xs font-black uppercase tracking-wider text-primary shadow-brutal-sm hover:bg-primary hover:text-secondary"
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
    </div>
  );
}
