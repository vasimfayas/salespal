/**
 * Reads the details of a commercial registration out of the PDF's text (unpdf in the browser gives the text). Built
 * on the MOCI "Summary of commercial registry info" PDF, with plain "Label: value" text as a fallback; null for
 * anything not found. A scan has no text, so everything is null.
 */
export type CrDetails = {
  cr_no: string | null;
  trade_name: string | null;
  expiry_date: string | null;
  established_date: string | null;
  capital: number | null;
  sme_class: string | null;
  /** Total share of the partners of Qatari nationality, from the owners table. */
  qatari_percent: number | null;
};

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const NEXT_LABEL = /\s*(?:Registration|Expiry|Expiration|Commercial|C\.?R\.?\s*No|Legal|Capital|Nationality|Address|Status|Date|رقم|تاريخ)/i;
const DMY = /(\d{1,2})\/(\d{1,2})\/(\d{4})/;

function isoDate(y: number, m: number, d: number) {
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date.toISOString().slice(0, 10) : null;
}

const dmy = (s: string) => {
  const m = s.match(DMY);
  return m ? isoDate(+m[3], +m[2], +m[1]) : null;
};

/** The first date in `s`: yyyy-mm-dd, dd/mm/yyyy (Qatar order) or 5-Jun-2027. */
function firstDate(s: string) {
  const m = s.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})|(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})|(\d{1,2})[-\s]([A-Za-z]{3,9})[-\s,]+(\d{4})/);
  if (!m) return null;
  if (m[1]) return isoDate(+m[1], +m[2], +m[3]);
  if (m[4]) return isoDate(+m[6], +m[5], +m[4]);
  const month = MONTHS.indexOf(m[8].slice(0, 3).toLowerCase());
  return month < 0 ? null : isoDate(+m[9], month + 1, +m[7]);
}

const amount = (s: string | undefined) => (s ? Number(s.replace(/,/g, "")) : null);

export function parseCrText(raw: string): CrDetails {
  // NFKC turns Arabic presentation forms (what PDFs hold) into plain letters; Arabic-Indic digits to 0-9.
  const text = raw.normalize("NFKC").replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

  const crNo =
    text.match(/(?:Commercial\s+Registration\s+(?:No|Number)|C\.?\s?R\.?\s*(?:No|Number)|رقم\s+السجل(?:\s+التجاري)?)\.?\s*[:：]?\s*(\d[\d-]{2,15}\d)/i) ??
    // MOCI: "135015 رقم السجل" on the line above "C.R Number".
    text.match(/(\d{3,10})[^\d\n]{0,40}\n\s*C\.?\s?R\.?\s*Number/i);

  const name = text.match(/Trade\s+Name\s*[:：]?\s*([^\n]+)/i) ?? text.match(/Commercial\s+Name\s*\n\s*([^\n]+)/i);
  const tradeName = name ? name[1].split(NEXT_LABEL)[0].trim().slice(0, 120) : "";

  // MOCI: the values row runs Est. date, expiry date and capital together ("19/06/201913/12/20291,000,0000").
  const row = text.match(/(\d{1,2}\/\d{1,2}\/\d{4})\s*(\d{1,2}\/\d{1,2}\/\d{4})\s*(\d{1,3}(?:,\d{3})+)?/);
  const rowDates = row ? [dmy(row[1]), dmy(row[2])].filter((d): d is string => !!d).sort() : [];
  const expiryAt = text.search(/Expiry\s+Date|Expiration\s+Date|Date\s+of\s+Expiry|Valid\s+Until|تاريخ\s+(?:ال)?انتهاء/i);
  const estAt = text.search(/Est(?:\.|ablishment|ablished)\s*Date|Date\s+of\s+Establishment/i);

  // Owners table: "<Nationality> <percent> <ID number>" per partner, before the directors (who have no percent).
  const owners = text.split(/Directors\s+Names/i)[0];
  const shares = [...owners.matchAll(/^(?:Active\s+)?([A-Za-z][A-Za-z ]*?)\s+(\d{1,3}(?:\.\d+)?)\s+\d{6,}/gm)].map((m) => ({ nationality: m[1].trim().toLowerCase(), pct: Number(m[2]) }));
  const qatari = shares.filter((s) => s.nationality === "qatar" || s.nationality === "qatari").reduce((sum, s) => sum + s.pct, 0);

  const sme = text.match(/SME\s+Classification[\s\S]{0,80}?\b(Micro|Small|Medium|Large)\b/i);

  return {
    cr_no: crNo ? crNo[1] : null,
    trade_name: tradeName || null,
    expiry_date: rowDates.length === 2 ? rowDates[1] : expiryAt < 0 ? null : firstDate(text.slice(expiryAt, expiryAt + 80)),
    established_date: rowDates.length === 2 ? rowDates[0] : estAt < 0 ? null : firstDate(text.slice(estAt, estAt + 80)),
    capital: amount(row?.[3]) ?? amount(text.match(/Capital\s*[:：]?\s*(\d[\d,]*\d)/i)?.[1]),
    sme_class: sme ? sme[1][0].toUpperCase() + sme[1].slice(1).toLowerCase() : null,
    qatari_percent: shares.length ? Math.min(100, qatari) : null,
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

const SME_CLASSES = ["Micro", "Small", "Medium", "Large"];

/**
 * The client's CR fields to save from the details the browser read (JSON form field). Only valid, found values are
 * returned, so a partial read never clears what's already saved.
 */
export function crProfileData(value: unknown) {
  let d: Record<string, unknown>;
  try {
    d = typeof value === "string" ? JSON.parse(value) : {};
  } catch {
    return {};
  }
  if (!d || typeof d !== "object") return {};
  const est = typeof d.established_date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.established_date) ? new Date(`${d.established_date}T00:00:00Z`) : null;
  const num = (v: unknown, max: number) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= max ? v : null);
  const capital = num(d.capital, 1e13);
  const pct = num(d.qatari_percent, 100);
  return {
    ...(est && !Number.isNaN(est.getTime()) && { cr_established_date: est }),
    ...(capital !== null && { cr_capital: capital }),
    ...(typeof d.sme_class === "string" && SME_CLASSES.includes(d.sme_class) && { cr_sme_class: d.sme_class }),
    ...(pct !== null && { cr_qatari_percent: pct }),
  };
}

/** "6 years" / "8 months" since the established date. */
export function companyAge(date: string | Date, now = Date.now()) {
  const months = Math.floor((now - new Date(date).getTime()) / (30.44 * 86_400_000));
  return months >= 12 ? `${Math.floor(months / 12)} year${months >= 24 ? "s" : ""}` : `${Math.max(0, months)} month${months === 1 ? "" : "s"}`;
}
