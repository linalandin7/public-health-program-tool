import { stages, type Project } from "./model";
import {
  logicColumns,
  programSummary,
  reportReadiness,
  safeSourceUrl,
} from "./program-report";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function reportTable(
  columns: string[],
  rows: Record<string, string>[],
): string {
  if (!rows.length) return "<p>Not entered</p>";
  return `<div class="table-wrap"><table><thead><tr>${columns.map((key) => `<th scope="col">${escapeHtml(key)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${columns.map((key) => `<td>${escapeHtml(row[key] || "Not entered")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
export function planHtml(project: Project): string {
  const e = escapeHtml;
  const pending = reportReadiness(project).filter(
    (s) => !s.reviewed || s.gaps.length,
  );
  const sources = project.stages[2].rows.filter((r) =>
    r["Article or report title"]?.trim(),
  );
  const value = (key: string) =>
    e(project.stages[6].fields[key] || "Not entered");
  const sourceList = sources.length
    ? `<ol>${sources
        .map((source) => {
          const url = safeSourceUrl(source["URL or DOI"] || "");
          return `<li><strong>${e(source["Article or report title"])}</strong><p>${e([source["Author or organization"], source["Publication year"]].filter(Boolean).join(" · "))}</p>${url ? `<a href="${e(url)}">${e(source["URL or DOI"])}</a>` : `<p>${e(source["URL or DOI"] || "No source link recorded")}</p>`}<p><strong>Limitations:</strong> ${e(source.Limitations || "Not entered")}</p><p><strong>Relevance:</strong> ${e(source.Relevance || "Not entered")}</p></li>`;
        })
        .join("")}</ol>`
    : "<p>No sources recorded.</p>";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(project.name)} — Program Plan</title><style>
body{max-width:1100px;margin:40px auto;padding:0 24px;font:17px/1.65 Arial,sans-serif;color:#20364d}h1{font-size:34px}h2{font-size:26px;border-bottom:2px solid #245487;padding-bottom:8px;margin-top:40px}h3{font-size:20px;color:#245487}dt{font-weight:bold;margin-top:16px}dd{margin:4px 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}.note{padding:16px;background:#edf3fa;border:1px solid #bdcde0}article{margin:20px 0;padding:16px;border:1px solid #ccd5df;break-inside:avoid}pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:15px}th,td{border:1px solid #a5b8ce;padding:12px;text-align:left;vertical-align:top;white-space:pre-wrap;overflow-wrap:anywhere}th{background:#eaf1fa;color:#234f7d}.table-wrap{overflow-x:auto}.summary{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.summary>div{break-inside:avoid}a{color:#245487}li{margin-bottom:14px}.contents{display:flex;flex-wrap:wrap;gap:16px}@media(max-width:650px){.summary{display:block}body{padding:0 16px}th,td{min-width:130px}}@media print{body{margin:0;max-width:none;font-size:11pt}.summary{display:block}table{font-size:9pt;table-layout:fixed}th,td{padding:6px;min-width:0}thead{display:table-header-group}h2,h3{break-after:avoid}.note{background:white}.table-wrap{overflow:visible}.contents{display:none}a{color:inherit}}
</style></head><body><header><h1>${e(project.name)}</h1><p>Public Health Program Lab · Program Plan</p><p>Last edited: ${e(project.updated)}</p><p class="note">${project.example ? "Fictional teaching example. All local circumstances and sample targets are illustrative. " : ""}Educational planning draft. These are saved user entries, not independently verified findings. Review evidence, feasibility, assumptions, and unfinished sections before use. Open this file in a browser to read or print to PDF. Keep the separate restore backup to continue editing.</p></header><nav class="contents" aria-label="Plan contents"><a href="#summary">Summary</a><a href="#logic">Logic Model</a><a href="#delivery">Delivery</a><a href="#evaluation">Evaluation</a><a href="#sources">Sources</a><a href="#full-plan">Full Plan</a></nav><section id="summary"><h2>Program At A Glance</h2><dl class="summary">${programSummary(
    project,
  )
    .map(
      (item) => `<div><dt>${e(item.label)}</dt><dd>${e(item.value)}</dd></div>`,
    )
    .join(
      "",
    )}</dl></section><section><h2>Review Before Sharing</h2>${pending.length ? `<ul>${pending.map((item) => `<li><strong>${e(item.title)}</strong> — ${item.reviewed ? "Previously marked complete" : "Draft"}${item.gaps.length ? `<ul>${item.gaps.map((gap) => `<li>${e(gap)}</li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>` : "<p>All required entries are present and sections are marked complete by the user. This does not certify the quality or effectiveness of the program.</p>"}</section><section id="logic"><h2>Logic Model</h2>${reportTable(logicColumns, [project.stages[6].fields])}<h3>Assumptions</h3><pre>${value("Assumptions")}</pre><h3>External Factors</h3><pre>${value("External factors")}</pre></section><section id="delivery"><h2>Delivery Plan</h2>${reportTable(stages[7].columns!, project.stages[7].rows)}</section><section id="evaluation"><h2>Evaluation Plan</h2><h3>Objectives</h3><pre>${e(project.stages[8].fields["SMART objectives"] || "Not entered")}</pre>${reportTable(stages[8].columns!, project.stages[8].rows)}</section><section id="sources"><h2>Recorded Sources & Limitations</h2>${sourceList}</section><div id="full-plan"><h2>Full Nine-Stage Plan</h2>${project.stages
    .map(
      (stage, index) =>
        `<section><h3>${index + 1}. ${e(stages[index].title)}</h3><p>${stage.reviewed ? "Marked complete by the user" : "Draft"}</p><dl>${Object.entries(
          stage.fields,
        )
          .filter(([key]) => !key.startsWith("Evidence search "))
          .map(
            ([label, value]) =>
              `<dt>${e(label)}</dt><dd>${e(value || "Not entered")}</dd>`,
          )
          .join("")}</dl>${stage.rows
          .map(
            (row, n) =>
              `<article><h4>Entry ${n + 1}</h4><dl>${Object.entries(row)
                .map(
                  ([label, value]) =>
                    `<dt>${e(label)}</dt><dd>${e(value || "Not entered")}</dd>`,
                )
                .join("")}</dl></article>`,
          )
          .join(
            "",
          )}<h4>${e(stages[index].output)}</h4><pre>${e(stage.output || "Not drafted")}</pre></section>`,
    )
    .join(
      "",
    )}</div><footer><hr><p>This is a readable plan, not a restore backup. Blank information is shown explicitly; no new findings or numerical targets were generated.</p></footer></body></html>`;
}

export function downloadPlan(project: Project) {
  const url = URL.createObjectURL(
    new Blob([planHtml(project)], { type: "text/html;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `${project.name.replace(/[^a-z0-9]+/gi, "-") || "program"}-plan.html`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function emailDraftUrl(project: Project): string {
  const name = project.name.replace(/[\r\n]+/g, " ").slice(0, 150);
  return `mailto:?subject=${encodeURIComponent(`Program Lab — ${name}`)}&body=${encodeURIComponent(`My Public Health Program Lab plan: ${name}\n\nAttach the downloaded plan or restore-backup file before sending this message.\n\nThe email draft does not automatically attach files.`)}`;
}
