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

test("options are grouped under their agent in the given order, numbered per agent, no agent last", async () => {
  const { groupOptions } = await import("../lib/quote-option-groups");
  const groups = groupOptions(
    [
      { id: 1, agent_id: 5, agent: "B" },
      { id: 2, agent_id: null, agent: null },
      { id: 3, agent_id: 4, agent: "A" },
      { id: 4, agent_id: 5, agent: "B" },
    ],
    [4, 5],
  );
  assert.deepEqual(
    groups.map((g) => [g.agentId, g.options.map((o) => [o.id, o.number])]),
    [
      [4, [[3, 1]]],
      [5, [[1, 1], [4, 2]]],
      [null, [[2, 1]]],
    ],
  );
});

test("an option without an agent is titled so the history never reads 'Quote from null'", async () => {
  const { optionTitle } = await import("../lib/quote-option-groups");
  assert.equal(optionTitle({ agent: null, number: 2 }), "Option 2 (no agent)");
  assert.equal(optionTitle({ agent: "Gulf", number: 1 }), "Gulf · Option 1");
  assert.equal(optionTitle({ agent: null }), "Option (no agent)");
  assert.equal(optionTitle({ agent: "Gulf" }), "Gulf");
});

test("an option's mode must be one of the enquiry's modes; none given means the main mode", async () => {
  const { readOptionMode } = await import("../lib/quote-option-agent");
  assert.equal(readOptionMode(undefined, ["sea", "air"]), null);
  assert.equal(readOptionMode("", ["sea", "air"]), null);
  assert.equal(readOptionMode("air", ["sea", "air"]), "air");
  assert.equal(readOptionMode("land", ["sea", "air"]), "invalid");
});
