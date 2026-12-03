import { newProject } from "./model";

export const PRACTICE_KEY = "phpl.theory-practice.hbm.v1";
export const practiceConstructs = [
  {
    id: "susceptibility",
    name: "Perceived Susceptibility",
    meaning:
      "A person's belief about their likelihood of developing an illness or condition.",
  },
  {
    id: "severity",
    name: "Perceived Severity",
    meaning:
      "A person's belief about how serious a condition and its consequences would be.",
  },
  {
    id: "benefits",
    name: "Perceived Benefits",
    meaning:
      "A person's belief about the value of taking the proposed health action.",
  },
  {
    id: "barriers",
    name: "Perceived Barriers",
    meaning:
      "A person's view of the costs or obstacles involved in taking action. Some obstacles are real service or environmental constraints.",
  },
  {
    id: "cues",
    name: "Cues To Action",
    meaning: "Prompts or triggers that help someone begin a specific action.",
  },
  {
    id: "efficacy",
    name: "Self-Efficacy",
    meaning:
      "A person's confidence that they can carry out the actions involved.",
  },
] as const;
export type ConstructId = (typeof practiceConstructs)[number]["id"];
export type PracticeAction = {
  id: string;
  label: string;
  fit: "Strong Fit" | "Partial Fit" | "Limited Fit";
  explanation: string;
  tradeoff: string;
};
export type PracticeRound = {
  id: string;
  person: string;
  context: string;
  quote: string;
  construct: ConstructId;
  explanation: string;
  distinction: string;
  actions: PracticeAction[];
};
export const practiceRounds: PracticeRound[] = [
  {
    id: "risk",
    person: "Sam",
    context: "A student who lives in a residence hall",
    quote: "I hear about flu, but I don't really think it could affect me.",
    construct: "susceptibility",
    explanation:
      "Sam is describing perceived likelihood: whether the condition could affect them. The scenario does not establish Sam's actual medical risk.",
    distinction:
      "Susceptibility concerns perceived likelihood. Severity concerns perceived consequences if illness occurs.",
    actions: [
      {
        id: "discussion",
        label:
          "Explore Sam's understanding of risk using reviewed, relevant information.",
        fit: "Strong Fit",
        explanation:
          "A respectful discussion addresses the belief Sam actually expressed and gives room for questions.",
        tradeoff:
          "Accurate information can inform perceived risk; it does not guarantee a decision or behavior change. Avoid exaggerating risk.",
      },
      {
        id: "reminder",
        label: "Send a booking reminder with the clinic link.",
        fit: "Partial Fit",
        explanation:
          "A reminder supplies a cue to action, but it may not address why Sam sees little personal relevance.",
        tradeoff:
          "This could help later if forgetting is also a barrier. First ask what Sam already understands.",
      },
      {
        id: "hours",
        label: "Extend clinic opening hours.",
        fit: "Limited Fit",
        explanation:
          "Longer hours could improve access, but Sam has not identified opening hours as the current issue.",
        tradeoff:
          "Access changes may still be important for other students. Do not assume one student's explanation represents everyone.",
      },
    ],
  },
  {
    id: "consequences",
    person: "Alex",
    context: "A student balancing classes and a part-time job",
    quote:
      "Even if I got sick, I don't think the consequences would matter much to my daily life.",
    construct: "severity",
    explanation:
      "Alex is discussing how serious the consequences would feel, rather than the likelihood of illness.",
    distinction:
      "A person can perceive a condition as likely but not serious, or serious but unlikely. Those beliefs need separate exploration.",
    actions: [
      {
        id: "link",
        label: "Make the appointment link easier to find.",
        fit: "Partial Fit",
        explanation:
          "A clearer link can make action easier, but it does not directly explore Alex's view of consequences.",
        tradeoff:
          "Useful service design can accompany a discussion; neither should be assumed to resolve the other issue.",
      },
      {
        id: "consequences",
        label:
          "Discuss possible consequences in relation to Alex's own responsibilities, using accurate information.",
        fit: "Strong Fit",
        explanation:
          "This connects perceived consequences to the context Alex considers meaningful.",
        tradeoff:
          "Invite reflection instead of using fear or assuming Alex will value every consequence in the same way.",
      },
      {
        id: "skills",
        label: "Offer a step-by-step booking practice session.",
        fit: "Limited Fit",
        explanation:
          "Practice supports self-efficacy. Alex has not said booking feels difficult.",
        tradeoff:
          "Ask about confidence separately before choosing skills support as the main response.",
      },
    ],
  },
  {
    id: "value",
    person: "Morgan",
    context: "A student considering the campus clinic",
    quote:
      "I understand what the clinic offers. I'm still not convinced that taking this action would be worthwhile for me.",
    construct: "benefits",
    explanation:
      "Morgan is weighing the perceived value of taking the proposed action.",
    distinction:
      "Benefits describe the value someone expects from acting. Barriers describe costs or obstacles they expect to encounter.",
    actions: [
      {
        id: "hours",
        label: "Offer appointments at a different time of day.",
        fit: "Partial Fit",
        explanation:
          "A different time could reduce an access barrier if one exists, but it may not address Morgan's doubts about value.",
        tradeoff:
          "A convenient action can still seem unimportant. Explore both value and access when needed.",
      },
      {
        id: "repeat",
        label: "Repeat the booking reminder more often.",
        fit: "Limited Fit",
        explanation:
          "More reminders target cues to action, not the value Morgan expects from taking the action.",
        tradeoff:
          "Repeated prompts can be unhelpful when a person's underlying question remains unanswered.",
      },
      {
        id: "weigh",
        label:
          "Discuss expected benefits and limitations, then invite Morgan to weigh their relevance.",
        fit: "Strong Fit",
        explanation:
          "This directly addresses the question of value while supporting an informed decision.",
        tradeoff:
          "Use reviewed information. Do not promise benefits that the supplied evidence does not support.",
      },
    ],
  },
  {
    id: "access",
    person: "Priya",
    context: "A student who works during the clinic's opening hours",
    quote:
      "I want to go, but every appointment overlaps with my shift. I can't afford to miss paid work.",
    construct: "barriers",
    explanation:
      "Priya describes scheduling and financial obstacles. These are service and resource constraints, not simply a lack of motivation.",
    distinction:
      "Recognizing a barrier is not enough: the proposed program must address the obstacle or acknowledge what it cannot change.",
    actions: [
      {
        id: "co-design",
        label:
          "Ask affected students about workable times and pilot an accessible appointment option.",
        fit: "Strong Fit",
        explanation:
          "This changes the service in response to the actual scheduling obstacle.",
        tradeoff:
          "Check staffing, costs, accessibility, and whether the new times genuinely work before claiming the barrier is solved.",
      },
      {
        id: "value",
        label: "Provide more information about the value of attending.",
        fit: "Limited Fit",
        explanation:
          "Priya already wants to attend. More information alone does not create time off or replace lost wages.",
        tradeoff:
          "Education can support a program, but it should not substitute for an access response here.",
      },
      {
        id: "reminder",
        label: "Send a reminder before each available appointment.",
        fit: "Partial Fit",
        explanation:
          "Reminders may help attendance once an appointment is feasible, but the available times still conflict with work.",
        tradeoff:
          "Combine reminders with a feasible access change rather than treating reminders as the complete solution.",
      },
    ],
  },
  {
    id: "prompt",
    person: "Jules",
    context: "A student who intends to book",
    quote:
      "I mean to make the appointment, but it keeps slipping my mind. A timely prompt with the right link would help.",
    construct: "cues",
    explanation:
      "Jules explicitly identifies a missing prompt that could help turn an existing intention into an action.",
    distinction:
      "A cue prompts action. It does not necessarily increase confidence, remove access barriers, or change beliefs about benefits.",
    actions: [
      {
        id: "hours",
        label: "Add more clinic opening hours.",
        fit: "Limited Fit",
        explanation:
          "Expanded hours can help access, but Jules is describing forgetting rather than a scheduling problem.",
        tradeoff:
          "Ask whether timing is also an issue before allocating resources on that assumption.",
      },
      {
        id: "prompt",
        label:
          "Offer an opt-in reminder at a useful time with a direct booking link.",
        fit: "Strong Fit",
        explanation:
          "This provides a specific cue that matches Jules's request.",
        tradeoff:
          "Ask about preferred channels and timing, respect privacy, and check whether the link is accessible.",
      },
      {
        id: "workshop",
        label: "Run a session about the possible consequences of illness.",
        fit: "Partial Fit",
        explanation:
          "A discussion may inform beliefs, but the stated obstacle is the missing prompt.",
        tradeoff:
          "Avoid adding a larger educational activity when a simpler, well-timed cue could address the stated need.",
      },
    ],
  },
  {
    id: "confidence",
    person: "Casey",
    context: "A student unfamiliar with the booking process",
    quote:
      "I want to book, but I don't feel confident using the form or asking for the support I need.",
    construct: "efficacy",
    explanation:
      "Casey is describing confidence in carrying out the necessary actions. The form itself may also need accessibility improvements.",
    distinction:
      "Self-efficacy concerns confidence in acting. Barriers can exist alongside it; avoid interpreting a difficult system as an individual failing.",
    actions: [
      {
        id: "reminder",
        label: "Send another reminder that appointments are available.",
        fit: "Limited Fit",
        explanation:
          "Knowing appointments exist does not show Casey how to use the form or request support.",
        tradeoff:
          "A reminder can complement assistance after the confidence and access issues are addressed.",
      },
      {
        id: "facts",
        label: "Offer general information about the health action.",
        fit: "Partial Fit",
        explanation:
          "Information may answer questions, but Casey specifically needs confidence with the process.",
        tradeoff:
          "Check whether the person needs knowledge, practice, system changes, or a combination.",
      },
      {
        id: "practice",
        label:
          "Offer a supported walkthrough, a chance to practice, and an accessible way to ask for help.",
        fit: "Strong Fit",
        explanation:
          "Practice and support can build confidence while making the actual process easier to use.",
        tradeoff:
          "Also test and improve the form itself. Support should not be the only way to use an inaccessible service.",
      },
    ],
  },
];

