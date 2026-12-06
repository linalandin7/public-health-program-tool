"use client";
import { useEffect, useId, useRef } from "react";
export function DeleteProgramDialog({
  name,
  error,
  onCancel,
  onConfirm,
}: {
  name: string;
  error: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const element = dialog.current;
    element?.showModal();
    return () => {
      element?.close();
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="pw-delete-dialog"
      role="alertdialog"
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
    >
      <h2 id={`${id}-title`}>Delete program?</h2>
      <p id={`${id}-description`}>
        Delete <strong>“{name}”</strong> from Plan, Implement, and Evaluate on
        this device? Other programs will stay unchanged.
      </p>
      <p className="muted">
        Saved backup and recovery copies remain available.
      </p>
      {error && (
        <p role="alert" className="pw-warning">
          {error}
        </p>
      )}
      <div className="pw-actions">
        <button
          type="button"
          className="btn secondary"
          autoFocus
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn pw-delete-confirm"
          onClick={onConfirm}
        >
          Delete Program
        </button>
      </div>
    </dialog>
  );
}
