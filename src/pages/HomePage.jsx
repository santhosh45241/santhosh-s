import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Copy, FileText, MapPin } from "lucide-react";
import { profile } from "../data/profile";
import { experience } from "../data/experience";
import { certifications } from "../data/certifications";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { Reveal } from "../components/Reveal";
import { usePortfolioUI } from "../components/Layout";
import { usePageMeta } from "../hooks/usePageMeta";

export function HomePage() {
  const { openResume } = usePortfolioUI();
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.name}, ${profile.role} from ${profile.location}. ${profile.summary}`,
    path: "/",
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback handled by mailto link
    }
  }

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      {/* Hero */}
      <section className="py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.role} &middot; {profile.location}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,5.4vw,4.1rem)] font-bold leading-[1.04] tracking-tight text-ink">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.name} &mdash; B.Tech Artificial Intelligence and Data Science student at{" "}
              <span className="text-ink">V.S.B College of Engineering Technical Campus</span>,
              working across Python, C basics, graphic design, and web-connected sensor systems.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-subtle"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                View Résumé
              </button>

              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delayMs={80} className="mx-auto w-full max-w-[300px] lg:max-w-none">
            <div className="overflow-hidden rounded-lg border border-border bg-surface p-2">
              <img
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                width={600}
                height={750}
                className="aspect-[4/5] w-full rounded-md object-cover object-top"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About & Education */}
      <section id="about" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                About
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Background &amp; Education
              </h2>
            </div>

            <div className="space-y-8">
              <p className="text-base leading-relaxed text-ink-muted">{profile.summary}</p>

              <div className="grid gap-4 sm:grid-cols-2">
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-md border border-border bg-surface p-5"
                  >
                    <p className="text-xs font-medium text-accent">{edu.period}</p>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-ink">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{edu.institution}</p>
                    {edu.detail && (
                      <p className="mt-2 text-xs font-semibold text-ink">{edu.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Experience & Certifications */}
      <section id="experience" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Experience
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Internship &amp; Certifications
              </h2>
            </div>

            <div className="space-y-8">
              {experience.map((item) => (
                <article
                  key={item.id}
                  className="rounded-md border border-border bg-surface p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-accent">{item.organization}</p>
                    </div>
                    <span className="text-xs font-medium text-ink-subtle">{item.period}</span>
                  </div>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="rounded-md border border-border bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">
                  Certifications
                </h3>
                <ul className="mt-4 divide-y divide-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-ink">{cert.title}</span>
                      <span className="shrink-0 text-xs text-ink-muted">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              All projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="group rounded-md border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {project.category}
                  </span>
                  <span className="text-xs text-ink-subtle">{project.period}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-ink sm:text-2xl">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors group-hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.summary}
                </p>

                <ul className="mt-4 grid gap-2 text-sm text-ink-muted sm:grid-cols-2">
                  {project.whatIBuilt.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                  >
                    Read case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.4fr_0.6fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Skills Grouped by Area
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.area}
                  className="rounded-md border border-border bg-surface p-5"
                >
                  <h3 className="font-display text-sm font-semibold text-ink">
                    {group.area}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact Callout */}
      <section id="contact" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
        <Reveal>
          <div className="rounded-lg border border-border bg-surface p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  Contact
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                  Open to internships and entry-level opportunities.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Based in {profile.location}. Reach me directly at{" "}
                  <span className="font-medium text-ink">{profile.email}</span> or call{" "}
                  <span className="font-medium text-ink">{profile.phone}</span>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-sm border border-border-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink-subtle"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Send a Message
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
