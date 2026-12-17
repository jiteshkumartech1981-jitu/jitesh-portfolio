import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getBlogPostBySlug, getPortfolioOverview } from "@/lib/api";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, { data: overview }] = await Promise.all([
    getBlogPostBySlug(slug),
    getPortfolioOverview(),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar resumeUrl={overview.profile.resumeUrl} />
      <main className="flex-1 py-12 sm:py-16">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Technical Notes
          </Link>

          <header className="mt-6 border-b pb-7" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs" style={{ color: "var(--text-muted)" }}>
              <span
                className="rounded px-2.5 py-0.5 font-medium"
                style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}
              >
                {post.category.replace("_", " ")}
              </span>
              {post.publishedAt ? (
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>
              {post.title}
            </h1>

            <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {post.excerpt}
            </p>
          </header>

          <div className="mt-8">
            <MarkdownRenderer content={post.content} />
          </div>

          <footer className="mt-10 border-t pt-6" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border px-2.5 py-1 font-mono text-xs"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </footer>
        </article>
      </main>
      <Footer profile={overview.profile} socialLinks={overview.socialLinks} />
    </>
  );
}
