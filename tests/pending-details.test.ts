import { test } from "node:test";
import assert from "node:assert/strict";
import { blockedByPendingDetails } from "../types/enquiry";

test("a quick enquiry can be quoted and sent to the client; confirming and agents wait for the details", () => {
  for (const a of ["quote", "requote", "send_quote", "lose"]) assert.equal(blockedByPendingDetails(a), false, a);
  for (const a of ["confirm", "send_agent"]) assert.equal(blockedByPendingDetails(a), true, a);
});
