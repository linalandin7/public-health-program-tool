import assert from "node:assert/strict";
import test from "node:test";
import {
  evidenceDateRange,
  evidenceSearchFields,
  programSearchTerms,
  pubmedQuery,
  pubmedUrl,
  readEvidenceSearch,
  type EvidenceSearch,
} from "../lib/evidence-search";
import { exportMarkdown, newProject, parseProjects } from "../lib/model";

const broad: EvidenceSearch = {
  dateRange: "all",
  topic: "physical activity OR exercise",
  population: "college students",
  includePopulation: false,
  keywords: "",
  articleType: "all",
};

test("existing program choices seed an editable broad search without changing the plan", () => {
  const project = newProject("Original plan");
  project.stages[0].fields["Public health issue"] = "Physical Inactivity";
  project.stages[0].fields["Target population"] = "College Students";
  const before = JSON.stringify(project);
  const search = readEvidenceSearch(project);
  assert.equal(
    search.topic,
    "physical activity OR exercise OR sedentary behavior",
  );
  assert.equal(search.population, "college students OR university students");
  assert.equal(search.includePopulation, false);
  assert.equal(pubmedQuery(search).includes("college students"), false);
  assert.equal(JSON.stringify(project), before);
});

test("multiple topics remain alternatives and custom terms are preserved", () => {
  const project = newProject("Multiple topics");
  project.stages[0].fields["Public health issue"] =
    "Tobacco And Vaping\nLocal community topic";
  assert.equal(
    programSearchTerms(project).topic,
    "(tobacco OR smoking OR vaping) OR (Local community topic)",
  );
});

test("population, keywords, and systematic review filter appear only when selected", () => {
  assert.equal(pubmedQuery(broad), "(physical activity OR exercise)");
  const search = {
    ...broad,
    includePopulation: true,
    keywords: "peer support",
    articleType: "systematic" as const,
  };
  assert.equal(
    pubmedQuery(search),
    "(physical activity OR exercise) AND (college students) AND (peer support) AND systematic[sb]",
  );
  assert.equal(
    pubmedQuery({ ...search, population: "   " }).includes("()"),
    false,
  );
});

test("the external link always goes to PubMed and safely encodes the visible query", () => {
  const search = {
    ...broad,
    topic: 'nutrition & food access # rural + "children"',
  };
  const url = new URL(pubmedUrl(search)!);
  assert.equal(url.origin, "https://pubmed.ncbi.nlm.nih.gov");
  assert.equal(url.searchParams.get("term"), pubmedQuery(search));
  assert.equal([...url.searchParams.keys()].length, 1);
  assert.equal(url.hash, "");
});

test("blank topic does not create an empty or filter-only search link", () => {
  const search = {
    ...broad,
    topic: "  ",
    includePopulation: true,
    keywords: "intervention",
    articleType: "systematic" as const,
  };
  assert.equal(pubmedQuery(search), "");
  assert.equal(pubmedUrl(search), null);
});

test("search preferences save and reopen without altering citations or reviewed status", () => {
  const project = newProject("Keep my evidence");
  project.stages[2].rows = [
    {
      "Article or report title": "Existing source",
      "URL or DOI": "https://example.org/source",
    },
  ];
  project.stages[2].reviewed = true;
  const search = {
    ...broad,
    topic: "",
    population: "Custom population",
    includePopulation: true,
    keywords: "peer support",
    articleType: "systematic" as const,
  };
  project.stages[2].fields = evidenceSearchFields(search);
  const [reopened] = parseProjects(JSON.stringify([project]));
  assert.deepEqual(readEvidenceSearch(reopened), search);
  assert.deepEqual(reopened.stages[2].rows, project.stages[2].rows);
  assert.equal(reopened.stages[2].reviewed, true);
  assert.ok(!exportMarkdown(reopened).includes("Evidence search topic"));
});

test("new searches default to a rolling five-year date range and can broaden without changing terms", () => {
  const search = readEvidenceSearch(newProject("New"));
  search.topic = "exercise";
  const now = new Date("2026-12-03T12:00:00Z");
  assert.equal(search.dateRange, "recent");
  assert.equal(
    pubmedQuery(search, now),
    "(exercise) AND (2021/12/03:2026/12/03[dp])",
  );
  assert.equal(pubmedQuery({ ...search, dateRange: "all" }, now), "(exercise)");
  assert.deepEqual(evidenceDateRange(new Date("2024-02-29T12:00:00Z")), {
    from: "2019/02/28",
    through: "2024/02/29",
  });
});
