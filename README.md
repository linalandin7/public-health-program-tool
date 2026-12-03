# Public Health Program Lab

A functional educational prototype that guides students from a public health problem to a connected program plan. This iteration runs locally without an account, API key, or database.

## Run locally

Use Node.js 22.13 or later and pnpm 11. Tested with Node.js 24.22.1 and pnpm 11.25.0. The lockfile records the installed dependency versions.

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:3000. Keep the terminal open while using the app; Ctrl+C stops it.

On this Mac, you can also double-click `Start Program Lab.command` in this folder. It uses an installed Node runtime or Codex’s bundled runtime, and starts the app. If macOS does not launch the file, run it from Terminal with `bash "Start Program Lab.command"`.

For a production check:

```sh
pnpm test
pnpm typecheck
pnpm build
pnpm start
```

The downloaded source archive excludes dependencies and generated builds. Run `pnpm install` after extracting it.

## Planning suggestions

Planning fields and table cells offer optional, editable choices from a small built-in list. Open a field or choose **Show Suggestions** to see four options, describe your idea to find possible matches, or choose **Show More** for the next four. Each selected answer appears as a separate removable tag. Type a custom answer and press **Add** or Enter to save it; **Edit Full Answer** lets you revise existing text and sentence starters.

Everyday language is matched against an authored vocabulary of related words and phrases. For example, “I want to help people exercise more” can suggest **Physical Inactivity**, “too expensive” can suggest **Cost**, and “how many people show up” can suggest **Attendance** in the corresponding fields. Direct label prefixes and simple typing errors also work. Matches are ranked within the current field's options, with no automatic selections. This limited vocabulary does not understand every sentence or every exclusion. If there is no close match, keep your own wording or try another phrase. Free-text evidence findings and citations remain manual.

Filtering does not use Chrome, web search, AI, an API key, or a remote suggestion service. Relevant later fields can suggest answers you already entered earlier in the same plan. Nothing is selected automatically. Presets are starting points, not evidence or confirmed findings. Citations, findings, costs, numerical targets, and section syntheses still need your input and review.

Existing plans keep their original string-based save format. Opening a plan does not rewrite its answers; edits continue to save in the current browser. A branch deployment has separate browser storage from the production URL, so use a fictional example for preview testing.

## Try the student workflow

### Find articles for your evidence review

In **Review the Evidence**, the **Find Articles In PubMed** section builds an editable search from your program topic. Common preset topics include related search terms. Start broad, optionally add a population or additional keywords, and choose **All Articles** or **Systematic Reviews**. The systematic-review option uses PubMed's documented `systematic[sb]` filter; see [PubMed Search Help](https://pubmed.ncbi.nlm.nih.gov/help/#article-type-filters).

The exact query is displayed before you select **Search PubMed (New Tab)**. Typing and changing filters make no network requests; following the link sends only that query to PubMed. The helper does not retrieve, appraise, or import articles automatically. Read the article, use PubMed's Cite button for citation details, and add the source and your notes to the existing evidence table. Full text may require library access.

Search preferences are saved as additional string fields in the evidence stage. Older plans open with sensible defaults without changing their existing sources or completion status. Search settings also appear in exported plans.

### Complete a program

1. Choose **Explore example** to create a personal editable copy of the complete fictional Campus in Motion project, or **Create New Program** to begin from blank fields.
2. Move between the nine stages with the navigation. On mobile, swipe the stage navigation horizontally.
3. Enter your own needs-assessment information and manually add sources you have reviewed. Tables scroll horizontally on narrow screens.
4. Explore all five theories and map determinants to constructs and activities.
5. Use the learning copilot to draft a suggestion, inspect and edit it in the review dialog, then choose **Add reviewed draft**. Logic model drafting proposes all eight fields; an empty stakeholder map gets editable stakeholder suggestions. These actions replace only the indicated section content after review.
6. Complete the required entries and section output, then mark the stage complete. Editing a completed stage reopens it as a draft. **Continue as draft** permits incomplete work without claiming completion.
7. Use **Check connections** to flag missing links and activity wording differences. Revisit later sections after changing earlier decisions.
8. Use **Download Plan** for a readable HTML file you can open or print, or copy the full plan as Markdown. Use **Back Up This Program** or **Back Up All Programs** to keep editable restore files. In every copy, retain evidence limitations, assumptions, and demonstration labels.

## What works

