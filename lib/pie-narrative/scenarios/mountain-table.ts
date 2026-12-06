import { buildBranchingCase, decision as d } from "./branching-case";
import type { AuthoredScreenContent, EvaluationApproach } from "../types";
const screens: Record<string, AuthoredScreenContent> = {};
screens["1"] = d(
  "Whose table is it?",
  "Six weeks before launch",
  "Moon Senior Center in Amritsar has funding for a twelve-week nutrition pilot. Regular visitors request shared meals, while homebound residents rarely appear in the center’s records. There is enough funding for one main approach, not a full meal service for everyone.",
  "asha",
  "The board wants a visible launch. I want us to know who we would miss before we promise anything.",
  "What will you establish first?",
  [
    [
      "Convene regular visitors and homebound residents to define an access goal.",
      "Shared problem definition can uncover needs hidden by attendance records. Reaching homebound residents takes time and support; reserve both rather than treating an invitation as participation.",
    ],
    [
      "Map food access and transport using existing partner records.",
      "An asset map can identify practical opportunities quickly. Partner records still reflect who already reaches services; plan to check their blind spots with residents.",
    ],
    [
      "Start with the shared meal most regular visitors requested.",
      "A familiar meal offers a concrete starting point and social connection. Center visitors are a convenience sample, so this choice risks defining everyone’s needs around the easiest group to reach.",
    ],
    [
      "Ask the dietitian to identify the strongest educational approach.",
      "Professional expertise can inform content and referrals. It cannot establish whether knowledge is the main barrier when affordability, mobility, and food preparation remain uncertain.",
    ],
  ],
);
const discovery = [
  [
    "2A",
    "Seats beyond the center",
    "Small listening groups include people who live alone, people who cook for extended families, and residents who cannot travel independently. Preferences differ even within the same neighborhood.",
    "harjit",
    "Please do not turn “older adults” into one menu or one story. Some of us want company; others need a way to get food home.",
  ],
  [
    "2B",
    "What the map leaves blank",
    "Your partner map shows nearby food vendors and an unused kitchen slot. It has no reliable information about homebound residents or who controls household food spending.",
    "ravi",
    "A nearby shop is not necessarily an accessible shop. Carrying groceries home can be the difficult part.",
  ],
  [
    "2C",
    "A popular idea, uneven access",
    "The shared-meal invitation fills quickly. Most responses come from people already attending activities. A volunteer mentions residents who would need an escort to attend.",
    "harjit",
    "A full room could look like success while the people with the biggest barriers never get a seat.",
  ],
  [
    "2D",
    "Knowledge is only one piece",
    "Simran’s conversations suggest many residents already know foods they would like to eat. Cost, chewing difficulties, limited cooking support, and transport create different constraints.",
    "simran",
    "A group session can support skills, but individual clinical concerns need appropriate assessment, not a generic meal prescription.",
  ],
];
for (const [id, title, text, person, quote] of discovery)
  screens[id] = d(
    title,
    "Planning · Week 1",
    text,
    person,
    quote,
    "How will you narrow the pilot’s priority?",
    [
      [
        "Combine brief resident interviews with a small access audit.",
        "Combining lived experience with practical checks strengthens the explanation of the problem. Include residents who decline or cannot attend, and keep the audit proportionate to the pilot.",
      ],
      [
        "Agree on an access goal with a resident group and document who is missing.",
        "A transparent priority can make a limited pilot fairer. Naming missing voices is a beginning; arrange an actual route for those residents to influence later decisions.",
      ],
      [
        "Use a short dietary questionnaire at the center.",
        "A questionnaire gives a consistent starting point, but center-based sampling can underrepresent people facing mobility barriers. Dietary self-report also does not establish clinical nutritional status.",
      ],
      [
        "Test the available kitchen and vendor capacity first.",
        "Operational feasibility matters when budgets are limited. If resources define the goal before residents do, a convenient service may address the wrong barrier.",
      ],
    ],
  );
