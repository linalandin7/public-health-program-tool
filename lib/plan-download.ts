import { stages, type Project } from "./model";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function planHtml(project: Project): string {
  const escape = escapeHtml;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(project.name)} — Program Plan</title><style>
body{max-width:900px;margin:40px auto;padding:0 24px;font:17px/1.65 Arial,sans-serif;color:#20364d}h1{font-size:32px}h2{font-size:25px;border-bottom:2px solid #245487;padding-bottom:8px;margin-top:40px}h3{font-size:19px;color:#245487}dt{font-weight:bold;margin-top:16px}dd{margin:4px 0 12px;white-space:pre-wrap;overflow-wrap:anywhere}.note{padding:16px;background:#edf3fa;border:1px solid #bdcde0}article{margin:20px 0;padding:16px;border:1px solid #ccd5df;break-inside:avoid}pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}@media print{body{margin:0;max-width:none}h2{break-after:avoid}.note{background:white}}
</style></head><body><h1>${escape(project.name)}</h1><p>Public Health Program Lab · Downloaded Program Plan</p><p>Last edited: ${escape(project.updated)}</p><p class="note">${project.example ? "Fictional teaching example. " : ""}Educational planning draft. Review assumptions, evidence, and unfinished sections before use. Open this file in a browser to read or print it. To continue editing in Program Lab, use the separate restore-backup file.</p>${project.stages
    .map(
      (stage, index) =>
        `<section><h2>${index + 1}. ${escape(stages[index].title)}</h2><p>${stage.reviewed ? "Marked complete by the user" : "Draft"}</p><dl>${Object.entries(
          stage.fields,
        )
          .map(
            ([label, value]) =>
              `<dt>${escape(label)}</dt><dd>${escape(value || "Not entered")}</dd>`,
          )
          .join("")}</dl>${stage.rows
          .map(
            (row, n) =>
              `<article><h3>Entry ${n + 1}</h3><dl>${Object.entries(row)
                .map(
                  ([label, value]) =>
                    `<dt>${escape(label)}</dt><dd>${escape(value || "Not entered")}</dd>`,
                )
                .join("")}</dl></article>`,
          )
          .join(
            "",
          )}<h3>${escape(stages[index].output)}</h3><pre>${escape(stage.output || "Not drafted")}</pre></section>`,
    )
    .join(
      "",
    )}<footer><hr><p>This file is a readable copy, not a restore backup. Keep the separate backup if you want to resume editing later.</p></footer></body></html>`;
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
