import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import { profile } from "../data/profile";
import { experience } from "../data/experience";
import { projects } from "../data/projects";
import { certifications } from "../data/certifications";
import { skillGroups } from "../data/skills";

export function ResumeModal({ open, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-border-strong bg-surface shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
          <div>
            <h2 id="resume-modal-title" className="font-display text-lg font-semibold text-ink">
              Résumé — {profile.name}
            </h2>
            <p className="text-xs text-ink-muted">
              {profile.role} &middot; {profile.location}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download="Santhosh-S-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-sm bg-accent px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-border text-ink-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Structured Résumé Preview */}
        <div className="overflow-y-auto p-6 text-sm text-ink-muted sm:p-8">
          <div className="space-y-6">
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                Professional Summary
              </h3>
              <p className="mt-2 leading-relaxed text-ink">{profile.summary}</p>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                Education
              </h3>
              <div className="mt-2 space-y-3">
                {profile.education.map((edu) => (
                  <div key={edu.degree} className="flex flex-col justify-between gap-1 sm:flex-row">
                    <div>
                      <p className="font-medium text-ink">{edu.degree}</p>
                      <p className="text-xs text-ink-muted">{edu.institution}</p>
                    </div>
                    <div className="text-left text-xs sm:text-right">
                      <p className="font-medium text-ink">{edu.period}</p>
                      {edu.detail && <p className="text-ink-subtle">{edu.detail}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                Internship
              </h3>
              <div className="mt-2 space-y-3">
                {experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-ink">
                        {item.role} &mdash; {item.organization}
                      </p>
                      <span className="text-xs text-ink-subtle">{item.period}</span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                Projects
              </h3>
              <div className="mt-2 space-y-3">
                {projects.map((project) => (
                  <div key={project.slug}>
                    <p className="font-medium text-ink">{project.title}</p>
                    <p className="mt-1">{project.summary}</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {project.whatIBuilt.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Skills
                </h3>
                <div className="mt-2 space-y-2">
                  {skillGroups.map((group) => (
                    <div key={group.area}>
                      <p className="text-xs font-medium text-ink">{group.area}</p>
                      <p className="text-xs">{group.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Certifications
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <span className="font-medium text-ink">{cert.title}</span> &mdash; {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
