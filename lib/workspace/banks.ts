export type Bank = { category: string; options: string[] }[];
export const banks: Record<string, Bank> = {
  issues: [
    {
      category: "Chronic diseases",
      options: [
        "Cardiovascular disease",
        "Cancer",
        "Diabetes",
        "Obesity",
        "Chronic respiratory disease",
      ],
    },
    {
      category: "Health behaviors",
      options: [
        "Physical inactivity",
        "Poor nutrition",
        "Tobacco use",
        "Alcohol misuse",
        "Insufficient sleep",
      ],
    },
    {
      category: "Mental and social health",
      options: [
        "Anxiety",
        "Depression",
        "Chronic stress",
        "Loneliness",
        "Social isolation",
      ],
    },
    {
      category: "Communicable diseases",
      options: [
        "Infectious diseases",
        "Sexually transmitted infections",
        "Vaccine-preventable diseases",
      ],
    },
    {
      category: "Healthcare access",
      options: [
        "Preventive care",
        "Health literacy",
        "Healthcare affordability",
        "Access to primary care",
      ],
    },
    {
      category: "Maternal and child health",
      options: [
        "Prenatal health",
        "Maternal mortality",
        "Infant health",
        "Childhood development",
      ],
    },
    {
      category: "Injury prevention",
      options: [
        "Falls",
        "Motor vehicle injuries",
        "Occupational injuries",
        "Violence prevention",
      ],
    },
    {
      category: "Environmental health",
      options: [
        "Air quality",
        "Extreme heat",
        "Environmental exposures",
        "Water quality",
      ],
    },
  ],
  population: [
    {
      category: "Age",
      options: [
        "Infants",
        "Toddlers",
        "Children",
        "Adolescents",
        "Young adults",
        "Middle-aged adults",
        "Older adults",
      ],
    },
    {
      category: "Educational setting",
      options: [
        "Elementary",
        "Middle school",
        "High school",
        "College students",
      ],
    },
    {
      category: "Occupation",
      options: [
        "Healthcare workers",
        "Teachers",
        "Office workers",
        "Agricultural workers",
      ],
    },
    {
      category: "Geographic characteristics",
      options: ["Rural", "Urban", "Suburban", "Underserved communities"],
    },
    {
      category: "Life circumstances",
      options: [
        "Caregivers",
        "Pregnant individuals",
        "People experiencing homelessness",
      ],
    },
    {
      category: "Health characteristics",
      options: [
        "People living with chronic conditions",
        "People with disabilities",
      ],
    },
    {
      category: "Socioeconomic characteristics",
      options: [
        "Low-income households",
        "Uninsured individuals",
        "Food-insecure households",
      ],
    },
  ],
  outcomes: [
    {
      category: "Health behaviors",
      options: [
        "Physical activity",
        "Dietary intake",
        "Tobacco use",
        "Sleep duration",
      ],
    },
    {
      category: "Clinical and physiological health",
      options: ["Blood pressure", "HbA1c", "Cholesterol", "Physical function"],
    },
    {
      category: "Mental and emotional health",
      options: [
        "Perceived stress",
        "Anxiety symptoms",
        "Psychological well-being",
      ],
    },
    {
      category: "Social health",
      options: [
        "Social connectedness",
        "Loneliness",
        "Perceived social support",
      ],
    },
    {
      category: "Knowledge and skills",
      options: ["Health literacy", "Disease knowledge", "Behavioral skills"],
    },
    {
      category: "Psychosocial factors",
      options: [
        "Self-efficacy",
        "Motivation",
        "Perceived barriers",
        "Attitudes",
      ],
    },
    {
      category: "Healthcare utilization and access",
      options: [
        "Preventive screening",
        "Appointment attendance",
        "Access to care",
      ],
    },
    {
      category: "Quality of life",
      options: [
        "Self-reported health",
        "Daily functioning",
        "Life satisfaction",
      ],
    },
    {
      category: "Environmental and structural conditions",
      options: ["Access to healthy foods", "Accessibility", "Policy adoption"],
    },
  ],
  resources: [
    {
      category: "Human and social capital",
      options: [
        "Community leaders",
        "Volunteers",
        "Peer mentors",
        "Healthcare professionals",
        "Educators",
        "Family support",
        "Social networks",
        "Community health workers",
        "Local expertise",
      ],
    },
    {
      category: "Cultural and intangible assets",
      options: [
        "Community identity",
        "Shared values",
        "Cultural traditions",
        "Multilingual skills",
        "Community trust",
        "Collective efficacy",
        "Local knowledge",
        "Intergenerational knowledge",
      ],
    },
    {
      category: "Community-based organizations",
      options: [
        "Nonprofits",
        "Schools",
        "Faith-based organizations",
        "Neighborhood associations",
        "Libraries",
        "Healthcare organizations",
        "Recreation centers",
        "Advocacy groups",
      ],
    },
    {
      category: "Infrastructure and built environment",
      options: [
        "Parks",
        "Walking trails",
        "Sidewalks",
        "Public transportation",
        "Community centers",
        "Clinics",
        "School facilities",
        "Internet access",
        "Recreational facilities",
      ],
    },
    {
      category: "Policy and institutional support",
      options: [
        "Government initiatives",
        "Organizational policies",
        "Wellness policies",
        "School policies",
        "Accessibility policies",
        "Institutional leadership",
        "Existing public health programs",
      ],
    },
    {
      category: "Financial and material resources",
      options: [
        "Existing budgets",
        "Grants",
        "Donated materials",
        "Equipment",
        "Meeting space",
        "In-kind contributions",
        "Sponsorships",
      ],
    },
  ],
  barriers: [
    {
      category: "Social and structural determinants",
      options: [
        "Poverty",
        "Housing insecurity",
        "Food insecurity",
        "Transportation barriers",
        "Discrimination",
        "Neighborhood safety",
        "Limited educational opportunities",
        "Employment instability",
      ],
    },
    {
      category: "Healthcare systems and policy",
      options: [
        "Lack of insurance",
        "Healthcare costs",
        "Provider shortages",
        "Fragmented care",
        "Restrictive policies",
        "Limited clinic hours",
        "Language access barriers",
      ],
    },
    {
      category: "Interpersonal and community",
      options: [
        "Social isolation",
        "Limited social support",
        "Stigma",
        "Competing family responsibilities",
        "Lack of community trust",
        "Social norms",
      ],
    },
    {
      category: "Individual factors",
      options: [
        "Limited knowledge",
        "Low self-efficacy",
        "Time constraints",
        "Competing priorities",
        "Physical limitations",
        "Perceived risk",
        "Stress",
      ],
    },
    {
      category: "Program implementation",
      options: [
        "Limited funding",
        "Staffing shortages",
        "Recruitment difficulties",
        "Participant retention",
        "Inadequate training",
        "Logistical challenges",
        "Competing organizational priorities",
      ],
    },
    {
      category: "Data and evaluation",
      options: [
        "Limited baseline data",
        "Lack of validated measures",
        "Missing data",
        "Privacy concerns",
        "Limited evaluation capacity",
        "Difficulty tracking participants",
      ],
    },
  ],
  strengths: [
    {
      category: "Suggestions",
      options: [
        "Large sample size",
        "Validated measures",
        "Longitudinal design",
        "Representative sample",
        "Strong methodology",
        "Community involvement",
        "Relevant comparison group",
        "Transparent reporting",
        "Low attrition",
      ],
    },
  ],
  limitations: [
    {
      category: "Suggestions",
      options: [
        "Small sample size",
        "Selection bias",
        "Self-reported data",
        "Short follow-up",
        "Limited generalizability",
        "High attrition",
        "Potential confounding",
        "Outdated data",
        "Lack of comparison group",
      ],
    },
  ],
  relevance: [
    {
      category: "Suggestions",
      options: [
        "Similar population",
        "Similar setting",
        "Relevant health issue",
        "Relevant intervention",
        "Relevant determinants",
        "Comparable resources",
        "Cultural applicability",
        "Relevant outcomes",
      ],
    },
  ],
  indicators: [
    {
      category: "Suggestions",
      options: [
        "Activities completed",
        "Sessions delivered",
        "Participants reached",
        "Recruitment targets",
        "Attendance",
        "Participant retention",
        "Materials distributed",
        "Milestones achieved",
        "Implementation fidelity",
        "Budget utilization",
      ],
    },
  ],
  evidenceTypes: [
    {
      category: "Research",
      options: [
        "Systematic review",
        "Randomized trial",
        "Quasi-experimental study",
        "Observational study",
        "Original research",
        "Case study",
        "Qualitative study",
        "Mixed methods",
      ],
    },
    {
      category: "Community and organizational evidence",
      options: [
        "Community surveys",
        "Needs assessments",
        "Surveillance data",
        "Government reports",
        "Qualitative interviews",
        "Local organization data",
        "Guideline or report",
        "Other",
      ],
    },
  ],
  activities: [
    {
      category: "Activity ideas",
      options: [
        "Peer-led group sessions",
        "Community listening sessions",
        "Skills practice workshops",
        "Accessible outreach events",
        "Referral navigation sessions",
        "Environmental access improvements",
        "Staff training sessions",
        "Policy implementation meetings",
      ],
    },
  ],
};
