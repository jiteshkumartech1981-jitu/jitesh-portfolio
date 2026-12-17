import Link from "next/link";
import { Award, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import type { Achievement, Certificate } from "@/types/portfolio";

export function AchievementsSection({
  achievements,
  certificates,
}: {
  achievements: Achievement[];
  certificates: Certificate[];
}) {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-b py-16 sm:py-20"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            05 / Recognition &amp; Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--text-primary)" }}>
            Achievements &amp; Certificates
          </h2>
          <p className="mt-2 max-w-2xl text-sm" style={{ color: "var(--text-secondary)" }}>
            Verified competition placements, technical event participation, and uploaded certificates.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Achievements Column */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Honors &amp; Events
            </h3>
            {achievements.map((item) => (
              <div key={item.id} className="surface-card rounded-xl p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold" style={{ color: "var(--text-primary)" }}>
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                        {item.issuer}
                        {item.achievedDate ? ` · ${item.achievedDate}` : ""}
                      </p>
                    </div>
                  </div>

                  {item.badgeLabel ? (
                    <span
                      className="shrink-0 rounded-full px-3 py-1 font-mono text-xs font-semibold"
                      style={{
                        backgroundColor: "rgba(52, 211, 153, 0.14)",
                        color: "var(--success)",
                      }}
                    >
                      {item.badgeLabel}
                    </span>
                  ) : null}
                </div>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certificates Column */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
              Certificates &amp; Workshops
            </h3>
            {certificates.length === 0 ? (
              <div className="surface-card rounded-xl border-dashed p-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                      Verified certificates appear here once uploaded
                    </p>
                    <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      No fabricated credentials are displayed. Upload certificate images or PDFs with issuing organization, date, and verification URLs in the{" "}
                      <Link href="/admin" className="underline hover:text-[var(--accent)]">
                        Admin Dashboard
                      </Link>
                      .
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              certificates.map((cert) => (
                <div key={cert.id} className="surface-card rounded-xl p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                        {cert.issuingOrganization}
                        {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                      </p>
                    </div>
                    {cert.credentialId ? (
                      <span
                        className="rounded border px-2 py-0.5 font-mono text-[11px]"
                        style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                      >
                        ID: {cert.credentialId}
                      </span>
                    ) : null}
                  </div>
                  {cert.description ? (
                    <p className="mt-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                      {cert.description}
                    </p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium">
                    {cert.assetUrl ? (
                      <a
                        href={cert.assetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        View {cert.assetType === "PDF" ? "PDF" : "Certificate"}
                      </a>
                    ) : null}
                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:underline"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Verify Credential
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
