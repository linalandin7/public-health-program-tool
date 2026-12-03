import { newProject, type Project, type Row } from "./model";

export const CASE_ID = "commuter-movement";
export const CASE_STORAGE_KEY = "phpl.planning-case.commuter-movement.v1";
export const caseBrief = {
  title: "Campus Connections",
  subtitle: "A physical activity pilot for commuter students",
  population:
    "Commuter students ages 18–35 at fictional Elmbridge College, including students with paid work, caring responsibilities, and disabilities.",
  need: "Students describe difficulty fitting enjoyable, accessible movement into their routines. The college does not yet have a representative estimate of activity levels.",
  socialConditions: [
    "Paid work and financial pressure limit unpaid time on campus.",
    "Bus schedules and travel costs make additional campus trips difficult.",
    "Caring responsibilities create different windows of availability.",
    "Uneven physical and digital accessibility can restrict participation.",
  ],
  determinants: [
    "Some students want beginner-friendly options and lack confidence joining existing activities.",
    "Commuters describe limited social connection with activity partners.",
    "Convenient opportunities, supportive norms, and perceived control over time differ across students.",
  ],
  barriers: [
    "Existing recreation sessions mostly run after 6 p.m.; some students' last useful bus leaves earlier.",
    "Membership fees and equipment costs are obstacles for some students.",
    "Outdoor routes have uneven surfaces and limited lighting; an accessibility review is needed.",
    "Requiring a smartphone or an extra campus trip could exclude some students.",
  ],
  assets: [
    "A student commuter group and disability student advisors are available for co-design.",
    "An accessible indoor commons is available during selected class-change periods.",
    "Two peer leaders can each contribute two hours per week; a coordinator has four hours per week.",
    "Student services and recreation staff can advise; any extra delivery commitment must be confirmed.",
  ],
  budget: 2400,
  revisedBudget: 1600,
  timeline:
    "Two preparation weeks, followed by an eight-week pilot for up to 40 volunteer students.",
  voices: [
    {
      person: "Nora",
      quote:
        "I go straight from class to paid work. I could join something short between classes, but I can't come back in the evening.",
    },
    {
      person: "Dev",
      quote:
        "I care for a family member and use the bus. I want options that don't require another trip or expensive equipment.",
    },
    {
      person: "Alex",
      quote:
        "I'd like company, but the usual walking route doesn't work for my wheelchair. Let us help choose accessible options.",
    },
  ],
};

export const caseEvidence = {
  title:
    "Exploring the role of social capital in enhancing physical activity among college and university students: A systematic review",
  authors: "Gao et al.",
  year: "2024",
  journal: "PLOS ONE",
  url: "https://doi.org/10.1371/journal.pone.0314610",
  finding:
    "This review of ten studies reports associations between social connections, support, cohesion, and physical activity among college and university students.",
  limitation:
    "Self-reported measures and cross-sectional designs limit causal conclusions. The review does not establish the effectiveness of this proposed pilot or its fit for commuter students.",
  relevance:
    "A reason to explore peer support, alongside local access information and a feasibility pilot; not a guarantee of effectiveness.",
};

