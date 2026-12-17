# Portfolio REST API Documentation

Base URL (local): `http://localhost:8080`

## Public Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/public/overview` | Returns profile, visible social links, skills, projects, experiences, achievements, certificates, active services, and published blog posts. |
| `GET` | `/api/public/projects?category=` | Lists projects, optionally filtered by `FULL_STACK`, `FRONTEND`, `BACKEND`, `JAVA`, `IOT`, or `OTHER`. |
| `GET` | `/api/public/projects/{slug}` | Returns full project details and screenshots by slug. |
| `GET` | `/api/public/blog` | Lists published blog posts / technical notes. |
| `GET` | `/api/public/blog/{slug}` | Returns a single published article by slug. |
| `POST` | `/api/public/contact` | Submits a contact inquiry (validated, honeypot-protected, rate-limited). |

## Authentication

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/auth/login` | Authenticates admin credentials and returns a JWT bearer token. |
| `GET` | `/api/auth/me` | Returns the authenticated admin user details. |

## Protected Admin Endpoints (`Authorization: Bearer <token>`)

- `PUT /api/admin/profile` — Update owner profile, biography, education, and contact info.
- `PATCH /api/admin/profile/availability` — Toggle freelance availability and status label.
- `POST /api/admin/upload` — Upload profile photo, resume PDF (`pdfOnly=true`), project screenshots, or certificates.
- `GET/POST/PUT/DELETE /api/admin/social-links` — Manage GitHub, LinkedIn, Freelancer, and other social links.
- `GET/POST/PUT/DELETE /api/admin/skills` — Manage technical skills and proficiency labels.
- `GET/POST/PUT/DELETE /api/admin/projects` — Manage projects, `PUT /api/admin/projects/reorder`, and `POST/DELETE /api/admin/projects/{id}/images`.
- `GET/POST/PUT/DELETE /api/admin/experiences` — Manage experience and leadership timeline.
- `GET/POST/PUT/DELETE /api/admin/achievements` & `/api/admin/certificates` — Manage achievements and certificates.
- `GET/POST/PUT/DELETE /api/admin/services` — Manage freelance service offerings and pricing text.
- `GET/POST/PUT/DELETE /api/admin/blog` — Publish, edit, or delete blog posts.
- `GET /api/admin/messages`, `PATCH /api/admin/messages/{id}/status`, `DELETE /api/admin/messages/{id}` — Manage contact inbox.
