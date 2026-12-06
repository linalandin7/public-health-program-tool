import {
  responseIds,
  type DecisionScreen,
  type AuthoredScreenContent,
  type Destination,
  type EvaluationApproach,
  type Intervention,
  type Scenario,
} from "../types";

import { campusContent } from "./campus-connections-content";

// Authored content and routes remain separate so response order cannot change routing.
const authoredScreens: Record<string, AuthoredScreenContent> =
  campusContent.screens;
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
  "10A": ["ending-2", "ending-1", "ending-2", "ending-3"],
  "10B": ["ending-3", "ending-1", "ending-2", "ending-2"],
};
const interventionByResponse: Record<string, Intervention[]> = {
  "3A": [
    "flexible-peer-led",
    "structured-workshops",
    "personalized-challenge",
    "digital-education",
  ],
  "3B": [
    "personalized-challenge",
    "flexible-peer-led",
    "structured-workshops",
    "digital-education",
  ],
};
const evaluationByResponse: EvaluationApproach[] = [
  "process",
  "participant-experiences",
  "behavioral-outcome",
  "theory-based",
];
const interventionDestinations: Record<Intervention, string> = {
  "flexible-peer-led": "6A",
  "personalized-challenge": "6B",
  "structured-workshops": "6C",
  "digital-education": "6D",
};
const screens: Record<string, DecisionScreen> = Object.fromEntries(
  Object.entries(routes).map(([id, targets]) => [
    id,
    {
      id,
      level: parseInt(id, 10),
      illustration:
        (
          {
            "6A": "peer-team",
            "6B": "activity-challenge",
            "6C": "workshop",
            "6D": "digital",
          } as Record<string, string>
        )[id] ??
        [
          "",
          "campus",
          "listening",
          "design",
          "outreach",
          "evaluation",
          "peer-team",
          "resources",
          "access",
          "reporting",
          "sustainability",
        ][parseInt(id, 10)],
      title: authoredScreens[id].title,
      time: authoredScreens[id].time,
      narrative: authoredScreens[id].narrative,
      dialogue: authoredScreens[id].dialogue,
      prompt: authoredScreens[id].prompt,
      continuation: authoredScreens[id].continuation,
      afterFindings: authoredScreens[id].afterFindings,
      responses: responseIds.map((responseId, index) => {
        const target = targets[index];
        const destination: Destination =
          id === "5"
            ? { byIntervention: { ...interventionDestinations } }
            : target.startsWith("ending-")
              ? { endingId: target }
              : { screenId: target };
        return {
          id: responseId,
          label: authoredScreens[id].responses[index].label,
          insight: authoredScreens[id].responses[index].insight,
          insightVariants: authoredScreens[id].responses[index].insightVariants,
          consequence: authoredScreens[id].responses[index].consequence,
          destination,
          ...(interventionByResponse[id]
            ? { remembers: { intervention: interventionByResponse[id][index] } }
            : {}),
          ...(id === "5"
            ? { remembers: { evaluationApproach: evaluationByResponse[index] } }
            : {}),
          ...(id.startsWith("10")
            ? {
                remembers: {
                  sustainabilityStrategy:
                    authoredScreens[id].responses[index].label,
                },
              }
            : {}),
        };
      }),
      ...(id.startsWith("9")
        ? {
            evaluationFindings: {
              ...authoredScreens[id].evaluationFindings!,
            },
          }
        : {}),
    },
  ]),
);

export const campusConnections: Scenario = {
  id: "campus-connections",
  revision: "story-v1",
  status: "ready",
  title: "Campus Connections",
  population:
    "College students, particularly those with low physical activity levels.",
  setting: "Alvin College · Portland, Oregon",
  focus: "Physical activity",
  decisionCount: 10,
  entryScreenId: "1",
  introduction: campusContent.introduction,
  characters: {
    morgan: {
      name: "Dr. Morgan",
      role: "Student Affairs Director",
      portrait: "morgan",
    },
    jordan: {
      name: "Jordan",
      role: "Student Organization Leader",
      portrait: "jordan",
    },
    alex: { name: "Alex", role: "Recreation Center Manager", portrait: "alex" },
    maya: { name: "Maya", role: "Commuter Student", portrait: "maya" },
  },
  screens,
  // Ending copy is supplied in the infrastructure instructions, not invented.
  endings: {
    "ending-1": {
      title: "A Campus in Motion",
      illustration: "ending-promising",
      description:
        "Your initiative has established a promising future for physical activity promotion at Alvin College. Campus leadership and community partners are committed to carrying your efforts forward.",
      takeaway:
        "Sustainable health promotion requires community engagement, thoughtful adaptation, and effective resource management.",
    },
    "ending-2": {
      title: "One Step at a Time",
      illustration: "ending-learning",
      description:
        "Your initiative demonstrated some benefits, but several challenges remain unresolved. Although its future is uncertain, your efforts have generated valuable insights for future campus wellness initiatives.",
      takeaway:
        "Mixed results provide opportunities to learn, refine strategies, and strengthen future interventions.",
    },
    "ending-3": {
      title: "A Campus at a Standstill",
      illustration: "ending-reflection",
      description:
        "Your initiative struggled to secure the resources and support necessary to continue. Although the program has ended, the lessons learned can inform future health promotion efforts.",
      takeaway:
        "Effective health promotion requires alignment between population needs, intervention strategies, and available resources.",
    },
  },
};