- Dashboard, project creation, renaming, saved program cards, deletion confirmation, and a planning guide.
- All nine stages, editable inputs and outputs, required-field checks, backward navigation, and progress.
- Research-source, stakeholder, implementation, and evaluation tables with editable rows.
- Five theory summaries with constructs, applications, examples, fit considerations, and an educational reference link.
- Editable visual logic model with inputs, activities, outputs, three outcome horizons, assumptions, and external factors.
- Deterministic demonstration drafting, reflection prompts, and basic cross-stage checks.
- Complete fictional physical-inactivity example using Social Cognitive Theory. Its source entry is a fictional teaching note, explicitly not a published study or evidence of effectiveness.
- Automatic browser saving, clear save status, readable HTML plan downloads, Markdown copy, downloadable JSON backups, and previewed restore as new program copies.
- Up to five recent recovery copies, when browser space permits; full-device-save failures are reported.
- Optional email draft links with explicit instructions to manually attach downloaded files. No automatic emails or attachment delivery service.
- Responsive desktop and mobile layouts; keyboard focus handling for dialogs.

## AI and evidence boundaries

**There is no live AI integration in this iteration.** The demonstration assistant is deterministic and runs entirely in the browser. It assembles supplied entries and fixed educational prompts; it does not search, reason as a language model, verify source authenticity, or appraise study quality. All suggestions are labeled, editable, and require student review before insertion.

Evidence categories are student selections, not verified ratings. A completed stage means required fields were filled and the student marked it complete; it does not certify scientific correctness. The fictional example arrives with sample completion states. Basic consistency checks detect a few missing links and wording differences; they do not validate a plan’s causal logic. SMART targets in the example are illustrative and require justification.

No citations, community statistics, effectiveness claims, or precise budget estimates are generated. The example intentionally uses no fabricated published citation. The static theory reference is background reading and is never inserted as intervention evidence.

`.env.example` documents the no-key configuration. No API route or client-side key is included. A future live AI option must use a server-side route with server-only environment secrets and validated structured outputs, while preserving the demonstration fallback.

## Data and privacy

Programs are stored as a versioned array under `phpl.projects.v1` in localStorage for the current origin/browser profile. Each project contains identity, name, update time, example flag, current stage, and nine stage records. Each stage contains field values, table rows, editable output, and a review state. No information is sent to an AI service or saved to a cloud database.

Storage is browser-specific and limited. Clearing browser data, using another browser profile or URL/port, or private browsing can make saved work unavailable. The app catches failed saves and preserves unreadable data rather than silently replacing it. Download a backup for portability. JSON restore validates the file and previews its programs before adding them with new identities; existing programs are not overwritten. HTML and Markdown plans are readable copies, not restore files. Recovery copies remain in the same browser and are not a substitute for downloaded backups. Another tab changing the same workspace pauses autosave until the user preserves or restores their work. Changing an earlier stage does not automatically invalidate later completion states; the student must revisit affected sections.

## Architecture

- `app/page.tsx`: client workspace, dashboard, forms, tables, and review dialogs.
- `app/globals.css`: responsive design and Tailwind entry point; no external fonts or image services.
- `lib/model.ts`: typed project data, stage definitions, theory cards, validation, deterministic drafting, consistency checks, and Markdown serialization.
- `lib/example.ts`: fully fictional teaching project.
- `tests/model.test.ts`: checks for data integrity, complete example content, evidence boundaries, draft behavior, validation, and export.

## Educational reference

