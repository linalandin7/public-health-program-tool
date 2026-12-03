"use client";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Leaf,
  Target,
  Users,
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
          <div className="eyebrow">IDEAS INTO IMPACT</div>
          <h1 tabIndex={-1}>
            Your next step toward
            <br className="desktop-break" /> a healthier community.
          </h1>
          <p>
            An interactive health promotion tool to support program development,
            implementation, and evaluation.
          </p>
        </div>
      </div>
      <section className="welcome-card">
        <div className="welcome-copy">
          <span className="pill light">
            <Compass size={14} />
            YOUR PROGRAM STARTS HERE
          </span>
          <h2>
            A clear path from
            <br />
            problem to program.
          </h2>
          <p>
            Explore the evidence. Connect the theory.
            <br />
            Design a program with purpose.
          </p>
          <button className="text-button" onClick={onPlanning}>
            Explore the planning process <ArrowRight size={17} />
          </button>
        </div>
        <div className="path-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="art-node node-1">
            <Target size={26} />
          </span>
          <span className="art-node node-2">
            <BookOpen size={26} />
          </span>
          <span className="art-node node-3">
            <Users size={26} />
          </span>
          <span className="art-node node-4">
            <Leaf size={28} />
          </span>
          <span className="art-caption">SMALL STEPS. LASTING IMPACT.</span>
        </div>
      </section>

      <section className="engagement-options" aria-label="Ways to use the tool">
        <article className="panel">
          <BookOpen size={26} aria-hidden="true" />
          <h2>Planning Guide</h2>
          <p>
            Walk through nine stages of health promotion program planning to
            develop a comprehensive program. Create a program, return to your
            saved work, and refine your plan as it develops.
          </p>
          <button type="button" className="btn primary" onClick={onPlanning}>
            Open Planning Guide <ArrowRight size={17} />
          </button>
        </article>
        <article className="panel">
          <Compass size={26} aria-hidden="true" />
          <h2>Test It</h2>
          <p>
            Explore how program planning decisions could play out in
            hypothetical real-world situations and practice health promotion
            decision-making.
          </p>
          <button type="button" className="btn secondary" onClick={onTest}>
            Open Test It <ArrowRight size={17} />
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
