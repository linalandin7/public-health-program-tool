"use client";
import type { Project } from "@/lib/model";
import { getProgramPlan, type ProgramPlan } from "@/lib/program-context";
import {
  logicColumns,
  programSummary,
  reportReadiness,
  safeSourceUrl,
} from "@/lib/program-report";
export function PlanReview({
  project,
  programs,
  onGo,
  onDownload,
  canDownload,
}: {
  project: Project;
  programs: readonly Project[];
  onGo: (stage: number) => void;
  onDownload: () => void;
  canDownload: boolean;
}) {
  let plan: ProgramPlan;
  try {
    plan = getProgramPlan(programs, project.id);
  } catch (error) {
    return (
      <p className="storage-alert" role="alert">
        {error instanceof Error
          ? error.message
          : "This program could not be reviewed. Your saved work has not changed."}
      </p>
    );
  }
  const readiness = reportReadiness(project).map((item) => ({
    ...item,
    gaps: [
      ...item.gaps,
      ...plan.gaps
        .filter((gap) => gap.stage === item.stage && gap.kind === "unspecified")
        .map((gap) => `Clarify ${gap.label}: currently unspecified.`),
    ],
  }));
  const pending = readiness.filter((s) => !s.reviewed || s.gaps.length);
  const sources = project.stages[2].rows.filter((r) =>
    r["Article or report title"]?.trim(),
  );
  return (
    <details className="plan-review">
      <summary>
        Review Your Final Plan · {pending.length} Sections To Review
      </summary>
      <p>
        Read your plan as a whole before sharing. This view uses your saved
        entries and does not fill gaps or validate the program.
      </p>
      {project.example && (
        <p className="report-note">
          Fictional teaching example. Local circumstances and sample targets are
          illustrative.
        </p>
      )}
      <h2>Program At A Glance</h2>
      <dl className="report-summary">
        {programSummary(project).map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <h2>Your Logic Model</h2>
      <div className="report-logic">
        {logicColumns.map((key) => (
          <article key={key}>
            <h3>{key}</h3>
            <p>{project.stages[6].fields[key] || "Not entered"}</p>
          </article>
        ))}
      </div>
      <h3>Assumptions And External Factors</h3>
      <p className="report-value">
        {project.stages[6].fields.Assumptions || "Assumptions not entered"}
        {"\n"}
        {project.stages[6].fields["External factors"] ||
          "External factors not entered"}
      </p>
      <h2>Sources In Your Plan</h2>
      {sources.length ? (
        <ol>
          {sources.map((source, i) => (
            <li key={i}>
              <strong>{source["Article or report title"]}</strong>
              <p>
                {[source["Author or organization"], source["Publication year"]]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {safeSourceUrl(source["URL or DOI"] || "") ? (
                <a
                  href={safeSourceUrl(source["URL or DOI"])!}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Recorded Source (New Tab)
                </a>
              ) : (
                <p>{source["URL or DOI"] || "No source link recorded"}</p>
              )}
            </li>
          ))}
        </ol>
      ) : (
        <p>No source titles recorded.</p>
      )}
      <h2>Before You Share</h2>
      <p>
        Missing or unspecified entries below may limit a future program case.
        This review uses the selected program’s existing responses and does not
        fill gaps, predict outcomes, or change your plan.
      </p>
      {pending.length ? (
        <ul className="report-readiness">
          {pending.map((item) => (
            <li key={item.stage}>
              <strong>{item.title}</strong>
              <p>
                {item.reviewed
                  ? "Previously marked complete"
                  : "Draft — not marked complete"}
              </p>
              {item.gaps.length > 0 && (
                <ul>
                  {item.gaps.map((gap) => (
                    <li key={gap}>{gap}</li>
                  ))}
                </ul>
              )}
              <button type="button" onClick={() => onGo(item.stage)}>
                Review Stage {item.stage + 1}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          All sections have the required entries and have been marked complete
          by you. Evidence, feasibility, and appropriateness still require your
          review.
        </p>
      )}
      {canDownload && (
        <button className="btn primary" type="button" onClick={onDownload}>
          Download The Full Program Plan
        </button>
      )}
      {!canDownload && (
        <p>
          Complete and review stages 1–9 to access save, download, and restore
          options.
        </p>
      )}
      <p>
        The readable file includes this summary, the logic model, delivery and
        evaluation tables, sources, and all nine sections. Open it in a browser
        to read or print to PDF; keep a restore backup to continue editing
        later.
      </p>
    </details>
  );
}
