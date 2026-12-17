"use client";

import { useState } from "react";
import type { ProficiencyLevel, Skill, SkillCategory } from "@/types/portfolio";

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  PROGRAMMING_LANGUAGES: "Programming Languages",
  FRONTEND: "Frontend Development",
  BACKEND: "Backend Development",
  DATABASES: "Databases",
  TOOLS_PLATFORMS: "Tools & Platforms",
  OTHER: "Other Technical Skills",
};

const CATEGORY_ORDER: SkillCategory[] = [
  "PROGRAMMING_LANGUAGES",
  "FRONTEND",
  "BACKEND",
  "DATABASES",
  "TOOLS_PLATFORMS",
  "OTHER",
];

const PROFICIENCY_META: Record<
  ProficiencyLevel,
  { label: string; color: string; bg: string }
> = {
  COMFORTABLE: {
    label: "Comfortable with",
    color: "var(--success)",
    bg: "rgba(52, 211, 153, 0.12)",
  },
  CURRENTLY_LEARNING: {
    label: "Currently learning",
    color: "var(--accent)",
    bg: "var(--accent-soft)",
  },
  FAMILIAR: {
    label: "Familiar with",
    color: "var(--accent-secondary)",
    bg: "rgba(129, 140, 248, 0.12)",
  },
};

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const [filter, setFilter] = useState<ProficiencyLevel | "ALL">("ALL");

  const filtered =
    filter === "ALL" ? skills : skills.filter((s) => s.proficiency === filter);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              02 / Technical Skills
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              Tools &amp; Technologies
            </h2>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
              Categorized honestly by real project experience—without fabricated percentages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by familiarity">
            {(
              [
                ["ALL", "All"],
                ["COMFORTABLE", "Comfortable with"],
                ["CURRENTLY_LEARNING", "Currently learning"],
                ["FAMILIAR", "Familiar with"],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? "var(--accent)" : "var(--border-subtle)",
                    backgroundColor: active ? "var(--accent-soft)" : "var(--bg-surface)",
                    color: active ? "var(--accent)" : "var(--text-secondary)",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_ORDER.map((category) => {
            const items = filtered.filter((s) => s.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} className="surface-card rounded-xl p-5">
                <h3
                  className="border-b pb-3 font-mono text-xs font-semibold uppercase tracking-wider"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  {CATEGORY_LABELS[category]}
                </h3>
                <ul className="mt-4 space-y-3">
                  {items.map((skill) => {
                    const meta = PROFICIENCY_META[skill.proficiency];
                    return (
                      <li key={skill.id} className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            {skill.name}
                          </p>
                          {skill.notes ? (
                            <p className="mt-0.5 text-xs" style={{ color: "var(--text-muted)" }}>
                              {skill.notes}
                            </p>
                          ) : null}
                        </div>
                        <span
                          className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium"
                          style={{ color: meta.color, backgroundColor: meta.bg }}
                        >
                          {meta.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
