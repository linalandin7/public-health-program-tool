"use client";
import {
  BookOpen,
  Compass,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";
import { PlanningOverview } from "./PlanningOverview";
export function HomeLanding({
  onPlanning,
}: {
  onPlanning: () => void;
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
          <span className="pie-title-accent" aria-hidden="true"><i /><i /><i /></span>
          <h2>Promoting health<br />one program<br /><em>at a time</em></h2>
        </div>
        <svg className="pie-cycle" viewBox="0 0 420 340" role="img" aria-label="A continuous loop connecting planning, implementation, and evaluation">
          <defs>
            <pattern id="pie-cycle-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#aac5d8" opacity="0.35" /></pattern>
            <marker id="pie-cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1 1 L8 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          <rect x="20" y="20" width="380" height="300" fill="url(#pie-cycle-dots)" />
          <g className="pie-cycle-arrows" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#pie-cycle-arrow)">
            <path d="M118 104 C177 36 255 23 310 62 C366 102 346 160 303 196" />
            <path d="M289 111 C375 150 420 249 346 292 C311 313 258 304 234 284" />
            <path d="M175 279 C85 318 29 261 54 202 C67 172 91 143 117 134" />
          </g>
          <g className="pie-cycle-node pie-plan" transform="translate(106 112) rotate(-8)">
            <rect x="-48" y="-48" width="96" height="96" rx="22" fill="#fafdff" />
            <Compass x="-19" y="-19" size={38} aria-hidden="true" />
          </g>
          <g className="pie-cycle-node pie-implement" transform="translate(275 77) rotate(9)">
            <rect x="-48" y="-48" width="96" height="96" rx="22" fill="#fffaf5" />
            <BookOpen x="-19" y="-19" size={38} aria-hidden="true" />
          </g>
          <g className="pie-cycle-node pie-evaluate" transform="translate(204 259) rotate(6)">
            <rect x="-48" y="-48" width="96" height="96" rx="22" fill="#f8f3fc" />
            <CheckCircle2 x="-19" y="-19" size={38} aria-hidden="true" />
          </g>
        </svg>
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
