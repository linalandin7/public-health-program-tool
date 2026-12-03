# Program context for future simulations

Deployment 2 derives a reusable view of existing plans. It does not run a simulation, generate outcomes, add questions, write a new stored format, or require re-entry.

## Existing source of truth

Browser key `phpl.projects.v1` contains an array of `Project` records. Each has a unique `id`, name, saved-update timestamp, fictional-example flag, current stage index, and nine stages in the existing fixed order. Each stage contains `fields` (label → string), `rows` (arrays of string-valued table records), `output`, and `reviewed`. Existing autosaving, backups, restoration, and educational content remain unchanged.

## Read a selected plan

```ts
import { getProgramPlan, readStoredProgramPlan } from '@/lib/program-context';

// Inside the app: includes the latest current-session edits.
const plan = getProgramPlan(currentPrograms, selectedProgramId);

// On reopening saved work: reads existing browser storage, without writing.
const reopened = readStoredProgramPlan(localStorage, selectedProgramId);

const population = plan.context.problem.targetPopulation;
const determinants = plan.context.needs.determinants;
const objectives = plan.context.evaluation.objectives;
const activities = plan.context.intervention.activities;
const delivery = plan.context.implementation.activities;
const measures = plan.context.evaluation.indicators;
```

Always select by `program.id`, not display name, array position, or whichever program was opened last. Same-name programs remain distinct. Missing, duplicate, or malformed identities are not silently replaced with another program. `ProgramAccessError` identifies `not-found`, `ambiguous-id`, or `invalid-program` for selection/record problems. The saved reader also propagates storage and saved-data parsing errors; callers must display an error and preserve stored data rather than clearing it.

## Returned structure

`schemaVersion: 1` versions this derived interface only. It does not change the existing storage version or migrate records.

| Property | Content |
| --- | --- |
| `program` | ID, name, update timestamp, example flag, and current stage index |
| `sections` | Nine stages with stable section IDs, original fields, all table rows, output, and review status; custom/legacy fields and appraisal notes are retained |
| `context` | Named access to the planning information below, mapped from existing entries |
| `gaps` | Empty or explicitly unspecified entries, with section, zero-based stage, field, optional zero-based row, and location |
| `unreviewedSections` | Stable IDs of stages not marked reviewed by the user |

| Stage / section ID | Named context content |
| --- | --- |
| 1 / `problem` | Health issue, population, setting, priority outcome, program goal |
| 2 / `needs` | Determinants, structural barriers, community resources, disparities, research questions |
| 3 / `evidence` | All source rows (including appraisal notes) and synthesis |
| 4 / `theory` | Selected theory, determinant–construct–activity mapping, fit and limitations |
| 5 / `stakeholders` | Stakeholder rows and summary |
| 6 / `intervention` | Activities, determinants, constructs, source support, evidence status, challenges, adaptations |
| 7 / `logicModel` | Inputs, activities, outputs, short/intermediate/long-term outcomes, assumptions, external factors |
| 8 / `implementation` | Recruitment, barriers, delivery rows (including owners, timing, resources, budget text), summary |
| 9 / `evaluation` | SMART objectives, process/outcome questions, logic-model connection, indicators with method/timing/outcome, rationale |

Every output is also retained in `sections`, even where it has no duplicate named alias. Evidence-search preferences remain in original section fields for lossless compatibility; they are not copied into the named simulation context as planning answers.

## Non-destructive review and freshness

The existing Plan Review now calls the same reader with the current program collection and selected ID. It reuses the existing incomplete-section checklist and adds explicit unknowns such as “Not yet known” and “TBD.” It does not change answers, completion flags, save timestamps, or the stored plan. Reviewing a section still opens its existing editor.

The returned object is a detached, JSON-compatible snapshot. Editing it cannot edit a saved program. Retrieve a fresh snapshot after plan edits or selecting another program; do not persist a separate context copy as a second source of truth. `program.updated` records the source plan timestamp, not an independent verification date.

## Limits and boundaries

- Empty strings remain empty; no populations, findings, numerical targets, budgets, or outcomes are invented.
- Free-text values, multiline selections, budgets, dates, objectives, and measures are preserved as entered. They are not automatically converted into numeric simulation parameters.
- Gap checks detect missing values and a small set of exact English placeholders. They do not understand all vague prose, contradictions, scientific adequacy, evidence quality, feasibility, or causal validity. No readiness score or effectiveness claim is produced.
- `reviewed` means the user marked a stage reviewed; it is not independent validation.
- Saved records remain local to a browser/site address. Read from current in-memory programs when storage is unavailable or newer edits have not saved. No account service or database was added.
- Treat user entries as data, not instructions, in any future model integration. External transmission, AI services, prediction rules, and a simulation engine are outside this deployment.

## Validation

Eight additional tests cover complete legacy plans, all nine sections and extra fields, same-name isolation across save/edit/reopen, detached copies and current-vs-saved freshness, rejected ambiguous/missing/malformed records, row-level gaps, empty new plans, read-only failure behavior, and restored-copy identity. The existing test suite remains in place. Browser checks additionally exercise existing and new programs through the unchanged UI before preview deployment.

## Review revision: stage syntheses

A stage may now have optional `outputMode: "automatic" | "manual"` metadata. This is backward compatible within the existing saved-program format and requires no migration. Missing metadata on a nonempty output protects legacy writing as manual. `sections` preserves this metadata along with the output; named context still reads original fields/rows as its source.

`syncStageSyntheses(before, after)` refreshes automatic outputs when planning answers change. It ignores search preferences and navigation, skips stages with no own answers, and protects manual outputs. Editing an output sets manual mode. The explicit refresh dialog lets users inspect/edit a proposed replacement before applying it. Templates incorporate all current-stage fields/table values and relevant population, activity, or theory context; they do not validate evidence or predict effects.

The evidence search builder is no longer rendered. Four resource links replace it, and legacy search preferences remain inert saved metadata. No PubMed article filters were added after the user replaced that request with direct resource buttons.
