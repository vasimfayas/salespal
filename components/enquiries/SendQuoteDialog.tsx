"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Copy, Download, Loader2, MailWarning, Send } from "lucide-react";
import { EmailTemplateEditor } from "@/components/email/EmailTemplateEditor";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Dialog, DialogBody, DialogContent, DialogFooter } from "@/components/ui/dialog";
import { useEmailJobs } from "@/hooks/useEmailJobs";
import { buildClientQuoteSnapshot, CLIENT_QUOTE_DEFAULT_DAYS, clientQuoteSummary } from "@/lib/client-quote";
import { templateProblem, type EmailTemplate, type EmailVars } from "@/lib/email-templates";
import { groupOptions, optionTitle } from "@/lib/quote-option-groups";
import { cn, formatAmount } from "@/lib/utils";
import type { EnquiryListItem } from "@/types/enquiry";
import { currencyTypes, DEFAULT_CURRENCY } from "@/types/shipping-rate";

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * "Send quote to client": tick the options to offer (the one in use by default), currency, validity and email. The
 * client gets the PDF and a link to accept one; they never see cost, profit or the agent. "Download PDF only" makes
 * the same PDF to share by hand, without a link or record.
 */
export function SendQuoteDialog({ enquiry, open, onClose, onSent }: { enquiry: EnquiryListItem; open: boolean; onClose: () => void; onSent: () => void }) {
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      {open && <SendQuoteBody enquiry={enquiry} onClose={onClose} onSent={onSent} />}
    </Dialog>
  );
}

