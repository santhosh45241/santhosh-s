import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../hooks/usePageMeta";

export function ContactPage() {
  usePageMeta({
    title: "Contact",
    description: `Contact ${profile.name} (${profile.role}) in ${profile.location}.`,
    path: "/contact",
  });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback not required
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim() || `Portfolio message from ${name}`;
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus("Please fill in your name, email, and message.");
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setStatus("Please enter a valid email address.");
      return;
    }

    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    )}`;
    window.location.href = mailtoUrl;
    setStatus("Opening your email client with the pre-filled message.");
  }

  return (
    <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 sm:py-20">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Get in Touch
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-ink sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 max-w-2xl text-base text-ink-muted">
          Interested in connecting for internships, project collaboration, or entry-level
          engineering roles? Send a message below or use my direct contact details.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
        <Reveal>
          <div className="space-y-6 rounded-md border border-border bg-surface p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded-sm border border-border px-2.5 py-1 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Phone
              </p>
              <a
                href={`tel:${profile.phone}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {profile.phone}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Location
              </p>
              <p className="mt-2 inline-flex items-start gap-2 text-sm text-ink-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{profile.fullAddress}</span>
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                Profiles
              </p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm font-medium">
                {profile.links.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-accent"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {!profile.links.github && (
                  <span className="text-xs text-ink-subtle">
                    TODO: Add GitHub link in src/data/profile.js
                  </span>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-md border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-ink">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-sm border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-ink">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-sm border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-ink">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship opportunity / Project inquiry"
                className="mt-1.5 w-full rounded-sm border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-ink">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="mt-1.5 w-full rounded-sm border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto"
            >
              Send via Email Client
            </button>

            {status && (
              <p role="status" className="text-xs font-medium text-accent">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </div>
  );
}
