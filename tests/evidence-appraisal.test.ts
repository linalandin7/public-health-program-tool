import assert from "node:assert/strict";
import test from "node:test";
import { newProject, parseProjects, exportMarkdown } from "../lib/model";
import { evidenceAppraisalGaps } from "../lib/evidence-appraisal";
import { planHtml } from "../lib/plan-download";
test("a citation or recent publication year alone never completes an appraisal", () => {
  const gaps = evidenceAppraisalGaps({
    "Article or report title": "A study",
    "URL or DOI": "https://example.org",
    "Publication year": "2026",
  });
  assert.ok(gaps.some((gap) => gap.includes("peer-review")));
  assert.ok(gaps.some((gap) => gap.includes("retraction")));
  assert.ok(gaps.some((gap) => gap.includes("population")));
});
test("manual review uncertainty and publication notices remain visible", () => {
  const row = {
    "Study design": "Observational Study",
    "Study population and setting": "Working adults",
    Limitations: "Cross-sectional design",
    Relevance: "Contextual association only",
    "Peer review status": "Unclear",
    "Verification notes": "Journal policy checked today",
    "Retraction / correction check": "Notice Found",
  };
  assert.ok(
    evidenceAppraisalGaps(row).some((gap) => gap.includes("uncertain")),
  );
  assert.ok(
    evidenceAppraisalGaps(row).some((gap) => gap.includes("Read the notice")),
  );
});
test("appraisal notes survive saved programs and both readable formats", () => {
  const p = newProject("Evidence notes");
  p.stages[2].rows = [
    {
      "Article or report title": "My source",
      "Verification notes": "Checked article type and journal policy",
      "Study design": "Qualitative Study",
      "Study population and setting": "Community participants",
    },
  ];
  const saved = parseProjects(JSON.stringify([p]))[0];
  assert.deepEqual(saved.stages[2].rows, p.stages[2].rows);
  assert.ok(
    planHtml(saved).includes("Checked article type and journal policy"),
  );
  assert.ok(exportMarkdown(saved).includes("Qualitative Study"));
});
