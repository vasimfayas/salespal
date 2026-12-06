import { groupOptions } from "@/lib/quote-option-groups";
import { withMode } from "@/lib/mode-view";
import { readQuoteLines } from "@/lib/quote-lines";
import { equipmentLabel, routePlace, type EnquiryListItem } from "@/types/enquiry";

/** One option as the client sees it: never cost, profit or the agent. */
export type ClientQuoteOption = {
  option_id: number;
  number: number;
  mode: string;
  from: string;
  to: string;
  equipment: string | null;
  lines: { label: string; selling: number }[];
  total: number;
  /** The option's own currency, as the agent quoted it (never converted). */
  currency: string;
};

export const CLIENT_QUOTE_DEFAULT_DAYS = 14;
/** Stages a quote can be sent to the client and accepted in: as soon as there are saved options, until confirmed or lost. */
export const CLIENT_QUOTE_STATUSES = ["inquiry_received", "with_agent", "quoted", "revision_requested"];
// Web crypto, so this file stays importable from client components (the dialog previews the snapshot).
export const newClientQuoteToken = () => Buffer.from(crypto.getRandomValues(new Uint8Array(24))).toString("base64url");
export const clientQuotePath = (token: string) => `/quote/${token}`;

type SnapshotEnquiry = Pick<EnquiryListItem, "mode" | "from" | "to" | "service_type" | "truck_type" | "containers" | "extra_modes" | "quote_options">;

/**
 * The chosen options frozen for the client, numbered 1, 2… in the order the dialog lists them (by agent, then no agent),
 * each with its own mode's route and equipment. Only label + selling per line is copied, so cost can't leak.
 */
/** Each option is offered in its own currency, as typed, so options in USD and QAR can sit side by side. */
export function buildClientQuoteSnapshot(enquiry: SnapshotEnquiry, optionIds: number[]): ClientQuoteOption[] | { error: string } {
  if (!optionIds.length) return { error: "Pick at least one option" };
  if (optionIds.some((id) => !enquiry.quote_options.some((o) => o.id === id))) return { error: "An option no longer exists" };
  const ordered = groupOptions(enquiry.quote_options, []).flatMap((g) => g.options).filter((o) => optionIds.includes(o.id));
  return ordered.map((o, i) => {
    const shown = withMode(enquiry, enquiry.extra_modes.find((m) => m.mode === o.mode && m.mode !== enquiry.mode));
    const lines = readQuoteLines(o.lines).map((l) => ({ label: l.label, selling: l.selling }));
    return {
      option_id: o.id,
      number: i + 1,
      mode: shown.mode,
      // A clearance-only import may have no origin.
      from: routePlace(shown.from),
      to: routePlace(shown.to),
      equipment: equipmentLabel(shown) || null,
      lines,
      total: Math.round(lines.reduce((sum, l) => sum + l.selling, 0) * 100) / 100,
      currency: o.currency,
    };
  });
}

const MODE_NAME: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const money = (currency: string, n: number) => `${currency} ${new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;

/** Body of "Send quote to client" / "Download PDF" (`needsEmail` false for the download). `today` is YYYY-MM-DD. */
export function parseClientQuoteRequest(body: Record<string, unknown>, today: string, needsEmail: boolean) {
  const optionIds = [...new Set((Array.isArray(body.option_ids) ? body.option_ids : []).map(Number).filter((n) => Number.isInteger(n) && n > 0))];
  const validUntil = String(body.valid_until ?? "");
  const email = String(body.email ?? "").trim();
  if (!optionIds.length) return { error: "Pick at least one option" } as const;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(validUntil) || Number.isNaN(Date.parse(validUntil))) return { error: "Enter the valid until date" } as const;
  if (validUntil < today) return { error: "Valid until must be today or later" } as const;
  if (needsEmail && (!EMAIL.test(email) || email.length > 254)) return { error: "Enter a valid email address" } as const;
  return { data: { option_ids: optionIds, valid_until: validUntil, email } } as const;
}

/** One line per option for the email's {{options}}. */
export const clientQuoteSummary = (options: ClientQuoteOption[]) =>
  options.map((o) => `Option ${o.number} · ${MODE_NAME[o.mode] ?? o.mode}, ${o.from} → ${o.to}: ${money(o.currency, o.total)}`).join("\n");

/** Why a client quote link can't be accepted, or null. Valid through the whole `valid_until` day (UTC). */
export function clientQuoteProblem(q: { valid_until: Date; superseded_at: Date | null; accepted_at: Date | null }, enquiryStatus: string, now: Date): string | null {
  if (q.accepted_at) return "You've already accepted an option.";
  if (q.superseded_at) return "This quote has been replaced by a newer one.";
  if (now.getTime() >= q.valid_until.getTime() + 86_400_000) return "This quote has expired. Ask your contact for a new one.";
  if (!CLIENT_QUOTE_STATUSES.includes(enquiryStatus)) return "This quote is no longer open.";
  return null;
}

/** A stored snapshot back as options (anything malformed is dropped). */
/** Stored snapshot back to options; ones sent before per-option currency take the quotation's (`fallbackCurrency`). */
export function readClientQuoteOptions(value: unknown, fallbackCurrency: string): ClientQuoteOption[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((o): o is ClientQuoteOption => !!o && typeof o === "object" && Number.isInteger(o.option_id) && Array.isArray(o.lines))
    .map((o) => ({ ...o, currency: typeof o.currency === "string" && o.currency ? o.currency : fallbackCurrency }));
}

/** "Client chose Option 2 · Sea": the accepted option of the enquiry's latest accepted quote, or null. */
export function clientChoiceOf(q: { options: unknown; accepted_option_id: number | null; accepted_at: Date | null } | undefined) {
  if (!q?.accepted_at) return null;
  const o = (Array.isArray(q.options) ? q.options : []).find((x) => x?.option_id === q.accepted_option_id);
  return o ? { option_id: o.option_id as number, number: o.number as number, mode: o.mode as string, at: q.accepted_at.toISOString() } : null;
}
