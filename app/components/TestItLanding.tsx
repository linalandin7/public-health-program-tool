"use client";
import { BookOpen, Compass, Sun } from 'lucide-react';
import { pieCases, type CaseId } from '@/lib/pie-cases';
const icons = [Compass, BookOpen, Sun];
export function TestItLanding({ onPractice }: { onPractice: (id: CaseId) => void }) {
  return (
    <>
      <div className="page-heading"><div><h1 tabIndex={-1}>PIE Lab</h1><p>Test your knowledge with these hypothetical situations, see how you score.</p></div></div>
      <section className="lab-case-grid" aria-label="Choose a practice case">
        {pieCases.map((scenario, i) => {
          const Icon = icons[i];
          return <article className={`lab-case-card lab-case-card-${i}`} key={scenario.id}>
            <div className="lab-card-top"><Icon size={25} aria-hidden="true" /><span>7 steps · Up to 14 points</span></div>
            <h2>{scenario.title}</h2><p className="lab-location">{scenario.location}</p>
            <h3>{scenario.topic}</h3><p>{scenario.population}</p><p>{scenario.mission}</p>
            <button type="button" className="btn primary" onClick={() => onPractice(scenario.id)}>Open Case</button>
          </article>;
        })}
      </section>
      <p className="lab-fictional">Each case is fictional and has prewritten choices and feedback. No AI or live outcome prediction is involved. Progress is kept separately for each case on this device.</p>
    </>
  );
}
