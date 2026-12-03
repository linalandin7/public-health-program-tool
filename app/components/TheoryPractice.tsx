"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/model";
import {
  adaptationChoices,
  caseBrief,
  caseComplete,
  caseConnections,
  caseEvidence,
  caseStages,
  caseToProgram,
  CASE_STORAGE_KEY,
  estimatedCost,
  firstChoice,
  getCaseAnswer,
  newCaseState,
  parseCaseState,
  reviewedCaseStages,
  selectedChoices,
  theoryMechanism,
  updateCaseChoice,
  type CaseState,
} from "@/lib/planning-case";

function CaseFile() {
  return (
    <div className="case-file-content">
      <p className="case-fictional">
        The college, people, circumstances, and resource estimates below are
        invented for this learning exercise.
      </p>
      <h3>Target Population</h3>
      <p>{caseBrief.population}</p>
      <h3>Health Need</h3>
      <p>{caseBrief.need}</p>
      <h3>Social Determinants And Conditions</h3>
      <ul>
        {caseBrief.socialConditions.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Behavioral And Social Determinants</h3>
      <ul>
        {caseBrief.determinants.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Set Barriers</h3>
      <ul>
        {caseBrief.barriers.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Assets And Available People</h3>
      <ul>
        {caseBrief.assets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h3>Resources And Timeline</h3>
      <p>
        <strong>$2,400</strong> initial pilot budget. {caseBrief.timeline} All
        figures are fictional planning constraints.
      </p>
      <h3>Listen To The Students</h3>
      {caseBrief.voices.map((voice) => (
        <blockquote key={voice.person}>
          <strong>{voice.person}:</strong> “{voice.quote}”
        </blockquote>
      ))}
    </div>
  );
}

function EvidencePacket() {
  return (
    <section className="case-evidence" aria-labelledby="case-evidence-heading">
      <h3 id="case-evidence-heading">Your Evidence Packet</h3>
      <article>
        <span className="case-tag">Published Review · 2024</span>
        <h4>{caseEvidence.title}</h4>
        <p>
          {caseEvidence.authors} · {caseEvidence.journal} · {caseEvidence.year}
        </p>
        <p>{caseEvidence.finding}</p>
        <p>
          <strong>Limits:</strong> {caseEvidence.limitation}
        </p>
        <a href={caseEvidence.url} target="_blank" rel="noopener noreferrer">
          Read The Published Review (New Tab)
        </a>
      </article>
      <article>
        <span className="case-tag">
          Fictional Local Context · Not A Publication
        </span>
        <h4>Commuter Listening Notes</h4>
        <p>
          Students in this case describe schedule and cost constraints, limited
          social connection, and accessibility concerns. These invented comments
          supply context, not representative prevalence estimates or causal
          evidence.
        </p>
      </article>
      <article>
        <span className="case-tag">
          Fictional Resource Notes · Not A Publication
        </span>
        <h4>Delivery Capacity</h4>
        <p>
          An indoor commons and limited coordinator/peer-leader time are
          available. Additional space, staff, transport help, and partner
          commitments require confirmation. Feasibility and acceptance are not
          yet established.
        </p>
      </article>
    </section>
  );
}

export function TheoryPractice({
  onStartProgram,
  canCreateProgram,
}: {
  onStartProgram: (project: Project) => void;
  canCreateProgram: boolean;
}) {
  const [state, setState] = useState<CaseState>(newCaseState);
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [saveStatus, setSaveStatus] = useState("Opening case…");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CASE_STORAGE_KEY);
      if (raw) setState(parseCaseState(raw));
    } catch {
      setCanSave(false);
      setSaveStatus("Case Save Unavailable");
      setError(
        "Saved case work could not be opened. It has been kept. You can work through this case here, but this session will not be saved.",
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || !canSave) return;
    try {
      localStorage.setItem(CASE_STORAGE_KEY, JSON.stringify(state));
      setSaveStatus("Case Saved On This Device");
      setError((current) =>
        current.startsWith("This browser could not save") ? "" : current,
      );
    } catch {
      setSaveStatus("Case Not Saved On This Device");
      setError(
        "This browser could not save case progress. You can continue while this page remains open.",
      );
    }
  }, [state, ready, canSave]);
  useEffect(() => {
    if (ready) heading.current?.focus();
  }, [state.step, ready]);
  const go = (step: number) => {
    setState((current) => ({ ...current, step }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const stage = caseStages[state.step - 1];
  const answer = stage
    ? getCaseAnswer(state, stage.id)
    : { choices: [], reasoning: "", reviewed: false };
  const notes = caseConnections(state);
  const planCost =
    state.step >= 10
      ? estimatedCost(state)
      : (firstChoice(state, "intervention")?.cost ?? null);
  const budget = state.step >= 10 ? caseBrief.revisedBudget : caseBrief.budget;
  const reviewed = reviewedCaseStages(state);
  const firstUnreviewed =
    caseStages.findIndex((item) => !getCaseAnswer(state, item.id).reviewed) + 1;
  const highestAnswered = Math.max(
    0,
    ...caseStages.map((item, index) =>
      getCaseAnswer(state, item.id).choices.length ? index + 1 : 0,
    ),
  );
  const choose = (id: string) =>
    setState((current) => updateCaseChoice(current, stage.id, id));
  const reset = () => {
    if (
      !window.confirm(
        "Start this fictional case over? Your case decisions and reflections will reset. Your program plans will stay.",
      )
    )
      return;
    try {
      const original = localStorage.getItem(CASE_STORAGE_KEY);
      if (original)
        localStorage.setItem(`${CASE_STORAGE_KEY}:previous`, original);
      const next = newCaseState();
      localStorage.setItem(CASE_STORAGE_KEY, JSON.stringify(next));
      setState(next);
      setCanSave(true);
      setError("");
    } catch {
      setError(
        "The case could not be restarted. Your existing saved work has been kept.",
      );
    }
  };
  if (!ready) return <p>Opening your practice case…</p>;

  return (
    <section className="planning-case" aria-labelledby="case-heading">
      <header className="case-title">
        <div>
          <span className="eyebrow">PROGRAM PLANNING PRACTICE · CASE 1</span>
          <h1 id="case-heading" ref={heading} tabIndex={-1}>
            {caseBrief.title}
          </h1>
          <p>{caseBrief.subtitle}</p>
        </div>
        <span className="case-save" role="status">
          {saveStatus}
        </span>
      </header>
      <div className="case-progress">
        <label htmlFor="case-progress">
          {reviewed} of 9 planning stages reviewed ·{" "}
          {state.adaptationReviewed
            ? "Adaptation reviewed"
            : "Adaptation still to explore"}
        </label>
        <progress
          id="case-progress"
          max={10}
          value={reviewed + Number(state.adaptationReviewed)}
        />
      </div>
      <p className="case-fictional">
        One fictional community, one health priority, and your program
        decisions. The local case facts are invented; the published source is
        identified separately. No AI is grading your writing.
      </p>
      {error && (
        <p className="case-error" role="alert">
          {error}
        </p>
      )}
      {state.step === 0 ? (
        <>
          <section className="case-intro">
            <h2>You Have A Community. Now Build A Plan.</h2>
            <p>
              You are helping a fictional college design a feasible physical
              activity pilot for commuter students. Work through the same nine
              stages as the planning guide: frame the problem, choose
              priorities, interpret evidence, apply theory, involve
              stakeholders, design activities, connect outcomes, plan delivery,
              and evaluate.
            </p>
            <p>
              There is more than one defensible approach. Your choices will
              build a proposal and reveal tradeoffs. A late budget change will
              ask you to adapt the plan.
            </p>
            <label htmlFor="case-name">Name Your Pilot</label>
            <input
              id="case-name"
              maxLength={100}
              value={state.name}
              onChange={(event) =>
                setState((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
            />
            <button type="button" className="btn primary" onClick={() => go(1)}>
              Start Planning This Case
            </button>
          </section>
          <details className="case-file" open>
            <summary>Your Case File</summary>
            <CaseFile />
          </details>
        </>
      ) : (
        <>
          <nav className="case-stage-nav" aria-label="Case planning stages">
            {caseStages.map((item, index) => (
              <button
                type="button"
                key={item.id}
                disabled={index + 1 > Math.max(state.step, highestAnswered + 1)}
                aria-current={state.step === index + 1 ? "step" : undefined}
                onClick={() => go(index + 1)}
              >
                <span>{index + 1}</span>
                {item.title}
                {getCaseAnswer(state, item.id).reviewed && (
                  <span className="case-reviewed">Reviewed</span>
                )}
              </button>
            ))}
          </nav>
          <details className="case-file">
            <summary>
              Open The Case File — Population, Conditions, Barriers &amp;
              Resources
            </summary>
            <CaseFile />
          </details>
          <div
            className={`case-budget ${planCost !== null && planCost > budget ? "case-budget-over" : ""}`}
            role="status"
          >
            <strong>
              {state.step >= 10
                ? "Revised Available Budget"
                : "Available Pilot Budget"}
              : ${budget.toLocaleString("en-US")}
            </strong>
            <span>
              {planCost === null
                ? "Choose an intervention to see its estimate."
                : `Your current planning estimate: $${planCost.toLocaleString("en-US")}`}
            </span>
          </div>
        </>
      )}

      {stage && state.step >= 1 && state.step <= 9 && (
        <>
          <section className="case-stage">
            <span className="eyebrow">PLANNING STAGE {state.step} OF 9</span>
            <h2>{stage.title}</h2>
            <p>{stage.context}</p>
            {stage.id === "needs" && (
              <div className="case-context">
                <h3>What The Supplied Context Points To</h3>
                <p>
                  Work schedules, caring responsibilities, transport,
                  affordability, and disability access are social and material
                  conditions. Confidence, support, and awareness may also
                  matter. Prioritize without treating all barriers as an
                  individual motivation problem.
                </p>
              </div>
            )}
            {stage.id === "evidence" && <EvidencePacket />}
            {stage.id === "intervention" && (
              <p className="case-context">
                <strong>Your priorities:</strong>{" "}
                {selectedChoices(state, "needs")
                  .map((choice) => choice.label)
                  .join("; ") || "Not yet selected"}
                <br />
                <strong>Theory:</strong>{" "}
                {firstChoice(state, "theory")?.label || "Not yet selected"}
              </p>
            )}
            {stage.id === "logic" && (
              <p className="case-context">
                <strong>Your selected activities:</strong>{" "}
                {firstChoice(state, "intervention")?.label ||
                  "Not yet selected"}
                <br />
                {theoryMechanism(state)}
              </p>
            )}
            <fieldset className="case-question">
              <legend>{stage.question}</legend>
              {stage.max > 1 && (
                <p>
                  Choose up to {stage.max}. {answer.choices.length} selected.
                </p>
              )}
              <div className="case-options">
                {stage.choices.map((choice) => (
                  <label
                    key={choice.id}
                    className={
                      answer.choices.includes(choice.id) ? "chosen" : ""
                    }
                  >
                    <input
                      type={stage.max === 1 ? "radio" : "checkbox"}
                      name={`case-${stage.id}`}
                      checked={answer.choices.includes(choice.id)}
                      disabled={
                        stage.max > 1 &&
                        answer.choices.length >= stage.max &&
                        !answer.choices.includes(choice.id)
                      }
                      onChange={() => choose(choice.id)}
                    />
                    <span>
                      <strong>{choice.label}</strong>
                      <span>{choice.detail}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {stage.id === "theory" && answer.choices.length > 0 && (
              <div className="case-context">
                <h3>Relevant Constructs In This Case</h3>
                <p>{theoryMechanism(state)}</p>
                <p>
                  These are constructs relevant to this case, rather than the
                  entire theory.
                </p>
              </div>
            )}
            <label htmlFor={`case-reason-${stage.id}`}>
              Why This Choice? What Would You Need To Check? (Optional)
            </label>
            <textarea
              id={`case-reason-${stage.id}`}
              rows={3}
              value={answer.reasoning}
              onChange={(event) =>
                setState((current) => ({
                  ...current,
                  answers: {
                    ...current.answers,
                    [stage.id]: {
                      ...getCaseAnswer(current, stage.id),
                      reasoning: event.target.value,
                    },
                  },
                }))
              }
              placeholder="Explain your reasoning, identify a tradeoff, or describe an alternative."
            />
            {stage.id === "evaluation" && (
              <>
                <label htmlFor="case-objective">
                  Your Evaluation Objective (Optional)
                </label>
                <textarea
                  id="case-objective"
                  rows={3}
                  value={state.objective}
                  onChange={(event) =>
                    setState((current) => ({
                      ...current,
                      objective: event.target.value,
                    }))
                  }
                  placeholder="By the end of the pilot, assess [specific measure] using [method]. Explain the basis for any numerical target."
                />
              </>
            )}
            <button
              type="button"
              className="btn primary"
              disabled={!answer.choices.length}
              onClick={() =>
                setState((current) => ({
                  ...current,
                  answers: {
                    ...current.answers,
                    [stage.id]: {
                      ...getCaseAnswer(current, stage.id),
                      reviewed: true,
                    },
                  },
                }))
              }
            >
              Review This Decision
            </button>
          </section>
          {answer.reviewed && (
            <section
              className="case-feedback"
              aria-labelledby="case-feedback-heading"
            >
              <h3 id="case-feedback-heading">What Your Choices Mean</h3>
              {selectedChoices(state, stage.id).map((choice) => (
                <article key={choice.id}>
                  <h4>{choice.label}</h4>
                  <p>{choice.feedback}</p>
                </article>
              ))}
              {notes.length > 0 && (
                <>
                  <h4>Connections To Check In Your Plan</h4>
                  <ul>
                    {notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </>
              )}
              <p>
                You can revise your choices. Changing an earlier decision keeps
                your later choices, but marks them for review.
              </p>
            </section>
          )}
          <div className="case-actions">
            <button
              type="button"
              className="btn secondary"
              onClick={() => go(state.step - 1)}
            >
              Back
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={!answer.reviewed}
              onClick={() =>
                go(
                  state.step === 9 && reviewed < 9
                    ? firstUnreviewed
                    : state.step + 1,
                )
              }
            >
              {state.step === 9
                ? reviewed < 9
                  ? "Review Unfinished Stages"
                  : "Adapt To A Change"
                : "Next Planning Stage"}
            </button>
          </div>
        </>
      )}

      {state.step === 10 && (
        <section className="case-stage">
          <span className="eyebrow">THE PLAN MEETS REAL LIFE</span>
          <h2>Your Budget Changes</h2>
          <p>
            The fictional college reduces the available pilot budget from $2,400
            to <strong>$1,600</strong>. Student advisors ask you to protect
            access support. Your original intervention was{" "}
            <strong>
              {firstChoice(state, "intervention")?.label || "not selected"}
            </strong>
            .
          </p>
          <fieldset className="case-question">
            <legend>How Will You Adapt Your Plan?</legend>
            <div className="case-options">
              {adaptationChoices.map((choice) => (
                <label
                  key={choice.id}
                  className={state.adaptation === choice.id ? "chosen" : ""}
                >
                  <input
                    type="radio"
                    name="case-adaptation"
                    checked={state.adaptation === choice.id}
                    onChange={() =>
                      setState((current) => ({
                        ...current,
                        adaptation: choice.id,
                        adaptationReviewed: false,
                      }))
                    }
                  />
                  <span>
                    <strong>{choice.label}</strong>
                    <span>{choice.detail}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="case-reflection">
            What Changes, And What Must Be Protected? (Optional)
          </label>
          <textarea
            id="case-reflection"
            rows={3}
            value={state.reflection}
            onChange={(event) =>
              setState((current) => ({
                ...current,
                reflection: event.target.value,
              }))
            }
          />
          <button
            type="button"
            className="btn primary"
            disabled={!state.adaptation}
            onClick={() =>
              setState((current) => ({ ...current, adaptationReviewed: true }))
            }
          >
            Review My Adaptation
          </button>
          {state.adaptationReviewed && (
            <div className="case-feedback">
              <h3>Your Revised Approach</h3>
              <p>
                {
                  adaptationChoices.find(
                    (choice) => choice.id === state.adaptation,
                  )?.feedback
                }
              </p>
              {notes.length ? (
                <ul>
                  {notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : (
                <p>
                  The estimate fits the revised budget. Confirm real costs,
                  access needs, staffing, and evaluation before delivery.
                </p>
              )}
            </div>
          )}
          <div className="case-actions">
            <button
              type="button"
              className="btn secondary"
              onClick={() => go(9)}
            >
              Back To Evaluation
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={!state.adaptationReviewed}
              onClick={() => go(11)}
            >
              See My Program Proposal
            </button>
          </div>
        </section>
      )}

      {state.step === 11 && (
        <section className="case-stage case-proposal">
          <span className="eyebrow">YOUR DECISIONS, CONNECTED</span>
          <h2>{state.name || "Campus Connections Pilot"}</h2>
          <p>
            {caseComplete(state)
              ? "You have reviewed the nine stages and adapted your plan."
              : "This is your draft so far. Some decisions still need review."}{" "}
            This is a fictional practice proposal, not a validated intervention.
          </p>
          {caseStages.map((item, index) => (
            <article key={item.id}>
              <h3>
                {index + 1}. {item.title}
              </h3>
              <p>
                {selectedChoices(state, item.id)
                  .map((choice) => choice.label)
                  .join("; ") || "Not yet decided"}
              </p>
              {getCaseAnswer(state, item.id).reasoning && (
                <p className="case-learner-note">
                  {getCaseAnswer(state, item.id).reasoning}
                </p>
              )}
              <button
                type="button"
                className="case-link"
                onClick={() => go(index + 1)}
              >
                {getCaseAnswer(state, item.id).reviewed
                  ? "Revisit This Decision"
                  : "Review This Decision"}
              </button>
            </article>
          ))}
          <article>
            <h3>Adaptation And Budget</h3>
            <p>
              {adaptationChoices.find(
                (choice) => choice.id === state.adaptation,
              )?.label || "Not yet decided"}
            </p>
            <p>
              Current fictional estimate:{" "}
              {estimatedCost(state) === null
                ? "Not yet set"
                : `$${estimatedCost(state)?.toLocaleString("en-US")}`}{" "}
              against $1,600 available.
            </p>
            {state.reflection && <p>{state.reflection}</p>}
            <button type="button" className="case-link" onClick={() => go(10)}>
              Revisit The Adaptation
            </button>
          </article>
          <div className="case-feedback">
            <h3>Debrief: What Still Needs Attention?</h3>
            <p>
              A coherent pilot links a community priority to determinants, an
              explicit theory mechanism, feasible activities, and measures of
              the proposed change. Several designs can be defensible.
            </p>
            {notes.length ? (
              <ul>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : (
              <p>
                Your selected elements have no flagged conflicts in this
                exercise. That is not a quality certification: local fit, costs,
                community priorities, and evidence still require review.
              </p>
            )}
            <p>
              Before applying this elsewhere, ask what information is missing
              and whose perspective has not shaped the plan.
            </p>
          </div>
          <button
            type="button"
            className="btn primary"
            disabled={!canCreateProgram}
            onClick={() => onStartProgram(caseToProgram(state))}
          >
            Open My Fictional Plan In The Program Builder
          </button>
          <p>
            This creates a new practice program from your choices. Your existing
            programs stay as they are, and every stage remains a draft for
            review.
          </p>
        </section>
      )}

      {state.step > 0 && (
        <details className="case-decisions">
          <summary>Your Decisions So Far</summary>
          <ol>
            {caseStages.map((item) => (
              <li key={item.id}>
                <strong>{item.title}:</strong>{" "}
                {selectedChoices(state, item.id)
                  .map((choice) => choice.label)
                  .join("; ") || "Not yet decided"}
              </li>
            ))}
          </ol>
        </details>
      )}
      <footer className="case-footer">
        <p>
          Case progress is saved separately in this browser when space is
          available. Your program plans are saved separately from this exercise.
        </p>
        <button type="button" className="case-link" onClick={reset}>
          Start This Case Over
        </button>
      </footer>
    </section>
  );
}
