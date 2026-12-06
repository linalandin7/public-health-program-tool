"use client";
import { useState } from "react";
import { type Program } from "@/lib/workspace/model";
import { ChoiceField, EntryEditor, choicesFor } from "./Fields";
import { type Edit } from "./Planning";
const statuses = ["Not started", "In progress", "Completed", "On hold"];
export function Management({ p, edit }: { p: Program; edit: Edit }) {
  const [tab, setTab] = useState("tasks");
  const team = choicesFor(p.team);
  const activity = choicesFor(p.design.activities);
  return (
    <>
      <div className="pw-context">
        <p>
          Timeline:{" "}
          {[p.design.start, p.design.end, p.design.duration]
            .filter(Boolean)
            .join(" · ") || "Not yet entered"}{" "}
          · Estimated budget: {p.design.budget || "Not yet entered"}
        </p>
        {p.design.activities.length > 0 && (
          <details>
            <summary>Planned activities and dates</summary>
            <ul>
              {p.design.activities.map((a) => (
                <li key={a.id}>
                  {a.title}
                  {a.date ? ` · ${a.date}` : ""}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
      <details className="pw-section">
        <summary>
          Your Team · {p.team.length}{" "}
          {p.team.length === 1 ? "member" : "members"}
        </summary>
        <EntryEditor
          title="Your Team"
          titleLabel="Name"
          addLabel="Add Team Member"
          rows={p.team}
          onChange={(rows) =>
            edit((x) => {
              x.team = rows;
            })
          }
          columns={[
            { key: "organization", label: "Organization" },
            { key: "position", label: "Position" },
            {
              key: "responsibilities",
              label: "Program responsibilities",
              multiline: true,
            },
          ]}
        />
      </details>
      <nav className="pw-subtabs" aria-label="Management tools">
        {[
          ["tasks", "Milestones and tasks"],
          ["outputs", "Resources and outputs"],
          ["fidelity", "Fidelity check"],
          ["issues", "Issues and adaptations"],
        ].map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-current={tab === id ? "page" : undefined}
            className={tab === id ? "selected" : ""}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      {tab === "tasks" && (
        <EntryEditor
          title="Milestone and Task Tracker"
          addLabel="Add Task"
          titleLabel="Milestone or task"
          rows={p.tasks}
          onChange={(rows) =>
            edit((x) => {
              x.tasks = rows;
            })
          }
          columns={[
            {
              key: "activityId",
              label: "Related planned activity",
              choices: activity,
            },
            { key: "ownerId", label: "Assigned team member", choices: team },
            { key: "due", label: "Due date", type: "date" },
            { key: "status", label: "Status", options: statuses },
            { key: "notes", label: "Notes", multiline: true, advanced: true },
          ]}
        />
      )}
      {tab === "outputs" && (
        <>
          <p className="muted">
            Record what was delivered. A planned activity is not automatically a
            completed output.
          </p>
          <EntryEditor
            title="Resource and Output Log"
            addLabel="Add Resource or Output"
            titleLabel="Activity or resource"
            suggestions={[...p.design.activities, ...p.resources]
              .map((r) => r.title)
              .filter(Boolean)}
            rows={p.outputs}
            onChange={(rows) =>
              edit((x) => {
                x.outputs = rows;
              })
            }
            columns={[
              { key: "date", label: "Date", type: "date" },
              {
                key: "activityId",
                label: "Related activity",
                choices: activity,
              },
              {
                key: "resourceId",
                label: "Related resource",
                choices: choicesFor(p.resources),
              },
              { key: "quantity", label: "Quantity or output (include units)" },
              { key: "cost", label: "Cost (if applicable)", advanced: true },
              { key: "notes", label: "Notes", multiline: true, advanced: true },
            ]}
          />
        </>
      )}
      {tab === "fidelity" && (
        <>
          <p className="muted">
            Document adaptations and their reasons. A modification is not
            automatically an implementation failure.
          </p>
          <EntryEditor
            title="Fidelity Check"
            addLabel="Add Fidelity Record"
            titleLabel="Delivery record"
            rows={p.fidelity}
            onChange={(rows) =>
              edit((x) => {
                x.fidelity = rows;
              })
            }
            columns={[
              {
                key: "activityId",
                label: "Planned activity",
                choices: activity,
              },
              {
                key: "actualDelivery",
                label: "Actual delivery",
                multiline: true,
              },
              {
                key: "status",
                label: "Implementation status",
                options: [
                  "Delivered as planned",
                  "Delivered with modifications",
                  "Partially delivered",
                  "Not delivered",
                ],
              },
              {
                key: "deviations",
                label: "Deviations and reasons",
                multiline: true,
                advanced: true,
              },
              { key: "notes", label: "Notes", multiline: true, advanced: true },
            ]}
          />
        </>
      )}
      {tab === "issues" && (
        <EntryEditor
          title="Issues and Adaptation Log"
          addLabel="Log an Issue"
          titleLabel="Issue or emerging barrier"
          suggestions={p.barriers.map((r) => r.title).filter(Boolean)}
          rows={p.issues}
          onChange={(rows) =>
            edit((x) => {
              x.issues = rows;
            })
          }
          columns={[
            { key: "date", label: "Date", type: "date" },
            {
              key: "barrierId",
              label: "Related planning barrier",
              choices: choicesFor(p.barriers),
            },
            {
              key: "response",
              label: "Adaptation or response",
              multiline: true,
            },
            { key: "ownerId", label: "Responsible team member", choices: team },
            { key: "status", label: "Status", options: statuses },
            {
              key: "followup",
              label: "Follow-up notes",
              multiline: true,
              advanced: true,
            },
          ]}
        />
      )}
    </>
  );
}
