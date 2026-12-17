import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  User,
  Users,
  Wrench,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CATEGORY_NAMES, STATUS_LABELS } from "@/components/sections/ProjectsSection";
import { getPortfolioOverview, getProjectBySlug } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, { data: overview }] = await Promise.all([
    getProjectBySlug(slug),
    getPortfolioOverview(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar resumeUrl={overview.profile.resumeUrl} />
      <main className="flex-1 py-12 sm:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Projects
          </Link>

          <header className="mt-6 border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span
                className="rounded px-2.5 py-1 font-medium"
                style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
              >
                {CATEGORY_NAMES[project.category]}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded border px-2.5 py-1"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
              >
                {project.teamType === "TEAM" ? (
                  <>
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Team Project
                  </>
                ) : (
                  <>
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    Individual Project
                  </>
                )}
              </span>
              <span
                className="rounded border px-2.5 py-1"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
              >
                Status: {STATUS_LABELS[project.developmentStatus]}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>
              {project.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed sm:text-lg" style={{ color: "var(--text-secondary)" }}>
              {project.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  View Source on GitHub
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed px-4 py-2 font-mono text-xs"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                >
                  <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                  GitHub Repository URL editable in Admin
                </span>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-surface)",
                    color: "var(--text-primary)",
                  }}
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              ) : null}
            </div>
          </header>

          {project.thumbnailUrl ? (
            <div className="mt-8 overflow-hidden rounded-xl border" style={{ borderColor: "var(--border-subtle)" }}>
              <img src={project.thumbnailUrl} alt={project.title} className="w-full object-cover" />
            </div>
          ) : null}

          <div className="mt-8 space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              <section className="surface-card rounded-xl p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.problemStatement}
                </p>
              </section>

              <section className="surface-card rounded-xl p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                  Solution &amp; Architecture
                </h2>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.solution}
                </p>
              </section>
            </div>

            <section className="surface-card rounded-xl p-6">
              <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                My Personal Contribution
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {project.personalContribution}
              </p>
            </section>

            {(project.hardwareDetails || project.softwareDetails) && (
              <div className="grid gap-5 md:grid-cols-2">
                {project.hardwareDetails ? (
                  <section className="surface-card rounded-xl p-6">
                    <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      <Cpu className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                      Hardware Components
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.hardwareDetails}
                    </p>
                  </section>
                ) : null}

                {project.softwareDetails ? (
                  <section className="surface-card rounded-xl p-6">
                    <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      <Wrench className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                      Software &amp; Implementation
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {project.softwareDetails}
                    </p>
                  </section>
                ) : null}
              </div>
            )}

            <div className="grid gap-5 md:grid-cols-2">
              <section className="surface-card rounded-xl p-6">
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Main Features
                </h2>
                <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--success)" }} aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="surface-card rounded-xl p-6">
                <div className="flex items-center gap-2 text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  <Lightbulb className="h-4 w-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Key Learnings
                </div>
                <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {project.keyLearnings.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="surface-card rounded-xl p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Technology Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border px-3 py-1 font-mono text-xs font-medium"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-canvas)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {project.images && project.images.length > 0 ? (
              <section className="surface-card rounded-xl p-6">
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Additional Screenshots
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {project.images.map((img) => (
                    <figure
                      key={img.id}
                      className="overflow-hidden rounded-lg border"
                      style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}
                    >
                      <img src={img.imageUrl} alt={img.caption || project.title} loading="lazy" className="h-48 w-full object-cover" />
                      {img.caption ? (
                        <figcaption className="px-3 py-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                          {img.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </article>
      </main>
      <Footer profile={overview.profile} socialLinks={overview.socialLinks} />
    </>
  );
}
