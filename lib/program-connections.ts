import { evidenceAppraisalGaps } from "./evidence-appraisal";
import type { Project } from "./model";

export type PlanCheck = {
  id: string;
  stage: number;
  title: string;
  message: string;
};
export function planConnections(project: Project) {
  const f = (i: number, key: string) =>
    project.stages[i].fields[key]?.trim() || "";
  return [
    {
      stage: 0,
      title: "Population & Need",
      value: [f(0, "Target population"), f(0, "Priority behavior or outcome")]
        .filter(Boolean)
        .join(" · "),
    },
    { stage: 1, title: "Determinants", value: f(1, "Behavioral determinants") },
    {
      stage: 3,
      title: "Theory & Mechanism",
      value: [
        f(3, "Selected theory"),
        f(3, "Determinant → construct → activity mapping"),
      ]
        .filter(Boolean)
        .join(" · "),
    },
    { stage: 5, title: "Activities", value: f(5, "Proposed activities") },
    {
      stage: 6,
      title: "Outcomes",
      value: [f(6, "Short-term outcomes"), f(6, "Intermediate outcomes")]
        .filter(Boolean)
        .join(" → "),
    },
    { stage: 8, title: "Evaluation", value: f(8, "Connection to logic model") },
  ];
}
export function reviewPlanConnections(p: Project): PlanCheck[] {
  const checks: PlanCheck[] = [];
  const f = (i: number, key: string) => p.stages[i].fields[key]?.trim() || "";
  const add = (id: string, stage: number, title: string, message: string) =>
    checks.push({ id, stage, title, message });
  if (!f(0, "Target population") || !f(0, "Priority behavior or outcome"))
    add(
      "focus",
      0,
      "Clarify Who And What",
      "Name the population and priority behavior or outcome before checking whether the rest of the plan fits.",
    );
  if (!f(1, "Behavioral determinants"))
    add(
      "determinants",
      1,
      "Identify What Needs To Change",
      "Record the determinants your activities will address, alongside environmental and structural barriers.",
    );
  if (
    !p.stages[2].rows.some(
      (r) => r["Article or report title"]?.trim() && r["URL or DOI"]?.trim(),
    )
  )
    add(
      "sources",
      2,
      "Add Traceable Sources",
      "No source has both a title and a link or DOI. Add traceable sources and appraise their relevance; a citation alone does not establish support.",
    );
  if (
    !f(3, "Selected theory") ||
    !f(3, "Determinant → construct → activity mapping")
  )
    add(
      "mechanism",
      3,
      "Explain The Mechanism",
      "Connect a named determinant to a theory construct and an actual activity. Choosing a theory alone does not explain how the program could work.",
    );
  if (!f(5, "Proposed activities"))
    add(
      "activities",
      5,
      "Describe The Activities",
      "State what participants and staff will actually do, including adaptations for the population.",
    );
  if (!f(5, "Support from supplied sources"))
    add(
      "support",
      5,
      "Connect Activities To Sources",
      "Identify which source findings support which activities, where the fit is uncertain, and any adaptations being proposed.",
    );
  if (p.stages[2].rows.some((row) => evidenceAppraisalGaps(row).length))
    add(
      "source-review",
      2,
      "Review Source Quality And Fit",
      "Some sources still have appraisal prompts. Check their design, population fit, limitations, peer-review status, and publication notices before relying on them.",
    );
  const normalize = (s: string) =>
    s.toLocaleLowerCase().replace(/\s+/g, " ").trim();
  if (
    f(5, "Proposed activities") &&
    normalize(f(5, "Proposed activities")) !== normalize(f(6, "Activities"))
  )
    add(
      "logic-activities",
      6,
      "Compare The Activity Descriptions",
      "The intervention and logic model use different activity descriptions. Check whether they describe the same work; wording differences alone do not show a mismatch.",
    );
  if (!f(6, "Short-term outcomes") || !f(6, "Intermediate outcomes"))
    add(
      "outcomes",
      6,
      "Distinguish Delivery From Change",
      "Identify short-term and intermediate changes. Sessions or materials delivered are outputs, while changes in confidence, access, or behavior are outcomes.",
    );
  if (!f(6, "Assumptions"))
    add(
      "assumptions",
      6,
      "Make An Assumption Testable",
      "Record what must be true for activities to produce the proposed outcomes, and how you will check it.",
    );
  if (
    !p.stages[7].rows.some(
      (r) =>
        r["Program activity"]?.trim() &&
        r["Staffing / owner"]?.trim() &&
        r.Timeline?.trim(),
    )
  )
    add(
      "delivery",
      7,
      "Assign Delivery Responsibilities",
      "For at least one activity, record an owner and timeline. Confirm resources and commitments rather than assuming support.",
    );
  if (!f(8, "Connection to logic model"))
    add(
      "evaluation-link",
      8,
      "Link Evaluation To Outcomes",
      "Explain which logic model output or outcome each measure addresses.",
    );
  const indicators = p.stages[8].rows.filter((r) =>
    Object.values(r).some((v) => v.trim()),
  );
  if (!indicators.length)
    add(
      "measures",
      8,
      "Choose A Measure",
      "Add a performance indicator with a method, measurement timeline, and corresponding logic model outcome.",
    );
  else if (
    indicators.some(
      (r) =>
        !r["Performance indicator"]?.trim() ||
        !r["Data collection method"]?.trim() ||
        !r["Measurement timeline"]?.trim() ||
        !r["Logic model outcome"]?.trim(),
    )
  )
    add(
      "measure-details",
      8,
      "Finish The Measurement Plan",
      "One or more indicators lack a measure, method, timing, or linked outcome. Fill the gaps so someone can carry out the evaluation.",
    );
  return checks;
}

const dependents: number[][] = [
  [1, 3, 5, 6, 7, 8],
  [3, 5, 6, 7, 8],
  [5, 6, 8],
  [5, 6, 8],
  [5, 7],
  [6, 7, 8],
  [7, 8],
  [8],
  [],
];
export function markDependentStagesForReview(
  before: Project,
  after: Project,
): Project {
  const next = structuredClone(after);
  before.stages.forEach((old, index) => {
    const fields = (s: typeof old) =>
      Object.fromEntries(
        Object.entries(s.fields).filter(
          ([key]) => !key.startsWith("Evidence search "),
        ),
      );
    const changed =
      JSON.stringify(fields(old)) !==
        JSON.stringify(fields(after.stages[index])) ||
      JSON.stringify(old.rows) !== JSON.stringify(after.stages[index].rows) ||
      old.output !== after.stages[index].output;
    if (changed) {
      next.stages[index].reviewed = false;
      for (const dependent of dependents[index])
        next.stages[dependent].reviewed = false;
    }
  });
  return next;
}