export type CaseChoice = {
  id: string;
  label: string;
  detail: string;
  feedback: string;
  cost?: number;
};
export type CaseStage = {
  id: string;
  title: string;
  question: string;
  context: string;
  choices: CaseChoice[];
  max: number;
};
export const caseStages: CaseStage[] = [
  {
    id: "problem",
    title: "Define The Problem & Population",
    question: "What will your pilot prioritize?",
    context:
      "You cannot solve every issue in eight weeks. Choose a starting goal for this population; you can explain your reasoning below.",
    max: 1,
    choices: [
      {
        id: "opportunities",
        label:
          "Make movement opportunities easier to access within existing campus trips",
        detail:
          "Prioritize practical opportunities that fit commuter routines.",
        feedback:
          "A feasible access focus. Your intervention and evaluation should show whether time, cost, and accessibility obstacles actually changed.",
      },
      {
        id: "confidence",
        label:
          "Build confidence and social connection around enjoyable movement",
        detail:
          "Prioritize beginner-friendly support and opportunities to participate with others.",
        feedback:
          "A defensible focus given the student comments and social-support evidence. Still address practical access so confidence does not become the only target.",
      },
      {
        id: "participation",
        label:
          "Support sustained participation in student-chosen physical activity",
        detail:
          "Prioritize participation while investigating the conditions that make it possible.",
        feedback:
          "A meaningful behavioral goal. Distinguish delivering opportunities from actual participation, and do not assume short-term attendance shows sustained change.",
      },
    ],
  },
  {
    id: "needs",
    title: "Needs Assessment",
    question: "Which two determinants will you tackle first?",
    context:
      "The listening notes are fictional case information, not a representative survey. Select one or two priorities and keep the social conditions in view.",
    max: 2,
    choices: [
      {
        id: "access",
        label: "Time, cost, and accessible opportunities",
        detail:
          "Address scheduling, extra travel, fees, and physical or digital access.",
        feedback:
          "This targets actual conditions. Ask affected students which changes would make participation feasible before assigning a solution.",
      },
      {
        id: "confidence",
        label: "Confidence and beginner-friendly skills",
        detail:
          "Help students feel able to participate and choose adaptable activities.",
        feedback:
          "Confidence is a plausible determinant. Avoid interpreting an inaccessible service as a personal confidence deficit.",
      },
      {
        id: "support",
        label: "Social support and belonging",
        detail: "Explore activity partners and supportive peer relationships.",
        feedback:
          "Peer support may be useful, but support cannot substitute for workable times and accessible spaces.",
      },
      {
        id: "awareness",
        label: "Awareness of opportunities and expected benefits",
        detail: "Make options understandable and visible.",
        feedback:
          "Information can help students choose. The case also describes obstacles that additional information alone will not remove.",
      },
    ],
  },
  {
    id: "evidence",
    title: "Review The Evidence",
    question: "How will you use the supplied evidence?",
    context:
      "Read the published-review card and the fictional local-context cards. Decide what they justify before choosing a program.",
    max: 1,
    choices: [
      {
        id: "pilot",
        label:
          "Use the review and local context to justify a small, adapted pilot",
        detail:
          "Treat peer support as plausible, then test acceptability, delivery, and access.",
        feedback:
          "This keeps the claim proportionate. The published association is a rationale to explore, not proof that your selected intervention works.",
      },
      {
        id: "codesign",
        label:
          "Do brief co-design and feasibility work before finalizing the pilot",
        detail:
          "Use the supplied review as background while resolving specific commuter needs.",
        feedback:
          "A defensible sequence when local fit is uncertain. Specify what you need to learn and keep the preparation work within the available time.",
      },
      {
        id: "rollout",
        label: "Use the review as sufficient support for a campus-wide rollout",
        detail:
          "Move directly from an association in the literature to broad delivery.",
        feedback:
          "This overextends the evidence. The review does not establish local effectiveness or feasibility; a pilot and further appraisal are needed.",
      },
    ],
  },
  {
    id: "theory",
    title: "Select A Behavior Change Theory",
    question: "Which lens will guide your intervention?",
    context:
      "Several lenses can be defensible. Choose one and explain how its constructs connect to your priorities; do not select a theory just because of the health topic.",
    max: 1,
    choices: [
      {
        id: "sct",
        label: "Social Cognitive Theory",
        detail:
          "Connect personal factors, social and environmental conditions, and behavior.",
        feedback:
          "Relevant constructs from the supplied review include Self-Efficacy, Social Support, Observational Learning, Behavioral Skills, and Opportunities And Barriers. Identify the mechanism your activities will actually address.",
      },
      {
        id: "tpb",
        label: "Theory Of Planned Behavior",
        detail:
          "Explore attitudes, subjective norms, perceived behavioral control, and behavioral intention.",
        feedback:
          "This lens can help explain intentions and perceived control. Strong intentions will not create a bus route, affordable service, or accessible space; connect your plan to actual conditions too.",
      },
      {
        id: "hbm",
        label: "Health Belief Model",
        detail:
          "Explore perceived benefits and barriers, cues to action, and self-efficacy within the six-construct model.",
        feedback:
          "Benefits, barriers, cues, and confidence can inform planning. Do not assume low perceived health risk is the main issue in this case, or rely only on messages when access is constrained.",
      },
    ],
  },
  {
    id: "stakeholders",
    title: "Identify Stakeholders",
    question: "Who will shape the pilot before it launches?",
    context:
      "You have limited preparation time. Choose an engagement approach and consider whose perspective it includes or misses.",
    max: 1,
    choices: [
      {
        id: "shared",
        label:
          "Co-design with commuter and disability student advisors, services, recreation, and transport staff",
        detail:
          "Invite population representatives and the people who control key resources.",
        feedback:
          "This connects lived experience with delivery and access decisions. Agree who decides what and how participation will be supported.",
      },
      {
        id: "delivery",
        label:
          "Ask recreation and student services to design delivery, then invite student feedback",
        detail:
          "Start with delivery expertise and consult the population after a draft exists.",
        feedback:
          "This may save staff time initially, but late consultation can miss commuter and disability access needs. Build an early opportunity for students to change the design.",
      },
      {
        id: "resources",
        label:
          "Start with administrators and facilities staff to secure space and budget",
        detail:
          "Clarify institutional constraints before discussing activities.",
        feedback:
          "Resource decisions matter. Add affected students to the decision process before treating a feasible room or budget as an acceptable program.",
      },
    ],
  },
  {
    id: "intervention",
    title: "Design The Intervention",
    question: "Which package will you pilot?",
    context:
      "These are fictional planning estimates, not approved prices. Choose a package within the initial $2,400 budget, then examine its fit with your earlier priorities.",
    max: 1,
    choices: [
      {
        id: "micro",
        label: "Short, peer-supported movement sessions during class gaps",
        detail:
          "16 adaptable sessions over eight weeks, an accessible indoor option, and voluntary activity partners. Estimate: $1,800.",
        cost: 1800,
        feedback:
          "This can combine social support, supported practice, and convenient opportunities. Co-design actual times and activities; do not assume everyone can use the same format.",
      },
      {
        id: "flex",
        label:
          "Flexible access options with student-designed routes and resource loans",
        detail:
          "Accessible indoor/outdoor options, a small resource pool, and peer check-ins without a required extra trip. Estimate: $1,300.",
        cost: 1300,
        feedback:
          "This prioritizes opportunity and flexibility. Check route access and build optional support for students who want company or help starting.",
      },
      {
        id: "challenge",
        label: "A phone-based activity challenge with prizes and peer teams",
        detail:
          "A digital challenge with outreach, small prizes, and a limited access-support fund. Estimate: $2,200.",
        cost: 2200,
        feedback:
          "Teams may create connection, but phone requirements, competition, and step-based measures can exclude students. Provide equivalent participation routes and test acceptability before assuming this format fits.",
      },
    ],
  },
  {
    id: "logic",
    title: "Develop The Logic Model",
    question: "Which change pathway best expresses your plan?",
    context:
      "Your selected intervention supplies the activities. Choose the mechanism and outcome pathway you will explain and test.",
    max: 1,
    choices: [
      {
        id: "confidence",
        label:
          "Supported participation → confidence and social support → continued activity participation",
        detail:
          "Outputs count delivery; confidence and support are short-term changes; participation is a later outcome.",
        feedback:
          "A plausible hypothesis for a supported or peer-based intervention. Make sure the activities actually provide practice and support, and check access assumptions.",
      },
      {
        id: "access",
        label:
          "More usable opportunities → improved access → activity participation",
        detail:
          "Track whether opportunities become practically usable, then whether students participate.",
        feedback:
          "A plausible hypothesis for an access-focused intervention. An available resource is not automatically accessible; ask students about actual use.",
      },
      {
        id: "direct",
        label:
          "Activities delivered → immediate improvement in population health",
        detail: "Treat delivery as a direct indication of health impact.",
        feedback:
          "This skips mechanisms, participation, timing, and alternative explanations. A short pilot can assess feasibility and early outcomes; it cannot establish population health impact from delivery counts alone.",
      },
    ],
  },
  {
    id: "implementation",
    title: "Implementation Planning",
    question: "How will you organize delivery?",
    context:
      "Use two preparation weeks for co-design, access checks, and training. Delivery then runs for eight weeks, using the staff time supplied in the case.",
    max: 1,
    choices: [
      {
        id: "routine",
        label:
          "Build delivery into existing campus days and check times with students",
        detail:
          "Recruit through commuter channels; confirm an accessible setting and train peer leaders before delivery.",
        feedback:
          "This responds to extra-trip and schedule barriers. Confirm that the specific times work for different commuter routines and that staff capacity covers preparation and delivery.",
      },
      {
        id: "evening",
        label: "Run one evening event each week after classes",
        detail: "Concentrate delivery into a predictable weekly time.",
        feedback:
          "Predictability can help some students, but the supplied case describes bus and paid-work conflicts. Offer an equivalent accessible option or justify a different schedule.",
      },
      {
        id: "hybrid",
        label: "Combine self-paced options with brief in-person support",
        detail:
          "Allow flexible participation, with low-tech information and optional peer contact.",
        feedback:
          "Flexibility may fit varied routines. Plan support, accessible materials, and a way to understand participation without requiring a smartphone or surveillance.",
      },
    ],
  },
  {
    id: "evaluation",
    title: "Evaluation Planning",
    question: "Which two measures will guide your pilot review?",
    context:
      "Select one or two measures. Consider both delivery and the outcome pathway you chose; collect only information you need with an appropriate consent and privacy process.",
    max: 2,
    choices: [
      {
        id: "reach",
        label: "Reach, attendance, and who could participate",
        detail:
          "A simple delivery log, reviewed weekly and at week eight. Process information, not proof of effectiveness.",
        feedback:
          "Useful for feasibility and delivery. Explain who was not reached and pair this with an outcome measure when feasible.",
      },
      {
        id: "confidence",
        label: "Change in confidence and perceived social support",
        detail:
          "Short voluntary baseline and week-eight items, with careful matching and reporting.",
        feedback:
          "Fits a confidence/support pathway. Attrition and self-report affect interpretation; a before/after change alone does not establish causation.",
      },
      {
        id: "access",
        label: "Whether opportunities fit students' routines and access needs",
        detail:
          "Brief voluntary feedback before launch, during delivery, and at week eight.",
        feedback:
          "Fits an access pathway. Include students who did not attend so the results do not reflect only those already able to participate.",
      },
      {
        id: "participation",
        label: "Change in self-reported activity participation",
        detail:
          "A consistent, appropriate measure at baseline and week eight; later follow-up if feasible.",
        feedback:
          "Addresses behavior more directly, but an eight-week self-report comparison has important limitations. Choose an appropriate measure rather than assuming step counts suit everyone.",
      },
      {
        id: "health",
        label: "Population health improvement by week eight",
        detail:
          "Treat the short pilot as an assessment of broad health impact.",
        feedback:
          "The scale, duration, and design do not support this claim. Use feasible process and early-outcome measures, and be explicit about what remains unknown.",
      },
    ],
  },
];

