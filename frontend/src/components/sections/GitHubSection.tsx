import { Code2, ExternalLink, GitFork, Github, Star } from "lucide-react";
import type { GitHubFetchResult } from "@/lib/github";

export function GitHubSection({ github }: { github: GitHubFetchResult }) {
  return (
    <section
      id="github"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              07 / Open Source &amp; Code
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              Public GitHub Repositories
            </h2>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
              Live repositories fetched from GitHub&apos;s public REST API with graceful fallback when rate-limited or offline.
            </p>
          </div>
          <a
            href={github.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            Visit GitHub Profile
            <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>

        {github.status === "ok" && github.repos.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {github.repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card surface-card-interactive flex flex-col justify-between rounded-xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                      <h3 className="truncate font-mono text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                        {repo.name}
                      </h3>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--text-muted)" }} aria-hidden="true" />
                  </div>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--text-secondary)" }}>
                    {repo.description || "Repository details available on GitHub."}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t pt-3 font-mono text-xs" style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}>
                  <span>{repo.language || "Code"}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="surface-card mt-8 rounded-xl p-6">
            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
              {github.status === "empty"
                ? "No public non-fork repositories are currently listed on this GitHub profile."
                : github.status === "rate_limited"
                ? "GitHub public API rate limit reached temporarily."
                : "Could not reach GitHub public API from this environment."}
            </p>
            <p className="mt-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
              Explore repositories directly on{" "}
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[var(--accent)]"
                style={{ color: "var(--accent)" }}
              >
                {github.profileUrl}
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
