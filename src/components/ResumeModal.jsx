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
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-edge bg-surface shadow-soft-hover">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge bg-beige/40 px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-xl font-semibold text-charcoal"
            >
              Résumé &mdash; {profile.name}
            </h2>
            <p className="text-xs text-taupe">
              {profile.role} &middot; {profile.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.resumeUrl}
              download="Santhosh-S-Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full bg-mocha px-4 py-2 text-xs font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-edge bg-surface text-taupe transition-colors hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 text-sm text-taupe sm:p-8">
          <div className="space-y-6">
            <section>
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-mocha">
                Professional Summary
              </h3>
              <p className="mt-2 leading-relaxed text-charcoal">{profile.summary}</p>
            </section>

            <section className="border-t border-edge pt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-mocha">
                Education
              </h3>
              <div className="mt-3 space-y-3">
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 sm:flex-row"
                  >
                    <div>
                      <p className="font-medium text-charcoal">{edu.degree}</p>
                      <p className="text-xs text-taupe">{edu.institution}</p>
                    </div>
                    <div className="text-left text-xs sm:text-right">
                      <span className="inline-block rounded-full bg-sand/50 px-2.5 py-0.5 font-medium text-charcoal">
                        {edu.period}
                      </span>
                      {edu.detail && (
                        <p className="mt-1 font-medium text-charcoal">{edu.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-t border-edge pt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-mocha">
                Internship &amp; Projects
              </h3>
              <div className="mt-3 space-y-4">
                {experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-medium text-charcoal">
                        {item.role} &mdash; {item.organization}
                      </p>
                      <span className="text-xs text-taupe">{item.period}</span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {projects.map((project) => (
                  <div key={project.slug} className="border-t border-edge/60 pt-3">
                    <p className="font-medium text-charcoal">{project.title}</p>
                    <p className="mt-1">{project.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-6 border-t border-edge pt-5 sm:grid-cols-2">
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-mocha">
                  Skills
                </h3>
                <div className="mt-2.5 space-y-2 text-xs">
                  {skillGroups.map((group) => (
                    <div key={group.area}>
                      <p className="font-medium text-charcoal">{group.area}</p>
                      <p>{group.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-mocha">
                  Certifications
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <span className="font-medium text-charcoal">{cert.title}</span> &mdash;{" "}
                      {cert.issuer}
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
