import { test } from "node:test";
import assert from "node:assert/strict";
import { yen } from "../src/Price.js";

test("2500은 2,500엔으로 보인다", () => {
  assert.equal(yen(2500), "2,500엔");
});
