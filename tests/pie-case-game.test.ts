import assert from 'node:assert/strict';
import test from 'node:test';
import { pieCases, pieSteps } from '../lib/pie-cases';
import { chooseDecision, decisionFor, gameComplete, gameReport, gameScore, gameStorageKey, gameToProgram, newGame, parseGame, reviewedDecisions, reviewDecision, type GameProgress } from '../lib/pie-case-game';
import { parseProjects } from '../lib/model';

function finish(id = pieCases[0].id): GameProgress {
  let game = { ...newGame(id), started: true };
  pieCases.find((item) => item.id === id)!.steps.forEach((step, i) => {
    game = chooseDecision(game, i, step.choices.find((option) => option.points === 2)!.id);
    game = reviewDecision(game, i);
  });
  return { ...game, current: 7 };
}
test('each distinct case has seven decisions, unique choices and achievable 14-point score', () => {
  assert.equal(new Set(pieCases.map((item) => item.population)).size, 3);
  assert.equal(new Set(pieCases.map((item) => item.location)).size, 3);
  assert.equal(new Set(pieCases.map((item) => item.topic)).size, 3);
  for (const scenario of pieCases) {
    assert.equal(scenario.steps.length, pieSteps.length);
    scenario.steps.forEach((step) => {
      assert.equal(new Set(step.choices.map((choice) => choice.id)).size, step.choices.length);
      assert.ok(step.choices.every((choice) => choice.points >= 0 && choice.points <= 2 && choice.feedback.length > 30));
    });
    const game = finish(scenario.id);
    assert.equal(gameScore(game), 14);
    assert.equal(gameComplete(game), true);
    assert.deepEqual(parseGame(JSON.stringify(game), scenario.id), game);
  }
});
test('scores require review; repeated checking cannot accumulate points', () => {
  const id = pieCases[0].id;
  const chosen = chooseDecision({ ...newGame(id), started: true }, 0, 'access');
  assert.equal(gameScore(chosen), 0);
  const reviewed = reviewDecision(chosen, 0);
  assert.equal(gameScore(reviewDecision(reviewed, 0)), 2);
  assert.equal(gameScore(reviewed), 2);
});
test('earlier revisions preserve later choices and notes but invalidate later reviews and score', () => {
  const original = finish(); original.answers[5].note = 'Keep this delivery reasoning';
  const before = structuredClone(original);
  const changed = chooseDecision(original, 2, 'staff');
  assert.deepEqual(original, before);
  assert.equal(reviewedDecisions(changed), 2);
  assert.equal(gameScore(changed), 4);
  assert.equal(gameComplete(changed), false);
  assert.equal(changed.answers[5].note, 'Keep this delivery reasoning');
  assert.equal(changed.answers[5].choice, original.answers[5].choice);
  assert.equal(changed.current, 2);
  assert.deepEqual(parseGame(JSON.stringify(changed), changed.caseId), changed);
});
test('future steps and invalid case choices cannot be reviewed', () => {
  const blank = newGame('campus-connections');
  assert.throws(() => reviewDecision(blank, 0));
  assert.throws(() => chooseDecision(blank, 3, 'options'));
  assert.throws(() => chooseDecision(blank, 0, 'not-a-choice'));
  assert.throws(() => reviewDecision(blank, 10));
});
test('case progress has isolated storage keys and rejects foreign or malformed data', () => {
  assert.equal(new Set(pieCases.map((item) => gameStorageKey(item.id))).size, 3);
  const campus = finish();
  assert.throws(() => parseGame(JSON.stringify(campus), 'mountain-table'));
  for (const mutate of [
    (g: any) => { g.current = 8; },
    (g: any) => { g.answers[0].choice = 'fabricated'; },
    (g: any) => { g.answers[0].reviewed = false; },
    (g: any) => { g.version = 2; },
    (g: any) => { g.answers[0].note = 42; },
    (g: any) => { g.started = false; },
  ]) { const bad = structuredClone(campus); mutate(bad); assert.throws(() => parseGame(JSON.stringify(bad), 'campus-connections')); }
});
test('all three completed cases create separate compatible, unreviewed fictional program drafts', () => {
  for (const scenario of pieCases) {
    const game = finish(scenario.id);
    const before = structuredClone(game);
    const first = gameToProgram(game), second = gameToProgram(game);
    assert.notEqual(first.id, second.id);
    assert.equal(first.example, true);
    assert.equal(first.stages.length, 9);
    assert.equal(first.stages.every((stage) => !stage.reviewed), true);
    assert.equal(first.stages[0].fields['Target population'], scenario.population);
    assert.ok(first.stages[7].output.includes(scenario.challenge));
    assert.equal(parseProjects(JSON.stringify([first]))[0].id, first.id);
    assert.deepEqual(game, before);
    assert.ok(gameReport(game).includes(decisionFor(game, 6)!.feedback));
    assert.ok(gameReport(game).includes('not predicted health outcomes'));
  }
  assert.throws(() => gameToProgram(newGame('campus-connections')));
});
