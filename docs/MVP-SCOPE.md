# PathPilot MVP scope

## Delivered in this repository

The MVP turns the SRS into a working role-based placement experience. It provides student, recruiter, TPO, and administrator views; seeded placement data; live client-side updates for applications, shortlists, and approvals; responsive design; and a simulated AI resume-analysis flow.

The design maps directly to the most important SRS workflows:

| SRS area | MVP behaviour |
| --- | --- |
| Student dashboard | Readiness, ATS, employability, recommendations, notifications |
| Jobs and applications | Browse, search, save and apply; duplicate applications are prevented |
| Resume AI | File type and 10 MB limit validation, ATS feedback, skills and gap display |
| Recruiter workflow | Job management, explainable candidate ranking and shortlisting |
| TPO workflow | Registration approval queue, drive management and placement reporting |
| Administration | User access, audit trail, model state, health signals and security toggles |

## Production build boundary

The SRS specifies ASP.NET Core, SQL Server, REST APIs, JWT authentication, Python AI services, email/SMS, file scanning, and audit logging. This static MVP intentionally does not claim to implement those server-side security or infrastructure requirements. Its local browser data is demonstrative only.

The next production implementation should add:

1. ASP.NET Core API with Identity, RBAC policies, validation, rate limiting and audit middleware.
2. SQL Server database created from `database/schema.sql`, migrations, transactions and soft-delete support.
3. Secure file storage with PDF/DOCX validation and malware scanning.
4. Separate Python service for parsing, skills extraction, ATS scoring, matching and ranking, exposed only through authenticated internal APIs.
5. Background jobs for notifications, resume analysis, exports, backups and monitoring.
6. Automated tests, HTTPS-only deployment, secret management and observability.
