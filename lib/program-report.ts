import { missing, stages, type Project } from "./model";
export const logicColumns = [
  "Inputs",
  "Activities",
  "Outputs",
  "Short-term outcomes",
  "Intermediate outcomes",
  "Long-term outcomes",
];
export function programSummary(project: Project) {
  const get = (i: number, key: string) =>
    project.stages[i].fields[key]?.trim() || "Not entered";
  return [
    { label: "Health Priority", value: get(0, "Public health issue") },
    {
      label: "Population & Setting",
      value: [get(0, "Target population"), get(0, "Geographic setting")].join(
        " · ",
      ),
    },
    { label: "Program Goal", value: get(0, "Preliminary program goal") },
    {
      label: "Determinants & Barriers",
      value: [
        get(1, "Behavioral determinants"),
        get(1, "Environmental and structural barriers"),
      ].join("\n"),
    },
    {
      label: "Theory & Mechanism",
      value: [
        get(3, "Selected theory"),
        get(3, "Determinant → construct → activity mapping"),
      ].join("\n"),
    },
    { label: "Activities", value: get(5, "Proposed activities") },
    {
      label: "Intended Outcomes",
      value: [
        get(6, "Short-term outcomes"),
        get(6, "Intermediate outcomes"),
      ].join("\n"),
    },
    { label: "Evaluation", value: get(8, "Connection to logic model") },
  ];
}
export function reportReadiness(project: Project) {
  return project.stages.map((stage, index) => ({
    stage: index,
    title: stages[index].title,
    reviewed: stage.reviewed,
    gaps: missing(stage, index),
  }));
}
export function safeSourceUrl(raw: string): string | null {
  const value = raw.trim();
  const candidate = /^10\.\d{4,9}\/\S+$/i.test(value)
    ? `https://doi.org/${value}`
    : value;
  try {
    const parsed = new URL(candidate);
    return ["https:", "http:"].includes(parsed.protocol) &&
      !parsed.username &&
      !parsed.password
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}
