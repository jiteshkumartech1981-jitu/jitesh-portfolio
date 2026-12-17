import { BookOpen, Compass, Cpu, GraduationCap, Target } from "lucide-react";
import type { Profile } from "@/types/portfolio";

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="scroll-mt-20 border-b py-16 sm:py-20" style={{ borderColor: "var(--border-subtle)" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.38fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              01 / About Me
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              Engineering foundations, continuous learning.
            </h2>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Focused on writing clean code, modeling reliable databases, and shipping real-world projects.
            </p>

            {/* Currently Working On Highlight */}
            <div
              className="mt-6 rounded-xl border p-4"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--accent-soft)",
              }}
            >
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Currently Working On
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-primary)" }}>
                {profile.currentlyWorkingOn}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface-card rounded-xl p-6">
              <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                Biography & Education
              </h3>
              <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: "var(--text-secondary)" }}>
                {profile.biography}
              </p>

              <div
                className="mt-5 flex flex-col gap-2 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-canvas)",
                }}
              >
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      {profile.educationDegree}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {profile.educationInstitution}
                    </p>
                  </div>
                </div>
                {profile.educationPeriod ? (
                  <span
                    className="self-start rounded-md border px-2.5 py-1 font-mono text-xs sm:self-center"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {profile.educationPeriod}
                  </span>
                ) : null}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="surface-card rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  <Compass className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Developer Journey
                </div>
                <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {profile.developerJourney}
                </p>
              </div>

              <div className="surface-card rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  <BookOpen className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Learning Goals
                </div>
                <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {profile.learningGoals}
                </p>
              </div>

              <div className="surface-card rounded-xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                  <Target className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Problem Solving
                </div>
                <p className="mt-2.5 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                  {profile.problemSolvingApproach}
                </p>
              </div>
            </div>

            {/* Career Interests */}
            <div className="surface-card rounded-xl p-5">
              <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Career Interests
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.careerInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border px-3 py-1 text-xs font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-canvas)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
