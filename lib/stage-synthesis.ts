import { stages, type Project, type Stage } from "./model";
const planningFields = (stage: Stage) =>
  Object.entries(stage.fields).filter(
    ([key]) => !key.startsWith("Evidence search "),
  );
export function hasStageAnswers(stage: Stage): boolean {
  return (
    planningFields(stage).some(([, value]) => value.trim()) ||
    stage.rows.some((row) => Object.values(row).some((value) => value.trim()))
  );
}
const compact = (value: string) => value.trim().replace(/\r?\n+/g, "; ");
export function synthesizeStage(project: Project, index: number): string {
  const stage = project.stages[index];
  if (!stage || !hasStageAnswers(stage)) return "";
  const get = (i: number, key: string) =>
    compact(project.stages[i].fields[key] || "") || "[Not yet provided]";
  const own = (key: string) => get(index, key);
  const population = get(0, "Target population");
  const activities = get(5, "Proposed activities");
  const rows = stage.rows
    .map(
      (row, i) =>
        `Entry ${i + 1}\n${Object.entries(row)
          .map(
            ([label, value]) =>
              `${label}: ${compact(value) || "[Not yet provided]"}`,
          )
          .join("\n")}`,
    )
    .join("\n\n");
  const narratives = [
    `This program addresses ${own("Public health issue")} for ${population} in ${own("Geographic setting")}. Its priority behavior or outcome is ${own("Priority behavior or outcome")}.\n\nProposed program goal: ${own("Preliminary program goal")}.`,
    `For ${population}, the identified behavioral determinants are ${own("Behavioral determinants")}. Environmental and structural barriers are ${own("Environmental and structural barriers")}.\n\nCommunity resources: ${own("Community resources")}. Health disparities to consider: ${own("Health disparities")}.\n\nInformation still to investigate: ${own("Missing information and research questions")}.`,
    `The evidence entries below inform planning for ${get(0, "Public health issue")} among ${population}. They preserve the findings, limitations, and relevance you recorded. They do not establish agreement between studies or intervention effectiveness.\n\n${rows || "No sources recorded."}`,
    `${own("Selected theory")} is the selected lens for understanding the program's determinants.\n\nThe proposed determinant → construct → activity connection is: ${own("Determinant → construct → activity mapping")}.\n\nWhy this theory fits, and its limitations: ${own("Why this theory fits; limitations")}.`,
    `The following stakeholder plan records proposed roles, interests, influence, and engagement for the program serving ${population}. These entries do not confirm endorsement or commitments.\n\n${rows || "No stakeholders recorded."}`,
    `The proposed activities for ${population} are ${own("Proposed activities")}. They address ${own("Determinants addressed")} through ${get(3, "Selected theory")} and these constructs: ${own("Theory constructs")}.\n\nEvidence status: ${own("Evidence status")}. Recorded support: ${own("Support from supplied sources")}.\n\nImplementation challenges: ${own("Implementation challenges")}. Population adaptations: ${own("Population adaptations")}.`,
    `The proposed change pathway connects the following resources, delivery, and outcomes:\n\nInputs: ${own("Inputs")}\n→ Activities: ${own("Activities")}\n→ Outputs: ${own("Outputs")}\n→ Short-term outcomes: ${own("Short-term outcomes")}\n→ Intermediate outcomes: ${own("Intermediate outcomes")}\n→ Long-term outcomes: ${own("Long-term outcomes")}\n\nAssumptions to check: ${own("Assumptions")}. External factors: ${own("External factors")}. These links describe the proposed pathway, not observed effects.`,
    `Implementation will organize ${activities} for ${population}.\n\nRecruitment strategy: ${own("Recruitment strategy")}. Implementation barriers: ${own("Implementation barriers")}.\n\nDelivery responsibilities, timing, resources, and budget:\n${rows || "No delivery activities recorded."}`,
    `Evaluation will examine the program using these objectives: ${own("SMART objectives")}.\n\nProcess questions: ${own("Process evaluation questions")}. Outcome questions: ${own("Outcome evaluation questions")}. Connection to the logic model: ${own("Connection to logic model")}.\n\nMeasures, methods, timing, and linked outcomes:\n${rows || "No indicators recorded."}`,
  ];
  const extras = planningFields(stage)
    .filter(([key]) => !stages[index].fields.includes(key))
    .map(([key, value]) => `${key}: ${compact(value) || "[Not yet provided]"}`)
    .join("\n");
  return (
    narratives[index] +
    (extras ? `\n\nAdditional recorded decisions:\n${extras}` : "") +
    "\n\nSynthesis of your recorded decisions. Review missing information and supporting evidence before use."
  );
}
function answersSignature(project: Project) {
  return JSON.stringify(
    project.stages.map((stage) => ({
      fields: planningFields(stage),
      rows: stage.rows,
    })),
  );
}
/** Keep automatic summaries current; legacy and user-edited outputs are protected. */
export function syncStageSyntheses(before: Project, after: Project): Project {
  if (answersSignature(before) === answersSignature(after)) return after;
  const next = structuredClone(after);
  next.stages.forEach((stage, index) => {
    if (
      stage.outputMode === "manual" ||
      (stage.outputMode === undefined && stage.output.trim())
    )
      return;
    const output = synthesizeStage(next, index);
    if (output || stage.outputMode === "automatic") {
      stage.output = output;
      stage.outputMode = "automatic";
    }
  });
  return next;
}
