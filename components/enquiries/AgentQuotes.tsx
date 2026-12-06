"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, FileText, Pencil, Plus, Trash2 } from "lucide-react";
import { useSession } from "next-auth/react";
import { SendQuoteDialog } from "@/components/enquiries/SendQuoteDialog";
import { Button } from "@/components/ui/Button";
import { DialogBody, DialogFooter } from "@/components/ui/dialog";
import { controlBase, controlHeight, labelClass } from "@/components/ui/field-styles";
import { QuoteLinesField, quoteLinesPayload } from "@/components/enquiries/QuoteLinesField";
import { emptyQuoteLine, filledQuoteLines, linesInBase, quoteTotals, type QuoteLine, type QuoteLineInput } from "@/lib/quote-lines";
import { currencyTypes, DEFAULT_CURRENCY } from "@/types/shipping-rate";
import { cn, formatAmount, titleCase } from "@/lib/utils";
import { agentMatchesRoute } from "@/lib/agents";
import { useLocations } from "@/hooks/useLocations";
import { groupOptions, optionTitle } from "@/lib/quote-option-groups";
import type { EnquiryListItem } from "@/types/enquiry";

type Option = EnquiryListItem["quote_options"][number];
type Draft = { id: number | null; agentId: string; mode: string; lines: QuoteLineInput[]; currency: string; rate: string };
type AgentOption = { id: number; name: string; country: string | null; modes: string[]; is_top: boolean };

const sameLines = (a: QuoteLine[], b: QuoteLine[]) =>
  a.length === b.length && a.every((l, i) => l.label === b[i].label && l.cost === b[i].cost && l.selling === b[i].selling);

async function send(url: string, method: string, body?: unknown) {
  const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}

/**
 * Quote / requote dialog body: options (charge lines with cost and selling) listed under their agent, several per
 * agent; the agent is optional and can be assigned later. Using one copies its lines into the enquiry's quote via the
 * stage action (option_id).
 */
