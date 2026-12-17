import type { GitHubRepo } from "@/types/portfolio";

export const GITHUB_USERNAME =
  process.env.NEXT_PUBLIC_GITHUB_USERNAME || "jiteshkumartech1981-jitu";

export interface GitHubFetchResult {
  repos: GitHubRepo[];
  status: "ok" | "empty" | "rate_limited" | "error";
  profileUrl: string;
}

export async function fetchPublicGitHubRepos(
  username: string = GITHUB_USERNAME
): Promise<GitHubFetchResult> {
  const profileUrl = `https://github.com/${encodeURIComponent(username)}`;
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=12&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 300 },
      }
    );

    if (res.status === 403 || res.status === 429) {
      return { repos: [], status: "rate_limited", profileUrl };
    }
    if (!res.ok) {
      return { repos: [], status: "error", profileUrl };
    }

    const raw = (await res.json()) as GitHubRepo[];
    const ownRepos = raw
      .filter((repo) => !repo.fork)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      })
      .slice(0, 6);

    if (ownRepos.length === 0) {
      return { repos: [], status: "empty", profileUrl };
    }
    return { repos: ownRepos, status: "ok", profileUrl };
  } catch {
    return { repos: [], status: "error", profileUrl };
  }
}
