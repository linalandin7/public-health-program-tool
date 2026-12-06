"use client";
import { type Program, type Entry } from "@/lib/workspace/model";
import { evidenceSummary, resourceSummary } from "@/lib/workspace/reports";
import { banks } from "@/lib/workspace/banks";
import { EvidenceFinder } from "../EvidenceFinder";
import {
  EntryEditor,
  Suggestions,
  TextField,
  ChoiceField,
  choicesFor,
} from "./Fields";
export type Edit = (fn: (draft: Program) => void) => void;
export function EvidenceLibrary({ p, edit }: { p: Program; edit: Edit }) {
  return (
    <>
      <EvidenceFinder />
      <EntryEditor
        title="Your Evidence Library"
        titleLabel="APA citation"
        addLabel="Add Source"
        rows={p.evidence}
        onChange={(rows) =>
          edit((x) => {
            x.evidence = rows;
          })
        }
        columns={[
          { key: "url", label: "URL or DOI" },
          {
            key: "type",
            label: "Evidence type",
            bank: "evidenceTypes",
          },
          { key: "findings", label: "Key findings", multiline: true },
          {
            key: "strengths",
            label: "Strengths",
            bank: "strengths",
            advanced: true,
          },
          {
            key: "limitations",
            label: "Limitations",
            bank: "limitations",
            advanced: true,
          },
          {
            key: "relevance",
            label: "Relevance",
            bank: "relevance",
            advanced: true,
          },
          {
            key: "implications",
            label: "Implications for my program",
            multiline: true,
            advanced: true,
          },
        ]}
      />
      <Summary title="Evidence summary" text={evidenceSummary(p)} />
    </>
  );
}
export function Summary({ title, text }: { title: string; text: string }) {
  return text ? (
    <section className="pw-summary">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  ) : null;
}
export function Inventory({
  p,
  kind,
  edit,
}: {
  p: Program;
  kind: "resources" | "barriers";
  edit: Edit;
}) {
  const resources = kind === "resources";
  const rows = p[kind];
  const priorities = rows.filter((r) => r.priority === "yes");
  const set = (id: string, key: string, value: string) =>
    edit((x) => {
      x[kind] = x[kind].map((r) => (r.id === id ? { ...r, [key]: value } : r));
    });
  const update = (next: Entry[]) =>
    edit((x) => {
      x[kind] = next.map((r) => ({
        ...r,
        status: r.status || "Potential",
        category:
          r.category ||
          banks[kind].find((group) =>
            group.options.some(
              (option) => option.toLowerCase() === r.title.toLowerCase(),
            ),
          )?.category ||
          "",
        priority: r.priority || "",
      }));
    });
  return (
    <>
      <EntryEditor
        title={resources ? "Resource inventory" : "Barrier inventory"}
        titleLabel={resources ? "Resource" : "Barrier or determinant"}
        rows={rows}
        onChange={update}
        addLabel={resources ? "Add Resource" : "Add Barrier"}
        bank={kind}
        columns={[
          {
            key: "status",
            label: resources ? "Availability" : "Evidence status",
            options: resources
              ? ["Potential", "Confirmed"]
              : ["Potential", "Supported by evidence"],
          },
          ...(!resources
            ? [
                {
                  key: "category",
                  label: "Type of barrier",
                  options: banks.barriers.map((g) => g.category),
                },
                {
                  key: "evidenceId",
                  label: "Related evidence (optional)",
                  choices: choicesFor(p.evidence),
                  advanced: true,
                },
              ]
            : []),
          {
            key: "notes",
            label: "Notes (optional)",
            multiline: true,
            advanced: true,
          },
        ]}
      />
      {!!rows.length && (
        <section className="pw-section">
          <h2>Priority {resources ? "resources" : "barriers"}</h2>
          <p>Select up to three to carry into intervention design.</p>
          <div className="pw-checks">
            {rows.map((r) => (
              <label key={r.id}>
                <input
                  type="checkbox"
                  checked={r.priority === "yes"}
                  disabled={r.priority !== "yes" && priorities.length >= 3}
                  onChange={(e) =>
                    set(r.id, "priority", e.target.checked ? "yes" : "")
                  }
                />
                {r.title || "Untitled entry"}{" "}
                <small>{r.status || "Potential"}</small>
              </label>
            ))}
          </div>
          <p className="muted">{priorities.length} of 3 selected</p>
        </section>
      )}
      {resources ? (
        <Summary title="Resource summary" text={resourceSummary(p)} />
      ) : null}
    </>
  );
}
export function FocusFields({ p, edit }: { p: Program; edit: Edit }) {
  return (
    <div className="pw-field-grid">
      <Suggestions
        label="Target public health issue"
        value={p.focus.issue}
        bank="issues"
        onChange={(v) =>
          edit((x) => {
            x.focus.issue = v;
          })
        }
      />
      <Suggestions
        label="Target population or community"
        value={p.focus.population}
        bank="population"
        onChange={(v) =>
          edit((x) => {
            x.focus.population = v;
          })
        }
      />
      <TextField
        label="Geographic setting"
        value={p.focus.setting}
        onChange={(v) =>
          edit((x) => {
            x.focus.setting = v;
          })
        }
      />
    </div>
  );
}
