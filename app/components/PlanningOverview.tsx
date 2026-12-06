"use client";
import { BookOpen, CheckCircle2, Compass } from "lucide-react";

// Homepage overview only. The saved program builder keeps its existing stages.
const phases = [
  { name: "Plan", color: "plan", Icon: Compass, start: 1, range: "Steps 1–4", stages: [
    "Define the Problem and Population",
    "Review the Evidence",
    "Identify Strengths and Resources",
    "Identify Challenges and Barriers",
  ] },
  { name: "Implement", color: "implement", Icon: BookOpen, start: 5, range: "Steps 5–6", stages: [
    "Intervention Design",
    "Implementation and Program Management",
  ] },
  { name: "Evaluate", color: "evaluate", Icon: CheckCircle2, start: 7, range: "Step 7", stages: ["Evaluation"] },
];

export function PlanningOverview({ onPlanning }: { onPlanning: () => void }) {
  return (
    <section id="planning-stages-overview" className="home-planning-overview" aria-labelledby="planning-overview-heading">
      <h2 id="planning-overview-heading">Seven Stages. One Plan</h2>
      <p className="lead">follow the process, achieve the results</p>
      <div className="section-heading pie-process-heading">
        <h3>The Planning Process</h3>
        <button type="button" className="text-button" onClick={onPlanning}>Open My Programs</button>
      </div>
      <div className="pie-process-grid">
        {phases.map(({ name, color, Icon, start, range, stages }) => (
          <article className={`pie-phase-card pie-phase-${color}`} key={name}>
            <div className="pie-phase-heading">
              <span className="pie-phase-icon"><Icon size={25} aria-hidden="true" /></span>
              <div><h4>{name}</h4><span className="pie-phase-range">{range}</span></div>
            </div>
            <ol start={start}>
              {stages.map((stage, i) => (
                <li key={stage}><span className="pie-step-number" aria-hidden="true">{start + i}</span><span>{stage}</span></li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </section>
  );
}
