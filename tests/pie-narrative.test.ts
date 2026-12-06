import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  beginSimulation,
  canPlayScenario,
  conditionMatches,
  continueSimulation,
  narrativeStorageKey,
  newSimulation,
  parseSimulation,
  presentScreen,
  scenarioErrors,
  selectResponse,
} from "../lib/pie-narrative/engine";
import { scenarioForLaunch } from "../lib/pie-narrative/catalog";
import { infrastructurePreview } from "../lib/pie-narrative/infrastructure-preview";
import { campusConnections } from "../lib/pie-narrative/scenarios/campus-connections";
import {
  responseIds,
  type ResponseId,
  type Scenario,
  type SimulationState,
} from "../lib/pie-narrative/types";
import { CharacterDialogue } from "../app/components/NarrativeSimulation";

const preview = infrastructurePreview(campusConnections);
const routeSpec: Record<string, string[]> = {
  "1": ["2A", "2B", "2C", "2D"],
  "2A": ["3A", "3A", "3B", "3B"],
  "2B": ["3A", "3B", "3B", "3A"],
  "2C": ["3A", "3B", "3B", "3A"],
  "2D": ["3A", "3B", "3B", "3A"],
  "3A": ["4A", "4B", "4B", "4A"],
  "3B": ["4B", "4A", "4B", "4A"],
  "4A": ["5", "5", "5", "5"],
  "4B": ["5", "5", "5", "5"],
  "6A": ["7A", "7A", "7B", "7B"],
  "6B": ["7B", "7A", "7A", "7B"],
  "6C": ["7A", "7B", "7B", "7A"],
  "6D": ["7A", "7B", "7A", "7B"],
  "7A": ["8A", "8B", "8A", "8B"],
  "7B": ["8B", "8B", "8A", "8A"],
  "8A": ["9A", "9B", "9B", "9C"],
  "8B": ["9B", "9A", "9C", "9B"],
  "9A": ["10A", "10A", "10A", "10B"],
  "9B": ["10A", "10B", "10B", "10A"],
  "9C": ["10A", "10B", "10B", "10A"],
  "10A": ["ending-2", "ending-1", "ending-2", "ending-3"],
  "10B": ["ending-3", "ending-1", "ending-2", "ending-2"],
};
function advance(
  state: SimulationState,
  choice: ResponseId = "A",
  scenario: Scenario = preview,
) {
  return continueSimulation(scenario, selectResponse(scenario, state, choice));
}
function arrive(id: string): SimulationState {
  const queue = [beginSimulation(preview)];
  const visited = new Set<string>();
  while (queue.length) {
    const state = queue.shift()!;
    if (state.currentScreenId === id) return state;
    const key = `${state.currentScreenId}:${state.selectedIntervention}`;
    if (visited.has(key) || state.phase === "ending") continue;
    visited.add(key);
    responseIds.forEach((choice) => queue.push(advance(state, choice)));
  }
  throw new Error(`Unreachable ${id}`);
}

test("authored scenario contains 23 complete screens and 92 responses, with valid content", () => {
  assert.equal(Object.keys(campusConnections.screens).length, 23);
  assert.deepEqual(scenarioErrors(campusConnections, true), []);
  assert.equal(canPlayScenario(campusConnections), true);
  assert.equal(
    Object.values(campusConnections.screens).flatMap(
      (screen) => screen.responses,
    ).length,
    92,
  );
  assert.equal(campusConnections.introduction.length, 3);
  assert.equal(campusConnections.status, "ready");
});

