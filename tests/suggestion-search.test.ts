import assert from "node:assert/strict";
import test from "node:test";
import { getPreset, matchingOptions } from "../lib/presets";
import { rankSuggestions } from "../lib/suggestion-search";
import { newProject } from "../lib/model";

function search(stage: number, field: string, text: string) {
  const options = getPreset(stage, field)?.options;
  assert.ok(options);
  return matchingOptions(options, "", text);
}

test("whole sentences and related words match the health issue without a label prefix", () => {
  for (const phrase of [
    "I want to help people exercise more",
    "I want kids to get moving after school",
    "People are sitting too much",
    "I want to address physical activity",
    "We want more excercise opportunities",
  ])
    assert.equal(
      search(0, "Public health issue", phrase)[0],
      "Physical Inactivity",
      phrase,
    );
  assert.equal(
    search(
      0,
      "Public health issue",
      "I want to address smoking among adults",
    )[0],
    "Tobacco And Vaping",
  );
  assert.equal(
    search(
      0,
      "Public health issue",
      "Our community needs affordable healthy food",
    )[0],
    "Nutrition And Food Access",
  );
});

test("natural phrasing is useful in all nine stages, within the current field's choices", () => {
  const examples: [number, string, string, string][] = [
    [0, "Target population", "I want this to be for seniors", "Older Adults"],
    [
      1,
      "Environmental and structural barriers",
      "The classes are too expensive",
      "Cost",
    ],
    [
      1,
      "Environmental and structural barriers",
      "People cannot get there without a car",
      "Transportation",
    ],
    [2, "Limitations", "The study had no control group", "No Comparison Group"],
    [
      3,
      "Determinant → construct → activity mapping",
      "People do not feel confident they can do it",
      "Confidence → Self-Efficacy → Supported Practice",
    ],
    [
      4,
      "Stakeholder",
      "We could partner with local clinics",
      "Healthcare Providers",
    ],
    [
      5,
      "Proposed activities",
      "Send text messages before sessions",
      "Reminders",
    ],
    [6, "Inputs", "We need a room to meet in", "Space"],
    [
      7,
      "Recruitment strategy",
      "We could use Instagram to invite people",
      "Social Media",
    ],
    [
      8,
      "Process evaluation questions",
      "I want to know how many people show up",
      "Attendance",
    ],
    [
      8,
      "Process evaluation questions",
      "People stop coming after the first session",
      "Retention",
    ],
    [8, "Data collection method", "We could use a questionnaire", "Survey"],
  ];
  for (const [stage, field, phrase, expected] of examples)
    assert.ok(
      search(stage, field, phrase).slice(0, 4).includes(expected),
      `${field}: ${phrase}`,
    );
  assert.equal(
    search(0, "Public health issue", "The classes are too expensive").includes(
      "Cost",
    ),
    false,
  );
});

test("multiple topics can produce multiple suggestions, and obvious exclusions are respected", () => {
  const both = search(
    0,
    "Public health issue",
    "Mental health and exercise are our priorities",
  );
  assert.ok(both.includes("Mental Wellbeing"));
  assert.ok(both.includes("Physical Inactivity"));
  for (const phrase of [
    "Not smoking, but exercise",
    "I don't want to focus on smoking; instead exercise",
  ]) {
    const result = search(0, "Public health issue", phrase);
    assert.ok(result.includes("Physical Inactivity"));
    assert.equal(result.includes("Tobacco And Vaping"), false);
  }
});

test("unrecognized requests remain unmatched and blank input keeps starter choices", () => {
  assert.deepEqual(
    search(
      0,
      "Public health issue",
      "I want to address astronomy and telescopes",
    ),
    [],
  );
  assert.deepEqual(
    search(0, "Public health issue", "I want to help people"),
    [],
  );
  assert.equal(
    search(0, "Public health issue", "   ")[0],
    "Physical Inactivity",
  );
  assert.equal(
    search(0, "Public health issue", "I'm not sure yet")[0],
    "Not Yet Known",
  );
});

test("direct partial typing, accents, and simple typing mistakes still work", () => {
  assert.deepEqual(rankSuggestions(["Attendance", "Retention"], [], "att"), [
    "Attendance",
  ]);
  assert.deepEqual(
    rankSuggestions(["Attendance", "Retention"], [], "attendnace"),
    ["Attendance"],
  );
  assert.deepEqual(
    rankSuggestions(
      ["Community-Led Cultural Adaptation"],
      [],
      "cúltural adaptation",
    ),
    ["Community-Led Cultural Adaptation"],
  );
});

test("carried answers remain searchable, selected labels are excluded, and plans are untouched", () => {
  const project = newProject("Keep original work");
  project.stages[5].fields["Proposed activities"] = "Weekly Garden Club";
  const before = JSON.stringify(project);
  const preset = getPreset(6, "Activities", project)!;
  assert.ok(
    matchingOptions(
      preset.options,
      "",
      "I'd like to include a garden club",
    ).includes("Weekly Garden Club"),
  );
  assert.deepEqual(
    matchingOptions(
      ["Physical Inactivity"],
      "Physical Inactivity",
      "I want more exercise",
    ),
    [],
  );
  assert.equal(JSON.stringify(project), before);
});
