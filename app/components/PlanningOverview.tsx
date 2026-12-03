"use client";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  CheckCircle2,
  Compass,
  Layers,
  Leaf,
  Target,
  Users,
} from "lucide-react";
import { stages } from "@/lib/model";
const icons = [
  Target,
  Compass,
  BookOpen,
  Layers,
  Users,
  Leaf,
  Layers,
  CheckCircle2,
  Target,
];
export function PlanningOverview({ onPlanning }: { onPlanning: () => void }) {
  return (
    <section
      id="planning-stages-overview"
      className="home-planning-overview"
      aria-labelledby="planning-overview-heading"
    >
      <h2 id="planning-overview-heading">Nine stages. One connected plan.</h2>
      <p className="lead">
        Planning is iterative. Revisit earlier decisions as evidence and
        community perspectives develop.
      </p>
      <ProcessOverview onSelect={onPlanning} />
      <div className="guide-grid">
        {stages.map((stage, i) => {
          const Icon = icons[i];
          const group = i < 2 ? 0 : i < 5 ? 1 : i < 7 ? 2 : 3;
          return (
            <article
              className={`panel planning-stage planning-stage-${group}`}
              key={stage.title}
            >
              <Icon className="guide-icon" size={22} />
              <span className="eyebrow">STAGE {i + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.purpose}</p>
              <p className="muted">{stage.prompt}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function ProcessOverview({ onSelect }: { onSelect: () => void }) {
  return (
    <section className="process-section">
      <div className="section-heading">
        <h2>The planning process</h2>
        <button className="text-button" onClick={onSelect}>
          View guide <ArrowRight size={15} />
        </button>
      </div>
      <p className="muted">
        A guided journey. Room to revisit, reflect, and refine at every step.
      </p>
      <div className="process-track">
        {[
          { n: "01–02", title: "Understand", icon: Compass },
          { n: "03–05", title: "Connect", icon: BookOpen },
          { n: "06–07", title: "Design", icon: Layers },
          { n: "08–09", title: "Plan & evaluate", icon: Target },
        ].map((x, i) => (
          <div key={x.title}>
            <span className={`process-icon process-${i}`}>
              <x.icon size={21} />
            </span>
            <div>
              <span className="eyebrow">STAGES {x.n}</span>
              <strong>{x.title}</strong>
            </div>
            {i < 3 && <ChevronRight size={16} className="process-arrow" />}
          </div>
        ))}
      </div>
    </section>
  );
}
