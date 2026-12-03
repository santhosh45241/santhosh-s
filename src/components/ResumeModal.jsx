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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border-[4px] border-secondary bg-white shadow-brutal-lg">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-secondary bg-primary px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="text-lg font-black uppercase tracking-tight text-secondary"
            >
              Résumé &mdash; {profile.name}
            </h2>
            <p className="text-xs font-bold text-secondary/80">
              {profile.role} &middot; {profile.location}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumeUrl}
              download="Santhosh-S-Resume.pdf"
              className="inline-flex items-center gap-1.5 border-2 border-secondary bg-secondary px-3.5 py-2 text-xs font-black uppercase tracking-wider text-primary shadow-brutal-sm transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé preview"
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-secondary bg-white text-secondary shadow-brutal-sm hover:bg-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto bg-accent/40 p-6 text-sm text-secondary/80 sm:p-8">
          <div className="space-y-6">
            <section className="border-[3px] border-secondary bg-white p-5 shadow-brutal-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary">
                Professional Summary
              </h3>
              <p className="mt-2 font-semibold leading-relaxed text-secondary">
                {profile.summary}
              </p>
            </section>

            <section className="border-[3px] border-secondary bg-white p-5 shadow-brutal-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary">
                Education
              </h3>
              <div className="mt-3 space-y-3">
                {profile.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col justify-between gap-1 border-b-2 border-secondary/10 pb-3 last:border-b-0 last:pb-0 sm:flex-row"
                  >
                    <div>
                      <p className="font-black text-secondary">{edu.degree}</p>
                      <p className="text-xs font-semibold text-secondary/75">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="text-left text-xs sm:text-right">
                      <span className="inline-block border-2 border-secondary bg-primary px-2 py-0.5 font-black text-secondary">
                        {edu.period}
                      </span>
                      {edu.detail && (
                        <p className="mt-1 font-bold text-secondary">{edu.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-[3px] border-secondary bg-white p-5 shadow-brutal-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-secondary">
                Internship &amp; Projects
              </h3>
              <div className="mt-3 space-y-4">
                {experience.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-black text-secondary">
                        {item.role} &mdash; {item.organization}
                      </p>
                      <span className="text-xs font-bold text-secondary/60">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 font-semibold">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {projects.map((project) => (
                  <div key={project.slug} className="border-t-2 border-secondary/15 pt-3">
                    <p className="font-black text-secondary">{project.title}</p>
                    <p className="mt-1 font-semibold">{project.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
              <div className="border-[3px] border-secondary bg-white p-5 shadow-brutal-sm">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary">
                  Skills
                </h3>
                <div className="mt-2.5 space-y-2 text-xs font-semibold">
                  {skillGroups.map((group) => (
                    <div key={group.area}>
                      <p className="font-black text-secondary">{group.area}</p>
                      <p>{group.items.join(" · ")}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-[3px] border-secondary bg-white p-5 shadow-brutal-sm">
                <h3 className="text-xs font-black uppercase tracking-widest text-secondary">
                  Certifications
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs font-semibold">
                  {certifications.map((cert) => (
                    <li key={cert.title}>
                      <span className="font-black text-secondary">{cert.title}</span> &mdash;{" "}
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
