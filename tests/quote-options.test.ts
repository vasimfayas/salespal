import { test } from "node:test";
import assert from "node:assert/strict";
import { readOptionAgentId } from "../lib/quote-option-agent";

test("an option's agent is optional: blank means no agent, a bad id is refused", () => {
  assert.equal(readOptionAgentId(undefined), null);
  assert.equal(readOptionAgentId(""), null);
  assert.equal(readOptionAgentId(null), null);
  assert.equal(readOptionAgentId(7), 7);
  assert.equal(readOptionAgentId("7"), 7);
  assert.equal(readOptionAgentId(0), "invalid");
  assert.equal(readOptionAgentId("x"), "invalid");
  assert.equal(readOptionAgentId(1.5), "invalid");
});