function SendQuoteBody({ enquiry, onClose, onSent }: { enquiry: EnquiryListItem; onClose: () => void; onSent: () => void }) {
  const groups = useMemo(() => groupOptions(enquiry.quote_options, []), [enquiry.quote_options]);
  // The option in use; before one is used, every saved option (the client picks).
  const [selected, setSelected] = useState<Set<number>>(
    () => new Set(enquiry.selected_quote_option_id ? [enquiry.selected_quote_option_id] : enquiry.quote_options.map((o) => o.id)),
  );
  // The options' own currency when they share one; else QAR (every option converts to it).
  const [currency, setCurrency] = useState(() => {
    const picked = enquiry.quote_options.filter((o) => selected.has(o.id)).map((o) => o.currency);
    return picked.length && picked.every((c) => c === picked[0]) ? picked[0] : DEFAULT_CURRENCY;
  });
  const [validUntil, setValidUntil] = useState(() => isoDate(new Date(Date.now() + CLIENT_QUOTE_DEFAULT_DAYS * 86_400_000)));
  const [email, setEmail] = useState(enquiry.client_email || enquiry.client_form?.email || "");
  const [saved, setSaved] = useState<EmailTemplate | null>(null);
  const [draft, setDraft] = useState<EmailTemplate | null>(null);
  const [context, setContext] = useState<{ company: string; sender: string; logo_src?: string | null } | null>(null);
  const [busy, setBusy] = useState<"send" | "pdf" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ url: string; email_job_id: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const emailState = useEmailJobs(result ? [result.email_job_id] : []);

  useEffect(() => {
    let live = true;
    fetch(`/api/email-templates?org_id=${enquiry.company.id}&key=client_quote&enquiry_id=${enquiry.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!live || !data.template) return;
        const t = { subject: data.template.subject, body: data.template.body };
        setSaved(t);
        setDraft(t);
        setContext(data.context);
      })
      .catch(() => live && setError("Couldn't load the email"));
    return () => {
      live = false;
    };
  }, [enquiry.company.id, enquiry.id]);

  const ids = [...selected];
  const snapshot = ids.length ? buildClientQuoteSnapshot(enquiry, ids, currency) : [];
  const offered = Array.isArray(snapshot) ? snapshot : [];
  const currencyProblem = Array.isArray(snapshot) ? null : snapshot.error;
  const days = Math.max(1, Math.ceil((Date.parse(validUntil) - Date.parse(isoDate(new Date()))) / 86_400_000));
  const vars: EmailVars = {
    company: context?.company ?? enquiry.company.name,
    ref: enquiry.ref,
    sender: context?.sender ?? "",
    link: `${typeof window === "undefined" ? "" : window.location.origin}/quote/…`,
    valid_days: Number.isFinite(days) ? days : CLIENT_QUOTE_DEFAULT_DAYS,
    logo_src: context?.logo_src,
    options: clientQuoteSummary(offered, currency),
  };
  const edited = !!saved && !!draft && (draft.subject !== saved.subject || draft.body !== saved.body);
  const mailProblem = draft ? templateProblem(draft) : null;
  const payload = { option_ids: ids, currency, valid_until: validUntil, email };

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (mailProblem) return setError(mailProblem);
    setBusy("send");
    setError(null);
    try {
      const res = await fetch(`/api/enquiries/${enquiry.id}/client-quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, ...(edited ? draft : {}) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't send the quote");
      setResult(data);
      onSent();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send the quote");
    } finally {
      setBusy(null);
    }
  }

  async function download() {
    setBusy("pdf");
    setError(null);
    try {
      const res = await fetch(`/api/enquiries/${enquiry.id}/client-quote/pdf`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || "Couldn't make the PDF");
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `Quotation-${enquiry.ref}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't make the PDF");
    } finally {
      setBusy(null);
    }
  }

  if (result) {
    const state = emailState(result.email_job_id);
    return (
      <DialogContent title="Quote sent" description={`${enquiry.ref}: the client can accept one option from the link until ${validUntil}.`}>
        <DialogBody className="space-y-3">
          <p
            aria-live="polite"
            className={cn(
              "flex items-start gap-2 rounded-control px-3 py-2.5 text-sm",
              state === "queued" ? "bg-muted text-foreground" : state === "sent" ? "bg-success-soft text-success-foreground" : "bg-warning-soft text-warning-foreground",
            )}
          >
            {state === "queued" ? <Loader2 size={16} className="mt-0.5 shrink-0 animate-spin" aria-hidden /> : state === "sent" ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden /> : <MailWarning size={16} className="mt-0.5 shrink-0" aria-hidden />}
            {state === "queued" ? `Emailing ${email} in the background. You can close this.` : state === "sent" ? `Emailed to ${email} with the PDF.` : "The email wasn't sent. Copy the link and send it to the client yourself."}
          </p>
          <div className="flex items-center gap-2 rounded-control border border-border p-2">
            <code className="min-w-0 flex-1 truncate text-xs text-muted-foreground">{result.url}</code>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(result.url).then(() => setCopied(true));
              }}
            >
              <Copy /> {copied ? "Copied" : "Copy link"}
            </Button>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button type="button" onClick={onClose}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    );
  }

  return (
    <DialogContent size="lg" title={`Send ${enquiry.ref} quote to client`} description="The client sees each charge with its selling price and the total, never cost, profit or the agent.">
      <form onSubmit={send} className="flex min-h-0 flex-1 flex-col">
        <DialogBody className="min-h-0 flex-1 space-y-4">
          {error && (
            <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
              {error}
            </p>
          )}
          <fieldset>
            <legend className="mb-2 text-xs font-medium text-muted-foreground">Options to offer</legend>
            {enquiry.quote_options.length === 0 ? (
              <p className="rounded-control border border-dashed border-border p-4 text-center text-sm text-muted-foreground">No saved options yet. Add them from Quote first.</p>
            ) : (
              <ul className="divide-y divide-border rounded-control border border-border">
                {groups.flatMap((g) =>
                  g.options.map((o) => (
                    <li key={o.id}>
                      <label className="flex cursor-pointer items-center gap-3 px-3 py-2 text-sm hover:bg-subtle">
                        <input
                          type="checkbox"
                          className="size-4 accent-primary"
                          checked={selected.has(o.id)}
                          onChange={(e) => {
                            const next = new Set(selected);
                            if (e.target.checked) next.add(o.id);
                            else next.delete(o.id);
                            setSelected(next);
                          }}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="font-medium text-foreground">{optionTitle(o)}</span>
                          <span className="ml-2 text-[11px] font-semibold uppercase text-muted-foreground">{o.mode ?? enquiry.mode}</span>
                          {o.id === enquiry.selected_quote_option_id && <span className="ml-2 text-xs text-muted-foreground">(in use)</span>}
                        </span>
                        <span className="tabular-nums text-foreground">
                          {o.currency} {formatAmount(o.selling)}
                        </span>
                      </label>
                    </li>
                  )),
                )}
              </ul>
            )}
          </fieldset>
          <div className="grid gap-3 sm:grid-cols-3">
            <Select id="cq-currency" label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
              {currencyTypes.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
            <Input id="cq-valid" label="Valid until" type="date" required min={isoDate(new Date())} value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
            {currencyProblem && (
              <p role="alert" className="text-sm font-medium text-danger-foreground sm:col-span-3">
                {currencyProblem}
              </p>
            )}
            <Input id="cq-email" label="Client email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@client.com" />
          </div>
          {draft ? (
            <EmailTemplateEditor templateKey="client_quote" subject={draft.subject} body={draft.body} onChange={setDraft} vars={vars} />
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 size={14} className="animate-spin" aria-hidden /> Loading the email…
            </p>
          )}
        </DialogBody>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={onClose} disabled={!!busy}>
            Cancel
          </Button>
          <Button type="button" variant="secondary" onClick={download} loading={busy === "pdf"} disabled={!ids.length || !!currencyProblem || !!busy}>
            <Download /> Download PDF only
          </Button>
          <Button type="submit" loading={busy === "send"} disabled={!ids.length || !email || !!currencyProblem || !!busy}>
            <Send /> Send email + PDF
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
