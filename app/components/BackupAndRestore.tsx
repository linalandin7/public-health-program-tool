"use client";

import { useRef, useState } from "react";
import { STORAGE_KEY, type Project } from "@/lib/model";
import {
  decodeBackup,
  downloadBackup,
  importAsCopies,
  MAX_BACKUP_BYTES,
  readRecovery,
  type RecoveryCopy,
} from "@/lib/program-backup";
import { downloadPlan, emailDraftUrl } from "@/lib/plan-download";

export function BackupAndRestore({
  programs,
  activeProgram,
  status,
  blocked,
  onRestore,
}: {
  programs: Project[];
  activeProgram?: Project;
  status: string;
  blocked: boolean;
  onRestore: (programs: Project[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [incoming, setIncoming] = useState<Project[] | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [copies, setCopies] = useState<RecoveryCopy[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const loadRecovery = () => {
    try {
      setCopies(readRecovery(localStorage, STORAGE_KEY));
      setError("");
    } catch {
      setError(
        "Recovery copies could not be read. You can still restore a downloaded backup.",
      );
    }
  };
  const restore = () => {
    if (!incoming) return;
    try {
      const restored = importAsCopies(programs, incoming);
      onRestore(restored);
      setMessage(
        `${incoming.length} program${incoming.length === 1 ? "" : "s"} restored as new copies. Existing programs were kept.`,
      );
      setIncoming(null);
      setError("");
      loadRecovery();
    } catch {
      setError(
        "The restore could not be saved. Your current work has not changed. Download a backup of your open programs and try another browser if this browser is full.",
      );
    }
  };

  return (
    <section className="backup-panel" aria-labelledby="backup-heading">
      <div className="backup-heading">
        <div>
          <h2 id="backup-heading">Save, Download &amp; Restore</h2>
          <p role="status">{status}</p>
        </div>
        <button
          type="button"
          className="btn secondary"
          aria-expanded={open || blocked}
          aria-controls="backup-controls"
          onClick={() => {
            setOpen(!open);
            loadRecovery();
          }}
        >
          {" "}
          {open ? "Hide Options" : "Open Save Options"}
        </button>
      </div>
      {(open || blocked) && (
        <div id="backup-controls">
          <p>
            Your work stays in this browser. Download a restore backup to move
            it to another browser, device, or preview address. No account is
            needed.
          </p>
          <div className="backup-actions">
            {activeProgram && (
              <button
                type="button"
                className="btn primary"
                onClick={() => downloadPlan(activeProgram)}
              >
                Download This Plan
              </button>
            )}
            {activeProgram && (
              <button
                type="button"
                className="btn secondary"
                onClick={() => downloadBackup([activeProgram])}
              >
                Back Up This Program
              </button>
            )}
            <button
              type="button"
              className="btn secondary"
              disabled={!programs.length}
              onClick={() => downloadBackup(programs)}
            >
              Back Up All Programs
            </button>
            <button
              type="button"
              className="btn secondary"
              onClick={() => fileRef.current?.click()}
            >
              Restore From A Backup
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            aria-label="Choose a Program Lab restore backup"
            className="sr-only"
            onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = "";
              setIncoming(null);
              setError("");
              setMessage("");
              if (!file) return;
              if (file.size > MAX_BACKUP_BYTES) {
                setError(
                  "Choose a backup smaller than 10 MB. Your work has not changed.",
                );
                return;
              }
              try {
                const parsed = decodeBackup(await file.text());
                if (!parsed.length) {
                  setError(
                    "This backup contains no programs. Your work has not changed.",
                  );
                  return;
                }
                setIncoming(parsed);
              } catch (error) {
                setError(
                  error instanceof Error
                    ? error.message
                    : "This file could not be restored. Your work has not changed.",
                );
              }
            }}
          />
          {activeProgram && (
            <div className="backup-email">
              <h3>Keep A Copy By Email</h3>
              <p>
                Download your plan or backup first. Open an email draft, add
                your recipient, and attach the file yourself before sending.
                Program Lab does not send emails or attach files automatically.
              </p>
              <a className="btn secondary" href={emailDraftUrl(activeProgram)}>
                Open Email Draft
              </a>
            </div>
          )}
          <div className="backup-recovery">
            <h3>Recent Recovery Copies</h3>
            <p>
              Up to five earlier saves are kept in this browser when space is
              available. These copies are lost if browser data is cleared, so
              keep a downloaded backup too.
            </p>
            <button
              type="button"
              className="backup-link"
              onClick={loadRecovery}
            >
              Refresh Recovery Copies
            </button>
            {copies.length ? (
              <ul>
                {copies.map((copy) => (
                  <li key={copy.id}>
                    <span>
                      {new Date(copy.createdAt).toLocaleString()} ·{" "}
                      {copy.programs.length} program
                      {copy.programs.length === 1 ? "" : "s"}
                    </span>
                    <button
                      type="button"
                      className="btn secondary"
                      onClick={() => {
                        setIncoming(copy.programs);
                        setError("");
                        setMessage("");
                      }}
                    >
                      Review This Copy
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No recovery copies available yet.</p>
            )}
          </div>
          {incoming && (
            <div
              className="backup-review"
              role="region"
              aria-label="Review programs to restore"
            >
              <h3>Review Before Restoring</h3>
              <p>
                These will be added as new copies. Your existing programs will
                stay.
              </p>
              <ul>
                {incoming.map((program) => (
                  <li key={program.id}>
                    {program.name} —{" "}
                    {program.stages.filter((stage) => stage.reviewed).length} of
                    9 stages marked complete
                  </li>
                ))}
              </ul>
              <div className="backup-actions">
                <button type="button" className="btn primary" onClick={restore}>
                  Restore As New Copies
                </button>
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setIncoming(null)}
                >
                  Cancel Restore
                </button>
              </div>
            </div>
          )}
          {error && (
            <p className="backup-error" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="backup-success" role="status">
              {message}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
