import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCrText } from "../lib/cr-extract";

const NONE = { cr_no: null, trade_name: null, expiry_date: null, established_date: null, capital: null, sme_class: null, qatari_percent: null };

// Text unpdf gives for a MOCI "Summary of commercial registry info" PDF (names and IDs made up).
const MOCI = `Summary of commercial registry info
W.L.L. Legal form
135015 ﺭﻗﻢ ﺍﻟﺴﺠﻞ
C.R Number
Commercial Name
Tata Fly Shipping
SME Classification
ﺗﺼﻨﻴﻒ ﺍﻟﻤﻨﺸﺄﺓﺻﻐﻴﺮﺓ Small
Est. DateExpiry Date
CapitalC.R Status
Nationality
Active
19/06/201913/12/20291,000,0000
Active QATAR
Percentage
Owner Name or Partners
Active
INDIA 49 28300000001 ﺣﻨﻴﻔﻪ
PARTNER ONE
Active
Qatar 51 26300000002 ﻣﺤﻤﺪ
PARTNER TWO
Directors Names
Qatar 26300000002 ﻣﺤﻤﺪ
PARTNER TWO
29/10/2026 Print Date`;

test("MOCI CR: CR no., name, established, expiry, capital, SME class and Qatari share", () => {
  assert.deepEqual(parseCrText(MOCI), {
    cr_no: "135015",
    trade_name: "Tata Fly Shipping",
    expiry_date: "2029-12-13",
    established_date: "2019-06-19",
    capital: 1000000,
    sme_class: "Small",
    qatari_percent: 51,
  });
});

test("CR text: number, trade name and expiry (dd/mm/yyyy) from English labels", () => {
  const text = "State of Qatar Ministry of Commerce\nCommercial Registration No. : 123456\nTrade Name: Doha Traders W.L.L\nRegistration Date 01/02/2020\nExpiry Date: 31/01/2027\n";
  assert.deepEqual(parseCrText(text), { ...NONE, cr_no: "123456", trade_name: "Doha Traders W.L.L", expiry_date: "2027-01-31" });
});

test("CR text: Arabic labels and Arabic-Indic digits", () => {
  const text = "رقم السجل التجاري: ٩٨٧٦٥ تاريخ الانتهاء ١٥/٠٣/٢٠٢٨";
  assert.deepEqual(parseCrText(text), { ...NONE, cr_no: "98765", expiry_date: "2028-03-15" });
});

test("CR text: ISO and month-name dates; registration date is not taken as expiry", () => {
  assert.equal(parseCrText("Registration Date 2020-01-01 Expiry date 2027-06-30").expiry_date, "2027-06-30");
  assert.equal(parseCrText("Date of Expiry: 5-Jun-2027").expiry_date, "2027-06-05");
  assert.equal(parseCrText("Registration Date 01/01/2020").expiry_date, null);
});

test("CR text: nothing recognisable (a scan) gives all nulls; impossible dates are refused", () => {
  assert.deepEqual(parseCrText(""), NONE);
  assert.equal(parseCrText("Expiry Date 31/02/2027").expiry_date, null);
});

test("CR PDF: unpdf reads a text PDF and the details come out", async () => {
  const { PDFDocument, StandardFonts } = await import("pdf-lib");
  const { pdfText } = await import("../lib/cr-extract");
  const doc = await PDFDocument.create();
  const page = doc.addPage();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  ["Commercial Registration No. : 123456", "Trade Name: Doha Traders W.L.L", "Expiry Date: 31/01/2027"].forEach((line, i) => page.drawText(line, { x: 50, y: 700 - i * 20, size: 12, font }));
  const file = new File([(await doc.save()) as Uint8Array<ArrayBuffer>], "cr.pdf", { type: "application/pdf" });
  const text = await pdfText(file);
  assert.ok(text);
  assert.deepEqual(parseCrText(text), { ...NONE, cr_no: "123456", trade_name: "Doha Traders W.L.L", expiry_date: "2027-01-31" });
});

test("CR profile to save: valid values kept, found-nothing and bad values skipped (never wipes)", async () => {
  const { crProfileData } = await import("../lib/cr-extract");
  assert.deepEqual(crProfileData(JSON.stringify({ established_date: "2019-06-19", capital: 1000000, sme_class: "Small", qatari_percent: 51 })), {
    cr_established_date: new Date("2019-06-19T00:00:00Z"),
    cr_capital: 1000000,
    cr_sme_class: "Small",
    cr_qatari_percent: 51,
  });
  assert.deepEqual(crProfileData(JSON.stringify({ established_date: null, capital: -5, sme_class: "<b>", qatari_percent: 140 })), {});
  assert.deepEqual(crProfileData("not json"), {});
  assert.deepEqual(crProfileData(null), {});
});
