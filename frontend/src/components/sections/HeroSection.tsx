"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  Briefcase,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import type { Profile, SocialLink } from "@/types/portfolio";

const FOCUS_AREAS = [
  "Full Stack Web Applications",
  "Java & Spring Boot APIs",
  "MySQL Relational Modeling",
  "Modern TypeScript Interfaces",
];

export function HeroSection({
  profile,
  socialLinks,
}: {
  profile: Profile;
  socialLinks: SocialLink[];
}) {
  const [focusIdx, setFocusIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % FOCUS_AREAS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const visibleLinks = socialLinks.filter((l) => l.visible);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b py-16 sm:py-24"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="bg-dev-grid pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.85fr]">
          <div className="animate-fade-up space-y-6">
            {/* Availability Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-secondary)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: profile.availableForFreelance
                    ? "var(--success)"
                    : "var(--warning)",
                }}
              />
              <span>{profile.availabilityLabel}</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
                Software Engineering Portfolio
              </p>
              <h1
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
                style={{ color: "var(--text-primary)" }}
              >
                {profile.fullName}
              </h1>
              <p className="text-xl font-semibold sm:text-2xl" style={{ color: "var(--text-secondary)" }}>
                {profile.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--text-secondary)" }}>
              {profile.shortIntro}
            </p>

            {/* Subtle rotating focus strip */}
            <div
              className="inline-flex items-center gap-2.5 rounded-lg border px-3.5 py-2 font-mono text-xs"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-secondary)",
              }}
            >
              <span style={{ color: "var(--accent)" }}>$ focus --current</span>
              <span style={{ color: "var(--text-primary)" }}>{FOCUS_AREAS[focusIdx]}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "#080d18",
                }}
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {profile.resumeUrl ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-primary)",
                  }}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              ) : (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-secondary)",
                  }}
                  title="Upload your Resume PDF from the Admin Dashboard"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume (Upload in Admin)
                </Link>
              )}

              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "transparent",
                  color: "var(--text-primary)",
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {visibleLinks.map((link) => {
                const Icon = getSocialIcon(link.iconKey);
                if (link.url && link.url.trim().length > 0) {
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-surface)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{link.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={link.id}
                    href="/admin"
                    className="inline-flex items-center gap-2 rounded-md border border-dashed px-3 py-1.5 text-xs transition-colors hover:border-[var(--accent)]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-muted)",
                    }}
                    title={`${link.label} URL not set yet — configure in Admin`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{link.label} (Add URL in Admin)</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right Column: Profile Card & Academic Snapshot */}
          <div className="surface-card rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left lg:flex-col lg:items-center lg:text-center">
              {profile.profileImageUrl ? (
                <img
                  src={profile.profileImageUrl}
                  alt={`${profile.fullName} profile photograph`}
                  className="h-32 w-32 rounded-2xl border object-cover"
                  style={{ borderColor: "var(--border-strong)" }}
                />
              ) : (
                <div
                  className="flex h-32 w-32 flex-col items-center justify-center rounded-2xl border font-mono"
                  style={{
                    borderColor: "var(--border-strong)",
                    background:
                      "linear-gradient(135deg, rgba(56,189,248,0.14), rgba(129,140,248,0.14))",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="text-3xl font-bold tracking-tight" style={{ color: "var(--accent)" }}>
                    JKT
                  </span>
                  <span className="mt-1 text-[10px] uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                    Photo Editable
                  </span>
                </div>
              )}

              <div className="mt-5 space-y-3 sm:ml-5 sm:mt-0 lg:ml-0 lg:mt-5">
                <div>
                  <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                    Academic Profile
                  </h2>
                  <p className="mt-1 flex items-center justify-center gap-1.5 text-xs sm:justify-start lg:justify-center" style={{ color: "var(--accent)" }}>
                    <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{profile.educationDegree}</span>
                  </p>
                </div>

                <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {profile.educationInstitution}
                </p>

                <div
                  className="space-y-2 rounded-xl border p-3.5 text-left text-xs"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-canvas)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: "var(--text-muted)" }}>Location</span>
                    <span className="flex items-center gap-1 font-medium" style={{ color: "var(--text-primary)" }}>
                      <MapPin className="h-3 w-3" style={{ color: "var(--accent)" }} aria-hidden="true" />
                      {profile.location || "Editable in Admin"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: "var(--text-muted)" }}>GitHub</span>
                    <a
                      href="https://github.com/jiteshkumartech1981-jitu"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-medium hover:underline"
                      style={{ color: "var(--accent)" }}
                    >
                      @jiteshkumartech1981-jitu
                    </a>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span style={{ color: "var(--text-muted)" }}>Freelance</span>
                    <span className="font-medium" style={{ color: profile.availableForFreelance ? "var(--success)" : "var(--warning)" }}>
                      {profile.availableForFreelance ? "Available" : "Paused"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function getSocialIcon(iconKey: string) {
  switch (iconKey.toLowerCase()) {
    case "github":
      return Github;
    case "linkedin":
      return Linkedin;
    default:
      return Briefcase;
  }
}
