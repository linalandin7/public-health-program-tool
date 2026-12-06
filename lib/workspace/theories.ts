import { theories } from "../model";
export const frameworks = [
  ...theories,
  {
    name: "Social Ecological Model",
    summary:
      "Organizes influences on health across individual, relationship, organizational, community, and policy levels.",
    constructs: [
      "Individual",
      "Interpersonal",
      "Organizational",
      "Community",
      "Policy",
    ],
    application:
      "Programs addressing interacting social and environmental conditions.",
    example:
      "Combine accessible services with organizational and policy support.",
    fit: "These are levels of influence, not individual behavioral constructs. Select only the levels your program intends to address.",
  },
];
// Authored candidate relationships, never an automatic prescription or evidence claim.
export const strategyLinks = [
  {
    theory: "Social Cognitive Theory",
    constructs: ["Self-efficacy", "Behavioral skills"],
    options: [
      "Graded skills practice",
      "Achievable mastery experiences",
      "Supportive goal-setting and feedback",
    ],
  },
  {
    theory: "Social Cognitive Theory",
    constructs: [
      "Observational learning",
      "Social support",
      "Collective efficacy",
    ],
    options: [
      "Peer modeling",
      "Peer support networks",
      "Collective problem-solving",
    ],
  },
  {
    theory: "Social Cognitive Theory",
    constructs: ["Opportunities and barriers"],
    options: [
      "Improve environmental access",
      "Reduce practical participation barriers",
    ],
  },
  {
    theory: "Health Belief Model",
    constructs: [
      "Perceived susceptibility",
      "Perceived severity",
      "Perceived benefits",
    ],
    options: ["Tailored risk and benefit communication"],
  },
  {
    theory: "Health Belief Model",
    constructs: ["Cues to action"],
    options: ["Timely prompts and reminders"],
  },
  {
    theory: "Health Belief Model",
    constructs: ["Self-efficacy"],
    options: ["Supported skills practice"],
  },
  {
    theory: "Health Belief Model",
    constructs: ["Perceived barriers"],
    options: ["Collaborative barrier reduction"],
  },
  {
    theory: "Theory of Planned Behavior",
    constructs: ["Attitudes towards the behavior"],
    options: ["Explore expected benefits and concerns"],
  },
  {
    theory: "Theory of Planned Behavior",
    constructs: ["Subjective norms"],
    options: ["Engage trusted peer supporters"],
  },
  {
    theory: "Theory of Planned Behavior",
    constructs: ["Perceived behavioral control"],
    options: [
      "Practical access support",
      "Action planning with barrier review",
    ],
  },
  {
    theory: "Theory of Planned Behavior",
    constructs: ["Behavioral intention"],
    options: ["Specific action planning"],
  },
  {
    theory: "Transtheoretical Model (Stages of Change)",
    constructs: ["Precontemplation", "Contemplation"],
    options: ["Readiness-sensitive discussion of options"],
  },
  {
    theory: "Transtheoretical Model (Stages of Change)",
    constructs: ["Preparation", "Action", "Maintenance"],
    options: ["Tailored action planning and follow-up"],
  },
  {
    theory: "Diffusion of Innovations",
    constructs: ["Trialability", "Observability"],
    options: ["Small pilot with visible learning"],
  },
  {
    theory: "Diffusion of Innovations",
    constructs: ["Compatibility", "Complexity", "Relative advantage"],
    options: [
      "Co-design adoption support",
      "Simplify delivery and demonstrate usefulness",
    ],
  },
  {
    theory: "Diffusion of Innovations",
    constructs: ["Communication channels", "Adopter categories"],
    options: ["Trusted organizational champions"],
  },
  {
    theory: "Social Ecological Model",
    constructs: ["Individual"],
    options: ["Skills and information support"],
  },
  {
    theory: "Social Ecological Model",
    constructs: ["Interpersonal"],
    options: ["Strengthen social support"],
  },
  {
    theory: "Social Ecological Model",
    constructs: ["Organizational"],
    options: ["Change organizational practices"],
  },
  {
    theory: "Social Ecological Model",
    constructs: ["Community"],
    options: ["Community partnership and environmental access"],
  },
  {
    theory: "Social Ecological Model",
    constructs: ["Policy"],
    options: ["Policy development and implementation"],
  },
];
export function strategySuggestions(theory: string, constructs: string[]) {
  return [
    ...new Set(
      strategyLinks
        .filter(
          (r) =>
            r.theory === theory &&
            r.constructs.some((c) => constructs.includes(c)),
        )
        .flatMap((r) => r.options),
    ),
  ];
}

export function validConstructs(theory: string, selected: string[]) {
  const allowed = new Set(
    frameworks.find((item) => item.name === theory)?.constructs || [],
  );
  return selected.filter((value) => allowed.has(value));
}
