import { VERIFIED_FALLBACK_PORTFOLIO } from "@/lib/defaultData";
import type {
  BlogPost,
  PortfolioOverview,
  Project,
  ProjectCategory,
} from "@/types/portfolio";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8080";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    next: { revalidate: 30 },
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed with status ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getPortfolioOverview(): Promise<{
  data: PortfolioOverview;
  fromBackend: boolean;
}> {
  try {
    const data = await fetchJson<PortfolioOverview>("/api/public/overview");
    return { data, fromBackend: true };
  } catch {
    return { data: VERIFIED_FALLBACK_PORTFOLIO, fromBackend: false };
  }
}

export async function getProjects(category?: ProjectCategory): Promise<Project[]> {
  try {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    return await fetchJson<Project[]>(`/api/public/projects${query}`);
  } catch {
    if (!category) return VERIFIED_FALLBACK_PORTFOLIO.projects;
    return VERIFIED_FALLBACK_PORTFOLIO.projects.filter((p) => p.category === category);
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    return await fetchJson<Project>(`/api/public/projects/${encodeURIComponent(slug)}`);
  } catch {
    return VERIFIED_FALLBACK_PORTFOLIO.projects.find((p) => p.slug === slug) ?? null;
  }
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return await fetchJson<BlogPost[]>("/api/public/blog");
  } catch {
    return VERIFIED_FALLBACK_PORTFOLIO.recentPosts;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    return await fetchJson<BlogPost>(`/api/public/blog/${encodeURIComponent(slug)}`);
  } catch {
    return VERIFIED_FALLBACK_PORTFOLIO.recentPosts.find((p) => p.slug === slug) ?? null;
  }
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  serviceInterest?: string;
  website?: string;
}

export async function submitContactForm(
  payload: ContactSubmissionPayload
): Promise<{ id: number; message: string }> {
  const res = await fetch(`${API_BASE_URL}/api/public/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fieldError = body?.fieldErrors
      ? Object.values(body.fieldErrors as Record<string, string>)[0]
      : null;
    throw new Error(fieldError || body?.message || "Could not send message. Please try again.");
  }
  return body as { id: number; message: string };
}
