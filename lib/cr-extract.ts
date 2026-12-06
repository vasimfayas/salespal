/**
 * Reads the CR number, trade name and expiry date out of the text of a commercial registration PDF (unpdf in the
 * browser gives the text). Labels in English or Arabic; null for anything not found. A scan has no text, so all null.
 * shortcut: label patterns are a guess at the MOCI layout, tune them against real CRs if fields come back empty.
 */
export type CrDetails = { cr_no: string | null; trade_name: string | null; expiry_date: string | null };

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const NEXT_LABEL = /\s*(?:Registration|Expiry|Expiration|Commercial|C\.?R\.?\s*No|Legal|Capital|Nationality|Address|Status|Date|رقم|تاريخ)/i;

function isoDate(y: number, m: number, d: number) {
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date.toISOString().slice(0, 10) : null;
}

/** The first date in `s`: yyyy-mm-dd, dd/mm/yyyy (Qatar order) or 5-Jun-2027. */
function firstDate(s: string) {
  const m = s.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})|(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})|(\d{1,2})[-\s]([A-Za-z]{3,9})[-\s,]+(\d{4})/);
  if (!m) return null;
  if (m[1]) return isoDate(+m[1], +m[2], +m[3]);
  if (m[4]) return isoDate(+m[6], +m[5], +m[4]);
  const month = MONTHS.indexOf(m[8].slice(0, 3).toLowerCase());
  return month < 0 ? null : isoDate(+m[9], month + 1, +m[7]);
}

export function parseCrText(raw: string): CrDetails {
  // Arabic-Indic digits to 0-9.
  const text = raw.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const crNo = text.match(/(?:Commercial\s+Registration\s+(?:No|Number)|C\.?\s?R\.?\s*(?:No|Number)|رقم\s+السجل(?:\s+التجاري)?)\.?\s*[:：]?\s*(\d[\d-]{2,15}\d)/i);
  const expiryAt = text.search(/Expiry\s+Date|Expiration\s+Date|Date\s+of\s+Expiry|Valid\s+Until|تاريخ\s+(?:ال)?انتهاء/i);
  const name = text.match(/Trade\s+Name\s*[:：]?\s*([^\n]+)/i);
  const tradeName = name ? name[1].split(NEXT_LABEL)[0].trim().slice(0, 120) : "";
  return {
    cr_no: crNo ? crNo[1] : null,
    trade_name: tradeName || null,
    expiry_date: expiryAt < 0 ? null : firstDate(text.slice(expiryAt, expiryAt + 80)),
  };
}

/** Text of a PDF file, all pages (browser). Null when it can't be read. */
export async function pdfText(file: File): Promise<string | null> {
  try {
    const { extractText, getDocumentProxy } = await import("unpdf");
    const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
    return (await extractText(pdf, { mergePages: true })).text;
  } catch {
    return null;
  }
}
