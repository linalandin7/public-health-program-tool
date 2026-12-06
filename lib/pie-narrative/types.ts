export const responseIds = ["A", "B", "C", "D"] as const;
export type ResponseId = (typeof responseIds)[number];
export const interventions = [
  "flexible-peer-led",
  "personalized-challenge",
  "structured-workshops",
  "digital-education",
] as const;
export type Intervention = string;
export const evaluationApproaches = [
  "process",
  "participant-experiences",
  "behavioral-outcome",
  "theory-based",
] as const;
export type EvaluationApproach = (typeof evaluationApproaches)[number];
export type DecisionRecord = { screenId: string; responseId: ResponseId };
export type Condition =
  | { interventionIs: Intervention }
  | { evaluationIs: EvaluationApproach }
  | { chose: DecisionRecord }
  | { all: Condition[] }
  | { any: Condition[] }
  | { not: Condition };
export type NarrativeText = { text: string; when?: Condition };
export type Dialogue = {
  characterId: string;
  lines: NarrativeText[];
  format?: "conversation" | "email" | "text-message";
  subject?: string;
  timeLabel?: string;
};
export type Destination =
  | { screenId: string }
  | { endingId: string }
  | { byIntervention: Record<Intervention, string> };
export type Response = {
  id: ResponseId;
  label: string;
  insight: string;
  insightVariants?: NarrativeText[];
  consequence?: string;
  destination: Destination;
  remembers?: {
    intervention?: Intervention;
    evaluationApproach?: EvaluationApproach;
    sustainabilityStrategy?: string;
  };
};
export type DecisionScreen = {
  id: string;
  level: number;
  title: string;
  time: string;
  narrative: NarrativeText[];
  dialogue: Dialogue[];
  prompt: string;
  responses: Response[];
  illustration?: string;
  continuation?: NarrativeText[];
  afterFindings?: NarrativeText[];
  evaluationFindings?: Record<EvaluationApproach, NarrativeText[]>;
};
export type Scenario = {
  id: string;
  revision: string;
  status: "awaiting-content" | "ready";
  title: string;
  population: string;
  setting: string;
  focus: string;
  decisionCount: number;
  entryScreenId: string;
  introduction: string[];
  introductionIllustration?: string;
  interventionIds?: string[];
  references?: { label: string; url: string }[];
  characters: Record<string, { name: string; role: string; portrait?: string }>;
  screens: Record<string, DecisionScreen>;
  endings: Record<
    string,
    {
      title: string;
      description: string;
      takeaway: string;
      illustration?: string;
    }
  >;
};
export type SimulationState = {
  version: 1;
  scenarioId: string;
  scenarioRevision: string;
  phase: "introduction" | "decision" | "ending";
  currentScreenId: string | null;
  currentDecisionLevel: number;
  history: DecisionRecord[];
  selectedResponseId: ResponseId | null;
  selectedIntervention: Intervention | null;
  selectedEvaluationApproach: EvaluationApproach | null;
  finalSustainabilityStrategy: string | null;
  endingId: string | null;
};

export type AuthoredScreenContent = Pick<
  DecisionScreen,
  | "title"
  | "time"
  | "narrative"
  | "dialogue"
  | "prompt"
  | "continuation"
  | "afterFindings"
  | "evaluationFindings"
> & {
  responses: Pick<
    Response,
    "id" | "label" | "insight" | "insightVariants" | "consequence"
  >[];
};
export type AuthoredScenarioContent = {
  sourceSha256: string;
  responseTextSha256: string;
  insightTextSha256: string;
  introduction: string[];
  screens: Record<string, AuthoredScreenContent>;
};
