import { test } from "node:test";
import assert from "node:assert/strict";
import { isOpen } from "../src/open.js";

test("아침 10시에는 열려 있다", () => {
  assert.equal(isOpen(new Date("2026-12-29T10:00:00+09:00")), true);
});
