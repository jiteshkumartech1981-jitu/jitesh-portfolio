import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getBlogPosts, getPortfolioOverview } from "@/lib/api";

export const metadata: Metadata = {
  title: "Technical Notes & Blog",
  description:
    "Programming tutorials, project case studies, and engineering learning notes by Jitesh Kumar Thakur.",
};

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  const [posts, { data: overview }] = await Promise.all([
    getBlogPosts(),
    getPortfolioOverview(),
  ]);

  return (
    <>
      <Navbar resumeUrl={overview.profile.resumeUrl} />
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>

          <header className="mt-6 border-b pb-8" style={{ borderColor: "var(--border-subtle)" }}>
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
              Technical Writing
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>
              Notes &amp; Engineering Journal
            </h1>
            <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
              Development notes, project architecture reflections, and programming concepts documented while building.
            </p>
          </header>

          <div className="mt-8 space-y-5">
            {posts.map((post) => (
              <article key={post.id} className="surface-card surface-card-interactive rounded-xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span
                    className="rounded px-2.5 py-0.5 font-medium"
                    style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
                  >
                    {post.category.replace("_", " ")}
                  </span>
                  <div className="flex items-center gap-3" style={{ color: "var(--text-muted)" }}>
                    {post.publishedAt ? (
                      <span>{new Date(post.publishedAt).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readingTimeMinutes} min read
                    </span>
                  </div>
                </div>

                <h2 className="mt-3 text-xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
                  <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent)]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {post.excerpt}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    Read Article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer profile={overview.profile} socialLinks={overview.socialLinks} />
    </>
  );
}
