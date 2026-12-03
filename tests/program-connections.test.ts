import assert from "node:assert/strict";
import test from "node:test";
import { newProject } from "../lib/model";
import { exampleProject } from "../lib/example";
import {
  markDependentStagesForReview,
  planConnections,
  reviewPlanConnections,
} from "../lib/program-connections";
test("missing links provide distinct, actionable stage destinations", () => {
  const p = newProject("Draft");
  const checks = reviewPlanConnections(p);
  assert.ok(checks.some((c) => c.id === "mechanism" && c.stage === 3));
  assert.ok(checks.some((c) => c.id === "measures" && c.stage === 8));
  assert.equal(new Set(checks.map((c) => c.id)).size, checks.length);
  assert.equal(planConnections(p).length, 6);
  assert.ok(!checks.some((c) => c.id === "logic-activities"));
});
test("changing intervention preserves content and invalidates only affected reviews", () => {
  const before = exampleProject();
  before.stages.forEach((s) => (s.reviewed = true));
  const after = structuredClone(before);
  after.stages[5].fields["Proposed activities"] = "Revised supported activity";
  const revised = markDependentStagesForReview(before, after);
  assert.equal(revised.stages[3].reviewed, true);
  assert.ok([5, 6, 7, 8].every((i) => !revised.stages[i].reviewed));
  assert.equal(revised.stages[6].output, before.stages[6].output);
  assert.equal(before.stages[5].reviewed, true);
});
test("navigation, completion and search preferences preserve other reviews", () => {
  const before = exampleProject();
  before.stages.forEach((s) => (s.reviewed = true));
  const after = structuredClone(before);
  after.stage = 4;
  after.stages[2].fields["Evidence search topic"] = "different search";
  assert.ok(
    markDependentStagesForReview(before, after).stages.every((s) => s.reviewed),
  );
});
test("partial measure rows are flagged and wording comparison ignores spacing and case", () => {
  const p = newProject("Draft");
  p.stages[5].fields["Proposed activities"] = "Peer Support";
  p.stages[6].fields.Activities = " peer   support ";
  p.stages[8].rows = [{ "Performance indicator": "Attendance" }];
  const checks = reviewPlanConnections(p);
  assert.ok(!checks.some((c) => c.id === "logic-activities"));
  assert.ok(checks.some((c) => c.id === "measure-details"));
});
