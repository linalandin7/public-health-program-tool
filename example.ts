import { newProject, Project } from "./model";
export function exampleProject(): Project {
  const p = newProject("Campus in Motion");
  p.example = true;
  const values: Record<string, string>[] = [
    {
      "Public health issue": "Physical inactivity",
      "Target population": "University students ages 18–25",
      "Geographic setting": "Fictional Northwood University community",
      "Priority behavior or outcome":
        "Participation in regular physical activity",
      "Preliminary program goal":
        "Increase participation in regular physical activity through accessible, peer-supported opportunities.",
    },
    {
      "Behavioral determinants":
        "Fictional hypotheses: low confidence joining activities; limited knowledge of beginner options; weak peer support.",
      "Environmental and structural barriers":
        "Hypotheses: conflicting class schedules, inaccessible routes, costs, and limited evening options.",
      "Community resources":
        "Fictional proposed resources: recreation center, student peer leaders, accessible campus paths. Availability is unconfirmed.",
      "Health disparities":
        "Investigate unequal access for commuter students, students with disabilities, and students with paid work. Do not assume group needs.",
      "Missing information and research questions":
        "Ask students which activities they want; audit route accessibility; collect voluntary baseline activity and scheduling preferences.",
    },
    {},
    {
      "Selected theory": "Social Cognitive Theory",
      "Determinant → construct → activity mapping":
        "Low confidence → self-efficacy → small achievable activity goals.\nLimited skills → behavioral capability → beginner orientation.\nLimited peer support → observational learning → peer leaders model adaptable activities.",
      "Why this theory fits; limitations":
        "Skills, confidence, peer models, and supportive environments may interact. Structural access barriers also require institutional action; theory alone cannot remove them.",
    },
    {},
    {
      "Proposed activities":
        "Peer-led, accessible movement groups twice weekly for eight weeks; beginner orientation; individual goal-setting and feedback.",
      "Determinants addressed":
        "Confidence, activity skills, and peer support (fictional hypotheses to verify).",
      "Theory constructs":
        "Self-efficacy, behavioral capability, observational learning, reinforcement, reciprocal determinism.",
      "Support from supplied sources":
        "Only an illustrative teaching note is supplied. No published evidence has been reviewed. Conduct a real evidence review before asserting effectiveness.",
      "Evidence status":
        "Theory-informed proposal; requires further investigation",
      "Implementation challenges":
        "Confirm peer leader capacity, accessible space, schedules, privacy, and participant acceptability.",
      "Population adaptations":
        "Co-design seated and standing options, flexible session times, and commuter-friendly access with students.",
    },
    {
      Inputs:
        "Proposed: trained peer leaders, recreation staff support, accessible space, activity materials, and confirmed funding.",
      Activities:
        "Peer-led, accessible movement groups twice weekly for eight weeks; beginner orientation; individual goal-setting and feedback.",
      Outputs:
        "Proposed: 16 group sessions; attendance and accessibility feedback collected. Counts are planning targets, not observed results.",
      "Short-term outcomes":
        "Improved activity confidence and knowledge of accessible beginner options.",
      "Intermediate outcomes":
        "Increased self-reported weekly participation in physical activity.",
      "Long-term outcomes":
        "Sustained participation in regular physical activity in the university community.",
      Assumptions:
        "Students find the activities acceptable; peer leaders can deliver them; access barriers are addressed. These assumptions need confirmation.",
      "External factors":
        "Academic workload, weather, facility availability, transport, and campus policy may influence participation.",
    },
    {
      "Recruitment strategy":
        "Invite students through campus organizations and commuter networks. Co-design accessible messages; participation and feedback are voluntary.",
      "Implementation barriers":
        "Unconfirmed staffing, variable schedules, accessibility needs, and facility availability. Agree adaptations with participants.",
    },
    {
      "SMART objectives":
        "Illustrative targets, not validated: By week 8, deliver 16 accessible movement sessions. Among participants completing both surveys, at least 60% will report a one-point increase in activity confidence on a 1–5 item from baseline to week 8. Justify or revise this target after baseline and feasibility review.",
      "Process evaluation questions":
        "Were 16 sessions offered? Who was reached? Which access barriers remained? Were intended adaptations available?",
      "Outcome evaluation questions":
        "Did paired confidence ratings and self-reported activity participation change between baseline and week 8? Were patterns different across participant groups?",
      "Connection to logic model":
        "Session delivery and attendance measure outputs. Confidence measures the short-term outcome. Weekly activity participation measures the intermediate outcome. A later follow-up would be needed to assess maintenance.",
    },
  ];
  const outputs = [
    "Fictional planning example: Northwood University proposes accessible, peer-supported activity opportunities for students ages 18–25 to increase regular participation. The scale and causes of inactivity must be established through local data and student engagement.",
    "Fictional assumptions suggest confidence, peer support, schedules, and access may shape participation. Validate these hypotheses through listening sessions, an accessibility audit, and a voluntary baseline survey before finalizing activities.",
    "The sole source is a fictional classroom exercise, not published research. It illustrates how to record findings and limitations. No evidence of effectiveness is claimed; add and critically appraise real sources before implementation.",
    "Social Cognitive Theory connects achievable goals to self-efficacy, orientation to behavioral capability, and peer role models to observational learning. Accessible environments support the reciprocal relationship between person, behavior, and context. These proposed mechanisms should be evaluated.",
    "Proposed stakeholders should co-design access, scheduling, recruitment, and delivery. Roles and influence are illustrative; no organization has agreed to participate. Confirm interests and decision-making responsibilities through direct engagement.",
    "This theory-informed pilot proposes peer modeling, skills practice, and supportive feedback. Effectiveness is unestablished. Check scientific evidence and student preferences, test feasible adaptations, and monitor unintended access barriers.",
    "Confirmed resources would enable peer-led sessions and goal-setting. Session counts describe delivery; confidence and skills are short-term outcomes; activity participation is an intermediate outcome. Sustained activity requires later follow-up. Each arrow is a hypothesis rather than a demonstrated causal relationship.",
    "Prepare and co-design before recruitment; train leaders before delivering the eight-week pilot. Obtain local estimates for staffing, materials, accessibility support, and space. Do not treat budget categories as approved funds.",
    "Use delivery logs for process evaluation and matched voluntary surveys for change in confidence and participation. Explain attrition and self-report limitations. Baseline-to-follow-up differences alone do not establish causation. Targets and collection procedures are illustrative and need feasibility and privacy review.",
  ];
  p.stages.forEach((s, i) => {
    s.fields = values[i];
    s.output = outputs[i];
    s.reviewed = true;
  });
  p.stages[2].rows = [
    {
      "Article or report title":
        "Fictional classroom activity: student listening exercise (not a publication)",
      "Author or organization": "Illustrative teaching team; fictional",
      "Publication year": "Not applicable — fictional teaching note",
      "URL or DOI": "Not applicable — no real citation",
      "Main findings":
        "Invented practice note: students described wanting beginner-friendly options. This is sample material only.",
      Limitations:
        "No real participants, study, or data; cannot support an effectiveness claim.",
      Relevance:
        "Demonstrates how a needs-assessment note could inform co-design questions.",
    },
  ];
  p.stages[4].rows = [
    {
      Stakeholder:
        "Student representatives, including commuters and disabled students",
      "Potential role": "Co-design activities and review access",
      Interests: "Accessible, acceptable participation",
      Influence: "High on acceptability; institutional authority to confirm",
      "Engagement plan":
        "Invite listening sessions and compensate input if feasible",
    },
    {
      Stakeholder: "Fictional campus recreation team",
      "Potential role": "Coordinate space and leader training",
      Interests: "Feasible and accessible delivery",
      Influence: "High on facilities; unconfirmed",
      "Engagement plan":
        "Discuss availability and capacity before assigning responsibilities",
    },
    {
      Stakeholder: "Student health service and campus health committee",
      "Potential role": "Health promotion advice and pilot funding decisions",
      Interests: "Student wellbeing and responsible evaluation",
      Influence: "Potentially high; confirm",
      "Engagement plan":
        "Request input on feasibility, resources, and referral boundaries",
    },
    {
      Stakeholder: "Local community activity organization",
      "Potential role": "Explore accessible community options",
      Interests: "Inclusive community participation",
      Influence: "To confirm",
      "Engagement plan":
        "Ask about priorities and potential partnership; no support assumed",
    },
  ];
  p.stages[7].rows = [
    {
      "Program activity": "Co-design and accessibility review",
      Timeline: "Preparation weeks 1–2",
      "Staffing / owner": "Proposed coordinator and student advisors",
      Resources: "Listening space, access checklist",
      "Budget category":
        "Participant input and accessibility support; costs TBD",
    },
    {
      "Program activity": "Train peer leaders and recruit participants",
      Timeline: "Preparation weeks 3–4",
      "Staffing / owner": "Proposed recreation lead and peer leaders",
      Resources: "Training materials and recruitment channels",
      "Budget category": "Staff time and outreach; costs TBD",
    },
    {
      "Program activity": "Deliver movement sessions and collect feedback",
      Timeline: "Pilot weeks 1–8",
      "Staffing / owner": "Proposed peer leaders",
      Resources: "Accessible space and adaptable activity materials",
      "Budget category": "Delivery, materials, and space; costs TBD",
    },
  ];
  p.stages[8].rows = [
    {
      "Performance indicator":
        "Sessions delivered against proposed 16-session target",
      "Data collection method": "Facilitator delivery log",
      "Measurement timeline": "Each session; summarize week 8",
      "Logic model outcome": "Output: group sessions delivered",
    },
    {
      "Performance indicator":
        "Paired change in confidence; proportion improving ≥1 point (illustrative target 60%)",
      "Data collection method":
        "Voluntary 1–5 confidence item; anonymous matching code",
      "Measurement timeline": "Baseline and week 8",
      "Logic model outcome": "Short-term: activity confidence",
    },
    {
      "Performance indicator":
        "Change in self-reported weekly activity participation",
      "Data collection method":
        "Consistent participant survey; select an appropriate measure before use",
      "Measurement timeline": "Baseline and week 8; optional later follow-up",
      "Logic model outcome": "Intermediate: regular activity participation",
    },
  ];
  return p;
}
