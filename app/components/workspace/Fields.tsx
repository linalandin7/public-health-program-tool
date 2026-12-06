"use client";
import { useId, useState } from "react";
import { PresetField } from "../PresetField";
import { banks, type Bank } from "@/lib/workspace/banks";
import { entry, type Entry } from "@/lib/workspace/model";
export function TextField({
  label,
  value,
  onChange,
  multiline = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
}) {
  const id = useId();
  return (
    <div className="pw-field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </div>
  );
}
export function Suggestions({
  label,
  value,
  onChange,
  bank,
  options,
  multiple = true,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  bank?: string;
  options?: string[];
  multiple?: boolean;
}) {
  const [category, setCategory] = useState("");
  const groups: Bank = bank
    ? banks[bank] || []
    : [{ category: "Suggestions", options: options || [] }];
  const id = useId();
  return (
    <div className="pw-field">
      <label>{label}</label>
      {groups.length > 1 && (
        <label className="pw-category" htmlFor={id}>
          Browse a category
          <select
            id={id}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {groups.map((g) => (
              <option key={g.category}>{g.category}</option>
            ))}
          </select>
        </label>
      )}
      <PresetField
        label={label}
        value={value}
        onChange={onChange}
        preset={{
          options: groups
            .filter((g) => !category || g.category === category)
            .flatMap((g) => g.options),
          multiple,
          help: "Type to find a suggestion, or add your own words.",
        }}
      />
    </div>
  );
}
export type Choice = { value: string; label: string };
export type Column = {
  key: string;
  label: string;
  options?: string[];
  choices?: Choice[];
  bank?: string;
  multiline?: boolean;
  type?: string;
  advanced?: boolean;
};
export function ChoiceField({
  label,
  value,
  onChange,
  choices,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  choices: Choice[];
}) {
  const id = useId();
  return (
    <div className="pw-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select…</option>
        {value && !choices.some((c) => c.value === value) && (
          <option value={value}>
            Linked item unavailable — choose a replacement
          </option>
        )}
        {choices.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}
export const choicesFor = (rows: Entry[]): Choice[] =>
  rows.map((r, i) => ({
    value: r.id,
    label: r.title || `Untitled entry ${i + 1}`,
  }));
export function EntryEditor({
  title,
  rows,
  onChange,
  columns,
  addLabel = "Add Entry",
  titleLabel = "Name",
  suggestions,
  bank,
  empty = "No entries yet.",
}: {
  title: string;
  rows: Entry[];
  onChange: (rows: Entry[]) => void;
  columns: Column[];
  addLabel?: string;
  titleLabel?: string;
  suggestions?: string[];
  bank?: string;
  empty?: string;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const add = (value = "") => {
    const r = entry(value);
    onChange([...rows, r]);
    setExpanded(r.id);
  };
  const set = (id: string, key: string, value: string) =>
    onChange(rows.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  const field = (r: Entry, c: Column) =>
    c.bank ? (
      <Suggestions
        key={c.key}
        label={c.label}
        value={r[c.key] || ""}
        bank={c.bank}
        onChange={(v) => set(r.id, c.key, v)}
      />
    ) : c.choices || c.options ? (
      <ChoiceField
        key={c.key}
        label={c.label}
        value={r[c.key] || ""}
        choices={
          c.choices || c.options!.map((value) => ({ value, label: value }))
        }
        onChange={(v) => set(r.id, c.key, v)}
      />
    ) : (
      <TextField
        key={c.key}
        label={c.label}
        value={r[c.key] || ""}
        onChange={(v) => set(r.id, c.key, v)}
        multiline={c.multiline}
        type={c.type}
      />
    );
  return (
    <section className="pw-section">
      <div className="pw-section-head">
        <h2>{title}</h2>
        <button type="button" className="btn secondary" onClick={() => add()}>
          {addLabel}
        </button>
      </div>
      {(bank || suggestions) && (
        <Suggestions
          label={`${title}: add a suggestion or custom entry`}
          value=""
          multiple={false}
          bank={bank}
          options={suggestions}
          onChange={(v) => {
            if (v.trim()) add(v);
          }}
        />
      )}
      {!rows.length && <p className="muted">{empty}</p>}
      <div className="pw-records">
        {rows.map((r, i) => (
          <article className="pw-record" key={r.id}>
            <details
              open={expanded === r.id}
              onToggle={(e) => {
                if (e.currentTarget.open && expanded !== r.id)
                  setExpanded(r.id);
                else if (!e.currentTarget.open && expanded === r.id)
                  setExpanded(null);
              }}
            >
              <summary>
                {r.title ||
                  columns.flatMap(
                    (c) =>
                      c.choices
                        ?.filter((choice) => choice.value === r[c.key])
                        .map((choice) => choice.label) || [],
                  )[0] ||
                  r.indicator ||
                  `New entry ${i + 1}`}
                {r.status && <span className="pw-status">{r.status}</span>}
              </summary>
              <div className="pw-record-body">
                <TextField
                  label={titleLabel}
                  value={r.title}
                  onChange={(v) => set(r.id, "title", v)}
                />
                {columns.filter((c) => !c.advanced).map((c) => field(r, c))}
                {columns.some((c) => c.advanced) && (
                  <details>
                    <summary>More details</summary>
                    <div className="pw-field-grid">
                      {columns
                        .filter((c) => c.advanced)
                        .map((c) => field(r, c))}
                    </div>
                  </details>
                )}
              </div>
            </details>
            <button
              type="button"
              className="text-button pw-remove"
              aria-label={`Remove ${r.title || `entry ${i + 1}`}`}
              onClick={() => {
                onChange(rows.filter((x) => x.id !== r.id));
                if (expanded === r.id) setExpanded(null);
              }}
            >
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
