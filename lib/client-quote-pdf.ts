import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";
import type { ClientQuoteOption } from "@/lib/client-quote";
import { formatDate } from "@/lib/utils";

const MODE_NAME: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };

/**
 * The quotation the client gets (attached to the email and downloadable): per option its mode, route, equipment and
 * each charge with its selling price and the total. Built only from the snapshot, so it never has cost or agent.
 * Same A4 layout and colours as the enquiry form PDF.
 */
export async function buildClientQuotePdf(q: {
  companyName: string;
  logo: Uint8Array | null;
  clientName: string;
  ref: string;
  validUntil: string;
  options: ClientQuoteOption[];
}): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`Quotation ${q.ref}`);
  doc.setCreator("SalesPal");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const ACCENT = rgb(0.06, 0.45, 0.43);
  const INK = rgb(0.1, 0.12, 0.16);
  const MUTED = rgb(0.42, 0.45, 0.5);
  const LINE = rgb(0.72, 0.75, 0.79);
  const W = 595.28;
  const H = 841.89;
  const M = 36;
  const CW = W - M * 2;
  const BOTTOM = M + 30;

  // Standard fonts only cover WinAnsi; drop characters they can't draw (e.g. Arabic names) instead of failing.
  const charset = new Set(font.getCharacterSet());
  const safe = (s: string) => [...s].filter((c) => charset.has(c.codePointAt(0)!)).join("").trim();
  const money = (currency: string, n: number) => `${currency} ${new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;

  let logo: PDFImage | null = null;
  if (q.logo) logo = await doc.embedPng(q.logo).catch(() => doc.embedJpg(q.logo!).catch(() => null));

  let page: PDFPage = doc.addPage([W, H]);
  let y = H - M;
  const text = (s: string, x: number, yy: number, size = 9, f: PDFFont = font, color = INK) => page.drawText(safe(s), { x, y: yy, size, font: f, color });
  const right = (s: string, xRight: number, yy: number, size = 9, f: PDFFont = font, color = INK) =>
    text(s, xRight - f.widthOfTextAtSize(safe(s), size), yy, size, f, color);
  const footer = () => text(`Valid until ${formatDate(q.validUntil)} · ${q.companyName}`, M, M, 8, font, MUTED);
  const ensure = (height: number) => {
    if (y - height >= BOTTOM) return;
    footer();
    page = doc.addPage([W, H]);
    y = H - M;
  };

  // Header: logo or company name, then the quotation details.
  if (logo) {
    const s = logo.scaleToFit(140, 48);
    page.drawImage(logo, { x: M, y: y - s.height, width: s.width, height: s.height });
    y -= s.height + 10;
  } else {
    text(q.companyName, M, y - 14, 16, bold);
    y -= 28;
  }
  text("QUOTATION", M, y - 12, 14, bold, ACCENT);
  right(q.ref, W - M, y - 12, 11, bold);
  y -= 28;
  text(`For ${q.clientName}`, M, y, 10);
  right(`Valid until ${formatDate(q.validUntil)}`, W - M, y, 10);
  y -= 22;

  for (const o of q.options) {
    ensure(70 + o.lines.length * 16);
    page.drawRectangle({ x: M, y: y - 16, width: CW, height: 18, color: ACCENT });
    text(`OPTION ${o.number} · ${(MODE_NAME[o.mode] ?? o.mode).toUpperCase()}`, M + 8, y - 11, 9, bold, rgb(1, 1, 1));
    y -= 32;
    text(`${o.from}  >  ${o.to}`, M, y, 10, bold);
    if (o.equipment) right(o.equipment, W - M, y, 9, font, MUTED);
    y -= 18;
    text("CHARGE", M, y, 7, bold, MUTED);
    right(`AMOUNT (${o.currency})`, W - M, y, 7, bold, MUTED);
    y -= 6;
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.5, color: LINE });
    y -= 13;
    for (const l of o.lines) {
      ensure(16);
      text(l.label, M, y, 9);
      right(money(o.currency, l.selling), W - M, y, 9);
      y -= 16;
    }
    page.drawLine({ start: { x: M, y: y + 10 }, end: { x: W - M, y: y + 10 }, thickness: 0.5, color: LINE });
    y -= 4;
    text("Total", M, y, 10, bold);
    right(money(o.currency, o.total), W - M, y, 10, bold);
    y -= 26;
  }
  footer();
  return doc.save();
}