const strategies: [string, string][] = [
  [
    "Pilot shared meals with an accessible attendance and referral plan.",
    "Social dining may address isolation and practical access together. It needs safe food handling, dependable staffing, and an explicit plan for residents who cannot attend.",
  ],
  [
    "Offer choice-based food baskets with a small delivery route.",
    "Choice and delivery can reduce access barriers while respecting preferences. Food storage, preparation support, delivery reliability, and recurring costs still determine whether baskets are useful.",
  ],
  [
    "Run practical cooking sessions with ingredients and access support.",
    "Supported practice may strengthen confidence and skills. Ingredient support makes the offer more credible, but residents unable to cook or travel will need a different pathway.",
  ],
  [
    "Build assisted food-access navigation with local vendors and partners.",
    "Navigation can connect existing resources without duplicating services. It works only when usable resources exist and residents receive practical help rather than another list of referrals.",
  ],
];
screens["3A"] = d(
  "Choose a mechanism",
  "Planning · Week 2",
  "Residents identify several barriers, but the pilot can sustain only one main delivery model. The resident group asks you to explain how the chosen activity is expected to improve access, not just how many people it will attract.",
  "simran",
  "Skills, social support, and practical access are different mechanisms. Which problem are we actually trying to change?",
  "Which approach will anchor Mountain Table?",
  strategies,
);
screens["3B"] = d(
  "A feasible offer is not yet a good fit",
  "Planning · Week 2",
  "The board favors the available kitchen, but interviews suggest that reaching food and using it at home may matter more for some residents. You must choose a primary model and describe its limits.",
  "asha",
  "We can negotiate a different use of the funds, but we need a credible plan now.",
  "Which model will you propose?",
  strategies,
);
const recruitment: [string, string][] = [
  [
    "Reserve places for residents facing access barriers and offer supported enrollment.",
    "An explicit access priority can improve fairness when demand exceeds capacity. Explain the criteria publicly, collect only necessary information, and review who is still excluded.",
  ],
  [
    "Use a first-come sign-up with phone and in-person options.",
    "Several enrollment routes reduce digital exclusion. First-come allocation can still favor people with more free time or stronger connections; monitor that effect.",
  ],
  [
    "Ask referral partners to nominate participants privately.",
    "Trusted referrals may reach people outside the center. Unpublished nomination rules can create gatekeeping, so clarify criteria and give residents a direct route to ask for a place.",
  ],
  [
    "Run an open launch before committing to an enrollment limit.",
    "An open launch may build interest, but it can create expectations the funded pilot cannot meet. Separate a public introduction from the number of people who can receive the ongoing service.",
  ],
];
screens["4A"] = d(
  "Demand exceeds the pilot",
  "Planning · Week 3",
  "Interest is strong. The team can support a limited group reliably, or invite many more people with less follow-through. Some residents are reluctant to disclose financial hardship in public.",
  "harjit",
  "Nobody should have to tell their whole financial story in a room full of neighbors.",
  "How will you allocate access?",
  recruitment,
);
screens["4B"] = d(
  "The quiet waiting list",
  "Planning · Week 3",
  "Your invitation reaches center visitors quickly. Partner referrals arrive more slowly, and the team is tempted to fill every place before those residents respond.",
  "ravi",
  "The easy-to-reach group will fill the list today. Delivery and supported enrollment take longer to arrange.",
  "How will you open enrollment?",
  recruitment,
);
screens["5"] = d(
  "What would count as useful?",
  "Before implementation",
  "The pilot cannot support a clinical trial. Simran asks for one primary evaluation question with a modest collection burden. Basic service records and safety checks will continue under every option.",
  "simran",
  "Choose a question that the pilot can answer. More forms do not automatically produce stronger evidence.",
  "What will your evaluation emphasize?",
  [
    [
      "Whether the planned service reaches residents facing access barriers.",
      "Process evaluation can reveal delivery gaps and unequal reach. Attendance alone cannot establish improved nutrition, and nonparticipation needs interpretation rather than blame.",
    ],
    [
      "How residents experience choice, dignity, and everyday usefulness.",
      "Experience accounts can explain why an offer works or fails. Invite people who stopped using it and make feedback safe; appreciative regular participants may not represent everyone.",
    ],
    [
      "Whether participants report more dependable access to varied foods.",
      "A repeated access measure is closer to the program goal than satisfaction alone. Self-report, changing prices, and a short uncontrolled pilot limit causal conclusions.",
    ],
    [
      "Whether confidence and perceived control improve alongside practical access.",
      "A theory-based approach examines the proposed mechanism. Confidence without affordable, usable food may not translate into meaningful change.",
    ],
  ],
);
const implementation = [
  [
    "6A",
    "A meal needs more than a menu",
    "The shared meal is popular, but volunteer hours are rising. Two residents cannot attend without an escort, and a participant needs individualized advice that the group menu cannot provide.",
    "asha",
    "We cannot quietly make volunteer overtime our delivery model.",
  ],
  [
    "6B",
    "The basket is not the outcome",
    "Food prices rise and a resident explains that some basket items are difficult to prepare. The delivery route also takes longer than planned.",
    "ravi",
    "We can buy cheaper fixed baskets or protect choice for a smaller group. Neither solves preparation support by itself.",
  ],
  [
    "6C",
    "Confidence meets the kitchen at home",
    "Cooking sessions are lively, but some residents lack suitable equipment or someone to help prepare food. Others enjoy the group while making few changes at home.",
    "simran",
    "A good demonstration does not remove every barrier in someone’s kitchen.",
  ],
  [
    "6D",
    "A referral that goes nowhere",
    "Navigation volunteers make many referrals, but several residents report that partner hours clash with transport availability. Some forms are difficult to complete independently.",
    "harjit",
    "Count a connection only after someone can actually use it. A phone number on a card is not access.",
  ],
];
for (const [id, title, text, person, quote] of implementation)
  screens[id] = d(
    title,
    "Implementation · Week 3",
    text,
    person,
    quote,
    "How will you adapt without losing the pilot’s purpose?",
    [
      [
        "Reduce the initial caseload and fund the practical support residents need.",
        "A smaller dependable service can be more useful than nominal reach. Document the access priority, inform people on the waiting list, and set a review date rather than quietly shrinking the offer.",
      ],
      [
        "Keep the planned reach and negotiate a defined partner contribution.",
        "A specific contribution may preserve reach without exhausting staff. Confirm staffing, responsibilities, and a fallback before counting an agreement as capacity.",
      ],
      [
        "Keep the current offer and add an optional support session.",
        "An extra session may help some residents. It can also add another attendance demand while leaving food, transport, or preparation barriers unchanged.",
      ],
      [
        "Let each volunteer team make local adjustments within the same budget.",
        "Local flexibility can produce useful adaptations. Without shared minimum standards and records, reliability and fairness may depend on which volunteer a resident happens to meet.",
      ],
    ],
  );
