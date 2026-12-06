import test from "node:test";
import assert from "node:assert/strict";
import { createProgram, entry } from "../lib/workspace/model";
import {
  reportBody,
  polishedReportHtml,
  reportStyles,
} from "../lib/workspace/report-layout";

test("approved planning layout uses structured sections and actual entered bullet points", () => {
  const p = createProgram("Neighborhood Access");
  p.focus = {
    issue: "Physical inactivity",
    population: "Older adults",
    setting: "Community center",
  };
  p.evidence = [
    entry("Local survey", {
      findings: "Travel is difficult.\nTiming is inconvenient.",
      strengths: "Community involvement",
      limitations: "Small sample",
      relevance: "Similar setting",
      implications: "Review delivery arrangements",
      url: "https://example.org/survey",
    }),
  ];
  p.resources = [
    entry("Meeting space", {
      status: "Confirmed",
      priority: "yes",
      notes: "Accessible room",
    }),
    entry("Volunteers", { status: "Potential" }),
  ];
  p.barriers = [
    entry("Transport", {
      category: "Social and structural determinants",
      status: "Supported by evidence",
      priority: "yes",
      notes: "Review travel options",
      evidenceId: p.evidence[0].id,
    }),
  ];
  const html = reportBody(p, "plan");
  assert.match(html, /Program focus/);
  assert.match(html, /Evidence and planning implications/);
  assert.match(html, /Community strengths and resources/);
  assert.match(html, /Challenges and priority barriers/);
  assert.match(html, /<ul class="pr-bullets">/);
  assert.match(
    html,
    /<li><strong>Key finding:<\/strong> Travel is difficult\./,
  );
  assert.match(
    html,
    /<li><strong>Key finding:<\/strong> Timing is inconvenient\./,
  );
  assert.match(html, /Priority resource/);
  assert.match(html, /Priority barrier/);
  assert.match(html, /Related evidence: Local survey/);
  assert.match(html, /<table/);
  assert.doesNotMatch(html, /<pre>|## |Resource summary|Evidence summary/);
});
test("sources remain attributed separately and no generated recommendations or sample findings enter real reports", () => {
  const p = createProgram("Empty");
  const empty = reportBody(p, "plan");
  assert.match(empty, /No evidence entries/);
  assert.doesNotMatch(
    empty,
    /Community listening notes|accessible meeting space|Build on the confirmed/,
  );
  p.evidence = [
    entry("First source", { findings: "Improved access" }),
    entry("Second source", { findings: "No improvement" }),
  ];
  const html = reportBody(p, "plan");
  assert.match(html, /Source 1/);
  assert.match(html, /Source 2/);
  assert.match(html, /No improvement/);
  assert.doesNotMatch(html, /consensus/);
});
test("untrusted content and links are escaped in report preview and printable PDF document", () => {
  const p = createProgram("<script>bad()</script>");
  p.notes.plan = "<img src=x onerror=bad()>";
  p.evidence = [
    entry("Citation", {
      url: "javascript:bad()",
      findings: "</style><script>bad()</script>",
    }),
  ];
  const html = polishedReportHtml(p, "plan");
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /<script>|<img|href="javascript:/);
  assert.match(html, /class="pie-report"/);
  assert.match(reportStyles, /@media print/);
  assert.match(reportStyles, /break-inside:avoid/);
});
test("implementation and evaluation use the same polished format without mixing phase content", () => {
  const p = createProgram("Program");
  p.design.goal = "Increase access";
  p.team = [entry("Sam", { responsibilities: "Coordinate" })];
  p.evaluation.health = [
    entry("Confidence", { baseline: "2", actual: "4", unit: "Points" }),
  ];
  const impl = reportBody(p, "implement");
  assert.match(impl, /Implementation Report/);
  assert.match(impl, /Sam/);
  assert.doesNotMatch(impl, /Health-based outcomes/);
  const evaluation = reportBody(p, "evaluate");
  assert.match(evaluation, /Health-based outcomes/);
  assert.match(evaluation, /<strong>Actual result:<\/strong> 4/);
  assert.doesNotMatch(evaluation, /## |<pre>/);
});

test("PDF action opens the polished printable document and requests the native PDF dialog", async () => {
  const { printReportPdf } = await import("../lib/workspace/report-layout");
  const original = (globalThis as unknown as { window?: unknown }).window;
  let html = "",
    printed = 0;
  const popup = {
    opener: {},
    document: {
      open() {},
      write(value: string) {
        html = value;
      },
      close() {},
      fonts: { ready: Promise.resolve() },
    },
    focus() {},
    print() {
      printed++;
    },
  };
  try {
    (globalThis as unknown as { window: unknown }).window = {
      open: () => popup,
    };
    printReportPdf(createProgram("Printable program"), "plan");
    await new Promise((resolve) => setTimeout(resolve, 200));
    assert.match(html, /Printable program/);
    assert.match(html, /class="pie-report"/);
    assert.match(html, /@media print/);
    assert.equal(printed, 1);
    assert.equal(popup.opener, null);
    (globalThis as unknown as { window: unknown }).window = {
      open: () => null,
    };
    assert.throws(
      () => printReportPdf(createProgram("Blocked"), "plan"),
      /Allow the report window/,
    );
  } finally {
    if (original === undefined)
      delete (globalThis as unknown as { window?: unknown }).window;
    else (globalThis as unknown as { window: unknown }).window = original;
  }
});
