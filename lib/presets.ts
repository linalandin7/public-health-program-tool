import { Project, theories } from "./model";

export type Preset = { options: string[]; multiple?: boolean; help?: string };
const choices = (...options: string[]): Preset => ({ options });

// Authored local suggestions only. No search service, AI request, or inferred facts.
export const stagePresets: Record<number, Record<string, Preset>> = {
  0: {
    "Public health issue": choices(
      "Physical Inactivity",
      "Nutrition And Food Access",
      "Mental Wellbeing",
      "Tobacco And Vaping",
      "Alcohol And Substance Use",
      "Sexual Health",
      "Vaccination",
      "Screening",
      "Injury Prevention",
      "Chronic Disease Prevention And Management",
    ),
    "Target population": choices(
      "Children",
      "Adolescents",
      "College Students",
      "Working-Age Adults",
      "Older Adults",
      "Caregivers",
    ),
    "Geographic setting": choices(
      "School",
      "College Campus",
      "Workplace",
      "Neighborhood",
      "Healthcare Setting",
      "Community Organization",
      "Online",
      "Rural Community",
      "Urban Community",
    ),
    "Priority behavior or outcome": choices(
      "Increase Participation",
      "Improve Access",
      "Build Skills And Confidence",
      "Increase Preventive Service Use",
      "Reduce Harmful Exposure",
      "Improve Environmental Conditions",
    ),
    "Preliminary program goal": choices(
      "Improve Access To [Service] For [Population] In [Location]",
      "Increase [Behavior] Among [Population] In [Location]",
      "Build [Skill] Among [Population]",
      "Reduce [Exposure] In [Setting]",
    ),
  },
  1: {
    "Behavioral determinants": choices(
      "Knowledge",
      "Skills",
      "Confidence",
      "Perceived Benefits",
      "Social Support",
      "Competing Demands",
      "Readiness To Change",
    ),
    "Environmental and structural barriers": choices(
      "Cost",
      "Transportation",
      "Opening Hours",
      "Language Access",
      "Disability Access",
      "Discrimination",
      "Service Availability",
      "Policy Restrictions",
    ),
    "Community resources": choices(
      "Community Organizations",
      "Trusted Leaders",
      "Peer Networks",
      "Public Facilities",
      "Existing Services",
      "Funding Opportunities",
    ),
    "Health disparities": {
      ...choices(
        "Differences In Access",
        "Differences In Exposure",
        "Differences In Participation",
        "Differences In Outcomes",
      ),
      help: "Possible areas to investigate. Describe local evidence before concluding a disparity exists.",
    },
    "Missing information and research questions": choices(
      "Community Priorities",
      "Baseline Measures",
      "Participation Patterns",
      "Service Gaps",
      "Previous Program Experiences",
      "Which Barriers Do Community Members Identify?",
    ),
  },
  2: {
    Limitations: choices(
      "Different Population Or Setting",
      "Small Sample",
      "Short Follow-Up",
      "Self-Reported Measures",
      "No Comparison Group",
      "Implementation Details Unclear",
    ),
    Relevance: choices(
      "Similar Population",
      "Similar Setting",
      "Similar Strategy",
      "Substantial Adaptation Needed",
      "Relevance Not Yet Established",
    ),
  },
  3: {
    "Determinant → construct → activity mapping": {
      ...choices(
        "Confidence → Self-Efficacy → Supported Practice",
        "Skills → Behavioral Capability → Skills Workshop",
        "Social Expectations → Subjective Norms → Peer Discussion",
      ),
      help: "Illustrative mappings to edit and check against your chosen theory and actual determinants.",
    },
    "Why this theory fits; limitations": choices(
      "Addresses A Selected Determinant",
      "Supports A Clear Activity Pathway",
      "Does Not Fully Address Structural Barriers",
      "Local Fit Still Needs Investigation",
    ),
  },
  4: {
    Stakeholder: choices(
      "Population Representatives",
      "Community Organizations",
      "Healthcare Providers",
      "Schools Or Employers",
      "Public Health Agencies",
      "Delivery Partners",
      "Funders",
      "Policymakers",
    ),
    "Potential role": choices(
      "Co-Design",
      "Advise",
      "Recruit",
      "Deliver",
      "Provide Resources",
      "Evaluate",
      "Approve",
    ),
    Interests: {
      ...choices(
        "Community Priorities",
        "Accessible Participation",
        "Feasible Delivery",
        "Responsible Use Of Resources",
      ),
      help: "Possible interests to discuss; confirm with the stakeholder.",
    },
    Influence: {
      options: ["High", "Medium", "Low", "Not Yet Known"],
      multiple: false,
    },
    "Engagement plan": choices(
      "Listening Session",
      "Interview",
      "Advisory Group",
      "Co-Design Workshop",
      "Partnership Meeting",
    ),
  },
  5: {
    "Proposed activities": choices(
      "Skills Practice",
      "Peer Support",
      "Mentoring",
      "Reminders",
      "Outreach",
      "Service Navigation",
      "Access Improvements",
      "Environmental Changes",
      "Organizational Or Policy Changes",
    ),
    "Implementation challenges": choices(
      "Staff Capacity",
      "Funding",
      "Recruitment",
      "Scheduling",
      "Partner Availability",
      "Accessibility",
      "Sustained Participation",
    ),
    "Population adaptations": choices(
      "Language Access",
      "Accessible Formats",
      "Accessible Location",
      "Flexible Scheduling",
      "Childcare Support",
      "Transportation Support",
      "Community-Led Cultural Adaptation",
    ),
  },
  6: {
    Inputs: choices(
      "Staff",
      "Partners",
      "Funding",
      "Space",
      "Materials",
      "Training",
      "Technology",
    ),
    Outputs: choices(
      "Sessions Delivered",
      "People Reached",
      "Materials Distributed",
      "Referrals Made",
      "Changes Implemented",
    ),
    "Short-term outcomes": choices(
      "Improved Knowledge",
      "Increased Confidence",
      "Improved Skills",
      "Improved Awareness Of Services",
    ),
    "Intermediate outcomes": choices(
      "Improved Access",
      "Increased Participation",
      "Change In Target Behavior",
      "Change In Organizational Practice",
    ),
    "Long-term outcomes": choices(
      "Improved Health Outcomes",
      "Improved Wellbeing",
      "Reduced Health Disparities",
      "Sustained Environmental Change",
    ),
    Assumptions: {
      ...choices(
        "Partners Have Delivery Capacity",
        "Participants Can Access Activities",
        "Resources Remain Available",
        "Activities Address The Identified Determinants",
      ),
      help: "Selecting an assumption records something to test, not a confirmed fact.",
    },
    "External factors": choices(
      "Policy Changes",
      "Funding Changes",
      "Academic Or Work Schedules",
      "Economic Conditions",
      "Weather And Seasonal Conditions",
    ),
  },
  7: {
    "Recruitment strategy": choices(
      "Partner Referrals",
      "Community Outreach",
      "Campus Or Workplace Channels",
      "Social Media",
      "Peer Invitations",
    ),
    "Implementation barriers": choices(
      "Limited Staff Time",
      "Limited Funding",
      "Recruitment Challenges",
      "Scheduling Conflicts",
      "Accessibility Gaps",
      "Partner Capacity",
    ),
    Timeline: choices(
      "Preparation",
      "Co-Design",
      "Recruitment",
      "Training",
      "Pilot",
      "Delivery",
      "Review",
    ),
    "Staffing / owner": choices(
      "Coordinator",
      "Community Partner",
      "Peer Leader",
      "Facilitator",
      "Evaluator",
    ),
    Resources: choices(
      "Staff Time",
      "Training",
      "Materials",
      "Facilities",
      "Technology",
      "Accessibility Support",
    ),
    "Budget category": choices(
      "Staffing",
      "Training",
      "Materials",
      "Facilities",
      "Accessibility",
      "Participant Support",
      "Evaluation",
    ),
  },
  8: {
    "SMART objectives": {
      ...choices(
        "By [Date], [Population] Will [Specific Change], Measured By [Method]",
      ),
      help: "Fill in each bracket. Choose numerical targets using baseline information and feasibility.",
    },
    "Process evaluation questions": choices(
      "Reach",
      "Attendance",
      "Retention",
      "Participant Experience",
      "Delivery Consistency",
      "Accessibility",
    ),
    "Outcome evaluation questions": choices(
      "Change In Knowledge",
      "Change In Confidence",
      "Change In Skills",
      "Change In Access",
      "Change In Behavior",
      "Change In Health Outcomes",
    ),
    "Performance indicator": choices(
      "People Reached",
      "Attendance",
      "Retention",
      "Participant Experience",
      "Sessions Delivered",
      "Change In Target Outcome",
    ),
    "Data collection method": choices(
      "Survey",
      "Interview",
      "Focus Group",
      "Observation",
      "Delivery Log",
      "Administrative Records",
    ),
    "Measurement timeline": choices(
      "Before The Program",
      "During The Program",
      "Immediately After",
      "Follow-Up",
    ),
  },
};

