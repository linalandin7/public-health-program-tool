import { buildBranchingCase, decision as d } from "./branching-case";
import type { AuthoredScreenContent, EvaluationApproach } from "../types";
const screens: Record<string, AuthoredScreenContent> = {};
screens["1"] = d(
  "Before the harvest",
  "Six weeks before field work",
  "Your public health team coordinates Heat Ready from Guatemala City with fictional partner sugarcane farms outside the city. Employers have agreed to review working conditions before a pilot. Workers describe heat concerns, seasonal contracts, and fear that breaks could reduce earnings.",
  "elena",
  "We need an agreement workers can use in the field, not just a launch event in the office.",
  "What will anchor the initial assessment?",
  [
    [
      "Arrange confidential worker input alongside an employer-led field-controls audit.",
      "Worker experience and direct observation answer different questions. Keep reporting independent of hiring decisions and clarify who must correct hazards; a consultation does not transfer responsibility to workers.",
    ],
    [
      "Start with operational data and negotiate a paid participation window.",
      "Operational data can make the resource discussion concrete. Paid participation may include people who cannot afford to attend otherwise, but management records can miss informal practices and unreported problems.",
    ],
    [
      "Secure management commitments before inviting workers into the design.",
      "Management authority is essential for work organization and resources. An agreement formed without worker input may overlook how pay, supervision, and access work in practice.",
    ],
    [
      "Begin with worker-led listening and postpone the site audit until trust develops.",
      "Independent listening can strengthen trust. It should not delay action on known hazards or verification of basic protections; participation and employer controls need to progress together.",
    ],
  ],
);
const discovery = [
  [
    "2A",
    "A private conversation, a public concern",
    "Workers describe shade that is available near the transport point but not always near the active cutting area. Some workers worry that raising this issue will mark them as difficult.",
    "luis",
    "If I have to choose between telling you the truth and getting hired next season, your survey will not tell you much.",
  ],
  [
    "2B",
    "The register looks reassuring",
    "Management records show supplies delivered and scheduled breaks. The worker group asks whether those records show who can actually leave a task without a pay penalty.",
    "mateo",
    "We track what leaves the depot. We do not yet track whether each crew can reach it when the work site moves.",
  ],
  [
    "2C",
    "An agreement without a field test",
    "Managers endorse a written plan, but a contractor has a different briefing routine. Worker representatives say the plan has not reached new seasonal crews.",
    "elena",
    "One signed document may describe several very different experiences.",
  ],
  [
    "2D",
    "Trust is not a substitute for controls",
    "Private conversations reveal concerns about earnings and supervisor reactions. Workers ask for observable changes before contributing more personal information.",
    "camila",
    "We can protect confidentiality and act on working conditions at the same time.",
  ],
];
for (const [id, title, text, person, quote] of discovery)
  screens[id] = d(
    title,
    "Planning · Week 1",
    text,
    person,
    quote,
    "What will you verify before selecting the main intervention?",
    [
      [
        "Walk the active work route with worker representatives and responsible operations staff.",
        "Joint observation can expose the gap between availability on paper and usable access. Include different crews and conditions, and offer a private channel for issues workers cannot raise safely in a group.",
      ],
      [
        "Review pay and break arrangements with workers privately, then negotiate specific changes.",
        "Income incentives can undermine an otherwise well-equipped plan. An agreement needs implementation checks and protection from retaliation, not only reassurance.",
      ],
      [
        "Compare supervisor checklists across contractors before meeting again.",
        "Consistency checks may identify missing procedures quickly. They do not verify whether a worker can use those procedures without a penalty.",
      ],
      [
        "Conduct an anonymous survey as the primary needs assessment.",
        "Anonymity may reduce some fear, but literacy, language, crew size, and data access can still affect participation and identifiability. A survey cannot replace direct checks of working conditions.",
      ],
    ],
  );
