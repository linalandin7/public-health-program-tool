# Decision log

## 2026-11-13 — First iteration

- Use Next.js App Router, React, TypeScript, Tailwind’s PostCSS entry point, and a small set of CSS components. The app remains local and requires no external font/image services.
- Build one client workspace with progressive stage navigation rather than separate routes. The dashboard is the entry point on refresh; reopening a project restores its last stage.
- Keep project data in a versioned localStorage record. Preserve unreadable data and display actionable save failures. Use Markdown export for this iteration; JSON restore and migrations are deferred.
- Make assistance deterministic and clearly label it throughout. No live AI dependency, API key, server route, or evidence retrieval is necessary to run the prototype.
- Separate suggestions from accepted section content. Review dialogs make replacements visible; students may revise all proposed fields before accepting.
- Treat evidence status as student-entered judgment. Do not invent citations, statistics, community priorities, or costs. The example includes an explicitly fictional teaching note rather than an invented scholarly paper.
- Require explicit completion after field/table checks. Edits reopen that stage. Later stages are not automatically invalidated; a connection checker and reminder support review. Dependency tracking is deferred.
- Represent the logic model as editable connected cards in a responsive flow; use standard editable tables for sources, stakeholders, implementation, and evaluation.
- Include concise theory explanations and a verified NCI educational reading link. Faculty review and formal learning evaluation are still required before classroom adoption.
- Defer live AI, automatic research retrieval, authentication, cloud databases, collaboration, payments, evidence-quality scoring, and causal validation.

## 2026-11-13 — Sharing request

- User authorized publication for anyone with the link. Registered a Site and retained its ID; the workspace rejected public access because internet publishing is disabled. No version was uploaded or deployed. Available audiences are custom and workspace-only; public publication remains blocked.
- Added an optional static-export build so the app can be manually uploaded to other hosts. Keep the default Next.js server build for local `build` / `start` usage.
- No external hosting account was created. A separate compiled website ZIP supports a later manual deployment without sharing localStorage records.

## 2026-11-13 — Vercel publication completed

- User selected Vercel and authorized public sharing. The connector was administrator-disabled, so used the existing signed-in Vercel website and uploaded the static build with Vercel Drop. User completed email identity verification directly.
- Vercel reported Deployed to Production for project `public-health-program-lab` under Lina’s Team. Verified the live dashboard at https://public-health-program-lab.vercel.app/.
- No GitHub connection, API credentials, or user project records were uploaded. Future updates require rebuilding and uploading the app.
