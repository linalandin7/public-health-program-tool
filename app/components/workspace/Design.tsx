"use client";
import { type Program } from "@/lib/workspace/model";
import { frameworks, strategySuggestions } from "@/lib/workspace/theories";
import { designSummary, pathwayText } from "@/lib/workspace/reports";
import { ChoiceField, EntryEditor, TextField, choicesFor } from "./Fields";
import { Inventory, Summary, type Edit } from "./Planning";
export function Design({ p, edit }: { p: Program; edit: Edit }) {
  const d = p.design;
  const theory = frameworks.find((t) => t.name === d.theory);
  const allowed = new Set(theory?.constructs || []);
  const obsolete = d.constructs.filter((c) => !allowed.has(c));
  const set = (
    key:
      | "goal"
      | "start"
      | "end"
      | "duration"
      | "budget"
      | "funding"
      | "confirmed"
      | "costs",
    value: string,
  ) =>
    edit((x) => {
      x.design[key] = value;
    });
  return (
    <>
      <TextField
        label="Program goal"
        value={d.goal}
        onChange={(v) => set("goal", v)}
        multiline
      />
      <details className="pw-guidance">
        <summary>SMART objective guidance</summary>
        <p>
          Specify the intended change, how it will be measured, and a realistic
          time point. Check that targets are achievable with the population and
          resources available. Objectives may address reach, delivery,
          determinants, behavior, or health.
        </p>
      </details>
      <EntryEditor
        title="Program objectives"
        titleLabel="Measurable objective"
        rows={d.objectives}
        onChange={(rows) =>
          edit((x) => {
            x.design.objectives = rows;
          })
        }
        addLabel="Add Objective"
        columns={[]}
      />
      <section className="pw-section">
        <h2>Priority determinants and community assets</h2>
        <div className="pw-context-grid">
          <div>
            <h3>Priority barriers</h3>
            <ul>
              {p.barriers
                .filter((r) => r.priority === "yes")
                .map((r) => (
                  <li key={r.id}>
                    {r.title}{" "}
                    <small>({r.category || "Type not recorded"})</small>
                  </li>
                ))}
            </ul>
            {!p.barriers.some((r) => r.priority === "yes") && (
              <p>No priorities selected yet.</p>
            )}
          </div>
          <div>
            <h3>Priority resources</h3>
            <ul>
              {p.resources
                .filter((r) => r.priority === "yes")
                .map((r) => (
                  <li key={r.id}>
                    {r.title} <small>({r.status || "Potential"})</small>
                  </li>
                ))}
            </ul>
          </div>
        </div>
        <details>
          <summary>Edit resources and priorities</summary>
          <Inventory p={p} kind="resources" edit={edit} />
        </details>
        <details>
          <summary>Edit barriers and priorities</summary>
          <Inventory p={p} kind="barriers" edit={edit} />
        </details>
      </section>
      <section className="pw-section">
        <h2>Theoretical foundation</h2>
        <ChoiceField
          label="Theory or framework (optional)"
          value={d.theory}
          choices={frameworks.map((t) => ({ value: t.name, label: t.name }))}
          onChange={(v) =>
            edit((x) => {
              x.design.theory = v;
            })
          }
        />
        {theory && (
          <>
            <p>{theory.summary}</p>
            <details>
              <summary>Applications and limitations</summary>
              <p>{theory.fit}</p>
              <p>
                <a
                  href="https://cancercontrol.cancer.gov/sites/default/files/2020-06/theory.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  NCI — Theory at a Glance
                </a>
              </p>
              <p>Example: {theory.example}</p>
            </details>
            <h3>
              {theory.name === "Social Ecological Model"
                ? "Levels of influence"
                : "Target constructs"}
            </h3>
            <div className="pw-checks">
              {theory.constructs.map((c) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    checked={d.constructs.includes(c)}
                    onChange={(e) =>
                      edit((x) => {
                        x.design.constructs = e.target.checked
                          ? [...new Set([...x.design.constructs, c])]
                          : x.design.constructs.filter((item) => item !== c);
                      })
                    }
                  />
                  {c}
                </label>
              ))}
            </div>
          </>
        )}
        {!!obsolete.length && (
          <div role="status" className="pw-warning">
            <p>
              Selections from another theory are preserved for review:{" "}
              {obsolete.join("; ")}.
            </p>
            <button
              type="button"
              className="text-button"
              onClick={() =>
                edit((x) => {
                  x.notes.previousConstructs = [
                    x.notes.previousConstructs,
                    obsolete.join("; "),
                  ]
                    .filter(Boolean)
                    .join("\n");
                  x.design.constructs = x.design.constructs.filter((c) =>
                    allowed.has(c),
                  );
                })
              }
            >
              Move previous selections to notes
            </button>
          </div>
        )}
        <p className="muted">
          Environmental and organizational interventions do not require an
          individual-level construct.
        </p>
      </section>
      <EntryEditor
        title="Intervention strategies"
        titleLabel="Strategy"
        rows={d.strategies}
        addLabel="Add Strategy"
        onChange={(rows) =>
          edit((x) => {
            x.design.strategies = rows;
          })
        }
        suggestions={strategySuggestions(
          d.theory,
          d.constructs.filter((c) => allowed.has(c)),
        )}
        columns={[
          {
            key: "notes",
            label: "Supporting evidence or rationale",
            multiline: true,
            advanced: true,
          },
        ]}
      />
      <EntryEditor
        title="Program activities"
        titleLabel="Specific activity"
        rows={d.activities}
        addLabel="Add Activity"
        bank="activities"
        onChange={(rows) =>
          edit((x) => {
            x.design.activities = rows;
          })
        }
        columns={[
          {
            key: "date",
            label: "Activity or milestone date (optional)",
            type: "date",
            advanced: true,
          },
          {
            key: "notes",
            label: "Delivery detail (optional)",
            multiline: true,
            advanced: true,
          },
        ]}
      />
      <section className="pw-section">
        <h2>Intervention logic</h2>
        <p>
          Connect existing selections to describe how change is expected. Leave
          any inapplicable element blank.
        </p>
        <details>
          <summary>What does each element mean?</summary>
          <p>
            A determinant is what needs to change; a construct explains a
            theoretical mechanism; a strategy is the general approach; an
            activity is what happens; an objective describes the intended
            result. These links are your proposed pathway, not established
            causality.
          </p>
        </details>
        <EntryEditor
          title="Explicit pathways"
          titleLabel="Pathway name (optional)"
          addLabel="Add Pathway"
          rows={d.pathways}
          onChange={(rows) =>
            edit((x) => {
              x.design.pathways = rows;
            })
          }
          columns={[
            {
              key: "barrierId",
              label: "Determinant or barrier",
              choices: choicesFor(p.barriers),
            },
            {
              key: "construct",
              label:
                theory?.name === "Social Ecological Model"
                  ? "Level of influence"
                  : "Construct (optional)",
              choices: d.constructs
                .filter((c) => allowed.has(c))
                .map((value) => ({ value, label: value })),
            },
            {
              key: "strategyId",
              label: "Strategy",
              choices: choicesFor(d.strategies),
            },
            {
              key: "activityId",
              label: "Activity",
              choices: choicesFor(d.activities),
            },
            {
              key: "objectiveId",
              label: "Expected outcome or objective",
              choices: choicesFor(d.objectives),
            },
            {
              key: "resourceId",
              label: "Supporting resource (optional)",
              choices: choicesFor(p.resources),
            },
          ]}
        />
        {d.pathways.map((r) => (
          <div
            className="pw-pathway"
            key={r.id}
            aria-label="Intervention pathway"
          >
            {pathwayText(p, r) ||
              "Select existing entries to form this pathway."}
          </div>
        ))}
      </section>
      <section className="pw-section">
        <h2>Timeline</h2>
        <div className="pw-field-grid">
          <TextField
            label="Program start date"
            type="date"
            value={d.start}
            onChange={(v) => set("start", v)}
          />
          <TextField
            label="Program end date"
            type="date"
            value={d.end}
            onChange={(v) => set("end", v)}
          />
          <TextField
            label="Duration (if dates are not yet known)"
            value={d.duration}
            onChange={(v) => set("duration", v)}
          />
        </div>
        {d.start && d.end && d.end < d.start && (
          <p role="status">
            The end date is before the start date. Please review it.
          </p>
        )}
      </section>
      <section className="pw-section">
        <h2>Budget and funding</h2>
        <div className="pw-field-grid">
          <TextField
            label="Estimated program budget (include currency)"
            value={d.budget}
            onChange={(v) => set("budget", v)}
          />
          <TextField
            label="Anticipated funding sources"
            value={d.funding}
            onChange={(v) => set("funding", v)}
          />
          <TextField
            label="Confirmed funding"
            value={d.confirmed}
            onChange={(v) => set("confirmed", v)}
          />
        </div>
        <details>
          <summary>Optional cost detail</summary>
          <TextField
            label="Estimated costs by activity or resource"
            multiline
            value={d.costs}
            onChange={(v) => set("costs", v)}
          />
        </details>
      </section>
      <Summary title="Intervention design summary" text={designSummary(p)} />
    </>
  );
}
