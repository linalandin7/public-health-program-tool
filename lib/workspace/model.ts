import { parseProjects, STORAGE_KEY, type Project } from "../model";
import { validConstructs } from "./theories";
import { decodeBackup } from "../program-backup";
export type Phase = "plan" | "implement" | "evaluate";
export type Entry = { id: string; title: string; [key: string]: string };
export type Program = {
  schemaVersion: 2;
  id: string;
  name: string;
  updated: string;
  phases: Phase[];
  completed: number[];
  focus: { issue: string; population: string; setting: string };
  evidence: Entry[];
  resources: Entry[];
  barriers: Entry[];
  design: {
    goal: string;
    theory: string;
    constructs: string[];
    objectives: Entry[];
    strategies: Entry[];
    activities: Entry[];
    pathways: Entry[];
    start: string;
    end: string;
    duration: string;
    budget: string;
    funding: string;
    confirmed: string;
    costs: string;
  };
  team: Entry[];
  tasks: Entry[];
  outputs: Entry[];
  fidelity: Entry[];
  issues: Entry[];
  evaluation: {
    implementation: Entry[];
    health: Entry[];
    interpretation: string;
    limitations: string;
    lessons: string;
    recommendations: string;
  };
  notes: Record<string, string>;
  legacy?: Project;
};
export const KEY = "pie.programs.v2";
export const DELETED_KEY = KEY + ":deleted-ids";
export function deletedProgramIds(store: Store): string[] {
  const raw = store.getItem(DELETED_KEY);
  if (!raw) return [];
  const ids: unknown = JSON.parse(raw);
  if (
    !Array.isArray(ids) ||
    !ids.every((id) => typeof id === "string" && id.trim())
  )
    throw Error(
      "Deleted-program records could not be read safely. Existing data has been preserved.",
    );
  return [...new Set(ids)];
}
export const steps = [
  { id: 1, phase: "plan", title: "Define the Problem and Population" },
  { id: 2, phase: "plan", title: "Review the Evidence" },
  { id: 3, phase: "plan", title: "Identify Strengths and Resources" },
  { id: 4, phase: "plan", title: "Identify Challenges and Barriers" },
  { id: 5, phase: "implement", title: "Intervention Design" },
  { id: 6, phase: "implement", title: "Implementation and Program Management" },
  { id: 7, phase: "evaluate", title: "Evaluation" },
] as const;
export const uid = () => crypto.randomUUID();
export function entry(title = "", extra: Record<string, string> = {}): Entry {
  return { id: uid(), title, ...extra };
}
export function createProgram(name: string, phase: Phase = "plan"): Program {
  return {
    schemaVersion: 2,
    id: uid(),
    name: name.trim() || "Untitled program",
    updated: new Date().toISOString(),
    phases: [phase],
    completed: [],
    focus: { issue: "", population: "", setting: "" },
    evidence: [],
    resources: [],
    barriers: [],
    design: {
      goal: "",
      theory: "",
      constructs: [],
      objectives: [],
      strategies: [],
      activities: [],
      pathways: [],
      start: "",
      end: "",
      duration: "",
      budget: "",
      funding: "",
      confirmed: "",
      costs: "",
    },
    team: [],
    tasks: [],
    outputs: [],
    fidelity: [],
    issues: [],
    evaluation: {
      implementation: [],
      health: [],
      interpretation: "",
      limitations: "",
      lessons: "",
      recommendations: "",
    },
    notes: {},
  };
}
const text = (p: Project, i: number, key: string) =>
  p.stages[i].fields[key] || "";
