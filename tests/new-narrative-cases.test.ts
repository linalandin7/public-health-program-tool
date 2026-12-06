import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mountainTable } from "../lib/pie-narrative/scenarios/mountain-table";
import { heatReady } from "../lib/pie-narrative/scenarios/heat-ready";
import {
  beginSimulation,
  continueSimulation,
  selectResponse,
  scenarioErrors,
  parseSimulation,
  narrativeStorageKey,
  presentScreen,
} from "../lib/pie-narrative/engine";
import { responseIds, type SimulationState } from "../lib/pie-narrative/types";
import {
  CharacterPortrait,
  StoryIllustration,
} from "../app/components/NarrativeArtwork";

for (const scenario of [mountainTable, heatReady]) {
  test(`${scenario.title}: complete authored content and distinct cast`, () => {
    assert.deepEqual(scenarioErrors(scenario, true), []);
    assert.equal(Object.keys(scenario.screens).length, 23);
    assert.equal(Object.keys(scenario.characters).length, 4);
    assert.equal(
      new Set(Object.values(scenario.characters).map((c) => c.name)).size,
      4,
    );
    for (const screen of Object.values(scenario.screens)) {
      assert.equal(screen.responses.length, 4);
      assert.ok(screen.narrative.length && screen.dialogue.length);
      for (const response of screen.responses) {
        assert.ok(response.label.length > 35);
        assert.ok(response.insight.length > 110);
      }
      if (screen.level === 9)
        assert.equal(Object.keys(screen.evaluationFindings!).length, 4);
    }
    const serialized = JSON.stringify(scenario);
    for (const campusName of ["Morgan", "Jordan", "Alvin", "Portland"])
      assert.ok(!serialized.includes(campusName));
  });
  test(`${scenario.title}: all routes terminate after ten decisions; all strategies, evaluations and endings reachable`, () => {
    const queue = [beginSimulation(scenario)];
    const visited = new Set<string>(),
      screens = new Set<string>(),
      endings = new Set<string>(),
      strategies = new Set<string>(),
      evaluations = new Set<string>();
    while (queue.length) {
      const state = queue.pop()!;
      const key = [
        state.currentScreenId,
        state.selectedIntervention,
        state.selectedEvaluationApproach,
        state.endingId,
      ].join("|");
      if (visited.has(key)) continue;
      visited.add(key);
      assert.deepEqual(parseSimulation(JSON.stringify(state), scenario), state);
      if (state.phase === "ending") {
        assert.equal(state.history.length, 10);
        endings.add(state.endingId!);
        continue;
      }
      screens.add(state.currentScreenId!);
      const presented = presentScreen(scenario, state)!;
      assert.ok(presented);
      for (const id of responseIds) {
        const selected = selectResponse(scenario, state, id);
        assert.equal(selected.history.length, state.history.length);
        assert.ok(presentScreen(scenario, selected));
        const next = continueSimulation(scenario, selected);
        assert.equal(next.history.length, state.history.length + 1);
        if (next.selectedIntervention)
          strategies.add(next.selectedIntervention);
        if (next.selectedEvaluationApproach)
          evaluations.add(next.selectedEvaluationApproach);
        queue.push(next);
      }
    }
    assert.equal(screens.size, 23);
    assert.equal(endings.size, 3);
    assert.equal(strategies.size, 4);
    assert.equal(evaluations.size, 4);
  });
  test(`${scenario.title}: every character and case artwork renders locally`, () => {
    const portraits = Object.values(scenario.characters).map((c) =>
      renderToStaticMarkup(
        createElement(CharacterPortrait, {
          portrait: c.portrait,
          name: c.name,
        }),
      ),
    );
    assert.equal(new Set(portraits).size, 4);
    const art = renderToStaticMarkup(
      createElement(StoryIllustration, {
        scene: scenario.introductionIllustration,
      }),
    );
    assert.ok(art.includes('role="img"'));
    assert.ok(!art.includes("<image"));
  });
}
test("new case saves remain isolated from each other and Campus Connections", () => {
  const mountain = beginSimulation(mountainTable),
    heat = beginSimulation(heatReady);
  assert.notEqual(
    narrativeStorageKey(mountainTable),
    narrativeStorageKey(heatReady),
  );
  assert.throws(() => parseSimulation(JSON.stringify(mountain), heatReady));
  assert.throws(() => parseSimulation(JSON.stringify(heat), mountainTable));
});

// Regression: configured skin colors must reach the rendered face, rather than
// all truthy palette values accidentally taking one conditional branch.
test("the twelve character portraits render a broad range of distinct face palettes", () => {
  const ids = [
    "morgan",
    "jordan",
    "alex",
    "maya",
    "asha",
    "harjit",
    "simran",
    "ravi",
    "elena",
    "luis",
    "camila",
    "mateo",
  ];
  const faceColors = ids.map((id) => {
    const markup = renderToStaticMarkup(
      createElement(CharacterPortrait, { portrait: id, name: id }),
    );
    const face = markup.match(
      /<ellipse[^>]*cx="48"[^>]*fill="(#[a-fA-F0-9]+)"/,
    );
    assert.ok(face, `Missing face for ${id}`);
    return face[1];
  });
  assert.equal(new Set(faceColors).size, 12);
});
