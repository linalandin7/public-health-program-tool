"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Plus,
  Check,
  ChevronRight,
  BookOpen,
  FlaskConical,
  LayoutDashboard,
  Download,
  Sparkles,
  Users,
  Target,
  Layers,
  Leaf,
  Trash2,
  X,
  CheckCircle2,
  Compass,
  MessageCircle,
  Copy,
} from "lucide-react";
import {
  Project,
  Row,
  STORAGE_KEY,
  stages,
  theories,
  newProject,
  missing,
  exportMarkdown,
  parseProjects,
  draft,
  consistency,
} from "@/lib/model";
import { exampleProject } from "@/lib/example";
import { getPreset } from "@/lib/presets";
import { PresetField } from "@/app/components/PresetField";
import { EvidenceAppraisal } from "@/app/components/EvidenceAppraisal";
import { EvidenceFinder } from "@/app/components/EvidenceFinder";
import { BackupAndRestore } from "@/app/components/BackupAndRestore";
import { restorePrograms, writePrograms } from "@/lib/program-backup";
import { downloadPlan } from "@/lib/plan-download";
import { PlanReview } from "@/app/components/PlanReview";
import { ProgramConnections } from "@/app/components/ProgramConnections";
import { markDependentStagesForReview } from "@/lib/program-connections";
import { TheoryPractice } from "@/app/components/TheoryPractice";
const icons = [
  Target,
  Compass,
  BookOpen,
  Layers,
  Users,
  Leaf,
  Layers,
  CheckCircle2,
  Target,
];
const evidenceOptions = [
  "Requires further investigation",
  "Theory-informed proposal",
  "Supported by supplied evidence — explain source and limitations",
];
export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [view, setView] = useState<"programs" | "guide" | "practice">(
    "programs",
  );
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [notice, setNotice] = useState("");
  const [storageError, setStorageError] = useState("");
  const [blocked, setBlocked] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<ReturnType<typeof draft> | null>(
    null,
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [saveStatus, setSaveStatus] = useState("Opening saved work…");
  const [assistantTab, setAssistantTab] = useState<"draft" | "connections">(
    "draft",
  );
  const [reflection, setReflection] = useState(false);
  const focusRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProjects(parseProjects(raw));
    } catch {
      setBlocked(true);
      setStorageError(
        "Saved projects could not be read. Existing browser data has been preserved. Export any open work before resetting.",
      );
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || blocked) return;
    try {
      const result = writePrograms(localStorage, STORAGE_KEY, projects);
      setSaveStatus("Saved On This Device");
      setStorageError(result.recoveryWarning);
    } catch {
      setSaveStatus("Not Saved On This Device");
      setStorageError(
        "Browser storage is unavailable or full. Your current edits remain open; export your plan before closing.",
      );
    }
  }, [projects, ready, blocked]);
  useEffect(() => {
    const otherTabChanged = (event: StorageEvent) => {
      if (
        event.storageArea === localStorage &&
        event.key === STORAGE_KEY &&
        event.newValue !== JSON.stringify(projects)
      ) {
        setBlocked(true);
        setStorageError(
          "Another tab changed this workspace. Saving is paused. Download this tab’s backup before reopening saved work, or restore a backup as new copies.",
        );
      }
    };
    const warnBeforeClosing = (event: BeforeUnloadEvent) => {
      if (blocked || saveStatus.startsWith("Not Saved")) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("storage", otherTabChanged);
    window.addEventListener("beforeunload", warnBeforeClosing);
    return () => {
      window.removeEventListener("storage", otherTabChanged);
      window.removeEventListener("beforeunload", warnBeforeClosing);
    };
  }, [projects, blocked, saveStatus]);
  const p = projects.find((x) => x.id === active);
  const index = p?.stage || 0;
  const cfg = stages[index];
  const section = p?.stages[index];
  useEffect(() => {
    if (!creating && !suggestion && !deleteId) return;
    const previous = document.activeElement as HTMLElement | null;
    const dialog = document.querySelector<HTMLElement>(
      '[role="dialog"],[role="alertdialog"]',
    );
    const keydown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCreating(false);
        setSuggestion(null);
        setDeleteId(null);
      }
      if (e.key === "Tab" && dialog) {
        const items = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            "button:not(:disabled),input,textarea,select",
          ),
        );
        const first = items[0],
          last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      previous?.focus();
    };
  }, [creating, !!suggestion, !!deleteId]);
  useEffect(() => {
    setSuggestion(null);
    setErrors([]);
    setReflection(false);
  }, [active, index]);
  function update(fn: (p: Project) => Project) {
    setProjects((prev) =>
      prev.map((x) =>
        x.id === active
          ? {
              ...markDependentStagesForReview(x, fn(structuredClone(x))),
              updated: new Date().toISOString(),
            }
          : x,
      ),
    );
  }
  function field(k: string, v: string) {
    update((x) => {
      x.stages[index].fields[k] = v;
      x.stages[index].reviewed = false;
      return x;
    });
  }
  function rows(r: Row[]) {
    update((x) => {
      x.stages[index].rows = r;
      x.stages[index].reviewed = false;
      return x;
    });
  }
  function go(i: number) {
    update((x) => ({ ...x, stage: i }));
    setTimeout(() => focusRef.current?.focus(), 0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function create() {
    if (!name.trim()) return;
    const x = newProject(name);
    setProjects((a) => [x, ...a]);
    setActive(x.id);
    setCreating(false);
    setName("");
  }
  function openExample() {
    const x = exampleProject();
    setProjects((a) => [x, ...a]);
    setActive(x.id);
    setView("programs");
  }
  function download(project: Project) {
    downloadPlan(project);
    setNotice(
      "Readable plan downloaded. Keep a restore backup too if you want to continue editing later.",
    );
  }
  function complete() {
    if (!p || !section) return;
    const m = missing(section, index);
    setErrors(m);
    if (m.length) return;
    update((x) => {
      x.stages[index].reviewed = true;
      if (index < 8) x.stage++;
      return x;
    });
    setNotice(
      index === 8
        ? "All set. Review connections across your plan, then export it."
        : "Section marked complete. You can return and revise it anytime.",
    );
  }
  const count = p?.stages.filter((s) => s.reviewed).length || 0;
  const totalComplete = projects.filter((x) =>
    x.stages.every((s) => s.reviewed),
  ).length;
  if (!ready)
    return (
      <div className="loading">
        <FlaskConical size={36} />
        <p>Opening your program lab…</p>
      </div>
    );
  return (
    <div className="app-shell">
      <aside className={`sidebar ${p ? "workspace-sidebar" : ""}`}>
        <button
          className="brand"
          onClick={() => {
            setActive(null);
            setView("programs");
          }}
          aria-label="Public Health Program Lab home"
        >
          <span className="brand-mark">
            <FlaskConical size={25} />
          </span>
          <span>
            Public Health<span className="brand-sub">Program Lab</span>
          </span>
        </button>
        <div className="sidebar-label">YOUR WORKSPACE</div>
        <button
          className={`nav-item ${!p && view === "programs" ? "selected" : ""}`}
          onClick={() => {
            setActive(null);
            setView("programs");
          }}
        >
          <LayoutDashboard size={18} />
          My programs<span className="nav-count">{projects.length}</span>
        </button>
        <button
          className={`nav-item ${!p && view === "guide" ? "selected" : ""}`}
          onClick={() => {
            setActive(null);
            setView("guide");
          }}
        >
          <BookOpen size={18} />
          Planning guide
        </button>
        <button
          className={`nav-item ${!p && view === "practice" ? "selected" : ""}`}
          onClick={() => {
            setActive(null);
            setView("practice");
          }}
        >
          <Compass size={18} />
          Practice A Case
        </button>
        {p ? (
          <>
            <div className="sidebar-label planning-label">PROGRAM PLANNING</div>
            <nav className="stages-nav" aria-label="Planning stages">
              {stages.map((s, i) => (
                <button
                  className={`stage-nav ${index === i ? "current" : ""}`}
                  key={s.title}
                  onClick={() => go(i)}
                  aria-current={index === i ? "step" : undefined}
                >
                  <span
                    className={`stage-number ${p.stages[i].reviewed ? "done" : ""}`}
                  >
                    {p.stages[i].reviewed ? <Check size={13} /> : i + 1}
                  </span>
                  <span>{s.short}</span>
                </button>
              ))}
            </nav>
            <div className="sidebar-progress">
              <div>
                <strong>{count} of 9 complete</strong>
                <span>{Math.round((count / 9) * 100)}%</span>
              </div>
              <progress value={count} max={9} />
            </div>
          </>
        ) : (
          <div className="sidebar-note">
            <span className="eyebrow">BUILT FOR LEARNING</span>
            <h3>
              Big ideas.
              <br />
              Meaningful change.
            </h3>
            <p>
              A thoughtful plan is the first step toward a healthier community.
            </p>
            <div className="plant-art" aria-hidden="true">
              <Leaf size={72} strokeWidth={1} />
              <span />
            </div>
          </div>
        )}
        <div className="sidebar-footer">
          <span className="avatar">S</span>
          <div>
            Student workspace<small>Local prototype · No account needed</small>
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace
            <ChevronRight size={14} />
            <strong>
              {p
                ? p.name
                : view === "guide"
                  ? "Planning guide"
                  : view === "practice"
                    ? "Case practice"
                    : "My programs"}
            </strong>
          </div>
          <div className="mode-pill">
            <span />
            Demonstration mode
          </div>
        </header>
        {storageError && (
          <div className="storage-alert" role="alert">
            {storageError}
          </div>
        )}
        {view !== "practice" && (
          <BackupAndRestore
            programs={projects}
            activeProgram={p}
            status={
              blocked
                ? "Saving Paused — Existing Browser Data Preserved"
                : saveStatus
            }
            blocked={blocked}
            onRestore={(restored) => {
              restorePrograms(localStorage, STORAGE_KEY, restored);
              setProjects(restored);
              setBlocked(false);
              setStorageError("");
            }}
          />
        )}
        {notice && (
          <div className="toast" role="status">
            {notice}
            <button
              aria-label="Dismiss notification"
              onClick={() => setNotice("")}
            >
              <X size={16} />
            </button>
          </div>
        )}
        {!p ? (
          <div className="dashboard">
            {view === "practice" ? (
              <TheoryPractice
                canCreateProgram={!blocked}
                onStartProgram={(project) => {
                  setProjects((current) => [project, ...current]);
                  setActive(project.id);
                  setView("programs");
                  setNotice(
                    "Created a new fictional case plan from your decisions. Review its assumptions and unresolved issues in the program builder.",
                  );
                }}
              />
            ) : view === "programs" ? (
              <>
                <div className="page-heading">
                  <div>
                    <div className="eyebrow">IDEAS INTO IMPACT</div>
                    <h1>
                      Your next step toward
                      <br className="desktop-break" /> a healthier community.
                    </h1>
                    <p>
                      From public health problems to evidence-informed
                      interventions.
                    </p>
                  </div>
                  <button
                    className="btn primary"
                    onClick={() => setCreating(true)}
                    disabled={blocked}
                  >
                    <Plus size={18} />
                    Create New Program
                  </button>
                </div>
                <section className="welcome-card">
                  <div className="welcome-copy">
                    <span className="pill light">
                      <Compass size={14} />
                      YOUR PROGRAM STARTS HERE
                    </span>
                    <h2>
                      A clear path from
                      <br />
                      problem to program.
                    </h2>
                    <p>
                      Explore the evidence. Connect the theory.
                      <br />
                      Design a program with purpose.
                    </p>
                    <button
                      className="text-button"
                      onClick={() => setView("guide")}
                    >
                      Explore the planning process <ArrowRight size={17} />
                    </button>
                  </div>
                  <div className="path-art" aria-hidden="true">
                    <div className="art-grid" />
                    <div className="orbit orbit-one" />
                    <div className="orbit orbit-two" />
                    <span className="art-node node-1">
                      <Target size={26} />
                    </span>
                    <span className="art-node node-2">
                      <BookOpen size={26} />
                    </span>
                    <span className="art-node node-3">
                      <Users size={26} />
                    </span>
                    <span className="art-node node-4">
                      <Leaf size={28} />
                    </span>
                    <span className="art-caption">
                      SMALL STEPS. LASTING IMPACT.
                    </span>
                  </div>
                </section>
                <div className="stats">
                  <div>
                    <span className="stat-icon blue">
                      <Layers size={20} />
                    </span>
                    <span>
                      <strong>{projects.length}</strong>
                      <small>Programs in your lab</small>
                    </span>
                  </div>
                  <div>
                    <span className="stat-icon green">
                      <CheckCircle2 size={20} />
                    </span>
                    <span>
                      <strong>{totalComplete}</strong>
                      <small>Completed plans</small>
                    </span>
                  </div>
                  <div>
                    <span className="stat-icon clay">
                      <Compass size={20} />
                    </span>
                    <span>
                      <strong>9</strong>
                      <small>Steps from idea to impact</small>
                    </span>
                  </div>
                </div>
                <section className="programs-section">
                  <div className="section-heading">
                    <h2>
                      My programs{" "}
                      <span className="count-badge">{projects.length}</span>
                    </h2>
                    <span className="muted">Saved on this device</span>
                  </div>
                  <div className="program-grid">
                    {projects.map((x) => {
                      const n = x.stages.filter((s) => s.reviewed).length;
                      return (
                        <article className="program-card" key={x.id}>
                          <div className="card-top">
                            <span
                              className={`pill ${n === 9 ? "green-pill" : "blue-pill"}`}
                            >
                              {x.example
                                ? "Fictional example"
                                : n === 9
                                  ? "Complete"
                                  : "In progress"}
                            </span>
                            <button
                              className="icon-button"
                              aria-label={`Delete ${x.name}`}
                              onClick={() => setDeleteId(x.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <button
                            className="program-open"
                            onClick={() => setActive(x.id)}
                          >
                            <h3>{x.name}</h3>
                            <p>
                              {x.stages[0].fields["Public health issue"] ||
                                "A new public health program"}
                              {x.stages[0].fields["Target population"]
                                ? ` · ${x.stages[0].fields["Target population"]}`
                                : ""}
                            </p>
                          </button>
                          <div className="progress-label">
                            <span>{n} of 9 stages complete</span>
                            <strong>{Math.round((n / 9) * 100)}%</strong>
                          </div>
                          <progress value={n} max={9} />
                          <div className="card-bottom">
                            <span>
                              Updated{" "}
                              {new Date(x.updated).toLocaleDateString(
                                undefined,
                                { month: "short", day: "numeric" },
                              )}
                            </span>
                            <button
                              className="text-button"
                              onClick={() => setActive(x.id)}
                            >
                              Open program <ArrowRight size={15} />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                    <button
                      className="new-card"
                      onClick={() => setCreating(true)}
                      disabled={blocked}
                    >
                      <span>
                        <Plus size={23} />
                      </span>
                      <strong>Start with a question.</strong>
                      <p>
                        Create a program and turn your
                        <br />
                        public health idea into a plan.
                      </p>
                      <span className="new-link">
                        Create new program <ArrowRight size={15} />
                      </span>
                    </button>
                  </div>
                </section>
                <section className="example-banner">
                  <div className="example-icon">
                    <Leaf size={31} />
                  </div>
                  <div>
                    <span className="eyebrow">LEARN BY EXAMPLE</span>
                    <h3>Meet Campus in Motion</h3>
                    <p>
                      Explore a complete physical activity program for
                      university students.
                      <br />
                      Fictional community, illustrative assumptions, all nine
                      stages.
                    </p>
                  </div>
                  <button
                    className="btn secondary"
                    onClick={openExample}
                    disabled={blocked}
                  >
                    Explore example <ArrowRight size={16} />
                  </button>
                </section>
                <section className="practice-entry">
                  <div>
                    <span className="eyebrow">LEARN BY DOING</span>
                    <h2>Build A Program From A Fictional Case</h2>
                    <p>
                      Work through a commuter-student physical activity case,
                      from community needs to intervention design and
                      evaluation.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => setView("practice")}
                  >
                    Try The Scenario
                  </button>
                </section>
                <ProcessOverview onSelect={() => setView("guide")} />
                <footer className="page-footer">
                  <FlaskConical size={16} />
                  Built for curious minds. Designed for healthier communities.
                  <span>Educational prototype · v0.1</span>
                </footer>
              </>
            ) : (
              <>
                <div className="eyebrow">THE PLANNING GUIDE</div>
                <h1>Nine stages. One connected plan.</h1>
                <p className="lead">
                  Planning is iterative. Revisit earlier decisions as evidence
                  and community perspectives develop.
                </p>
                <ProcessOverview onSelect={() => {}} />
                <div className="guide-grid">
                  {stages.map((s, i) => {
                    const Icon = icons[i];
                    return (
                      <article className="panel" key={s.title}>
                        <Icon className="guide-icon" size={22} />
                        <span className="eyebrow">STAGE {i + 1}</span>
                        <h3>{s.title}</h3>
                        <p>{s.purpose}</p>
                        <p className="muted">{s.prompt}</p>
                      </article>
                    );
                  })}
                </div>
                <button
                  className="btn primary"
                  onClick={() => setCreating(true)}
                  disabled={blocked}
                >
                  <Plus size={17} />
                  Create New Program
                </button>
              </>
            )}
          </div>
        ) : (
          section && (
            <div className="workspace">
              <div className="workspace-heading">
                <div>
                  <div className="eyebrow">
                    YOUR PROGRAM · STAGE {index + 1} OF 9
                  </div>
                  <input
                    className="project-title"
                    aria-label="Program name"
                    value={p.name}
                    onBlur={() => {
                      if (!p.name.trim())
                        update((x) => ({ ...x, name: "Untitled program" }));
                    }}
                    maxLength={100}
                    onChange={(e) =>
                      update((x) => ({ ...x, name: e.target.value }))
                    }
                  />
                  <span
                    className={`save-status ${saveStatus.startsWith("Not Saved") ? "unsaved" : ""}`}
                  >
                    <span />
                    {saveStatus}
                  </span>
                </div>
                <div className="export-actions">
                  <button className="btn secondary" onClick={() => download(p)}>
                    <Download size={16} />
                    Download Plan
                  </button>
                  <button
                    className="icon-button"
                    aria-label="Copy plan as Markdown"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(exportMarkdown(p));
                        setNotice("Plan copied as Markdown.");
                      } catch {
                        setNotice(
                          "Copy unavailable. Use Download Plan to keep a readable copy of your work.",
                        );
                      }
                    }}
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>
              {p.example && (
                <div className="example-notice">
                  <BookOpen size={18} />
                  <span>
                    <strong>Fictional teaching example.</strong> All
                    assumptions, targets, and sample data are illustrative. Your
                    edits are saved to this copy.
                  </span>
                </div>
              )}
              <PlanReview
                project={p}
                onGo={go}
                onDownload={() => download(p)}
              />
              <ProgramConnections project={p} onGo={go} />
              <div className="workspace-grid">
                <section className="stage-panel panel">
                  <div className="stage-heading">
                    <span className="stage-badge">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h1 ref={focusRef} tabIndex={-1}>
                        {cfg.title}
                      </h1>
                      <p>{cfg.purpose}</p>
                    </div>
                  </div>
                  <div className="learning-note">
                    <BookOpen size={18} />
                    <p>{cfg.prompt}</p>
                  </div>
                  {index === 3 && (
                    <div className="theory-section">
                      <label htmlFor="theory">Choose a theory</label>
                      <select
                        id="theory"
                        value={section.fields["Selected theory"] || ""}
                        onChange={(e) =>
                          field("Selected theory", e.target.value)
                        }
                      >
                        <option value="">Select a theory…</option>
                        {theories.map((t) => (
                          <option key={t.name}>{t.name}</option>
                        ))}
                      </select>
                      {(() => {
                        const t = theories.find(
                          (t) => t.name === section.fields["Selected theory"],
                        );
                        return t ? (
                          <article className="theory-card">
                            <h3>{t.name}</h3>
                            <p>{t.summary}</p>
                            <div className="constructs">
                              {t.constructs.map((c) => (
                                <span key={c}>{c}</span>
                              ))}
                            </div>
                            <h4>Typical applications</h4>
                            <p>{t.application}</p>
                            <h4>Example intervention</h4>
                            <p>{t.example}</p>
                            <h4>Consider the fit</h4>
                            <p>{t.fit}</p>
                            <p className="field-help">
                              Further reading:{" "}
                              <a
                                href="https://cancercontrol.cancer.gov/sites/default/files/2020-06/theory.pdf"
                                target="_blank"
                                rel="noreferrer"
                              >
                                NCI — Theory at a Glance (PDF)
                              </a>
                              . Examples and fit prompts here are teaching
                              suggestions.
                            </p>
                          </article>
                        ) : (
                          <p className="muted">
                            Select any of the five theories to explore its
                            constructs, applications, and limitations.
                          </p>
                        );
                      })()}
                    </div>
                  )}
                  <div className={index === 6 ? "logic-model" : "fields"}>
                    {cfg.fields
                      .filter((k) => k !== "Selected theory")
                      .map((k) => (
                        <div
                          className={`form-field ${index === 6 && ["Assumptions", "External factors"].includes(k) ? "logic-wide" : ""}`}
                          key={k}
                        >
                          <label htmlFor={`field-${k}`}>
                            {k}
                            {index === 6 &&
                              !["Assumptions", "External factors"].includes(
                                k,
                              ) && <ArrowRight size={13} />}
                          </label>
                          {k === "Evidence status" ? (
                            <select
                              id={`field-${k}`}
                              value={section.fields[k] || ""}
                              onChange={(e) => field(k, e.target.value)}
                            >
                              <option value="">Choose evidence status…</option>
                              {evidenceOptions.map((o) => (
                                <option key={o}>{o}</option>
                              ))}
                            </select>
                          ) : getPreset(index, k, p) ? (
                            <PresetField
                              key={`${p.id}-${index}-${k}`}
                              id={`field-${k}`}
                              label={k}
                              value={section.fields[k] || ""}
                              onChange={(value) => field(k, value)}
                              preset={getPreset(index, k, p)!}
                            />
                          ) : (
                            <textarea
                              id={`field-${k}`}
                              rows={index === 0 ? 2 : 3}
                              value={section.fields[k] || ""}
                              onChange={(e) => field(k, e.target.value)}
                              placeholder={
                                index === 6
                                  ? "Draft or enter this part of the pathway…"
                                  : `Enter ${k.toLowerCase()}…`
                              }
                            />
                          )}
                        </div>
                      ))}
                  </div>
                  {index === 2 && (
                    <EvidenceFinder
                      key={p.id}
                      project={p}
                      onChange={(fields) =>
                        update((x) => {
                          x.stages[2].fields = {
                            ...x.stages[2].fields,
                            ...fields,
                          };
                          return x;
                        })
                      }
                    />
                  )}
                  {cfg.columns && (
                    <EditableTable
                      columns={cfg.columns}
                      stageIndex={index}
                      project={p}
                      rows={section.rows}
                      onChange={rows}
                      label={
                        index === 2
                          ? "source"
                          : index === 4
                            ? "stakeholder"
                            : index === 7
                              ? "activity"
                              : "indicator"
                      }
                    />
                  )}
                  {index === 2 && (
                    <EvidenceAppraisal sources={section.rows} onChange={rows} />
                  )}
                  <div className="output-section">
                    <div className="section-heading">
                      <label htmlFor="stage-output">{cfg.output}</label>
                      <span className="pill blue-pill">
                        Editable planning output
                      </span>
                    </div>
                    <textarea
                      id="stage-output"
                      rows={7}
                      value={section.output}
                      onChange={(e) =>
                        update((x) => {
                          x.stages[index].output = e.target.value;
                          x.stages[index].reviewed = false;
                          return x;
                        })
                      }
                      placeholder="Write your synthesis here, or review a demonstration draft from the learning assistant."
                    />
                    <p className="field-help">
                      Review the content, verify evidence, and revise it in your
                      own words before marking this stage complete.
                    </p>
                  </div>
                  {!!errors.length && (
                    <div className="validation" role="alert">
                      <strong>Before completing this stage:</strong>
                      <ul>
                        {errors.map((e) => (
                          <li key={e}>{e}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {section.reviewed && (
                    <div className="complete-note">
                      <CheckCircle2 size={17} />
                      Marked complete. Editing this stage will return it to
                      draft status.
                    </div>
                  )}
                  <div className="stage-actions">
                    <button
                      className="btn secondary"
                      disabled={index === 0}
                      onClick={() => go(index - 1)}
                    >
                      <ArrowLeft size={15} />
                      Back
                    </button>
                    <div>
                      {index < 8 && (
                        <button
                          className="btn quiet"
                          onClick={() => go(index + 1)}
                        >
                          Continue as draft
                        </button>
                      )}
                      <button className="btn primary" onClick={complete}>
                        <Check size={16} />
                        {index === 8 ? "Mark complete" : "Complete & continue"}
                      </button>
                    </div>
                  </div>
                </section>
                <aside className="assistant-panel">
                  <div className="assistant-card">
                    <div className="assistant-heading">
                      <span className="assistant-icon">
                        <Sparkles size={21} />
                      </span>
                      <div>
                        <h3>Your learning copilot</h3>
                        <span>Think it through, together.</span>
                      </div>
                    </div>
                    <div className="assistant-mode">
                      <span />
                      DETERMINISTIC DEMONSTRATION
                    </div>
                    <p className="assistant-intro">
                      Template-based guidance using your entries. No live AI,
                      research search, or independent fact-checking.
                    </p>
                    <div className="assistant-tabs">
                      <button
                        className={assistantTab === "draft" ? "active" : ""}
                        onClick={() => setAssistantTab("draft")}
                      >
                        Draft & reflect
                      </button>
                      <button
                        className={
                          assistantTab === "connections" ? "active" : ""
                        }
                        onClick={() => setAssistantTab("connections")}
                      >
                        Check connections
                      </button>
                    </div>
                    {assistantTab === "draft" ? (
                      <>
                        <h4>A little help with this stage?</h4>
                        <p>
                          Get an editable starting point for your{" "}
                          {cfg.output.toLowerCase()}.
                        </p>
                        <button
                          className="btn assistant-btn"
                          onClick={() => {
                            setSuggestion(draft(p, index));
                            setReflection(false);
                          }}
                        >
                          <Sparkles size={16} />
                          {index === 6
                            ? "Draft logic model"
                            : "Create demonstration draft"}
                        </button>
                        <button
                          className="reflection-button"
                          onClick={() => setReflection(!reflection)}
                        >
                          <MessageCircle size={16} />
                          Ask a reflective question
                        </button>
                        {reflection && (
                          <div className="reflective-question">
                            What assumption in this stage has the weakest
                            support, and whose perspective would help you check
                            it? How could a revision affect later stages?
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <h4>Across your plan</h4>
                        <p>
                          These simple checks flag missing links and wording
                          differences. They do not verify evidence or causal
                          claims.
                        </p>
                        <ul className="connection-list">
                          {consistency(p).length ? (
                            consistency(p).map((x) => <li key={x}>{x}</li>)
                          ) : (
                            <li>
                              Basic links are present. Review whether your
                              activities, theory constructs, and evaluation
                              measures actually align.
                            </li>
                          )}
                        </ul>
                        <p className="field-help">
                          Changing an earlier stage can affect later work.
                          Review completed sections after substantive changes.
                        </p>
                      </>
                    )}
                    <div className="student-reminder">
                      <BookOpen size={17} />
                      <span>
                        You’re the program designer.
                        <br />
                        Question, verify, and make it your own.
                      </span>
                    </div>
                  </div>
                  <div className="connection-card">
                    <span className="eyebrow">CONNECT THE DOTS</span>
                    <h4>
                      {index < 6
                        ? "Decisions build on each other."
                        : "Keep the pathway in view."}
                    </h4>
                    <p>
                      Needs → determinants → theory → activities → outcomes →
                      evaluation.
                    </p>
                    <span className="connection-line">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                </aside>
              </div>
            </div>
          )
        )}
      </main>
      {creating && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-title"
            onKeyDown={(e) => {
              if (e.key === "Escape") setCreating(false);
              if (e.key === "Tab") {
                const els = Array.from(
                  e.currentTarget.querySelectorAll<HTMLElement>(
                    "button:not(:disabled),input",
                  ),
                );
                if (e.shiftKey && document.activeElement === els[0]) {
                  e.preventDefault();
                  els.at(-1)?.focus();
                } else if (
                  !e.shiftKey &&
                  document.activeElement === els.at(-1)
                ) {
                  e.preventDefault();
                  els[0]?.focus();
                }
              }
            }}
          >
            <button
              className="modal-close icon-button"
              aria-label="Close"
              onClick={() => setCreating(false)}
            >
              <X size={20} />
            </button>
            <span className="large-icon">
              <FlaskConical size={26} />
            </span>
            <h2 id="create-title">Start something meaningful.</h2>
            <p>
              Give your program a name. You can change it as your idea develops.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                create();
              }}
            >
              <label htmlFor="program-name">Program name</label>
              <input
                id="program-name"
                required
                maxLength={100}
                autoFocus
                placeholder="e.g., A healthier campus"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <p className="field-help">
                Saved in this browser. Export a copy to keep a portable backup.
              </p>
              <button className="btn primary" disabled={!name.trim()}>
                Create program <ArrowRight size={17} />
              </button>
            </form>
          </section>
        </div>
      )}
      {deleteId && (
        <div className="modal-backdrop">
          <section
            className="modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-title"
          >
            <h2 id="delete-title">Delete this program?</h2>
            <p>
              This removes the saved program from this browser. Export a copy
              first if you need to keep it.
            </p>
            <div className="modal-actions">
              <button
                className="btn secondary"
                autoFocus
                onClick={() => setDeleteId(null)}
              >
                Keep program
              </button>
              <button
                className="btn danger"
                onClick={() => {
                  setProjects((a) => a.filter((x) => x.id !== deleteId));
                  setDeleteId(null);
                }}
              >
                Delete program
              </button>
            </div>
          </section>
        </div>
      )}
      {suggestion && (
        <div className="modal-backdrop">
          <section
            className="modal draft-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="draft-title"
          >
            <button
              className="modal-close icon-button"
              onClick={() => setSuggestion(null)}
              aria-label="Close draft"
            >
              <X size={20} />
            </button>
            <span className="pill blue-pill">
              <Sparkles size={14} />
              Demonstration suggestion
            </span>
            <h2 id="draft-title">Review before adding.</h2>
            <p>
              This deterministic draft uses your entries and planning prompts.
              It does not supply verified evidence.
            </p>
            <label htmlFor="suggestion">Edit the suggested output</label>
            <textarea
              id="suggestion"
              autoFocus
              rows={12}
              value={suggestion.text}
              onChange={(e) =>
                setSuggestion({ ...suggestion, text: e.target.value })
              }
            />
            {suggestion.rows && (
              <EditableTable
                columns={stages[4].columns!}
                rows={suggestion.rows}
                label="stakeholder"
                onChange={(r) => setSuggestion({ ...suggestion, rows: r })}
              />
            )}{" "}
            {suggestion.fields && (
              <div className="draft-fields">
                <h3>Proposed logic model fields</h3>
                {Object.entries(suggestion.fields).map(([k, v]) => (
                  <div className="form-field" key={k}>
                    <label htmlFor={`draft-${k}`}>{k}</label>
                    <textarea
                      id={`draft-${k}`}
                      value={v}
                      onChange={(e) =>
                        setSuggestion({
                          ...suggestion,
                          fields: { ...suggestion.fields, [k]: e.target.value },
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            )}
            <p className="field-help">
              Adding replaces the current section output
              {suggestion.rows ? " and stakeholder table" : ""}
              {suggestion.fields ? " and the eight logic model fields" : ""}.
              Review every field first. Other sections remain editable.
            </p>
            <div className="modal-actions">
              <button
                className="btn secondary"
                onClick={() => setSuggestion(null)}
              >
                Discard
              </button>
              <button
                className="btn primary"
                onClick={() => {
                  update((x) => {
                    x.stages[index].output = suggestion.text;
                    if (suggestion.fields)
                      x.stages[index].fields = {
                        ...x.stages[index].fields,
                        ...suggestion.fields,
                      };
                    if (suggestion.rows) x.stages[index].rows = suggestion.rows;
                    x.stages[index].reviewed = false;
                    return x;
                  });
                  setSuggestion(null);
                  setNotice(
                    "Demonstration draft added. Verify and revise before completing the stage.",
                  );
                }}
              >
                <Check size={16} />
                Add reviewed draft
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
function EditableTable({
  columns,
  rows,
  onChange,
  label,
  stageIndex,
  project,
}: {
  columns: string[];
  stageIndex?: number;
  project?: Project;
  rows: Row[];
  onChange: (r: Row[]) => void;
  label: string;
}) {
  return (
    <div className="editable-table">
      <div className="section-heading">
        <h3>
          {label === "source"
            ? "Your evidence library"
            : label === "stakeholder"
              ? "Stakeholder map"
              : label === "activity"
                ? "Delivery plan"
                : "Measurement plan"}
        </h3>
        <span className="muted">
          {rows.length} {label}
          {rows.length !== 1 ? "s" : ""}
        </span>
      </div>
      {rows.length === 0 ? (
        <div className="table-empty">
          <BookOpen size={23} />
          <p>
            No {label}s yet. Add your first entry to start building this
            section.
          </p>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <caption className="sr-only">Editable {label} table</caption>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  {columns.map((c) => (
                    <td key={c}>
                      {stageIndex !== undefined &&
                      getPreset(stageIndex, c, project) ? (
                        <PresetField
                          label={`${label} ${i + 1}: ${c}`}
                          value={r[c] || ""}
                          preset={getPreset(stageIndex, c, project)!}
                          onChange={(value) =>
                            onChange(
                              rows.map((a, j) =>
                                j === i ? { ...a, [c]: value } : a,
                              ),
                            )
                          }
                        />
                      ) : (
                        <textarea
                          aria-label={`${label} ${i + 1}: ${c}`}
                          rows={4}
                          value={r[c] || ""}
                          onChange={(e) =>
                            onChange(
                              rows.map((a, j) =>
                                j === i ? { ...a, [c]: e.target.value } : a,
                              ),
                            )
                          }
                          placeholder={c}
                        />
                      )}
                    </td>
                  ))}
                  <td>
                    <button
                      className="icon-button"
                      aria-label={`Remove ${label} ${i + 1}`}
                      onClick={() => {
                        if (window.confirm(`Remove ${label} ${i + 1}?`))
                          onChange(rows.filter((_, j) => j !== i));
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button
        className="btn secondary"
        onClick={() =>
          onChange([...rows, Object.fromEntries(columns.map((c) => [c, ""]))])
        }
      >
        <Plus size={16} />
        Add {label}
      </button>
    </div>
  );
}
function ProcessOverview({ onSelect }: { onSelect: () => void }) {
  return (
    <section className="process-section">
      <div className="section-heading">
        <h2>The planning process</h2>
        <button className="text-button" onClick={onSelect}>
          View guide <ArrowRight size={15} />
        </button>
      </div>
      <p className="muted">
        A guided journey. Room to revisit, reflect, and refine at every step.
      </p>
      <div className="process-track">
        {[
          { n: "01–02", title: "Understand", icon: Compass },
          { n: "03–05", title: "Connect", icon: BookOpen },
          { n: "06–07", title: "Design", icon: Layers },
          { n: "08–09", title: "Plan & evaluate", icon: Target },
        ].map((x, i) => (
          <div key={x.title}>
            <span className={`process-icon process-${i}`}>
              <x.icon size={21} />
            </span>
            <div>
              <span className="eyebrow">STAGES {x.n}</span>
              <strong>{x.title}</strong>
            </div>
            {i < 3 && <ChevronRight size={16} className="process-arrow" />}
          </div>
        ))}
      </div>
    </section>
  );
}