const resources: [string, string][] = [
  [
    "Negotiate unrestricted support with clear boundaries on publicity and resident data.",
    "Funding conditions shape implementation. Protect voluntary consent and resident choice; if the donor will not accept those boundaries, the apparent funding gain may carry unacceptable costs.",
  ],
  [
    "Accept a smaller contribution that supports the existing access priority.",
    "A smaller aligned contribution may protect the intervention’s purpose. Revise the budget openly and avoid promising the original reach on reduced resources.",
  ],
  [
    "Accept the offer with optional photographs and a separate consent process.",
    "Separate consent is necessary, but residents may still feel pressure if essential support is linked to a sponsor. Make refusal genuinely consequence-free and examine the donor’s influence on program decisions.",
  ],
  [
    "Decline sponsorship and ask volunteers to cover the shortfall temporarily.",
    "Refusing inappropriate conditions can protect trust. Unpaid labor is still a resource cost, so a temporary bridge needs a firm limit and an honest reduced-service plan.",
  ],
];
screens["7A"] = d(
  "A generous offer with conditions",
  "Implementation · Week 5",
  "A vendor offers support in return for prominent branding, regular participant photographs, and a standard food selection. The budget gap is real, but residents have asked to retain choice.",
  "asha",
  "The offer covers next month. It may also change whose priorities determine the service.",
  "How will you respond?",
  resources,
  "email",
);
screens["7B"] = d(
  "A bridge or a dependency?",
  "Implementation · Week 5",
  "After your adaptation, a sponsor offers help tied to public success stories. Volunteers want relief, while residents worry that declining a photograph could affect their place.",
  "harjit",
  "People can say yes because they are grateful, or because they think they have no choice.",
  "What agreement will you pursue?",
  resources,
);
const equity: [string, string][] = [
  [
    "Review missed visits privately and co-design an alternative with affected residents.",
    "A pattern of missed visits may reflect service design rather than motivation. Agree on a practical adjustment and check its cost; do not assume every household wants the same solution.",
  ],
  [
    "Pilot a supported collection or delivery option with a clear capacity limit.",
    "An access adaptation targets a plausible barrier. It should be tested with residents and reviewed for reliability rather than added as an unfunded promise.",
  ],
  [
    "Ask household members to collect food or pass on advice.",
    "Household support may help when the resident wants it. It can reduce autonomy or shift hidden work to caregivers, so obtain permission and retain a direct route for the resident.",
  ],
  [
    "Prioritize consistent participants until the service becomes stable.",
    "Stability matters, but attendance-based prioritization can systematically exclude those facing the greatest barriers. Explain any temporary limit and plan a route back into the service.",
  ],
];
screens["8A"] = d(
  "Who disappeared from the records?",
  "Implementation · Week 7",
  "The weekly register looks healthy, but people needing assistance are missing more often. One caregiver says the collection window overlaps with paid work.",
  "ravi",
  "Our average attendance hides the same residents being absent repeatedly.",
  "What will you change first?",
  equity,
  "text-message",
);
screens["8B"] = d(
  "A helpful relative, an unheard resident",
  "Implementation · Week 7",
  "Family members increasingly collect food and answer feedback questions. Staff are unsure whether the resident’s own preferences are still shaping decisions.",
  "harjit",
  "My family helps me. That does not mean someone else should answer every question for me.",
  "How will you respond?",
  equity,
);
const findings: Record<EvaluationApproach, { text: string }[]> = {
  process: [
    {
      text: "Pilot records show reliable service for regular users, but lower continuity among residents needing transport or preparation support. Some referrals have no documented follow-through. These are service records, not a population estimate.",
    },
  ],
  "participant-experiences": [
    {
      text: "Interviewed residents value familiar foods and respectful choice. Several people who stopped attending could not be reached, so the positive accounts may underrepresent less useful experiences.",
    },
  ],
  "behavioral-outcome": [
    {
      text: "Follow-up respondents describe more dependable food access, but some participants have no follow-up record. Prices and household support also changed; the pilot cannot establish that it caused a nutritional health improvement.",
    },
  ],
  "theory-based": [
    {
      text: "Residents with practical support describe greater confidence and control. Some confident participants still cannot obtain or prepare preferred foods, suggesting that confidence alone is not the whole mechanism.",
    },
  ],
};
const reporting: [string, string][] = [
  [
    "Report the pattern, missing voices, and a targeted next-cycle adaptation.",
    "A bounded conclusion can be useful without claiming proof. Pair what was observed with who is missing and a concrete change that the team can actually resource.",
  ],
  [
    "Gather a small amount of targeted follow-up before deciding on expansion.",
    "Focused follow-up can reduce an important uncertainty. Time-box it and keep current commitments clear rather than delaying every decision until the data are perfect.",
  ],
  [
    "Lead with participant stories and put limitations in an appendix.",
    "Stories can communicate value, but prominent success accounts may imply a more complete picture than the evidence supports. Keep the main limitation beside the main claim.",
  ],
  [
    "Conclude that the pilot has not demonstrated improved nutritional health.",
    "That conclusion appropriately avoids a clinical claim. It does not mean that delivery learning or improved access has no value; distinguish an unanswered health question from an unsuccessful service.",
  ],
];
for (const [id, title, text] of [
  [
    "9A",
    "A fuller picture",
    "The board reviews the service register alongside residents’ accounts. The sources illuminate different parts of the same pilot, and they do not all point in the same direction.",
  ],
  [
    "9B",
    "The missing denominator",
    "The board asks what proportion of older residents benefited. You know who enrolled, but not the total number facing food-access barriers in the neighborhood.",
  ],
  [
    "9C",
    "A story is not the whole result",
    "A donor wants one positive headline. Simran reminds the team that a small pilot can support a careful next decision without proving a health effect.",
  ],
]) {
  screens[id] = d(
    title,
    "Evaluation · Week 11",
    text,
    "simran",
    "Tell the board what this design can answer, and what it cannot.",
    "What conclusion will you take forward?",
    reporting,
  );
  screens[id].evaluationFindings = findings;
}
const sustainA: [string, string][] = [
  [
    "Fund a smaller next cycle with resident oversight, explicit support costs, and an access review.",
    "This path aligns commitments with resources and gives residents a role in adaptation. The next cycle can protect dependable access while testing whether the revised model reaches people previously missed.",
  ],
  [
    "Continue the current pilot for one short extension while securing partner commitments.",
    "A bounded extension preserves continuity and time to negotiate. Its value depends on a real deadline and an honest explanation of what will happen if commitments do not arrive.",
  ],
  [
    "Expand recruitment now and seek additional support after demand is visible.",
    "Visible demand may attract attention. Expanding before confirming support can dilute reliability and shift the cost to residents and volunteers.",
  ],
  [
    "Close the pilot with individual transition support and a documented handover.",
    "An orderly close can be responsible when dependable continuation is not funded. Preserve residents’ dignity, communicate early, and avoid presenting referrals as guaranteed replacement services.",
  ],
];
screens["10A"] = d(
  "What can you promise next?",
  "Evaluation · Week 12",
  "The board is willing to fund a narrower continuation if you can name a responsible lead and explain how access gaps will be reviewed. Residents want clarity before the current cycle ends.",
  "asha",
  "A promise needs an owner, a budget, and a way for residents to challenge it.",
  "What future will you commit to?",
  sustainA,
  "email",
);
screens["10B"] = d(
  "A decision under uncertainty",
  "Evaluation · Week 12",
  "The pilot ends soon. Evidence is incomplete and the budget remains unsettled. Residents should not discover a service change only when they arrive.",
  "harjit",
  "Be honest with us about what you can keep doing. We can help shape the next version.",
  "What is your next commitment?",
  [
    [sustainA[1][0], sustainA[1][1]],
    [sustainA[0][0], sustainA[0][1]],
    [sustainA[3][0], sustainA[3][1]],
    [sustainA[2][0], sustainA[2][1]],
  ],
);
screens["6A"].narrative.push({
  text: "Because you prioritized resident-led access at the start, the group asks to help decide which practical support to protect.",
  when: { chose: { screenId: "1", responseId: "A" } },
});
screens["7A"].continuation = [
  {
    text: "Your delivery model makes the sponsor’s fixed selection especially consequential: residents would lose the choice built into their baskets.",
    when: { interventionIs: "choice-baskets" },
  },
];
export const mountainTable = buildBranchingCase(
  {
    id: "mountain-table",
    title: "Mountain Table",
    population: "Seniors",
    setting: "Moon Senior Center · Amritsar, India",
    focus: "Nutrition",
    introductionIllustration: "food-table",
    interventionIds: [
      "shared-meals",
      "choice-baskets",
      "supported-cooking",
      "access-navigation",
    ],
    introduction: [
      "You are the public health program coordinator supporting Moon Senior Center in Amritsar, India. Your team has twelve weeks to test a practical response to older residents’ nutrition and food-access concerns.",
      "Residents differ in food preferences, living arrangements, mobility, and support. A popular activity may still miss people who cannot attend. Your task is to choose a feasible mechanism, adapt with residents, and interpret mixed evidence.",
      "This is a fictional educational case. The organization, conversations, resources, and pilot findings are invented. Individual dietary or clinical needs require appropriate professional assessment.",
    ],
    characters: {
      asha: {
        name: "Asha Mehra",
        role: "Senior Center Coordinator",
        portrait: "asha",
      },
      harjit: {
        name: "Harjit Singh",
        role: "Resident Advisory Representative",
        portrait: "harjit",
      },
      simran: {
        name: "Simran Kaur",
        role: "Community Dietitian",
        portrait: "simran",
      },
      ravi: {
        name: "Ravi Sharma",
        role: "Food Partnership and Logistics Lead",
        portrait: "ravi",
      },
    },
    references: [
      {
        label: "WHO: Healthy diet",
        url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      },
    ],
    endings: {
      "ending-1": {
        title: "A Table With a Future",
        description:
          "The center commits to a bounded next cycle with resident oversight and explicit support costs. The pilot has not proved a clinical benefit, but it has established a more dependable basis for improving access.",
        takeaway:
          "A sustainable nutrition initiative connects resident preferences, practical access, reliable delivery, and honest learning.",
        illustration: "food-table",
      },
      "ending-2": {
        title: "A Place Still Being Set",
        description:
          "Mountain Table continues with unresolved questions about reach and capacity. The team has useful learning, but a lasting service will depend on turning provisional support into accountable commitments.",
        takeaway:
          "A promising activity becomes more useful when its access gaps and hidden resource costs guide the next decision.",
        illustration: "food-table",
      },
      "ending-3": {
        title: "A Careful Handover",
        description:
          "The pilot closes rather than promising a service the team cannot sustain. Residents receive advance communication and transition support, and the center documents what a future attempt would need.",
        takeaway:
          "An honest ending protects trust. A future program can build on documented needs, relationships, and delivery lessons.",
        illustration: "food-table",
      },
    },
  },
  screens,
);
