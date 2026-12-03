export type Row = Record<string, string>;
export type Stage = {
  fields: Record<string, string>;
  rows: Row[];
  output: string;
  reviewed: boolean;
};
export type Project = {
  id: string;
  name: string;
  updated: string;
  example: boolean;
  stage: number;
  stages: Stage[];
};
export const STORAGE_KEY = "phpl.projects.v1";
export const stages = [
  {
    title: "Define the Problem & Population",
    short: "Problem & population",
    purpose:
      "Start with a focused problem and the people your program will serve.",
    prompt:
      "A strong problem statement connects a population, setting, priority outcome, and a realistic goal.",
    fields: [
      "Public health issue",
      "Target population",
      "Geographic setting",
      "Priority behavior or outcome",
      "Preliminary program goal",
    ],
    output: "Problem statement",
  },
  {
    title: "Needs Assessment",
    short: "Needs assessment",
    purpose: "Explore what shapes the problem before choosing a solution.",
    prompt:
      "Separate what you know from what you need to learn. Confirm community priorities with people who live them.",
    fields: [
      "Behavioral determinants",
      "Environmental and structural barriers",
      "Community resources",
      "Health disparities",
      "Missing information and research questions",
    ],
    output: "Needs assessment synthesis",
  },
  {
    title: "Review the Evidence",
    short: "Review the evidence",
    purpose:
      "Build a transparent evidence base from sources you have actually reviewed.",
    prompt:
      "Enter sources manually. Include limitations and relevance; a finding in one setting may not transfer to another.",
    fields: [],
    columns: [
      "Article or report title",
      "Author or organization",
      "Publication year",
      "URL or DOI",
      "Main findings",
      "Limitations",
      "Relevance",
    ],
    output: "Evidence synthesis",
  },
  {
    title: "Select a Behavior Change Theory",
    short: "Behavior change theory",
    purpose: "Use theory to explain how your activities could lead to change.",
    prompt:
      "Choose a theory based on the determinants you identified, then make the connection explicit.",
    fields: [
      "Selected theory",
      "Determinant → construct → activity mapping",
      "Why this theory fits; limitations",
    ],
    output: "Theory application",
  },
  {
    title: "Identify Stakeholders",
    short: "Stakeholders",
    purpose:
      "Plan with the people and organizations who will shape the program.",
    prompt:
      "Consider population representatives, community and healthcare organizations, institutions, funders, decision-makers, and delivery partners. Confirm interests and support through engagement.",
    fields: [],
    columns: [
      "Stakeholder",
      "Potential role",
      "Interests",
      "Influence",
      "Engagement plan",
    ],
    output: "Stakeholder engagement summary",
  },
  {
    title: "Design the Intervention",
    short: "Intervention design",
    purpose:
      "Turn your needs assessment and theory into a feasible intervention.",
    prompt:
      "Trace each strategy to a determinant, a theoretical construct, and the evidence you supplied.",
    fields: [
      "Proposed activities",
      "Determinants addressed",
      "Theory constructs",
      "Support from supplied sources",
      "Evidence status",
      "Implementation challenges",
      "Population adaptations",
    ],
    output: "Intervention rationale",
  },
  {
    title: "Develop the Logic Model",
    short: "Logic model",
    purpose: "Make the pathway from resources to long-term change visible.",
    prompt:
      "Read the model from left to right. Outputs count delivery; outcomes describe change. Arrows represent assumptions to test.",
    fields: [
      "Inputs",
      "Activities",
      "Outputs",
      "Short-term outcomes",
      "Intermediate outcomes",
      "Long-term outcomes",
      "Assumptions",
      "External factors",
    ],
    output: "Logic model explanation",
  },
  {
    title: "Implementation Planning",
    short: "Implementation plan",
    purpose: "Translate your intervention into a practical delivery plan.",
    prompt:
      "Name owners, sequencing, resources, and recruitment. Estimate budget categories only after obtaining local information.",
    fields: ["Recruitment strategy", "Implementation barriers"],
    columns: [
      "Program activity",
      "Timeline",
      "Staffing / owner",
      "Resources",
      "Budget category",
    ],
    output: "Implementation summary",
  },
  {
    title: "Evaluation Planning",
    short: "Evaluation plan",
    purpose:
      "Decide how you will learn whether the program was delivered and made a difference.",
    prompt:
      "SMART objectives are specific, measurable, achievable, relevant, and time-bound. Justify proposed targets using baseline data and feasibility.",
    fields: [
      "SMART objectives",
      "Process evaluation questions",
      "Outcome evaluation questions",
      "Connection to logic model",
    ],
    columns: [
      "Performance indicator",
      "Data collection method",
      "Measurement timeline",
      "Logic model outcome",
    ],
    output: "Evaluation rationale",
  },
];
export const theories = [
  {
    name: "Health Belief Model",
    summary:
      "Explores beliefs about a health threat and the perceived value of taking action.",
    constructs: [
      "Perceived susceptibility",
      "Perceived severity",
      "Perceived benefits",
      "Perceived barriers",
      "Cues to action",
      "Self-efficacy",
    ],
    application: "Screening, vaccination, and preventive behaviors.",
    example: "Pair screening reminders with help overcoming access barriers.",
    fit: "Fits when perceived risk, benefits, and barriers are central. It gives less attention to social networks and structural change.",
  },
  {
    name: "Social Cognitive Theory",
    summary:
      "Explains reciprocal relationships between people, their behavior, and their environment.",
    constructs: [
      "Self-efficacy",
      "Collective efficacy",
      "Knowledge",
      "Outcome expectations",
      "Value expectations",
      "Observational learning",
      "Normative beliefs",
      "Social support",
      "Opportunities and barriers",
      "Behavioral skills",
      "Intentions",
      "Reinforcement and punishment",
    ],
    application:
      "Physical activity, nutrition, and skills-based health promotion.",
    example:
      "Peer-led activity sessions with achievable goals and supportive feedback.",
    fit: "Fits when skills, confidence, role models, and environments interact. Education alone will not resolve inaccessible facilities or schedules.",
  },
  {
    name: "Transtheoretical Model (Stages of Change)",
    summary:
      "Considers readiness to change and how support may differ across stages.",
    constructs: [
      "Precontemplation",
      "Contemplation",
      "Preparation",
      "Action",
      "Maintenance",
      "Processes of change",
      "Decisional balance",
      "Self-efficacy",
    ],
    application:
      "Readiness-tailored smoking cessation and activity counseling.",
    example:
      "Offer exploration to undecided participants and action planning to those ready to begin.",
    fit: "Fits when readiness varies and tailoring is feasible. Change may be nonlinear and stage boundaries can be difficult to assess.",
  },
  {
    name: "Theory of Planned Behavior",
    summary:
      "Connects attitudes, social expectations, and perceived control with intentions and behavior.",
    constructs: [
      "Attitudes towards the behavior",
      "Subjective norms",
      "Perceived behavioral control",
      "Behavioral intention",
    ],
    application:
      "Intentional behaviors such as active commuting or preventive service use.",
    example:
      "Combine positive commuting messages, peer support, and route-planning help.",
    fit: "Fits when intention and perceived control are useful targets. Strong intentions may not overcome structural constraints.",
  },
  {
    name: "Diffusion of Innovations",
    summary:
      "Explains how a new idea or practice spreads through a social system over time.",
    constructs: [
      "Relative advantage",
      "Compatibility",
      "Complexity",
      "Trialability",
      "Observability",
      "Communication channels",
      "Adopter categories",
    ],
    application:
      "Adoption of community practices or new organizational programs.",
    example:
      "Pilot a campus walking initiative with peer champions and share visible lessons.",
    fit: "Fits adoption and spread across groups. It is less direct for explaining an individual’s day-to-day behavior.",
  },
];
export function newProject(name: string): Project {
  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    updated: new Date().toISOString(),
    example: false,
    stage: 0,
    stages: stages.map((s) => ({
      fields: Object.fromEntries(s.fields.map((k) => [k, ""])),
      rows: [],
      output: "",
      reviewed: false,
    })),
  };
}
export function missing(s: Stage, i: number): string[] {
  const cfg = stages[i];
  return [
    ...cfg.fields.filter((k) => !s.fields[k]?.trim()),
    ...(cfg.columns &&
    (!s.rows.length ||
      s.rows.some((r) => cfg.columns!.some((k) => !r[k]?.trim())))
      ? [
          "Complete at least one table row (use “Not yet known” where appropriate).",
        ]
      : []),
    ...(!s.output.trim() ? ["Write or review the section output."] : []),
  ];
}
export function exportMarkdown(p: Project) {
  return (
    `# ${p.name}\n\n${p.example ? "Fictional teaching example. All assumptions and sample data are illustrative.\n\n" : ""}Educational planning draft. Assistance uses deterministic demonstration templates; no live AI or independent evidence verification.\n\n` +
    p.stages
      .map(
        (s, i) =>
          `## ${i + 1}. ${stages[i].title}\n\nReview status: ${s.reviewed ? (p.example ? "Fictional sample section complete" : "Student marked complete") : "Draft"}\n\n` +
          Object.entries(s.fields)
            .map(([k, v]) => `### ${k}\n${v || "Not entered"}\n`)
            .join("\n") +
          (s.rows.length
            ? "\n" +
              s.rows
                .map(
                  (r, n) =>
                    `### Entry ${n + 1}\n` +
                    Object.entries(r)
                      .map(([k, v]) => `- ${k}: ${v}`)
                      .join("\n"),
                )
                .join("\n\n") +
              "\n"
            : "") +
          `\n### ${stages[i].output}\n${s.output || "Not drafted"}\n`,
      )
      .join("\n")
  );
}
export function parseProjects(raw: string): Project[] {
  const x: unknown = JSON.parse(raw);
  if (
    !Array.isArray(x) ||
    !x.every(
      (p) =>
        p &&
        typeof p.id === "string" &&
        typeof p.name === "string" &&
        typeof p.example === "boolean" &&
        typeof p.updated === "string" &&
        Number.isInteger(p.stage) &&
        p.stage >= 0 &&
        p.stage < 9 &&
        Array.isArray(p.stages) &&
        p.stages.length === 9 &&
        p.stages.every(
          (s: Stage) =>
            s &&
            typeof s.output === "string" &&
            typeof s.reviewed === "boolean" &&
            s.fields &&
            typeof s.fields === "object" &&
            !Array.isArray(s.fields) &&
            Object.values(s.fields).every((v) => typeof v === "string") &&
            Array.isArray(s.rows) &&
            s.rows.every(
              (r) =>
                r &&
                typeof r === "object" &&
                !Array.isArray(r) &&
                Object.values(r).every((v) => typeof v === "string"),
            ),
        ),
    )
  )
    throw Error("Saved data has an unsupported format.");
  return x;
}
export function consistency(p: Project): string[] {
  const issues: string[] = [];
  if (!p.stages[2].rows.length)
    issues.push("No sources entered: intervention support cannot be assessed.");
  const selected = p.stages[3].fields["Selected theory"];
  if (!selected)
    issues.push("Choose a theory and map determinants to its constructs.");
  if (!p.stages[5].fields["Support from supplied sources"])
    issues.push(
      "Connect intervention strategies to specific supplied findings and limitations.",
    );
  if (
    p.stages[5].fields["Proposed activities"] &&
    p.stages[6].fields.Activities !== p.stages[5].fields["Proposed activities"]
  )
    issues.push(
      "Compare logic model activities with the intervention; their wording differs.",
    );
  if (!p.stages[8].fields["Connection to logic model"])
    issues.push("Explain which logic model outcomes your evaluation measures.");
  return issues;
}
export function draft(
  p: Project,
  i: number,
): { text: string; fields?: Record<string, string>; rows?: Row[] } {
  const f = p.stages[i].fields;
  const get = (n: number, k: string, fallback: string) =>
    p.stages[n].fields[k]?.trim() || `[${fallback}]`;
  const population = get(0, "Target population", "target population");
  const activities = get(
    5,
    "Proposed activities",
    "specify intervention activities",
  );
  const theory = get(3, "Selected theory", "select a theory");
  const clean = (v: string) => v.replace(/[.!?]+$/, "");
  const intro =
    "DEMONSTRATION DRAFT — template-based, not live AI. Review all suggestions; supplied entries are unverified.\n\n";
  const texts = [
    `This proposed program addresses ${get(0, "Public health issue", "health issue")} among ${population} in ${get(0, "Geographic setting", "setting")}. Its priority is ${get(0, "Priority behavior or outcome", "priority outcome")}. The preliminary goal is to ${clean(get(0, "Preliminary program goal", "define a goal"))}.\n\nConfirm the problem’s scale with credible local data and ask the population whether this reflects their priorities.`,
    `Your stated determinants: ${f["Behavioral determinants"] || "[not entered]"}.\nStructural barriers to investigate: ${f["Environmental and structural barriers"] || "[not entered]"}.\n\nQuestions to investigate: Who experiences these barriers most? What do community members prioritize? Which existing resources are accessible? What data are missing or exclude some groups? No community needs or statistics have been inferred.`,
    p.stages[2].rows.length
      ? `Supplied source notes (not independently verified):\n${p.stages[2].rows.map((r, n) => `${n + 1}. ${r["Article or report title"] || "[untitled]"}\nFinding entered: ${r["Main findings"] || "[missing]"}\nLimitations entered: ${r.Limitations || "[missing]"}\nRelevance entered: ${r.Relevance || "[missing]"}`).join("\n\n")}\n\nCompare populations, designs, and settings. Where do these findings agree or conflict? These notes do not establish effectiveness or evidence quality.`
      : "No sources supplied. Add sources you have read before attempting a synthesis. No citations or findings have been generated.",
    `Selected theory: ${theory}.\nYour mapping: ${f["Determinant → construct → activity mapping"] || "[map a determinant to a construct and an activity]"}.\n\n${theories.find((t) => t.name === f["Selected theory"])?.fit || "Choose a theory to inspect its fit."}\nReflect: What mechanism should change? What environmental barriers will theory alone leave unresolved?`,
    `Stakeholder hypotheses to validate:\n${p.stages[4].rows.map((r) => `${r.Stakeholder || "[stakeholder]"}: ${r["Potential role"] || "[role]"}; proposed engagement: ${r["Engagement plan"] || "[plan]"}`).join("\n") || "Begin with target population representatives, then consider community organizations, healthcare partners, institutions, funders, and decision-makers."}\n\nConfirm needs, interests, influence, and willingness through engagement; inclusion in this table does not imply endorsement.`,
    `Proposal: ${activities}.\nDeterminant addressed: ${f["Determinants addressed"] || get(1, "Behavioral determinants", "identify a determinant")}.\nTheory: ${theory}; constructs: ${f["Theory constructs"] || "[select relevant constructs]"}.\nEvidence status: ${f["Evidence status"] || "Requires further investigation"}.\nSupplied support: ${f["Support from supplied sources"] || "No strategy-specific support recorded; do not describe as proven."}\nChallenges: ${f["Implementation challenges"] || "[check staffing, access, time, and acceptability]"}.\nAdaptations: ${f["Population adaptations"] || `Co-design with ${population}; test accessible delivery options.`}\n\nTheory-informed suggestion: pilot a small, feasible version and obtain participant feedback. This suggestion is not an effectiveness claim.`,
    `Proposed pathway: resources enable ${activities}; delivery counts describe reach; short-term measures assess the determinants you target; later measures assess ${get(0, "Priority behavior or outcome", "priority outcome")}.\n\nAll links are hypotheses. Confirm resources, measurement feasibility, assumptions, and external influences.`,
    `Plan delivery of ${activities}.\nRecruitment: ${f["Recruitment strategy"] || "[co-design accessible recruitment with population representatives]"}.\nBarriers: ${f["Implementation barriers"] || "[confirm local barriers]"}.\n\nFor each activity, assign an owner, sequence tasks, identify resources, and obtain local cost estimates. No budget figures are generated.`,
    `SMART objective scaffold: By [date], [number/proportion] of ${population} will [observable change], measured using [method] relative to [baseline]. Proposed targets need a feasibility justification.\n\nProcess question: Was ${activities} delivered with intended reach and accessibility?\nOutcome question: Did ${get(6, "Short-term outcomes", "short-term outcome")} and ${get(6, "Intermediate outcomes", "intermediate outcome")} change?\nLink delivery indicators to outputs and change indicators to outcomes. Use consistent measurement times; change alone does not establish that the program caused it.`,
  ];
  if (i === 4 && !p.stages[4].rows.length)
    return {
      text: intro + texts[i],
      rows: [
        {
          Stakeholder: `Representatives of ${population}`,
          "Potential role": "Co-design priorities, access, and activities",
          Interests: "Ask representatives directly; do not assume",
          Influence: "To confirm through engagement",
          "Engagement plan":
            "Invite diverse representatives and ask how they prefer to contribute",
        },
        {
          Stakeholder: "Community organizations relevant to this population",
          "Potential role": "Explore community resources and partnership",
          Interests: "To confirm; no support assumed",
          Influence: "To confirm",
          "Engagement plan":
            "Identify relevant organizations and ask about priorities and capacity",
        },
        {
          Stakeholder: "Relevant healthcare organizations",
          "Potential role":
            "Explore health promotion expertise and referral options",
          Interests: "To confirm with organizations",
          Influence: "To confirm",
          "Engagement plan": "Ask about priorities and appropriate involvement",
        },
        {
          Stakeholder: "Relevant school, employer, or host institution",
          "Potential role": "Explore space, scheduling, and delivery support",
          Interests: "To confirm with institution",
          Influence: "Potential decision authority; confirm",
          "Engagement plan":
            "Discuss feasibility and access before assigning responsibilities",
        },
        {
          Stakeholder: "Potential funders and decision-makers",
          "Potential role": "Consider resources and implementation approval",
          Interests: "Ask about funding priorities and requirements",
          Influence: "Potentially high; confirm",
          "Engagement plan":
            "Request a discussion; do not imply funding commitment",
        },
      ],
    };
  if (i === 6)
    return {
      text: intro + texts[i],
      fields: {
        Inputs:
          "[Confirm staff, partners, space, accessible materials, and funding]",
        Activities: activities,
        Outputs:
          "[Proposed: sessions delivered; participants reached; attendance]",
        "Short-term outcomes": `[Proposed change in ${get(1, "Behavioral determinants", "targeted knowledge, skills, or confidence")}]`,
        "Intermediate outcomes": get(
          0,
          "Priority behavior or outcome",
          "priority behavior change",
        ),
        "Long-term outcomes": get(
          0,
          "Preliminary program goal",
          "long-term goal",
        ),
        Assumptions:
          "[Confirm acceptability, access, partner capacity, and the proposed mechanism]",
        "External factors":
          "[Investigate policy, scheduling, transportation, and other contextual changes]",
      },
    };
  return { text: intro + texts[i] };
}