export const practiceTwist = {
  title: "The Plan Meets Real Life",
  context:
    "The fictional team sends opt-in reminders. Students notice the clinic more, but shift-working students still cannot use the available hours. The team has limited funding for a pilot change.",
  question: "What would you prioritize next, and what would you need to check?",
  actions: [
    {
      id: "more-prompts",
      label: "Increase the reminder frequency.",
      fit: "Partial Fit",
      explanation:
        "Cues may help students who forget, but additional reminders do not remove the scheduling conflict described here.",
      tradeoff:
        "Use feedback to identify who needs reminders and who needs a different service arrangement.",
    },
    {
      id: "access-pilot",
      label:
        "Co-design a small access pilot with shift-working students and check staffing and affordability.",
      fit: "Strong Fit",
      explanation:
        "This responds to the newly specified barrier and tests feasibility before a broader rollout.",
      tradeoff:
        "Agree how to assess access and participation. An improvement in attendance alone would not establish the program's health effects.",
    },
    {
      id: "benefit-session",
      label:
        "Use the pilot budget for a general information session about benefits.",
      fit: "Limited Fit",
      explanation:
        "Information may be useful for some students, but the available feedback identifies a time-and-resource barrier.",
      tradeoff:
        "Match scarce resources to the problem that needs addressing; reassess if new evidence changes that understanding.",
    },
  ] satisfies PracticeAction[],
};

