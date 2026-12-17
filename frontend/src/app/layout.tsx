import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jitesh Kumar Thakur — Aspiring Software Engineer | Full Stack Developer",
    template: "%s | Jitesh Kumar Thakur",
  },
  description:
    "Developer portfolio of Jitesh Kumar Thakur — B.Tech CSE student building web applications and backend systems with Java, Spring Boot, MySQL, React, Next.js, and TypeScript.",
  keywords: [
    "Jitesh Kumar Thakur",
    "Software Engineer",
    "Full Stack Developer",
    "Java",
    "Spring Boot",
    "MySQL",
    "Next.js",
    "TypeScript",
    "Developer Portfolio",
  ],
  authors: [{ name: "Jitesh Kumar Thakur" }],
  creator: "Jitesh Kumar Thakur",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Jitesh Kumar Thakur",
    title: "Jitesh Kumar Thakur — Aspiring Software Engineer | Full Stack Developer",
    description:
      "Projects, technical skills, engineering notes, achievements, and freelance services by Jitesh Kumar Thakur.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jitesh Kumar Thakur — Aspiring Software Engineer | Full Stack Developer",
    description:
      "Projects, technical skills, engineering notes, achievements, and freelance services by Jitesh Kumar Thakur.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jitesh Kumar Thakur",
    jobTitle: "Aspiring Software Engineer | Full Stack Developer",
    url: siteUrl,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Puran Murti Vidyapeeth, affiliated with Deenbandhu Chhotu Ram University of Science and Technology",
    },
    sameAs: [
      "https://github.com/jiteshkumartech1981-jitu",
      "https://www.linkedin.com/in/jiteshkumarthakur/",
    ],
    knowsAbout: [
      "Java",
      "Spring Boot",
      "MySQL",
      "TypeScript",
      "Next.js",
      "Full Stack Development",
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='light'||(!t&&window.matchMedia('(prefers-color-scheme: light)').matches)){document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <CursorSpotlight />
          <div className="relative z-20 flex min-h-screen flex-col">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
