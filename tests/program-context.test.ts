import assert from "node:assert/strict";
import test from "node:test";
import {
  newProject,
  parseProjects,
  stages,
  STORAGE_KEY,
  type Project,
} from "../lib/model";
import {
  getProgramPlan,
  readStoredProgramPlan,
  ProgramAccessError,
  isUnspecifiedPlanValue,
} from "../lib/program-context";
import {
  writePrograms,
  decodeBackup,
  encodeBackup,
  importAsCopies,
} from "../lib/program-backup";
function filled(name: string): Project {
  const p = newProject(name);
  p.stages.forEach((stage, i) => {
    stage.fields = Object.fromEntries(
      stages[i].fields.map((key) => [key, `${name} stage ${i + 1}: ${key}`]),
    );
    if (stages[i].columns)
      stage.rows = [
        Object.fromEntries(
          stages[i].columns!.map((key) => [
            key,
            `${name} row ${i + 1}: ${key}`,
          ]),
        ),
      ];
    stage.output = `${name} synthesis ${i + 1}`;
    stage.reviewed = true;
  });
  return p;
}
function storage() {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

test("all nine stages and custom legacy entries are preserved without migration or mutation", () => {
  const original = filled("Existing");
  original.stages[2].fields["Evidence search topic"] = "Search-only metadata";
  original.stages[2].rows[0]["Custom appraisal note"] = "Keep my note";
  original.stages[6].fields["Custom planning note"] = "Keep this too";
  const oldSave = JSON.stringify([original]);
  const legacy = parseProjects(oldSave);
  const plan = getProgramPlan(legacy, original.id);
  assert.equal(plan.schemaVersion, 1);
  assert.equal(plan.sections.length, 9);
  assert.deepEqual(plan.program, {
    id: original.id,
    name: original.name,
    updated: original.updated,
    example: false,
    currentStage: 0,
  });
  plan.sections.forEach((section, i) => {
    assert.deepEqual(section.fields, original.stages[i].fields);
    assert.deepEqual(section.rows, original.stages[i].rows);
    assert.equal(section.output, original.stages[i].output);
    assert.equal(section.reviewed, true);
  });
  assert.equal(
    plan.context.problem.targetPopulation,
    original.stages[0].fields["Target population"],
  );
  assert.equal(
    plan.context.needs.determinants,
    original.stages[1].fields["Behavioral determinants"],
  );
  assert.deepEqual(plan.context.evidence.sources, original.stages[2].rows);
  assert.equal(
    plan.context.theory.mechanismMapping,
    original.stages[3].fields["Determinant → construct → activity mapping"],
  );
  assert.deepEqual(plan.context.stakeholders.entries, original.stages[4].rows);
  assert.equal(
    plan.context.intervention.activities,
    original.stages[5].fields["Proposed activities"],
  );
  assert.equal(
    plan.context.logicModel.assumptions,
    original.stages[6].fields.Assumptions,
  );
  assert.deepEqual(
    plan.context.implementation.activities,
    original.stages[7].rows,
  );
  assert.equal(
    plan.context.evaluation.objectives,
    original.stages[8].fields["SMART objectives"],
  );
  assert.deepEqual(plan.context.evaluation.indicators, original.stages[8].rows);
  assert.deepEqual(plan.gaps, []);
  assert.deepEqual(plan.unreviewedSections, []);
  assert.equal(JSON.stringify(legacy), oldSave);
});

test("two same-name programs remain separate through create edit save reopen and retrieval", () => {
  const saved = storage();
  const a = filled("Shared Name"),
    b = newProject("Shared Name");
  a.stages[0].fields["Target population"] = "Population A";
  b.stages[0].fields["Target population"] = "Population B";
  b.stages[8].fields["SMART objectives"] = "Objective B";
  writePrograms(saved, STORAGE_KEY, [a, b]);
  let reopened = parseProjects(saved.getItem(STORAGE_KEY)!);
  reopened[1].stages[0].fields["Target population"] = "Edited Population B";
  writePrograms(saved, STORAGE_KEY, reopened);
  assert.equal(
    readStoredProgramPlan(saved, a.id).context.problem.targetPopulation,
    "Population A",
  );
  assert.equal(
    readStoredProgramPlan(saved, b.id).context.problem.targetPopulation,
    "Edited Population B",
  );
  assert.equal(
    readStoredProgramPlan(saved, b.id).context.evaluation.objectives,
    "Objective B",
  );
  assert.equal(
    readStoredProgramPlan(saved, a.id).context.evaluation.objectives,
    a.stages[8].fields["SMART objectives"],
  );
});

test("snapshots cannot mutate the program and a fresh retrieval sees current edits", () => {
  const p = filled("Source"),
    saved = storage();
  writePrograms(saved, STORAGE_KEY, [p]);
  const before = JSON.stringify(p);
  const snapshot = getProgramPlan([p], p.id);
  snapshot.sections[0].fields["Target population"] = "Changed snapshot";
  snapshot.context.evidence.sources[0].Limitations = "Changed snapshot";
  assert.equal(JSON.stringify(p), before);
  p.stages[5].fields["Proposed activities"] = "Latest in-memory edit";
  assert.equal(
    getProgramPlan([p], p.id).context.intervention.activities,
    "Latest in-memory edit",
  );
  assert.notEqual(
    readStoredProgramPlan(saved, p.id).context.intervention.activities,
    "Latest in-memory edit",
  );
});

test("missing and ambiguous IDs fail closed instead of selecting another program", () => {
  const a = filled("A");
  const duplicate = structuredClone(a);
  duplicate.name = "B";
  for (const [programs, id, code] of [
    [[a], "missing", "not-found"],
    [[a], "", "not-found"],
    [[a, duplicate], a.id, "ambiguous-id"],
  ] as const)
    assert.throws(
      () => getProgramPlan(programs, id),
      (error) => error instanceof ProgramAccessError && error.code === code,
    );
  const malformed = { ...a, stages: [] } as Project;
  assert.throws(
    () => getProgramPlan([malformed], a.id),
    (error) =>
      error instanceof ProgramAccessError && error.code === "invalid-program",
  );
});

test("missing values and explicit unknowns retain exact stage, row and field locations", () => {
  const p = filled("Draft");
  delete p.stages[0].fields["Target population"];
  p.stages[7].rows.push({
    "Program activity": "Follow up",
    Timeline: "Not yet known",
  });
  p.stages[8].output = "TBD";
  p.stages[3].reviewed = false;
  const plan = getProgramPlan([p], p.id);
  assert.ok(
    plan.gaps.some(
      (g) =>
        g.section === "problem" &&
        g.field === "Target population" &&
        g.kind === "missing",
    ),
  );
  assert.ok(
    plan.gaps.some(
      (g) =>
        g.section === "implementation" &&
        g.row === 1 &&
        g.field === "Timeline" &&
        g.kind === "unspecified",
    ),
  );
  assert.ok(
    plan.gaps.some(
      (g) =>
        g.section === "implementation" &&
        g.row === 1 &&
        g.field === "Resources" &&
        g.kind === "missing",
    ),
  );
  assert.ok(
    plan.gaps.some(
      (g) =>
        g.section === "evaluation" &&
        g.location === "output" &&
        g.kind === "unspecified",
    ),
  );
  assert.deepEqual(plan.unreviewedSections, ["theory"]);
  assert.equal(plan.context.problem.targetPopulation, "");
  assert.equal(
    plan.context.implementation.activities[1].Timeline,
    "Not yet known",
  );
  assert.equal(isUnspecifiedPlanValue(" Unknown. "), true);
  assert.equal(
    isUnspecifiedPlanValue("We will investigate unknown barriers"),
    false,
  );
  assert.equal(isUnspecifiedPlanValue("Not applicable"), false);
});

test("new empty programs report gaps without generating planning answers", () => {
  const p = newProject("New");
  const plan = getProgramPlan([p], p.id);
  assert.equal(new Set(plan.gaps.map((g) => g.stage)).size, 9);
  assert.equal(plan.context.problem.healthIssue, "");
  assert.equal(plan.context.evaluation.objectives, "");
  assert.deepEqual(plan.context.evidence.sources, []);
  assert.ok(
    plan.gaps.some(
      (g) => g.section === "stakeholders" && g.location === "table",
    ),
  );
  assert.equal(plan.unreviewedSections.length, 9);
});

test("retrieving old saves never writes and invalid saved data stays intact", () => {
  const p = filled("Saved");
  let raw = JSON.stringify([p]);
  const reader = {
    getItem: (key: string) => {
      assert.equal(key, STORAGE_KEY);
      return raw;
    },
  };
  readStoredProgramPlan(reader, p.id);
  assert.equal(raw, JSON.stringify([p]));
  raw = "{unreadable";
  assert.throws(() => readStoredProgramPlan(reader, p.id));
  assert.equal(raw, "{unreadable");
});

test("restored copies keep their own identity and all program information", () => {
  const a = filled("Existing");
  const incoming = decodeBackup(encodeBackup([a]));
  const restored = importAsCopies([a], incoming, () => "restored-unique-id");
  restored[0].stages[0].fields["Public health issue"] = "Restored issue";
  const oldPlan = getProgramPlan(restored, a.id);
  const copyPlan = getProgramPlan(restored, "restored-unique-id");
  assert.notEqual(oldPlan.program.id, copyPlan.program.id);
  assert.notEqual(
    oldPlan.context.problem.healthIssue,
    copyPlan.context.problem.healthIssue,
  );
  assert.equal(copyPlan.sections[8].output, a.stages[8].output);
});
