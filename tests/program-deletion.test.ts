import test from "node:test";
import assert from "node:assert/strict";
import { STORAGE_KEY, newProject } from "../lib/model";
import {
  KEY,
  DELETED_KEY,
  createProgram,
  loadPrograms,
  savePrograms,
  deleteProgram,
  parsePrograms,
  restoreCopies,
  decodePrograms,
} from "../lib/workspace/model";
const storage = () => {
  const data = new Map<string, string>();
  return {
    getItem: (k: string) => data.get(k) || null,
    setItem: (k: string, v: string) => {
      data.set(k, v);
    },
    data,
  };
};
test("deletion removes exactly one shared program across phases and preserves other work", () => {
  const s = storage(),
    first = createProgram("Same name"),
    second = createProgram("Same name");
  first.phases = ["plan", "implement", "evaluate"];
  first.design.goal = "Keep private to first";
  second.notes.plan = "Keep second";
  savePrograms(s, [first, second]);
  const result = deleteProgram(s, [first, second], first.id);
  assert.deepEqual(result.programs, [second]);
  assert.deepEqual(loadPrograms(s), [second]);
  assert.equal(parsePrograms(s.getItem(KEY)!)[0].notes.plan, "Keep second");
  assert.deepEqual(JSON.parse(s.getItem(DELETED_KEY)!), [first.id]);
});
test("a deleted legacy program stays deleted after reload without changing original legacy storage", () => {
  const s = storage(),
    legacy = newProject("Legacy"),
    other = newProject("Another legacy");
  const raw = JSON.stringify([legacy, other]);
  s.setItem(STORAGE_KEY, raw);
  const programs = loadPrograms(s);
  savePrograms(s, programs);
  deleteProgram(s, programs, legacy.id);
  assert.equal(s.getItem(STORAGE_KEY), raw);
  assert.deepEqual(
    loadPrograms(s).map((p) => p.id),
    [other.id],
  );
  assert.deepEqual(
    loadPrograms(s).map((p) => p.id),
    [other.id],
  );
});
test("archived programs can be deleted and recovery remains an intentional restore-as-copy path", () => {
  const s = storage(),
    p = createProgram("Archived");
  p.notes.archived = "yes";
  savePrograms(s, [p]);
  deleteProgram(s, [p], p.id);
  assert.deepEqual(loadPrograms(s), []);
  const recovery = JSON.parse(s.getItem(KEY + ":recovery")!)[0];
  const old = decodePrograms(
    JSON.stringify({
      format: "pie-playbook",
      version: 2,
      programs: JSON.parse(recovery.data),
    }),
  );
  const restored = restoreCopies([], old);
  assert.notEqual(restored[0].id, p.id);
  savePrograms(s, restored);
  assert.deepEqual(loadPrograms(s), restored);
});
test("missing identity, unsaved changes and stale state cannot delete work", () => {
  const s = storage(),
    p = createProgram("One");
  savePrograms(s, [p]);
  const raw = s.getItem(KEY);
  assert.throws(() => deleteProgram(s, [p], "unknown"));
  const unsaved = structuredClone(p);
  unsaved.name = "Unsaved edit";
  assert.throws(() => deleteProgram(s, [unsaved], p.id), /changed|saving/);
  assert.equal(s.getItem(KEY), raw);
  assert.equal(s.getItem(DELETED_KEY), null);
});
test("failure to record the deletion marker leaves the primary record untouched", () => {
  const s = storage(),
    p = createProgram("One");
  savePrograms(s, [p]);
  const bad = {
    getItem: s.getItem,
    setItem: (k: string, v: string) => {
      if (k === DELETED_KEY) throw Error("Full");
      s.setItem(k, v);
    },
  };
  assert.throws(() => deleteProgram(bad, [p], p.id), /Full/);
  assert.deepEqual(loadPrograms(s), [p]);
});
test("primary save failure after recording a marker does not hide the still-present program", () => {
  const s = storage(),
    legacy = newProject("Legacy");
  s.setItem(STORAGE_KEY, JSON.stringify([legacy]));
  const programs = loadPrograms(s);
  savePrograms(s, programs);
  const bad = {
    getItem: s.getItem,
    setItem: (k: string, v: string) => {
      if (k === KEY) throw Error("Unavailable");
      s.setItem(k, v);
    },
  };
  assert.throws(() => deleteProgram(bad, programs, legacy.id), /Unavailable/);
  assert.deepEqual(loadPrograms(s), programs);
});
test("corrupt deletion records pause migration rather than resurrecting deleted programs", () => {
  const s = storage();
  s.setItem(DELETED_KEY, "[4]");
  assert.throws(() => loadPrograms(s), /preserved/);
  assert.equal(s.getItem(DELETED_KEY), "[4]");
});
