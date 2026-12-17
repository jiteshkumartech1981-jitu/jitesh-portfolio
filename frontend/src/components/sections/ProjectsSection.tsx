"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, FolderGit2, Layers, Users, User } from "lucide-react";
import type { Project, ProjectCategory } from "@/types/portfolio";

const PROJECT_FILTERS: Array<{ key: ProjectCategory | "ALL"; label: string }> = [
  { key: "ALL", label: "All Projects" },
  { key: "FULL_STACK", label: "Full Stack" },
  { key: "FRONTEND", label: "Frontend" },
  { key: "BACKEND", label: "Backend" },
  { key: "JAVA", label: "Java" },
  { key: "IOT", label: "IoT" },
  { key: "OTHER", label: "Other" },
];

export const CATEGORY_NAMES: Record<ProjectCategory, string> = {
  FULL_STACK: "Full Stack",
  FRONTEND: "Frontend",
  BACKEND: "Backend",
  JAVA: "Java",
  IOT: "IoT",
  OTHER: "Other",
};

export const STATUS_LABELS: Record<Project["developmentStatus"], string> = {
  COMPLETED: "Completed",
  IN_PROGRESS: "In Progress",
  PROTOTYPE: "Prototype",
  MAINTAINED: "Maintained",
};

export function ProjectsSection({
  projects,
  showAllLink = true,
}: {
  projects: Project[];
  showAllLink?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "ALL">("ALL");

  const filtered =
    selectedCategory === "ALL"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              03 / Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              Project Portfolio
            </h2>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
              Team and individual builds with clear problem statements, architecture choices, and honest personal contributions.
            </p>
          </div>
          {showAllLink ? (
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--text-secondary)" }}
            >
              All Projects Page
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        {/* Category Filter Bar */}
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((item) => {
            const active = selectedCategory === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setSelectedCategory(item.key)}
                className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-subtle)",
                  backgroundColor: active ? "var(--accent-soft)" : "var(--bg-surface)",
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="surface-card mt-8 rounded-xl p-8 text-center">
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              No projects match the {PROJECT_FILTERS.find((f) => f.key === selectedCategory)?.label} filter yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className="mt-3 font-mono text-xs underline"
              style={{ color: "var(--accent)" }}
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="surface-card surface-card-interactive flex flex-col justify-between rounded-xl overflow-hidden"
              >
                <div>
                  {/* Project visual header / thumbnail */}
                  <Link href={`/projects/${project.slug}`} className="block border-b" style={{ borderColor: "var(--border-subtle)" }}>
                    {project.thumbnailUrl ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        loading="lazy"
                        className="h-44 w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-40 flex-col justify-between p-5"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(56,189,248,0.08), rgba(129,140,248,0.08))",
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px]"
                            style={{
                              borderColor: "var(--border-subtle)",
                              backgroundColor: "var(--bg-surface)",
                              color: "var(--accent)",
                            }}
                          >
                            <Layers className="h-3 w-3" aria-hidden="true" />
                            {CATEGORY_NAMES[project.category]}
                          </span>
                          <span
                            className="rounded-md px-2 py-0.5 font-mono text-[11px]"
                            style={{
                              backgroundColor: "var(--bg-surface)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {STATUS_LABELS[project.developmentStatus]}
                          </span>
                        </div>
                        <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
                          /{project.slug}
                        </p>
                      </div>
                    )}
                  </Link>

                  <div className="p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px]" style={{ color: "var(--text-muted)" }}>
                      {project.teamType === "TEAM" ? (
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                          Team Project
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                          Individual Project
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                      <Link href={`/projects/${project.slug}`} className="hover:text-[var(--accent)]">
                        {project.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.shortDescription}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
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
                </div>

                <div
                  className="flex items-center justify-between border-t px-5 py-3.5"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--accent)" }}
                  >
                    Case Study &amp; Details
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="transition-colors hover:text-[var(--accent)]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="transition-colors hover:text-[var(--accent)]"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