National Cancer Institute, [Theory at a Glance: A Guide for Health Promotion Practice, Second Edition](https://cancercontrol.cancer.gov/sites/default/files/2020-06/theory.pdf) (2005). Used to cross-check foundational theory terminology. In-app examples and fit prompts are illustrative teaching guidance, not intervention-effectiveness findings. Faculty review of the full educational content is still needed.

## Validation completed

- Production build and TypeScript compilation passed.
- 37 automated tests passed, including backup round trips, invalid files, copies instead of replacement, recovery history, storage quota failures, and escaped readable downloads.
- Browser checks passed for project creation, required-field validation, contextual draft review/insertion, completion and progress, persistence after reload, fictional example navigation, logic model display, mobile layout at 390px, Markdown download, and editing/accepting generated stakeholder-table rows.
- Full screen-reader testing, student usability sessions, and instructor review remain to be done.

## Next three improvements

1. Run a small student usability pilot and faculty review: assess workflow comprehension, theory mapping, logic model alignment, and recognition of fictional/unsupported material.
2. Add stronger dependencies between stages, so changing an upstream decision flags specific downstream sections for review.
3. Add optional server-side live AI with strict evidence provenance, structured response validation, no invented citations, and evaluations for educational quality. Keep deterministic fallback available.

Automatic literature retrieval, cloud accounts/storage, collaboration, and payments remain outside Version 1.

## Sharing an interactive preview

The localhost address is visible only on the computer running the app. A shared interactive preview needs a hosted copy.

This workspace currently disables internet publication through Sites. The registered Site has no published version and no live URL. No public release was made. Its identity is retained in `.openai/hosting.json` so a later retry reuses it if the workspace permits public publishing.

The project also supports a static, upload-ready build:

```sh
pnpm build:static
```

The resulting `out` folder contains the complete working browser app. You can upload that folder to [Netlify Drop](https://app.netlify.com/drop) or [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/), following the host’s account and access settings. GitHub is not required for either manual upload. See [Netlify’s deployment instructions](https://docs.netlify.com/deploy/create-deploys/). A static website ZIP is included alongside the source archive in the task outputs.

For a managed Next.js deployment, [Vercel supports Next.js](https://vercel.com/docs/frameworks/full-stack/nextjs). No hosting account has been created or external host deployment performed in this session.

Each hosted visitor gets their own browser-local projects. Your current localhost projects are not transferred to the new website or shared automatically. Ask testers to select Explore example for the populated fictional plan. Changing to a static hosting URL does not enable live AI.

A static export cannot use `next start`. For the normal local production server, rerun `pnpm build` (without `EXPORT_STATIC`) and then `pnpm start`. Use `pnpm dev` or the launcher for ordinary local work.

### Quick Vercel path (no GitHub)

Sign in at https://vercel.com/drop. Unzip the provided website ZIP and drop its resulting website folder onto Vercel Drop, then follow the deployment prompt and share the resulting URL. See https://vercel.com/docs/drop. Signing in avoids the expiry of anonymous deployments. This uploads the compiled browser app, not any localStorage projects.

## Published Vercel preview

https://public-health-program-lab.vercel.app/

Published successfully through Vercel Drop under Lina’s Team after the user completed identity verification. The public dashboard was opened and verified in the browser. The deployment contains the compiled static app; local project records are not shared. Future source changes require a fresh static build and upload.

## Deployment 1: downloads and recovery

No account, password, hosted account database, or automatic email service is used. **Open Save Options** provides a readable plan download for the active program, single-program and whole-workspace restore backups, backup upload with a review step, recent recovery copies, and an optional email draft. The email draft has no recipient by default and does not claim that a file is attached; the user attaches the download and sends it in their own email app. Backup files can contain all program entries and should be shared intentionally.

Deployment 1 was reviewed and approved by the user before Deployment 2 began. Later planned stages are one theory-practice scenario based on the supplied reference, stronger program connections, improved final deliverables, and better evidence support. Account-based saving was explicitly deferred in favor of downloads.

## Deployment 2: Campus Connections Planning Case

**Practice A Case**, also linked from **Try The Scenario**, contains one complete fictional physical activity case for commuter students. The case supplies a population, health need, determinants, social conditions, barriers, student perspectives, assets, staffing capacity, a timeline, and an initial $2,400 budget.

Learners make and review decisions through all nine planning stages. Theory choices include Social Cognitive Theory, Theory of Planned Behavior, and Health Belief Model; case-relevant constructs follow the project owner's supplied theoretical review. The private reference document is not included. Choices receive authored feedback and checks for selected inconsistencies; optional explanations are preserved but not AI-graded. A final budget reduction to $1,600 requires an adaptation. The proposal can become a separate editable, explicitly fictional program with every stage still a draft. Existing programs are retained.

The evidence packet separates a real 2024 PLOS ONE systematic review (doi:10.1371/journal.pone.0314610) from invented listening and resource notes. The published association does not establish local intervention effectiveness. Local people, circumstances, and resource estimates are teaching material.

Case progress uses `phpl.planning-case.commuter-movement.v1`, separately from program plans and the previous construct exercise's storage. Earlier saves are not migrated or overwritten. Unsupported saved cases are preserved and autosaving is disabled for that session; explicit reset first keeps a previous copy. Browser-storage limitations still apply. No new download, login, email service, or AI integration is introduced.

This revision is a separate preview. Two further populations remain deferred until the user reviews this first case. The user subsequently authorized Deployments 3–5 without intermediate approval, with a separate named preview for each.

## Deployment 3: Connected Program Planning

Your Program Connections displays population → determinants → theory → activities → outcomes → evaluation with links to the relevant stages. Actionable checks identify missing links, delivery responsibilities, incomplete measurement plans and activity wording differences without claiming semantic or evidence verification. Editing a planning decision marks affected dependent stages for review and preserves all contents; navigation and evidence-search preferences do not invalidate completion.

## Deployment 4: Review And Share A Complete Plan

Review Your Final Plan displays saved program entries as an at-a-glance summary, a six-part logic model, recorded sources, and stage-specific unfinished-work links. The existing readable download now includes these sections plus delivery/evaluation tables, source limitations, full nine-stage details and print styles for saving to PDF in a browser. No missing findings or targets are invented; evidence-search settings remain saved but are omitted from reports. Backups retain the full editable data.

## Deployment 5: Stronger Evidence Review

New PubMed searches default to a rolling five-calendar-year publication-date range, with visible exact dates and an All Dates option for foundational work or sparse results. Topic, population and systematic-review options remain editable; search terms go to PubMed only when the user opens the link. Date-range syntax and indexing/peer-review limitations were checked against official NLM guidance.

Each recorded source has an expandable appraisal covering study design, population/setting fit, limitations, applicability, journal-policy/article-type peer-review checks, retraction/correction notices and verification notes. Entries remain manual and are preserved in exports/backups. The app does not automatically establish peer review, publication status, evidence quality or intervention effectiveness. Source-review gaps appear in the program connection checks.

## Uix design home page changes

Removed the top Workspace/My programs/Demonstration mode header. Save/download/restore controls no longer appear on the dashboard or guide; they appear within an individual program only after all nine stages have required entries and are marked complete. Header export controls and the final-review download use the same rule. Background browser autosaving continues while working on drafts.

## New update series — Deployment 1 of 5: Home Page And Navigation

The default view is now a dedicated Home page introducing the tool's role in health promotion program development, implementation and evaluation. Home retains the existing visual welcome card, process overview and all nine stage purpose/prompt explanations. The four listed primary tabs are Home, Planning Guide, Test It and Try a Preset Scenario.

Planning Guide contains the existing My Programs dashboard, saved program cards, create/open/edit workflows and the complete nine-stage editor. Test It is a landing page with Test My Program (Coming Soon) and Practice a Case. Both Practice a Case and the Try a Preset Scenario tab open the same unchanged Campus Connections experience, with its existing separate saved progress. Storage keys, project format, autosaving, export completion rules, source review and case behavior are unchanged. No data migration or new scenario was added.

Validation: all 56 existing tests and production build including TypeScript passed. Local browser checks covered all four tabs, both Home calls to action, all nine stage explanations, opening existing programs, unchanged program names after navigation, both paths into the existing saved case, and creating/editing a test program whose draft survived navigation and reload. At a 390px viewport, all four navigation buttons remained visible without horizontal page overflow. No download or email was triggered.

This is a separate branch/commit, based on the previous home-page UI revision, so it can be reversed independently. Deployment 2–5 scope is not implemented here. Test My Program is intentionally unavailable. User data remains stored per browser/site address; changing preview addresses does not transfer saved work.

## New update series — Deployment 2 of 5: Program Context

The existing stored Project format and nine-stage process remain the source of truth. `getProgramPlan(programs, programId)` derives a detached, versioned view with all nine sections, named planning context, missing/unspecified entries, and review status. `readStoredProgramPlan(storage, programId)` reads the same view from current browser saves. Both use program identity rather than display name; missing or ambiguous identities cannot silently select another program. The existing Plan Review consumes this reader and flags explicit unknowns without changing answers. No migration, new questions, service, dependency, or simulation engine was added. See [program context interface and limitations](docs/program-context.md).

### Deployment 2 review revisions: syntheses and research resources

Each planning stage now uses a coded template to weave its saved fields and table rows into an editable synthesis. New automatic syntheses follow planning-answer changes, including relevant earlier-stage context. Editing the output switches it to a protected manual version. Existing nonempty outputs are treated as manual and never silently replaced. Review Updated Synthesis uses the existing review dialog before replacing a manual version. Optional Stage.outputMode metadata persists automatic/manual intent; old records without it remain readable. No questions, AI service or dependency were added.

The embedded PubMed search builder has been removed per the user's revised request. Review the Evidence now provides exactly four resource buttons: PubMed, EMBASE, JoVE, and MEDLINE (Ovid), each opening its own site in a new tab. Existing evidence records and legacy search preferences remain saved. Library/institutional access may be needed; resource access is not bundled or purchased. No article filters or automatic searches are presented.
