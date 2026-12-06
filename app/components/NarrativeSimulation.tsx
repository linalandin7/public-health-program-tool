"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Mail, MessageSquare } from "lucide-react";
import { CharacterPortrait, StoryIllustration } from "./NarrativeArtwork";
import { scenarioForLaunch } from "@/lib/pie-narrative/catalog";
import {
  beginSimulation,
  continueSimulation,
  narrativeStorageKey,
  newSimulation,
  parseSimulation,
  presentScreen,
  selectResponse,
} from "@/lib/pie-narrative/engine";
import type {
  ResponseId,
  Scenario,
  SimulationState,
} from "@/lib/pie-narrative/types";

export function CharacterDialogue({
  name,
  role,
  lines,
  portrait,
  format = "conversation",
  subject,
  timeLabel,
}: {
  name: string;
  role: string;
  lines: string[];
  portrait?: string;
  format?: "conversation" | "email" | "text-message";
  subject?: string;
  timeLabel?: string;
}) {
  return (
    <figure className={`story-dialogue story-dialogue-${format}`}>
      {format !== "conversation" && (
        <div className="story-message-toolbar">
          {format === "email" ? (
            <Mail size={16} aria-hidden="true" />
          ) : (
            <MessageSquare size={16} aria-hidden="true" />
          )}
          <span>{format === "email" ? "Email" : "Text Message"}</span>
          {timeLabel && <time>{timeLabel}</time>}
        </div>
      )}
      <figcaption>
        <CharacterPortrait portrait={portrait} name={name} small />
        <div>
          {format === "email" && <span className="story-from-label">From</span>}
          <strong>{name}</strong>
          <span>{role}</span>
        </div>
      </figcaption>
      {format === "email" && subject && (
        <h3 className="story-email-subject">{subject}</h3>
      )}
      <blockquote>
        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
      </blockquote>
    </figure>
  );
}

export function NarrativeSimulation({
  scenarioId,
  onReturn,
}: {
  scenarioId: string;
  onReturn: () => void;
}) {
  const scenario = useMemo(
    () =>
      scenarioForLaunch(
        scenarioId,
        process.env.NEXT_PUBLIC_PIE_LAB_INFRASTRUCTURE_PREVIEW === "true",
      ),
    [scenarioId],
  );
  if (!scenario)
    return (
      <section className="story-unavailable">
        <h1 tabIndex={-1}>Scenario Not Available Yet</h1>
        <p>This scenario is being prepared.</p>
        <button type="button" className="btn secondary" onClick={onReturn}>
          Return to PIE Lab
        </button>
      </section>
    );
  return (
    <SimulationPlayer
      key={`${scenario.id}:${scenario.revision}`}
      scenario={scenario}
      onReturn={onReturn}
    />
  );
}

