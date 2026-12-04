import { test } from "node:test";
import assert from "node:assert/strict";
import { health, summarize } from "../src/lib.mjs";

test("health reports ok", () => {
  assert.deepEqual(health(), { status: "ok", service: "beacon-api" });
});

test("summarize computes min, max and average", () => {
  const result = summarize([{ value: 2 }, { value: 4 }, { value: 6 }]);
  assert.equal(result.count, 3);
  assert.equal(result.min, 2);
  assert.equal(result.max, 6);
  assert.equal(result.avg, 4);
});

test("summarize rejects an empty list", () => {
  assert.throws(() => summarize([]), /no readings/);
});
