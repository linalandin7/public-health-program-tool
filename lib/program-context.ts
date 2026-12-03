import {
  parseProjects,
  stages,
  STORAGE_KEY,
  type Project,
  type Stage,
} from "./model";

// Derived view only: schemaVersion versions this interface, not saved programs.
export const programSectionIds = [
  "problem",
  "needs",
  "evidence",
  "theory",
  "stakeholders",
  "intervention",
  "logicModel",
  "implementation",
  "evaluation",
] as const;
export type ProgramSectionId = (typeof programSectionIds)[number];
export type ProgramGap = {
  stage: number;
  section: ProgramSectionId;
  kind: "missing" | "unspecified";
  location: "field" | "row" | "table" | "output";
  label: string;
  field?: string;
  row?: number;
};
export type ProgramSection = Stage & {
  id: ProgramSectionId;
  index: number;
  title: string;
};
export class ProgramAccessError extends Error {
  constructor(
    public code: "not-found" | "ambiguous-id" | "invalid-program",
    message: string,
  ) {
    super(message);
    this.name = "ProgramAccessError";
  }
}
function mapped<const T extends Record<string, string>>(
  stage: Stage,
  keys: T,
): { [K in keyof T]: string } {
  return Object.fromEntries(
    Object.entries(keys).map(([key, label]) => [
      key,
      stage.fields[label] ?? "",
    ]),
  ) as { [K in keyof T]: string };
}
export function isUnspecifiedPlanValue(value: string): boolean {
  return /^(not yet known|unknown|tbd|to be determined|not entered|not drafted|not yet decided)[.!?]*$/i.test(
    value.trim(),
  );
}
function identifyGaps(sections: ProgramSection[]): ProgramGap[] {
  const gaps: ProgramGap[] = [];
  for (const section of sections) {
    const config = stages[section.index];
    const inspect = (
      value: string | undefined,
      details: Omit<ProgramGap, "stage" | "section" | "kind">,
    ) => {
      const kind = !value?.trim()
        ? "missing"
        : isUnspecifiedPlanValue(value)
          ? "unspecified"
          : null;
      if (kind)
        gaps.push({
          stage: section.index,
          section: section.id,
          kind,
          ...details,
        });
    };
    for (const field of config.fields)
      inspect(section.fields[field], {
        location: "field",
        field,
        label: field,
      });
    if (config.columns) {
      if (!section.rows.length)
        gaps.push({
          stage: section.index,
          section: section.id,
          kind: "missing",
          location: "table",
          label: "No table entries recorded",
        });
      section.rows.forEach((row, index) => {
        for (const field of config.columns!)
          inspect(row[field], {
            location: "row",
            row: index,
            field,
            label: `Entry ${index + 1}: ${field}`,
          });
      });
    }
    inspect(section.output, { location: "output", label: config.output });
  }
  return gaps;
}

/** Select by identity, never by display name, position, or the last opened plan. */
export function getProgramPlan(
  programs: readonly Project[],
  programId: string,
) {
  const matches = programs.filter((program) => program.id === programId);
  if (!programId.trim() || matches.length === 0)
    throw new ProgramAccessError(
      "not-found",
      "This program is no longer available. Return to Planning Guide and select it again.",
    );
  if (matches.length !== 1)
    throw new ProgramAccessError(
      "ambiguous-id",
      "More than one saved program has this identity. The plan was not selected to avoid mixing their information.",
    );
  let project: Project;
  try {
    project = parseProjects(JSON.stringify([matches[0]]))[0];
  } catch {
    throw new ProgramAccessError(
      "invalid-program",
      "This program could not be read in the supported nine-stage format. Its saved data has not been changed.",
    );
  }
  const sections = project.stages.map((stage, index): ProgramSection => ({
    ...stage,
    id: programSectionIds[index],
    index,
    title: stages[index].title,
  }));
  const [
    problem,
    needs,
    evidence,
    theory,
    stakeholders,
    intervention,
    logicModel,
    implementation,
    evaluation,
  ] = sections;
  return {
    schemaVersion: 1 as const,
    program: {
      id: project.id,
      name: project.name,
      updated: project.updated,
      example: project.example,
      currentStage: project.stage,
    },
    sections,
    context: {
      problem: mapped(problem, {
        healthIssue: "Public health issue",
        targetPopulation: "Target population",
        setting: "Geographic setting",
        priorityOutcome: "Priority behavior or outcome",
        programGoal: "Preliminary program goal",
      }),
      needs: mapped(needs, {
        determinants: "Behavioral determinants",
        structuralBarriers: "Environmental and structural barriers",
        resources: "Community resources",
        disparities: "Health disparities",
        researchQuestions: "Missing information and research questions",
      }),
      evidence: { sources: evidence.rows, synthesis: evidence.output },
      theory: mapped(theory, {
        selectedTheory: "Selected theory",
        mechanismMapping: "Determinant → construct → activity mapping",
        fitAndLimitations: "Why this theory fits; limitations",
      }),
      stakeholders: {
        entries: stakeholders.rows,
        summary: stakeholders.output,
      },
      intervention: mapped(intervention, {
        activities: "Proposed activities",
        determinants: "Determinants addressed",
        constructs: "Theory constructs",
        sourceSupport: "Support from supplied sources",
        evidenceStatus: "Evidence status",
        challenges: "Implementation challenges",
        adaptations: "Population adaptations",
      }),
      logicModel: mapped(logicModel, {
        inputs: "Inputs",
        activities: "Activities",
        outputs: "Outputs",
        shortTermOutcomes: "Short-term outcomes",
        intermediateOutcomes: "Intermediate outcomes",
        longTermOutcomes: "Long-term outcomes",
        assumptions: "Assumptions",
        externalFactors: "External factors",
      }),
      implementation: {
        ...mapped(implementation, {
          recruitment: "Recruitment strategy",
          barriers: "Implementation barriers",
        }),
        activities: implementation.rows,
        summary: implementation.output,
      },
      evaluation: {
        ...mapped(evaluation, {
          objectives: "SMART objectives",
          processQuestions: "Process evaluation questions",
          outcomeQuestions: "Outcome evaluation questions",
          logicModelConnection: "Connection to logic model",
        }),
        indicators: evaluation.rows,
        rationale: evaluation.output,
      },
    },
    gaps: identifyGaps(sections),
    unreviewedSections: sections
      .filter((section) => !section.reviewed)
      .map((section) => section.id),
  };
}
export type ProgramPlan = ReturnType<typeof getProgramPlan>;

/** Read saved data only. Use getProgramPlan(currentPrograms,id) for current edits. */
export function readStoredProgramPlan(
  storage: Pick<Storage, "getItem">,
  programId: string,
): ProgramPlan {
  const raw = storage.getItem(STORAGE_KEY);
  return getProgramPlan(parseProjects(raw ?? "[]"), programId);
}
