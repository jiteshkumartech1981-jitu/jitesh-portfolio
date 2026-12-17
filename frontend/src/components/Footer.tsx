import Link from "next/link";
import type { Profile, SocialLink } from "@/types/portfolio";

export function Footer({
  profile,
  socialLinks,
}: {
  profile: Profile;
  socialLinks: SocialLink[];
}) {
  const configuredLinks = socialLinks.filter((l) => l.visible && l.url && l.url.trim().length > 0);

  return (
    <footer
      className="border-t py-10"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-canvas)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            {profile.fullName}
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
            {profile.headline} · Built with Next.js, TypeScript, Tailwind CSS, Spring Boot & MySQL
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
          <Link href="/projects" className="transition-colors hover:text-[var(--accent)]">
            Projects
          </Link>
          <Link href="/blog" className="transition-colors hover:text-[var(--accent)]">
            Technical Notes
          </Link>
          {configuredLinks.map((link) => (
            <a
              key={link.id}
              href={link.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
          <Link href="/admin" className="transition-colors hover:text-[var(--accent)]">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
