"use client";
import { Compass, Target, ArrowRight } from "lucide-react";
export function TestItLanding({ onPractice }: { onPractice: () => void }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">LEARN BY DOING</span>
          <h1 tabIndex={-1}>PIE Lab</h1>
          <p>
            Explore hypothetical situations and practice the decisions involved
            in health promotion program planning.
          </p>
        </div>
      </div>
      <section className="engagement-options" aria-label="PIE Lab options">
        <article className="panel">
          <Target size={26} aria-hidden="true" />
          <h2>Test My Program</h2>
          <span className="pill blue-pill">Coming Soon</span>
          <p>
            A future way to explore how your own program could respond to
            hypothetical real-world situations.
          </p>
          <button type="button" className="btn secondary" disabled>
            Test My Program — Coming Soon
          </button>
        </article>
        <article className="panel">
          <Compass size={26} aria-hidden="true" />
          <h2>Practice a Case</h2>
          <p>
            Work through a commuter-student physical activity case, from
            community needs to intervention design and evaluation.
          </p>
          <button type="button" className="btn primary" onClick={onPractice}>
            Practice a Case <ArrowRight size={17} />
          </button>
          <p className="field-help">
            Practice a Case is part of PIE Lab.
          </p>
        </article>
      </section>
    </>
  );
}
