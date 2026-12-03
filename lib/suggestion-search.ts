// A small, authored vocabulary. Runs locally; it does not infer facts or call a service.
const group = (labels: string, phrases: string) => ({
  labels: labels.split("|"),
  phrases: phrases.split("|"),
});

const vocabulary = [
  group(
    "Physical Inactivity",
    "physical activity|exercise|exercising|fitness|walk|walking|sedentary|sitting too much|move more|moving|movement|be active|stay active|working out|workout|sports",
  ),
  group(
    "Nutrition And Food Access",
    "nutrition|healthy eating|food insecurity|hunger|affordable food|healthy food|diet|meal|groceries",
  ),
  group(
    "Mental Wellbeing|Improved Wellbeing",
    "mental health|stress|anxiety|depression|loneliness|wellbeing|wellness",
  ),
  group(
    "Tobacco And Vaping",
    "smoking|cigarette|cigarettes|nicotine|tobacco|vaping|vape|e cigarette",
  ),
  group(
    "Alcohol And Substance Use",
    "drinking|alcohol|drug use|substance use|addiction|opioid|overdose",
  ),
  group(
    "Sexual Health",
    "sexual health|contraception|sex education|sti|std|reproductive health",
  ),
  group(
    "Vaccination",
    "vaccine|vaccines|immunization|immunisation|flu shot|vaccination",
  ),
  group(
    "Screening",
    "early detection|health check|screening|cancer test|blood pressure check",
  ),
  group(
    "Injury Prevention",
    "injury|injuries|falls|fall prevention|road safety|accident|accidents",
  ),
  group(
    "Chronic Disease Prevention And Management",
    "diabetes|hypertension|heart disease|chronic illness|chronic disease|asthma",
  ),
  group("Children", "kids|child|children|elementary pupils|young children"),
  group(
    "Adolescents",
    "teen|teens|teenagers|adolescent|youth|high school students",
  ),
  group(
    "College Students|College Campus",
    "university|college|undergraduates|undergraduate|campus|higher education",
  ),
  group("Working-Age Adults", "working adults|employees|working age|workforce"),
  group(
    "Older Adults",
    "seniors|elderly|retirees|older people|older adults|aging adults|ageing adults",
  ),
  group(
    "Caregivers",
    "carers|caregivers|family carers|unpaid carers|looking after a relative",
  ),
  group(
    "School|Schools Or Employers",
    "school|schools|classroom|teachers|pupils|school district",
  ),
  group(
    "Workplace|Schools Or Employers",
    "employer|employers|worksite|workplace|office|at work",
  ),
  group(
    "Neighborhood",
    "neighbourhood|neighborhood|local area|residential area",
  ),
  group(
    "Healthcare Setting|Healthcare Providers",
    "clinic|clinics|hospital|hospitals|primary care|doctors|nurses|health center|health centre",
  ),
  group(
    "Community Organization|Community Organizations|Community Partner",
    "nonprofit|nonprofits|charity|charities|community group|community groups|local association",
  ),
  group(
    "Online|Technology",
    "virtual|remote|online|digital|website|app|video call|internet",
  ),
  group("Rural Community", "rural|countryside|small town|remote village"),
  group("Urban Community", "urban|city|cities|metropolitan"),
  group(
    "Increase Participation|Increased Participation|Participation Patterns",
    "take part|participate|participation|join activities|get involved|engagement",
  ),
  group(
    "Improve Access|Improved Access|Access Improvements|Differences In Access",
    "access|accessibility|get to services|reach services|available to everyone|unequal access",
  ),
  group(
    "Build Skills And Confidence|Skills|Skills Practice|Training|Improved Skills|Change In Skills",
    "skills|practice|practise|learn how|training|hands on|demonstration",
  ),
  group(
    "Confidence|Increased Confidence|Change In Confidence|Self-efficacy|Confidence → Self-Efficacy → Supported Practice",
    "confidence|confident|self efficacy|believe they can|believe i can|feel capable|not confident|not feel confident|lack confidence|low confidence",
  ),
  group(
    "Knowledge|Improved Knowledge|Change In Knowledge",
    "knowledge|understand|understanding|awareness|information|education|know about",
  ),
  group(
    "Increase Preventive Service Use",
    "preventive care|preventative care|use preventive services|attend screening|receive vaccines",
  ),
  group(
    "Reduce Harmful Exposure|Differences In Exposure",
    "exposure|pollution|secondhand smoke|harmful substances|unsafe conditions",
  ),
  group(
    "Improve Environmental Conditions|Environmental Changes|Sustained Environmental Change",
    "built environment|safer streets|lighting|facilities|green space|walkable|safe places|environmental change",
  ),
  group(
    "Perceived Benefits|Outcome expectations",
    "benefits|worth doing|positive results|expected benefits|why it matters",
  ),
  group(
    "Social Support|Peer Support|Peer Networks",
    "friends|family support|support group|peer support|social support|buddy|buddies",
  ),
  group(
    "Competing Demands|Scheduling|Scheduling Conflicts|Flexible Scheduling|Academic Or Work Schedules",
    "busy|time pressure|work schedule|class schedule|conflicting schedules|no time|evenings|weekends",
  ),
  group(
    "Readiness To Change",
    "motivation|motivated|ready to change|not ready|readiness|willingness",
  ),
  group(
    "Cost|Funding|Limited Funding|Funding Opportunities|Funders",
    "money|budget|expensive|afford|affordable|funding|fundraising|grant|grants|cost",
  ),
  group(
    "Transportation|Transportation Support",
    "transport|transportation|bus|buses|ride|rides|travel|cannot get there|no car",
  ),
  group(
    "Opening Hours",
    "opening times|open late|opening hours|hours of operation|closed after work",
  ),
  group(
    "Language Access",
    "translation|translator|interpreters|interpreter|bilingual|multilingual|language barriers|english",
  ),
  group(
    "Disability Access|Accessibility|Accessibility Gaps|Accessibility Support|Accessible Participation|Accessible Formats|Accessible Location",
    "disability|disabled|wheelchair|wheelchairs|step free|accessible|accessibility|screen reader|captions|captioning|large print",
  ),
  group(
    "Discrimination|Reduced Health Disparities|Differences In Outcomes",
    "discrimination|racism|stigma|inequity|inequalities|health disparities|health equity",
  ),
  group(
    "Service Availability|Existing Services|Service Gaps",
    "services|waiting list|waitlist|service shortage|not enough services|care availability",
  ),
  group(
    "Policy Restrictions|Policy Changes|Organizational Or Policy Changes|Change In Organizational Practice",
    "policy|policies|regulations|rules|institutional change|organizational change|organisational change",
  ),
  group(
    "Trusted Leaders|Population Representatives|Co-Design|Co-Design Workshop",
    "community voices|community members|lived experience|community input|community leaders|design together|co design|codesign",
  ),
  group(
    "Community Priorities",
    "what people want|what matters to residents|community needs|community priorities|listen to residents",
  ),
  group(
    "Baseline Measures|Before The Program",
    "starting point|before starting|baseline|before the intervention|pretest|pre test",
  ),
  group(
    "Previous Program Experiences",
    "past programs|previous projects|lessons learned|what worked before",
  ),
  group(
    "Small Sample",
    "few participants|few people|small study|small sample|limited sample",
  ),
  group(
    "Different Population Or Setting|Substantial Adaptation Needed",
    "different community|different country|different population|different setting|not transferable",
  ),
  group(
    "Short Follow-Up",
    "short study|short follow up|only a few weeks|long term effects unknown",
  ),
  group(
    "Self-Reported Measures",
    "self report|self reported|participants reported|recall bias",
  ),
  group(
    "No Comparison Group",
    "no control group|no comparison|without a control group|single group",
  ),
  group("Similar Population", "same population|similar people|same age group"),
  group("Similar Setting", "same setting|similar community|same location type"),
  group(
    "Similar Strategy",
    "same approach|similar intervention|similar activities",
  ),
  group(
    "Does Not Fully Address Structural Barriers",
    "structural barriers|systemic barriers|individual focus|cannot change policy",
  ),
  group("Advise|Advisory Group", "advice|advisory|advisors|advisers|guidance"),
  group(
    "Recruit|Recruitment|Recruitment Challenges",
    "recruit|recruitment|sign up|enroll|enrol|enrollment|enrolment",
  ),
  group(
    "Deliver|Delivery|Delivery Partners|Facilitator",
    "run sessions|lead sessions|deliver activities|facilitate|facilitation|deliver program",
  ),
  group(
    "Provide Resources|Partners|Partner Availability|Partner Capacity",
    "partner|partners|partnership|collaborating organizations|collaborators|partner support",
  ),
  group(
    "Evaluate|Evaluator|Evaluation",
    "evaluate|evaluation|assess results|measure success|measure outcomes",
  ),
  group(
    "Approve|Policymakers|Public Health Agencies",
    "decision makers|decisionmakers|approval|approve|health department|public health agency",
  ),
  group(
    "Listening Session|Interview",
    "listen|listening|talk to people|one on one|interview|interviews|individual conversations",
  ),
  group(
    "Partnership Meeting",
    "partner meeting|meet with partners|coordination meeting",
  ),
  group("Mentoring", "mentor|mentors|mentorship|coaching|coach"),
  group(
    "Reminders",
    "reminder|reminders|text message|texts|sms|notification|notifications",
  ),
  group(
    "Outreach|Community Outreach",
    "outreach|door to door|community events|flyers|posters|spread the word",
  ),
  group(
    "Service Navigation",
    "find services|referral help|navigate services|connect to services|care navigation",
  ),
  group(
    "Staff Capacity|Limited Staff Time|Staff Time|Staff|Staffing|Coordinator",
    "staff|staffing|personnel|staff hours|staff time|coordinator|not enough staff",
  ),
  group(
    "Sustained Participation|Retention",
    "keep attending|keep coming|stay involved|dropout|drop out|dropouts|retention|come back|keep people involved|stop coming|stopped coming|participants leave",
  ),
  group(
    "Childcare Support",
    "childcare|child care|babysitting|babysitter|care for children",
  ),
  group(
    "Community-Led Cultural Adaptation",
    "culturally relevant|culturally appropriate|cultural adaptation|local customs|cultural needs",
  ),
  group(
    "Space|Facilities|Public Facilities",
    "room|rooms|venue|venues|space|facility|facilities|recreation center|recreation centre",
  ),
  group("Materials", "supplies|materials|equipment|handouts|printed resources"),
  group(
    "Sessions Delivered|Delivery Consistency|Delivery Log",
    "sessions|session count|sessions delivered|delivery log|activity log|delivery record|fidelity",
  ),
  group(
    "People Reached|Reach",
    "reach|people reached|how many people|number of people|who participated|who we reached",
  ),
  group(
    "Materials Distributed",
    "materials handed out|handouts distributed|leaflets distributed",
  ),
  group(
    "Referrals Made|Partner Referrals",
    "referral|referrals|referred|refer participants",
  ),
  group(
    "Improved Awareness Of Services",
    "know where to get help|awareness of services|know about services",
  ),
  group(
    "Change In Target Behavior|Change In Behavior|Change In Target Outcome",
    "behavior change|behaviour change|changed behavior|changed behaviour|change habits|target outcome",
  ),
  group(
    "Improved Health Outcomes|Change In Health Outcomes",
    "health outcomes|healthier|disease rates|blood pressure|health status",
  ),
  group(
    "Funding Changes|Economic Conditions",
    "funding cut|funding cuts|economy|economic change|inflation|recession",
  ),
  group(
    "Weather And Seasonal Conditions",
    "weather|season|seasonal|rain|heat|snow",
  ),
  group(
    "Campus Or Workplace Channels",
    "campus newsletter|staff newsletter|student email|internal communications",
  ),
  group(
    "Social Media",
    "social media|instagram|facebook|tiktok|social networks",
  ),
  group(
    "Peer Invitations|Peer Leader",
    "peer invitation|peer invitations|student ambassador|peer leader|invite friends",
  ),
  group("Preparation", "prepare|planning phase|set up|setup|preparation"),
  group("Pilot", "pilot|trial run|small test|test run"),
  group("Review", "review|reflect on results|debrief|lessons learned"),
  group(
    "Attendance",
    "attendance|attend|attended|show up|turnout|how many came|who came|number attending",
  ),
  group(
    "Participant Experience",
    "satisfaction|feedback|enjoyment|how people felt|participant experience|acceptable|acceptability",
  ),
  group(
    "Survey",
    "questionnaire|questionnaires|survey|surveys|feedback form|feedback forms|ask questions",
  ),
  group(
    "Focus Group",
    "focus group|group discussion|group interview|discussion group",
  ),
  group("Observation", "observe|observation|watch activities|watch sessions"),
  group(
    "Administrative Records",
    "existing records|routine records|service records|administrative data|registration records",
  ),
  group(
    "During The Program",
    "during delivery|midpoint|mid program|halfway|ongoing monitoring",
  ),
  group(
    "Immediately After",
    "posttest|post test|at the end|after completion|end of program",
  ),
  group(
    "Follow-Up",
    "follow up|later followup|months later|maintenance check|followup",
  ),
  group(
    "Not Yet Known",
    "not sure|unsure|unknown|i do not know|i don t know|to be determined|tbd|not yet known",
  ),
];

