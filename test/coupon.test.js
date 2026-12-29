import { test } from "node:test";
import assert from "node:assert/strict";
import { coupon } from "../src/coupon.js";

test("2500엔에 쿠폰을 쓰면 2150엔", () => {
  assert.equal(coupon(2500), 2150);
});
