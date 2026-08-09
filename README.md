# PathPilot - AI Placement Management System

PathPilot is a responsive, role-based MVP for the AI-Powered Placement Management System described in the supplied SRS.

## What is included

- Student workspace: profile readiness, ATS and employability insights, recommendations, applications, interviews, notifications, and resume analysis simulation.
- Recruiter workspace: job management, explainable AI candidate ranking, and shortlisting.
- TPO workspace: student/recruiter approvals, placement-drive management, and reporting snapshot.
- Admin workspace: RBAC overview, audit trail, model status, and platform health.
- Browser-based demo data stored locally, so actions (apply, shortlist, approve) are immediately visible during a session.
- A starter SQL Server schema in `database/schema.sql` that maps the core SRS data model.

## Run it

Open `index.html` in a modern browser. For the best experience, serve the folder with any static file server, for example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Important scope note

This is an interactive front-end MVP, not a production deployment. Authentication, real file scanning/storage, JWT issuance, SQL Server integration, notifications, and Python ML inference are represented by the experience and data contracts, but need a backend and environment configuration before production use. See `docs/MVP-SCOPE.md` for the planned production boundary.