const lines = (raw: string) =>
  raw
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
export function enterPhase(p: Program, phase: Phase): Program {
  return { ...p, phases: [...new Set([...p.phases, phase])] };
}
export function migrateLegacy(old: Project): Program {
  const p = createProgram(old.name);
  p.id = old.id;
  p.updated = old.updated;
  p.legacy = structuredClone(old);
  p.focus = {
    issue: text(old, 0, "Public health issue"),
    population: text(old, 0, "Target population"),
    setting: text(old, 0, "Geographic setting"),
  };
  p.phases = [
    "plan",
    ...(old.stages
      .slice(3, 8)
      .some(
        (s) =>
          s.output || s.rows.length || Object.values(s.fields).some(Boolean),
      )
      ? ["implement" as const]
      : []),
    ...(old.stages[8].output ||
    old.stages[8].rows.length ||
    Object.values(old.stages[8].fields).some(Boolean)
      ? ["evaluate" as const]
      : []),
  ];
  p.design.goal = text(old, 0, "Preliminary program goal");
  p.design.theory = text(old, 3, "Selected theory");
  p.design.objectives = lines(text(old, 8, "SMART objectives")).map((title) =>
    entry(title),
  );
  p.design.activities = lines(text(old, 5, "Proposed activities")).map(
    (title) => entry(title),
  );
  p.resources = lines(text(old, 1, "Community resources")).map((title) =>
    entry(title, { status: "Potential", priority: "", notes: "" }),
  );
  for (const field of [
    "Behavioral determinants",
    "Environmental and structural barriers",
  ])
    p.barriers.push(
      ...lines(text(old, 1, field)).map((title) =>
        entry(title, {
          status: "Potential",
          category:
            field === "Behavioral determinants"
              ? "Individual factors"
              : "Social and structural determinants",
          priority: "",
          notes: "",
          evidenceId: "",
        }),
      ),
    );
  p.evidence = old.stages[2].rows.map((r) =>
    entry(r["APA citation"] || r["Article or report title"] || "", {
      url: r["URL or DOI"] || "",
      type: r["Study design"] || "",
      findings: r["Main findings"] || "",
      strengths: r.Strengths || "",
      limitations: r.Limitations || "",
      relevance: r.Relevance || "",
      implications: r["Implications for my program"] || "",
      legacyDetails: JSON.stringify(r),
    }),
  );
  p.tasks = old.stages[7].rows.map((r) =>
    entry(r["Program activity"] || "", {
      ownerId: "",
      due: "",
      status: "Not started",
      notes: [
        r.Timeline,
        r["Staffing / owner"],
        r.Resources,
        r["Budget category"],
      ]
        .filter(Boolean)
        .join("\n"),
    }),
  );
  p.evaluation.implementation = old.stages[8].rows.map((r) =>
    entry(r["Logic model outcome"] || "", {
      indicator: r["Performance indicator"] || "",
      target: "",
      actual: "",
      date: "",
      notes: [r["Data collection method"], r["Measurement timeline"]]
        .filter(Boolean)
        .join("\n"),
    }),
  );
  p.notes.legacyContext =
    "Original nine-step answers, including manual summaries and unmapped fields, are preserved in Previous program notes. No evidence, resources, or outcomes have been verified by migration.";
  return p;
}
const object = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === "object" && !Array.isArray(v);
function entries(v: unknown): boolean {
  return (
    Array.isArray(v) &&
    v.every(
      (r) =>
        object(r) &&
        typeof r.id === "string" &&
        !!r.id &&
        typeof r.title === "string" &&
        Object.values(r).every((x) => typeof x === "string"),
    ) &&
    new Set(v.map((r) => r.id)).size === v.length
  );
}
function strings(v: unknown, keys: string[]): boolean {
  return object(v) && keys.every((k) => typeof v[k] === "string");
}
export function parsePrograms(raw: string): Program[] {
  const programs: unknown = JSON.parse(raw);
  if (!Array.isArray(programs))
    throw Error("Unsupported program data. Existing work has not changed.");
  for (const p of programs) {
    if (
      !object(p) ||
      p.schemaVersion !== 2 ||
      !strings(p, ["id", "name", "updated"]) ||
      !p.id ||
      !Number.isFinite(Date.parse(p.updated as string)) ||
      !Array.isArray(p.phases) ||
      !p.phases.length ||
      !p.phases.every((x) => ["plan", "implement", "evaluate"].includes(x)) ||
      !Array.isArray(p.completed) ||
      !p.completed.every((x) => Number.isInteger(x) && x >= 1 && x <= 7) ||
      !strings(p.focus, ["issue", "population", "setting"]) ||
      !object(p.notes) ||
      !Object.values(p.notes).every((x) => typeof x === "string") ||
      ![
        "evidence",
        "resources",
        "barriers",
        "team",
        "tasks",
        "outputs",
        "fidelity",
        "issues",
      ].every((k) => entries(p[k])) ||
      !strings(p.design, [
        "goal",
        "theory",
        "start",
        "end",
        "duration",
        "budget",
        "funding",
        "confirmed",
        "costs",
      ]) ||
      !object(p.design) ||
      !Array.isArray(p.design.constructs) ||
      !p.design.constructs.every((x) => typeof x === "string") ||
      !["objectives", "strategies", "activities", "pathways"].every((k) =>
        entries((p.design as Record<string, unknown>)[k]),
      ) ||
      !strings(p.evaluation, [
        "interpretation",
        "limitations",
        "lessons",
        "recommendations",
      ]) ||
      !object(p.evaluation) ||
      !entries(p.evaluation.health) ||
      !entries(p.evaluation.implementation)
    )
      throw Error(
        "Saved program data could not be read safely. Existing data has been preserved.",
      );
    if (p.legacy) parseProjects(JSON.stringify([p.legacy]));
    for (const k of ["resources", "barriers"])
      if ((p[k] as Entry[]).filter((r) => r.priority === "yes").length > 3)
        throw Error(
          "A program contains more than three priority resources or barriers.",
        );
  }
  if (new Set(programs.map((p) => p.id)).size !== programs.length)
    throw Error("Duplicate program identities.");
  return programs as Program[];
}
export type Store = Pick<Storage, "getItem" | "setItem">;
export function loadPrograms(store: Store): Program[] {
  const saved = store.getItem(KEY);
  const current = saved ? parsePrograms(saved) : [];
  const original = store.getItem(STORAGE_KEY);
  const legacy = original ? parseProjects(original) : [];
  const deleted = new Set(deletedProgramIds(store));
  return [
    ...current,
    ...legacy
      .filter((p) => !deleted.has(p.id) && !current.some((x) => x.id === p.id))
      .map(migrateLegacy),
  ];
}
export function savePrograms(store: Store, programs: Program[]): string {
  const data = JSON.stringify(programs);
  parsePrograms(data);
  const old = store.getItem(KEY);
  if (old === data) return "";
  if (old) parsePrograms(old);
  store.setItem(KEY, data);
  try {
    if (old) {
      const key = KEY + ":recovery";
      const raw = store.getItem(key);
      const past = raw ? JSON.parse(raw) : [];
      const valid = Array.isArray(past) ? past : [];
      if (
        !valid[0] ||
        Date.now() - valid[0].time > 60000 ||
        JSON.parse(old).length > programs.length
      )
        store.setItem(
          key,
          JSON.stringify(
            [{ time: Date.now(), data: old }, ...valid].slice(0, 5),
          ),
        );
    }
  } catch {
    return "Your program is saved. Recovery copies are unavailable; download a backup.";
  }
  return "";
}
/** Remove one shared program from active storage. A marker prevents the preserved
 * legacy copy from being automatically imported again. Recovery files remain available. */
