import assert from "node:assert/strict";
import test from "node:test";
import {
  addAnswer,
  answerItems,
  getPreset,
  matchingOptions,
  stagePresets,
} from "../lib/presets";
import { newProject, parseProjects, exportMarkdown } from "../lib/model";

test("local suggestions filter case-insensitively and exclude selected answers", () => {
  const options = [
    "Reach",
    "Attendance",
    "Retention",
    "Participant Experience",
  ];
  assert.deepEqual(matchingOptions(options, "Reach", "ATT"), ["Attendance"]);
  assert.deepEqual(matchingOptions(options, "Attendance", "att"), []);
  assert.deepEqual(matchingOptions(options, "", "part exp"), [
    "Participant Experience",
  ]);
});

test("adding and removing tags preserves prose, allows custom answers, and avoids duplicates", () => {
  const legacy = "Community priorities, including access, need local review.";
  assert.deepEqual(answerItems(legacy), [legacy]);
  const combined = addAnswer(legacy, "A custom approach");
  assert.equal(combined, legacy + "\nA custom approach");
  assert.equal(addAnswer(combined, "a custom approach"), combined);
  assert.equal(addAnswer(legacy, "   "), legacy);
  assert.equal(addAnswer("High", "Low", false), "Low");
  assert.deepEqual(answerItems("Reach\r\nAttendance"), ["Reach", "Attendance"]);
});

test("carry-forward suggestions use actual selections and never select or mutate them", () => {
  const project = newProject("Test plan");
  project.stages[1].fields["Behavioral determinants"] =
    "Confidence\nLocal custom determinant";
  project.stages[3].fields["Selected theory"] = "Social Cognitive Theory";
  project.stages[5].fields["Proposed activities"] =
    "Peer Support\nLocal Workshop";
  project.stages[6].fields["Short-term outcomes"] = "Improved Confidence";
  const before = JSON.stringify(project);
  assert.ok(
    getPreset(5, "Determinants addressed", project)?.options.includes(
      "Local custom determinant",
    ),
  );
  assert.ok(
    getPreset(5, "Theory constructs", project)?.options.includes(
      "Self-efficacy",
    ),
  );
  assert.ok(
    getPreset(6, "Activities", project)?.options.includes("Local Workshop"),
  );
  assert.ok(
    getPreset(7, "Program activity", project)?.options.includes("Peer Support"),
  );
  assert.ok(
    getPreset(8, "Logic model outcome", project)?.options.includes(
      "Improved Confidence",
    ),
  );
  assert.equal(JSON.stringify(project), before);
  assert.equal(getPreset(2, "Main findings", project), undefined);
  assert.equal(getPreset(2, "URL or DOI", project), undefined);
});

test("preset entries remain compatible with existing save, reload, and export", () => {
  const project = newProject("Existing plan");
  project.stages[0].fields["Public health issue"] =
    "An existing answer, unchanged.";
  project.stages[8].fields["Process evaluation questions"] = addAnswer(
    "Reach",
    "Attendance",
  );
  const [loaded] = parseProjects(JSON.stringify([project]));
  assert.deepEqual(loaded, project);
  assert.ok(exportMarkdown(loaded).includes("Reach\nAttendance"));
});

test("every stage has presets, each authored option starts with a capital, and influence stays singular", () => {
  for (let stage = 0; stage < 9; stage++) {
    assert.ok(Object.keys(stagePresets[stage]).length > 0);
    for (const preset of Object.values(stagePresets[stage])) {
      for (const option of preset.options) assert.match(option, /^[A-Z]/);
    }
  }
  assert.equal(getPreset(4, "Influence")?.multiple, false);
});
