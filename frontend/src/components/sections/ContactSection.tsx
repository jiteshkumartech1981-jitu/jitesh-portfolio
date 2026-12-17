"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Briefcase, CheckCircle2, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { submitContactForm } from "@/lib/api";
import type { Profile, ServiceOffering, SocialLink } from "@/types/portfolio";

export function ContactSection({
  profile,
  socialLinks,
  services,
  selectedService,
}: {
  profile: Profile;
  socialLinks: SocialLink[];
  services: ServiceOffering[];
  selectedService?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [serviceInterest, setServiceInterest] = useState(selectedService || "");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (selectedService) {
      setServiceInterest(selectedService);
      setSubject(`Inquiry: ${selectedService}`);
    }
  }, [selectedService]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ type: "error", text: "Please enter your name." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (subject.trim().length < 3) {
      setFeedback({ type: "error", text: "Please enter a subject." });
      return;
    }
    if (message.trim().length < 10) {
      setFeedback({ type: "error", text: "Please write at least 10 characters in your message." });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitContactForm({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        serviceInterest: serviceInterest || undefined,
        website,
      });
      setFeedback({ type: "success", text: res.message });
      setName("");
      setEmail("");
      setSubject("");
      setServiceInterest("");
      setMessage("");
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to send message.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const configuredLinks = socialLinks.filter((l) => l.visible && l.url && l.url.trim().length > 0);

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                09 / Contact &amp; Collaboration
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
                Let&apos;s Connect
              </h2>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                Reach out for software engineering internships, hackathon collaborations, open-source contributions, or freelance web development inquiries.
              </p>
            </div>

            <div className="surface-card space-y-3 rounded-xl p-5 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                {profile.email ? (
                  <a href={`mailto:${profile.email}`} className="hover:underline" style={{ color: "var(--text-primary)" }}>
                    {profile.email}
                  </a>
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>Email configurable in Admin Dashboard</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span style={{ color: profile.phone ? "var(--text-primary)" : "var(--text-muted)" }}>
                  {profile.phone || "Phone configurable in Admin Dashboard"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span style={{ color: profile.location ? "var(--text-primary)" : "var(--text-muted)" }}>
                  {profile.location || "Location configurable in Admin Dashboard"}
                </span>
              </div>
            </div>

            {/* Professional Profiles */}
            <div className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Professional Profiles
              </h3>
              <p className="mt-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                Direct links to explore my code, connect professionally, or request freelance work:
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {configuredLinks.map((link) => {
                  const Icon =
                    link.iconKey === "github"
                      ? Github
                      : link.iconKey === "linkedin"
                      ? Linkedin
                      : Briefcase;
                  return (
                    <a
                      key={link.id}
                      href={link.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-canvas)",
                        color: "var(--text-primary)",
                      }}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {link.label}
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} noValidate className="surface-card rounded-2xl p-6 sm:p-8">
            <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
              Send a Message
            </h3>
            <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
              Validated server-side with spam protection. Submissions are stored securely in the Admin inbox.
            </p>

            {/* Hidden honeypot input */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Leave this blank</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Alex Verma"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-canvas)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-canvas)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship, collaboration, or project inquiry"
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-canvas)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                  Service Interest (Optional)
                </label>
                <select
                  id="contact-service"
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-canvas)",
                    color: "var(--text-primary)",
                  }}
                >
                  <option value="">General Inquiry</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the opportunity, project scope, or timeline..."
                className="mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-canvas)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            {feedback ? (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-lg border px-3.5 py-2.5 text-xs font-medium"
                style={{
                  borderColor: feedback.type === "success" ? "var(--success)" : "var(--danger)",
                  backgroundColor:
                    feedback.type === "success"
                      ? "rgba(52, 211, 153, 0.1)"
                      : "rgba(248, 113, 113, 0.1)",
                  color: feedback.type === "success" ? "var(--success)" : "var(--danger)",
                }}
              >
                {feedback.type === "success" ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : null}
                <span>{feedback.text}</span>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
              style={{
                backgroundColor: "var(--accent)",
                color: "#080d18",
              }}
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