test("each fixed response matches the user routing table", () => {
  for (const [id, targets] of Object.entries(routeSpec)) {
    const state = arrive(id);
    responseIds.forEach((choice, i) => {
      const result = advance(state, choice);
      assert.equal(
        result.currentScreenId ?? result.endingId,
        targets[i],
        `${id}:${choice}`,
      );
    });
  }
});
test("all 23 screens and 3 endings are reachable; all 1,048,576 paths have exactly ten decisions", () => {
  const visited = new Set<string>(),
    endings = new Set<string>(),
    memo = new Map<string, number>();
  function paths(state: SimulationState): number {
    if (state.phase === "ending") {
      assert.equal(state.history.length, 10);
      assert.equal(state.currentDecisionLevel, 10);
      assert.ok(state.finalSustainabilityStrategy);
      endings.add(state.endingId!);
      return 1;
    }
    visited.add(state.currentScreenId!);
    assert.equal(state.history.length + 1, state.currentDecisionLevel);
    const key = `${state.currentScreenId}:${state.selectedIntervention}:${state.selectedEvaluationApproach}`;
    if (memo.has(key)) return memo.get(key)!;
    const count = responseIds.reduce(
      (sum, choice) => sum + paths(advance(state, choice)),
      0,
    );
    memo.set(key, count);
    return count;
  }
  assert.equal(paths(beginSimulation(preview)), 4 ** 10);
  assert.equal(visited.size, 23);
  assert.deepEqual([...endings].sort(), ["ending-1", "ending-2", "ending-3"]);
});
test("screen 5 routes by intervention from both intervention screens, independent of evaluation choice", () => {
  const interventionRoutes = {
    "3A": ["6A", "6C", "6B", "6D"],
    "3B": ["6B", "6A", "6C", "6D"],
  };
  for (const id of ["3A", "3B"] as const)
    responseIds.forEach((choice, i) => {
      let state = advance(arrive(id), choice);
      state = advance(state); // Recruitment to the shared milestone.
      assert.equal(state.currentScreenId, "5");
      responseIds.forEach((evaluation) => {
        const result = advance(state, evaluation);
        assert.equal(result.currentScreenId, interventionRoutes[id][i]);
        assert.equal(result.selectedIntervention, state.selectedIntervention);
        assert.ok(result.selectedEvaluationApproach);
      });
    });
});
test("all 3 results screens select exactly the findings for each of the 4 evaluation approaches", () => {
  const approaches = [
    "process",
    "participant-experiences",
    "behavioral-outcome",
    "theory-based",
  ] as const;
  for (const id of ["9A", "9B", "9C"])
    for (const approach of approaches) {
      const state = { ...arrive(id), selectedEvaluationApproach: approach };
      assert.deepEqual(
        presentScreen(preview, state)!.findings,
        preview.screens[id].evaluationFindings![approach].map(
          (block) => block.text,
        ),
      );
      assert.equal(presentScreen(preview, state)!.findings.length, 1);
    }
});
test("conditional narrative and dialogue use earlier choices, intervention and evaluation memory", () => {
  const fixture = structuredClone(preview);
  const state = arrive("5");
  const earlier = state.history[0];
  fixture.screens["5"].narrative = [
    {
      text: "Visible fixture narrative",
      when: {
        all: [
          { chose: earlier },
          { interventionIs: state.selectedIntervention! },
        ],
      },
    },
    { text: "Hidden fixture narrative", when: { not: { chose: earlier } } },
  ];
  fixture.screens["5"].dialogue = [
    {
      characterId: "maya",
      lines: [
        { text: "Visible fixture dialogue", when: { chose: earlier } },
        {
          text: "Hidden fixture dialogue",
          when: { evaluationIs: "theory-based" },
        },
      ],
    },
  ];
  const content = presentScreen(fixture, state)!;
  assert.deepEqual(content.narrative, ["Visible fixture narrative"]);
  assert.equal(content.dialogue[0].name, "Maya");
  assert.deepEqual(content.dialogue[0].lines, ["Visible fixture dialogue"]);
  assert.equal(
    conditionMatches(
      { any: [{ chose: earlier }, { evaluationIs: "process" }] },
      state,
    ),
    true,
  );
});
test("response selection exposes only its insight and Continue commits one decision immutably", () => {
  const fixture = structuredClone(preview);
  fixture.screens["1"].responses.forEach((response) => {
    response.insight = `Fixture insight ${response.id}`;
  });
  const state = beginSimulation(fixture),
    copy = structuredClone(state);
  assert.equal(presentScreen(fixture, state)!.selectedInsight, null);
  assert.ok(
    presentScreen(fixture, state)!.responses.every(
      (response) => !("insight" in response) && !("destination" in response),
    ),
  );
  assert.throws(() => continueSimulation(fixture, state));
  const selected = selectResponse(fixture, state, "B");
  assert.equal(selected.history.length, 0);
  assert.equal(
    presentScreen(fixture, selected)!.selectedInsight,
    "Fixture insight B",
  );
  assert.equal(continueSimulation(fixture, selected).history.length, 1);
  assert.deepEqual(state, copy);
});
test("saving pending choices, evaluation memory and endings round-trips through route replay", () => {
  let state = selectResponse(preview, beginSimulation(preview), "B");
  assert.deepEqual(parseSimulation(JSON.stringify(state), preview), state);
  state = continueSimulation(preview, state);
  while (state.phase === "decision") {
    state = advance(state, state.currentScreenId === "5" ? "D" : "B");
    assert.deepEqual(parseSimulation(JSON.stringify(state), preview), state);
  }
  assert.equal(state.selectedEvaluationApproach, "theory-based");
  assert.ok(state.finalSustainabilityStrategy);
});
test("corrupt, foreign, revision-mismatched and tampered history/memory are rejected", () => {
  const state = advance(beginSimulation(preview));
  const changes = [
    (value: any) => {
      value.version = 2;
    },
    (value: any) => {
      value.scenarioId = "mountain-table";
    },
    (value: any) => {
      value.scenarioRevision = "other";
    },
    (value: any) => {
      value.currentScreenId = "10A";
    },
    (value: any) => {
      value.history[0].screenId = "2A";
    },
    (value: any) => {
      value.selectedIntervention = "digital-education";
    },
    (value: any) => {
      value.currentDecisionLevel = 9;
    },
    (value: any) => {
      value.endingId = "ending-1";
    },
    (value: any) => {
      value.selectedResponseId = "E";
    },
  ];
  for (const change of changes) {
    const bad = structuredClone(state);
    change(bad);
    assert.throws(() => parseSimulation(JSON.stringify(bad), preview));
  }
  assert.throws(() => parseSimulation("{broken", preview));
});
test("Play Again resets all previous decisions and memory; old case data uses distinct keys", () => {
  let state = beginSimulation(preview);
  while (state.phase === "decision") state = advance(state);
  assert.equal(state.history.length, 10);
  const reset = newSimulation(preview);
  assert.deepEqual(reset.history, []);
  assert.equal(reset.phase, "introduction");
  for (const key of [
    "selectedResponseId",
    "selectedIntervention",
    "selectedEvaluationApproach",
    "finalSustainabilityStrategy",
    "endingId",
  ] as const)
    assert.equal(reset[key], null);
  assert.notEqual(
    narrativeStorageKey(preview),
    narrativeStorageKey(campusConnections),
  );
  assert.notEqual(
    narrativeStorageKey(preview),
    "phpl.pie-lab.campus-connections.v1",
  );
});
test("authored cases launch their own stories, and unknown cases cannot launch placeholders", () => {
  assert.equal(
    scenarioForLaunch("campus-connections", false)?.revision,
    "story-v1",
  );
  assert.notEqual(
    scenarioForLaunch("campus-connections", false)?.revision,
    "infrastructure-preview-v1",
  );
  assert.ok(scenarioForLaunch("campus-connections", true));
  for (const id of ["mountain-table", "heat-ready"]) {
    assert.equal(scenarioForLaunch(id, false)?.id, id);
    assert.equal(scenarioForLaunch(id, false)?.revision, "story-v1");
  }
  for (const id of ["not-a-case"]) {
    assert.equal(scenarioForLaunch(id, false), null);
    assert.equal(scenarioForLaunch(id, true), null);
  }
});
test("authoring validation rejects missing text, unknown characters, bad routes and future conditions", () => {
  assert.deepEqual(scenarioErrors(preview, true), []);
  const bad = structuredClone(preview);
  bad.screens["1"].responses[0].destination = { screenId: "10A" };
  bad.screens["1"].dialogue[0].characterId = "unknown";
  bad.screens["1"].narrative[0].when = {
    chose: { screenId: "10A", responseId: "A" },
  };
  bad.screens["1"].responses[1].insight = "";
  assert.ok(scenarioErrors(bad, true).length >= 4);
});
test("dialogue component consistently names the character and role, and escapes authored text", () => {
  const html = renderToStaticMarkup(
    createElement(CharacterDialogue, {
      name: "Maya",
      role: "Commuter Student",
      lines: ["<script>not code</script>"],
    }),
  );
  assert.ok(html.includes("Maya") && html.includes("Commuter Student"));
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!html.includes("<script>"));
});

