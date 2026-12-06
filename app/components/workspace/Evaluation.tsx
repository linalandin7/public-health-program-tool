"use client";
import { type Program, numericChange } from "@/lib/workspace/model";
import { validConstructs } from "@/lib/workspace/theories";
import { evaluationSummary } from "@/lib/workspace/reports";
import { banks } from "@/lib/workspace/banks";
import { EntryEditor, TextField, choicesFor } from "./Fields";
import { Summary, type Edit } from "./Planning";
export function Evaluation({ p, edit }: { p: Program; edit: Edit }) {
  return (
    <>
      <details className="pw-section">
        <summary>
          Program objectives, activities, timeline, and implementation records
        </summary>
        <div className="pw-context-grid">
          <div>
            <h3>Objectives</h3>
            <ul>
              {p.design.objectives.map((r) => (
                <li key={r.id}>{r.title}</li>
              ))}
            </ul>
            <h3>Activities</h3>
            <ul>
              {p.design.activities.map((r) => (
                <li key={r.id}>
                  {r.title}
                  {r.date ? ` · ${r.date}` : ""}
                </li>
              ))}
            </ul>
            <p>
              {[p.design.start, p.design.end, p.design.duration]
                .filter(Boolean)
                .join(" · ") || "Timeline not yet entered"}
            </p>
          </div>
          <div>
            <h3>Outputs recorded</h3>
            <ul>
              {p.outputs.map((r) => (
                <li key={r.id}>
                  {r.title} · {r.quantity || "Quantity not entered"} {r.date}
                </li>
              ))}
            </ul>
            <h3>Milestones and tasks</h3>
            <ul>
              {p.tasks.map((r) => (
                <li key={r.id}>
                  {r.title} · {r.status || "Status not entered"} {r.due}
                </li>
              ))}
            </ul>
            <h3>Fidelity and adaptations</h3>
            <ul>
              {p.fidelity.map((r) => (
                <li key={r.id}>
                  {r.title} · {r.status || "Status not entered"}
                </li>
              ))}
              {p.issues.map((r) => (
                <li key={r.id}>
                  {r.title}
                  {r.response ? ` — ${r.response}` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {p.barriers.length > 0 && (
          <p>Relevant barriers: {p.barriers.map((r) => r.title).join("; ")}</p>
        )}
        {p.design.constructs.length > 0 && (
          <p>Theory selections: {p.design.constructs.join("; ")}</p>
        )}
      </details>
      <EntryEditor
        title="Implementation and Timeline-Based Outcomes"
        titleLabel="Objective or outcome (custom wording, if needed)"
        addLabel="Add Implementation Measure"
        rows={p.evaluation.implementation}
        onChange={(rows) =>
          edit((x) => {
            x.evaluation.implementation = rows;
          })
        }
        columns={[
          {
            key: "objectiveId",
            label: "Related program objective",
            choices: choicesFor(p.design.objectives),
          },
          {
            key: "activityId",
            label: "Related activity",
            choices: choicesFor(p.design.activities),
          },
          {
            key: "taskId",
            label: "Related milestone or task",
            choices: choicesFor(p.tasks),
            advanced: true,
          },
          {
            key: "outputId",
            label: "Related output log entry",
            choices: choicesFor(p.outputs),
            advanced: true,
          },
          { key: "indicator", label: "Indicator", bank: "indicators" },
          { key: "target", label: "Target" },
          { key: "actual", label: "Actual result (optional while planning)" },
          { key: "date", label: "Measurement date", type: "date" },
          { key: "notes", label: "Notes", multiline: true, advanced: true },
        ]}
      />
      <p className="muted">
        Delivery and participation measures describe implementation; they do not
        establish health improvement.
      </p>
      <EntryEditor
        title="Health-Based Outcomes"
        titleLabel="Outcome"
        bank="outcomes"
        addLabel="Add Health Outcome"
        rows={p.evaluation.health}
        onChange={(rows) =>
          edit((x) => {
            x.evaluation.health = rows;
          })
        }
        columns={[
          {
            key: "objectiveId",
            label: "Related program objective",
            choices: choicesFor(p.design.objectives),
          },
          {
            key: "construct",
            label: "Related construct or level (optional)",
            choices: validConstructs(p.design.theory, p.design.constructs).map(
              (value) => ({
                value,
                label: value,
              }),
            ),
            advanced: true,
          },
          { key: "indicator", label: "Indicator or measurement tool" },
          { key: "target", label: "Target" },
          { key: "actual", label: "Actual result (optional)" },
          { key: "baseline", label: "Baseline (optional)", advanced: true },
          {
            key: "unit",
            label: "Units / scale (keep consistent across measurements)",
            advanced: true,
          },
          {
            key: "method",
            label: "Data collection method",
            multiline: true,
            advanced: true,
          },
          { key: "timing", label: "Measurement timing", advanced: true },
          { key: "notes", label: "Notes", multiline: true, advanced: true },
        ]}
      />
      {p.evaluation.health.some(
        (r) => numericChange(r.baseline || "", r.actual || "") !== null,
      ) && (
        <section className="pw-section">
          <h2>Recorded numeric differences</h2>
          <p>
            Actual minus baseline, using the numbers you entered. Check that
            units and scales match. This is not a test of significance or
            causality.
          </p>
          <ul>
            {p.evaluation.health.map((r) => {
              const change = numericChange(r.baseline || "", r.actual || "");
              return change === null ? null : (
                <li key={r.id}>
                  {r.title || r.indicator || "Untitled outcome"}:{" "}
                  {change > 0 ? "+" : ""}
                  {change} {r.unit || "(units not specified)"}
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <Summary title="Evaluation summary" text={evaluationSummary(p)} />
      <details className="pw-section">
        <summary>Interpretation, limitations, and lessons (optional)</summary>
        {(
          [
            "interpretation",
            "limitations",
            "lessons",
            "recommendations",
          ] as const
        ).map((k) => (
          <TextField
            key={k}
            label={k[0].toUpperCase() + k.slice(1)}
            value={p.evaluation[k]}
            multiline
            onChange={(v) =>
              edit((x) => {
                x.evaluation[k] = v;
              })
            }
          />
        ))}
      </details>
    </>
  );
}