export function deleteProgram(store: Store, programs: Program[], id: string) {
  parsePrograms(JSON.stringify(programs));
  if (programs.filter((program) => program.id === id).length !== 1)
    throw Error("The program could not be identified. Nothing was deleted.");
  const saved = store.getItem(KEY);
  if (
    !saved ||
    JSON.stringify(parsePrograms(saved)) !== JSON.stringify(programs)
  )
    throw Error(
      "Saved work changed or has not finished saving. Reopen the program list before deleting.",
    );
  const next = programs.filter((program) => program.id !== id);
  const deleted = deletedProgramIds(store);
  // Write the marker first. If removing the primary record fails, the still-present
  // v2 record remains visible on reload; only automatic legacy re-import is blocked.
  store.setItem(DELETED_KEY, JSON.stringify([...new Set([...deleted, id])]));
  const warning = savePrograms(store, next);
  return { programs: next, warning };
}
export function encodePrograms(programs: Program[]) {
  parsePrograms(JSON.stringify(programs));
  return JSON.stringify(
    { format: "pie-playbook", version: 2, programs },
    null,
    2,
  );
}
export function decodePrograms(raw: string): Program[] {
  if (new TextEncoder().encode(raw).length > 10 * 1024 * 1024)
    throw Error("Choose a backup under 10 MB.");
  const data = JSON.parse(raw);
  if (data?.format === "pie-playbook" && data.version === 2)
    return parsePrograms(JSON.stringify(data.programs));
  return decodeBackup(raw).map(migrateLegacy);
}
export function restoreCopies(existing: Program[], incoming: Program[]) {
  return [
    ...incoming.map((p) => ({
      ...structuredClone(p),
      id: uid(),
      name: p.name + " (Restored Copy)",
      updated: new Date().toISOString(),
    })),
    ...existing,
  ];
}
export function focusStatement(p: Program) {
  const { issue, population, setting } = p.focus;
  return (
    [
      issue
        ? `My proposed program will address ${issue.replace(/\n/g, ", ")}`
        : "",
      population
        ? `${issue ? "among" : "Program population:"} ${population.replace(/\n/g, ", ")}`
        : "",
      setting
        ? `${issue || population ? "in" : "Program setting:"} ${setting}`
        : "",
    ]
      .filter(Boolean)
      .join(" ") + (issue || population || setting ? "." : "")
  );
}
export function numericChange(baseline: string, actual: string) {
  if (
    !baseline.trim() ||
    !actual.trim() ||
    !/^[-+]?\d*\.?\d+$/.test(baseline.trim()) ||
    !/^[-+]?\d*\.?\d+$/.test(actual.trim())
  )
    return null;
  const difference = Number(actual) - Number(baseline);
  return Number.isFinite(difference) ? Number(difference.toFixed(8)) : null;
}
export function missingLinks(p: Program) {
  const errors: string[] = [];
  const check = (value: string | undefined, list: Entry[], label: string) => {
    if (value && !list.some((r) => r.id === value)) errors.push(label);
  };
  p.tasks.forEach((r) => {
    check(r.ownerId, p.team, `Task “${r.title}”: team member unavailable`);
    check(
      r.activityId,
      p.design.activities,
      `Task “${r.title}”: activity unavailable`,
    );
  });
  p.issues.forEach((r) => {
    check(r.ownerId, p.team, `Issue “${r.title}”: team member unavailable`);
    check(r.barrierId, p.barriers, `Issue “${r.title}”: barrier unavailable`);
  });
  for (const r of [
    ...p.outputs,
    ...p.fidelity,
    ...p.evaluation.implementation,
    ...p.evaluation.health,
  ]) {
    for (const [key, list] of [
      ["activityId", p.design.activities],
      ["resourceId", p.resources],
      ["objectiveId", p.design.objectives],
      ["taskId", p.tasks],
      ["outputId", p.outputs],
    ] as const)
      check(
        r[key],
        list,
        `Record “${r.title || r.indicator || "Untitled"}”: ${key} needs review`,
      );
    if (
      r.construct &&
      !validConstructs(p.design.theory, p.design.constructs).includes(
        r.construct,
      )
    )
      errors.push(`Record “${r.title || "Untitled"}”: construct needs review`);
  }
  p.barriers.forEach((r) =>
    check(
      r.evidenceId,
      p.evidence,
      `Barrier “${r.title}”: evidence unavailable`,
    ),
  );
  for (const r of p.design.pathways) {
    for (const [key, list] of [
      ["barrierId", p.barriers],
      ["strategyId", p.design.strategies],
      ["activityId", p.design.activities],
      ["objectiveId", p.design.objectives],
      ["resourceId", p.resources],
    ] as const)
      check(r[key], list, `Pathway: ${key} needs review`);
    if (
      r.construct &&
      !validConstructs(p.design.theory, p.design.constructs).includes(
        r.construct,
      )
    )
      errors.push("Pathway: construct is no longer selected");
  }
  return [...new Set(errors)];
}
