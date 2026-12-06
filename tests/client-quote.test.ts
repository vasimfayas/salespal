import { test } from "node:test";
import assert from "node:assert/strict";
import { buildClientQuoteSnapshot } from "../lib/client-quote";

const enquiry = {
  mode: "sea", from: "Qingdao", to: "Hamad Port", service_type: "lcl", truck_type: null, containers: [],
  extra_modes: [{ mode: "air", from: "Beijing", to: "Hamad International Airport", job_ref: "AIGN", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null }],
  quote_options: [
    { id: 7, agent_id: 3, agent: "Gulf Secret Agent", mode: null, lines: [{ label: "Freight", cost: 500, selling: 550 }, { label: "Handling", cost: 100, selling: 150 }], cost: 600, selling: 700, currency: "QAR", fx_rate: 1, updated_at: "" },
    { id: 8, agent_id: 3, agent: "Gulf Secret Agent", mode: "air", lines: [{ label: "Air freight", cost: 900, selling: 1000 }], cost: 900, selling: 1000, currency: "QAR", fx_rate: 1, updated_at: "" },
  ],
};

test("client quote snapshot keeps only label and selling per line, totals the selling", () => {
  const snap = buildClientQuoteSnapshot(enquiry, [7], "QAR");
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
  const snap = buildClientQuoteSnapshot(enquiry, [8, 7], "QAR");
  assert.ok(Array.isArray(snap));
  assert.deepEqual(snap.map((o) => o.option_id), [7, 8]);
  assert.equal(snap[1].mode, "air");
  assert.equal(snap[1].to, "Hamad International Airport");
  assert.equal(snap[1].equipment, null);
});

test("snapshot refuses no options and unknown options", () => {
  assert.deepEqual(buildClientQuoteSnapshot(enquiry, [], "QAR"), { error: "Pick at least one option" });
  assert.deepEqual(buildClientQuoteSnapshot(enquiry, [99], "QAR"), { error: "An option no longer exists" });
});

test("quotation PDF is a PDF with the options on it", async () => {
  const { buildClientQuotePdf } = await import("../lib/client-quote-pdf");
  const { PDFDocument } = await import("pdf-lib");
  const snap = buildClientQuoteSnapshot(enquiry, [7, 8], "QAR");
  assert.ok(Array.isArray(snap));
  const bytes = await buildClientQuotePdf({ companyName: "Acme Logistics", logo: null, clientName: "Doha Traders", ref: "ACM-00019", currency: "QAR", validUntil: "2026-12-19", options: snap });
  assert.equal(new TextDecoder().decode(bytes.slice(0, 4)), "%PDF");
  assert.ok((await PDFDocument.load(bytes)).getPageCount() >= 1);
});

test("client quote email has the accept link and the options", async () => {
  const { renderEmail, EMAIL_DEFAULTS } = await import("../lib/email-templates");
  const mail = renderEmail("client_quote", EMAIL_DEFAULTS.client_quote, { company: "Acme", ref: "ACM-00019", sender: "Sara", link: "https://x.test/quote/abc", valid_days: 14, options: "Option 1 · Sea: QAR 700.00" });
  assert.ok(mail.html.includes("https://x.test/quote/abc"));
  assert.ok(mail.text.includes("Option 1 · Sea: QAR 700.00"));
  assert.equal(mail.subject, "Quotation ACM-00019 — Acme");
});

test("client quote request: currency from the list, a date from today, a valid email", async () => {
  const { parseClientQuoteRequest } = await import("../lib/client-quote");
  const ok = { option_ids: [7, "8"], currency: "QAR", valid_until: "2026-12-19", email: "a@b.com" };
  assert.deepEqual(parseClientQuoteRequest(ok, "2026-12-05", true), { data: { option_ids: [7, 8], currency: "QAR", valid_until: "2026-12-19", email: "a@b.com" } });
  assert.deepEqual(parseClientQuoteRequest({ ...ok, currency: "XYZ" }, "2026-12-05", true), { error: "Pick a currency" });
  assert.deepEqual(parseClientQuoteRequest({ ...ok, valid_until: "2026-12-04" }, "2026-12-05", true), { error: "Valid until must be today or later" });
  assert.deepEqual(parseClientQuoteRequest({ ...ok, email: "nope" }, "2026-12-05", true), { error: "Enter a valid email address" });
  assert.deepEqual(parseClientQuoteRequest({ ...ok, email: "" }, "2026-12-05", false), { data: { option_ids: [7, 8], currency: "QAR", valid_until: "2026-12-19", email: "" } });
});

