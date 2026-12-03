import assert from "node:assert/strict";
import test from "node:test";
import {
  newPracticeState,
  parsePractice,
  practiceComplete,
  practiceConstructs,
  practiceRounds,
  practiceTwist,
  reviewedRoundCount,
  startProgramFromPractice,
  type PracticeState,
} from "../lib/theory-practice";

function completedPractice(): PracticeState {
  const state = newPracticeState();
  for (const round of practiceRounds)
    state.answers[round.id] = {
      construct: round.construct,
      action: round.actions.find((action) => action.fit === "Strong Fit")!.id,
      reviewed: true,
      reflection: "Ask the community first.",
    };
  state.twistAction = "access-pilot";
  state.twistReviewed = true;
  state.step = 8;
  return state;
}

test("the scenario covers the six Health Belief Model constructs from the supplied reference once each", () => {
  assert.deepEqual(
    practiceConstructs.map((construct) => construct.name),
    [
      "Perceived Susceptibility",
      "Perceived Severity",
      "Perceived Benefits",
      "Perceived Barriers",
      "Cues To Action",
      "Self-Efficacy",
    ],
  );
  assert.equal(practiceRounds.length, 6);
  assert.deepEqual(
    new Set(practiceRounds.map((round) => round.construct)),
    new Set(practiceConstructs.map((construct) => construct.id)),
  );
  for (const round of practiceRounds) {
    assert.equal(
      new Set(round.actions.map((action) => action.id)).size,
      round.actions.length,
    );
    assert.equal(
      round.actions.filter((action) => action.fit === "Strong Fit").length,
      1,
    );
    for (const action of round.actions)
      assert.ok(action.explanation.length > 40 && action.tradeoff.length > 40);
  }
});

test("progress starts empty and completion requires reviewed rounds and the adaptation", () => {
  const empty = newPracticeState();
  assert.equal(reviewedRoundCount(empty), 0);
  assert.equal(practiceComplete(empty), false);
  const full = completedPractice();
  assert.equal(reviewedRoundCount(full), 6);
  assert.equal(practiceComplete(full), true);
  full.twistReviewed = false;
  assert.equal(practiceComplete(full), false);
  full.twistReviewed = true;
  full.answers[practiceRounds[0].id].reviewed = false;
  assert.equal(practiceComplete(full), false);
});

test("saved practice preserves choices and reflections without requiring correct responses", () => {
  const state = completedPractice();
  state.answers[practiceRounds[0].id].construct = "severity";
  state.answers[practiceRounds[0].id].action = practiceRounds[0].actions[1].id;
  state.takeaway = "Check access as well as beliefs.";
  assert.deepEqual(parsePractice(JSON.stringify(state)), state);
  assert.equal(practiceComplete(state), true);
});

test("invalid or incompatible practice saves are rejected before replacement", () => {
  for (const value of [
    null,
    [],
    {},
    { ...newPracticeState(), version: 2 },
    { ...newPracticeState(), step: -1 },
    { ...newPracticeState(), step: 20 },
    { ...newPracticeState(), twistAction: "invented" },
    { ...newPracticeState(), twistReviewed: true },
    { ...newPracticeState(), answers: { invented: {} } },
  ])
    assert.throws(() => parsePractice(JSON.stringify(value)));
  const state = completedPractice();
  state.answers[practiceRounds[0].id].construct = "invented";
  assert.throws(() => parsePractice(JSON.stringify(state)));
});

test("applying practice starts an empty real program with only the selected theory", () => {
  const project = startProgramFromPractice();
  assert.equal(project.example, false);
  assert.equal(
    project.stages[3].fields["Selected theory"],
    "Health Belief Model",
  );
  assert.ok(
    project.stages.every(
      (stage) => !stage.reviewed && !stage.output && stage.rows.length === 0,
    ),
  );
  assert.ok(
    Object.values(project.stages[0].fields).every((value) => value === ""),
  );
  assert.ok(!JSON.stringify(project).includes("Elmbridge"));
});