export function SimulationPlayer({
  scenario,
  onReturn,
}: {
  scenario: Scenario;
  onReturn: () => void;
}) {
  const [state, setState] = useState<SimulationState>(() =>
    newSimulation(scenario),
  );
  const [ready, setReady] = useState(false);
  const [canSave, setCanSave] = useState(true);
  const [warning, setWarning] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const key = narrativeStorageKey(scenario);
  const isPreview = scenario.revision === "infrastructure-preview-v1";
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) setState(parseSimulation(saved, scenario));
    } catch {
      setCanSave(false);
      setWarning(
        "Your saved story could not be opened and has been preserved. You can try the scenario here, but this session will not overwrite it.",
      );
    }
    setReady(true);
  }, [key, scenario]);
  useEffect(() => {
    if (!ready || !canSave) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      setCanSave(false);
      setWarning(
        "Progress could not be saved on this device. You can continue while this page remains open.",
      );
    }
  }, [key, state, ready, canSave]);
  useEffect(() => {
    const changed = (event: StorageEvent) => {
      if (
        event.storageArea === localStorage &&
        event.key === key &&
        event.newValue !== JSON.stringify(state)
      ) {
        setCanSave(false);
        setWarning(
          "This scenario changed in another tab. Saving is paused to preserve your current decisions.",
        );
      }
    };
    const closing = (event: BeforeUnloadEvent) => {
      if (!canSave) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("storage", changed);
    window.addEventListener("beforeunload", closing);
    return () => {
      window.removeEventListener("storage", changed);
      window.removeEventListener("beforeunload", closing);
    };
  }, [key, state, canSave]);
  useEffect(() => {
    if (ready) heading.current?.focus();
  }, [ready, state.currentScreenId, state.phase]);
  function choose(id: ResponseId) {
    setState((current) => selectResponse(scenario, current, id));
  }
  function next() {
    setState((current) => continueSimulation(scenario, current));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function playAgain() {
    setState(newSimulation(scenario));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (!ready) return <p>Opening your scenario…</p>;
  const screen = presentScreen(scenario, state);
  const ending = state.endingId ? scenario.endings[state.endingId] : null;
  return (
    <section className="story-shell" aria-label={scenario.title}>
      {isPreview && (
        <p className="story-preview-notice" role="note">
          Infrastructure preview · Final narrative content has not been added.
        </p>
      )}
      {warning && (
        <p className="storage-alert" role="alert">
          {warning}
        </p>
      )}
      <header className="story-header">
        <button type="button" className="text-button" onClick={onReturn}>
          Return to PIE Lab
        </button>
        <span>
          {canSave ? "Progress saved on this device" : "Saving paused"}
        </span>
      </header>
      <h1>{scenario.title}</h1>
      {state.phase === "introduction" && (
        <section className="story-introduction">
          <p className="story-setting">{scenario.setting}</p>
          <h2 ref={heading} tabIndex={-1}>
            Before You Begin
          </h2>
          <StoryIllustration
            scene={scenario.introductionIllustration ?? "campus"}
          />
          {scenario.introduction.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <section className="story-cast-section" aria-label="Meet the people">
            <h3>Meet the People</h3>
            <div className="story-cast">
              {Object.entries(scenario.characters).map(([id, character]) => (
                <article key={id}>
                  <CharacterPortrait
                    portrait={character.portrait}
                    name={character.name}
                  />
                  <strong>{character.name}</strong>
                  <span>{character.role}</span>
                </article>
              ))}
            </div>
          </section>
          <div className="story-how-to">
            <h3>How to Play</h3>
            <p>
              Read the situation, choose a response, and read the short insight
              beneath it. Select Continue when you are ready; your decisions
              shape what happens next.
            </p>
            <p>
              Each playthrough has 10 decisions. You can leave and return on
              this device.
            </p>
          </div>
          {scenario.references && (
            <details className="story-references">
              <summary>Learning references</summary>
              <ul>
                {scenario.references.map((reference) => (
                  <li key={reference.url}>
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {reference.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
          <button
            type="button"
            className="btn primary"
            onClick={() => setState(beginSimulation(scenario))}
          >
            Start Scenario
          </button>
        </section>
      )}
      {screen && (
        <>
          <div
            className="story-progress"
            aria-label={`Decision ${state.currentDecisionLevel} of ${scenario.decisionCount}`}
          >
            <span>
              Decision {state.currentDecisionLevel} of {scenario.decisionCount}
            </span>
            <progress
              value={state.currentDecisionLevel}
              max={scenario.decisionCount}
            />
          </div>
          <article className="story-screen">
            <div className="story-scene-header">
              <div>
                <p className="story-time">{screen.time}</p>
                <h2 ref={heading} tabIndex={-1}>
                  {screen.title}
                </h2>
              </div>
              <StoryIllustration scene={screen.illustration} />
            </div>
            {screen.arrival && (
              <p className="story-arrival">{screen.arrival}</p>
            )}
            <div className="story-narrative">
              {screen.narrative.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {screen.dialogue.map((dialogue, index) => (
              <CharacterDialogue key={index} {...dialogue} />
            ))}
            {screen.continuation.map((paragraph, index) => (
              <p key={`continuation-${index}`}>{paragraph}</p>
            ))}
            {screen.findings.length > 0 && (
              <section
                className="story-findings"
                aria-label="Evaluation findings"
              >
                <h3>Evaluation Findings</h3>
                {screen.findings.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </section>
            )}
            {screen.afterFindings.map((paragraph, index) => (
              <p key={`after-findings-${index}`}>{paragraph}</p>
            ))}
            <fieldset className="story-response-list">
              <legend>{screen.prompt}</legend>
              {screen.responses.map((response) => (
                <div className="story-response" key={response.id}>
                  <button
                    type="button"
                    className={
                      state.selectedResponseId === response.id ? "selected" : ""
                    }
                    aria-pressed={state.selectedResponseId === response.id}
                    aria-describedby={
                      state.selectedResponseId === response.id
                        ? "selected-story-insight"
                        : undefined
                    }
                    onClick={() => choose(response.id)}
                  >
                    {response.label}
                  </button>
                  {state.selectedResponseId === response.id &&
                    screen.selectedInsight && (
                      <div
                        id="selected-story-insight"
                        className="story-insight"
                        role="status"
                      >
                        <p>{screen.selectedInsight}</p>
                      </div>
                    )}
                </div>
              ))}
            </fieldset>
            <div className="story-actions">
              <button
                type="button"
                className="btn primary"
                disabled={!state.selectedResponseId}
                onClick={next}
              >
                Continue
              </button>
            </div>
          </article>
        </>
      )}
      {ending && (
        <article className="story-ending">
          <StoryIllustration
            scene={ending.illustration ?? "ending-reflection"}
            ending
          />
          <span className="story-ending-label">Your Story</span>
          <h2 ref={heading} tabIndex={-1}>
            {ending.title}
          </h2>
          <p>{ending.description}</p>
          <div className="story-takeaway">
            <h3>Key Takeaway</h3>
            <p>{ending.takeaway}</p>
          </div>
          <div className="story-ending-actions">
            <button type="button" className="btn primary" onClick={playAgain}>
              Play Again
            </button>
            <button type="button" className="btn secondary" onClick={onReturn}>
              Explore Another Scenario
            </button>
            <button type="button" className="text-button" onClick={onReturn}>
              Return to PIE Lab
            </button>
          </div>
        </article>
      )}
    </section>
  );
}
