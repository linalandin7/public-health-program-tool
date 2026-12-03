import { test } from "node:test";
import assert from "node:assert/strict";
import {
  newProject,
  missing,
  parseProjects,
  draft,
  exportMarkdown,
  consistency,
  stages,
} from "../lib/model";
import { exampleProject } from "../lib/example";
test("a new program has nine empty, incomplete stages", () => {
  const p = newProject("  Test program  ");
  assert.equal(p.name, "Test program");
  assert.equal(p.stages.length, 9);
  p.stages.forEach((s, i) => {
    assert.equal(s.reviewed, false);
    assert.ok(missing(s, i).length);
  });
});
test("fictional example has all required stage information and no invented published citation", () => {
  const p = exampleProject();
  p.stages.forEach((s, i) =>
    assert.deepEqual(missing(s, i), [], stages[i].title),
  );
  assert.equal(
    p.stages[3].fields["Selected theory"],
    "Social Cognitive Theory",
  );
  assert.match(p.stages[2].rows[0]["URL or DOI"], /no real citation/);
  assert.equal(consistency(p).length, 1);
  assert.match(consistency(p)[0], /appraisal prompts/);
});
test("save and restore preserves all fields, table rows, outputs and review state", () => {
  const p = exampleProject();
  assert.deepEqual(parseProjects(JSON.stringify([p])), [p]);
  assert.throws(() => parseProjects("{invalid"));
  assert.throws(() => parseProjects('[{"id":"bad"}]'));
});
test("logic model draft carries forward activities and never mutates the saved project", () => {
  const p = exampleProject();
  const before = JSON.stringify(p);
  const d = draft(p, 6);
  assert.equal(d.fields?.Activities, p.stages[5].fields["Proposed activities"]);
  assert.match(d.text, /DEMONSTRATION DRAFT/);
  assert.equal(JSON.stringify(p), before);
});
test("evidence drafting cannot create citations when no sources exist", () => {
  const d = draft(newProject("Test"), 2);
  assert.match(d.text, /No sources supplied/);
  assert.doesNotMatch(d.text, /https?:|doi\.org/);
});
test("export includes each stage, source provenance, tables, and fictional label", () => {
  const p = exampleProject();
  const md = exportMarkdown(p);
  stages.forEach((s) => assert.ok(md.includes(s.title)));
  assert.match(md, /Fictional teaching example/);
  assert.match(md, /not a publication/);
  assert.match(md, /Staffing \/ owner/);
  assert.match(md, /deterministic demonstration/);
});
test("incomplete table entries cannot be marked complete", () => {
  const p = exampleProject();
  delete p.stages[4].rows[0]["Potential role"];
  assert.ok(missing(p.stages[4], 4).length);
});
test("empty stakeholder map gets editable, unconfirmed suggestions without assigning support", () => {
  const p = newProject("Pilot");
  p.stages[0].fields["Target population"] = "Commuter students";
  const d = draft(p, 4);
  assert.ok(d.rows && d.rows.length >= 5);
  assert.match(d.rows![0].Stakeholder, /Commuter students/);
  assert.match(d.rows![1].Interests, /no support assumed/);
  assert.equal(p.stages[4].rows.length, 0);
});
