import assert from "node:assert/strict";
import test from "node:test";
import { newProject } from "../lib/model";
import { exampleProject } from "../lib/example";
import { planHtml } from "../lib/plan-download";
import {
  programSummary,
  reportReadiness,
  safeSourceUrl,
} from "../lib/program-report";
test("a readable report includes logic, delivery, evaluation and all nine sections without inventing entries", () => {
  const p = exampleProject();
  const before = JSON.stringify(p);
  const html = planHtml(p);
  for (const text of [
    "Program At A Glance",
    "Logic Model",
    "Delivery Plan",
    "Evaluation Plan",
    "Full Nine-Stage Plan",
    "Fictional teaching example",
  ])
    assert.ok(html.includes(text));
  assert.ok(html.includes('<th scope="col">Short-term outcomes</th>'));
  assert.ok(html.includes(p.stages[0].fields["Target population"]));
  assert.equal(JSON.stringify(p), before);
  const empty = newProject("Empty");
  assert.ok(
    programSummary(empty).every((item) => item.value.includes("Not entered")),
  );
  assert.equal(reportReadiness(empty).filter((s) => s.gaps.length).length, 9);
});
test("reports escape user content and only link safe source addresses", () => {
  const p = newProject("<script>alert(1)</script>");
  p.stages[2].rows = [
    {
      "Article or report title": "<img src=x onerror=alert(1)>",
      "URL or DOI": "javascript:alert(1)",
    },
  ];
  const html = planHtml(p);
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<img"));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(html.includes("&lt;script&gt;"));
  assert.equal(
    safeSourceUrl("10.1371/journal.pone.0314610"),
    "https://doi.org/10.1371/journal.pone.0314610",
  );
  for (const value of [
    "javascript:alert(1)",
    "data:text/html,test",
    "https://user:password@example.com",
    "not a link",
  ])
    assert.equal(safeSourceUrl(value), null);
});
test("search preferences stay in editable saves but do not appear in readable reports", () => {
  const p = newProject("Draft");
  p.stages[2].fields["Evidence search keywords"] = "private-search-marker";
  assert.ok(!planHtml(p).includes("private-search-marker"));
  assert.equal(
    p.stages[2].fields["Evidence search keywords"],
    "private-search-marker",
  );
});
