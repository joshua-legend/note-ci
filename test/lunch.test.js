import { test } from "node:test";
import assert from "node:assert/strict";
import { lunch } from "../src/lunch.js";

test("점심에는 20% 할인", () => {
  assert.equal(lunch(2500), 2000);
});
