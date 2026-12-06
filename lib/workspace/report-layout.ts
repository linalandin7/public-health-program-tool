import { type Program, type Phase, type Entry, focusStatement } from "./model";
import { safeSourceUrl } from "../program-report";
import {
  designSummary,
  evaluationSummary,
  pathwayText,
  escapeHtml,
} from "./reports";
const e = escapeHtml;
const clean = (text: string | undefined) => text?.trim() || "";
const lines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
const points = (label: string, value: string | undefined) =>
  clean(value)
    ? lines(value!)
        .map((line) => `<li><strong>${e(label)}:</strong> ${e(line)}</li>`)
        .join("")
    : "";
const status = (value: string, confirmed = false) =>
  `<span class="pr-status ${confirmed ? "pr-confirmed" : ""}">${e(value)}</span>`;
const priority = (r: Entry, label: string) =>
  r.priority === "yes"
    ? `<span class="pr-priority">Priority ${label}</span>`
    : "";
const empty = (text: string) => `<p class="pr-empty">${e(text)}</p>`;
function section(number: string, title: string, body: string) {
  return `<section class="pr-section"><div class="pr-section-title"><span class="pr-number">${e(number)}</span><h2>${e(title)}</h2></div>${body}</section>`;
}
function bullets(items: string[]) {
  const valid = items.filter(Boolean);
  return valid.length ? `<ul class="pr-bullets">${valid.join("")}</ul>` : "";
}
function sources(p: Program) {
  return p.evidence.length
    ? p.evidence
        .map((r, i) => {
          const url = safeSourceUrl(r.url || "");
          return `<div class="pr-evidence"><p class="pr-source-meta">Source ${i + 1}${r.type ? ` · ${e(r.type.replace(/\n/g, ", "))}` : ""}</p>${r.title ? `<h3>${e(r.title)}</h3>` : ""}${url ? `<a class="pr-source-link" href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(r.url)}</a>` : ""}${bullets([points("Key finding", r.findings), points("Strength", r.strengths), points("Limitation", r.limitations), points("Relevance", r.relevance), points("Program implication", r.implications)])}${![r.title, r.findings, r.strengths, r.limitations, r.relevance, r.implications].some(clean) ? empty("This evidence entry has no recorded details yet.") : ""}</div>`;
        })
        .join("")
    : empty("No evidence entries have been recorded.");
}
function resources(p: Program) {
  return p.resources.length
    ? `<div class="pr-table-wrap"><table class="pr-inventory"><thead><tr><th scope="col">Resource</th><th scope="col">Availability</th><th scope="col">Planning notes</th></tr></thead><tbody>${p.resources.map((r) => `<tr><td><strong>${e(r.title || "Untitled resource")}</strong>${priority(r, "resource")}</td><td>${status(r.status || "Potential", r.status === "Confirmed")}</td><td>${r.notes ? e(r.notes) : '<span class="pr-empty">No additional notes</span>'}</td></tr>`).join("")}</tbody></table></div>`
    : empty("No resources have been identified.");
}
function barriers(p: Program) {
  return p.barriers.length
    ? `<ul class="pr-barriers">${p.barriers
        .map((r) => {
          const source = p.evidence.find((s) => s.id === r.evidenceId);
          return `<li><strong>${e(r.title || "Untitled barrier")}</strong>${priority(r, "barrier")}<div class="pr-tags">${r.category ? status(r.category) : ""}${status(r.status === "Supported by evidence" ? "Supported by entered evidence" : "Potential · To investigate")}</div>${r.notes ? `<p>${e(r.notes)}</p>` : ""}${r.evidenceId ? `<p class="pr-source-meta">Related evidence: ${e(source?.title || "Linked source unavailable — review needed")}</p>` : ""}</li>`;
        })
        .join("")}</ul>`
    : empty("No barriers have been identified.");
}
const fieldLabels: Record<string, string> = {
  notes: "Notes",
  organization: "Organization",
  position: "Position",
  responsibilities: "Program responsibilities",
  due: "Due date",
  status: "Status",
  quantity: "Quantity or output",
  cost: "Cost",
  date: "Date",
  actualDelivery: "Actual delivery",
  deviations: "Deviations and reasons",
  response: "Adaptation or response",
  followup: "Follow-up",
  indicator: "Indicator or measurement tool",
  baseline: "Baseline",
  target: "Target",
  actual: "Actual result",
  method: "Data collection method",
  timing: "Measurement timing",
  unit: "Units / scale",
  construct: "Construct or level",
};
function recordList(p: Program, rows: Entry[]) {
  const pools: Record<string, Entry[]> = {
    ownerId: p.team,
    activityId: p.design.activities,
    resourceId: p.resources,
    barrierId: p.barriers,
    evidenceId: p.evidence,
    objectiveId: p.design.objectives,
    taskId: p.tasks,
    outputId: p.outputs,
  };
  const names: Record<string, string> = {
    ownerId: "Assigned team member",
    activityId: "Related activity",
    resourceId: "Related resource",
    barrierId: "Related barrier",
    evidenceId: "Related evidence",
    objectiveId: "Related objective",
    taskId: "Related milestone/task",
    outputId: "Related output",
  };
  return rows.length
    ? rows
        .map((r, i) => {
          const title =
            r.title ||
            pools.objectiveId.find((item) => item.id === r.objectiveId)
              ?.title ||
            r.indicator ||
            `Entry ${i + 1}`;
          const detail = Object.entries(r)
            .filter(
              ([key, value]) =>
                value &&
                key !== "id" &&
                key !== "title" &&
                key !== "legacyDetails",
            )
            .map(([key, value]) =>
              key.endsWith("Id")
                ? points(
                    names[key] || "Linked record",
                    pools[key]?.find((item) => item.id === value)?.title ||
                      "Linked item unavailable — review needed",
                  )
                : points(fieldLabels[key] || key, value),
            );
          return `<div class="pr-evidence"><h3>${e(title)}</h3>${bullets(detail)}</div>`;
        })
        .join("")
    : empty("No entries recorded.");
}
function paragraphPoints(value: string) {
  return `<ul class="pr-bullets">${lines(value)
    .filter(Boolean)
    .map((line) => `<li>${e(line)}</li>`)
    .join("")}</ul>`;
}
export function reportBody(p: Program, phase: Phase) {
  const name =
    phase === "plan"
      ? "Planning"
      : phase === "implement"
        ? "Implementation"
        : "Evaluation";
  const range =
    phase === "plan"
      ? "Steps 1–4"
      : phase === "implement"
        ? "Steps 5–6"
        : "Step 7";
  const date = new Date(p.updated).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
  let body = "";
  if (phase === "plan") {
    body += section(
      "01",
      "Program focus",
      `<div class="pr-focus-grid">${[
        ["Health priority", p.focus.issue],
        ["Population", p.focus.population],
        ["Setting", p.focus.setting],
      ]
        .map(
          ([label, value]) =>
            `<div><p class="pr-label">${e(label)}</p><p class="pr-value">${e(value.replace(/\n/g, ", ") || "Not entered")}</p></div>`,
        )
        .join(
          "",
        )}</div>${focusStatement(p) ? `<p class="pr-focus-statement">${e(focusStatement(p))}</p>` : ""}`,
    );
    body += section("02", "Evidence and planning implications", sources(p));
    body += section("03", "Community strengths and resources", resources(p));
    body += section("04", "Challenges and priority barriers", barriers(p));
    const priorities = [
      ...p.resources
        .filter((r) => r.priority === "yes")
        .map(
          (r) =>
            `<li><strong>Resource:</strong> ${e(r.title || "Untitled resource")} <span class="pr-muted">(${e(r.status || "Potential")})</span></li>`,
        ),
      ...p.barriers
        .filter((r) => r.priority === "yes")
        .map(
          (r) =>
            `<li><strong>Barrier:</strong> ${e(r.title || "Untitled barrier")} <span class="pr-muted">(${e(r.status || "Potential")})</span></li>`,
        ),
    ];
    if (priorities.length)
      body += `<section class="pr-next-use"><h3>Priorities to carry into intervention design</h3>${bullets(priorities)}</section>`;
  } else if (phase === "implement") {
    body += section(
      "05",
      "Intervention design",
      paragraphPoints(designSummary(p)),
    );
    for (const [title, rows] of [
      ["Program objectives", p.design.objectives],
      ["Intervention strategies", p.design.strategies],
      ["Program activities", p.design.activities],
    ] as const)
      if (rows.length)
        body += `<section class="pr-section"><h2>${title}</h2>${recordList(p, rows)}</section>`;
    if (p.design.pathways.length)
      body += `<section class="pr-section"><h2>Intervention logic</h2>${paragraphPoints(
        p.design.pathways
          .map((r) => pathwayText(p, r))
          .filter(Boolean)
          .join("\n"),
      )}</section>`;
    if (p.design.budget || p.design.costs)
      body += `<section class="pr-section"><h2>Budget detail</h2>${bullets([points("Estimated budget", p.design.budget), points("Estimated activity/resource costs", p.design.costs)])}</section>`;
    body += section(
      "06",
      "Implementation and program management",
      p.team.length
        ? `<h3>Your team</h3>${recordList(p, p.team)}`
        : empty("No team members have been recorded."),
    );
    for (const [title, rows] of [
      ["Milestones and tasks", p.tasks],
      ["Resources and outputs", p.outputs],
      ["Implementation fidelity", p.fidelity],
      ["Issues and adaptations", p.issues],
    ] as const)
      if (rows.length)
        body += `<section class="pr-section"><h2>${title}</h2>${recordList(p, rows)}</section>`;
  } else {
    body += section(
      "07",
      "Evaluation overview",
      paragraphPoints(evaluationSummary(p)),
    );
    body += `<section class="pr-section"><h2>Implementation and timeline-based outcomes</h2>${recordList(p, p.evaluation.implementation)}</section>`;
    body += `<section class="pr-section"><h2>Health-based outcomes</h2>${recordList(p, p.evaluation.health)}</section>`;
    if (p.issues.length)
      body += `<section class="pr-section"><h2>Implementation adaptations</h2>${recordList(p, p.issues)}</section>`;
    const notes = bullets([
      points("Limitations", p.evaluation.limitations),
      points("Lessons learned", p.evaluation.lessons),
      points("Recommendations", p.evaluation.recommendations),
    ]);
    if (notes)
      body += `<section class="pr-section"><h2>Lessons and recommendations</h2>${notes}</section>`;
  }
  if (p.notes[phase])
    body += `<section class="pr-section"><h2>Additional notes</h2>${paragraphPoints(p.notes[phase])}</section>`;
  return `<article class="pie-report" aria-label="${name} Report"><div class="pr-brand"><span>The PIE Playbook</span><span>${name} Report · ${range}</span></div><header class="pr-header"><p class="pr-eyebrow">Community health promotion</p><h2 class="pr-program-name">${e(p.name || "Untitled program")}</h2><div class="pr-metadata"><span><strong>${name} phase</strong> · ${range}</span><span><strong>Last updated</strong> · ${e(date)}</span></div></header>${body}<footer class="pr-footer"><p>Prepared from saved program entries. Evidence, resource availability, and findings are recorded by the user. Unentered information is omitted; this report does not independently verify effectiveness.</p><span>The PIE Playbook</span></footer></article>`;
}
export const reportStyles = `
.pie-report{--pr-ink:#23384d;--pr-muted:#5a6b79;--pr-line:#dce4ea;--pr-blue:#245b91;background:#fff;color:var(--pr-ink);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;max-width:1008px;margin:24px auto;padding:44px 48px;border:1px solid #d5dfe6;border-radius:10px;box-shadow:0 8px 30px #263c4e08;overflow-wrap:anywhere}.pie-report *{box-sizing:border-box}.pie-report .pr-brand{display:flex;justify-content:space-between;gap:24px;align-items:center;padding-bottom:24px;border-bottom:1px solid var(--pr-line);font-size:13px;color:var(--pr-muted)}.pie-report .pr-brand>span:first-child{font-size:18px;font-weight:750;letter-spacing:-.3px;color:var(--pr-ink)}.pie-report .pr-header{padding:28px 0 20px}.pie-report .pr-eyebrow{color:var(--pr-blue);font-size:12px;letter-spacing:1.7px;font-weight:750;text-transform:uppercase;margin:0 0 10px}.pie-report .pr-program-name{font-size:34px;line-height:1.2;letter-spacing:-1px;margin:0 0 12px}.pie-report .pr-metadata{display:flex;flex-wrap:wrap;gap:12px 30px;font-size:13px;color:var(--pr-muted);margin-top:17px}.pie-report .pr-metadata strong{color:var(--pr-ink);font-weight:600}.pie-report .pr-section{padding:26px 0;border-bottom:1px solid var(--pr-line)}.pie-report .pr-section-title{display:flex;gap:13px;align-items:center;margin-bottom:16px}.pie-report .pr-number{width:32px;height:32px;background:#edf3f9;border:1px solid #d8e4f0;border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--pr-blue);font-size:13px;font-weight:700;flex:0 0 32px}.pie-report h2{font-size:21px;line-height:1.3;letter-spacing:-.35px;margin:0 0 16px}.pie-report .pr-section-title h2{margin:0}.pie-report h3{font-size:16px;line-height:1.5;margin:0 0 10px;font-weight:700}.pie-report .pr-focus-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-bottom:20px}.pie-report .pr-label{font-size:12px;font-weight:600;color:var(--pr-muted);margin:0 0 5px}.pie-report .pr-value{font-size:16px;font-weight:650;margin:0}.pie-report .pr-focus-statement{padding:16px 20px;border-left:3px solid var(--pr-blue);background:#f5f8fb;border-radius:0 7px 7px 0;margin:0;font-size:15px}.pie-report .pr-evidence{border:1px solid var(--pr-line);border-radius:8px;padding:19px 22px;margin-top:14px}.pie-report .pr-source-meta{font-size:12px;color:var(--pr-muted);margin:0 0 9px}.pie-report .pr-source-link{color:var(--pr-blue);font-size:13px;overflow-wrap:anywhere}.pie-report .pr-bullets{margin:8px 0 0;padding-left:20px}.pie-report .pr-bullets li{margin:7px 0;padding-left:3px;font-size:15px;line-height:1.65}.pie-report li::marker{color:#788d9f}.pie-report strong{font-weight:650}.pie-report .pr-inventory{width:100%;border-collapse:collapse;font-size:14px;margin-top:4px;table-layout:fixed}.pie-report .pr-inventory th{font-size:12px;color:var(--pr-muted);font-weight:650;text-align:left;background:#f7f9fb;border-bottom:1px solid var(--pr-line);padding:11px 12px}.pie-report .pr-inventory td{padding:15px 12px;border-bottom:1px solid #e8edf1;vertical-align:top;white-space:pre-wrap}.pie-report .pr-inventory th:first-child{width:31%}.pie-report .pr-inventory th:nth-child(2){width:23%}.pie-report .pr-inventory td strong{display:block}.pie-report .pr-priority{font-size:11px;display:inline-block;color:var(--pr-blue);margin:6px 7px 0 0;background:#edf3f9;border-radius:4px;padding:2px 7px;font-weight:600}.pie-report .pr-status{display:inline-block;font-size:12px;border:1px solid #d8e0e7;border-radius:18px;padding:3px 9px;color:#42596c;line-height:1.4}.pie-report .pr-confirmed{background:#edf5f0;border-color:#d6e6dc;color:#37604b}.pie-report .pr-barriers{margin:0;padding-left:20px}.pie-report .pr-barriers li{padding-left:3px;margin:17px 0}.pie-report .pr-barriers p{font-size:14px;margin:7px 0;color:var(--pr-muted);white-space:pre-wrap}.pie-report .pr-tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.pie-report .pr-empty,.pie-report .pr-muted{font-size:13px;color:var(--pr-muted)}.pie-report .pr-next-use{margin-top:24px;padding-top:4px}.pie-report .pr-next-use h3{font-size:14px}.pie-report .pr-footer{display:flex;justify-content:space-between;gap:24px;border-top:1px solid var(--pr-line);padding-top:19px;margin-top:28px;font-size:11px;color:#6a7a87}.pie-report .pr-footer p{margin:0;max-width:630px}.pie-report .pr-footer>span{white-space:nowrap}
@media(max-width:720px){.pie-report{padding:25px 22px}.pie-report .pr-focus-grid{grid-template-columns:1fr;gap:14px}.pie-report .pr-program-name{font-size:28px}.pie-report .pr-inventory,.pie-report .pr-inventory tbody,.pie-report .pr-inventory tr,.pie-report .pr-inventory td{display:block}.pie-report .pr-inventory thead{display:none}.pie-report .pr-inventory td{width:100%;padding:8px 0;border:0}.pie-report .pr-inventory tr{border-bottom:1px solid var(--pr-line);padding:12px 0}.pie-report .pr-brand,.pie-report .pr-footer{flex-wrap:wrap}.pie-report .pr-evidence{padding:16px}}
@media print{.pie-report{border:0;border-radius:0;box-shadow:none;margin:0;padding:0;max-width:none;font-size:11pt}.pie-report .pr-program-name{font-size:25pt}.pie-report h2{font-size:16pt;break-after:avoid}.pie-report h3,.pie-report .pr-section-title{break-after:avoid}.pie-report .pr-evidence,.pie-report .pr-inventory tr{break-inside:avoid}.pie-report .pr-section{padding:18px 0}.pie-report .pr-inventory thead{display:table-header-group}.pie-report .pr-bullets li{font-size:11pt}.pie-report .pr-footer{font-size:8pt}.pie-report .pr-focus-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.pie-report .pr-inventory{display:table}.pie-report .pr-inventory tbody{display:table-row-group}.pie-report .pr-inventory tr{display:table-row}.pie-report .pr-inventory td{display:table-cell;width:auto;padding:10px}.pie-report .pr-brand{flex-wrap:nowrap}}
@page{size:A4;margin:18mm}
`;
export function polishedReportHtml(p: Program, phase: Phase) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(p.name)} — ${phase === "plan" ? "Planning" : phase === "implement" ? "Implementation" : "Evaluation"} Report</title><style>body{margin:0;padding:0;background:white}${reportStyles}</style></head><body>${reportBody(p, phase)}</body></html>`;
}
export function printReportPdf(p: Program, phase: Phase) {
  const popup = window.open("", "_blank");
  if (!popup)
    throw Error("Allow the report window to open, then choose Save as PDF.");
  popup.opener = null;
  popup.document.open();
  popup.document.write(polishedReportHtml(p, phase));
  popup.document.close();
  const launch = () => {
    popup.focus();
    popup.print();
  };
  if (popup.document.fonts)
    void popup.document.fonts.ready.then(() => setTimeout(launch, 150));
  else setTimeout(launch, 150);
}
