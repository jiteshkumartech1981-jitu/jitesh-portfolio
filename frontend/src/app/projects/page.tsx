import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { getPortfolioOverview } from "@/lib/api";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore full-stack, backend, Java, frontend, and IoT engineering projects by Jitesh Kumar Thakur.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsIndexPage() {
  const { data: overview } = await getPortfolioOverview();

  return (
    <>
      <Navbar resumeUrl={overview.profile.resumeUrl} />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
        <ProjectsSection projects={overview.projects} showAllLink={false} />
      </main>
      <Footer profile={overview.profile} socialLinks={overview.socialLinks} />
    </>
  );
}
