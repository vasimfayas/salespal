import { test } from "node:test";
import assert from "node:assert/strict";
import { enquiryOwnerId } from "../lib/enquiry-owner";

test("an enquiry raised by operations belongs to the client's salesman; anyone else's is their own", () => {
  assert.equal(enquiryOwnerId({ role_id: 5, id: 40 }, 12), 12);
  assert.equal(enquiryOwnerId({ role_id: 3, id: 12 }, 12), 12);
  assert.equal(enquiryOwnerId({ role_id: 2, id: 7 }, 12), 7);
  assert.equal(enquiryOwnerId({ role_id: 1, id: 1 }, 12), 1);
});
