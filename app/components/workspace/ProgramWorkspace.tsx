"use client";
import { useEffect, useRef, useState } from "react";
import { Plus, ArrowLeft } from "lucide-react";
import {
  KEY,
  DELETED_KEY,
  deleteProgram,
  enterPhase,
  steps,
  loadPrograms,
  savePrograms,
  createProgram,
  encodePrograms,
  decodePrograms,
  restoreCopies,
  focusStatement,
  missingLinks,
  type Program,
  type Phase,
} from "@/lib/workspace/model";
import { downloadFile } from "@/lib/workspace/reports";
import {
  reportBody,
  reportStyles,
  printReportPdf,
} from "@/lib/workspace/report-layout";
import { DeleteProgramDialog } from "./DeleteProgramDialog";
import { PhaseStepDefinitions } from "../PhaseStepDefinitions";
import { TextField, ChoiceField } from "./Fields";
import {
  FocusFields,
  Inventory,
  EvidenceLibrary,
  Summary,
  type Edit,
} from "./Planning";
import { Design } from "./Design";
import { Management } from "./Management";
import { Evaluation } from "./Evaluation";
const phaseLabels = {
  plan: "Plan a Program",
  implement: "Implement a Program",
  evaluate: "Evaluate a Program",
};
const reportNames = {
  plan: "Planning Report",
  implement: "Implementation Report",
  evaluate: "Evaluation Report",
};
const firstStep = { plan: 1, implement: 5, evaluate: 7 };
export function ProgramWorkspace({
  phase,
  onPhase,
  onCount,
}: {
  phase: Phase;
  onPhase: (phase: Phase) => void;
  onCount?: (count: number) => void;
}) {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [step, setStep] = useState<number>(firstStep[phase]);
  const [launch, setLaunch] = useState(false);
  const [name, setName] = useState("");
  const [existing, setExisting] = useState("");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [blocked, setBlocked] = useState(false);
  const [saved, setSaved] = useState("");
  const [report, setReport] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Program | null>(null);
  const [deleteError, setDeleteError] = useState("");
  const [pendingPhase, setPendingPhase] = useState<Phase | null>(null);
  const [restoreKey, setRestoreKey] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const [recoveries, setRecoveries] = useState<
    { time: number; data: string }[]
  >([]);
  useEffect(() => {
    try {
      setPrograms(loadPrograms(localStorage));
    } catch (e) {
      setError((e as Error).message);
      setBlocked(true);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || blocked) return;
    try {
      setWarning(savePrograms(localStorage, programs));
      setSaved("Saved on this device");
    } catch (e) {
      setSaved("Not saved");
      setError(
        "Storage is unavailable or full. Keep this page open and download a backup before closing.",
      );
    }
  }, [programs, ready, blocked]);
  useEffect(() => {
    const changed = (e: StorageEvent) => {
      if (e.key === KEY || e.key === DELETED_KEY) {
        setBlocked(true);
        setError(
          "Another tab changed this workspace. Saving is paused. Download this tab’s backup, then reload to open the other tab’s saved version.",
        );
      }
    };
    const closing = (e: BeforeUnloadEvent) => {
      if (blocked || saved === "Not saved") {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("storage", changed);
    window.addEventListener("beforeunload", closing);
    return () => {
      window.removeEventListener("storage", changed);
      window.removeEventListener("beforeunload", closing);
    };
  }, [blocked, saved]);
  useEffect(() => {
    setActive(null);
    setStep(firstStep[phase]);
    setReport(false);
    setLaunch(false);
    setExisting("");
    setDeleteTarget(null);
  }, [phase]);
  useEffect(() => {
    if (pendingPhase === phase) {
      setActive(existing);
      setStep(firstStep[phase]);
      setPendingPhase(null);
    }
  }, [phase, pendingPhase, existing]);
  useEffect(() => {
    heading.current?.focus();
  }, [step, active, report]);
  useEffect(() => {
    if (ready) onCount?.(programs.length);
  }, [ready, programs.length, onCount]);
  const p = programs.find((p) => p.id === active);
  const phaseSteps = steps.filter((s) => s.phase === phase);
  const cfg = steps.find((s) => s.id === step);
  const edit: Edit = (fn) => {
    if (blocked) return;
    setPrograms((prev) =>
      prev.map((p) => {
        if (p.id !== active) return p;
        const next = structuredClone(p);
        next.completed = next.completed.filter((n) => n !== step);
        fn(next);
        next.updated = new Date().toISOString();
        return next;
      }),
    );
  };
  const open = (id: string) => {
    setPrograms((prev) =>
      prev.map((p) => (p.id === id ? enterPhase(p, phase) : p)),
    );
    setActive(id);
    setStep(firstStep[phase]);
    setLaunch(false);
    setReport(false);
  };
  const start = () => {
    if (existing) {
      open(existing);
      return;
    }
    if (!name.trim()) return;
    const newProgram = createProgram(name, phase);
    setPrograms((prev) => [newProgram, ...prev]);
    setActive(newProgram.id);
    setStep(firstStep[phase]);
    setLaunch(false);
    setName("");
  };
  const backup = () =>
    downloadFile(
      "pie-playbook-backup.json",
      encodePrograms(programs),
      "application/json",
    );
  const loadRecovery = () => {
    try {
      const raw = localStorage.getItem(KEY + ":recovery");
      const list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) throw Error();
      setRecoveries(list);
    } catch {
      setError(
        "Recovery copies could not be read. Existing data has not changed.",
      );
    }
  };
  const transfer = (next: Phase) => {
    setPrograms((previous) =>
      previous.map((item) =>
        item.id === p!.id ? enterPhase(item, next) : item,
      ),
    );
    setExisting(p!.id);
    setPendingPhase(next);
    onPhase(next);
  };
  const requestDelete = (program: Program) => {
    setDeleteError("");
    setDeleteTarget(program);
  };
  const confirmDelete = () => {
    if (!deleteTarget || blocked) return;
    try {
      const result = deleteProgram(localStorage, programs, deleteTarget.id);
      setPrograms(result.programs);
      if (active === deleteTarget.id) setActive(null);
      if (existing === deleteTarget.id) setExisting("");
      setRecoveries([]);
      setDeleteTarget(null);
      setWarning(result.warning);
      setTimeout(() => heading.current?.focus(), 0);
    } catch (error) {
      setDeleteError((error as Error).message);
    }
  };
  const context = p ? focusStatement(p) : "";
  const links = p ? missingLinks(p) : [];
  if (!ready) return <p role="status">Opening your programs…</p>;
  return (
    <div className={`pw-root pw-${phase}`}>
      {error && (
        <div className="pw-warning" role="alert">
          {error}
          {!blocked && (
            <button
              type="button"
              className="text-button"
              onClick={() => setError("")}
            >
              Dismiss
            </button>
          )}
        </div>
      )}
      {warning && <p role="status">{warning}</p>}
      {deleteTarget && (
        <DeleteProgramDialog
          name={deleteTarget.name}
          error={deleteError}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={confirmDelete}
        />
      )}
      {!p ? (
        <>
          <div className="page-heading plan-program-heading">
            <div>
              <h1 ref={heading} tabIndex={-1}>
                {phaseLabels[phase]}
              </h1>
              <p>
                {phase === "plan"
                  ? "Build a focused health promotion plan."
                  : phase === "implement"
                    ? "Put your health promotion plan into action."
                    : "Review your program’s delivery and results."}
              </p>
              <button
                type="button"
                className={`btn primary create-program-button ${phase === "implement" ? "implementation-button" : phase === "evaluate" ? "evaluation-button" : ""}`}
                disabled={blocked}
                onClick={() => {
                  setLaunch(true);
                  setExisting("");
                }}
              >
                <Plus size={18} />
                {phase === "plan"
                  ? "Create a Program"
                  : phase === "implement"
                    ? "Add a Program"
                    : "Add an Implemented Program"}
              </button>
            </div>
          </div>
          {launch && (
            <section className="pw-launch panel">
              <h2>
                {phase === "plan" ? "Create a program" : "Choose a program"}
              </h2>
              {phase !== "plan" && (
                <ChoiceField
                  label="Use an existing program"
                  value={existing}
                  onChange={setExisting}
                  choices={programs
                    .filter((p) => p.notes.archived !== "yes")
                    .map((p) => ({
                      value: p.id,
                      label: p.name,
                    }))}
                />
              )}
              <p className="muted">
                {phase === "plan"
                  ? "Choose a name to start."
                  : "Or start here with a program developed elsewhere. Earlier steps are not required."}
              </p>
              {!existing && (
                <TextField
                  label="Program name"
                  value={name}
                  onChange={setName}
                />
              )}
              <div className="pw-actions">
                <button
                  type="button"
                  className="btn primary"
                  disabled={!existing && !name.trim()}
                  onClick={start}
                >
                  {existing ? "Open Program" : "Start Program"}
                </button>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setLaunch(false)}
                >
                  Cancel
                </button>
              </div>
            </section>
          )}
          <PhaseStepDefinitions phase={phase} />
          {programs.some((item) => item.notes.archived === "yes") && (
            <details className="pw-section">
              <summary>Archived programs</summary>
              {programs
                .filter((item) => item.notes.archived === "yes")
                .map((item) => (
                  <div key={item.id}>
                    <span>{item.name}</span>
                    <button
                      type="button"
                      className="text-button"
                      disabled={blocked}
                      onClick={() =>
                        setPrograms((all) =>
                          all.map((saved) =>
                            saved.id === item.id
                              ? {
                                  ...saved,
                                  notes: { ...saved.notes, archived: "" },
                                }
                              : saved,
                          ),
                        )
                      }
                    >
                      Restore {item.name}
                    </button>
                    <button
                      type="button"
                      className="text-button pw-delete"
                      disabled={blocked || saved === "Not saved"}
                      onClick={() => requestDelete(item)}
                    >
                      Delete Program
                    </button>
                  </div>
                ))}
            </details>
          )}

          <section className="pw-section">
            <h2>My programs</h2>
            {!programs.filter(
              (p) => p.phases.includes(phase) && p.notes.archived !== "yes",
            ).length ? (
              <p className="muted">
                Programs you work on in this phase will appear here.
              </p>
            ) : (
              <div className="pw-program-grid">
                {programs
                  .filter(
                    (p) =>
                      p.phases.includes(phase) && p.notes.archived !== "yes",
                  )
                  .map((p) => (
                    <article key={p.id} className="pw-program-card">
                      <h3>{p.name}</h3>
                      <p>
                        {[
                          p.focus.issue.replace(/\n/g, ", "),
                          p.focus.population.replace(/\n/g, ", "),
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      <p className="muted">
                        {
                          phaseSteps.filter((s) => p.completed.includes(s.id))
                            .length
                        }{" "}
                        out of {phaseSteps.length} steps complete
                      </p>
                      <button
                        type="button"
                        className="btn secondary"
                        onClick={() => open(p.id)}
                      >
                        Open Program
                      </button>
                      <button
                        type="button"
                        className="text-button pw-archive"
                        disabled={blocked}
                        onClick={() =>
                          setPrograms((all) =>
                            all.map((item) =>
                              item.id === p.id
                                ? {
                                    ...item,
                                    notes: { ...item.notes, archived: "yes" },
                                  }
                                : item,
                            ),
                          )
                        }
                      >
                        Archive Program
                      </button>
                      <button
                        type="button"
                        className="text-button pw-delete"
                        disabled={blocked || saved === "Not saved"}
                        onClick={() => requestDelete(p)}
                      >
                        Delete Program
                      </button>
                    </article>
                  ))}
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          <div className="pw-workspace-head">
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setActive(null);
                setReport(false);
              }}
            >
              <ArrowLeft size={16} /> My programs
            </button>
            <span role="status">{blocked ? "Saving paused" : saved}</span>
          </div>
          <TextField
            label="Program name"
            value={p.name}
            onChange={(v) =>
              edit((x) => {
                x.name = v;
              })
            }
          />
          <nav
            aria-label={`${phaseLabels[phase]} steps`}
            className="pw-step-nav"
          >
            {phaseSteps.map((s) => (
              <button
                type="button"
                key={s.id}
                aria-current={!report && step === s.id ? "step" : undefined}
                className={!report && step === s.id ? "selected" : ""}
                onClick={() => {
                  setStep(s.id);
                  setReport(false);
                }}
              >
                {s.id}. {s.title}
              </button>
            ))}
            <button
              type="button"
              aria-current={report ? "page" : undefined}
              onClick={() => setReport(true)}
            >
              {reportNames[phase]}
            </button>
          </nav>
          {links.length > 0 && (
            <details className="pw-warning">
              <summary>
                {links.length} linked{" "}
                {links.length === 1 ? "item needs" : "items need"} review
              </summary>
              <ul>
                {links.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
              <p>
                Records have been preserved. Choose a replacement or clear the
                unavailable reference.
              </p>
            </details>
          )}
          {report ? (
            <section className="pw-section">
              <h1 ref={heading} tabIndex={-1}>
                {reportNames[phase]}
              </h1>
              <div className="pw-actions">
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => {
                    try {
                      printReportPdf(p, phase);
                    } catch (error) {
                      setError((error as Error).message);
                    }
                  }}
                >
                  Download Report (PDF)
                </button>
              </div>
              <p className="muted">
                In the print window, choose Save as PDF. The report uses your
                saved entries.
              </p>
              <style>{reportStyles}</style>
              <div dangerouslySetInnerHTML={{ __html: reportBody(p, phase) }} />
            </section>
          ) : (
            <>
              <section className="pw-step panel">
                <p className="pw-step-label">
                  {phase === "plan"
                    ? "Plan"
                    : phase === "implement"
                      ? "Implement"
                      : "Evaluate"}{" "}
                  · Step {step}
                </p>
                <h1 ref={heading} tabIndex={-1}>
                  {cfg?.title}
                </h1>
                {context && <p className="pw-context">{context}</p>}
                {phase !== "plan" && (
                  <details className="pw-section">
                    <summary>
                      {context
                        ? "Edit shared program context"
                        : "Add program context (earlier planning steps are not required)"}
                    </summary>
                    <FocusFields p={p} edit={edit} />
                  </details>
                )}
                {step !== 2 && (
                  <details className="pw-evidence-drawer">
                    <summary>
                      Evidence library · {p.evidence.length} sources
                    </summary>
                    <EvidenceLibrary p={p} edit={edit} />
                  </details>
                )}
                <fieldset disabled={blocked} className="pw-editor">
                  {step === 1 && (
                    <>
                      <FocusFields p={p} edit={edit} />
                      <Summary title="Program focus" text={context} />
                    </>
                  )}
                  {step === 2 && <EvidenceLibrary p={p} edit={edit} />}
                  {step === 3 && (
                    <Inventory p={p} kind="resources" edit={edit} />
                  )}
                  {step === 4 && (
                    <Inventory p={p} kind="barriers" edit={edit} />
                  )}
                  {step === 5 && <Design p={p} edit={edit} />}
                  {step === 6 && <Management p={p} edit={edit} />}
                  {step === 7 && <Evaluation p={p} edit={edit} />}
                </fieldset>
                <details className="pw-section">
                  <summary>Additional {phase} notes</summary>
                  <TextField
                    label="Notes"
                    value={p.notes[phase] || ""}
                    multiline
                    onChange={(v) =>
                      edit((x) => {
                        x.notes[phase] = v;
                      })
                    }
                  />
                  {p.notes.previousConstructs && (
                    <p>
                      Previous theory selections: {p.notes.previousConstructs}
                    </p>
                  )}
                </details>
                <div className="pw-actions">
                  <button
                    type="button"
                    className="btn primary"
                    disabled={blocked}
                    onClick={() => {
                      edit((x) => {
                        if (!x.completed.includes(step)) x.completed.push(step);
                      });
                      const next = phaseSteps.find((s) => s.id === step + 1);
                      if (next) setStep(next.id);
                      else setReport(true);
                    }}
                  >
                    {step === phaseSteps.at(-1)?.id
                      ? `Finish ${phase === "plan" ? "Planning" : phase === "implement" ? "Implementation" : "Evaluation"} & View Report`
                      : "Mark Step Complete & Continue"}
                  </button>
                  <button
                    type="button"
                    className="btn secondary"
                    onClick={() => setActive(null)}
                  >
                    Save & Return to My Programs
                  </button>
                </div>
                <p className="muted">
                  Partial entries save automatically. Completing a step records
                  your progress, not approval of program quality.
                </p>
              </section>
            </>
          )}
          {p.legacy && !report && (
            <details className="pw-section">
              <summary>
                Previous program notes — original nine-step record
              </summary>
              <p>
                All original answers and manual summaries are preserved here.
                New selections do not imply that old resources or findings were
                verified.
              </p>
              {p.legacy.stages.map((s, i) => (
                <section key={i}>
                  <h3>Original section {i + 1}</h3>
                  <dl>
                    {Object.entries(s.fields)
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <div key={k}>
                          <dt>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                  </dl>
                  {s.rows.map((r, j) => (
                    <pre key={j}>{JSON.stringify(r, null, 2)}</pre>
                  ))}
                  {s.output && <p className="pw-preserved">{s.output}</p>}
                </section>
              ))}
              <button
                type="button"
                className="btn secondary"
                onClick={() =>
                  downloadFile(
                    "original-program.json",
                    JSON.stringify(p.legacy, null, 2),
                    "application/json",
                  )
                }
              >
                Download Original Record
              </button>
            </details>
          )}
        </>
      )}
      {!report && (
        <details className="pw-backups">
          <summary>Backups and recovery</summary>
          <div className="pw-actions">
            <button type="button" className="btn secondary" onClick={backup}>
              Download Workspace Backup
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => file.current?.click()}
            >
              Restore Backup as Copies
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={loadRecovery}
            >
              Show Recovery Copies
            </button>
          </div>
          <input
            key={restoreKey}
            type="file"
            accept=".json,application/json"
            hidden
            ref={file}
            aria-label="Restore program backup"
            onChange={async (e) => {
              const selected = e.target.files?.[0];
              if (!selected) return;
              try {
                if (selected.size > 10 * 1024 * 1024)
                  throw Error("Choose a backup under 10 MB.");
                const incoming = decodePrograms(await selected.text());
                if (blocked)
                  throw Error(
                    "Saving is paused. Download a backup of this workspace, then reload before restoring.",
                  );
                setPrograms((prev) => restoreCopies(prev, incoming));
                setWarning(
                  "Backup restored as new program copies. Existing programs were preserved.",
                );
              } catch (e) {
                setError((e as Error).message);
              } finally {
                setRestoreKey((k) => k + 1);
              }
            }}
          />
          {recoveries.map((r, i) => (
            <button
              type="button"
              className="btn secondary"
              key={i}
              onClick={() => {
                try {
                  const incoming = decodePrograms(
                    JSON.stringify({
                      format: "pie-playbook",
                      version: 2,
                      programs: JSON.parse(r.data),
                    }),
                  );
                  if (blocked)
                    throw Error("Saving is paused; reload before restoring.");
                  setPrograms((prev) => restoreCopies(prev, incoming));
                } catch (e) {
                  setError((e as Error).message);
                }
              }}
            >
              Restore copy from {new Date(r.time).toLocaleString()}
            </button>
          ))}
          <p className="muted">
            Backups keep an editable copy outside this browser. Restore adds
            copies and never replaces existing programs.
          </p>
        </details>
      )}
    </div>
  );
}
