"use client";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";
import { PlanningOverview } from "./PlanningOverview";
export function HomeLanding({
  onPlanning,
  onTest,
}: {
  onPlanning: () => void;
  onTest: () => void;
}) {
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow home-label">Home</div>
          <h1 tabIndex={-1}>Plan. Implement. Evaluate.</h1>
          <p>Health promotion made as simple as pie</p>
        </div>
      </div>
      <section className="welcome-card pie-welcome">
        <div className="welcome-copy">
          <span className="pill light">
            <Compass size={14} />
            YOUR PROGRAM STARTS HERE
          </span>
          <h2>Promoting health one program at a time</h2>
          <p>
            Explore the evidence. Connect the theory.
            <br />
            Design a program with purpose.
          </p>
          <button className="text-button" onClick={onPlanning}>
            Explore the planning process <ArrowRight size={17} />
          </button>
        </div>
        <div className="path-art pie-path" role="img" aria-label="Plan, Implement, and Evaluate form a connected cycle">
          <div className="art-grid" aria-hidden="true" />
          <div className="pie-orbit" aria-hidden="true" />
          <div className="pie-step pie-plan">
            <span className="pie-step-icon"><Compass size={28} aria-hidden="true" /></span>
            <span>Plan</span>
          </div>
          <div className="pie-step pie-implement">
            <span className="pie-step-icon"><BookOpen size={28} aria-hidden="true" /></span>
            <span>Implement</span>
          </div>
          <div className="pie-step pie-evaluate">
            <span className="pie-step-icon"><CheckCircle2 size={28} aria-hidden="true" /></span>
            <span>Evaluate</span>
          </div>
        </div>
      </section>

      <section className="engagement-options" aria-label="Ways to use the tool">
        <article className="panel">
          <Compass size={26} aria-hidden="true" />
          <h2>Plan a Program</h2>
          <p>
            Walk through nine stages of health promotion program planning to
            develop a comprehensive program. Create a program, return to your
            saved work, and refine your plan as it develops.
          </p>
          <button type="button" className="btn primary" onClick={onPlanning}>
            Open Plan a Program <ArrowRight size={17} />
          </button>
        </article>
        <article className="panel">
          <Compass size={26} aria-hidden="true" />
          <h2>PIE Lab</h2>
          <p>
            Explore how program planning decisions could play out in
            hypothetical real-world situations and practice health promotion
            decision-making.
          </p>
          <button type="button" className="btn secondary" onClick={onTest}>
            Open PIE Lab <ArrowRight size={17} />
          </button>
        </article>
      </section>
      <PlanningOverview onPlanning={onPlanning} />
      <footer className="page-footer">
        <FlaskConical size={16} />
        Built for curious minds. Designed for healthier communities.
        <span>Educational prototype · v0.1</span>
      </footer>
    </>
  );
}
