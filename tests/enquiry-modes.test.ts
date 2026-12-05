import { test } from "node:test";
import assert from "node:assert/strict";
import { parseExtraModes, parseModeDetails } from "../lib/enquiry-fields";

const air = { mode: "air", from: "Beijing, China", to: "Hamad International Airport, Qatar", job_ref: "AIGN" };

test("an extra air mode keeps its own route and job ref, with no sea equipment", () => {
  const r = parseExtraModes([air], "sea");
  assert.ok(!("error" in r));
  assert.deepEqual(r.data, [{ ...air, service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null }]);
});

test("an extra mode can't repeat the main mode or another extra mode", () => {
  const same = parseExtraModes([{ ...air, mode: "sea", job_ref: "SIGN", service_type: "lcl" }], "sea");
  assert.ok("error" in same && same.error.includes("main mode"));
  const twice = parseExtraModes([air, air], "sea");
  assert.ok("error" in twice && twice.error.includes("twice"));
});

test("at most two extra modes; none given means none", () => {
  assert.ok("error" in parseExtraModes([air, air, air], "sea"));
  assert.deepEqual(parseExtraModes(undefined, "sea"), { data: [] });
  assert.deepEqual(parseExtraModes(null, "sea"), { data: [] });
});

test("an extra sea mode follows the main rules: a reefer needs its temperature", () => {
  const r = parseExtraModes([{ mode: "sea", from: "Qingdao", to: "Hamad Port", job_ref: "SIFL", containers: [{ type: "40rf", qty: 1 }] }], "air");
  assert.ok("error" in r && r.error.includes("reefer"));
});

test("parseModeDetails rejects a job ref and a missing route like the main form", () => {
  assert.ok("error" in parseModeDetails({ ...air, job_ref: "NOPE" }));
  assert.ok("error" in parseModeDetails({ ...air, to: "" }));
});

test("an extra mode with options can't be removed; one without options can", async () => {
  const { removedModeInUse } = await import("../lib/enquiry-modes");
  assert.equal(removedModeInUse(["air"], [], ["air", null]), "air");
  assert.equal(removedModeInUse(["air"], [], [null]), null);
  assert.equal(removedModeInUse(["air", "land"], ["air"], ["air"]), null);
});
