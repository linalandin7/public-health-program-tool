import assert from "node:assert/strict";
import test from "node:test";
import {
  stages,
  parseProjects,
  newProject,
  exportMarkdown,
} from "../lib/model";
import {
  adaptationChoices,
  caseBrief,
  caseComplete,
  caseConnections,
  caseStages,
  caseToProgram,
  estimatedCost,
  getCaseAnswer,
  newCaseState,
  parseCaseState,
  theoryMechanism,
  updateCaseChoice,
  type CaseState,
} from "../lib/planning-case";

function completedCase(): CaseState {
  let state = newCaseState();
  const choices = [
    "opportunities",
    "access",
    "pilot",
    "sct",
    "shared",
    "micro",
    "access",
    "routine",
    "reach",
  ];
  caseStages.forEach((stage, index) => {
    state = updateCaseChoice(state, stage.id, choices[index]);
    if (stage.id === "needs")
      state = updateCaseChoice(state, stage.id, "support");
    if (stage.id === "evaluation")
      state = updateCaseChoice(state, stage.id, "access");
    state.answers[stage.id].reasoning = `My reasoning for ${stage.id}`;
    state.answers[stage.id].reviewed = true;
  });
  state.adaptation = "scale";
  state.adaptationReviewed = true;
  state.reflection = "Reduce sessions while retaining access support.";
  state.objective = "Assess usable access at baseline and week eight.";
  state.step = 11;
  return state;
}

test("case completion requires every planning stage and adaptation review", () => {
  assert.equal(caseStages.length, stages.length);
  assert.equal(caseComplete(newCaseState()), false);
  const full = completedCase();
  assert.equal(caseComplete(full), true);
  full.adaptationReviewed = false;
  assert.equal(caseComplete(full), false);
  full.adaptationReviewed = true;
  full.answers.theory.reviewed = false;
  assert.equal(caseComplete(full), false);
});

test("revising an earlier choice retains writing and later choices but requires re-review", () => {
  const original = completedCase();
  const revised = updateCaseChoice(original, "theory", "tpb");
  assert.equal(original.answers.theory.reviewed, true);
  assert.equal(revised.answers.evidence.reviewed, true);
  assert.equal(revised.answers.theory.reviewed, false);
  assert.equal(revised.answers.evaluation.reviewed, false);
  assert.equal(revised.adaptationReviewed, false);
  assert.deepEqual(
    revised.answers.evaluation.choices,
    original.answers.evaluation.choices,
  );
  assert.equal(
    revised.answers.theory.reasoning,
    original.answers.theory.reasoning,
  );
});

test("multiple-choice priorities enforce limits without dropping earlier selections", () => {
  let state = updateCaseChoice(newCaseState(), "needs", "access");
  state = updateCaseChoice(state, "needs", "support");
  assert.equal(updateCaseChoice(state, "needs", "confidence"), state);
  state = updateCaseChoice(state, "needs", "access");
  assert.deepEqual(getCaseAnswer(state, "needs").choices, ["support"]);
  assert.throws(() => updateCaseChoice(state, "invented", "access"));
});

test("saved cases round-trip and reject incompatible or invalid answers", () => {
  const state = completedCase();
  assert.deepEqual(parseCaseState(JSON.stringify(state)), state);
  for (const invalid of [
    null,
    [],
    {},
    { ...state, caseId: "other" },
    { ...state, step: 12 },
    {
      ...state,
      answers: {
        needs: {
          choices: ["access", "support", "awareness"],
          reasoning: "",
          reviewed: true,
        },
      },
    },
    {
      ...state,
      answers: {
        needs: { choices: ["access", "access"], reasoning: "", reviewed: true },
      },
    },
    {
      ...state,
      answers: {
        theory: { choices: ["invented"], reasoning: "", reviewed: true },
      },
    },
    { ...state, adaptation: "invented" },
    { ...state, adaptation: "", adaptationReviewed: true },
  ]) {
    assert.throws(() => parseCaseState(JSON.stringify(invalid)));
  }
});

test("budget adaptation compares the selected package with reduced funds", () => {
  const state = completedCase();
  assert.equal(estimatedCost(state), 1450);
  state.adaptation = "retain";
  assert.equal(estimatedCost(state), 1800);
  assert.ok(
    caseConnections(state).some((note) => note.includes("exceeds the revised")),
  );
  state.adaptation = "posters";
  assert.equal(estimatedCost(state), 700);
  assert.ok(
    caseConnections(state).some((note) =>
      note.includes("changes your activities"),
    ),
  );
  assert.equal(caseBrief.revisedBudget, 1600);
  assert.equal(adaptationChoices.length, 3);
});

test("feedback detects incompatible measures, access constraints and evidence overclaims", () => {
  const state = completedCase();
  state.answers.logic.choices = ["confidence"];
  state.answers.evaluation.choices = ["health"];
  state.answers.evidence.choices = ["rollout"];
  state.answers.implementation.choices = ["evening"];
  const notes = caseConnections(state).join("\n");
  assert.match(notes, /do not directly assess/);
  assert.match(notes, /bus and paid-work/);
  assert.match(notes, /not proof of local/);
  assert.match(notes, /cannot establish broad health/);
});

test("a complete proposal transfers all nine stages into a separate editable fictional program", () => {
  const state = completedCase();
  const existing = newProject("My existing program");
  const original = JSON.stringify(existing);
  const first = caseToProgram(state);
  const second = caseToProgram(state);
  assert.notEqual(first.id, second.id);
  assert.notEqual(first.id, existing.id);
  assert.equal(JSON.stringify(existing), original);
  assert.equal(first.example, true);
  assert.equal(
    first.stages[3].fields["Selected theory"],
    "Social Cognitive Theory",
  );
  assert.ok(first.stages.every((stage) => !stage.reviewed && stage.output));
  assert.ok(
    first.stages.every((stage, i) =>
      stages[i].fields.every(
        (field) => typeof stage.fields[field] === "string",
      ),
    ),
  );
  assert.ok(
    first.stages[2].rows[1]["Article or report title"].includes("Fictional"),
  );
  assert.match(first.stages[7].rows[0]["Budget category"], /1450/);
  assert.equal(first.stages[8].fields["SMART objectives"], state.objective);
  assert.match(first.stages[8].output, /Reduce sessions/);
  assert.equal(parseProjects(JSON.stringify([existing, first])).length, 2);
  assert.match(exportMarkdown(first), /10\.1371\/journal\.pone\.0314610/);
});

test("selected theory controls proposal constructs without an implicit default", () => {
  const state = completedCase();
  state.answers.theory.choices = ["tpb"];
  assert.match(theoryMechanism(state), /Subjective Norms/);
  assert.equal(
    caseToProgram(state).stages[3].fields["Selected theory"],
    "Theory of Planned Behavior",
  );
  state.answers.theory.choices = ["hbm"];
  assert.match(theoryMechanism(state), /Perceived Barriers/);
  delete state.answers.theory;
  assert.match(theoryMechanism(state), /Select a theory/);
});