export const adaptationChoices: CaseChoice[] = [
  {
    id: "scale",
    label: "Protect the main mechanism and pilot a smaller, accessible version",
    detail:
      "Use a revised estimate of up to $1,450 and explain what you will reduce without removing access support.",
    feedback:
      "A defensible adaptation when the core activity can be delivered on a smaller scale. Recheck staffing, access, and which evaluation targets must change.",
  },
  {
    id: "retain",
    label:
      "Keep the design if it still fits; otherwise pause commitments and confirm extra support",
    detail: "Do not assume new funds or partner support are available.",
    feedback:
      "Compare the actual estimate with the reduced budget. A low-cost plan may still fit; a more expensive plan needs a confirmed change before launch.",
  },
  {
    id: "posters",
    label: "Replace the activity package with a $700 awareness campaign",
    detail:
      "Use lower-cost messages instead of the originally proposed participation or access activities.",
    feedback:
      "This lowers the cash estimate but changes the intervention mechanism. Information alone may leave the identified access and social-support needs unresolved; revise the logic model and evaluation accordingly.",
  },
];

export type CaseAnswer = {
  choices: string[];
  reasoning: string;
  reviewed: boolean;
};
export type CaseState = {
  version: 1;
  caseId: typeof CASE_ID;
  step: number;
  name: string;
  answers: Record<string, CaseAnswer>;
  adaptation: string;
  adaptationReviewed: boolean;
  reflection: string;
  objective: string;
};
export function newCaseState(): CaseState {
  return {
    version: 1,
    caseId: CASE_ID,
    step: 0,
    name: "Campus Connections Pilot",
    answers: {},
    adaptation: "",
    adaptationReviewed: false,
    reflection: "",
    objective: "",
  };
}
export function getCaseAnswer(state: CaseState, stageId: string): CaseAnswer {
  return (
    state.answers[stageId] || { choices: [], reasoning: "", reviewed: false }
  );
}
export function selectedChoices(
  state: CaseState,
  stageId: string,
): CaseChoice[] {
  const stage = caseStages.find((stage) => stage.id === stageId);
  return (
    stage?.choices.filter((choice) =>
      getCaseAnswer(state, stageId).choices.includes(choice.id),
    ) || []
  );
}
export function firstChoice(
  state: CaseState,
  stageId: string,
): CaseChoice | undefined {
  return selectedChoices(state, stageId)[0];
}
export function updateCaseChoice(
  state: CaseState,
  stageId: string,
  choiceId: string,
): CaseState {
  const stageIndex = caseStages.findIndex((stage) => stage.id === stageId);
  const stage = caseStages[stageIndex];
  if (!stage || !stage.choices.some((choice) => choice.id === choiceId))
    throw Error("Unknown case choice");
  const next = structuredClone(state);
  const current = getCaseAnswer(next, stageId);
  const choices =
    stage.max === 1
      ? [choiceId]
      : current.choices.includes(choiceId)
        ? current.choices.filter((id) => id !== choiceId)
        : [...current.choices, choiceId];
  if (choices.length > stage.max) return state;
  next.answers[stageId] = { ...current, choices, reviewed: false };
  for (const later of caseStages.slice(stageIndex + 1))
    if (next.answers[later.id]) next.answers[later.id].reviewed = false;
  next.adaptationReviewed = false;
  return next;
}
export function reviewedCaseStages(state: CaseState): number {
  return caseStages.filter((stage) => getCaseAnswer(state, stage.id).reviewed)
    .length;
}
export function caseComplete(state: CaseState): boolean {
  return reviewedCaseStages(state) === 9 && state.adaptationReviewed;
}
export function parseCaseState(raw: string): CaseState {
  const state = JSON.parse(raw) as CaseState;
  if (
    !state ||
    state.version !== 1 ||
    state.caseId !== CASE_ID ||
    !Number.isInteger(state.step) ||
    state.step < 0 ||
    state.step > 11 ||
    typeof state.name !== "string" ||
    state.name.length > 100 ||
    !state.answers ||
    Array.isArray(state.answers) ||
    typeof state.answers !== "object" ||
    typeof state.adaptation !== "string" ||
    typeof state.adaptationReviewed !== "boolean" ||
    typeof state.reflection !== "string" ||
    typeof state.objective !== "string"
  )
    throw Error("Unsupported case save");
  for (const [id, answer] of Object.entries(state.answers)) {
    const stage = caseStages.find((stage) => stage.id === id);
    if (
      !stage ||
      !answer ||
      !Array.isArray(answer.choices) ||
      answer.choices.length > stage.max ||
      new Set(answer.choices).size !== answer.choices.length ||
      answer.choices.some(
        (choice) => !stage.choices.some((option) => option.id === choice),
      ) ||
      typeof answer.reasoning !== "string" ||
      typeof answer.reviewed !== "boolean" ||
      (answer.reviewed && !answer.choices.length)
    )
      throw Error("Unsupported case answer");
  }
  if (
    state.adaptation &&
    !adaptationChoices.some((choice) => choice.id === state.adaptation)
  )
    throw Error("Unsupported adaptation");
  if (state.adaptationReviewed && !state.adaptation)
    throw Error("Unsupported adaptation");
  return state;
}

