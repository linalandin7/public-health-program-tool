import assert from "node:assert/strict";
import test from "node:test";
import { newProject, STORAGE_KEY } from "../lib/model";
import {
  decodeBackup,
  encodeBackup,
  importAsCopies,
  readRecovery,
  recoveryKey,
  restorePrograms,
  saveRecovery,
  writePrograms,
  type StorageLike,
} from "../lib/program-backup";
import { emailDraftUrl, planHtml } from "../lib/plan-download";

function memoryStorage(): StorageLike {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
}

test("download backups preserve complete editable programs and accept legacy JSON arrays", () => {
  const program = newProject("My plan");
  program.stages[2].fields["Evidence search topic"] = "physical activity";
  program.stages[8].rows = [{ "Performance indicator": "Attendance" }];
  assert.deepEqual(decodeBackup(encodeBackup([program])), [program]);
  assert.deepEqual(decodeBackup(JSON.stringify([program])), [program]);
});

test("malformed, unsupported, duplicate, and oversized files are rejected", () => {
  const program = newProject("Existing");
  assert.throws(() => decodeBackup("# Markdown plan"));
  assert.throws(() =>
    decodeBackup('{"format":"something else","programs":[]}'),
  );
  assert.throws(() => decodeBackup(JSON.stringify([program, program])));
  assert.throws(() =>
    decodeBackup(JSON.stringify([{ ...program, stages: [] }])),
  );
  assert.throws(() => decodeBackup(" ".repeat(10 * 1024 * 1024 + 1)));
});

test("restoring creates new identities and leaves originals and inputs intact", () => {
  const original = newProject("Same name");
  const incoming = structuredClone(original);
  incoming.stages[0].fields["Public health issue"] = "A different version";
  const before = JSON.stringify(original);
  const merged = importAsCopies(
    [original],
    [incoming],
    () => "restored-id",
    new Date("2026-12-02T00:00:00Z"),
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, "restored-id");
  assert.equal(merged[0].name, "Same name (Restored Copy)");
  assert.deepEqual(merged[1], original);
  assert.equal(JSON.stringify(original), before);
  assert.equal(incoming.id, original.id);
});

test("autosave keeps the previous state as a recovery copy, with a five-copy limit", () => {
  const storage = memoryStorage();
  const original = newProject("Before edit");
  storage.setItem(STORAGE_KEY, JSON.stringify([original]));
  writePrograms(storage, STORAGE_KEY, [{ ...original, name: "After edit" }]);
  assert.equal(
    readRecovery(storage, STORAGE_KEY)[0].programs[0].name,
    "Before edit",
  );
  for (let i = 0; i < 8; i++)
    saveRecovery(
      storage,
      STORAGE_KEY,
      [{ ...original, name: `Copy ${i}` }],
      new Date(2026, 11, 2, 12, i),
      true,
    );
  assert.equal(readRecovery(storage, STORAGE_KEY).length, 5);
  assert.equal(
    readRecovery(storage, STORAGE_KEY)[0].programs[0].name,
    "Copy 7",
  );
});

test("a primary save failure propagates, while failed recovery storage does not mislabel primary save", () => {
  const base = memoryStorage();
  const program = newProject("Saved");
  base.setItem(STORAGE_KEY, JSON.stringify([program]));
  const failedPrimary: StorageLike = {
    getItem: base.getItem,
    setItem: () => {
      throw Error("Quota exceeded");
    },
  };
  assert.throws(() => writePrograms(failedPrimary, STORAGE_KEY, []));
  assert.deepEqual(decodeBackup(base.getItem(STORAGE_KEY)!), [program]);
  const failedRecovery: StorageLike = {
    getItem: base.getItem,
    setItem: (key, value) => {
      if (key === recoveryKey(STORAGE_KEY)) throw Error("Quota exceeded");
      base.setItem(key, value);
    },
  };
  assert.ok(writePrograms(failedRecovery, STORAGE_KEY, []).recoveryWarning);
  assert.equal(base.getItem(STORAGE_KEY), "[]");
});

test("unreadable existing data is not overwritten by autosave and is preserved on explicit restore", () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, "unreadable original");
  assert.throws(() => writePrograms(storage, STORAGE_KEY, []));
  assert.equal(storage.getItem(STORAGE_KEY), "unreadable original");
  const program = newProject("Recovered");
  restorePrograms(storage, STORAGE_KEY, [program]);
  assert.equal(
    storage.getItem(`${STORAGE_KEY}:unreadable-original`),
    "unreadable original",
  );
  assert.deepEqual(decodeBackup(storage.getItem(STORAGE_KEY)!), [program]);
});

test("readable downloads escape program content and email drafts never claim an attachment exists", () => {
  const program = newProject('<script>alert("x")</script>');
  program.stages[0].fields["Target population"] =
    "<img src=x onerror=alert(1)>";
  const html = planHtml(program);
  assert.equal(html.includes("<script>"), false);
  assert.equal(html.includes("<img src=x"), false);
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(html.includes("1. Define the Problem"));
  const draft = emailDraftUrl(program);
  assert.ok(draft.startsWith("mailto:?subject="));
  assert.ok(
    decodeURIComponent(draft).includes("does not automatically attach files"),
  );
  assert.equal(draft.includes("attachment="), false);
});