export function AgentQuotes({
  enquiry,
  mode,
  onClose,
  onSaved,
  onChanged,
}: {
  enquiry: EnquiryListItem;
  mode: "quote" | "requote";
  onClose: () => void;
  /** The enquiry was (re)quoted with a chosen option. */
  onSaved: (msg: string) => void;
  /** An option was added / changed / removed (refresh the list behind the dialog). */
  onChanged: () => void;
}) {
  const [options, setOptions] = useState<Option[]>(enquiry.quote_options);
  // Top agents first, then by name (the API's order).
  const [agents, setAgents] = useState<AgentOption[] | null>(null);
  const places = useLocations();
  const [draft, setDraft] = useState<Draft | null>(() => (enquiry.quote_options.length ? null : { id: null, agentId: "", mode: enquiry.mode, lines: [emptyQuoteLine()], currency: DEFAULT_CURRENCY, rate: "" }));
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pdfOpen, setPdfOpen] = useState(false);
  // A new option starts in the currency and rate of the last one saved (agents usually quote in the same one).
  const lastFx = () => {
    const last = options[options.length - 1];
    return last ? { currency: last.currency, rate: last.currency === DEFAULT_CURRENCY ? "" : String(last.fx_rate) } : { currency: DEFAULT_CURRENCY, rate: "" };
  };
  // The client quotation (PDF / email) is for sales roles; operations only price.
  const canSendQuote = useSession().data?.user.role_id !== 5;

  useEffect(() => {
    let live = true;
    fetch(`/api/agents?org_id=${enquiry.company.id}`)
      .then((res) => (res.ok ? res.json() : { agents: [] }))
      .then((data) => live && setAgents(data.agents ?? []))
      .catch(() => live && setAgents([]));
    return () => {
      live = false;
    };
  }, [enquiry.company.id]);

  // An agent who replied to the rate request: their rate starts the first line's cost.
  // The mode the agent was asked to price (a new option for them starts on it).
  const modes = [enquiry.mode, ...enquiry.extra_modes.map((m) => m.mode)];
  // A mode removed since the request was sent falls back to the main one.
  const replyMode = (agentId: string) => {
    const asked = enquiry.agent_requests.find((r) => String(r.agent_id) === agentId)?.mode;
    return asked && modes.includes(asked) ? asked : enquiry.mode;
  };
  const replyCost = (agentId: string) => enquiry.agent_requests.find((r) => String(r.agent_id) === agentId && r.cost !== null)?.cost ?? null;
  const pickAgent = (agentId: string) =>
    setDraft((d) => {
      if (!d) return d;
      const cost = replyCost(agentId);
      const untouched = d.lines.length === 1 && !d.lines[0].label && d.lines[0].cost === "" && d.lines[0].selling === "";
      return { ...d, agentId, mode: d.id === null ? replyMode(agentId) : d.mode, lines: untouched && cost !== null ? [{ label: "Freight", cost: String(cost), selling: "" }] : d.lines };
    });

  async function saveDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!draft) return;
    setBusy("save");
    setError(null);
    try {
      const foreign = draft.currency !== DEFAULT_CURRENCY;
      const body = { agent_id: draft.agentId ? Number(draft.agentId) : null, mode: draft.mode, lines: quoteLinesPayload(draft.lines), currency: draft.currency, fx_rate: foreign ? Number(draft.rate) : 1 };
      const base = `/api/enquiries/${enquiry.id}/quote-options`;
      const res = draft.id ? await send(`${base}/${draft.id}`, "PATCH", body) : await send(base, "POST", body);
      const lines = body.lines;
      const { cost, selling } = quoteTotals(lines);
      const saved: Option = {
        id: draft.id ?? res.option.id,
        agent_id: body.agent_id,
        agent: body.agent_id === null ? null : agents?.find((a) => a.id === body.agent_id)?.name ?? options.find((o) => o.id === draft.id)?.agent ?? "Agent",
        mode: body.mode,
        lines,
        cost,
        selling,
        currency: body.currency,
        fx_rate: body.fx_rate,
        updated_at: new Date().toISOString(),
      };
      setOptions((os) => (draft.id ? os.map((o) => (o.id === draft.id ? saved : o)) : [...os, saved]));
      setDraft(null);
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the option");
    } finally {
      setBusy(null);
    }
  }

  async function remove(o: Option & { number: number }) {
    if (!confirm(`Delete ${optionTitle(o)}?`)) return;
    setBusy(`del-${o.id}`);
    setError(null);
    try {
      await send(`/api/enquiries/${enquiry.id}/quote-options/${o.id}`, "DELETE");
      setOptions((os) => os.filter((x) => x.id !== o.id));
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't delete the option");
    } finally {
      setBusy(null);
    }
  }

  async function use(o: Option & { number: number }) {
    setBusy(`use-${o.id}`);
    setError(null);
    try {
      await send(`/api/enquiries/${enquiry.id}/stage`, "POST", { action: mode, option_id: o.id });
      onSaved(`${enquiry.ref} ${mode === "quote" ? "quoted" : "requoted"} with ${optionTitle(o)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't use this option");
      setBusy(null);
    }
  }

  // Same split as "Send to agent": agents for this mode in the origin country first, then everyone else.
  const suggested = places ? (agents ?? []).filter((a) => agentMatchesRoute(a, enquiry, places)) : [];
  const others = (agents ?? []).filter((a) => !suggested.includes(a));
  const agentOption = (a: AgentOption) => {
    const cost = replyCost(String(a.id));
    return (
      <option key={a.id} value={a.id}>
        {a.is_top ? "★ " : ""}
        {a.name}
        {a.country ? ` · ${a.country}` : ""}
        {cost !== null ? ` · replied ${formatAmount(cost)}` : ""}
      </option>
    );
  };
  const route = `${titleCase(enquiry.mode)} · ${enquiry.from}`;

  // Top agents first (the API's order), then other agents by name, then options without an agent.
  const groups = groupOptions(options, (agents ?? []).map((a) => a.id));
  // The enquiry holds the option's lines converted to QAR.
  const inUse = (o: Option) => enquiry.selected_quote_option_id === o.id && sameLines(linesInBase(o.lines, o.fx_rate), enquiry.quote_lines);
  const draftTotals = draft ? filledQuoteLines(draft.lines).length > 0 : false;

  if (draft) {
    return (
      <form onSubmit={saveDraft} className="flex min-h-0 flex-1 flex-col">
        <DialogBody className="space-y-4">
          {error && <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm text-danger-foreground">{error}</p>}
          <label className="block">
            <span className={labelClass}>Agent (optional)</span>
            <select autoFocus value={draft.agentId} onChange={(e) => pickAgent(e.target.value)} className={cn(controlBase, controlHeight, "cursor-pointer")}>
              <option value="">{agents === null ? "Loading agents…" : "No agent yet"}</option>
              {draft.agentId && agents && !agents.some((a) => String(a.id) === draft.agentId) && (
                <option value={draft.agentId}>{options.find((o) => o.id === draft.id)?.agent ?? "Previous agent"}</option>
              )}
              {suggested.length > 0 ? (
                <>
                  <optgroup label={`Suggested for ${route}`}>{suggested.map(agentOption)}</optgroup>
                  {others.length > 0 && <optgroup label="Other agents">{others.map(agentOption)}</optgroup>}
                </>
              ) : (
                others.map(agentOption)
              )}
            </select>
          </label>
          {modes.length > 1 && (
            <label className="block">
              <span className={labelClass}>Mode</span>
              <select value={draft.mode} onChange={(e) => setDraft({ ...draft, mode: e.target.value })} className={cn(controlBase, controlHeight, "cursor-pointer capitalize")}>
                {modes.map((m) => (
                  <option key={m} value={m}>
                    {titleCase(m)}
                    {m === enquiry.mode ? " (main)" : ""}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className={labelClass}>Currency</span>
              <select value={draft.currency} onChange={(e) => setDraft({ ...draft, currency: e.target.value })} className={cn(controlBase, controlHeight, "cursor-pointer")}>
                {currencyTypes.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            {draft.currency !== DEFAULT_CURRENCY && (
              <label className="block">
                <span className={labelClass}>
                  Rate: 1 {draft.currency} = ? {DEFAULT_CURRENCY}
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  required
                  min="0.000001"
                  step="any"
                  value={draft.rate}
                  onChange={(e) => setDraft({ ...draft, rate: e.target.value })}
                  placeholder="e.g. 3.64"
                  className={cn(controlBase, controlHeight, "tabular-nums")}
                />
              </label>
            )}
          </div>
          <QuoteLinesField lines={draft.lines} onChange={(lines) => setDraft({ ...draft, lines })} required />
          {draft.currency !== DEFAULT_CURRENCY && Number(draft.rate) > 0 && (
            <InBase lines={filledQuoteLines(draft.lines).map((l) => ({ label: l.label, cost: Number(l.cost) || 0, selling: Number(l.selling) || 0 }))} rate={Number(draft.rate)} />
          )}
        </DialogBody>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={() => (options.length ? setDraft(null) : onClose())} disabled={busy === "save"}>
            {options.length ? "Back to options" : "Cancel"}
          </Button>
          <Button type="submit" loading={busy === "save"} disabled={!draftTotals}>
            Save option
          </Button>
        </DialogFooter>
      </form>
    );
  }

  return (
    <>
      <DialogBody className="space-y-3">
        {error && <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm text-danger-foreground">{error}</p>}
        <p className="text-sm text-muted-foreground">Add options under each agent (or without one), then choose the option to use for this enquiry.</p>
        {groups.map((g) => (
          <div key={g.agentId ?? "none"} className="space-y-2">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-1">
              <h3 className="text-sm font-semibold text-foreground">{g.agent ?? "No agent yet"}</h3>
              <Button type="button" variant="ghost" size="sm" onClick={() => setDraft({ id: null, agentId: g.agentId ? String(g.agentId) : "", mode: replyMode(g.agentId ? String(g.agentId) : ""), lines: [emptyQuoteLine()], ...lastFx() })}>
                <Plus /> Add option
              </Button>
            </div>
        {g.options.map((o) => {
          const used = inUse(o);
          return (
            <section key={o.id} className={cn("rounded-control border p-3", used ? "border-primary bg-primary-soft/30" : "border-border")}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  Option {o.number}
                  {modes.length > 1 && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase text-muted-foreground">{o.mode ?? enquiry.mode}</span>
                  )}
                  {enquiry.client_choice?.option_id === o.id && (
                    <span className="rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success-foreground">Client&apos;s choice</span>
                  )}
                  {used && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                      <CheckCircle2 className="size-3" /> In use
                    </span>
                  )}
                </h4>
                <span className="flex gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Edit ${optionTitle(o)}`}
                    title="Edit"
                    onClick={() => setDraft({ id: o.id, agentId: o.agent_id ? String(o.agent_id) : "", mode: o.mode ?? enquiry.mode, lines: o.lines.map((l) => ({ label: l.label, cost: String(l.cost), selling: String(l.selling) })), currency: o.currency, rate: o.currency === DEFAULT_CURRENCY ? "" : String(o.fx_rate) })}
                  >
                    <Pencil />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${optionTitle(o)}`}
                    title={used ? "In use: choose another option first" : "Delete"}
                    disabled={enquiry.selected_quote_option_id === o.id}
                    loading={busy === `del-${o.id}`}
                    onClick={() => remove(o)}
                    className="hover:bg-danger-soft hover:text-danger-foreground"
                  >
                    <Trash2 />
                  </Button>
                </span>
              </div>
              <table className="w-full text-sm">
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="pb-1 text-left font-medium">Charge</th>
                    <th scope="col" className="pb-1 text-right font-medium">Cost ({o.currency})</th>
                    <th scope="col" className="pb-1 text-right font-medium">Selling ({o.currency})</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {o.lines.map((l, i) => (
                    <tr key={i}>
                      <td className="py-0.5 text-foreground">{l.label}</td>
                      <td className="py-0.5 text-right text-foreground">{formatAmount(l.cost)}</td>
                      <td className="py-0.5 text-right text-foreground">{formatAmount(l.selling)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-sm">
                <span className="tabular-nums text-muted-foreground">
                  Cost {formatAmount(o.cost)} · Selling <span className="font-semibold text-foreground">{formatAmount(o.selling)}</span> · Profit{" "}
                  <span className={cn("font-semibold", o.selling - o.cost < 0 ? "text-danger-foreground" : "text-success-foreground")}>
                    {formatAmount(o.selling - o.cost)}
                  </span>
                </span>
                {o.currency !== DEFAULT_CURRENCY && <InBase lines={o.lines} rate={o.fx_rate} className="w-full" />}
                {!used && (
                  <Button type="button" size="sm" loading={busy === `use-${o.id}`} disabled={busy !== null} onClick={() => use(o)}>
                    Use this option
                  </Button>
                )}
              </div>
            </section>
          );
        })}
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => setDraft({ id: null, agentId: "", mode: enquiry.mode, lines: [emptyQuoteLine()], ...lastFx() })}>
            <Plus /> Add agent
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={() => setDraft({ id: null, agentId: "", mode: enquiry.mode, lines: [emptyQuoteLine()], ...lastFx() })}>
            <Plus /> Add option without agent
          </Button>
        </div>
      </DialogBody>
      <DialogFooter>
        <Button type="button" variant="secondary" onClick={onClose}>
          Close
        </Button>
        {canSendQuote && options.length > 0 && (
          <Button type="button" onClick={() => setPdfOpen(true)}>
            <FileText /> Quote PDF
          </Button>
        )}
      </DialogFooter>
      {/* Options saved in this dialog aren't in the enquiry prop until the list refreshes. */}
      <SendQuoteDialog enquiry={{ ...enquiry, quote_options: options }} open={pdfOpen} onClose={() => setPdfOpen(false)} onSent={onChanged} />
    </>
  );
}

/** QAR equivalent of lines typed in another currency (what the enquiry gets when the option is used). */
function InBase({ lines, rate, className }: { lines: QuoteLine[]; rate: number; className?: string }) {
  const t = quoteTotals(linesInBase(lines, rate));
  return (
    <p className={cn("rounded-control bg-muted px-3 py-2 text-xs tabular-nums text-muted-foreground", className)}>
      In {DEFAULT_CURRENCY} at {rate}: cost {formatAmount(t.cost)} · selling <span className="font-semibold text-foreground">{formatAmount(t.selling)}</span> · profit{" "}
      <span className={cn("font-semibold", t.profit < 0 ? "text-danger-foreground" : "text-success-foreground")}>{formatAmount(t.profit)}</span>
    </p>
  );
}
