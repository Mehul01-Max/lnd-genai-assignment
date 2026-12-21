import test from "node:test";
import assert from "node:assert";
import { countPlanDays, checkPlanDays } from "../utils/dates.js";

const now = new Date("2026-12-21T10:00:00Z");

test("four days after today gives 5 days", () => {
  assert.equal(countPlanDays("2026-12-25T00:00:00Z", now), 5);
});

test("deadline today gives 1 day", () => {
  assert.equal(countPlanDays("2026-12-21T23:00:00Z", now), 1);
});

test("past deadline and long plans are rejected", () => {
  assert.ok(checkPlanDays(countPlanDays("2026-12-19", now)));
  assert.ok(checkPlanDays(31));
  assert.equal(checkPlanDays(30), null);
});