export type RoundAnswer = {
  construct: string;
  action: string;
  reviewed: boolean;
  reflection: string;
};
export type PracticeState = {
  version: 1;
  step: number;
  answers: Record<string, RoundAnswer>;
  twistAction: string;
  twistReviewed: boolean;
  takeaway: string;
};
export function newPracticeState(): PracticeState {
  return {
    version: 1,
    step: 0,
    answers: {},
    twistAction: "",
    twistReviewed: false,
    takeaway: "",
  };
}
export function parsePractice(raw: string): PracticeState {
  const value = JSON.parse(raw) as PracticeState;
  if (
    !value ||
    value.version !== 1 ||
    !Number.isInteger(value.step) ||
    value.step < 0 ||
    value.step > 8 ||
    !value.answers ||
    Array.isArray(value.answers) ||
    typeof value.answers !== "object" ||
    typeof value.twistAction !== "string" ||
    typeof value.twistReviewed !== "boolean" ||
    typeof value.takeaway !== "string"
  )
    throw Error("Unsupported practice save");
  for (const [id, answer] of Object.entries(value.answers)) {
    const round = practiceRounds.find((round) => round.id === id);
    if (
      !round ||
      !answer ||
      typeof answer.reflection !== "string" ||
      typeof answer.reviewed !== "boolean" ||
      (answer.construct !== "" &&
        !practiceConstructs.some(
          (construct) => construct.id === answer.construct,
        )) ||
      (answer.action !== "" &&
        !round.actions.some((action) => action.id === answer.action)) ||
      (answer.reviewed && (!answer.construct || !answer.action))
    )
      throw Error("Unsupported practice answer");
  }
  if (
    value.twistAction !== "" &&
    !practiceTwist.actions.some((action) => action.id === value.twistAction)
  )
    throw Error("Unsupported practice decision");
  if (value.twistReviewed && !value.twistAction)
    throw Error("Unsupported practice decision");
  return value;
}

export function reviewedRoundCount(state: PracticeState): number {
  return practiceRounds.filter((round) => state.answers[round.id]?.reviewed)
    .length;
}
export function practiceComplete(state: PracticeState): boolean {
  return (
    reviewedRoundCount(state) === practiceRounds.length && state.twistReviewed
  );
}
export function startProgramFromPractice() {
  const project = newProject("My Health Belief Model Program");
  project.stages[3].fields["Selected theory"] = "Health Belief Model";
  return project;
}
