import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Users,
  X,
} from "lucide-react";
import { profile } from "../data/profile";
import { experience } from "../data/experience";
import { certifications } from "../data/certifications";
import { projects } from "../data/projects";
import { skillGroups } from "../data/skills";
import { Reveal } from "../components/Reveal";
import { usePortfolioUI } from "../components/Layout";
import { usePageMeta } from "../hooks/usePageMeta";

const WHAT_I_DO_ICONS = {
  cpu: Cpu,
  code: Code2,
  palette: Palette,
  users: Users,
};

export function HomePage() {
  const { openResume } = usePortfolioUI();
  const [selectedCert, setSelectedCert] = useState(null);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.name}, ${profile.role} from ${profile.location}. ${profile.heroBio}`,
    path: "/",
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unsupported
    }
  }

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="mx-auto max-w-6xl px-6 sm:px-8">
      {/* Hero */}
      <section className="py-16 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-4 py-1.5 text-xs font-medium text-mocha shadow-soft">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.role} &middot; {profile.location}
            </span>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.12] text-charcoal sm:text-5xl lg:text-[3.5rem]">
              Building clean web interfaces and{" "}
              <span className="italic text-mocha">sensor-driven</span> systems.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-taupe sm:text-lg">
              I&apos;m <span className="font-medium text-charcoal">{profile.name}</span>, a
              B.Tech Artificial Intelligence and Data Science student at V.S.B College of
              Engineering Technical Campus, focused on Python, C basics, graphic design, and
              practical engineering projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-mocha px-6 py-3 text-sm font-medium text-white shadow-soft transition-colors duration-200 hover:bg-mocha-hover"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface px-6 py-3 text-sm font-medium text-charcoal shadow-soft transition-colors duration-200 hover:border-mocha/50"
              >
                <FileText className="h-4 w-4 text-mocha" aria-hidden="true" />
                View Résumé
              </button>

              <div className="flex items-center gap-4 pl-1">
                {profile.links.github && (
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-taupe transition-colors hover:text-mocha"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {profile.links.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-taupe transition-colors hover:text-mocha"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="mx-auto w-full max-w-[300px] lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-edge bg-surface p-2.5 shadow-soft">
              <img
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
                width={600}
                height={750}
                className="aspect-[4/5] w-full rounded-2xl object-cover object-[center_18%]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* About, What I Do & Education */}
      <section id="about" className="scroll-mt-24 border-t border-edge py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
                About
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Background &amp; Education
              </h2>
            </div>

            <div className="space-y-8">
              <p className="text-base leading-relaxed text-taupe">{profile.summary}</p>

              <div className="grid gap-5 sm:grid-cols-2">
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-edge bg-surface p-6 shadow-soft"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <GraduationCap className="h-4 w-4 text-mocha" aria-hidden="true" />
                      <span className="rounded-full bg-sand/50 px-3 py-0.5 text-xs font-medium text-charcoal">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                      {edu.degree}
                    </h3>
                    <p className="mt-1.5 text-sm text-taupe">{edu.institution}</p>
                    {edu.detail && (
                      <p className="mt-3 text-xs font-semibold text-mocha">{edu.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {profile.whatIDo.map((item) => {
              const Icon = WHAT_I_DO_ICONS[item.icon] || Code2;
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl border border-edge bg-surface p-6 shadow-soft transition-shadow duration-200 hover:shadow-soft-hover"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand/45 text-mocha">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-taupe">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Experience & Certifications */}
      <section id="experience" className="scroll-mt-24 border-t border-edge py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
                Experience
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Internship &amp; Certifications
              </h2>
            </div>

            <div className="space-y-6">
              {experience.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-edge bg-surface p-6 shadow-soft sm:p-7"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-charcoal">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-mocha">{item.organization}</p>
                    </div>
                    <span className="rounded-full bg-beige px-3 py-1 text-xs font-medium text-taupe">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-taupe">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="rounded-2xl border border-edge bg-surface p-6 shadow-soft sm:p-7">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-mocha" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    Certifications
                  </h3>
                </div>
                <ul className="mt-4 divide-y divide-edge">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col justify-between gap-2 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-medium text-charcoal">{cert.title}</p>
                        <p className="text-xs text-taupe">{cert.issuer}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="w-fit rounded-full border border-edge bg-beige/70 px-3.5 py-1 text-xs font-medium text-mocha transition-colors hover:border-mocha"
                      >
                        Details
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="scroll-mt-24 border-t border-edge py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Featured Projects
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-mocha transition-colors hover:text-mocha-hover"
            >
              View all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl border border-edge bg-surface p-7 shadow-soft transition-shadow duration-200 hover:shadow-soft-hover sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-sand/50 px-3 py-1 text-xs font-medium text-charcoal">
                    {project.category}
                  </span>
                  <span className="text-xs text-taupe">{project.period}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition-colors hover:text-mocha"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-taupe sm:text-base">
                  {project.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 text-sm text-taupe sm:grid-cols-2">
                  {project.whatIBuilt.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mocha" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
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
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-24 border-t border-edge py-20">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal sm:text-4xl">
                Skills &amp; Languages
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.area}
                  className="rounded-2xl border border-edge bg-surface p-6 shadow-soft"
                >
                  <h3 className="font-display text-lg font-semibold text-charcoal">
                    {group.area}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-edge bg-beige/70 px-3 py-1 text-xs font-medium text-charcoal"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact Callout */}
      <section id="contact" className="scroll-mt-24 border-t border-edge py-20">
        <Reveal>
          <div className="rounded-3xl border border-edge bg-surface p-8 shadow-soft sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
                  Get in Touch
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-charcoal">
                  Open to internships and entry-level opportunities.
                </h2>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-mocha" aria-hidden="true" />
                    {profile.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-4 w-4 text-mocha" aria-hidden="true" />
                    {profile.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-edge bg-beige/60 px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-mocha/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-mocha" aria-hidden="true" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-mocha" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-mocha px-6 py-2.5 text-sm font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send a Message
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-edge bg-surface p-7 shadow-soft-hover">
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate details"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-edge bg-surface text-taupe hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-sand/50 px-3 py-1 text-xs font-medium text-mocha">
              {selectedCert.issuer}
            </span>
            <h3
              id="cert-modal-title"
              className="mt-4 font-display text-2xl font-semibold text-charcoal"
            >
              {selectedCert.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-taupe">
              {selectedCert.description}
            </p>
            {!selectedCert.certificateImage && (
              <p className="mt-4 rounded-xl border border-edge bg-beige/60 px-4 py-2.5 text-xs text-taupe">
                TODO: Add <code>certificateImage</code> in <code>src/data/certifications.js</code>{" "}
                if you want to display a scan here.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
