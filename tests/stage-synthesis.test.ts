import assert from "node:assert/strict";
import test from "node:test";
import { newProject, parseProjects, stages } from "../lib/model";
import { encodeBackup, decodeBackup } from "../lib/program-backup";
import { synthesizeStage, syncStageSyntheses } from "../lib/stage-synthesis";

test("each synthesis includes every recorded field and table cell across all nine stages", () => {
  const p = newProject("Complete choices");
  p.stages.forEach((stage, index) => {
    stage.fields = Object.fromEntries(
      stages[index].fields.map((field, n) => [
        field,
        `Stage${index + 1}-answer${n + 1}`,
      ]),
    );
    if (stages[index].columns)
      stage.rows = [
        Object.fromEntries(
          stages[index].columns!.map((field, n) => [
            field,
            `Stage${index + 1}-cell${n + 1}`,
          ]),
        ),
      ];
    stage.fields["My additional decision"] = `Custom${index + 1}`;
  });
  p.stages.forEach((stage, index) => {
    const text = synthesizeStage(p, index);
    for (const value of [
      ...Object.values(stage.fields),
      ...stage.rows.flatMap((row) => Object.values(row)),
    ])
      assert.ok(text.includes(value), `Stage ${index + 1} omitted ${value}`);
  });
});
test("new stage answers generate a synthesis and automatic versions follow later edits", () => {
  const original = newProject("New");
  let edited = structuredClone(original);
  edited.stages[0].fields["Target population"] = "Commuter students";
  edited = syncStageSyntheses(original, edited);
  assert.match(edited.stages[0].output, /Commuter students/);
  assert.equal(edited.stages[0].outputMode, "automatic");
  assert.equal(original.stages[0].output, "");
  const next = structuredClone(edited);
  next.stages[0].fields["Public health issue"] = "Physical inactivity";
  const refreshed = syncStageSyntheses(edited, next);
  assert.match(refreshed.stages[0].output, /Physical inactivity/);
  assert.equal(refreshed.stages[0].outputMode, "automatic");
});
test("manual edits and legacy written outputs are never overwritten by changed answers", () => {
  for (const mode of [undefined, "manual"] as const) {
    const p = newProject("Keep writing");
    p.stages[0].output = "My carefully edited synthesis";
    if (mode) p.stages[0].outputMode = mode;
    const next = structuredClone(p);
    next.stages[0].fields["Target population"] = "Different population";
    assert.equal(
      syncStageSyntheses(p, next).stages[0].output,
      "My carefully edited synthesis",
    );
  }
});
test("downstream automatic summaries use current upstream context while manual versions remain", () => {
  const p = newProject("Context");
  p.stages[0].fields["Target population"] = "Original group";
  p.stages[5].fields["Proposed activities"] = "Peer support";
  p.stages[5].outputMode = "automatic";
  p.stages[5].output = synthesizeStage(p, 5);
  p.stages[7].output = "My implementation narrative";
  p.stages[7].outputMode = "manual";
  const next = structuredClone(p);
  next.stages[0].fields["Target population"] = "Revised group";
  const updated = syncStageSyntheses(p, next);
  assert.match(updated.stages[5].output, /Revised group/);
  assert.equal(updated.stages[7].output, p.stages[7].output);
});
test("search preferences and navigation do not generate or rewrite stage syntheses", () => {
  const p = newProject("Metadata");
  const next = structuredClone(p);
  next.stage = 2;
  next.stages[2].fields["Evidence search topic"] = "private search preference";
  const result = syncStageSyntheses(p, next);
  assert.ok(result.stages.every((stage) => stage.output === ""));
  assert.equal(synthesizeStage(next, 2), "");
});
test("clearing automatic answers removes the generated text without filling other stages", () => {
  const before = newProject("Clear");
  before.stages[0].fields["Target population"] = "Students";
  before.stages[0].outputMode = "automatic";
  before.stages[0].output = synthesizeStage(before, 0);
  const next = structuredClone(before);
  next.stages[0].fields["Target population"] = "";
  const cleared = syncStageSyntheses(before, next);
  assert.equal(cleared.stages[0].output, "");
  assert.equal(cleared.stages[1].output, "");
});
test("legacy saves and automatic/manual metadata remain compatible through saves and backups", () => {
  const legacy = newProject("Legacy");
  assert.deepEqual(parseProjects(JSON.stringify([legacy])), [legacy]);
  legacy.stages[0].outputMode = "automatic";
  legacy.stages[0].fields["Target population"] = "Students";
  legacy.stages[0].output = synthesizeStage(legacy, 0);
  legacy.stages[8].outputMode = "manual";
  assert.deepEqual(decodeBackup(encodeBackup([legacy])), [legacy]);
  assert.throws(() =>
    parseProjects(
      JSON.stringify([
        {
          ...legacy,
          stages: legacy.stages.map((stage) => ({
            ...stage,
            outputMode: "unsupported",
          })),
        },
      ]),
    ),
  );
});
