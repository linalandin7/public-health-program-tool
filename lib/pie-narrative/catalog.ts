import { canPlayScenario } from "./engine";
import { infrastructurePreview } from "./infrastructure-preview";
import { campusConnections } from "./scenarios/campus-connections";
import type { Scenario } from "./types";

export const scenarioCards = [
  {
    id: "campus-connections",
    title: "Campus Connections",
    difficulty: "Easy",
    population: "College students",
    setting: "Alvin College · Portland, Oregon",
    focus: "Physical activity",
    comingSoon: false,
  },
  {
    id: "mountain-table",
    title: "Mountain Table",
    difficulty: "Medium",
    population: "Seniors",
    setting: "Moon Senior Center · Amritsar, India",
    focus: "Nutrition",
    comingSoon: true,
  },
  {
    id: "heat-ready",
    title: "Heat Ready",
    difficulty: "Hard",
    population: "Sugarcane farmers",
    setting: "Guatemala City, Guatemala",
    focus: "Worker safety",
    comingSoon: true,
  },
] as const;

const authoredScenarios: Record<string, Scenario> = {
  [campusConnections.id]: campusConnections,
};
export function scenarioForLaunch(
  id: string,
  allowInfrastructurePreview = false,
): Scenario | null {
  const card = scenarioCards.find((item) => item.id === id);
  if (!card || card.comingSoon) return null;
  const scenario = authoredScenarios[id];
  if (canPlayScenario(scenario)) return scenario;
  return allowInfrastructurePreview && scenario
    ? infrastructurePreview(scenario)
    : null;
}
