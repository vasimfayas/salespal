import { test } from "node:test";
import assert from "node:assert/strict";
import { parseExtraModes, parseModeDetails, parseQuickExtraModes } from "../lib/enquiry-fields";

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

test("withMode shows the enquiry through an extra mode: its route and equipment, the shared cargo kept", async () => {
  const { withMode } = await import("../lib/enquiry-modes");
  const sea = { mode: "sea", from: "Qingdao", to: "Hamad Port", job_ref: "SIFL", service_type: "40hc", containers: [{ type: "40hc", qty: 2 }], reefer_temp: null, gauge: null, truck_type: null, actual_weight: 900, packages: [{ length: 1, width: 1, height: 1, qty: 3 }] };
  const airMode = { mode: "air", from: "Beijing", to: "Hamad International Airport", job_ref: "AIGN", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null };
  const air = withMode(sea, airMode);
  assert.equal(air.mode, "air");
  assert.equal(air.to, "Hamad International Airport");
  assert.equal(air.service_type, null);
  assert.equal(air.containers, null);
  assert.equal(air.actual_weight, 900);
  assert.deepEqual(air.packages, sea.packages);
  assert.equal(withMode(sea, undefined), sea);
});

const seaMain = { mode: "sea", from: "Qingdao", to: "Hamad Port", job_ref: "SIFL", service_type: "40hc", containers: [{ type: "40hc" as const, qty: 2 }], reefer_temp: null, gauge: null, truck_type: null };
const airExtra = { mode: "air", from: "Beijing", to: "Hamad International Airport", job_ref: "AIGN", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null };

test("swapModes makes the extra mode main and keeps the old main as an extra", async () => {
  const { swapModes } = await import("../lib/enquiry-modes");
  const r = swapModes(seaMain, [airExtra], "air");
  assert.ok(r);
  assert.deepEqual(r.main, airExtra);
  assert.deepEqual(r.extras, [seaMain]);
});

test("swapModes refuses a mode that isn't an extra (missing or already main)", async () => {
  const { swapModes } = await import("../lib/enquiry-modes");
  assert.equal(swapModes(seaMain, [airExtra], "land"), null);
  assert.equal(swapModes(seaMain, [airExtra], "sea"), null);
});

test("options saved before modes existed keep the old main mode after a swap", async () => {
  const { optionModeAfterSwap } = await import("../lib/enquiry-modes");
  assert.equal(optionModeAfterSwap(null, "sea"), "sea");
  assert.equal(optionModeAfterSwap("air", "sea"), "air");
});

test("an edit can't drop a mode (main or extra) that options or agent requests priced", async () => {
  const { modeLeftBehind } = await import("../lib/enquiry-modes");
  // Main sea → land with sea options: refused.
  assert.equal(modeLeftBehind({ main: "sea", extras: [] }, { main: "land", extras: [] }, ["sea"]), "sea");
  // Sea kept as an extra: fine.
  assert.equal(modeLeftBehind({ main: "sea", extras: [] }, { main: "land", extras: ["sea"] }, ["sea"]), null);
  // Untagged (old) options follow the main mode: fine.
  assert.equal(modeLeftBehind({ main: "sea", extras: [] }, { main: "land", extras: [] }, [null]), null);
  // Removing the air extra while an agent request is tagged air: refused.
  assert.equal(modeLeftBehind({ main: "sea", extras: ["air"] }, { main: "sea", extras: [] }, ["air"]), "air");
});

test("clearance-only import needs no From; export or freight still does", () => {
  const clearance = { mode: "air", from: "", to: "Hamad International Airport, Qatar", job_ref: "ACLE" };
  const imp = parseModeDetails(clearance, "import");
  assert.ok("data" in imp && imp.data.from === "");
  assert.deepEqual(parseModeDetails(clearance, "export"), { error: "From is required" });
  assert.deepEqual(parseModeDetails({ ...clearance, job_ref: "AIGN" }, "import"), { error: "From and To are required" });
  assert.deepEqual(parseModeDetails({ ...clearance, to: "" }, "import"), { error: "To is required" });
  // An extra mode follows the enquiry's direction.
  assert.ok("data" in parseExtraModes([{ ...clearance, mode: "land", job_ref: "RCLE", truck_type: "flatbed" }], "sea", "import"));
});

test("clearance-only export needs no To; From is still required", () => {
  const clearance = { mode: "sea", from: "Hamad Port, Qatar", to: "", job_ref: "SCLE", service_type: "lcl" };
  const exp = parseModeDetails(clearance, "export");
  assert.ok("data" in exp && exp.data.to === "");
  assert.deepEqual(parseModeDetails({ ...clearance, from: "" }, "export"), { error: "From is required" });
  assert.deepEqual(parseModeDetails({ ...clearance, job_ref: "SEFL" }, "export"), { error: "From and To are required" });
});

test("quick enquiry: extra modes take a mode and an optional route", () => {
  assert.deepEqual(parseQuickExtraModes([{ mode: "air", to: " Hamad International Airport, Qatar " }], "sea"), {
    data: [{ mode: "air", from: "", to: "Hamad International Airport, Qatar", job_ref: "", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null }],
  });
  assert.deepEqual(parseQuickExtraModes(undefined, "sea"), { data: [] });
  assert.ok("error" in parseQuickExtraModes([{ mode: "sea" }], "sea"));
  assert.ok("error" in parseQuickExtraModes([{ mode: "air" }, { mode: "air" }], "sea"));
  assert.ok("error" in parseQuickExtraModes([{ mode: "rail" }], "sea"));
  assert.ok("error" in parseQuickExtraModes([{ mode: "air" }, { mode: "land" }, { mode: "sea" }], "sea"));
});
