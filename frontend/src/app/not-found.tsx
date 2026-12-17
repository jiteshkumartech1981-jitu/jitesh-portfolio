import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div
        className="surface-card max-w-md rounded-xl p-8"
        style={{ backgroundColor: "var(--bg-surface)" }}
      >
        <div
          className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-lg border"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          404 · Route Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
          This page doesn&apos;t exist
        </h1>
        <p className="mt-3 text-sm" style={{ color: "var(--text-secondary)" }}>
          The link may have moved, or the project or article slug is not published yet.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium"
            style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