test("selected insights can include intervention-dependent constructs without exposing other responses", () => {
  const fixture = structuredClone(preview);
  const state = arrive("5");
  const response = fixture.screens["5"].responses.find(
    (item) => item.id === "D",
  )!;
  response.insightVariants = [
    {
      text: "Relevant construct fixture.",
      when: { interventionIs: state.selectedIntervention! },
    },
    {
      text: "Hidden construct fixture.",
      when: { not: { interventionIs: state.selectedIntervention! } },
    },
  ];
  assert.equal(presentScreen(fixture, state)!.selectedInsight, null);
  const selected = presentScreen(fixture, selectResponse(fixture, state, "D"))!;
  assert.ok(selected.selectedInsight!.includes("Relevant construct fixture."));
  assert.ok(!selected.selectedInsight!.includes("Hidden construct fixture."));
});

test("four recurring characters retain distinct portraits and every decision and ending has an illustration", () => {
  assert.equal(
    new Set(
      Object.values(campusConnections.characters).map(
        (character) => character.portrait,
      ),
    ).size,
    4,
  );
  assert.ok(
    Object.values(campusConnections.characters).every(
      (character) => !!character.portrait,
    ),
  );
  assert.ok(
    Object.values(campusConnections.screens).every(
      (screen) => !!screen.illustration,
    ),
  );
  assert.equal(
    new Set(
      Object.values(campusConnections.endings).map(
        (ending) => ending.illustration,
      ),
    ).size,
    3,
  );
});
test("email and text presentation metadata survives conditional presentation and renders with recognizable message styling", () => {
  const email = renderToStaticMarkup(
    createElement(CharacterDialogue, {
      name: "Dr. Morgan",
      role: "Student Affairs Director",
      portrait: "morgan",
      format: "email",
      subject: "Subject fixture",
      lines: ["Email body fixture."],
    }),
  );
  assert.ok(
    email.includes("story-dialogue-email") &&
      email.includes("From") &&
      email.includes("Subject fixture"),
  );
  assert.ok(email.includes("Portrait of Dr. Morgan"));
  const message = renderToStaticMarkup(
    createElement(CharacterDialogue, {
      name: "Jordan",
      role: "Student Organization Leader",
      portrait: "jordan",
      format: "text-message",
      lines: ["Text body fixture."],
    }),
  );
  assert.ok(
    message.includes("story-dialogue-text-message") &&
      message.includes("Text Message"),
  );
  const shown = presentScreen(preview, beginSimulation(preview))!;
  assert.equal(shown.dialogue[0].format, "email");
  assert.equal(shown.dialogue[0].subject, "Email subject preview");
  assert.ok(shown.illustration);
});
