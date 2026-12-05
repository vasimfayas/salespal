import { test } from "node:test";
import assert from "node:assert/strict";
import { parseEnquiryDetails } from "../lib/enquiry-fields";
import { companyHomeFor } from "../types/company";

const base = { enquiry_date: "2026-11-01", mode: "sea", from: "Jebel Ali", to: "Hamad Port", job_ref: "SCLE", incoterm: "FOB", payment_mode: "cash", service_type: "lcl" };

test("direction: import/export kept, missing stays null, anything else refused", () => {
  const ok = (d: unknown) => parseEnquiryDetails({ ...base, direction: d });
  assert.equal((ok("export") as { data: { direction: string } }).data.direction, "export");
  assert.equal((ok(undefined) as { data: { direction: null } }).data.direction, null);
  assert.ok("error" in ok("transit"));
});

test("company home place follows the mode", () => {
  const c = { id: 1, name: "X", default_sea_port: "Hamad Port", default_airport: "HIA", default_land: null };
  assert.equal(companyHomeFor(c, "sea"), "Hamad Port");
  assert.equal(companyHomeFor(c, "air"), "HIA");
  assert.equal(companyHomeFor(c, "land"), "");
  assert.equal(companyHomeFor(undefined, "sea"), "");
});