export function estimatedCost(state: CaseState): number | null {
  const cost = firstChoice(state, "intervention")?.cost;
  if (cost === undefined) return null;
  if (state.adaptation === "scale") return Math.min(cost, 1450);
  if (state.adaptation === "posters") return 700;
  return cost;
}
export function caseConnections(state: CaseState): string[] {
  const notes: string[] = [];
  const needs = getCaseAnswer(state, "needs").choices;
  const intervention = firstChoice(state, "intervention")?.id;
  const logic = firstChoice(state, "logic")?.id;
  const measures = getCaseAnswer(state, "evaluation").choices;
  if (needs.length && !needs.includes("access"))
    notes.push(
      "Keep the supplied time, cost, and disability-access constraints in view, even when your primary determinant is confidence or support.",
    );
  if (needs.includes("confidence") && intervention === "flex")
    notes.push(
      "Your flexible-access package needs a specific supported-practice or confidence element to address your selected confidence priority.",
    );
  if (needs.includes("support") && intervention === "flex")
    notes.push(
      "Make the optional peer check-ins concrete if social support is a main target; self-guided opportunities alone do not supply it.",
    );
  if (intervention === "challenge")
    notes.push(
      "Provide non-phone and non-step-count participation options; check how competition affects accessibility and belonging.",
    );
  if (firstChoice(state, "implementation")?.id === "evening")
    notes.push(
      "Evening delivery conflicts with the stated bus and paid-work barriers. Explain an equivalent option or revise the schedule.",
    );
  if (
    logic === "confidence" &&
    measures.length &&
    !measures.includes("confidence")
  )
    notes.push(
      "Your change pathway includes confidence and support, but your chosen measures do not directly assess them.",
    );
  if (logic === "access" && measures.length && !measures.includes("access"))
    notes.push(
      "Your pathway depends on improved access. Include a way to learn whether the opportunities are actually usable.",
    );
  if (measures.length && !measures.includes("reach"))
    notes.push(
      "Add a feasible process check for reach and delivery, even if your main measures concern outcomes.",
    );
  if (logic === "direct" || measures.includes("health"))
    notes.push(
      "Scale back population-health claims. This short feasibility pilot cannot establish broad health impact.",
    );
  if (firstChoice(state, "evidence")?.id === "rollout")
    notes.push(
      "The supplied published review reports associations, not proof of local intervention effectiveness. Reconsider a campus-wide rollout claim.",
    );
  const cost = estimatedCost(state);
  if (state.adaptation && cost !== null && cost > caseBrief.revisedBudget)
    notes.push(
      `The current $${cost.toLocaleString("en-US")} estimate exceeds the revised $1,600 budget. Confirm a smaller scope or real additional support before committing.`,
    );
  if (state.adaptation === "posters")
    notes.push(
      "The awareness-only adaptation changes your activities. Revisit the theory mechanism, logic model, and evaluation instead of retaining the original pathway unchanged.",
    );
  return notes;
}

