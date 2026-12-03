import type { Project } from "./model";

export type EvidenceSearch = {
  dateRange: "recent" | "all";
  topic: string;
  population: string;
  includePopulation: boolean;
  keywords: string;
  articleType: "all" | "systematic";
};

const topicTerms: Record<string, string> = {
  "physical inactivity": "physical activity OR exercise OR sedentary behavior",
  "nutrition and food access":
    "nutrition OR healthy eating OR food insecurity OR food access",
  "mental wellbeing":
    "mental health OR mental wellbeing OR psychological wellbeing",
  "tobacco and vaping": "tobacco OR smoking OR vaping",
  "alcohol and substance use": "alcohol OR substance use OR drug use",
  "sexual health": "sexual health OR reproductive health",
  vaccination: "vaccination OR immunization",
  screening: "health screening OR early detection",
  "injury prevention": "injury prevention OR accident prevention",
  "chronic disease prevention and management":
    "chronic disease prevention OR chronic disease management",
};
const populationTerms: Record<string, string> = {
  children: "children OR child",
  adolescents: "adolescents OR teenagers OR youth",
  "college students": "college students OR university students",
  "working-age adults": "working age adults OR employees",
  "older adults": "older adults OR aged OR elderly",
  caregivers: "caregivers OR carers",
};

function expandSavedChoices(
  value: string,
  terms: Record<string, string>,
): string {
  const parts = value
    .split(/\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => terms[part.toLowerCase()] || part);
  return parts.length > 1
    ? parts.map((part) => `(${part})`).join(" OR ")
    : parts[0] || "";
}

export function programSearchTerms(
  project: Project,
): Pick<EvidenceSearch, "topic" | "population"> {
  return {
    topic: expandSavedChoices(
      project.stages[0]?.fields["Public health issue"] || "",
      topicTerms,
    ),
    population: expandSavedChoices(
      project.stages[0]?.fields["Target population"] || "",
      populationTerms,
    ),
  };
}

export function readEvidenceSearch(project: Project): EvidenceSearch {
  const fields = project.stages[2].fields;
  const defaults = programSearchTerms(project);
  return {
    dateRange:
      fields["Evidence search date range"] === "All Dates" ? "all" : "recent",
    topic: fields["Evidence search topic"] ?? defaults.topic,
    population: fields["Evidence search population"] ?? defaults.population,
    keywords: fields["Evidence search keywords"] ?? "",
    includePopulation: fields["Evidence search include population"] === "Yes",
    articleType:
      fields["Evidence search article type"] === "Systematic Reviews"
        ? "systematic"
        : "all",
  };
}

export function evidenceSearchFields(
  search: EvidenceSearch,
): Record<string, string> {
  return {
    "Evidence search date range":
      search.dateRange === "all" ? "All Dates" : "Last Five Years",
    "Evidence search topic": search.topic,
    "Evidence search population": search.population,
    "Evidence search keywords": search.keywords,
    "Evidence search include population": search.includePopulation
      ? "Yes"
      : "No",
    "Evidence search article type":
      search.articleType === "systematic"
        ? "Systematic Reviews"
        : "All Articles",
  };
}

export function evidenceDateRange(now = new Date()): {
  from: string;
  through: string;
} {
  const year = now.getUTCFullYear() - 5,
    month = now.getUTCMonth();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const from = new Date(
    Date.UTC(year, month, Math.min(now.getUTCDate(), lastDay)),
  );
  const format = (date: Date) =>
    date.toISOString().slice(0, 10).replaceAll("-", "/");
  return { from: format(from), through: format(now) };
}
export function pubmedQuery(search: EvidenceSearch, now = new Date()): string {
  // A topic is required: don't send an empty or filter-only search.
  if (!search.topic.trim()) return "";
  const parts = [search.topic.trim()];
  if (search.includePopulation && search.population.trim())
    parts.push(search.population.trim());
  if (search.keywords.trim()) parts.push(search.keywords.trim());
  let query = parts.map((part) => `(${part})`).join(" AND ");
  if (search.articleType === "systematic") query += " AND systematic[sb]";
  if (search.dateRange !== "all") {
    const range = evidenceDateRange(now);
    query += ` AND (${range.from}:${range.through}[dp])`;
  }
  return query;
}

export function pubmedUrl(search: EvidenceSearch): string | null {
  const query = pubmedQuery(search);
  return query
    ? `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(query)}`
    : null;
}
