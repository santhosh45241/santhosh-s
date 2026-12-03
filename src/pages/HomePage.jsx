import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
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
import { SectionHeading } from "../components/SectionHeading";
import { SubHeading } from "../components/SubHeading";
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
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("");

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

  function handleContactSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setFormStatus("Please fill in your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormStatus("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormStatus("Opening your email client...");
  }

  return (
    <div>
      {/* =====================================================================
          1. HERO (#home) — 50/50 Neobrutalist Split
         ===================================================================== */}
      <section
        id="home"
        className="flex min-h-[calc(100vh-3.5rem)] flex-col items-stretch bg-accent lg:min-h-screen lg:flex-row"
      >
        <div className="flex w-full flex-col justify-center px-6 py-14 sm:px-12 lg:w-1/2 lg:px-14">
          <Reveal>
            <p className="text-sm font-black uppercase tracking-widest text-secondary sm:text-base">
              HI THERE!
            </p>

            <h1 className="mt-3 text-4xl font-black uppercase leading-[1.08] tracking-tight text-secondary sm:text-5xl xl:text-6xl">
              I&apos;M{" "}
              <span className="mt-2 inline-block border-[3px] border-secondary bg-secondary px-3 py-1 text-primary shadow-brutal-sm">
                {profile.name}
              </span>
            </h1>

            <div className="mt-5">
              <span className="inline-block border-[3px] border-secondary bg-primary px-4 py-1.5 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal-sm sm:text-sm">
                {profile.role}
              </span>
            </div>

            <p className="mt-6 max-w-md text-base font-bold leading-relaxed text-secondary/80 sm:text-lg">
              {profile.heroBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 border-[3px] border-secondary bg-primary px-7 py-3.5 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary hover:text-primary hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 sm:text-sm"
              >
                MORE ABOUT ME
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={openResume}
                className="inline-flex items-center gap-2 border-[3px] border-secondary bg-white px-6 py-3.5 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-primary hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 sm:text-sm"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                VIEW RÉSUMÉ
              </button>
            </div>
          </Reveal>
        </div>

        {/* Right Portrait Column */}
        <div className="relative h-[52vh] w-full overflow-hidden border-t-[6px] border-secondary bg-white lg:h-auto lg:min-h-screen lg:w-1/2 lg:border-l-[6px] lg:border-t-0">
          <img
            src={profile.avatar}
            alt={`Portrait of ${profile.name}`}
            width={800}
            height={1000}
            className="h-full w-full object-cover object-[center_18%]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-6 right-6 hidden h-24 w-6 border-[3px] border-secondary bg-primary shadow-brutal-sm lg:block"
          />
        </div>
      </section>

      {/* =====================================================================
          2. ABOUT ME (#about)
         ===================================================================== */}
      <section id="about" className="border-t-[3px] border-secondary bg-accent px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div
              aria-hidden="true"
              className="mx-auto mb-12 h-2 w-24 border-[3px] border-secondary bg-primary shadow-brutal-sm"
            />

            <div className="mx-auto max-w-4xl">
              <h2 className="text-2xl font-black uppercase tracking-tight text-secondary sm:text-3xl">
                ABOUT{" "}
                <span className="inline-block border-[3px] border-secondary bg-primary px-3 py-0.5 text-secondary shadow-brutal-sm">
                  {profile.name}
                </span>
              </h2>
              <p className="mt-5 text-base font-bold leading-relaxed text-secondary/80 sm:text-lg">
                {profile.summary}
              </p>
            </div>
          </Reveal>

          <div
            aria-hidden="true"
            className="my-16 h-[4px] w-full bg-secondary shadow-brutal-sm"
          />

          {/* What I Do! */}
          <Reveal>
            <SubHeading title="WHAT I DO!" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
              {profile.whatIDo.map((item) => {
                const Icon = WHAT_I_DO_ICONS[item.icon] || Code2;
                return (
                  <div
                    key={item.id}
                    className="flex items-start gap-5 border-[3px] border-secondary bg-white p-6 shadow-brutal transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
                      <Icon className="h-7 w-7 text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-black uppercase tracking-tight text-secondary sm:text-lg">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-secondary/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div
            aria-hidden="true"
            className="my-16 h-[4px] w-full bg-secondary shadow-brutal-sm"
          />

          {/* Education Timeline */}
          <Reveal>
            <SubHeading title="EDUCATION" icon={GraduationCap} />
            <div className="ml-4 space-y-10 border-l-[3px] border-secondary pl-8">
              {profile.education.map((edu) => (
                <div key={edu.degree} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[45px] top-1 h-6 w-6 border-[3px] border-secondary bg-primary shadow-brutal-sm"
                  />
                  <div className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h4 className="text-lg font-black uppercase tracking-tight text-secondary">
                        {edu.degree}
                      </h4>
                      <span className="border-2 border-secondary bg-primary px-3 py-1 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-bold text-secondary/80">
                      {edu.institution}
                    </p>
                    {edu.detail && (
                      <p className="mt-3 inline-block border-2 border-secondary bg-accent px-3 py-1 text-xs font-black uppercase tracking-wider text-secondary">
                        {edu.detail}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div
            aria-hidden="true"
            className="my-16 h-[4px] w-full bg-secondary shadow-brutal-sm"
          />

          {/* Languages */}
          <Reveal>
            <SubHeading title="LANGUAGES" icon={Languages} />
            <div className="grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
              {profile.languages.map((lang) => (
                <div
                  key={lang.code}
                  className="flex items-center justify-between border-[3px] border-secondary bg-white p-6 shadow-brutal transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  <span className="text-lg font-black uppercase tracking-wide text-secondary">
                    {lang.name}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center border-[3px] border-secondary bg-primary text-sm font-black text-secondary shadow-brutal-sm">
                    {lang.code}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          3. SKILLS (#skills)
         ===================================================================== */}
      <section id="skills" className="border-t-[3px] border-secondary bg-accent px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading prefix="TECHNICAL" highlight="SKILLS" />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.area}
                  className="border-[3px] border-secondary bg-white shadow-brutal"
                >
                  <div className="flex items-center gap-2.5 border-b-[3px] border-secondary bg-primary px-5 py-3 shadow-brutal-sm">
                    <Code2 className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-secondary">
                      {group.area}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3 p-6">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="border-2 border-secondary bg-accent px-4 py-2 text-xs font-bold text-secondary shadow-brutal-sm transition-colors duration-150 hover:bg-primary sm:text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          4. PROJECTS (#projects)
         ===================================================================== */}
      <section id="projects" className="border-t-[3px] border-secondary bg-accent px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading prefix="COMPLETED" highlight="PROJECTS" />

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="flex h-full flex-col border-[3px] border-secondary bg-white p-6 shadow-brutal transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
                >
                  <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-widest text-secondary/60">
                    <span>{project.category}</span>
                    <span>{project.period}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-secondary">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-grow text-sm font-semibold leading-relaxed text-secondary/80">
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

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t-[3px] border-secondary pt-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 border-2 border-secondary bg-secondary px-3 py-1.5 text-xs font-black uppercase tracking-wider text-primary shadow-brutal-sm transition-colors hover:bg-primary hover:text-secondary"
                    >
                      Case Study
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.links.code ? (
                      <a
                        href={project.links.code}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border-2 border-secondary bg-white px-3 py-1.5 text-xs font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                      >
                        Code
                      </a>
                    ) : (
                      <span className="border-2 border-dashed border-secondary/40 px-2.5 py-1 text-[10px] font-bold uppercase text-secondary/60">
                        Code: TODO
                      </span>
                    )}

                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-auto inline-flex items-center gap-1 border-2 border-secondary bg-white px-3 py-1.5 text-xs font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                      >
                        Demo
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border-[3px] border-secondary bg-white px-6 py-3 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-primary"
              >
                View Full Projects Archive
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          5. EXPERIENCE & CERTIFICATIONS (#experience)
         ===================================================================== */}
      <section id="experience" className="border-t-[3px] border-secondary bg-accent px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <SectionHeading prefix="EXPERIENCE &" highlight="CERTIFICATIONS" />

            {/* Internship & Work */}
            <SubHeading title="INTERNSHIP & WORK" icon={Briefcase} />
            <div className="relative ml-3 space-y-8 border-l-[4px] border-secondary pl-8">
              {experience.map((item) => (
                <div key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[46px] top-6 h-6 w-6 border-[3px] border-secondary bg-primary shadow-brutal-sm"
                  />
                  <article className="border-[3px] border-secondary bg-white p-6 shadow-brutal">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="text-lg font-black uppercase tracking-tight text-secondary">
                          {item.role}
                        </h4>
                        <p className="mt-1 inline-block bg-primary px-2 py-0.5 text-xs font-black uppercase tracking-wider text-secondary">
                          {item.organization}
                        </p>
                      </div>
                      <span className="whitespace-nowrap border-2 border-secondary bg-accent px-3 py-1 text-xs font-black uppercase text-secondary shadow-brutal-sm">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm font-semibold leading-relaxed text-secondary/80">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                </div>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="my-16 h-[4px] w-full bg-secondary shadow-brutal-sm"
            />

            {/* Workshops & Certifications */}
            <SubHeading title="CERTIFICATIONS" icon={Award} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  className="flex cursor-pointer flex-col justify-between border-[3px] border-secondary bg-white p-6 shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
                >
                  <div>
                    <span className="inline-block border-2 border-secondary bg-primary px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest text-secondary shadow-brutal-sm">
                      {cert.issuer}
                    </span>
                    <h4 className="mt-3 text-base font-black uppercase tracking-tight text-secondary">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm font-semibold text-secondary/75">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span className="inline-flex items-center gap-1.5 border-2 border-secondary bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wider text-secondary shadow-brutal-sm">
                      VIEW CERTIFICATE &rarr;
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================================
          6. CONTACT (#contact)
         ===================================================================== */}
      <section id="contact" className="border-t-[3px] border-secondary bg-accent px-6 py-20 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading prefix="GET IN" highlight="TOUCH" />

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Left Column */}
              <div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-secondary">
                  Let&apos;s Connect
                </h3>
                <p className="mt-3 max-w-md text-base font-bold leading-relaxed text-secondary/80">
                  Open to internships, technical collaborations, and entry-level software
                  opportunities.
                </p>

                <div className="mt-8 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
                      <Phone className="h-5 w-5 text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-secondary/60">
                        Phone
                      </p>
                      <a
                        href={`tel:${profile.phone}`}
                        className="text-base font-black text-secondary hover:underline"
                      >
                        {profile.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
                      <Mail className="h-5 w-5 text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-secondary/60">
                        Email
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${profile.email}`}
                          className="break-all text-base font-black text-secondary hover:underline"
                        >
                          {profile.email}
                        </a>
                        <button
                          type="button"
                          onClick={copyEmail}
                          className="inline-flex items-center gap-1 border-2 border-secondary bg-white px-2 py-0.5 text-[10px] font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                        >
                          {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          {copied ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border-[3px] border-secondary bg-primary shadow-brutal-sm">
                      <MapPin className="h-5 w-5 text-secondary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-secondary/60">
                        Location
                      </p>
                      <p className="text-sm font-black text-secondary">
                        {profile.fullAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Form */}
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="space-y-5 border-[3px] border-secondary bg-white p-6 shadow-brutal sm:p-8"
              >
                <div>
                  <label
                    htmlFor="home-name"
                    className="block text-xs font-black uppercase tracking-widest text-secondary"
                  >
                    Name
                  </label>
                  <input
                    id="home-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full border-[3px] border-secondary bg-accent px-4 py-3 text-sm font-bold text-secondary placeholder:text-gray-500 focus:bg-primary/10 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-email"
                    className="block text-xs font-black uppercase tracking-widest text-secondary"
                  >
                    Email
                  </label>
                  <input
                    id="home-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full border-[3px] border-secondary bg-accent px-4 py-3 text-sm font-bold text-secondary placeholder:text-gray-500 focus:bg-primary/10 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="home-msg"
                    className="block text-xs font-black uppercase tracking-widest text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="home-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message..."
                    className="mt-2 w-full resize-none border-[3px] border-secondary bg-accent px-4 py-3 text-sm font-bold text-secondary placeholder:text-gray-500 focus:bg-primary/10 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-secondary bg-primary px-6 py-4 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary hover:text-primary hover:shadow-brutal-lg"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>

                {formStatus && (
                  <p role="status" className="text-xs font-black uppercase text-secondary">
                    {formStatus}
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="relative w-full max-w-xl border-[4px] border-secondary bg-white shadow-brutal-lg">
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border-2 border-secondary bg-white text-secondary shadow-brutal-sm hover:bg-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-accent p-8">
              {selectedCert.certificateImage ? (
                <img
                  src={selectedCert.certificateImage}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[65vh] border-[3px] border-secondary object-contain"
                />
              ) : (
                <div className="border-[3px] border-dashed border-secondary bg-white p-8 text-center">
                  <Award className="mx-auto h-10 w-10 text-secondary" aria-hidden="true" />
                  <h4
                    id="cert-modal-title"
                    className="mt-4 text-lg font-black uppercase text-secondary"
                  >
                    {selectedCert.title}
                  </h4>
                  <p className="mt-2 text-sm font-bold text-secondary/75">
                    {selectedCert.description}
                  </p>
                  <p className="mt-4 inline-block border-2 border-secondary bg-accent px-3 py-1 text-xs font-bold text-secondary/70">
                    TODO: Add certificateImage path in src/data/certifications.js
                  </p>
                </div>
              )}
            </div>

            <div className="border-t-[3px] border-secondary bg-primary px-6 py-4">
              <p className="text-xs font-black uppercase tracking-widest text-secondary">
                {selectedCert.issuer}
              </p>
              <p className="mt-0.5 text-sm font-black text-secondary">
                {selectedCert.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