test("options summary for the email lists each option's mode, route and total", async () => {
  const { clientQuoteSummary } = await import("../lib/client-quote");
  const snap = buildClientQuoteSnapshot(enquiry, [7], "QAR");
  assert.ok(Array.isArray(snap));
  assert.equal(clientQuoteSummary(snap, "QAR"), "Option 1 · Sea, Qingdao → Hamad Port: QAR 700.00");
});

test("client quote link: replaced, expired (after the valid day), accepted or closed are refused", async () => {
  const { clientQuoteProblem } = await import("../lib/client-quote");
  const open = { valid_until: new Date("2026-12-19"), superseded_at: null, accepted_at: null };
  const lastDay = new Date("2026-12-19T22:00:00Z");
  assert.equal(clientQuoteProblem(open, "quoted", lastDay), null);
  assert.equal(clientQuoteProblem(open, "revision_requested", lastDay), null);
  assert.equal(clientQuoteProblem(open, "quoted", new Date("2026-12-20T00:00:01Z")), "This quote has expired. Ask your contact for a new one.");
  assert.equal(clientQuoteProblem({ ...open, superseded_at: new Date() }, "quoted", lastDay), "This quote has been replaced by a newer one.");
  assert.equal(clientQuoteProblem({ ...open, accepted_at: new Date() }, "quoted", lastDay), "You've already accepted an option.");
  assert.equal(clientQuoteProblem(open, "confirmed", lastDay), "This quote is no longer open.");
});

test("client choice comes from the accepted option of the latest accepted quote", async () => {
  const { clientChoiceOf } = await import("../lib/client-quote");
  const options = [{ option_id: 7, number: 1, mode: "sea" }, { option_id: 8, number: 2, mode: "air" }];
  assert.deepEqual(clientChoiceOf({ options, accepted_option_id: 8, accepted_at: new Date("2026-12-06T10:00:00Z") }), { option_id: 8, number: 2, mode: "air", at: "2026-12-06T10:00:00.000Z" });
  assert.equal(clientChoiceOf(undefined), null);
  assert.equal(clientChoiceOf({ options, accepted_option_id: 99, accepted_at: new Date() }), null);
});

test("options can be sent and accepted before one is used as the quote", async () => {
  const { clientQuoteProblem } = await import("../lib/client-quote");
  const open = { valid_until: new Date("2026-12-19"), superseded_at: null, accepted_at: null };
  const day = new Date("2026-12-10T10:00:00Z");
  assert.equal(clientQuoteProblem(open, "inquiry_received", day), null);
  assert.equal(clientQuoteProblem(open, "with_agent", day), null);
  assert.equal(clientQuoteProblem(open, "lost", day), "This quote is no longer open.");
});

test("client quote: a USD option is shown in USD as typed, or in QAR at its rate; another currency is refused", () => {
  const usd = { ...enquiry, quote_options: [{ ...enquiry.quote_options[0], currency: "USD", fx_rate: 3.64 }] };
  const inUsd = buildClientQuoteSnapshot(usd, [7], "USD");
  assert.ok(Array.isArray(inUsd));
  assert.equal(inUsd[0].total, 700);
  const inQar = buildClientQuoteSnapshot(usd, [7], "QAR");
  assert.ok(Array.isArray(inQar));
  assert.deepEqual(inQar[0].lines, [{ label: "Freight", selling: 2002 }, { label: "Handling", selling: 546 }]);
  assert.equal(inQar[0].total, 2548);
  assert.deepEqual(buildClientQuoteSnapshot(usd, [7], "EUR"), { error: "Option 1 is in USD: send it in USD or QAR" });
});