const strategies: [string, string][] = [
  [
    "Prioritize mobile field infrastructure with named checks for usable access.",
    "Moving shade and dependable supplies can address environmental access. Equipment needs a responsible owner, maintenance, and work arrangements that make using it feasible.",
  ],
  [
    "Prioritize scheduling, pay protection, and supervisor accountability.",
    "Work organization can make protective practices practical. Verify field access as well; a paid break is less useful if the required facilities are distant or unavailable.",
  ],
  [
    "Prioritize worker-representative communication tied to verified site corrections.",
    "Trusted communication can surface gaps and support timely corrections. Representatives need protected time and a clear escalation route; they are not substitutes for employer responsibility.",
  ],
  [
    "Prioritize cross-contractor standards with joint field verification.",
    "A shared standard may reduce gaps between crews and employers. It needs authority, resources, and meaningful worker participation rather than a document every contractor interprets differently.",
  ],
];
for (const [id, title, text] of [
  [
    "3A",
    "Choose the main lever",
    "Your assessment suggests that equipment access, work organization, and trust interact. Basic field protections and emergency arrangements remain required in every pilot approach; the choice is where to concentrate additional implementation effort.",
  ],
  [
    "3B",
    "A common minimum, a focused pilot",
    "The partner farms will maintain baseline protections across crews. Your limited pilot budget can strengthen one main implementation mechanism, with checks on the others.",
  ],
])
  screens[id] = d(
    title,
    "Planning · Week 2",
    text,
    "camila",
    "Training alone will not correct unsafe working conditions. Choose a lever that someone has the authority and resources to operate.",
    "Which mechanism will anchor Heat Ready?",
    strategies,
  );
const agreement: [string, string][] = [
  [
    "Require funded responsibilities, worker input, and a documented correction route before launch.",
    "Clear authority and resources make an agreement actionable. Set a short verification period and communicate changes in a form crews can use, while correcting known hazards without waiting for the pilot.",
  ],
  [
    "Launch with one prepared crew and publish conditions for expanding to others.",
    "A bounded start can reveal practical problems without overpromising. Basic protections must continue for every crew, including those outside the enhanced pilot.",
  ],
  [
    "Accept the shared policy and use the first week to work out responsibilities.",
    "Starting quickly may preserve momentum, but vague ownership can leave serious gaps between organizations. Resolve essential responsibilities before treating the policy as operational.",
  ],
  [
    "Ask worker representatives to monitor compliance and report gaps weekly.",
    "Worker monitoring can inform accountability. It cannot become unpaid enforcement work or place workers at risk for reporting; employers retain responsibility for controls and prompt correction.",
  ],
];
screens["4A"] = d(
  "A signature is not implementation",
  "Planning · Week 3",
  "Operations supports the pilot, but budget ownership is divided between farms and contractors. Worker representatives ask who can authorize changes when a problem appears during a shift.",
  "mateo",
  "If every correction needs three approvals, the field supervisor may simply wait.",
  "What launch agreement will you pursue?",
  agreement,
  "email",
);
screens["4B"] = d(
  "One contractor is not ready",
  "Planning · Week 3",
  "Most partners accept the plan, but one contractor cannot yet demonstrate its briefing or escalation process. The launch date is approaching and the communications team wants to announce full coverage.",
  "elena",
  "We should not announce something workers cannot actually rely on.",
  "What commitment can you defend?",
  agreement,
);
screens["5"] = d(
  "An evaluation workers can trust",
  "Before implementation",
  "The pilot will retain essential operational and safety records. You can add one focused evaluation approach, with restricted data access and no individual performance ranking.",
  "camila",
  "A quiet incident log could mean fewer problems, or fear of reporting. Decide what your extra evidence is intended to explain.",
  "What will your evaluation emphasize?",
  [
    [
      "Usable access to planned controls across crews and changing field sites.",
      "Process evaluation can test whether the intervention is delivered where work happens. Equipment counts alone do not establish access, safe conditions, or health impact.",
    ],
    [
      "Workers’ experience of breaks, income security, and safe reporting.",
      "Private accounts can reveal the cost of using a protection. Protect identities and include workers who leave the pilot; participation through supervisors may suppress criticism.",
    ],
    [
      "Changes in reported protective practices and symptoms, with cautious interpretation.",
      "Repeated reports may reveal a useful pattern, but reporting behavior, conditions, and workforce composition can also change. These data cannot establish clinical causation or certify safety.",
    ],
    [
      "Whether perceived control and trust change alongside verified working conditions.",
      "A theory-based approach examines why the system might become usable. Confidence or knowledge gains are not sufficient evidence that exposures or health risks have been controlled.",
    ],
  ],
);
const implementation = [
  [
    "6A",
    "The field moves; the equipment does not",
    "The cutting area shifts farther from the original supply point. Equipment remains available on the checklist, but workers describe a long walk that discourages use.",
    "mateo",
    "The delivery arrived on time. The active crew moved after that.",
  ],
  [
    "6B",
    "A paid break on paper",
    "The revised schedule protects break time, but crews say production expectations remain unchanged. Supervisors disagree about how to record time away from cutting.",
    "luis",
    "If the target stays the same, we may spend the rest of the shift trying to catch up.",
  ],
  [
    "6C",
    "The representative cannot leave the task",
    "A worker representative receives several concerns but has no protected time to follow up. A supervisor begins asking who submitted each report.",
    "elena",
    "A trusted channel can become unsafe if we cannot protect the people using it.",
  ],
  [
    "6D",
    "A standard at the boundary",
    "A new contractor joins the work area with different briefing practices. Each organization assumes the other has checked the new crew’s access and emergency arrangements.",
    "camila",
    "A gap between contracts is still a gap in protection.",
  ],
];
for (const [id, title, text, person, quote] of implementation)
  screens[id] = d(
    title,
    "Implementation · Week 2",
    text,
    person,
    quote,
    "How will you correct the implementation gap?",
    [
      [
        "Assign a responsible manager to correct the gap with workers and verify the change before affected work resumes.",
        "Immediate operational correction and verification are stronger than a paper reminder. Use the site’s established safety procedures and qualified support; the pilot must not normalize continuing an unsafe task to protect its schedule.",
      ],
      [
        "Narrow the enhanced pilot until staffing and responsibilities can be verified.",
        "A smaller pilot can match capacity, while required protections still apply to all workers. Be explicit that reduced pilot scope never removes baseline responsibilities.",
      ],
      [
        "Issue a revised briefing and ask supervisors to confirm understanding.",
        "A briefing may clarify an agreement, but it will not by itself move equipment, fund protected time, or resolve production incentives. Confirm the practical correction separately.",
      ],
      [
        "Create a daily worker checklist to identify recurring problems.",
        "Worker observations can identify failures rapidly. A checklist adds burden and may expose reporters; it should support immediate employer action rather than transfer responsibility for correction.",
      ],
    ],
  );
