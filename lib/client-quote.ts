import { randomBytes } from "node:crypto";
import { groupOptions } from "@/lib/quote-option-groups";
import { withMode } from "@/lib/mode-view";
import { readQuoteLines } from "@/lib/quote-lines";
import { equipmentLabel, type EnquiryListItem } from "@/types/enquiry";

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
};

export const CLIENT_QUOTE_DEFAULT_DAYS = 14;
export const newClientQuoteToken = () => randomBytes(24).toString("base64url");
export const clientQuotePath = (token: string) => `/quote/${token}`;

type SnapshotEnquiry = Pick<EnquiryListItem, "mode" | "from" | "to" | "service_type" | "truck_type" | "containers" | "extra_modes" | "quote_options">;

/**
 * The chosen options frozen for the client, numbered 1, 2… in the order the dialog lists them (by agent, then no agent),
 * each with its own mode's route and equipment. Only label + selling per line is copied, so cost can't leak.
 */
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
      from: shown.from,
      to: shown.to,
      equipment: equipmentLabel(shown) || null,
      lines,
      total: Math.round(lines.reduce((sum, l) => sum + l.selling, 0) * 100) / 100,
    };
  });
}
