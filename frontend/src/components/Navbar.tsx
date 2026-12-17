"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, Terminal, X, Shield } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#services", label: "Services" },
  { href: "/blog", label: "Notes" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar({ resumeUrl }: { resumeUrl?: string | null }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "color-mix(in srgb, var(--bg-canvas) 84%, transparent)",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors group-hover:border-[var(--accent)]"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--accent)",
            }}
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>
            jitesh<span style={{ color: "var(--accent)" }}>.dev</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const active = link.href === "/blog" && pathname?.startsWith("/blog");
            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium transition-colors hover:text-[var(--accent)]"
                style={{ color: active ? "var(--accent)" : "var(--text-secondary)" }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {resumeUrl ? (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
                backgroundColor: "var(--bg-surface)",
              }}
            >
              Resume
            </a>
          ) : null}

          <Link
            href="/admin"
            title="Admin Dashboard"
            aria-label="Admin Dashboard"
            className="hidden h-9 w-9 items-center justify-center rounded-md border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-secondary)",
            }}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
            className="flex h-9 w-9 items-center justify-center rounded-md border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-secondary)",
            }}
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-md border md:hidden"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
            }}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-4 py-4 md:hidden"
          style={{
            borderColor: "var(--border-subtle)",
            backgroundColor: "var(--bg-surface)",
          }}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium transition-colors hover:text-[var(--accent)]"
                style={{ color: "var(--text-secondary)" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
              {resumeUrl ? (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border px-3 py-1.5 font-mono text-xs font-medium"
                  style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
                >
                  Resume PDF
                </a>
              ) : null}
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="rounded-md border px-3 py-1.5 font-mono text-xs font-medium"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
              >
                Admin CMS
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
