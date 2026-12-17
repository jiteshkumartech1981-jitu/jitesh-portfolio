import { Briefcase, Calendar, MapPin } from "lucide-react";
import type { Experience, ExperienceRoleType } from "@/types/portfolio";

const ROLE_TYPE_LABELS: Record<ExperienceRoleType, string> = {
  INTERNSHIP: "Internship",
  CAMPUS_AMBASSADOR: "Campus Ambassador",
  STUDENT_LEADERSHIP: "Student Leadership",
  HACKATHON: "Hackathon",
  EVENT: "Technical Event",
  VOLUNTEER: "Volunteer",
  TEAM_PROJECT: "Team Project",
};

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            04 / Experience &amp; Leadership
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
            Engineering &amp; Campus Journey
          </h2>
          <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
            Verified team builds, technical events, and leadership milestones—fully editable as new internships and roles are added.
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="surface-card mt-8 rounded-xl p-8 text-sm" style={{ color: "var(--text-secondary)" }}>
            No timeline entries added yet. Add internships, campus roles, or events in the Admin Dashboard.
          </div>
        ) : (
          <div className="relative mt-10 space-y-6 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-[var(--border-subtle)]">
            {experiences.map((item) => (
              <div key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-6 top-6 h-3 w-3 rounded-full border-2"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--bg-canvas)",
                  }}
                />
                <div className="surface-card rounded-xl p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 font-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        <Briefcase className="h-3 w-3" aria-hidden="true" />
                        {ROLE_TYPE_LABELS[item.roleType]}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                      {(item.startDate || item.endDate || item.current) && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.startDate || ""}
                          {item.current ? " — Present" : item.endDate && item.endDate !== item.startDate ? ` — ${item.endDate}` : ""}
                        </span>
                      )}
                      {item.location ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item.description}
                  </p>

                  {item.highlights.length > 0 ? (
                    <ul className="mt-4 space-y-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