function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\b(?:don['’]t|doesn['’]t|do not|does not)\b/g, "not")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const aliases = new Map<string, string[]>();
for (const entry of vocabulary) {
  for (const label of entry.labels) {
    const key = normalize(label);
    aliases.set(key, [
      ...(aliases.get(key) || []),
      ...entry.phrases.map(normalize),
    ]);
  }
}

const filler = new Set(
  "a an the i we you they it my our their this that these those want wants would like need needs help helping address addressing focus focusing on for with of to in at by and or is are be been am do does can could should will people person population program project more less increase improve reduce trying about some how what which please really also make get have has from as into through among not no but instead".split(
    " ",
  ),
);
function meaningful(text: string) {
  return normalize(text)
    .split(" ")
    .filter((word) => word && !filler.has(word));
}

function nearWord(a: string, b: string): boolean {
  if (a === b || (a.length >= 3 && b.startsWith(a))) return true;
  if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1)
    return false;
  if (a.length === b.length) {
    const differences = [...a]
      .map((char, i) => (char !== b[i] ? i : -1))
      .filter((i) => i >= 0);
    return (
      differences.length === 1 ||
      (differences.length === 2 &&
        differences[1] === differences[0] + 1 &&
        a[differences[0]] === b[differences[1]] &&
        a[differences[1]] === b[differences[0]])
    );
  }
  const [short, long] = a.length < b.length ? [a, b] : [b, a];
  for (let i = 0; i < long.length; i++)
    if (long.slice(0, i) + long.slice(i + 1) === short) return true;
  return false;
}