export function theoryMechanism(state: CaseState): string {
  switch (firstChoice(state, "theory")?.id) {
    case "tpb":
      return "Attitudes Towards The Behavior; Subjective Norms; Perceived Behavioral Control; Behavioral Intention. Explain how supportive opportunities and social expectations could affect intentions and action.";
    case "hbm":
      return "Perceived Benefits; Perceived Barriers; Cues To Action; Self-Efficacy. Explain which beliefs and practical obstacles the activities address; do not assume susceptibility or severity is the main determinant here.";
    case "sct":
      return "Self-Efficacy; Social Support; Observational Learning; Behavioral Skills; Opportunities And Barriers. Link supported practice and peer relationships with usable opportunities to participate.";
    default:
      return "Select a theory, then explain how its constructs connect your priorities to the proposed activities.";
  }
}

function choiceText(state: CaseState, id: string): string {
  return selectedChoices(state, id)
    .map((choice) => choice.label)
    .join("; ");
}
function setFields(
  project: Project,
  index: number,
  fields: Record<string, string>,
  output: string,
) {
  Object.assign(project.stages[index].fields, fields);
  project.stages[index].output = output;
}
export function caseToProgram(state: CaseState): Project {
  const project = newProject(
    `${state.name.trim() || "Campus Connections Pilot"} — Fictional Case`,
  );
  project.example = true;
  const label = (id: string) => choiceText(state, id) || "Not yet decided";
  const reasoning = (id: string) =>
    getCaseAnswer(state, id).reasoning || "Add your reasoning.";
  const intervention = firstChoice(state, "intervention");
  const adaptation = adaptationChoices.find(
    (choice) => choice.id === state.adaptation,
  );
  const activities =
    state.adaptation === "posters"
      ? adaptation!.label
      : intervention?.label || "Not yet decided";
  const cost = estimatedCost(state);
  const theoryId = firstChoice(state, "theory")?.id;
  const theoryName =
    theoryId === "tpb"
      ? "Theory of Planned Behavior"
      : theoryId === "hbm"
        ? "Health Belief Model"
        : theoryId === "sct"
          ? "Social Cognitive Theory"
          : "";
  const warnings = caseConnections(state);
  const notes =
    "Fictional case proposal. All local circumstances and resource estimates are invented teaching material; choices are not evidence of effectiveness.";
  setFields(
    project,
    0,
    {
      "Public health issue": "Physical Inactivity",
      "Target population": caseBrief.population,
      "Geographic setting": "Fictional Elmbridge College commuter community",
      "Priority behavior or outcome": label("problem"),
      "Preliminary program goal": label("problem"),
    },
    `${notes}\nPriority: ${label("problem")}.\n${reasoning("problem")}`,
  );
  setFields(
    project,
    1,
    {
      "Behavioral determinants": label("needs"),
      "Environmental and structural barriers": caseBrief.barriers.join("\n"),
      "Community resources": caseBrief.assets.join("\n"),
      "Health disparities":
        "Unequal access is a concern to investigate; this case supplies no representative disparity estimate.",
      "Missing information and research questions":
        "Which options fit different commuter routines? Who is not represented in the listening notes? What accessibility changes are needed?",
    },
    `${reasoning("needs")}\nSocial conditions: ${caseBrief.socialConditions.join(" ")}`,
  );
  project.stages[2].rows = [
    {
      "Article or report title": caseEvidence.title,
      "Author or organization": caseEvidence.authors,
      "Publication year": caseEvidence.year,
      "URL or DOI": caseEvidence.url,
      "Main findings": caseEvidence.finding,
      Limitations: caseEvidence.limitation,
      Relevance: caseEvidence.relevance,
    },
    {
      "Article or report title":
        "Fictional commuter listening and resource notes — teaching case, not a publication",
      "Author or organization": "Invented Elmbridge College case team",
      "Publication year": "Not applicable — fictional teaching material",
      "URL or DOI": "Not applicable — no real local source",
      "Main findings": caseBrief.voices
        .map((voice) => `${voice.person}: ${voice.quote}`)
        .join("\n"),
      Limitations:
        "Invented qualitative context; not a representative sample or effectiveness study.",
      Relevance:
        "Provides the fixed circumstances to reason about within this exercise.",
    },
  ];
  project.stages[2].output = `${label("evidence")}\n${reasoning("evidence")}\n${caseEvidence.limitation}`;
  setFields(
    project,
    3,
    {
      "Selected theory": theoryName,
      "Determinant → construct → activity mapping": `Priorities: ${label("needs")}\nMechanism: ${theoryMechanism(state)}\nActivities: ${activities}`,
      "Why this theory fits; limitations": reasoning("theory"),
    },
    `${label("theory")}\n${theoryMechanism(state)}`,
  );
  project.stages[4].rows = [
    {
      Stakeholder: label("stakeholders"),
      "Potential role":
        "Co-design, access review, resource decisions, and delivery roles to confirm",
      Interests: "Ask each group; no support is assumed",
      Influence: "Not yet confirmed",
      "Engagement plan": reasoning("stakeholders"),
    },
  ];
  project.stages[4].output = label("stakeholders");
  setFields(
    project,
    5,
    {
      "Proposed activities": activities,
      "Determinants addressed": label("needs"),
      "Theory constructs": theoryMechanism(state),
      "Support from supplied sources": caseEvidence.relevance,
      "Evidence status": "Theory-informed proposal",
      "Implementation challenges": caseBrief.barriers.join("\n"),
      "Population adaptations":
        "Co-design accessible options, avoid mandatory extra campus trips, and offer low-tech participation routes.",
    },
    `${reasoning("intervention")}\n${adaptation ? `Adaptation: ${adaptation.label}. ${adaptation.feedback}` : "Adaptation not yet decided."}`,
  );
  setFields(
    project,
    6,
    {
      Inputs: caseBrief.assets.join("\n"),
      Activities: activities,
      Outputs:
        intervention?.id === "micro"
          ? "Proposed delivery: 16 sessions before any scope revision; confirm revised schedule after adaptation."
          : "Usable opportunities delivered, resources made available, and students reached; set quantities after co-design.",
      "Short-term outcomes":
        firstChoice(state, "logic")?.id === "access"
          ? "Improved usable access"
          : "Confidence and social support; review the chosen pathway",
      "Intermediate outcomes": "Activity participation",
      "Long-term outcomes":
        "Sustained participation and wellbeing require later follow-up; no health effect is established.",
      Assumptions:
        "Activities fit student routines, resources are sufficient, and the proposed mechanism leads to participation.",
      "External factors": caseBrief.socialConditions.join("\n"),
    },
    `${label("logic")}\n${reasoning("logic")}`,
  );
  project.stages[7].rows = [
    {
      "Program activity": activities,
      Timeline: caseBrief.timeline,
      "Staffing / owner":
        "Proposed coordinator and peer leaders, with student advisors; confirm responsibilities",
      Resources: caseBrief.assets.join("\n"),
      "Budget category": `${cost === null ? "Unspecified" : `$${cost}`} fictional planning estimate; revised available budget $1,600 after adaptation.`,
    },
  ];
  setFields(
    project,
    7,
    {
      "Recruitment strategy":
        "Use commuter and student-service channels, with accessible and low-tech options.",
      "Implementation barriers": `${label("implementation")}\n${reasoning("implementation")}`,
    },
    `${label("implementation")}\n${adaptation?.label || "Adaptation not yet decided"}`,
  );
  const measures = selectedChoices(state, "evaluation");
  project.stages[8].rows = measures.map((measure): Row => ({
    "Performance indicator": measure.label,
    "Data collection method": measure.detail,
    "Measurement timeline":
      "As specified in the selected measure; confirm procedures before delivery",
    "Logic model outcome":
      measure.id === "reach"
        ? "Process / outputs"
        : measure.id === "access"
          ? "Short-term access"
          : measure.id === "confidence"
            ? "Short-term confidence and support"
            : measure.id === "participation"
              ? "Intermediate participation"
              : "Health impact — not supported by this pilot design",
  }));
  setFields(
    project,
    8,
    {
      "SMART objectives":
        state.objective ||
        "Set an objective with an appropriate measure, timeframe, and justified target after baseline and feasibility review.",
      "Process evaluation questions":
        "Who was reached, what was delivered, and who could not participate?",
      "Outcome evaluation questions": label("evaluation"),
      "Connection to logic model": label("logic"),
    },
    `${reasoning("evaluation")}\nReflection: ${state.reflection || "Not entered"}\n${warnings.length ? `Unresolved issues:\n${warnings.join("\n")}` : "Confirm feasibility and collect evidence before drawing conclusions."}`,
  );
  // A teaching decision is not verification of a completed real-world plan.
  project.stages.forEach((stage) => {
    stage.reviewed = false;
  });
  return project;
}
