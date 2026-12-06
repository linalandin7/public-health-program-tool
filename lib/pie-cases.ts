export const pieSteps = [
  'Define the Problem and Population', 'Review the Evidence',
  'Identify Strengths and Resources', 'Identify Challenges and Barriers',
  'Intervention Design P1', 'Intervention Design P2', 'Evaluation',
] as const;
export type CaseId = 'campus-connections' | 'mountain-table' | 'heat-ready';
export type GameChoice = { id: string; label: string; points: number; feedback: string };
export type GameStep = { context: string; question: string; choices: GameChoice[] };
export type PieCase = {
  id: CaseId; title: string; organization: string; city: string; cardPopulation: string; location: string; population: string; topic: string;
  mission: string; conditions: string[]; assets: string[]; constraints: string;
  voice: string; evidence: string[]; challenge: string; takeaway: string; steps: GameStep[];
};
const choice = (id: string, label: string, points: number, feedback: string): GameChoice => ({ id, label, points, feedback });
export const pieCases: PieCase[] = [
  {
    id: 'campus-connections', title: 'Campus Connections',
    organization: 'Alvin College', city: 'Portland', cardPopulation: 'College students',
    location: 'Alvin College · Portland, Oregon, US',
    population: 'College students at Alvin College in Portland, including commuters ages 18–35 with jobs, caring responsibilities, and disabilities',
    topic: 'Physical activity',
    mission: 'Design an eight-week movement pilot that fits into trips students already make to campus.',
    conditions: ['Evening sessions conflict with work and bus schedules.', 'Fees, equipment costs, uneven routes, and smartphone requirements can exclude students.', 'Students describe limited confidence and social connection; these are listening notes, not prevalence estimates.'],
    assets: ['A commuter group and disability student advisors willing to co-design.', 'An indoor commons during selected class-change periods.', 'Two peer leaders with two hours a week each; a coordinator with four hours a week.'],
    constraints: '$2,400 initial budget; two preparation weeks, eight delivery weeks, up to 40 volunteers. All amounts are fictional.',
    voice: '“I could join something short between classes, but I cannot come back in the evening.” — Nora, fictional commuter student',
    evidence: ['Student listening notes suggest time, cost, access, and social connection matter locally; the sample is not representative.', 'The supplied published review discusses associations between social connections and student physical activity. It does not establish that this pilot will work.', 'Space and staff availability are provisional. Confirm accessibility, time slots, and partner commitments before delivery.'],
    challenge: 'The pilot budget falls to $1,600. The commons is now available only twice a week. Students ask you to preserve accessible options and avoid extra trips.',
    takeaway: 'Peer support helps only when students can actually participate. Pilot a feasible offer, listen to excluded students, and separate attendance from sustained behavior change.',
    steps: [
      { context: 'Commuter students want movement that fits real schedules. You do not yet know the activity levels of the whole college.', question: 'Which problem statement is most useful for this pilot?', choices: [
        choice('motivation', 'Students lack motivation, so the college needs a fitness campaign.', 0, 'This assumes an individual deficit and overlooks the scheduling, cost, and access conditions described in the case.'),
        choice('access', 'Commuter students need accessible, low-cost movement opportunities during existing campus trips.', 2, 'This defines the population, setting, and modifiable access issue without inventing a prevalence estimate.'),
        choice('everyone', 'Improve fitness for everyone at the college.', 1, 'The goal is worthwhile but too broad for the resources and eight-week commuter pilot. Specify whose access you intend to improve.'),
      ] },
      { context: 'Use the evidence packet in the case file. It contains a published review plus fictional local notes, which answer different questions.', question: 'What can you reasonably conclude?', choices: [
        choice('pilot', 'Peer support is plausible; test its local fit alongside changes to time, cost, and accessibility.', 2, 'You connect the source to a testable proposal and keep its causal and transferability limits visible.'),
        choice('proof', 'The review proves this college pilot will increase physical activity.', 0, 'Associations in other student settings do not prove the effect of this particular pilot.'),
        choice('notes', 'Use student comments to design activities and skip the wider research.', 1, 'Local voices are essential, but a small listening exercise cannot replace appraisal of existing evidence.'),
      ] },
      { context: 'The college offers an indoor commons and limited peer-leader time. Student and disability advisors can help shape the offer.', question: 'How will you use these assets?', choices: [
        choice('staff', 'Ask the coordinator to design everything, then recruit students.', 1, 'This may be quick, but it misses early input from the people who know the participation barriers.'),
        choice('app', 'Purchase a premium activity app for all students.', 0, 'The case has no confirmed app budget or universal device access. A new purchase is not the strongest use of the listed assets.'),
        choice('codesign', 'Co-design short, adaptable sessions with commuter and disability advisors in the available commons.', 2, 'You use existing space, local knowledge, and limited delivery time while sharing design decisions.'),
      ] },
      { context: 'Some students leave for work immediately after class. Outdoor routes are uneven, and not everyone uses a smartphone.', question: 'Which barrier response best fits this population?', choices: [
        choice('reminders', 'Send more reminders about the existing evening sessions.', 0, 'Reminders cannot make an inaccessible time or route accessible.'),
        choice('options', 'Offer class-change sessions, adaptable seated or standing options, and offline sign-up.', 2, 'This responds to time, physical access, and digital access rather than expecting students to overcome them alone.'),
        choice('online', 'Move everything to live online sessions.', 1, 'This removes travel for some students but may create digital, schedule, or space barriers for others. Provide alternatives.'),
      ] },
      { context: 'You now need a clear pathway from the identified barriers to program activities. Peer modeling can illustrate options and help build confidence.', question: 'Which intervention has the clearest rationale?', choices: [
        choice('micro', 'Pilot brief peer-led, adaptable movement sessions during class changes, with optional buddy support.', 2, 'The activities address access and social support; peer demonstration provides an opportunity for observational learning and confidence building.'),
        choice('contest', 'Rank students by daily steps and reward the top performers.', 0, 'A single step-count ranking excludes some movement types and can reward people who already have the most opportunity.'),
        choice('posters', 'Run an awareness campaign explaining why movement matters.', 1, 'Information can support the offer, but it does not directly create convenient and accessible opportunities.'),
      ] },
      { context: 'Resource challenge: the budget and space availability have changed. Revisit your design before committing resources.', question: 'How do you respond to the new $1,600 budget?', choices: [
        choice('fees', 'Keep the original offer and charge participant fees for the difference.', 0, 'Fees reintroduce a stated participation barrier. The case does not establish that students can cover the gap.'),
        choice('scale', 'Reduce the pilot to two co-designed sessions a week, confirm costs and staff roles, and retain access supports.', 2, 'A smaller confirmed offer is more feasible than unfunded expansion. Check the revised schedule with students before treating it as settled.'),
        choice('volunteer', 'Keep every session by asking peers to work more unpaid hours.', 1, 'This preserves frequency on paper but exceeds the stated volunteer commitment. Negotiate capacity instead of assuming it.'),
      ] },
      { context: 'The pilot can tell you about delivery, access, and early participation. It cannot establish long-term population health effects in eight weeks.', question: 'Which evaluation will be most informative?', choices: [
        choice('likes', 'Count campaign likes and declare success if they increase.', 0, 'Likes measure online engagement, not access to movement or participation in this pilot.'),
        choice('attendance', 'Count attendance at every session.', 1, 'Attendance is useful process information. Alone, it cannot explain who was excluded or whether activity changed.'),
        choice('mixed', 'Track reach and repeat participation, ask about accessibility, and compare voluntary activity reports before and after while noting bias.', 2, 'This combines process and early outcome information. Self-selection and self-report still limit attribution; do not claim causation.'),
      ] },
    ],
  },
  {
    id: 'mountain-table', title: 'Mountain Table',
    organization: 'Moon Senior Center', city: 'Amritsar', cardPopulation: 'Seniors',
    location: 'Moon Senior Center · Amritsar, India',
    population: 'Seniors served by Moon Senior Center in Amritsar, including older adults living alone or without reliable transport',
    topic: 'Nutrition',
    mission: 'Design a ten-week food-access pilot with older residents and community partners.',
    conditions: ['Reaching affordable food markets and carrying groceries home can be difficult for seniors without reliable transport.', 'Some residents have limited internet access, fixed incomes, or difficulty carrying groceries.', 'Residents want choice, familiar foods, and privacy rather than being labeled as needy.'],
    assets: ['Moon Senior Center has a kitchen and a senior advisory group.', 'A food cooperative interested in a small pilot; commitments still need confirmation.', 'A volunteer driver network with two confirmed delivery days each week.'],
    constraints: '₹40,000 fictional pilot budget; ten weeks; up to 30 households. Delivery capacity, safe food handling, and participant preferences must be confirmed.',
    voice: '“A healthy recipe is useful only if I can get the ingredients home.” — Harjit, fictional senior center participant',
    evidence: ['Fictional resident interviews identify travel, carrying groceries, affordability, and dignity as possible access issues; they do not estimate need across Amritsar.', 'A fictional teaching review compares education-only and access-focused approaches. Its examples suggest checking delivery reach, cost, and food choice; these are exercise assumptions, not published findings.', 'The partner memo confirms two driver days, not unlimited delivery. No clinical nutrition or disease-management advice is supplied.'],
    challenge: 'A volunteer vehicle becomes unavailable. You have one delivery day instead of two, and the cooperative can reserve only a limited number of boxes each week.',
    takeaway: 'Food access is shaped by transport, affordability, preferences, and dignity. A useful pilot measures reliable access and unmet need rather than equating distributed boxes with better health.',
    steps: [
      { context: 'Residents describe difficulty obtaining and carrying groceries. You have not assessed every older household in the area.', question: 'How should you frame the problem?', choices: [
        choice('education', 'Older residents do not understand healthy eating.', 0, 'This assumes a knowledge deficit while the case describes practical access constraints.'),
        choice('all', 'Eliminate food insecurity throughout Amritsar in ten weeks.', 1, 'The ambition exceeds this small pilot. A bounded access goal is more useful for planning and evaluation.'),
        choice('access', 'Improve reliable, affordable food access for older residents with transport barriers in the pilot area.', 2, 'This specifies a population, setting, and modifiable access problem without overstating the pilot’s reach.'),
      ] },
      { context: 'This case uses a fictional teaching packet, not published research. Separate local accounts, provisional partner capacity, and assumptions to investigate.', question: 'How will you use the packet responsibly?', choices: [
        choice('test', 'Treat access supports as a proposal, verify resident preferences and partner capacity, and seek applicable research before real delivery.', 2, 'You use the exercise to reason without presenting fictional notes as established effectiveness evidence.'),
        choice('proof', 'Claim grocery delivery is proven to improve nutrition for every older resident.', 0, 'The fictional packet cannot support a universal or causal claim about nutrition.'),
        choice('copy', 'Copy an app-based ordering program without checking whether participants can use it.', 1, 'It may contain useful ideas, but transport, language preferences, and internet access require a local fit check.'),
      ] },
      { context: 'The senior center has a kitchen and resident advisors. A driver network offers two confirmed delivery days, and cooperative support is provisional.', question: 'Which partnership plan makes the best use of these strengths?', choices: [
        choice('unlimited', 'Promise daily home delivery using the volunteer network.', 0, 'Daily delivery is not supported by the stated capacity and may create unreliable expectations.'),
        choice('partner', 'Agree on roles with resident advisors, the cooperative, and drivers, then confirm capacity before enrollment.', 2, 'You build on local relationships while distinguishing available assets from unconfirmed commitments.'),
        choice('kitchen', 'Let kitchen staff choose every household’s food box.', 1, 'The kitchen is an asset, but food choice and dietary preferences need resident input and appropriate expertise.'),
      ] },
      { context: 'An online-only form would be easy for staff but not accessible to everyone. Public collection lists could make some residents reluctant to join.', question: 'Which access plan addresses these barriers?', choices: [
        choice('phone', 'Offer telephone and paper enrollment, discreet collection or delivery, and resident input on food choices.', 2, 'You address digital access, dignity, and preferences without treating residents as one uniform group.'),
        choice('web', 'Require a smartphone and weekly online confirmation.', 0, 'This makes internet and device access a condition of support despite known barriers.'),
        choice('flyers', 'Post more flyers about the online form.', 1, 'Flyers improve awareness, but they do not remove the enrollment or privacy barriers.'),
      ] },
      { context: 'Your primary goal is reliable access, not teaching a clinical diet. Residents should help decide what a useful service looks like.', question: 'Which design best matches that goal?', choices: [
        choice('class', 'Run cooking classes without transport or ingredient support.', 1, 'Skills may be useful, but this does not resolve the main access gap described in the case.'),
        choice('weight', 'Make access conditional on participants meeting a weight-loss target.', 0, 'This introduces an unrelated and potentially stigmatizing condition. Food access is the program’s focus.'),
        choice('choice', 'Co-design a choice-based food pickup or delivery pilot with affordable options and non-digital enrollment.', 2, 'The activities match the environmental access barriers and protect resident choice and dignity.'),
      ] },
      { context: 'Resource challenge: one delivery day remains, and food-box supply is capped. Your plan must remain reliable without silently excluding harder-to-reach homes.', question: 'How do you adapt?', choices: [
        choice('waitlist', 'Promise the same service, then explain missed deliveries later.', 0, 'An unreliable promise can undermine trust and leave households without an expected service.'),
        choice('route', 'Co-design a smaller confirmed route and supply cap, publish eligibility and waitlist rules, and track unmet need.', 2, 'You align the offer with capacity and make exclusion visible. Confirm alternatives for residents who cannot use pickup.'),
        choice('pickup', 'Switch every household to center pickup immediately.', 1, 'Pickup may suit some residents, but making it the only option recreates the transport barrier for others.'),
      ] },
      { context: 'Counting food boxes tells you about distribution. Your goal also concerns whether residents can reliably obtain food they can use.', question: 'Which evaluation fits?', choices: [
        choice('access', 'Track reliable deliveries, who is reached or missed, participant-reported access and choice, and cost per household.', 2, 'This measures delivery and access experience. A small uncontrolled pilot cannot establish population nutrition or health effects.'),
        choice('boxes', 'Count distributed boxes only.', 1, 'This is a useful output, but it does not establish reliability, food suitability, or equitable reach.'),
        choice('disease', 'Declare chronic disease rates reduced if every box is distributed.', 0, 'Distribution alone cannot establish disease change, especially in a short pilot without appropriate outcome data.'),
      ] },
    ],
  },
  {
    id: 'heat-ready', title: 'Heat Ready',
    organization: 'Sugarcane farmers', city: 'Guatemala City', cardPopulation: 'Sugarcane farmers',
    location: 'Sugarcane farmers · Guatemala City, Guatemala',
    population: 'Sugarcane farmers and seasonal field workers in the Guatemala City area, including people who travel between field sites',
    topic: 'Worker safety',
    mission: 'Develop a six-week worker-safety pilot for sugarcane farmers, focusing on heat-related conditions and workers’ experience.',
    conditions: ['Workers report that distant shade and water points can be hard to reach.', 'Changing crews and languages complicate communication.', 'Some workers fear losing pay or being judged if they ask for a break; a poster cannot resolve that concern.'],
    assets: ['Paid worker representatives and bilingual peer educators willing to co-design.', 'A field program coordinator able to discuss field-site logistics and supervisor participation.', 'Portable shade and refill equipment available for a limited pilot area after confirmation.'],
    constraints: 'Q20,000 fictional outreach-and-coordination budget; six weeks; one participating crew. This exercise is not a heat-safety protocol or a substitute for employer protections, applicable requirements, or professional guidance.',
    voice: '“I know water matters. I need it close enough to reach, and I need to know I can stop without trouble.” — Luis, fictional worker',
    evidence: ['Fictional worker interviews describe access and supervisor-response concerns; they do not provide representative illness rates.', 'A fictional teaching comparison contrasts education alone with environmental and organizational supports. It is a reasoning prompt, not a published effectiveness claim.', 'The mock site memo lists equipment and staff time to verify. Real-world safety procedures require authoritative occupational-health guidance and employer action.'],
    challenge: 'The crew is reassigned to a more distant field and a peer educator is absent. The original shade location and orientation schedule no longer fit the work site.',
    takeaway: 'Knowledge alone is insufficient when the work environment prevents safe action. Worker input, reliable environmental supports, and organizational follow-through belong in the same pathway.',
    steps: [
      { context: 'Workers report structural obstacles to using shade, water, and breaks. You do not have verified illness-rate data for this crew.', question: 'Which problem statement avoids blaming workers?', choices: [
        choice('blame', 'Workers are careless about hot weather.', 0, 'The statement assigns blame and ignores the access and workplace-response issues in the case.'),
        choice('conditions', 'Improve practical access to heat-safety supports for this crew while addressing communication and supervisor-response barriers.', 2, 'You identify the population and modifiable conditions without inventing an illness rate or reducing the issue to motivation.'),
        choice('knowledge', 'Teach every worker more facts about heat.', 1, 'Knowledge can help, but education alone does not address distant equipment or concerns about stopping work.'),
      ] },
      { context: 'The packet is fictional teaching material. The case does not supply a clinical response protocol or a legal compliance standard.', question: 'How should it inform your proposal?', choices: [
        choice('translate', 'Translate one leaflet and assume the safety problem is solved.', 1, 'Language access matters, but translation does not create water access or organizational support.'),
        choice('guarantee', 'Claim the packet proves the pilot will prevent all heat illness.', 0, 'A fictional packet cannot establish effectiveness, and no small education pilot guarantees safety.'),
        choice('verify', 'Use the notes to identify questions, consult authoritative occupational guidance, and verify the site supports with workers and management.', 2, 'You separate educational assumptions from the guidance and protections needed for actual workplace safety.'),
      ] },
      { context: 'Worker representatives, bilingual peer educators, and a field program coordinator are available. Equipment availability needs confirmation.', question: 'How will you organize these assets?', choices: [
        choice('shared', 'Pay worker representatives for co-design time, confirm equipment and manager responsibilities, and involve supervisors.', 2, 'This combines local knowledge, language access, and organizational responsibility instead of shifting all responsibility to peers.'),
        choice('peers', 'Make peer educators personally responsible for preventing every incident.', 0, 'Peers can support communication but cannot replace management responsibility or environmental protections.'),
        choice('manager', 'Ask the manager to plan everything without workers present.', 1, 'Management involvement is necessary, but worker input is needed to understand how the offer works in practice.'),
      ] },
      { context: 'Workers describe fear of losing pay or being judged for a break. Messages must be understandable across languages and changing crews.', question: 'Which response addresses the strongest barriers?', choices: [
        choice('quiz', 'Reward only workers who score highest on an English-language quiz.', 0, 'This penalizes language differences and does not address the conditions limiting action.'),
        choice('policy', 'Agree on practical access and supervisor support with workers, provide bilingual orientation, and offer a private feedback route.', 2, 'You address the environment, communication, and perceived consequences together. Confirm real procedures with appropriate guidance.'),
        choice('video', 'Show a translated safety video once at the start.', 1, 'A video may support orientation, but changing crews and organizational barriers require more than a one-time message.'),
      ] },
      { context: 'The social ecological approach draws attention to individual, interpersonal, and organizational conditions; it does not prescribe a specific clinical protocol.', question: 'Which intervention has the clearest pathway?', choices: [
        choice('supports', 'Combine worker-led communication with verified site supports and supervisor follow-through, then monitor whether workers can use them.', 2, 'The proposal links knowledge and social support to environmental and organizational opportunity. Real procedures must still follow authoritative guidance.'),
        choice('pledge', 'Ask workers to sign a pledge accepting personal responsibility.', 0, 'A pledge does not remove structural barriers and shifts responsibility away from those controlling the work setting.'),
        choice('messages', 'Send daily bilingual reminder messages only.', 1, 'Reminders may help but do not ensure equipment, supportive supervision, or access during the workday.'),
      ] },
      { context: 'Resource challenge: the crew moves, and a peer educator is absent. Do not treat the old site plan as automatically suitable for the new field.', question: 'What is the most responsible adaptation?', choices: [
        choice('unchanged', 'Run the original schedule and keep equipment at the old location.', 0, 'The changed location makes the original access plan unreliable. Attendance at orientation does not fix that.'),
        choice('messages', 'Replace the missing educator with text messages and make no other changes.', 1, 'Messages can help communication, but the site and supervisor arrangements still need reassessment.'),
        choice('reconfirm', 'Reconfirm site supports and responsibilities before the pilot proceeds there, arrange language coverage, and seek worker feedback.', 2, 'You adapt to the new setting rather than assuming the old arrangements remain usable. Escalate unresolved safety issues to responsible personnel.'),
      ] },
      { context: 'The pilot can assess whether supports are accessible and usable. Tracking health incidents requires appropriate expertise, privacy safeguards, and response procedures.', question: 'Which evaluation is most useful and avoids false reassurance?', choices: [
        choice('absence', 'Assume the pilot is safe and effective if no one reports an incident.', 0, 'Underreporting and a small sample can hide problems. Absence of reports is not proof of safety.'),
        choice('use', 'Check delivery and usability of supports, gather confidential worker feedback, and review access gaps with responsible staff.', 2, 'This tests the proposed pathway and supports improvements without claiming the pilot replaces safety protections or proves illness reduction.'),
        choice('quiz', 'Measure knowledge-test scores only.', 1, 'Knowledge is one possible measure, but it cannot show whether workers can use the supports in the work environment.'),
      ] },
    ],
  },
];

export function getPieCase(id: string): PieCase {
  const item = pieCases.find((entry) => entry.id === id);
  if (!item) throw new Error('Unknown practice case.');
  return item;
}
