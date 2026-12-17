"use client";

import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { Profile, ServiceOffering } from "@/types/portfolio";

export function ServicesSection({
  services,
  profile,
  onSelectService,
}: {
  services: ServiceOffering[];
  profile: Profile;
  onSelectService?: (serviceTitle: string) => void;
}) {
  const handleInquiry = (serviceTitle: string) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              06 / Services &amp; Freelancing
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              How I Can Help
            </h2>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
              Practical web development, API, and database capabilities tailored for personal sites, student startups, and small projects.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 font-mono text-xs"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: profile.availableForFreelance ? "var(--success)" : "var(--warning)",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {profile.availableForFreelance
                ? "Accepting freelance & collaboration inquiries"
                : "Currently focused on academic schedule"}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="surface-card surface-card-interactive flex flex-col justify-between rounded-xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent)",
                    }}
                  >
                    {service.category}
                  </span>
                  <span className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                    {service.pricingDisplay}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {service.description}
                </p>

                {service.deliverables.length > 0 ? (
                  <ul className="mt-4 space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                    {service.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: "var(--success)" }} aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-canvas)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleInquiry(service.title)}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-canvas)",
                  color: "var(--text-primary)",
                }}
              >
                {service.inquiryCtaLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