const income: [string, string][] = [
  [
    "Negotiate a transparent pay-protection arrangement and check workers’ actual experience.",
    "Income protection can remove a barrier to using rest and other controls. It needs a clear calculation, worker input, and a confidential route to report discrepancies.",
  ],
  [
    "Use limited contingency funds for a short bridge while employers agree on a lasting arrangement.",
    "A bounded bridge may protect continuity, but external funds can hide an unfunded operating cost. Set ownership and an end date before the bridge becomes the model.",
  ],
  [
    "Offer recognition to crews that follow the plan without reducing output.",
    "Recognition can signal support, but linking it to unchanged output may preserve the pressure that undermines protective practices. It can also encourage hiding problems.",
  ],
  [
    "Collect additional payroll evidence before changing the agreement.",
    "Better evidence can clarify a disputed payment pattern. Do not postpone known necessary protections or require workers to absorb a loss while the team studies it.",
  ],
];
screens["7A"] = d(
  "Who pays for protection?",
  "Implementation · Week 4",
  "Operations has corrected the most visible gap. Now workers question whether the time needed to use protections reduces earnings under the piece-rate arrangement. Management worries about recurring costs.",
  "luis",
  "An option I cannot afford to use is not much of an option.",
  "How will you address the income conflict?",
  income,
);
screens["7B"] = d(
  "A budget gap becomes a work pressure",
  "Implementation · Week 4",
  "Your adaptation requires more supervisory time. A manager proposes keeping the schedule but recovering time through higher production expectations. Worker representatives dispute that compromise.",
  "mateo",
  "We need to make the recurring cost visible instead of asking crews to absorb it informally.",
  "What agreement will you pursue?",
  income,
  "email",
);
const trust: [string, string][] = [
  [
    "Separate confidential feedback from employment records and investigate the operational issue promptly.",
    "Confidentiality and correction serve different purposes and both matter. Restrict identifiable information, explain its limits, and provide a route independent of the supervisor named in a concern.",
  ],
  [
    "Offer private worker-led check-ins with protected time and a clear escalation route.",
    "A trusted route may improve participation when workers can use it safely. Include language and literacy needs and verify that reporting leads to correction without retaliation.",
  ],
  [
    "Publish anonymous crew-level summaries to make progress visible.",
    "Summaries can support accountability, but a small crew or distinctive incident may still identify someone. Avoid ranking crews and review disclosure risks with worker representatives.",
  ],
  [
    "Have each supervisor collect concerns during the daily briefing.",
    "A daily briefing is convenient, but public reporting through a supervisor can discourage sensitive concerns. Retain an independent option and avoid treating silence as reassurance.",
  ],
];
screens["8A"] = d(
  "More reports, or more problems?",
  "Implementation · Week 6",
  "Reports increase after the team introduces a private feedback route. A manager wants to treat this as evidence that one crew is performing poorly. Worker representatives say people finally feel able to speak.",
  "camila",
  "The number of reports alone cannot distinguish increased trust from increased hazards. We need to investigate both.",
  "How will you respond?",
  trust,
);
screens["8B"] = d(
  "A new crew, a fragile channel",
  "Implementation · Week 6",
  "New seasonal workers join the pilot. A message about a concern circulates in a small group chat, and workers worry their identities will reach hiring staff.",
  "luis",
  "A name is not the only way to recognize someone in a small crew.",
  "What will you change first?",
  trust,
  "text-message",
);
const findings: Record<EvaluationApproach, { text: string }[]> = {
  process: [
    {
      text: "Field checks show more reliable access at established sites, but new locations and contractor transitions still produce gaps. Scheduled checks may miss unobserved periods; the pilot records do not certify that all work is safe.",
    },
  ],
  "participant-experiences": [
    {
      text: "Interviewed workers describe greater confidence using breaks when pay arrangements are clear. Some temporary workers could not be followed up, and concerns about identification remain. These accounts do not represent every crew.",
    },
  ],
  "behavioral-outcome": [
    {
      text: "Respondents report more use of protections, while symptom reports fluctuate. Weather, work intensity, reporting trust, and workforce turnover also changed. The pilot cannot attribute a health effect to its intervention from this pattern.",
    },
  ],
  "theory-based": [
    {
      text: "Trust and perceived control improved in crews with visible corrections and clear pay arrangements. Awareness improved more broadly than usable access, suggesting that information alone did not activate the whole mechanism.",
    },
  ],
};
const reporting: [string, string][] = [
  [
    "Describe verified improvements, unresolved gaps, and uncertainty without certifying safety.",
    "A careful account can guide action without exaggeration. Distinguish observed delivery, worker reports, and health outcomes, and assign responsibility for the gaps that remain.",
  ],
  [
    "Ask for targeted verification across new sites before expanding the enhanced model.",
    "Focused verification addresses a specific uncertainty. Continue required protections and timely corrections while testing transferability; the pilot should not become an excuse to delay them.",
  ],
  [
    "Highlight fewer reports in the most stable crew as the headline result.",
    "A quiet reporting channel is not a safety measure by itself. Crew composition, trust, and conditions may explain differences; a favorable comparison can encourage underreporting.",
  ],
  [
    "Limit the report to what can be directly observed and omit worker accounts.",
    "Direct checks are useful, but omitting worker experience may hide costs and barriers that are not visible during a scheduled visit. Present different sources with their limitations rather than discarding one.",
  ],
];
for (const [id, title, text] of [
  [
    "9A",
    "A result with more than one explanation",
    "The review combines field checks, worker feedback, and operational records. Managers want a simple answer about whether the pilot worked, but evidence is uneven across crews.",
  ],
  [
    "9B",
    "The new crews are underrepresented",
    "Most follow-up information comes from crews present at the start. The next season may include different workers, contractors, and field conditions.",
  ],
  [
    "9C",
    "The temptation of a clean headline",
    "A partner proposes announcing that Heat Ready has made participating farms safe. Your team has useful implementation findings, but no design capable of supporting that sweeping claim.",
  ],
]) {
  screens[id] = d(
    title,
    "Evaluation · End of pilot",
    text,
    "camila",
    "A pilot can inform a better operating decision without proving a reduction in disease or guaranteeing safety.",
    "How will you interpret the findings?",
    reporting,
  );
  screens[id].evaluationFindings = findings;
}
const sustain: [string, string][] = [
  [
    "Secure recurring employer-owned resources, worker oversight, and verification at every site transition.",
    "A continuing system needs resources, authority, worker voice, and adaptation to changing conditions. This commitment carries learning into operations without treating a single pilot as permanent proof of effectiveness.",
  ],
  [
    "Extend the enhanced pilot with a fixed review date and named unresolved responsibilities.",
    "A bounded extension may address uncertainty, but it needs a funded owner and clear communication. Repeating a pilot without resolving responsibility can postpone the same problem indefinitely.",
  ],
  [
    "Transfer the materials to contractors and expand once they sign a shared pledge.",
    "Materials and a pledge can support coordination. They cannot demonstrate funded implementation or usable protections across new crews and sites.",
  ],
  [
    "Close the enhanced pilot with a documented employer handover and worker communication.",
    "Ending the added pilot does not end employers’ responsibilities. A responsible handover records unresolved issues, names their owners, and tells workers which protections and reporting routes continue.",
  ],
];
screens["10A"] = d(
  "Beyond the pilot",
  "Before the next season",
  "Partners are willing to negotiate the next operating cycle. The enhanced pilot budget ends, and worker representatives ask whether the changes will survive new supervisors and field sites.",
  "elena",
  "The next season should not depend on the same four people being in the room.",
  "What will you put in place?",
  sustain,
  "email",
);
screens["10B"] = d(
  "The handover cannot be a folder",
  "Before the next season",
  "The review leaves uncertainty about transfer to new contractors. A funder offers another short extension, while employers have not yet assigned all recurring costs.",
  "luis",
  "Tell us who is responsible after the project team leaves. That matters more than another poster.",
  "What commitment will you make?",
  [
    [sustain[1][0], sustain[1][1]],
    [sustain[0][0], sustain[0][1]],
    [sustain[3][0], sustain[3][1]],
    [sustain[2][0], sustain[2][1]],
  ],
);
screens["6B"].continuation = [
  {
    text: "Your early focus on pay arrangements gives the worker group a concrete agreement to compare with what is now happening on the shift.",
    when: { chose: { screenId: "2A", responseId: "B" } },
  },
];
screens["8A"].narrative.push({
  text: "Because your model relies on worker representatives, a reporting increase is especially relevant to the mechanism you chose; it still requires investigation of the underlying conditions.",
  when: { interventionIs: "worker-voice" },
});
export const heatReady = buildBranchingCase(
  {
    id: "heat-ready",
    title: "Heat Ready",
    population: "Sugarcane farmers and seasonal field workers",
    setting: "Guatemala City, Guatemala",
    focus: "Worker safety",
    introductionIllustration: "cane-field",
    interventionIds: [
      "mobile-controls",
      "work-organization",
      "worker-voice",
      "contractor-coordination",
    ],
    introduction: [
      "You are coordinating a public health partnership from Guatemala City, Guatemala, supporting sugarcane farmers and seasonal field workers at fictional partner sites outside the city. A new work cycle is approaching.",
      "Heat Ready must connect practical field protections with work organization, income security, trusted reporting, and accountable implementation. Every main approach retains baseline protections and established emergency arrangements; you will choose where additional pilot effort goes.",
      "This is a fictional educational case, not a site safety certification, medical protocol, or account of a real farm. Conversations and findings are invented. Qualified local occupational health and safety professionals remain responsible for site-specific decisions.",
    ],
    characters: {
      elena: {
        name: "Elena Morales",
        role: "Public Health Partnership Coordinator",
        portrait: "elena",
      },
      luis: {
        name: "Luis García",
        role: "Sugarcane Worker Representative",
        portrait: "luis",
      },
      camila: {
        name: "Dr. Camila Reyes",
        role: "Occupational Health Clinician",
        portrait: "camila",
      },
      mateo: {
        name: "Mateo López",
        role: "Field Operations Manager",
        portrait: "mateo",
      },
    },
    references: [
      {
        label: "WHO–WMO: Climate change and workplace heat stress",
        url: "https://www.who.int/publications/i/item/9789240099814",
      },
      {
        label: "NIOSH: Workplace heat recommendations",
        url: "https://www.cdc.gov/niosh/heat-stress/recommendations/index.html",
      },
    ],
    endings: {
      "ending-1": {
        title: "Protection That Travels With the Work",
        description:
          "Partners fund continuing responsibilities and commit to worker oversight and checks as crews and sites change. Uncertainty remains, but the enhanced pilot now has an accountable route into everyday operations.",
        takeaway:
          "A usable protection depends on working conditions, resources, authority, trust, and ongoing verification together.",
        illustration: "cane-field",
      },
      "ending-2": {
        title: "An Agreement Still Being Tested",
        description:
          "Heat Ready produces practical learning, but recurring resources or cross-contractor accountability remain provisional. The next cycle will test whether the commitments become dependable field practice.",
        takeaway:
          "An extension creates an opportunity to resolve a gap; it does not resolve the gap by itself.",
        illustration: "cane-field",
      },
      "ending-3": {
        title: "The Pilot Ends; Responsibility Continues",
        description:
          "The enhanced pilot closes with a documented handover, worker communication, and unresolved issues assigned to responsible partners. Its closure does not remove existing workplace protections or employer duties.",
        takeaway:
          "A responsible exit makes continuing responsibilities visible and preserves learning without making unsupported promises.",
        illustration: "cane-field",
      },
    },
  },
  screens,
);
