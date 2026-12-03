import { parseProjects, type Project } from "./model";

export type RecoveryCopy = {
  id: string;
  createdAt: string;
  programs: Project[];
};
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024;
export const RECOVERY_LIMIT = 5;
export const RECOVERY_INTERVAL_MS = 60_000;
export type StorageLike = Pick<Storage, "getItem" | "setItem">;

export function encodeBackup(programs: Project[], date = new Date()): string {
  return JSON.stringify(
    {
      format: "public-health-program-lab",
      version: 1,
      createdAt: date.toISOString(),
      programs,
    },
    null,
    2,
  );
}

export function decodeBackup(text: string): Project[] {
  if (new TextEncoder().encode(text).length > MAX_BACKUP_BYTES)
    throw Error(
      "This file is too large. Choose a Program Lab backup under 10 MB.",
    );
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw Error(
      "This file is not a readable backup. Choose a Program Lab JSON backup, not a Markdown export.",
    );
  }
  const envelope = data as {
    format?: string;
    version?: number;
    programs?: unknown;
  } | null;
  if (!Array.isArray(data)) {
    if (
      !envelope ||
      envelope.format !== "public-health-program-lab" ||
      envelope.version !== 1
    )
      throw Error(
        "This backup format is not supported. Your current work has not changed.",
      );
    data = envelope.programs;
  }
  const programs = parseProjects(JSON.stringify(data));
  const ids = new Set<string>();
  for (const program of programs) {
    if (!program.id.trim() || ids.has(program.id))
      throw Error(
        "This backup has missing or duplicate program identities. Your work has not changed.",
      );
    if (!Number.isFinite(Date.parse(program.updated)))
      throw Error(
        "This backup has an invalid saved date. Your work has not changed.",
      );
    ids.add(program.id);
  }
  return programs;
}

// Imports are copies: even the same ID can never silently replace an existing plan.
export function importAsCopies(
  existing: Project[],
  incoming: Project[],
  makeId = () => crypto.randomUUID(),
  date = new Date(),
): Project[] {
  const ids = new Set(existing.map((program) => program.id));
  const copies = incoming.map((program) => {
    const copy = structuredClone(program);
    const id = makeId();
    if (ids.has(id))
      throw Error(
        "A unique identity could not be created. Try restoring again.",
      );
    ids.add(id);
    copy.id = id;
    copy.name = `${copy.name || "Untitled program"} (Restored Copy)`;
    copy.updated = date.toISOString();
    return copy;
  });
  return [...copies, ...existing];
}

export function recoveryKey(storageKey: string) {
  return `${storageKey}:recovery`;
}

export function readRecovery(
  storage: StorageLike,
  storageKey: string,
): RecoveryCopy[] {
  const raw = storage.getItem(recoveryKey(storageKey));
  if (!raw) return [];
  const data: unknown = JSON.parse(raw);
  if (!Array.isArray(data)) throw Error("Recovery copies could not be read.");
  return data.slice(0, RECOVERY_LIMIT).map((entry) => {
    if (
      !entry ||
      typeof entry.id !== "string" ||
      !Number.isFinite(Date.parse(entry.createdAt))
    )
      throw Error("Recovery copies could not be read.");
    return {
      id: entry.id,
      createdAt: entry.createdAt,
      programs: decodeBackup(JSON.stringify(entry.programs)),
    };
  });
}

export function saveRecovery(
  storage: StorageLike,
  storageKey: string,
  programs: Project[],
  now = new Date(),
  force = false,
): void {
  if (!programs.length) return;
  const previous = readRecovery(storage, storageKey);
  if (
    previous[0] &&
    JSON.stringify(previous[0].programs) === JSON.stringify(programs)
  )
    return;
  if (
    !force &&
    previous[0] &&
    now.getTime() - Date.parse(previous[0].createdAt) < RECOVERY_INTERVAL_MS
  )
    return;
  const next = [
    {
      id: crypto.randomUUID(),
      createdAt: now.toISOString(),
      programs: structuredClone(programs),
    },
    ...previous,
  ].slice(0, RECOVERY_LIMIT);
  storage.setItem(recoveryKey(storageKey), JSON.stringify(next));
}

export function writePrograms(
  storage: StorageLike,
  storageKey: string,
  programs: Project[],
): { recoveryWarning: string } {
  const old = storage.getItem(storageKey);
  const serialized = JSON.stringify(programs);
  if (old === serialized) return { recoveryWarning: "" };
  const previous = old ? parseProjects(old) : [];
  // Save the primary copy first; a full recovery area must not prevent autosave.
  storage.setItem(storageKey, serialized);
  let recoveryWarning = "";
  try {
    saveRecovery(
      storage,
      storageKey,
      previous,
      new Date(),
      previous.length > programs.length,
    );
  } catch {
    recoveryWarning =
      "Your work is saved, but recovery copies are unavailable. Download a backup to keep another copy.";
  }
  return { recoveryWarning };
}

export function restorePrograms(
  storage: StorageLike,
  storageKey: string,
  programs: Project[],
) {
  const original = storage.getItem(storageKey);
  if (original) {
    try {
      parseProjects(original);
    } catch {
      // Preserve unreadable data before an explicit restore. If preservation fails,
      // abort rather than overwrite it; the caller shows an actionable error.
      storage.setItem(`${storageKey}:unreadable-original`, original);
      storage.setItem(storageKey, JSON.stringify(programs));
      return;
    }
  }
  writePrograms(storage, storageKey, programs);
}

export function downloadBackup(programs: Project[]) {
  const url = URL.createObjectURL(
    new Blob([encodeBackup(programs)], { type: "application/json" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `program-lab-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
