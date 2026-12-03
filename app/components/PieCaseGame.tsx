"use client";
import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, Trophy } from 'lucide-react';
import type { Project } from '@/lib/model';
import { getPieCase, pieSteps, type CaseId } from '@/lib/pie-cases';
import { chooseDecision, decisionFor, gameComplete, gameDebrief, gameReport, gameScore, gameStorageKey, gameToProgram, newGame, parseGame, reviewedDecisions, reviewDecision, type GameProgress } from '@/lib/pie-case-game';
import { CASE_STORAGE_KEY, caseEvidence, caseStages, getCaseAnswer, parseCaseState, selectedChoices } from '@/lib/planning-case';

export function PieCaseGame({ caseId, onBack, onStartProgram, canCreateProgram }: {
  caseId: CaseId; onBack: () => void; onStartProgram: (project: Project) => void; canCreateProgram: boolean;
}) {
  const scenario = getPieCase(caseId);
  const [game, setGame] = useState<GameProgress>(() => newGame(caseId));
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [notice, setNotice] = useState('');
  const [legacy, setLegacy] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const key = gameStorageKey(caseId);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setGame(parseGame(raw, caseId));
    } catch {
      setCanSave(false);
      setNotice('Saved case progress could not be read. It has been preserved. You can practice here, but this session will not overwrite it.');
    }
    if (caseId === 'campus-connections') {
      try {
        const raw = localStorage.getItem(CASE_STORAGE_KEY);
        if (raw) {
          const previous = parseCaseState(raw);
          setLegacy(caseStages.flatMap((stage) => {
            const answer = getCaseAnswer(previous, stage.id);
            const labels = selectedChoices(previous, stage.id).map((choice) => choice.label);
            return labels.length || answer.reasoning ? [`${stage.title}: ${labels.join('; ')}${answer.reasoning ? ` — ${answer.reasoning}` : ''}`] : [];
          }).concat(previous.objective ? [`Previous objective: ${previous.objective}`] : [], previous.reflection ? [`Previous reflection: ${previous.reflection}`] : []));
        }
      } catch { setLegacy(['Earlier case notes are still stored, but could not be displayed. They have not been overwritten.']); }
    }
    setReady(true);
  }, [caseId, key]);
  useEffect(() => {
    if (!ready || !canSave) return;
    try { localStorage.setItem(key, JSON.stringify(game)); }
    catch { setCanSave(false); setNotice('Case progress could not be saved. Keep this page open and download your decision log before leaving.'); }
  }, [game, key, ready, canSave]);
  useEffect(() => {
    const changed = (event: StorageEvent) => {
      if (event.storageArea === localStorage && event.key === key && event.newValue !== JSON.stringify(game)) {
        setCanSave(false);
        setNotice('This case changed in another tab. Saving is paused to protect both copies. Download this decision log before reopening the case.');
      }
    };
    window.addEventListener('storage', changed);
    return () => window.removeEventListener('storage', changed);
  }, [key, game]);
  useEffect(() => { if (ready && game.started) heading.current?.focus(); }, [game.current, game.started, ready]);
  function go(current: number) {
    if (current > reviewedDecisions(game)) return;
    setGame((value) => ({ ...value, current }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function download() {
    const url = URL.createObjectURL(new Blob([gameReport(game)], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `${caseId}-decision-log.txt`; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function restart() {
    if (!window.confirm('Restart this practice case? A copy of its current saved progress will be kept. Other cases and program plans will stay unchanged.')) return;
    try {
      const raw = localStorage.getItem(key);
      if (raw) localStorage.setItem(`${key}:previous`, raw);
      const next = newGame(caseId);
      localStorage.setItem(key, JSON.stringify(next));
      setGame(next); setCanSave(true); setNotice('');
    } catch { setNotice('The case could not be restarted safely. Your current progress has been kept.'); }
  }
  if (!ready) return <p>Opening your case…</p>;
  const reviewed = reviewedDecisions(game);
  const step = scenario.steps[game.current];
  const answer = game.answers[game.current];
  const selected = decisionFor(game, game.current);
  const phase = game.current < 4 ? 'Plan' : game.current < 6 ? 'Implement' : 'Evaluate';
  return (
    <section className="pie-game" aria-label={`${scenario.title} case game`}>
      <button type="button" className="text-button lab-back" onClick={onBack}>Back to PIE Lab</button>
      <header className="lab-game-heading">
        <div><h1 tabIndex={-1}>{scenario.title}</h1><p>{scenario.location}</p></div>
        <span className="lab-score"><Trophy size={18} aria-hidden="true" />{gameScore(game)} / 14 points</span>
      </header>
      <p className="lab-fictional">Fictional educational case. Places used for context are real regions; organizations, people, local observations, and budgets are invented. Points assess fit with the case, not predicted health outcomes.</p>
      {notice && <p className="storage-alert" role="alert">{notice}</p>}
      <details className="lab-case-file" open={!game.started}>
        <summary>Case File</summary>
        <div className="lab-brief-grid">
          <div><h2>Population and Health Priority</h2><p>{scenario.population}</p><p><strong>{scenario.topic}</strong></p><h2>Your Mission</h2><p>{scenario.mission}</p><h2>Resources and Timeline</h2><p>{scenario.constraints}</p></div>
          <div><h2>Conditions and Barriers</h2><ul>{scenario.conditions.map((item) => <li key={item}>{item}</li>)}</ul><h2>Strengths and Resources</h2><ul>{scenario.assets.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <blockquote>{scenario.voice}</blockquote>
        <h2>Evidence Packet</h2>
        {caseId !== 'campus-connections' && <p className="lab-fictional">Fictional teaching packet — not published research.</p>}
        <ul>{scenario.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
        {caseId === 'campus-connections' && <p><a href={caseEvidence.url} target="_blank" rel="noopener noreferrer">{caseEvidence.title}</a> — {caseEvidence.authors}, {caseEvidence.journal}, {caseEvidence.year}. This published review is distinct from the fictional local case notes.</p>}
      </details>
      {legacy.length > 0 && <details className="lab-case-file"><summary>Earlier Campus Connections Notes</summary><p>Your original work is preserved here as reference. The seven-step game has its own score and progress.</p><ul>{legacy.map((note, i) => <li key={i}>{note}</li>)}</ul></details>}
      {!game.started ? (
        <section className="lab-mission">
          <h2>Seven Decisions. One Case.</h2>
          <p>Choose an approach, check the feedback, and earn up to two case-fit points per step. A delivery challenge will test how you adapt. You can revise decisions; changes to an earlier choice require later decisions to be reviewed again.</p>
          <button type="button" className="btn primary" onClick={() => setGame((value) => ({ ...value, started: true }))}>Start Case</button>
        </section>
      ) : (
        <>
          <div className="lab-progress"><label htmlFor="lab-progress">{reviewed} out of 7 decisions reviewed</label><progress id="lab-progress" value={reviewed} max={7} /><span role="status">{canSave ? 'Progress saved on this device' : 'Saving paused'}</span></div>
          <nav className="lab-step-nav" aria-label="Seven case steps">{pieSteps.map((title, i) => <button type="button" key={title} disabled={i > reviewed} aria-current={game.current === i ? 'step' : undefined} onClick={() => go(i)}><span>{game.answers[i].reviewed ? <Check size={14} aria-label="Reviewed" /> : i + 1}</span>{title}</button>)}</nav>
          {step && answer && <section className={`lab-decision lab-decision-${phase.toLowerCase()}`}>
            <span className="lab-step-label">{phase} · Step {game.current + 1} of 7</span>
            <h2 ref={heading} tabIndex={-1}>{pieSteps[game.current]}</h2>
            <p>{step.context}</p>
            {game.current === 1 && <div className="lab-packet"><h3>Evidence to Work With</h3><ul>{scenario.evidence.map((item) => <li key={item}>{item}</li>)}</ul></div>}
            {game.current === 5 && <div className="lab-challenge"><h3>Resource Challenge</h3><p>{scenario.challenge}</p><p><strong>Your proposed intervention:</strong> {decisionFor(game, 4)?.label ?? 'Not selected'}</p></div>}
            {game.current === 6 && <p className="lab-packet"><strong>Your delivery decision:</strong> {decisionFor(game, 5)?.label ?? 'Not selected'}</p>}
            <fieldset className="lab-choice-list"><legend>{step.question}</legend>{step.choices.map((option) => <label key={option.id} className={answer.choice === option.id ? 'chosen' : ''}><input type="radio" name={`decision-${caseId}-${game.current}`} checked={answer.choice === option.id} onChange={() => setGame((value) => chooseDecision(value, value.current, option.id))} /><span>{option.label}</span></label>)}</fieldset>
            <label className="lab-reflection-label" htmlFor="lab-reflection">Your Reasoning <span>(optional)</span></label>
            <textarea id="lab-reflection" rows={3} maxLength={10000} value={answer.note} onChange={(event) => { const note = event.target.value; setGame((value) => ({ ...value, answers: value.answers.map((entry, i) => i === value.current ? { ...entry, note } : entry) })); }} />
            <div className="lab-actions"><button type="button" className="btn primary" disabled={!answer.choice || answer.reviewed} onClick={() => setGame((value) => reviewDecision(value, value.current))}>{answer.reviewed ? 'Decision Checked' : 'Check Decision'}</button>{game.current > 0 && <button type="button" className="btn secondary" onClick={() => go(game.current - 1)}>Previous Step</button>}</div>
            {answer.reviewed && selected && <div className="lab-feedback" role="status"><h3>{selected.points === 2 ? 'Strong Case Fit' : selected.points === 1 ? 'A Useful Start — Check the Gaps' : 'Revisit This Approach'} · {selected.points}/2 points</h3><p>{selected.feedback}</p><p>You can choose another approach to compare feedback. Your score reflects your current reviewed decisions.</p></div>}
            <div className="lab-actions"><button type="button" className="btn primary" disabled={!answer.reviewed} onClick={() => go(game.current + 1)}>{game.current === 6 ? 'See My Score and Debrief' : 'Next Step'}</button></div>
          </section>}
          {game.current === 7 && gameComplete(game) && <section className="lab-debrief">
            <Trophy size={30} aria-hidden="true" /><h2 ref={heading} tabIndex={-1}>Case Complete</h2><p className="lab-final-score">{gameScore(game)} / 14 case-fit points</p><p>{gameScore(game) === 14 ? 'You connected the case needs, assets, delivery constraints, and evaluation choices.' : 'You completed the full case. Use the feedback below to strengthen your decisions.'}</p>
            <h3>Your Debrief</h3><ul>{gameDebrief(game).map((note) => <li key={note}>{note}</li>)}</ul>
            <h3>Your Decision Log</h3>{pieSteps.map((title, i) => <article className="lab-log-entry" key={title}><h4>{i + 1}. {title}</h4><p>{decisionFor(game, i)?.label}</p><p>{decisionFor(game, i)?.feedback}</p>{game.answers[i].note && <p><strong>Your reasoning:</strong> {game.answers[i].note}</p>}<button type="button" className="text-button" onClick={() => go(i)}>Revisit Step {i + 1}</button></article>)}
            <div className="lab-actions"><button type="button" className="btn primary" onClick={download}>Download Decision Log</button><button type="button" className="btn secondary" disabled={!canCreateProgram} onClick={() => onStartProgram(gameToProgram(game))}>Create a Fictional Program Draft</button><button type="button" className="btn secondary" onClick={onBack}>Choose Another Case</button></div>
            <p className="lab-fictional">The optional draft opens in the existing program builder, which is being updated separately. Its sections stay unreviewed for you to check; this is not an implemented or evidence-verified program.</p>
          </section>}
        </>
      )}
      <footer className="lab-game-footer"><button type="button" className="text-button" onClick={download}>Download Current Decisions</button><button type="button" className="text-button" onClick={restart}><RotateCcw size={14} aria-hidden="true" /> Restart This Case</button></footer>
    </section>
  );
}
