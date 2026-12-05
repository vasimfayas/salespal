import { test } from "node:test";
import assert from "node:assert/strict";
import { buildClientQuoteSnapshot } from "../lib/client-quote";

const enquiry = {
  mode: "sea", from: "Qingdao", to: "Hamad Port", service_type: "lcl", truck_type: null, containers: [],
  extra_modes: [{ mode: "air", from: "Beijing", to: "Hamad International Airport", job_ref: "AIGN", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null }],
  quote_options: [
    { id: 7, agent_id: 3, agent: "Gulf Secret Agent", mode: null, lines: [{ label: "Freight", cost: 500, selling: 550 }, { label: "Handling", cost: 100, selling: 150 }], cost: 600, selling: 700, updated_at: "" },
    { id: 8, agent_id: 3, agent: "Gulf Secret Agent", mode: "air", lines: [{ label: "Air freight", cost: 900, selling: 1000 }], cost: 900, selling: 1000, updated_at: "" },
  ],
};

test("client quote snapshot keeps only label and selling per line, totals the selling", () => {
  const snap = buildClientQuoteSnapshot(enquiry, [7]);
  assert.ok(Array.isArray(snap));
  assert.equal(snap[0].total, 700);
  assert.deepEqual(snap[0].lines, [{ label: "Freight", selling: 550 }, { label: "Handling", selling: 150 }]);
  assert.equal(snap[0].mode, "sea");
  assert.equal(snap[0].number, 1);
  const json = JSON.stringify(snap);
  assert.ok(!json.includes('"cost"'));
  assert.ok(!json.includes("Gulf Secret Agent"));
});

test("an option of an extra mode shows that mode's route", () => {
  const snap = buildClientQuoteSnapshot(enquiry, [8, 7]);
  assert.ok(Array.isArray(snap));
  assert.deepEqual(snap.map((o) => o.option_id), [7, 8]);
  assert.equal(snap[1].mode, "air");
  assert.equal(snap[1].to, "Hamad International Airport");
  assert.equal(snap[1].equipment, null);
});

test("snapshot refuses no options and unknown options", () => {
  assert.deepEqual(buildClientQuoteSnapshot(enquiry, []), { error: "Pick at least one option" });
  assert.deepEqual(buildClientQuoteSnapshot(enquiry, [99]), { error: "An option no longer exists" });
});

test("quotation PDF is a PDF with the options on it", async () => {
  const { buildClientQuotePdf } = await import("../lib/client-quote-pdf");
  const { PDFDocument } = await import("pdf-lib");
  const snap = buildClientQuoteSnapshot(enquiry, [7, 8]);
  assert.ok(Array.isArray(snap));
  const bytes = await buildClientQuotePdf({ companyName: "Acme Logistics", logo: null, clientName: "Doha Traders", ref: "ACM-00019", currency: "QAR", validUntil: "2026-12-19", options: snap });
  assert.equal(new TextDecoder().decode(bytes.slice(0, 4)), "%PDF");
  assert.ok((await PDFDocument.load(bytes)).getPageCount() >= 1);
});
