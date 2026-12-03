"use client";
import type { Project } from "@/lib/model";
import {
  planConnections,
  reviewPlanConnections,
} from "@/lib/program-connections";
export function ProgramConnections({
  project,
  onGo,
}: {
  project: Project;
  onGo: (stage: number) => void;
}) {
  const checks = reviewPlanConnections(project);
  return (
    <details className="program-connections">
      <summary>
        Your Program Connections ·{" "}
        {checks.length
          ? `${checks.length} Links To Review`
          : "Core Links Recorded"}
      </summary>
      <p>
        Follow the path from community need to measurable change. These checks
        identify missing information and wording differences; they cannot judge
        whether an intervention works.
      </p>
      <ol className="connection-map">
        {planConnections(project).map((link) => (
          <li key={link.title}>
            <h3>{link.title}</h3>
            <p>{link.value || "Not entered yet"}</p>
            <button type="button" onClick={() => onGo(link.stage)}>
              Review Stage {link.stage + 1}
            </button>
          </li>
        ))}
      </ol>
      <h3>Make The Links Stronger</h3>
      {checks.length ? (
        <ul className="plan-checks">
          {checks.map((check) => (
            <li key={check.id}>
              <strong>{check.title}</strong>
              <p>{check.message}</p>
              <button type="button" onClick={() => onGo(check.stage)}>
                Open Stage {check.stage + 1}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          The basic information is recorded. Read the pathway yourself and check
          the mechanisms, evidence, local fit, and measurement choices.
        </p>
      )}
      <p>
        Edits to earlier planning decisions mark affected stages for review
        while preserving their contents. Search preferences and navigation do
        not change completion status.
      </p>
    </details>
  );
}
