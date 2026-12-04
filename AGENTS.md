
- Public course pages (videos, slides, lesson plans) live in src/data/trainingCourses.ts and render at /training/:slug; slugs match workshops.slug. Why: static, fast, and links to the gated portal.
- Starter Kit signups use a dedicated public function that validates input, saves the lead, and sends a fixed receipt keyed to the submission ID; email failure must not block the download. Why: retries should not duplicate leads or receipts.
- Serve the fixed Starter Kit from public/downloads and mirror the identical file in public-assets for receipt emails. Why: same-origin browser downloads work reliably and email links work before frontend publication.
- Account and app email templates share the email-brand frame. Why: consistent branding without changing authentication callback behavior.
- Contact submissions are saved server-side before fixed owner notifications; submission IDs deduplicate retries and admins read them in Contact Messages. Why: email failures must not lose inquiries or expose visitor details publicly.
- Agent integrations use OAuth-protected, read-only tools under src/lib/mcp with caller-scoped database access; page tools stay browser-local. Why: external assistants must not bypass app roles, enrollments, or RLS.
- Public skills scoring and prompt assembly use pure functions in src/lib/free-tools.ts with page-local state and no AI calls or stored submissions. Why: visitors receive immediate, free results without sharing their inputs with a service.
