import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { newProject, STORAGE_KEY } from "../lib/model";
import { exampleProject } from "../lib/example";
import { encodeBackup } from "../lib/program-backup";
import {
  createProgram,
  migrateLegacy,
  parsePrograms,
  loadPrograms,
  savePrograms,
  KEY,
  entry,
  steps,
  encodePrograms,
  decodePrograms,
  restoreCopies,
  numericChange,
  missingLinks,
} from "../lib/workspace/model";
import { banks } from "../lib/workspace/banks";
import { frameworks, strategySuggestions } from "../lib/workspace/theories";
import {
  evidenceSummary,
  designSummary,
  resourceSummary,
  evaluationSummary,
  pathwayText,
  reportMarkdown,
  reportHtml,
} from "../lib/workspace/reports";
import { Design } from "../app/components/workspace/Design";
import { Management } from "../app/components/workspace/Management";
import { Evaluation } from "../app/components/workspace/Evaluation";
const storage = () => {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) || null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
    data,
  };
};
test("exactly seven steps are partitioned into four planning, two implementation and one evaluation step", () => {
  assert.deepEqual(
    steps.map((s) => s.id),
    [1, 2, 3, 4, 5, 6, 7],
  );
  for (const [phase, expected] of [
    ["plan", [1, 2, 3, 4]],
    ["implement", [5, 6]],
    ["evaluate", [7]],
  ] as const)
    assert.deepEqual(
      steps.filter((s) => s.phase === phase).map((s) => s.id),
      expected,
    );
});
test("all phases support independent, partial creation and save/backup round trips", () => {
  for (const phase of ["plan", "implement", "evaluate"] as const) {
    const p = createProgram(" Test ", phase);
    assert.deepEqual(p.phases, [phase]);
    assert.deepEqual(parsePrograms(JSON.stringify([p])), [p]);
    assert.deepEqual(decodePrograms(encodePrograms([p])), [p]);
    assert.equal(p.name, "Test");
  }
});
test("migration preserves all original fields, manual outputs, tables, identity and unknown keys without altering legacy data", () => {
  const old = exampleProject();
  old.stages[0].fields["Unique field"] = "Keep me, including commas";
  old.stages[3].outputMode = "manual";
  old.stages[4].rows[0].Custom = "Keep stakeholder extras";
  const before = JSON.stringify(old);
  const p = migrateLegacy(old);
  assert.equal(JSON.stringify(old), before);
  assert.deepEqual(p.legacy, old);
  assert.equal(p.id, old.id);
  assert.equal(p.focus.issue, old.stages[0].fields["Public health issue"]);
  assert.equal(p.evidence[0].findings, old.stages[2].rows[0]["Main findings"]);
  assert.ok(p.evidence[0].legacyDetails);
  assert.ok(p.resources.every((r) => r.status === "Potential"));
  assert.ok(p.barriers.every((r) => r.status === "Potential"));
  assert.deepEqual(p.team, []);
  assert.deepEqual(p.design.pathways, []);
  assert.ok(p.evaluation.implementation.every((r) => !r.actual));
  assert.deepEqual(p.completed, []);
  assert.deepEqual(parsePrograms(JSON.stringify([p])), [p]);
});
test("loading repeatedly migrates only missing identities and never writes original v1 storage", () => {
  const s = storage();
  const legacy = exampleProject();
  const raw = JSON.stringify([legacy]);
  s.setItem(STORAGE_KEY, raw);
  const first = loadPrograms(s);
  savePrograms(s, first);
  first[0].design.goal = "Updated goal";
  savePrograms(s, first);
  const next = loadPrograms(s);
  assert.equal(next.length, 1);
  assert.equal(next[0].design.goal, "Updated goal");
  assert.equal(s.getItem(STORAGE_KEY), raw);
});
test("old and new backup imports restore as independent copies without overwriting programs", () => {
  const p = createProgram("Current");
  const incoming = decodePrograms(encodeBackup([newProject("Old")]));
  const copies = restoreCopies([p], incoming);
  assert.equal(copies.length, 2);
  assert.equal(copies[1].id, p.id);
  assert.notEqual(copies[0].id, incoming[0].id);
  assert.ok(copies[0].legacy);
  assert.equal(p.name, "Current");
});
test("corrupt and ambiguous data reject safely before any save replaces it", () => {
  const s = storage();
  s.setItem(KEY, "broken");
  assert.throws(() => loadPrograms(s));
  assert.throws(() => savePrograms(s, [createProgram("Safe")]));
  assert.equal(s.getItem(KEY), "broken");
  const p = createProgram("One");
  assert.throws(() => parsePrograms(JSON.stringify([p, p])));
  const broken = structuredClone(p);
  broken.evaluation.health = [{ id: "bad", title: "Test", actual: 3 } as never];
  assert.throws(() => parsePrograms(JSON.stringify([broken])));
});
test("recovery storage failure does not lose a successful primary save", () => {
  const s = storage(),
    a = createProgram("One");
  savePrograms(s, [a]);
  a.name = "Updated";
  const bad = {
    getItem: s.getItem,
    setItem: (k: string, v: string) => {
      if (k.endsWith(":recovery")) throw Error("Full");
      s.setItem(k, v);
    },
  };
  assert.match(savePrograms(bad, [a]), /saved/);
  assert.equal(parsePrograms(s.getItem(KEY)!)[0].name, "Updated");
});
test("bank categories include every requested major group, typed options and custom selection remain separate", () => {
  for (const [key, count] of [
    ["issues", 8],
    ["population", 7],
    ["resources", 6],
    ["barriers", 6],
    ["outcomes", 9],
  ] as const)
    assert.equal(banks[key].length, count, key);
  for (const groups of Object.values(banks))
    for (const group of groups)
      for (const option of group.options)
        assert.equal(option[0], option[0].toUpperCase(), option);
  assert.ok(
    banks.evidenceTypes
      .flatMap((g) => g.options)
      .includes("Local organization data"),
  );
});
test("theory filtering never mixes constructs and ecological levels are distinct", () => {
  assert.equal(frameworks.length, 6);
  assert.ok(
    !frameworks
      .find((t) => t.name === "Health Belief Model")!
      .constructs.includes("Subjective norms"),
  );
  assert.ok(
    strategySuggestions("Social Cognitive Theory", ["Self-efficacy"]).includes(
      "Achievable mastery experiences",
    ),
  );
  assert.deepEqual(
    strategySuggestions("Health Belief Model", ["Observational learning"]),
    [],
  );
  assert.ok(
    frameworks
      .find((t) => t.name === "Social Ecological Model")!
      .fit.includes("levels of influence"),
  );
});
test("the design UI shows only selected-theory constructs and preserves mismatched selections for review", () => {
  const p = createProgram("Test");
  p.design.theory = "Health Belief Model";
  p.design.constructs = ["Observational learning"];
  const html = renderToStaticMarkup(
    createElement(Design, { p, edit: () => {} }),
  );
  assert.ok(html.includes("Perceived susceptibility"));
  assert.ok(html.includes("Selections from another theory are preserved"));
  assert.ok(!html.includes('value="Subjective norms"'));
});
test("explicit pathways resolve current linked text, never invent links, and identify missing references", () => {
  const p = createProgram("One");
  p.barriers = [entry("Cost")];
  p.design.activities = [entry("Transport support")];
  p.design.objectives = [entry("Improve access")];
  const path = entry("", {
    barrierId: p.barriers[0].id,
    activityId: p.design.activities[0].id,
    objectiveId: p.design.objectives[0].id,
  });
  p.design.pathways = [path];
  assert.equal(
    pathwayText(p, path),
    "Cost → Transport support → Improve access",
  );
  p.barriers[0].title = "Travel cost";
  assert.match(pathwayText(p, path), /^Travel cost/);
  p.barriers = [];
  assert.ok(missingLinks(p).length);
  assert.equal(p.design.pathways.length, 1);
});
test("team assignment, logs, outcomes and independent notes survive edits, reload and report export", () => {
  const p = createProgram("Test", "implement");
  p.team = [
    entry("Taylor", {
      organization: "Local partner",
      responsibilities: "Delivery",
    }),
  ];
  p.tasks = [
    entry("Arrange session", { ownerId: p.team[0].id, status: "In progress" }),
  ];
  p.outputs = [entry("Session", { quantity: "2 sessions" })];
  p.fidelity = [entry("Session", { status: "Delivered with modifications" })];
  p.issues = [
    entry("Transport disruption", {
      response: "Changed venue",
      ownerId: p.team[0].id,
    }),
  ];
  p.evaluation.health = [
    entry("Access", {
      baseline: "2",
      actual: "4",
      notes: "Participant report",
    }),
  ];
  p.notes.implement = "Keep this note";
  p.focus.issue = "Updated issue";
  const loaded = parsePrograms(JSON.stringify([p]))[0];
  assert.deepEqual(loaded, p);
  assert.match(reportMarkdown(p, "implement"), /Taylor/);
  assert.match(reportMarkdown(p, "implement"), /Changed venue/);
  assert.equal(missingLinks(p).length, 0);
});
test("summaries preserve attribution and uncertainty without making up consensus, citations or results", () => {
  const p = createProgram("Test");
  assert.equal(evidenceSummary(p), "");
  assert.equal(resourceSummary(p), "");
  assert.equal(designSummary(p), "");
  assert.match(evaluationSummary(p), /No evaluation results/);
  p.evidence = [
    entry("Source A", {
      findings: "Access increased",
      limitations: "Small sample",
    }),
    entry("Source B", {
      findings: "No improvement",
      relevance: "Different population",
    }),
  ];
  const summary = evidenceSummary(p);
  assert.match(summary, /Source A/);
  assert.match(summary, /No improvement/);
  assert.doesNotMatch(summary, /consensus|https:\/\//);
  assert.doesNotMatch(reportMarkdown(p, "evaluate"), /proved effective/);
});
test("numeric change requires actual finite numeric entries; qualitative and missing values do not produce a number", () => {
  assert.equal(numericChange("2", "5"), 3);
  assert.equal(numericChange("", "5"), null);
  assert.equal(numericChange("Some", "More"), null);
  assert.equal(numericChange("2 mg", "5 mg"), null);
  assert.equal(numericChange("10", "8"), -2);
});
test("reports are phase-specific, escape HTML and reject unsafe source links", () => {
  const p = createProgram("<script>alert(1)</script>");
  p.evidence = [entry("Source", { url: "javascript:alert(1)" })];
  p.design.goal = "Private goal";
  p.team = [entry("Team member")];
  const planning = reportMarkdown(p, "plan");
  assert.ok(!planning.includes("Private goal"));
  assert.ok(!planning.includes("Team member"));
  const html = reportHtml(p, "plan");
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(!reportMarkdown(p, "evaluate").includes("Step 8"));
  assert.match(reportMarkdown(p, "implement"), /Step 5/);
});
test("management starts with one tool and evaluation supports blank baseline and actual values", () => {
  const p = createProgram("Test");
  const management = renderToStaticMarkup(
    createElement(Management, { p, edit: () => {} }),
  );
  assert.match(management, /Milestone and Task Tracker/);
  assert.ok(!management.includes("Actual delivery"));
  const evaluation = renderToStaticMarkup(
    createElement(Evaluation, { p, edit: () => {} }),
  );
  assert.match(evaluation, /Health-Based Outcomes/);
  assert.match(evaluation, /Add Implementation Measure/);
  assert.ok(!evaluation.includes("Recorded numeric differences"));
});

test("entering a later phase retains the same program identity and makes it available after reload", async () => {
  const { enterPhase } = await import("../lib/workspace/model");
  const original = createProgram("Shared");
  const implementation = enterPhase(original, "implement");
  const evaluated = enterPhase(implementation, "evaluate");
  assert.deepEqual(evaluated.phases, ["plan", "implement", "evaluate"]);
  assert.equal(evaluated.id, original.id);
  assert.deepEqual(original.phases, ["plan"]);
  assert.deepEqual(
    parsePrograms(JSON.stringify([evaluated]))[0].phases,
    evaluated.phases,
  );
});
test("more than three priorities cannot silently enter saved data and deleted evaluation links remain visible", () => {
  const p = createProgram("Test");
  p.resources = Array.from({ length: 4 }, (_, i) =>
    entry(`Resource ${i}`, { priority: "yes" }),
  );
  assert.throws(() => parsePrograms(JSON.stringify([p])));
  p.resources = [];
  p.evaluation.implementation = [
    entry("Reach", { taskId: "removed-task", outputId: "removed-output" }),
  ];
  assert.equal(missingLinks(p).length, 2);
  assert.equal(p.evaluation.implementation.length, 1);
});
test("recovery copies retain the preceding primary version and archives preserve canonical program data", () => {
  const s = storage();
  const p = createProgram("Original");
  savePrograms(s, [p]);
  const before = structuredClone(p);
  p.notes.archived = "yes";
  savePrograms(s, [p]);
  const copies = JSON.parse(s.getItem(KEY + ":recovery")!);
  assert.deepEqual(JSON.parse(copies[0].data), [before]);
  assert.equal(loadPrograms(s)[0].notes.archived, "yes");
});

test("changing theory preserves earlier selections without misattributing them in summaries or pathways", () => {
  const p = createProgram("Theory review");
  p.design.theory = "Health Belief Model";
  p.design.constructs = ["Observational learning", "Self-efficacy"];
  const path = entry("", { construct: "Observational learning" });
  p.design.pathways = [path];
  assert.match(designSummary(p), /selected constructs: Self-efficacy/);
  assert.match(designSummary(p), /Previous or unmatched/);
  assert.match(pathwayText(p, path), /Previous selection/);
  assert.ok(missingLinks(p).length);
});
test("numeric changes reject overflowing values rather than displaying infinite results", () => {
  assert.equal(numericChange("1", "9".repeat(500)), null);
});
