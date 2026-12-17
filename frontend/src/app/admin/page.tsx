"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { adminFetch, adminUploadFile, clearAdminToken, getAdminToken } from "@/lib/adminApi";
import { getPortfolioOverview } from "@/lib/api";
import type {
  Achievement,
  BlogPost,
  Certificate,
  ContactMessage,
  Experience,
  Profile,
  Project,
  ServiceOffering,
  Skill,
  SocialLink,
} from "@/types/portfolio";

type TabKey =
  | "profile"
  | "projects"
  | "skills"
  | "experience"
  | "achievements"
  | "services"
  | "blog"
  | "messages";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("profile");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [services, setServices] = useState<ServiceOffering[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await adminFetch("/api/auth/me");
      const [overviewRes, adminProjects, adminSkills, adminExp, adminAch, adminCerts, adminServices, adminPosts, adminMsgs, adminSocial] =
        await Promise.all([
          getPortfolioOverview(),
          adminFetch<Project[]>("/api/admin/projects"),
          adminFetch<Skill[]>("/api/admin/skills"),
          adminFetch<Experience[]>("/api/admin/experiences"),
          adminFetch<Achievement[]>("/api/admin/achievements"),
          adminFetch<Certificate[]>("/api/admin/certificates"),
          adminFetch<ServiceOffering[]>("/api/admin/services"),
          adminFetch<BlogPost[]>("/api/admin/blog"),
          adminFetch<ContactMessage[]>("/api/admin/messages"),
          adminFetch<SocialLink[]>("/api/admin/social-links"),
        ]);
      setProfile(overviewRes.data.profile);
      setProjects(adminProjects);
      setSkills(adminSkills);
      setExperiences(adminExp);
      setAchievements(adminAch);
      setCertificates(adminCerts);
      setServices(adminServices);
      setPosts(adminPosts);
      setMessages(adminMsgs);
      setSocialLinks(adminSocial);
    } catch (err) {
      if (err instanceof Error && err.message === "UNAUTHORIZED") {
        router.replace("/admin/login");
        return;
      }
      setError(err instanceof Error ? err.message : "Failed to load admin data.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (!getAdminToken()) {
      router.replace("/admin/login");
      return;
    }
    loadAll();
  }, [loadAll, router]);

  const flash = (msg: string) => {
    setNotice(msg);
    setError(null);
    window.setTimeout(() => setNotice(null), 4000);
  };

  const handleLogout = () => {
    clearAdminToken();
    router.push("/admin/login");
  };

  if (loading || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <p className="font-mono text-sm" style={{ color: "var(--text-secondary)" }}>
          Loading Admin CMS...
        </p>
      </main>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      <header className="border-b py-4" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs hover:text-[var(--accent)]"
              style={{ color: "var(--text-secondary)" }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View Site
            </Link>
            <h1 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
              Portfolio Admin CMS
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                const updated = await adminFetch<Profile>("/api/admin/profile/availability", {
                  method: "PATCH",
                  body: JSON.stringify({
                    availableForFreelance: !profile.availableForFreelance,
                    availabilityLabel: !profile.availableForFreelance
                      ? "Open to internships, team collaborations & freelance projects"
                      : "Focused on academic schedule",
                  }),
                });
                setProfile(updated);
                flash("Updated freelance availability.");
              }}
              className="rounded-md border px-3 py-1.5 font-mono text-xs font-medium"
              style={{
                borderColor: "var(--border-subtle)",
                color: profile.availableForFreelance ? "var(--success)" : "var(--warning)",
              }}
            >
              Freelance: {profile.availableForFreelance ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium hover:border-[var(--danger)] hover:text-[var(--danger)]"
              style={{ borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b pb-4" style={{ borderColor: "var(--border-subtle)" }}>
          {(
            [
              ["profile", "Profile & Links"],
              ["projects", `Projects (${projects.length})`],
              ["skills", `Skills (${skills.length})`],
              ["experience", `Experience (${experiences.length})`],
              ["achievements", `Achievements & Certs`],
              ["services", `Services (${services.length})`],
              ["blog", `Blog (${posts.length})`],
              ["messages", `Inbox (${messages.length})`],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                borderColor: tab === key ? "var(--accent)" : "var(--border-subtle)",
                backgroundColor: tab === key ? "var(--accent-soft)" : "var(--bg-surface)",
                color: tab === key ? "var(--accent)" : "var(--text-secondary)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {notice ? (
          <div className="mt-4 rounded-lg border px-4 py-2.5 text-xs font-medium" style={{ borderColor: "var(--success)", color: "var(--success)" }}>
            {notice}
          </div>
        ) : null}
        {error ? (
          <div className="mt-4 rounded-lg border px-4 py-2.5 text-xs font-medium" style={{ borderColor: "var(--danger)", color: "var(--danger)" }}>
            {error}
          </div>
        ) : null}

        <div className="mt-6">
          {tab === "profile" && (
            <div className="space-y-6">
              <div className="surface-card rounded-xl p-6">
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Owner Profile &amp; Resume
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Full Name" value={profile.fullName} onChange={(v) => setProfile({ ...profile, fullName: v })} />
                  <Field label="Headline" value={profile.headline} onChange={(v) => setProfile({ ...profile, headline: v })} />
                  <Field label="Email" value={profile.email || ""} onChange={(v) => setProfile({ ...profile, email: v })} />
                  <Field label="Phone" value={profile.phone || ""} onChange={(v) => setProfile({ ...profile, phone: v })} />
                  <Field label="Location" value={profile.location || ""} onChange={(v) => setProfile({ ...profile, location: v })} />
                  <Field label="Availability Label" value={profile.availabilityLabel} onChange={(v) => setProfile({ ...profile, availabilityLabel: v })} />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      Profile Photo URL
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={profile.profileImageUrl || ""}
                        onChange={(e) => setProfile({ ...profile, profileImageUrl: e.target.value })}
                        className="w-full rounded-lg border px-3 py-2 text-xs"
                        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
                        <Upload className="h-3.5 w-3.5" />
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const url = await adminUploadFile(f, "profile", false);
                            setProfile({ ...profile, profileImageUrl: url });
                            flash("Uploaded profile photo. Click Save Profile to persist.");
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                      Resume PDF URL
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        type="text"
                        value={profile.resumeUrl || ""}
                        onChange={(e) => setProfile({ ...profile, resumeUrl: e.target.value })}
                        className="w-full rounded-lg border px-3 py-2 text-xs"
                        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-2 text-xs" style={{ borderColor: "var(--border-subtle)" }}>
                        <Upload className="h-3.5 w-3.5" />
                        <input
                          type="file"
                          accept="application/pdf"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (!f) return;
                            const url = await adminUploadFile(f, "resume", true);
                            setProfile({ ...profile, resumeUrl: url });
                            flash("Uploaded Resume PDF. Click Save Profile to persist.");
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-4">
                  <TextArea label="Short Intro" value={profile.shortIntro} onChange={(v) => setProfile({ ...profile, shortIntro: v })} />
                  <TextArea label="Biography" value={profile.biography} onChange={(v) => setProfile({ ...profile, biography: v })} />
                  <TextArea label="Currently Working On" value={profile.currentlyWorkingOn} onChange={(v) => setProfile({ ...profile, currentlyWorkingOn: v })} />
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    const updated = await adminFetch<Profile>("/api/admin/profile", {
                      method: "PUT",
                      body: JSON.stringify(profile),
                    });
                    setProfile(updated);
                    flash("Profile saved.");
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                  style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Profile
                </button>
              </div>

              {/* Social Links */}
              <div className="surface-card rounded-xl p-6">
                <h2 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Social &amp; Freelancer Links
                </h2>
                <div className="mt-4 space-y-3">
                  {socialLinks.map((link) => (
                    <div key={link.id} className="flex flex-wrap items-center gap-3">
                      <span className="w-24 font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
                        {link.platform}
                      </span>
                      <input
                        type="url"
                        value={link.url || ""}
                        placeholder={`https://... (${link.platform} URL)`}
                        onChange={(e) =>
                          setSocialLinks((prev) =>
                            prev.map((item) => (item.id === link.id ? { ...item, url: e.target.value } : item))
                          )
                        }
                        className="flex-1 rounded-lg border px-3 py-2 text-xs"
                        style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)", color: "var(--text-primary)" }}
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          await adminFetch(`/api/admin/social-links/${link.id}`, {
                            method: "PUT",
                            body: JSON.stringify(link),
                          });
                          flash(`Saved ${link.platform} link.`);
                        }}
                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                        style={{ borderColor: "var(--border-subtle)", color: "var(--accent)" }}
                      >
                        Save
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "projects" && (
            <div className="space-y-4">
              <div className="flex justify-between">
                <h2 className="text-base font-semibold">Manage Projects (Reorder, Edit, Delete)</h2>
                <button
                  type="button"
                  onClick={async () => {
                    const created = await adminFetch<Project>("/api/admin/projects", {
                      method: "POST",
                      body: JSON.stringify({
                        title: "New Project",
                        category: "FULL_STACK",
                        shortDescription: "Short summary of the project.",
                        problemStatement: "Problem statement.",
                        solution: "Solution overview.",
                        features: ["Feature 1"],
                        techStack: ["Java", "Spring Boot"],
                        personalContribution: "My personal contribution.",
                        teamType: "INDIVIDUAL",
                        developmentStatus: "IN_PROGRESS",
                        keyLearnings: ["Key learning"],
                        featured: false,
                        displayOrder: projects.length + 1,
                      }),
                    });
                    setProjects([...projects, created]);
                    flash("Created new project draft.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              </div>

              {projects.map((p, idx) => (
                <div key={p.id} className="surface-card rounded-xl p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>
                      #{idx + 1} · /{p.slug}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={async () => {
                          const ids = projects.map((x) => x.id);
                          [ids[idx - 1], ids[idx]] = [ids[idx], ids[idx - 1]];
                          const reordered = await adminFetch<Project[]>("/api/admin/projects/reorder", {
                            method: "PUT",
                            body: JSON.stringify({ orderedIds: ids }),
                          });
                          setProjects(reordered);
                          flash("Reordered projects.");
                        }}
                        className="rounded border p-1 disabled:opacity-40"
                        style={{ borderColor: "var(--border-subtle)" }}
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === projects.length - 1}
                        onClick={async () => {
                          const ids = projects.map((x) => x.id);
                          [ids[idx], ids[idx + 1]] = [ids[idx + 1], ids[idx]];
                          const reordered = await adminFetch<Project[]>("/api/admin/projects/reorder", {
                            method: "PUT",
                            body: JSON.stringify({ orderedIds: ids }),
                          });
                          setProjects(reordered);
                          flash("Reordered projects.");
                        }}
                        className="rounded border p-1 disabled:opacity-40"
                        style={{ borderColor: "var(--border-subtle)" }}
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await adminFetch(`/api/admin/projects/${p.id}`, { method: "DELETE" });
                          setProjects(projects.filter((x) => x.id !== p.id));
                          flash("Deleted project.");
                        }}
                        className="rounded border p-1 text-[var(--danger)]"
                        style={{ borderColor: "var(--border-subtle)" }}
                        aria-label="Delete project"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Title"
                      value={p.title}
                      onChange={(v) => setProjects(projects.map((x) => (x.id === p.id ? { ...x, title: v } : x)))}
                    />
                    <Field
                      label="GitHub URL"
                      value={p.githubUrl || ""}
                      onChange={(v) => setProjects(projects.map((x) => (x.id === p.id ? { ...x, githubUrl: v } : x)))}
                    />
                    <Field
                      label="Live Demo URL"
                      value={p.liveDemoUrl || ""}
                      onChange={(v) => setProjects(projects.map((x) => (x.id === p.id ? { ...x, liveDemoUrl: v } : x)))}
                    />
                    <Field
                      label="Personal Contribution"
                      value={p.personalContribution}
                      onChange={(v) => setProjects(projects.map((x) => (x.id === p.id ? { ...x, personalContribution: v } : x)))}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      const updated = await adminFetch<Project>(`/api/admin/projects/${p.id}`, {
                        method: "PUT",
                        body: JSON.stringify(p),
                      });
                      setProjects(projects.map((x) => (x.id === p.id ? updated : x)));
                      flash(`Saved ${updated.title}.`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                  >
                    <Save className="h-3.5 w-3.5" />
                    Save Project
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "skills" && (
            <div className="surface-card rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <h2 className="text-base font-semibold">Technical Skills</h2>
                <button
                  type="button"
                  onClick={async () => {
                    const created = await adminFetch<Skill>("/api/admin/skills", {
                      method: "POST",
                      body: JSON.stringify({
                        name: "New Skill",
                        category: "OTHER",
                        proficiency: "CURRENTLY_LEARNING",
                        notes: "",
                        displayOrder: skills.length + 1,
                      }),
                    });
                    setSkills([...skills, created]);
                    flash("Added skill.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Skill
                </button>
              </div>
              {skills.map((skill) => (
                <div key={skill.id} className="grid gap-2 border-b pb-3 sm:grid-cols-[1fr_180px_180px_auto]" style={{ borderColor: "var(--border-subtle)" }}>
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => setSkills(skills.map((s) => (s.id === skill.id ? { ...s, name: e.target.value } : s)))}
                    className="rounded border px-3 py-1.5 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}
                  />
                  <select
                    value={skill.proficiency}
                    onChange={(e) =>
                      setSkills(skills.map((s) => (s.id === skill.id ? { ...s, proficiency: e.target.value as Skill["proficiency"] } : s)))
                    }
                    className="rounded border px-2 py-1.5 text-xs"
                    style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}
                  >
                    <option value="COMFORTABLE">Comfortable with</option>
                    <option value="CURRENTLY_LEARNING">Currently learning</option>
                    <option value="FAMILIAR">Familiar with</option>
                  </select>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminFetch(`/api/admin/skills/${skill.id}`, { method: "PUT", body: JSON.stringify(skill) });
                      flash(`Saved ${skill.name}.`);
                    }}
                    className="rounded border px-3 py-1.5 text-xs font-medium"
                    style={{ borderColor: "var(--border-subtle)", color: "var(--accent)" }}
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await adminFetch(`/api/admin/skills/${skill.id}`, { method: "DELETE" });
                      setSkills(skills.filter((s) => s.id !== skill.id));
                      flash("Deleted skill.");
                    }}
                    className="rounded border px-2.5 py-1.5 text-xs text-[var(--danger)]"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "experience" && (
            <div className="space-y-4">
              {experiences.map((exp) => (
                <div key={exp.id} className="surface-card rounded-xl p-5 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Title" value={exp.title} onChange={(v) => setExperiences(experiences.map((x) => (x.id === exp.id ? { ...x, title: v } : x)))} />
                    <Field label="Organization" value={exp.organization} onChange={(v) => setExperiences(experiences.map((x) => (x.id === exp.id ? { ...x, organization: v } : x)))} />
                  </div>
                  <TextArea label="Description" value={exp.description} onChange={(v) => setExperiences(experiences.map((x) => (x.id === exp.id ? { ...x, description: v } : x)))} />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await adminFetch(`/api/admin/experiences/${exp.id}`, { method: "PUT", body: JSON.stringify(exp) });
                        flash("Saved experience.");
                      }}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                      style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminFetch(`/api/admin/experiences/${exp.id}`, { method: "DELETE" });
                        setExperiences(experiences.filter((x) => x.id !== exp.id));
                        flash("Deleted experience.");
                      }}
                      className="rounded-lg border px-3 py-1.5 text-xs text-[var(--danger)]"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "achievements" && (
            <div className="space-y-6">
              <div className="surface-card rounded-xl p-6 space-y-3">
                <h2 className="text-base font-semibold">Achievements ({achievements.length})</h2>
                {achievements.map((a) => (
                  <div key={a.id} className="border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
                    <p className="text-sm font-semibold">{a.title}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{a.issuer} · {a.achievedDate}</p>
                  </div>
                ))}
              </div>
              <div className="surface-card rounded-xl p-6 space-y-3">
                <div className="flex justify-between">
                  <h2 className="text-base font-semibold">Certificates ({certificates.length})</h2>
                  <button
                    type="button"
                    onClick={async () => {
                      const created = await adminFetch<Certificate>("/api/admin/certificates", {
                        method: "POST",
                        body: JSON.stringify({
                          title: "New Certificate",
                          issuingOrganization: "Organization",
                          issueDate: "2026",
                          assetType: "IMAGE",
                          displayOrder: certificates.length + 1,
                        }),
                      });
                      setCertificates([...certificates, created]);
                      flash("Added certificate entry.");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                    style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Certificate
                  </button>
                </div>
                {certificates.map((cert) => (
                  <div key={cert.id} className="grid gap-2 border-b pb-3 sm:grid-cols-3" style={{ borderColor: "var(--border-subtle)" }}>
                    <Field label="Title" value={cert.title} onChange={(v) => setCertificates(certificates.map((c) => (c.id === cert.id ? { ...c, title: v } : c)))} />
                    <Field label="Issuer" value={cert.issuingOrganization} onChange={(v) => setCertificates(certificates.map((c) => (c.id === cert.id ? { ...c, issuingOrganization: v } : c)))} />
                    <div className="flex items-end gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await adminFetch(`/api/admin/certificates/${cert.id}`, { method: "PUT", body: JSON.stringify(cert) });
                          flash("Saved certificate.");
                        }}
                        className="rounded-lg px-3 py-2 text-xs font-semibold"
                        style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await adminFetch(`/api/admin/certificates/${cert.id}`, { method: "DELETE" });
                          setCertificates(certificates.filter((c) => c.id !== cert.id));
                          flash("Deleted certificate.");
                        }}
                        className="rounded-lg border px-3 py-2 text-xs text-[var(--danger)]"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "services" && (
            <div className="space-y-4">
              {services.map((srv) => (
                <div key={srv.id} className="surface-card rounded-xl p-5 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field label="Service Title" value={srv.title} onChange={(v) => setServices(services.map((s) => (s.id === srv.id ? { ...s, title: v } : s)))} />
                    <Field label="Pricing Display" value={srv.pricingDisplay} onChange={(v) => setServices(services.map((s) => (s.id === srv.id ? { ...s, pricingDisplay: v } : s)))} />
                  </div>
                  <TextArea label="Description" value={srv.description} onChange={(v) => setServices(services.map((s) => (s.id === srv.id ? { ...s, description: v } : s)))} />
                  <button
                    type="button"
                    onClick={async () => {
                      await adminFetch(`/api/admin/services/${srv.id}`, { method: "PUT", body: JSON.stringify(srv) });
                      flash(`Saved ${srv.title}.`);
                    }}
                    className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                    style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                  >
                    Save Service
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "blog" && (
            <div className="space-y-4">
              <div className="flex justify-between">
                <h2 className="text-base font-semibold">Blog Posts &amp; Technical Notes</h2>
                <button
                  type="button"
                  onClick={async () => {
                    const created = await adminFetch<BlogPost>("/api/admin/blog", {
                      method: "POST",
                      body: JSON.stringify({
                        title: "New Technical Note",
                        excerpt: "Brief summary of this note.",
                        content: "## Heading\n\nWrite your technical note here.",
                        category: "DEV_NOTES",
                        tags: ["Engineering"],
                        readingTimeMinutes: 3,
                        published: true,
                      }),
                    });
                    setPosts([created, ...posts]);
                    flash("Created new blog post.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
                  style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Article
                </button>
              </div>
              {posts.map((post) => (
                <div key={post.id} className="surface-card rounded-xl p-5 space-y-3">
                  <Field label="Title" value={post.title} onChange={(v) => setPosts(posts.map((p) => (p.id === post.id ? { ...p, title: v } : p)))} />
                  <TextArea label="Excerpt" value={post.excerpt} onChange={(v) => setPosts(posts.map((p) => (p.id === post.id ? { ...p, excerpt: v } : p)))} />
                  <TextArea label="Markdown Content" value={post.content} onChange={(v) => setPosts(posts.map((p) => (p.id === post.id ? { ...p, content: v } : p)))} />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        const updated = await adminFetch<BlogPost>(`/api/admin/blog/${post.id}`, {
                          method: "PUT",
                          body: JSON.stringify(post),
                        });
                        setPosts(posts.map((p) => (p.id === post.id ? updated : p)));
                        flash(`Saved "${updated.title}".`);
                      }}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold"
                      style={{ backgroundColor: "var(--accent)", color: "#080d18" }}
                    >
                      Save Post
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await adminFetch(`/api/admin/blog/${post.id}`, { method: "DELETE" });
                        setPosts(posts.filter((p) => p.id !== post.id));
                        flash("Deleted post.");
                      }}
                      className="rounded-lg border px-3 py-1.5 text-xs text-[var(--danger)]"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "messages" && (
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="surface-card rounded-xl p-6 text-sm" style={{ color: "var(--text-secondary)" }}>
                  No contact submissions yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg.id} className="surface-card rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
                          {msg.subject}
                        </p>
                        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                          From: {msg.senderName} ({msg.senderEmail})
                          {msg.serviceInterest ? ` · Service: ${msg.serviceInterest}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          value={msg.status}
                          onChange={async (e) => {
                            const updated = await adminFetch<ContactMessage>(`/api/admin/messages/${msg.id}/status`, {
                              method: "PATCH",
                              body: JSON.stringify({ status: e.target.value }),
                            });
                            setMessages(messages.map((m) => (m.id === msg.id ? updated : m)));
                            flash("Updated message status.");
                          }}
                          className="rounded border px-2 py-1 text-xs"
                          style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}
                        >
                          <option value="NEW">NEW</option>
                          <option value="READ">READ</option>
                          <option value="REPLIED">REPLIED</option>
                          <option value="ARCHIVED">ARCHIVED</option>
                        </select>
                        <button
                          type="button"
                          onClick={async () => {
                            await adminFetch(`/api/admin/messages/${msg.id}`, { method: "DELETE" });
                            setMessages(messages.filter((m) => m.id !== msg.id));
                            flash("Deleted message.");
                          }}
                          className="rounded border p-1 text-[var(--danger)]"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {msg.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border px-3 py-2 text-xs"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-canvas)",
          color: "var(--text-primary)",
        }}
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
        {label}
      </label>
      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border px-3 py-2 text-xs"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-canvas)",
          color: "var(--text-primary)",
        }}
      />
    </div>
  );
}
