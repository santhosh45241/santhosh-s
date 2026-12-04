import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      return;
    }

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${name} (${email})\n\n${message}`
    )}`;
    setStatus("Opening your email client with the pre-filled message.");
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mocha">
          Get in Touch
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-charcoal sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 max-w-2xl text-base text-taupe">
          Open to internships, project collaboration, and entry-level engineering roles.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.44fr_0.56fr]">
        <Reveal>
          <div className="space-y-6 rounded-2xl border border-edge bg-surface p-7 shadow-soft sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Direct Details
            </h2>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand/50 text-mocha">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-taupe">Email</p>
                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-sm font-medium text-charcoal hover:text-mocha"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 rounded-full border border-edge bg-beige/60 px-2.5 py-0.5 text-xs font-medium text-taupe hover:text-charcoal"
                  >
                    {copied ? <Check className="h-3 w-3 text-mocha" /> : <Copy className="h-3 w-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand/50 text-mocha">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-taupe">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="mt-0.5 block text-sm font-medium text-charcoal hover:text-mocha"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sand/50 text-mocha">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-taupe">Location</p>
                <p className="mt-0.5 text-sm text-charcoal">{profile.fullAddress}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-edge pt-5">
              {profile.links.github && (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-edge bg-beige/60 px-4 py-1.5 text-xs font-medium text-charcoal hover:border-mocha/50"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
                </a>
              )}
              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-edge bg-beige/60 px-4 py-1.5 text-xs font-medium text-charcoal hover:border-mocha/50"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5 text-mocha" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-edge bg-surface p-7 shadow-soft sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-charcoal">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-edge bg-beige/40 px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/60 focus:border-mocha focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-charcoal">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-edge bg-beige/40 px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/60 focus:border-mocha focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-medium text-charcoal">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship / Collaboration"
                className="mt-1.5 w-full rounded-xl border border-edge bg-beige/40 px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/60 focus:border-mocha focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-charcoal">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="mt-1.5 w-full resize-none rounded-xl border border-edge bg-beige/40 px-4 py-2.5 text-sm text-charcoal placeholder:text-taupe/60 focus:border-mocha focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-mocha px-6 py-3 text-sm font-medium text-white shadow-soft transition-colors hover:bg-mocha-hover"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Send via Email Client
            </button>

            {status && (
              <p role="status" className="text-xs font-medium text-mocha">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </div>
  );
}