// Avoid obvious negated phrases ("not smoking, but exercise"). This is deliberately
// conservative phrase matching, not a claim to understand arbitrary sentences.
function phrasePresent(query: string, phrase: string): boolean {
  const words = query.split(" ");
  const target = phrase.split(" ");
  for (let i = 0; i <= words.length - target.length; i++) {
    if (!target.every((word, j) => words[i + j] === word)) continue;
    const before = words.slice(Math.max(0, i - 5), i);
    const boundary = Math.max(
      before.lastIndexOf("but"),
      before.lastIndexOf("instead"),
    );
    const context = before.slice(boundary + 1);
    if (
      !context.some((word) =>
        ["not", "no", "without", "avoid", "excluding"].includes(word),
      )
    )
      return true;
  }
  return false;
}

export function rankSuggestions(
  options: string[],
  selected: string[],
  text: string,
): string[] {
  const chosen = new Set(selected.map(normalize));
  const available = [...new Set(options)].filter(
    (option) => !chosen.has(normalize(option)),
  );
  if (!text.trim()) return available;
  const query = normalize(text);
  const queryWords = meaningful(text);
  const direct = available.filter(
    (option) =>
      queryWords.length > 0 &&
      queryWords.every((part) =>
        meaningful(option).some((word) => word.startsWith(part)),
      ),
  );
  if (
    direct.length &&
    query.split(" ").length === queryWords.length &&
    queryWords.every((word) => word.length <= 4)
  )
    return direct;
  // A short prefix is more useful as a direct label lookup than a broad synonym search.
  if (query.length <= 3 && queryWords.length === 1) {
    return available.filter((option) =>
      (aliases.get(normalize(option)) || []).includes(query),
    );
  }
  return available
    .map((option, index) => {
      const label = normalize(option);
      const variants = [label, ...(aliases.get(label) || [])];
      let score = 0;
      for (const variant of variants) {
        if (variant === query) {
          score = Math.max(score, 200);
          continue;
        }
        if (phrasePresent(query, variant)) {
          score = Math.max(score, 100 + variant.split(" ").length * 5);
          continue;
        }
        const terms = meaningful(variant);
        // A whole alias being present but negated must not reappear via token matches.
        if (` ${query} `.includes(` ${variant} `)) continue;
        const hits = terms.filter((term) =>
          queryWords.some(
            (word) => nearWord(word, term) && phrasePresent(query, word),
          ),
        );
        if (terms.length && hits.length)
          score = Math.max(
            score,
            (30 * hits.length) / terms.length + hits.length * 2,
          );
      }
      return { option, score, index };
    })
    .filter((result) => result.score >= 12)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((result) => result.option);
}
