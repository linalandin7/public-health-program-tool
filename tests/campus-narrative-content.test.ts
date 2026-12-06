import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { campusContent } from "../lib/pie-narrative/scenarios/campus-connections-content";
import { campusConnections } from "../lib/pie-narrative/scenarios/campus-connections";
import {
  beginSimulation,
  continueSimulation,
  parseSimulation,
  presentScreen,
  scenarioErrors,
  selectResponse,
} from "../lib/pie-narrative/engine";
import {
  evaluationApproaches,
  responseIds,
  type EvaluationApproach,
  type ResponseId,
  type SimulationState,
} from "../lib/pie-narrative/types";
const story = campusConnections;
function take(state: SimulationState, response: ResponseId): SimulationState {
  return continueSimulation(story, selectResponse(story, state, response));
}
function reach(target: string, evaluation: EvaluationApproach = "process") {
  const queue = [beginSimulation(story)],
    seen = new Set<string>();
  while (queue.length) {
    const state = queue.shift()!;
    if (state.currentScreenId === target) return state;
    if (state.phase === "ending") continue;
    const key = `${state.currentScreenId}:${state.selectedIntervention}:${state.selectedEvaluationApproach}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const options =
      state.currentScreenId === "5"
        ? [responseIds[evaluationApproaches.indexOf(evaluation)]]
        : responseIds;
    for (const option of options) queue.push(take(state, option));
  }
  throw new Error(`Cannot reach ${target} with ${evaluation}`);
}
test("all 92 response labels and insights match the imported source fingerprints in source order", () => {
  const ids = [
    "1",
    "2A",
    "2B",
    "2C",
    "2D",
    "3A",
    "3B",
    "4A",
    "4B",
    "5",
    "6A",
    "6B",
    "6C",
    "6D",
    "7A",
    "7B",
    "8A",
    "8B",
    "9A",
    "9B",
    "9C",
    "10A",
    "10B",
  ];
  const responses = ids.flatMap((id) => story.screens[id].responses);
  assert.equal(responses.length, 92);
  const digest = (values: string[]) =>
    createHash("sha256").update(values.join("\n")).digest("hex");
  assert.equal(
    digest(responses.map((response) => response.label)),
    campusContent.responseTextSha256,
  );
  assert.equal(
    digest(responses.map((response) => response.insight)),
    campusContent.insightTextSha256,
  );
  assert.ok(
    responses.every((response, i) => response.id === responseIds[i % 4]),
  );
  assert.deepEqual(scenarioErrors(story, true), []);
});
test("the 12 authored evaluation panels show their own finding and limitation without other panels", () => {
  for (const id of ["9A", "9B", "9C"])
    for (const evaluation of evaluationApproaches) {
      const state = reach(id, evaluation);
      const shown = presentScreen(story, state)!;
      assert.deepEqual(
        shown.findings,
        story.screens[id].evaluationFindings![evaluation].map(
          (block) => block.text,
        ),
      );
      assert.equal(shown.findings.length, 2);
      assert.ok(shown.findings[0].startsWith("Key findings:"));
      assert.ok(shown.findings[1].startsWith("Limitation:"));
      if (evaluation === "process")
        assert.ok(/cannot|does not/.test(shown.findings[1]));
      assert.equal(shown.afterFindings.length, 1);
    }
});
test("a prior student-engagement choice changes the opening, without showing other conditional passages", () => {
  let state = take(beginSimulation(story), "A");
  state = take(state, "B");
  const shown = presentScreen(story, state)!;
  assert.equal(state.currentScreenId, "3A");
  assert.ok(
    shown.narrative.some((line) =>
      line.includes("Additional conversations have provided a wider range"),
    ),
  );
  assert.ok(
    !shown.narrative.some((line) =>
      line.includes("Your student advisory group has helped"),
    ),
  );
});
test("authored emails keep their sender and subject, and the phone-message scene uses text styling", () => {
  const email = presentScreen(story, reach("5"))!.dialogue.find(
    (line) => line.name === "Dr. Morgan",
  )!;
  assert.equal(email.format, "email");
  assert.equal(email.subject, "Congratulations on the launch!");
  assert.ok(
    email.lines[0].startsWith(
      "Congratulations on getting everything up and running!",
    ),
  );
  const proposal = presentScreen(story, reach("3B"))!.dialogue.find(
    (line) => line.name === "Dr. Morgan",
  )!;
  assert.equal(proposal.format, "email");
  const message = presentScreen(story, reach("6A"))!.dialogue.find(
    (line) => line.name === "Jordan",
  )!;
  assert.equal(message.format, "text-message");
  assert.equal(
    message.lines[0],
    "Hey! Do you have a minute? Midterms are kicking my butt right now.",
  );
});
test("consequences appear only after Continue, and long-term dialogue remembers the preceding results screen", () => {
  const before = reach("6A");
  const selected = selectResponse(story, before, "A");
  const consequence = story.screens["6A"].responses[0].consequence!;
  assert.ok(
    !presentScreen(story, selected)!.responses.some((response) =>
      response.label.includes(consequence),
    ),
  );
  assert.equal(
    presentScreen(story, continueSimulation(story, selected))!.arrival,
    consequence,
  );
  for (const id of ["9A", "9B", "9C"]) {
    const after = take(reach(id), "A");
    const morgan = presentScreen(story, after)!.dialogue.find(
      (dialogue) => dialogue.name === "Dr. Morgan",
    )!;
    assert.equal(morgan.lines.length, 2);
    assert.ok(
      morgan.lines[0].includes(
        id === "9A"
          ? "Your findings are encouraging"
          : id === "9B"
            ? "Although there are areas"
            : "While the initial initiative",
      ),
    );
  }
});
test("all three real endings are reachable after ten decisions and remember the actual sustainability response", () => {
  const endings = new Set<string>(),
    seen = new Set<string>();
  function walk(state: SimulationState) {
    if (state.phase === "ending") {
      assert.equal(state.history.length, 10);
      const final = state.history.at(-1)!;
      assert.equal(
        state.finalSustainabilityStrategy,
        story.screens[final.screenId].responses.find(
          (response) => response.id === final.responseId,
        )!.label,
      );
      assert.deepEqual(parseSimulation(JSON.stringify(state), story), state);
      endings.add(state.endingId!);
      return;
    }
    const key = `${state.currentScreenId}:${state.selectedIntervention}:${state.selectedEvaluationApproach}`;
    if (seen.has(key)) return;
    seen.add(key);
    for (const response of responseIds) walk(take(state, response));
  }
  walk(beginSimulation(story));
  assert.deepEqual([...endings].sort(), ["ending-1", "ending-2", "ending-3"]);
});

test("theory-based insight names only the constructs for the selected intervention", () => {
  const expected = [
    "Observational learning and social support",
    "Self-efficacy and behavioral capability",
    "Self-regulation and reinforcement",
    "Behavioral capability and outcome expectations",
  ];
  responseIds.forEach((response, index) => {
    let state = take(reach("3A"), response);
    state = take(state, "A");
    const insight = presentScreen(
      story,
      selectResponse(story, state, "D"),
    )!.selectedInsight!;
    assert.ok(insight.includes(expected[index]));
    assert.ok(
      expected
        .filter((_, other) => other !== index)
        .every((text) => !insight.includes(text)),
    );
  });
});
