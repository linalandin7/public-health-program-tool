import {
  evaluationApproaches,
  interventions,
  responseIds,
  type Condition,
  type DecisionRecord,
  type NarrativeText,
  type ResponseId,
  type Scenario,
  type SimulationState,
} from "./types";

export const narrativeStorageKey = (scenario: Scenario) =>
  `phpl.pie-story.${scenario.id}.${scenario.revision}`;
export function conditionMatches(
  condition: Condition,
  state: SimulationState,
): boolean {
  if ("all" in condition)
    return condition.all.every((item) => conditionMatches(item, state));
  if ("any" in condition)
    return condition.any.some((item) => conditionMatches(item, state));
  if ("not" in condition) return !conditionMatches(condition.not, state);
  if ("interventionIs" in condition)
    return state.selectedIntervention === condition.interventionIs;
  if ("evaluationIs" in condition)
    return state.selectedEvaluationApproach === condition.evaluationIs;
  return state.history.some(
    (decision) =>
      decision.screenId === condition.chose.screenId &&
      decision.responseId === condition.chose.responseId,
  );
}
export const visibleText = (blocks: NarrativeText[], state: SimulationState) =>
  blocks
    .filter((block) => !block.when || conditionMatches(block.when, state))
    .map((block) => block.text);

/** Reject incomplete authored content before enabling a scenario. No generated fallback prose. */
export function scenarioErrors(
  scenario: Scenario,
  requireContent = false,
): string[] {
  const errors: string[] = [];
  const scenarioInterventions: readonly string[] =
    scenario.interventionIds ?? interventions;
  const screens = Object.values(scenario.screens);
  if (
    !scenario.id ||
    !scenario.revision ||
    !Number.isInteger(scenario.decisionCount) ||
    scenario.decisionCount < 1
  )
    errors.push("Scenario identity and decision count are required.");
  if (scenario.screens[scenario.entryScreenId]?.level !== 1)
    errors.push("The entry must be a level-one decision.");
  function validateCondition(condition: Condition, level: number): void {
    if ("all" in condition || "any" in condition) {
      const items = "all" in condition ? condition.all : condition.any;
      if (!items.length) errors.push("Conditional groups must not be empty.");
      items.forEach((item) => validateCondition(item, level));
    } else if ("not" in condition) validateCondition(condition.not, level);
    else if ("interventionIs" in condition) {
      if (!scenarioInterventions.includes(condition.interventionIs))
        errors.push("Unknown conditional intervention.");
    } else if ("evaluationIs" in condition) {
      if (!evaluationApproaches.includes(condition.evaluationIs))
        errors.push("Unknown conditional evaluation approach.");
    } else {
      const source = scenario.screens[condition.chose.screenId];
      if (
        !source ||
        source.level >= level ||
        !source.responses.some((item) => item.id === condition.chose.responseId)
      )
        errors.push("Conditions must reference a valid earlier decision.");
    }
  }
  function validateBlocks(blocks: NarrativeText[], level: number) {
    blocks.forEach((block) => {
      if (block.when) validateCondition(block.when, level);
      if (requireContent && !block.text.trim())
        errors.push("Narrative content is missing.");
    });
  }
  for (const screen of screens) {
    if (scenario.screens[screen.id] !== screen)
      errors.push("Screen keys must match their IDs.");
    if (
      !Number.isInteger(screen.level) ||
      screen.level < 1 ||
      screen.level > scenario.decisionCount
    )
      errors.push("Invalid decision level.");
    if (
      screen.responses.length !== 4 ||
      new Set(screen.responses.map((item) => item.id)).size !== 4 ||
      responseIds.some((id) => !screen.responses.some((item) => item.id === id))
    )
      errors.push("Each screen requires responses A, B, C, and D.");
    validateBlocks(screen.narrative, screen.level);
    validateBlocks(screen.continuation ?? [], screen.level);
    validateBlocks(screen.afterFindings ?? [], screen.level);
    screen.dialogue.forEach((dialogue) => {
      if (!scenario.characters[dialogue.characterId])
        errors.push("Unknown character.");
      validateBlocks(dialogue.lines, screen.level);
      if (requireContent && !dialogue.lines.length)
        errors.push("Character dialogue is missing.");
    });
    if (screen.evaluationFindings)
      for (const approach of evaluationApproaches) {
        const blocks = screen.evaluationFindings[approach];
        if (!Array.isArray(blocks))
          errors.push("Each evaluation approach requires its own findings.");
        else {
          validateBlocks(blocks, screen.level);
          if (requireContent && !blocks.length)
            errors.push("Evaluation findings are missing.");
        }
      }
    if (
      requireContent &&
      (!screen.title.trim() ||
        !screen.time.trim() ||
        !screen.prompt.trim() ||
        !screen.narrative.length ||
        !screen.dialogue.length)
    )
      errors.push("Screen story, dialogue, and prompt must be authored.");
    for (const response of screen.responses) {
      if (response.insightVariants)
        validateBlocks(response.insightVariants, screen.level);
      const destination = response.destination;
      if ("screenId" in destination || "byIntervention" in destination) {
        const targets =
          "screenId" in destination
            ? [destination.screenId]
            : scenarioInterventions.map((id) => destination.byIntervention[id]);
        if (
          targets.some((id) => scenario.screens[id]?.level !== screen.level + 1)
        )
          errors.push(
            "Every screen transition must advance exactly one decision level.",
          );
      } else if (
        !scenario.endings[destination.endingId] ||
        screen.level !== scenario.decisionCount
      )
        errors.push("Only the final decision can lead to a defined ending.");
      if (
        response.remembers?.intervention &&
        !scenarioInterventions.includes(response.remembers.intervention)
      )
        errors.push("Unknown intervention memory.");
      if (
        response.remembers?.evaluationApproach &&
        !evaluationApproaches.includes(response.remembers.evaluationApproach)
      )
        errors.push("Unknown evaluation memory.");
      if (
        requireContent &&
        (!response.label.trim() || !response.insight.trim())
      )
        errors.push(
          "Each response requires authored text and an educational insight.",
        );
    }
  }
  for (const ending of Object.values(scenario.endings))
    if (
      !ending.title.trim() ||
      !ending.description.trim() ||
      !ending.takeaway.trim()
    )
      errors.push("Ending content is missing.");
  if (
    requireContent &&
    (!scenario.introduction.length ||
      scenario.introduction.some((line) => !line.trim()))
  )
    errors.push("The introduction must be authored.");
  return [...new Set(errors)];
}
export function canPlayScenario(
  scenario: Scenario | undefined,
): scenario is Scenario {
  return (
    !!scenario &&
    scenario.status === "ready" &&
    scenarioErrors(scenario, true).length === 0
  );
}
export function newSimulation(scenario: Scenario): SimulationState {
  return {
    version: 1,
    scenarioId: scenario.id,
    scenarioRevision: scenario.revision,
    phase: "introduction",
    currentScreenId: scenario.entryScreenId,
    currentDecisionLevel: 1,
    history: [],
    selectedResponseId: null,
    selectedIntervention: null,
    selectedEvaluationApproach: null,
    finalSustainabilityStrategy: null,
    endingId: null,
  };
}
export function beginSimulation(scenario: Scenario): SimulationState {
  if (!canPlayScenario(scenario))
    throw new Error("This scenario is not ready to play.");
  return { ...newSimulation(scenario), phase: "decision" };
}
export function selectResponse(
  scenario: Scenario,
  state: SimulationState,
  id: ResponseId,
): SimulationState {
  const screen = state.currentScreenId
    ? scenario.screens[state.currentScreenId]
    : null;
  if (
    state.phase !== "decision" ||
    !screen?.responses.some((item) => item.id === id)
  )
    throw new Error("This response is not available.");
  return { ...state, selectedResponseId: id };
}
export function continueSimulation(
  scenario: Scenario,
  state: SimulationState,
): SimulationState {
  const screen = state.currentScreenId
    ? scenario.screens[state.currentScreenId]
    : null;
  const response = screen?.responses.find(
    (item) => item.id === state.selectedResponseId,
  );
  if (state.phase !== "decision" || !screen || !response)
    throw new Error("Select a response before continuing.");
  const next: SimulationState = {
    ...state,
    history: [
      ...state.history,
      { screenId: screen.id, responseId: response.id },
    ],
    selectedIntervention:
      response.remembers?.intervention ?? state.selectedIntervention,
    selectedEvaluationApproach:
      response.remembers?.evaluationApproach ??
      state.selectedEvaluationApproach,
    finalSustainabilityStrategy:
      response.remembers?.sustainabilityStrategy ??
      state.finalSustainabilityStrategy,
    selectedResponseId: null,
  };
  if (next.history.length > scenario.decisionCount)
    throw new Error("The decision limit was exceeded.");
  const destination = response.destination;
  if ("endingId" in destination) {
    if (
      next.history.length !== scenario.decisionCount ||
      !scenario.endings[destination.endingId]
    )
      throw new Error("An ending requires a complete playthrough.");
    return {
      ...next,
      phase: "ending",
      currentScreenId: null,
      endingId: destination.endingId,
    };
  }
  const screenId =
    "screenId" in destination
      ? destination.screenId
      : next.selectedIntervention
        ? destination.byIntervention[next.selectedIntervention]
        : null;
  if (
    !screenId ||
    scenario.screens[screenId]?.level !== state.currentDecisionLevel + 1 ||
    next.history.length >= scenario.decisionCount
  )
    throw new Error("The next decision is not available.");
  return {
    ...next,
    currentScreenId: screenId,
    currentDecisionLevel: state.currentDecisionLevel + 1,
  };
}
export function presentScreen(scenario: Scenario, state: SimulationState) {
  if (state.phase !== "decision" || !state.currentScreenId) return null;
  const screen = scenario.screens[state.currentScreenId];
  if (!screen) return null;
  return {
    illustration: screen.illustration,
    arrival: (() => {
      const previous = state.history.at(-1);
      return previous
        ? (scenario.screens[previous.screenId]?.responses.find(
            (response) => response.id === previous.responseId,
          )?.consequence ?? null)
        : null;
    })(),
    continuation: visibleText(screen.continuation ?? [], state),
    afterFindings: visibleText(screen.afterFindings ?? [], state),
    title: screen.title,
    time: screen.time,
    prompt: screen.prompt,
    narrative: visibleText(screen.narrative, state),
    dialogue: screen.dialogue
      .map((item) => ({
        ...scenario.characters[item.characterId],
        format: item.format ?? "conversation",
        subject: item.subject,
        timeLabel: item.timeLabel,
        lines: visibleText(item.lines, state),
      }))
      .filter((item) => item.lines.length > 0),
    findings:
      state.selectedEvaluationApproach && screen.evaluationFindings
        ? visibleText(
            screen.evaluationFindings[state.selectedEvaluationApproach],
            state,
          )
        : [],
    // Only the chosen insight is exposed by the presentation adapter.
    responses: screen.responses.map(({ id, label }) => ({ id, label })),
    selectedInsight: (() => {
      const selected = screen.responses.find(
        (item) => item.id === state.selectedResponseId,
      );
      return selected
        ? [
            selected.insight,
            ...visibleText(selected.insightVariants ?? [], state),
          ].join(" ")
        : null;
    })(),
  };
}
/** Reconstruct every remembered fact from a valid route; never trust persisted derived state. */
export function parseSimulation(
  raw: string,
  scenario: Scenario,
): SimulationState {
  const saved = JSON.parse(raw);
  if (
    !saved ||
    saved.version !== 1 ||
    saved.scenarioId !== scenario.id ||
    saved.scenarioRevision !== scenario.revision ||
    !Array.isArray(saved.history) ||
    saved.history.length > scenario.decisionCount
  )
    throw new Error("Saved scenario format is not supported.");
  let replay =
    saved.phase === "introduction"
      ? newSimulation(scenario)
      : beginSimulation(scenario);
  if (
    saved.phase === "introduction" &&
    (saved.history.length || saved.selectedResponseId !== null)
  )
    throw new Error("Introduction progress is invalid.");
  for (const record of saved.history as DecisionRecord[]) {
    if (
      !record ||
      record.screenId !== replay.currentScreenId ||
      !responseIds.includes(record.responseId)
    )
      throw new Error("Saved decision path is invalid.");
    replay = continueSimulation(
      scenario,
      selectResponse(scenario, replay, record.responseId),
    );
  }
  if (saved.selectedResponseId !== null)
    replay = selectResponse(scenario, replay, saved.selectedResponseId);
  for (const key of [
    "phase",
    "currentScreenId",
    "currentDecisionLevel",
    "selectedIntervention",
    "selectedEvaluationApproach",
    "finalSustainabilityStrategy",
    "endingId",
  ] as const) {
    if (saved[key] !== replay[key])
      throw new Error(
        "Saved scenario memory does not match its decision path.",
      );
  }
  return replay;
}
