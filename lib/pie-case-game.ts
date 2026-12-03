import { newProject, type Project } from './model';
import { getPieCase, pieSteps, type CaseId } from './pie-cases';

export type GameAnswer = { choice: string | null; reviewed: boolean; note: string };
export type GameProgress = { version: 1; caseId: CaseId; started: boolean; current: number; answers: GameAnswer[] };
export const gameStorageKey = (id: CaseId) => `phpl.pie-lab.${id}.v1`;
export function newGame(id: CaseId): GameProgress {
  getPieCase(id);
  return { version: 1, caseId: id, started: false, current: 0, answers: pieSteps.map(() => ({ choice: null, reviewed: false, note: '' })) };
}
export const reviewedDecisions = (game: GameProgress) => game.answers.filter((answer) => answer.reviewed).length;
export const gameComplete = (game: GameProgress) => reviewedDecisions(game) === pieSteps.length;
export function decisionFor(game: GameProgress, index: number) {
  return getPieCase(game.caseId).steps[index]?.choices.find((item) => item.id === game.answers[index]?.choice);
}
export function gameScore(game: GameProgress) {
  return game.answers.reduce((sum, answer, i) => sum + (answer.reviewed ? (decisionFor(game, i)?.points ?? 0) : 0), 0);
}
export function chooseDecision(game: GameProgress, index: number, id: string): GameProgress {
  if (!Number.isInteger(index) || index < 0 || index >= pieSteps.length || index > reviewedDecisions(game)) throw new Error('Review the earlier decision first.');
  if (!getPieCase(game.caseId).steps[index].choices.some((choice) => choice.id === id)) throw new Error('Unknown choice.');
  if (game.answers[index].choice === id) return game;
  return { ...game, current: index, answers: game.answers.map((answer, i) => i < index ? answer : { ...answer, choice: i === index ? id : answer.choice, reviewed: false }) };
}
export function reviewDecision(game: GameProgress, index: number): GameProgress {
  if (!Number.isInteger(index) || index < 0 || index >= pieSteps.length || index > reviewedDecisions(game) || !decisionFor(game, index)) throw new Error('Choose a response and review earlier decisions first.');
  return { ...game, answers: game.answers.map((answer, i) => i === index ? { ...answer, reviewed: true } : answer) };
}
export function parseGame(raw: string, id: CaseId): GameProgress {
  const value = JSON.parse(raw);
  const scenario = getPieCase(id);
  if (!value || value.version !== 1 || value.caseId !== id || typeof value.started !== 'boolean' || !Number.isInteger(value.current) || value.current < 0 || value.current > 7 || !Array.isArray(value.answers) || value.answers.length !== 7) throw new Error('Saved case format is not supported.');
  let gap = false;
  value.answers.forEach((answer: GameAnswer, index: number) => {
    if (!answer || typeof answer.reviewed !== 'boolean' || typeof answer.note !== 'string' || answer.note.length > 10000 || (answer.choice !== null && (typeof answer.choice !== 'string' || !scenario.steps[index].choices.some((choice) => choice.id === answer.choice))) || (answer.reviewed && !answer.choice)) throw new Error('Saved decision is not valid.');
    if (gap && answer.reviewed) throw new Error('Saved reviews are out of sequence.');
    if (!answer.reviewed) gap = true;
  });
  if (value.current > reviewedDecisions(value) || (!value.started && (value.current !== 0 || reviewedDecisions(value) > 0))) throw new Error('Saved case position is not valid.');
  return value as GameProgress;
}
export function gameDebrief(game: GameProgress) {
  const scenario = getPieCase(game.caseId);
  const notes = [scenario.takeaway];
  const weak = game.answers.flatMap((answer, i) => answer.reviewed && (decisionFor(game, i)?.points ?? 0) < 2 ? [pieSteps[i]] : []);
  if (weak.length) notes.push(`Revisit these decisions: ${weak.join('; ')}. Read the feedback, then test a stronger fit. Changing an earlier choice asks you to review later decisions again.`);
  if ((decisionFor(game, 4)?.points ?? 0) < 2 && (decisionFor(game, 6)?.points ?? 0) === 2) notes.push('Your evaluation choice is stronger than the intervention pathway. Good measurement cannot compensate for an intervention that misses the case’s main barriers.');
  if ((decisionFor(game, 5)?.points ?? 0) < 2) notes.push('The resource challenge remains a delivery risk. Reconfirm the adapted offer before interpreting the proposed results.');
  notes.push('These are prewritten learning consequences, not predicted health outcomes. Several real-world approaches may be defensible when supported by evidence and community input.');
  return notes;
}
export function gameReport(game: GameProgress): string {
  const scenario = getPieCase(game.caseId);
  return [scenario.title, 'Fictional PIE Lab learning exercise', scenario.location, scenario.population, scenario.mission,
    `Reviewed: ${reviewedDecisions(game)} / 7. Case-fit score: ${gameScore(game)} / 14.`,
    ...pieSteps.flatMap((title, i) => {
      const decision = decisionFor(game, i);
      return [`\n${i + 1}. ${title}`, decision?.label ?? 'No decision yet', game.answers[i].reviewed ? decision?.feedback ?? '' : 'Feedback not reviewed yet', game.answers[i].note ? `Your reflection: ${game.answers[i].note}` : ''];
    }), '\nDebrief', ...gameDebrief(game),
  ].join('\n');
}
export function gameToProgram(game: GameProgress): Project {
  if (!gameComplete(game)) throw new Error('Complete the case before creating a program draft.');
  const scenario = getPieCase(game.caseId);
  const project = newProject(`${scenario.title} — Fictional Case`);
  project.example = true;
  const output = (i: number) => `${pieSteps[i]}\n${decisionFor(game, i)?.label}\nLearning feedback: ${decisionFor(game, i)?.feedback}${game.answers[i].note ? `\nLearner reflection: ${game.answers[i].note}` : ''}`;
  project.stages[0].fields = { ...project.stages[0].fields, 'Public health issue': scenario.topic, 'Target population': scenario.population, 'Geographic setting': scenario.location, 'Preliminary program goal': scenario.mission };
  project.stages[0].output = output(0);
  project.stages[1].fields['Community resources'] = scenario.assets.join('\n');
  project.stages[1].fields['Environmental and structural barriers'] = scenario.conditions.join('\n');
  project.stages[1].output = `${output(2)}\n\n${output(3)}`;
  project.stages[2].output = `${output(1)}\nCase packet: ${scenario.evidence.join('\n')}\nFictional notes are not published evidence.`;
  project.stages[5].fields['Proposed activities'] = decisionFor(game, 4)?.label ?? '';
  project.stages[5].fields['Evidence status'] = 'Theory-informed proposal';
  project.stages[5].output = output(4);
  project.stages[7].output = `${output(5)}\nResource challenge: ${scenario.challenge}`;
  project.stages[8].output = `${output(6)}\n\n${gameDebrief(game).join('\n')}`;
  // These are learner decisions in a fictional case, not reviewed real-world plans.
  project.stages.forEach((stage) => { stage.reviewed = false; });
  return project;
}
