"use client";

import { useId, useRef, useState } from "react";
import { addAnswer, answerItems, matchingOptions, Preset } from "@/lib/presets";

export function PresetField({
  id,
  label,
  value,
  onChange,
  preset,
}: {
  id?: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  preset: Preset;
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(4);
  const [editing, setEditing] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const selected = answerItems(value);
  const matches = matchingOptions(preset.options, value, query);
  const add = (answer: string) => {
    onChange(addAnswer(value, answer, preset.multiple !== false));
    setQuery("");
    setLimit(4);
    setAnnouncement(`Added ${answer}.`);
    inputRef.current?.focus();
  };

  return (
    <div
      className="preset-field"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      {selected.length > 0 && (
        <ul className="preset-tags" aria-label={`${label}: selected answers`}>
          {selected.map((item, index) => (
            <li key={`${item}-${index}`}>
              <span>{item}</span>
              <button
                type="button"
                aria-label={`Remove ${item} from ${label}`}
                onClick={() => {
                  onChange(selected.filter((_, i) => i !== index).join("\n"));
                  setAnnouncement(`Removed ${item}.`);
                  inputRef.current?.focus();
                }}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="preset-entry">
        <input
          ref={inputRef}
          id={inputId}
          aria-label={label}
          aria-describedby={`${generatedId}-help`}
          value={query}
          autoComplete="off"
          placeholder="Describe what you have in mind…"
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setLimit(4);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && query.trim()) {
              event.preventDefault();
              add(query);
            }
            if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
            }
          }}
        />
        <button
          type="button"
          className="preset-add"
          disabled={!query.trim()}
          onClick={() => add(query)}
        >
          {preset.multiple === false && value ? "Replace" : "Add"}
        </button>
      </div>
      <div className="preset-tools">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${generatedId}-suggestions`}
          onClick={() => {
            setOpen(!open);
            setLimit(4);
          }}
        >
          {open ? "Hide Suggestions" : "Show Suggestions"}
        </button>
        {value && (
          <button
            type="button"
            aria-expanded={editing}
            aria-controls={`${generatedId}-edit`}
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Done Editing" : "Edit Full Answer"}
          </button>
        )}
      </div>
      <p className="preset-help" id={`${generatedId}-help`}>
        {preset.help}{" "}
        {query.trim() &&
          "Press Add or Enter to save your text, or choose a suggestion."}
      </p>
      {open && (
        <div
          id={`${generatedId}-suggestions`}
          className="preset-suggestions"
          role="group"
          aria-label={`${label}: suggestions`}
        >
          <div className="preset-options">
            {matches.slice(0, limit).map((option) => (
              <button type="button" key={option} onClick={() => add(option)}>
                {option}
              </button>
            ))}
          </div>
          <p className="preset-result" role="status">
            {matches.length
              ? query.trim()
                ? `Possible matches · ${Math.min(limit, matches.length)} of ${matches.length}. Choose what fits, or add your own words.`
                : `${Math.min(limit, matches.length)} of ${matches.length} suggestions. You can type a phrase, not just an option name.`
              : "No close match in the built-in list. Add your own words or try another phrase."}
          </p>
          {matches.length > limit && (
            <button
              type="button"
              className="preset-more"
              onClick={() => setLimit(limit + 4)}
            >
              Show More
            </button>
          )}
        </div>
      )}
      {editing && (
        <textarea
          id={`${generatedId}-edit`}
          aria-label={`Edit full answer: ${label}`}
          rows={3}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      <span className="sr-only" role="status">
        {announcement}
      </span>
    </div>
  );
}
