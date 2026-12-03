// Tests for the "Online only" filter helper (frontend/js/progress.js).
// Run: node --test tests/js/online.test.mjs

import assert from "node:assert/strict";
import { test } from "node:test";
import { onlineSections } from "../../frontend/js/progress.js";

test("keeps online and no-time sections, drops timed ones", () => {
  const sections = [{ id: 1, untimed: false }, { id: 2, untimed: true }, { id: 3, untimed: true }];
  assert.deepEqual(onlineSections(sections).map((s) => s.id), [2, 3]);
});

test("no sections, or nothing online, gives an empty list", () => {
  assert.deepEqual(onlineSections(), []);
  assert.deepEqual(onlineSections([{ id: 1, untimed: false }]), []);
});
