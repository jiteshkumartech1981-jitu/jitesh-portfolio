import { API_BASE_URL } from "@/lib/api";

const TOKEN_KEY = "jitesh_portfolio_admin_token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string) {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  window.localStorage.removeItem(TOKEN_KEY);
}

export async function adminLogin(username: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || "Invalid username or password.");
  }
  return body as { token: string; username: string; fullName: string; email: string };
}

export async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAdminToken();
  if (!token) {
    throw new Error("UNAUTHORIZED");
  }
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers || {}),
    },
  });
  if (res.status === 401 || res.status === 403) {
    clearAdminToken();
    throw new Error("UNAUTHORIZED");
  }
  if (res.status === 204) {
    return undefined as T;
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || `Request failed (${res.status})`);
  }
  return body as T;
}

export async function adminUploadFile(
  file: File,
  folder: "profile" | "projects" | "certificates" | "resume" | "blog",
  pdfOnly = false
): Promise<string> {
  const token = getAdminToken();
  if (!token) throw new Error("UNAUTHORIZED");

  const formData = new FormData();
  formData.append("file", file);
  formData.append("folder", folder);
  formData.append("pdfOnly", String(pdfOnly));

  const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });
  if (res.status === 401 || res.status === 403) {
    clearAdminToken();
    throw new Error("UNAUTHORIZED");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || "File upload failed.");
  }
  return (body as { url: string }).url;
}
