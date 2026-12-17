import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import type { BlogPost } from "@/types/portfolio";

const BLOG_CATEGORY_LABEL: Record<BlogPost["category"], string> = {
  TUTORIAL: "Tutorial",
  DEV_NOTES: "Dev Notes",
  CASE_STUDY: "Case Study",
  LEARNING: "Learning",
  TECHNICAL: "Technical",
};

export function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  return (
    <section
      id="blog"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              08 / Technical Writing
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
              Notes &amp; Engineering Write-Ups
            </h2>
            <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
              Development notes, project architecture reflections, and programming tutorials.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            All Articles
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {posts.slice(0, 4).map((post) => (
            <article key={post.id} className="surface-card surface-card-interactive rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span
                  className="rounded px-2.5 py-0.5 font-medium"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  {BLOG_CATEGORY_LABEL[post.category]}
                </span>
                <span className="inline-flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTimeMinutes} min read
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent)]">
                  {post.title}
                </Link>
              </h3>

              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {post.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Read Note
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
