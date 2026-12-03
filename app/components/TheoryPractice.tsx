"use client";

import { useEffect, useRef, useState } from "react";
import {
  newPracticeState,
  parsePractice,
  practiceComplete,
  practiceConstructs,
  practiceRounds,
  practiceTwist,
  PRACTICE_KEY,
  reviewedRoundCount,
  type PracticeState,
  type RoundAnswer,
} from "@/lib/theory-practice";

export function TheoryPractice({
  onStartProgram,
  canCreateProgram,
}: {
  onStartProgram: () => void;
  canCreateProgram: boolean;
}) {
  const [state, setState] = useState<PracticeState>(newPracticeState);
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [saveStatus, setSaveStatus] = useState("Opening practice…");
  const [error, setError] = useState("");
  const [glossary, setGlossary] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PRACTICE_KEY);
      if (raw) setState(parsePractice(raw));
    } catch {
      setCanSave(false);
      setSaveStatus("Practice Save Unavailable");
      setError(
        "Saved practice could not be opened. It has been kept. You can still try the scenario here, but this session will not be saved.",
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || !canSave) return;
    try {
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(state));
      setSaveStatus("Practice Saved On This Device");
      setError((current) =>
        current.startsWith("This browser could not save practice progress")
          ? ""
          : current,
      );
    } catch {
      setSaveStatus("Practice Not Saved On This Device");
      setError(
        "This browser could not save practice progress. You can continue while this page remains open.",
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
  const resetPractice = () => {
    const next = newPracticeState();
    try {
      const original = localStorage.getItem(PRACTICE_KEY);
      if (original) localStorage.setItem(`${PRACTICE_KEY}:previous`, original);
      localStorage.setItem(PRACTICE_KEY, JSON.stringify(next));
      setState(next);
      setCanSave(true);
      setError("");
    } catch {
      setError(
        "Practice could not be restarted. Your current saved practice has been kept.",
      );
    }
  };
  const round = practiceRounds[state.step - 1];
  const answer: RoundAnswer = round
    ? state.answers[round.id] || {
        construct: "",
        action: "",
        reviewed: false,
        reflection: "",
      }
    : { construct: "", action: "", reviewed: false, reflection: "" };
  const updateAnswer = (patch: Partial<RoundAnswer>) =>
    setState((current) => ({
      ...current,
      answers: { ...current.answers, [round.id]: { ...answer, ...patch } },
    }));
  const chosenConstruct = practiceConstructs.find(
    (construct) => construct.id === answer.construct,
  );
  const suggestedConstruct = round
    ? practiceConstructs.find((construct) => construct.id === round.construct)!
    : null;
  const chosenAction = round?.actions.find(
    (action) => action.id === answer.action,
  );
  const twistChoice = practiceTwist.actions.find(
    (action) => action.id === state.twistAction,
  );
  const reviewed = reviewedRoundCount(state);
  if (!ready) return <p>Opening theory practice…</p>;

  return (
    <section className="theory-practice" aria-labelledby="practice-heading">
      <div className="practice-title">
        <div>
          <span className="eyebrow">LEARN BY DOING · SCENARIO 1</span>
          <h1 id="practice-heading" ref={heading} tabIndex={-1}>
            Theory In Practice
          </h1>
          <p>Health Belief Model · A fictional campus flu clinic</p>
        </div>
        <span className="practice-save" role="status">
          {saveStatus}
        </span>
      </div>
      <div className="practice-progress">
        <label htmlFor="practice-progress">
          {reviewed} of 6 construct rounds reviewed ·{" "}
          {state.twistReviewed
            ? "Adaptation reviewed"
            : "Adaptation to explore"}
        </label>
        <progress
          id="practice-progress"
          max={7}
          value={reviewed + Number(state.twistReviewed)}
        />
      </div>
      <p className="practice-scope">
        Fictional teaching scenario. The construct set follows your course
        review, with edited teaching language. This exercise does not assess
        anyone’s actual medical risk or establish that a program works.
      </p>
      {error && (
        <p className="practice-error" role="alert">
          {error}
        </p>
      )}

      {state.step === 0 && (
        <div className="practice-intro">
          <span className="practice-label">YOUR ROLE: PROGRAM DESIGNER</span>
          <h2>Listen First. Choose With Purpose.</h2>
          <p>
            Elmbridge College’s fictional student health team wants its flu
            vaccination clinic to be understandable and accessible. Students
            have different beliefs, priorities, and practical constraints.
          </p>
          <p>
            You’ll hear from six students. For each, identify the most relevant
            construct, choose a response, and compare your reasoning with the
            teaching feedback. Then adapt the plan when circumstances change.
          </p>
          <ul>
            <li>
              Six short rounds, one for each Health Belief Model construct.
            </li>
            <li>
              Feedback explains both the reasoning and the limitations of each
              response.
            </li>
            <li>
              You can revise choices. Completing the activity is not a
              certification of mastery.
            </li>
          </ul>
          <button type="button" className="btn primary" onClick={() => go(1)}>
            Start The Scenario
          </button>
        </div>
      )}

      {round && state.step >= 1 && state.step <= 6 && (
        <>
          <article className="practice-case">
            <span className="practice-label">
              ROUND {state.step} OF 6 · LISTEN TO {round.person.toUpperCase()}
            </span>
            <h2>{round.person}’s Perspective</h2>
            <p>{round.context}</p>
            <blockquote>“{round.quote}”</blockquote>
          </article>
          <fieldset className="practice-question">
            <legend>1. Which Construct Best Explains This Comment?</legend>
            <p>
              Select the strongest interpretation for this particular comment.
            </p>
            <div className="practice-choice-grid">
              {[
                ...practiceConstructs.slice((state.step + 1) % 6),
                ...practiceConstructs.slice(0, (state.step + 1) % 6),
              ].map((construct) => (
                <label
                  key={construct.id}
                  className={answer.construct === construct.id ? "chosen" : ""}
                >
                  <input
                    type="radio"
                    name={`construct-${round.id}`}
                    checked={answer.construct === construct.id}
                    onChange={() =>
                      updateAnswer({ construct: construct.id, reviewed: false })
                    }
                  />
                  {construct.name}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="practice-question">
            <legend>2. What Would You Try First?</legend>
            <p>
              Choose an activity, then consider what it addresses and what it
              leaves unresolved.
            </p>
            <div className="practice-activity-options">
              {round.actions.map((action) => (
                <label
                  key={action.id}
                  className={answer.action === action.id ? "chosen" : ""}
                >
                  <input
                    type="radio"
                    name={`activity-${round.id}`}
                    checked={answer.action === action.id}
                    onChange={() =>
                      updateAnswer({ action: action.id, reviewed: false })
                    }
                  />
                  {action.label}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            className="btn primary"
            disabled={!answer.construct || !answer.action}
            onClick={() => updateAnswer({ reviewed: true })}
          >
            {answer.reviewed ? "Review Again" : "Review My Choices"}
          </button>
          {answer.reviewed && suggestedConstruct && chosenAction && (
            <div
              className="practice-feedback"
              role="region"
              aria-label="Feedback on your choices"
            >
              <h3>
                {chosenConstruct?.id === suggestedConstruct.id
                  ? "You Identified The Main Construct"
                  : "Compare Your Interpretation"}
              </h3>
              <p>
                <strong>Your choice: {chosenConstruct?.name}.</strong>{" "}
                {chosenConstruct?.meaning}
              </p>
              <p>
                <strong>
                  Best match in this comment: {suggestedConstruct.name}.
                </strong>{" "}
                {round.explanation}
              </p>
              <p className="practice-distinction">{round.distinction}</p>
              <h3>Your Activity: {chosenAction.fit}</h3>
              <p>{chosenAction.explanation}</p>
              <h4>Consider The Tradeoff</h4>
              <p>{chosenAction.tradeoff}</p>
              <p>
                You can change either choice above and review again. Another
                activity may be reasonable when the context is different.
              </p>
              <label htmlFor={`reflection-${round.id}`}>
                Your Reasoning Or An Alternative (Optional)
              </label>
              <textarea
                id={`reflection-${round.id}`}
                value={answer.reflection}
                onChange={(event) =>
                  updateAnswer({ reflection: event.target.value })
                }
                rows={3}
                placeholder="What would you ask the student or check before acting?"
              />
            </div>
          )}
          <div className="practice-navigation">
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
              onClick={() => go(state.step + 1)}
            >
              {state.step === 6 ? "Adapt The Plan" : "Next Student"}
            </button>
          </div>
        </>
      )}

      {state.step === 7 && (
        <>
          <article className="practice-case">
            <span className="practice-label">NOW CHANGE THE CIRCUMSTANCES</span>
            <h2>{practiceTwist.title}</h2>
            <p>{practiceTwist.context}</p>
          </article>
          <fieldset className="practice-question">
            <legend>{practiceTwist.question}</legend>
            <div className="practice-activity-options">
              {practiceTwist.actions.map((action) => (
                <label
                  key={action.id}
                  className={state.twistAction === action.id ? "chosen" : ""}
                >
                  <input
                    type="radio"
                    name="practice-twist"
                    checked={state.twistAction === action.id}
                    onChange={() =>
                      setState((current) => ({
                        ...current,
                        twistAction: action.id,
                        twistReviewed: false,
                      }))
                    }
                  />
                  {action.label}
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            className="btn primary"
            disabled={!state.twistAction}
            onClick={() =>
              setState((current) => ({ ...current, twistReviewed: true }))
            }
          >
            Review My Adaptation
          </button>
          {state.twistReviewed && twistChoice && (
            <div
              className="practice-feedback"
              role="region"
              aria-label="Adaptation feedback"
            >
              <h3>{twistChoice.fit}</h3>
              <p>{twistChoice.explanation}</p>
              <p>{twistChoice.tradeoff}</p>
              <p>
                <strong>The broader lesson:</strong> reminders, beliefs,
                confidence, and actual access are different targets. A
                theory-informed plan still needs community input and feasible
                service changes.
              </p>
            </div>
          )}
          <div className="practice-navigation">
            <button
              type="button"
              className="btn secondary"
              onClick={() => go(6)}
            >
              Back To The Students
            </button>
            <button
              type="button"
              className="btn primary"
              disabled={!state.twistReviewed}
              onClick={() => go(8)}
            >
              See My Takeaways
            </button>
          </div>
        </>
      )}

      {state.step === 8 && (
        <div className="practice-summary">
          <span className="practice-label">REFLECT AND APPLY</span>
          <h2>
            {practiceComplete(state)
              ? "You’ve Worked Through The Scenario"
              : "Your Practice So Far"}
          </h2>
          <p>These are the distinctions to carry into your next program:</p>
          <div className="practice-summary-grid">
            {practiceRounds.map((item, i) => {
              const result = state.answers[item.id];
              const construct = practiceConstructs.find(
                (construct) => construct.id === item.construct,
              )!;
              return (
                <article key={item.id}>
                  <h3>{construct.name}</h3>
                  <p>{construct.meaning}</p>
                  <p>
                    <strong>{item.person}:</strong> {item.distinction}
                  </p>
                  <button
                    type="button"
                    className="practice-link"
                    onClick={() => go(i + 1)}
                  >
                    {result?.reviewed ? "Revisit This Round" : "Try This Round"}
                  </button>
                </article>
              );
            })}
          </div>
          <label htmlFor="practice-takeaway">
            What Would You Do Differently In Your Own Program?
          </label>
          <textarea
            id="practice-takeaway"
            rows={4}
            value={state.takeaway}
            onChange={(event) =>
              setState((current) => ({
                ...current,
                takeaway: event.target.value,
              }))
            }
            placeholder="Name a belief to explore, an access issue to address, or a question to ask your community."
          />
          <p className="practice-scope">
            The Health Belief Model offers one lens on beliefs and action. It
            does not fully explain structural or community-level change. Check
            theory fit rather than assuming this model is right for every
            program.
          </p>
          <button
            type="button"
            className="btn primary"
            disabled={!canCreateProgram}
            onClick={onStartProgram}
          >
            Start My Own Program With This Theory
          </button>
          <p>
            This creates a new, empty program with Health Belief Model selected.
            Review whether it fits your real population and problem.
          </p>
        </div>
      )}

      <div className="practice-reference">
        <button
          type="button"
          className="practice-link"
          aria-expanded={glossary}
          aria-controls="practice-glossary"
          onClick={() => setGlossary(!glossary)}
        >
          {glossary ? "Hide Construct Guide" : "Open Construct Guide"}
        </button>
        {glossary && (
          <dl id="practice-glossary">
            {practiceConstructs.map((construct) => (
              <div key={construct.id}>
                <dt>{construct.name}</dt>
                <dd>{construct.meaning}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <div className="practice-finish">
        <p>
          Your practice progress is saved separately in this browser. Your
          program plans stay as they are.
        </p>
        <button
          type="button"
          className="practice-link"
          onClick={() => {
            if (
              window.confirm(
                "Start this scenario over and reset its choices and reflections? Your program plans will stay.",
              )
            )
              resetPractice();
          }}
        >
          Start Practice Over
        </button>
      </div>
    </section>
  );
}
