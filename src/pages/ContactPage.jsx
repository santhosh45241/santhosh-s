import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/profile";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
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
    <div className="mx-auto max-w-6xl px-6 py-16 sm:px-12 sm:py-20">
      <Reveal>
        <SectionHeading prefix="GET IN" highlight="TOUCH" />
      </Reveal>

      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="space-y-6 border-[3px] border-secondary bg-white p-6 shadow-brutal sm:p-8">
            <h2 className="text-2xl font-black uppercase text-secondary">Direct Details</h2>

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
                    className="break-all text-sm font-black text-secondary hover:underline"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1 border-2 border-secondary bg-accent px-2 py-0.5 text-[10px] font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                  >
                    {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            </div>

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
                  className="text-sm font-black text-secondary hover:underline"
                >
                  {profile.phone}
                </a>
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
                <p className="text-sm font-bold text-secondary">{profile.fullAddress}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 border-t-[3px] border-secondary pt-5">
              {profile.links.linkedin && (
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-2 border-secondary bg-accent px-3 py-1.5 text-xs font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {profile.links.github && (
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-2 border-secondary bg-accent px-3 py-1.5 text-xs font-black uppercase text-secondary shadow-brutal-sm hover:bg-primary"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 border-[3px] border-secondary bg-white p-6 shadow-brutal sm:p-8"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-black uppercase tracking-widest text-secondary"
              >
                Your Name
              </label>
              <input
                id="contact-name"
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
                htmlFor="contact-email"
                className="block text-xs font-black uppercase tracking-widest text-secondary"
              >
                Email Address
              </label>
              <input
                id="contact-email"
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
                htmlFor="contact-subject"
                className="block text-xs font-black uppercase tracking-widest text-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship / Collaboration"
                className="mt-2 w-full border-[3px] border-secondary bg-accent px-4 py-3 text-sm font-bold text-secondary placeholder:text-gray-500 focus:bg-primary/10 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-black uppercase tracking-widest text-secondary"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here..."
                className="mt-2 w-full resize-none border-[3px] border-secondary bg-accent px-4 py-3 text-sm font-bold text-secondary placeholder:text-gray-500 focus:bg-primary/10 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 border-[3px] border-secondary bg-primary px-6 py-4 text-xs font-black uppercase tracking-widest text-secondary shadow-brutal transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-secondary hover:text-primary"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </button>

            {status && (
              <p role="status" className="text-xs font-black uppercase text-secondary">
                {status}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </div>
  );
}
