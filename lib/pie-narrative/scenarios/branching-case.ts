import {
  responseIds,
  evaluationApproaches,
  type Scenario,
  type AuthoredScreenContent,
  type DecisionScreen,
  type Destination,
} from "../types";

// Shared routing only. Each case supplies its own story, decisions, feedback, and endings.
const routes: Record<string, string[]> = {
  "1": ["2A", "2B", "2C", "2D"],
  "2A": ["3A", "3A", "3B", "3B"],
  "2B": ["3A", "3B", "3B", "3A"],
  "2C": ["3A", "3B", "3B", "3A"],
  "2D": ["3A", "3B", "3B", "3A"],
  "3A": ["4A", "4B", "4B", "4A"],
  "3B": ["4B", "4A", "4B", "4A"],
  "4A": ["5", "5", "5", "5"],
  "4B": ["5", "5", "5", "5"],
  "5": [],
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
  "10A": ["ending-1", "ending-2", "ending-2", "ending-3"],
  "10B": ["ending-2", "ending-1", "ending-3", "ending-2"],
};
export function buildBranchingCase(
  metadata: Omit<
    Scenario,
    "screens" | "decisionCount" | "entryScreenId" | "status" | "revision"
  > & { interventionIds: string[] },
  content: Record<string, AuthoredScreenContent>,
): Scenario {
  const screens: Record<string, DecisionScreen> = {};
  for (const [id, targets] of Object.entries(routes)) {
    const authored = content[id];
    if (!authored || authored.responses.length !== 4)
      throw new Error(`Incomplete ${metadata.id} screen ${id}`);
    screens[id] = {
      ...authored,
      id,
      level: parseInt(id, 10),
      illustration: ["food-table", "cane-field"].includes(
        metadata.introductionIllustration ?? "",
      )
        ? metadata.introductionIllustration
        : "design",
      responses: authored.responses.map((response, index) => {
        const target = targets[index];
        const destination: Destination =
          id === "5"
            ? {
                byIntervention: Object.fromEntries(
                  metadata.interventionIds.map((strategy, i) => [
                    strategy,
                    `6${responseIds[i]}`,
                  ]),
                ),
              }
            : target.startsWith("ending-")
              ? { endingId: target }
              : { screenId: target };
        return {
          ...response,
          id: responseIds[index],
          destination,
          ...(id.startsWith("3")
            ? { remembers: { intervention: metadata.interventionIds[index] } }
            : {}),
          ...(id === "5"
            ? { remembers: { evaluationApproach: evaluationApproaches[index] } }
            : {}),
          ...(id.startsWith("10")
            ? { remembers: { sustainabilityStrategy: response.label } }
            : {}),
        };
      }),
    };
  }
  return {
    ...metadata,
    status: "ready",
    revision: "story-v1",
    decisionCount: 10,
    entryScreenId: "1",
    screens,
  };
}

export function decision(
  title: string,
  time: string,
  narrative: string,
  characterId: string,
  quote: string,
  prompt: string,
  options: [string, string][],
  format: "conversation" | "email" | "text-message" = "conversation",
): AuthoredScreenContent {
  return {
    title,
    time,
    narrative: [{ text: narrative }],
    dialogue: [
      {
        characterId,
        lines: [{ text: quote }],
        format,
        ...(format === "email" ? { subject: title } : {}),
      },
    ],
    prompt,
    responses: options.map(([label, insight], i) => ({
      id: responseIds[i],
      label,
      insight,
    })),
  };
}