// Keep the existing string storage/export format. Never split legacy prose on commas.
export function answerItems(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function matchingOptions(
  options: string[],
  value: string,
  query: string,
): string[] {
  const selected = new Set(
    answerItems(value).map((item) => item.toLocaleLowerCase()),
  );
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return [...new Set(options)].filter(
    (option) =>
      !selected.has(option.toLocaleLowerCase()) &&
      words.every((word) => option.toLocaleLowerCase().includes(word)),
  );
}

export function addAnswer(
  value: string,
  answer: string,
  multiple = true,
): string {
  const item = answer.trim();
  if (!item) return value;
  if (!multiple) return item;
  if (
    answerItems(value).some(
      (entry) => entry.toLocaleLowerCase() === item.toLocaleLowerCase(),
    )
  )
    return value;
  return value ? `${value}${value.endsWith("\n") ? "" : "\n"}${item}` : item;
}

export function getPreset(
  stage: number,
  field: string,
  project?: Project,
): Preset | undefined {
  const preset = stagePresets[stage]?.[field];
  const from = (s: number, key: string) =>
    answerItems(project?.stages[s]?.fields[key] || "");
  let carried: string[] = [];
  if (stage === 5 && field === "Determinants addressed")
    carried = [
      ...from(1, "Behavioral determinants"),
      ...from(1, "Environmental and structural barriers"),
    ];
  if (stage === 5 && field === "Theory constructs")
    carried =
      theories.find(
        (theory) =>
          theory.name === project?.stages[3]?.fields["Selected theory"],
      )?.constructs || [];
  if (
    (stage === 6 && field === "Activities") ||
    (stage === 7 && field === "Program activity")
  )
    carried = from(5, "Proposed activities");
  if (
    (stage === 8 && field === "Connection to logic model") ||
    (stage === 8 && field === "Logic model outcome")
  )
    carried = [
      "Short-term outcomes",
      "Intermediate outcomes",
      "Long-term outcomes",
    ].flatMap((key) => from(6, key));
  if (!preset && !carried.length) return undefined;
  const options = [
    ...new Set([...carried, ...(preset?.options || []), "Not Yet Known"]),
  ];
  return {
    ...preset,
    options,
    help:
      preset?.help ||
      (carried.length
        ? "Suggestions include your earlier answers. Choose and edit only what fits."
        : "Choose a starting point or add your own. Suggestions are not verified findings."),
  };
}
