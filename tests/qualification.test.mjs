import test from "node:test";
import assert from "node:assert/strict";
import { createRecord, formatRecord, positiveInt, recordEvent } from "../src/qualification.ts";

test("limits attempts and delay", () => {
  assert.equal(positiveInt("3", 1, 3), 3);
  for (const value of [0, 4, "1.5", "abc", ""]) {
    assert.throws(() => positiveInt(value, 1, 3));
  }
});
test("host acceptance is partial evidence, not a model reply", () => {
  const record = createRecord("test-host");
  recordEvent(record, "CONNECTED", { host: "test-host" });
  recordEvent(record, "ACCEPTED", { iteration: 1 });
  assert.equal(record.status, "PARTIAL");
  assert.match(formatRecord(record), /host=test-host/);
  assert.match(formatRecord(record), /END_QUALIFICATION\n$/);
});
test("host rejection never qualifies successfully", () => {
  const record = createRecord();
  recordEvent(record, "REJECTED", { reason: "consent required" });
  assert.equal(record.status, "FAILED");
  assert.doesNotMatch(formatRecord(record), /status=PASS/);
});
