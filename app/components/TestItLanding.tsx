"use client";
import { Sun } from 'lucide-react';
import { pieCases, type CaseId } from '@/lib/pie-cases';

function CasePicture({ id }: { id: CaseId }) {
  return <div className="lab-case-picture" aria-hidden="true">
    {id === 'campus-connections' ? (
      <svg viewBox="0 0 160 110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="81" cy="97" rx="56" ry="5" fill="#245b910a" stroke="none" />
        <path d="M28 72h94l10 9v13H38l-10-9z" fill="#dce9f7" />
        <path d="M38 81h94M38 81v13M46 86h75M46 90h75" />
        <path d="M38 49h94l-9 10v13H29V59z" fill="#fff" />
        <path d="M29 59h94M123 59v13M38 64h76M38 68h76" />
        <path d="M25 28h93l13 11v12H38L25 40z" fill="#b9d1eb" />
        <path d="M38 39h93M38 39v12M46 43h76M46 47h76" />
        <path d="M103 29v17l-6-4-6 4V29" fill="#245b91" stroke="none" />
      </svg>
    ) : id === 'mountain-table' ? (
      <svg viewBox="0 0 100 110" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 18v30c0 10 5 16 14 16s14-6 14-16V18M45 18v27M55 18v27" />
        <path d="M50 64v30" strokeWidth="5" />
      </svg>
    ) : <Sun size={65} strokeWidth={1.6} />}
  </div>;
}

export function TestItLanding({ onPractice }: { onPractice: (id: CaseId) => void }) {
  return (
    <>
      <div className="page-heading"><div><h1 tabIndex={-1}>PIE Lab</h1><p>Test your knowledge with these hypothetical situations, see how you score.</p></div></div>
      <section className="lab-case-grid" aria-label="Choose a practice case">
        {pieCases.map((scenario, i) => (
          <article className={`lab-case-card lab-case-card-${i}`} key={scenario.id}>
            <div className="lab-card-top"><span>Case {i + 1}</span></div>
            <CasePicture id={scenario.id} />
            <h2>{scenario.title}</h2>
            <div className="lab-card-description"><h3>{scenario.topic}</h3><p>{scenario.cardPopulation}</p></div>
            <button type="button" className="btn primary" onClick={() => onPractice(scenario.id)}>Open Case</button>
          </article>
        ))}
      </section>
      <p className="lab-fictional">Each case is fictional and has prewritten choices and feedback. No AI or live outcome prediction is involved. Progress is kept separately for each case on this device.</p>
    </>
  );
}
