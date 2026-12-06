import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCrText } from "../lib/cr-extract";

test("CR text: number, trade name and expiry (dd/mm/yyyy) from English labels", () => {
  const text = "State of Qatar Ministry of Commerce\nCommercial Registration No. : 123456\nTrade Name: Doha Traders W.L.L\nRegistration Date 01/02/2020\nExpiry Date: 31/01/2027\n";
  assert.deepEqual(parseCrText(text), { cr_no: "123456", trade_name: "Doha Traders W.L.L", expiry_date: "2027-01-31" });
});

test("CR text: Arabic labels and Arabic-Indic digits", () => {
  const text = "رقم السجل التجاري: ٩٨٧٦٥ تاريخ الانتهاء ١٥/٠٣/٢٠٢٨";
  assert.deepEqual(parseCrText(text), { cr_no: "98765", trade_name: null, expiry_date: "2028-03-15" });
});

test("CR text: ISO and month-name dates; registration date is not taken as expiry", () => {
  assert.equal(parseCrText("Registration Date 2020-01-01 Expiry date 2027-06-30").expiry_date, "2027-06-30");
  assert.equal(parseCrText("Date of Expiry: 5-Jun-2027").expiry_date, "2027-06-05");
  assert.equal(parseCrText("Registration Date 01/01/2020").expiry_date, null);
});

test("CR text: nothing recognisable (a scan) gives all nulls; impossible dates are refused", () => {
  assert.deepEqual(parseCrText(""), { cr_no: null, trade_name: null, expiry_date: null });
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
  assert.deepEqual(parseCrText(text), { cr_no: "123456", trade_name: "Doha Traders W.L.L", expiry_date: "2027-01-31" });
});
