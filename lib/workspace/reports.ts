import { focusStatement, type Program, type Phase, type Entry } from "./model";
import { validConstructs } from "./theories";
import { safeSourceUrl } from "../program-report";
export function evidenceSummary(p: Program) {
  return p.evidence
    .map((r, i) =>
      [
        `Source ${i + 1}${r.title ? `: ${r.title}` : ""}`,
        r.findings ? `Findings recorded: ${r.findings}` : "",
        r.limitations ? `Limitations: ${r.limitations}` : "",
        r.relevance ? `Applicability: ${r.relevance}` : "",
        r.implications ? `Program implications: ${r.implications}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");
}
export function resourceSummary(p: Program) {
  const confirmed = p.resources
    .filter((r) => r.status === "Confirmed")
    .map((r) => r.title)
    .filter(Boolean);
  const potential = p.resources
    .filter((r) => r.status !== "Confirmed")
    .map((r) => r.title)
    .filter(Boolean);
  return [
    confirmed.length
      ? `Identified strengths and resources${p.focus.population ? ` within ${p.focus.population.replace(/\n/g, ", ")}` : ""} include ${confirmed.join("; ")}.`
      : "",
    potential.length
      ? `Potential resources to explore include ${potential.join("; ")}.`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}
export function designSummary(p: Program) {
  const d = p.design;
  const selected = validConstructs(d.theory, d.constructs);
  const previous = d.constructs.filter((value) => !selected.includes(value));
  return [
    d.goal ? `Program goal: ${d.goal}` : "",
    p.focus.population
      ? `Population: ${p.focus.population.replace(/\n/g, ", ")}`
      : "",
    d.theory
      ? `Theoretical foundation: ${d.theory}${selected.length ? `; selected ${d.theory === "Social Ecological Model" ? "levels" : "constructs"}: ${selected.join("; ")}` : ""}.`
      : "",
    previous.length
      ? `Previous or unmatched construct selections requiring review: ${previous.join("; ")}`
      : "",
    p.barriers.some((r) => r.priority === "yes")
      ? `Priority determinants/challenges: ${p.barriers
          .filter((r) => r.priority === "yes")
          .map((r) => r.title)
          .join("; ")}.`
      : "",
    d.strategies.length
      ? `Strategies: ${d.strategies
          .map((r) => r.title)
          .filter(Boolean)
          .join("; ")}`
      : "",
    d.activities.length
      ? `Activities: ${d.activities
          .map((r) => r.title)
          .filter(Boolean)
          .join("; ")}`
      : "",
    p.resources.some((r) => r.priority === "yes")
      ? `Priority assets: ${p.resources
          .filter((r) => r.priority === "yes")
          .map((r) => `${r.title} (${r.status || "Potential"})`)
          .join("; ")}`
      : "",
    [d.start, d.end, d.duration].some(Boolean)
      ? `Timeline: ${[d.start && `Start ${d.start}`, d.end && `End ${d.end}`, d.duration].filter(Boolean).join("; ")}`
      : "",
    d.funding ? `Anticipated funding: ${d.funding}` : "",
    d.confirmed ? `Confirmed funding recorded: ${d.confirmed}` : "",
    d.objectives.length
      ? `Intended objectives: ${d.objectives
          .map((r) => r.title)
          .filter(Boolean)
          .join("; ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
export function evaluationSummary(p: Program) {
  const rows = [...p.evaluation.implementation, ...p.evaluation.health];
  const measured = rows.filter((r) => r.actual?.trim());
  return [
    p.design.objectives.length
      ? `Intended objectives: ${p.design.objectives.map((r) => r.title).join("; ")}`
      : "",
    p.outputs.length
      ? `Implementation log entries: ${p.outputs.map((r) => [r.title, r.quantity].filter(Boolean).join(" — ")).join("; ")}. Delivery records do not establish health improvement.`
      : "",
    rows.length
      ? `Evaluation measures planned: ${rows
          .map((r) => r.indicator || r.title)
          .filter(Boolean)
          .join("; ")}`
      : "",
    measured.length
      ? `Results entered: ${measured.map((r) => `${r.title || r.indicator || "Measure"}: ${r.actual}`).join("; ")}`
      : "No evaluation results have been entered.",
    rows.some((r) => !r.actual?.trim())
      ? "Some planned measures have no recorded result."
      : "",
    !rows.length ? "Evaluation measures have not yet been selected." : "",
    p.evaluation.interpretation
      ? `User interpretation: ${p.evaluation.interpretation}`
      : "",
    "Observed differences alone do not establish that the program caused them.",
  ]
    .filter(Boolean)
    .join("\n\n");
}
export function pathwayText(p: Program, r: Entry) {
  const find = (rows: Entry[], id: string) =>
    rows.find((x) => x.id === id)?.title ||
    (id ? "[Linked item unavailable]" : "");
  return [
    find(p.barriers, r.barrierId),
    r.construct
      ? `${r.construct}${validConstructs(p.design.theory, p.design.constructs).includes(r.construct) ? ` — ${p.design.theory}` : " [Previous selection — review theory link]"}`
      : "",
    find(p.design.strategies, r.strategyId),
    find(p.design.activities, r.activityId),
    find(p.design.objectives, r.objectiveId),
  ]
    .filter(Boolean)
    .join(" → ");
}
const labels: Record<string, string> = {
  title: "Entry",
  url: "URL or DOI",
  type: "Evidence type",
  findings: "Key findings",
  strengths: "Strengths",
  limitations: "Limitations",
  relevance: "Relevance",
  implications: "Implications for my program",
  status: "Status",
  priority: "Priority",
  notes: "Notes",
  category: "Category",
  organization: "Organization",
  position: "Position",
  responsibilities: "Responsibilities",
  due: "Due date",
  quantity: "Quantity or output",
  cost: "Cost",
  date: "Date",
  actualDelivery: "Actual delivery",
  deviations: "Deviations",
  response: "Adaptation or response",
  followup: "Follow-up",
  indicator: "Indicator or measurement tool",
  baseline: "Baseline",
  target: "Target",
  actual: "Actual result",
  method: "Data collection method",
  timing: "Measurement timing",
};
export function reportMarkdown(p: Program, phase: Phase) {
  const sections: string[] = [
    `# ${p.name} — ${phase === "plan" ? "Planning" : phase === "implement" ? "Implementation" : "Evaluation"} Report`,
    `Saved ${p.updated}`,
    focusStatement(p),
  ].filter(Boolean);
  const add = (heading: string, text: string) => {
    if (text.trim()) sections.push(`## ${heading}\n\n${text}`);
  };
  const titleFor = (id: string, rows: Entry[]) =>
    rows.find((r) => r.id === id)?.title || "[Linked item unavailable]";
  const list = (heading: string, rows: Entry[]) => {
    if (!rows.length) return;
    add(
      heading,
      rows
        .map(
          (r, i) =>
            `### ${r.title || `Entry ${i + 1}`}\n` +
            Object.entries(r)
              .filter(
                ([k, v]) =>
                  v && k !== "id" && k !== "title" && k !== "legacyDetails",
              )
              .map(([k, v]) => {
                if (k.endsWith("Id")) {
                  const pools: Record<string, Entry[]> = {
                    ownerId: p.team,
                    activityId: p.design.activities,
                    barrierId: p.barriers,
                    evidenceId: p.evidence,
                    resourceId: p.resources,
                    objectiveId: p.design.objectives,
                    taskId: p.tasks,
                    outputId: p.outputs,
                  };
                  return `${k.replace(/Id$/, "")}: ${titleFor(v, pools[k] || [])}`;
                }
                return `${labels[k] || k}: ${v}`;
              })
              .join("\n"),
        )
        .join("\n\n"),
    );
  };
  if (phase === "plan") {
    add("Step 1 — Program focus", focusStatement(p));
    list("Step 2 — Evidence library", p.evidence);
    add("Evidence summary", evidenceSummary(p));
    list("Step 3 — Strengths and resources", p.resources);
    add("Resource summary", resourceSummary(p));
    list("Step 4 — Challenges and barriers", p.barriers);
  }
  if (phase === "implement") {
    add("Step 5 — Intervention design", designSummary(p));
    list("Program objectives", p.design.objectives);
    list("Strategies", p.design.strategies);
    list("Activities", p.design.activities);
    add(
      "Intervention logic",
      p.design.pathways
        .map((r) => pathwayText(p, r))
        .filter(Boolean)
        .join("\n"),
    );
    add("Estimated budget", p.design.budget);
    add("Optional cost detail", p.design.costs);
    list("Step 6 — Team", p.team);
    list("Milestones and tasks", p.tasks);
    list("Resources and outputs", p.outputs);
    list("Implementation fidelity", p.fidelity);
    list("Issues and adaptations", p.issues);
  }
  if (phase === "evaluate") {
    add("Step 7 — Evaluation summary", evaluationSummary(p));
    list("Implementation and timeline outcomes", p.evaluation.implementation);
    list("Health-based outcomes", p.evaluation.health);
    add(
      "Implementation adaptations",
      p.issues
        .map((r) => [r.title, r.response].filter(Boolean).join(": "))
        .join("\n"),
    );
    for (const k of ["limitations", "lessons", "recommendations"] as const)
      add(k[0].toUpperCase() + k.slice(1), p.evaluation[k]);
  }
  if (p.notes[phase]) add("Additional notes", p.notes[phase]);
  sections.push(
    "Unentered information is omitted. User entries and sources have not been independently verified. Outputs and pre–post changes alone do not establish program effectiveness.",
  );
  return sections.join("\n\n");
}
export const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
export function reportHtml(p: Program, phase: Phase) {
  const body = reportMarkdown(p, phase)
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const heading = line.match(/^(#{1,3}) (.*)$/);
      return heading
        ? `<h${heading[1].length}>${escapeHtml(heading[2])}</h${heading[1].length}>`
        : `<p>${escapeHtml(line)}</p>`;
    })
    .join("\n");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(p.name)} — Report</title><style>body{max-width:900px;margin:40px auto;padding:0 24px;color:#24374b;font:17px/1.7 Arial}p{margin:6px 0;white-space:pre-wrap;overflow-wrap:anywhere}h1{font-size:30px;line-height:1.25}h2{font-size:23px;margin-top:32px;border-bottom:2px solid #c4d1dc;padding-bottom:8px}h3{font-size:18px;margin-top:24px}a{color:#245b91}@media print{body{margin:0;font-size:11pt}}</style></head><body>${body}${p.evidence
    .map((r, i) => {
      const url = safeSourceUrl(r.url || "");
      return url
        ? `<p><a href="${escapeHtml(url)}">Source ${i + 1}: ${escapeHtml(r.title || r.url)}</a></p>`
        : "";
    })
    .join("")}</body></html>`;
}
export function downloadFile(
  filename: string,
  text: string,
  type = "text/plain",
) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
