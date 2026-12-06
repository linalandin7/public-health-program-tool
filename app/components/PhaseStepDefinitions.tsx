type Phase = "plan" | "implement" | "evaluate";

const phaseSteps = {
  plan: [
    { number: 1, title: "Define the Problem and Population", description: "Clarify the health issue, who the program will serve, and the setting in which it will take place. Describe why this need matters to the population and what you hope to change." },
    { number: 2, title: "Review the Evidence", description: "Examine research and existing programs to understand what has been tried. Consider the quality of the evidence, its limitations, and how well it applies to your population and setting." },
    { number: 3, title: "Identify Strengths and Resources", description: "Identify the assets you can build on: community knowledge, skills, partnerships, services, spaces, funding, and other available resources. Consider how these strengths can support the program." },
    { number: 4, title: "Identify Challenges and Barriers", description: "Explore what could make participation or delivery difficult, including cost, time, accessibility, language, trust, and wider social conditions. Use these findings to shape a feasible and inclusive program." },
  ],
  implement: [
    { number: 5, title: "Intervention Design", description: "Turn your planning findings into a focused intervention. Set objectives, choose strategies informed by evidence and theory, and explain how the proposed activities address the factors shaping the health issue." },
    { number: 6, title: "Implementation and Program Management", description: "Work out how the intervention will be delivered. Define activities, responsibilities, recruitment, resources, and timelines, and consider how delivery can adapt to the population’s needs." },
  ],
  evaluate: [
    { number: 7, title: "Evaluation", description: "Decide how to assess both program delivery and intended outcomes. Choose indicators, data collection methods, and time points, then explain how findings will guide improvements and future decisions." },
  ],
};

export function PhaseStepDefinitions({ phase }: { phase: Phase }) {
  const label = phase === "plan" ? "Planning" : phase === "implement" ? "Implementation" : "Evaluation";
  return (
    <section className={`phase-definitions phase-definitions-${phase}`} aria-label={`${label} step definitions`}>
      {phaseSteps[phase].map((step) => (
        <article className="phase-definition-card" key={step.number}>
          <span className="phase-definition-number">Step {step.number}</span>
          <h2>{step.title}</h2>
          <p>{step.description}</p>
        </article>
      ))}
    </section>
  );
}
