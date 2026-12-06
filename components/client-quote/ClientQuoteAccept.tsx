"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { ClientQuoteOption } from "@/lib/client-quote";

const MODE_NAME: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };

/** The client's choice on their quote link: one radio card per option (charges with selling price, total), then accept. */
export function ClientQuoteAccept({ token, companyName, options, readOnly }: { token: string; companyName: string; options: ClientQuoteOption[]; readOnly?: boolean }) {
  const [choice, setChoice] = useState<number | null>(options.length === 1 ? options[0].option_id : null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<ClientQuoteOption | null>(null);
  const money = (currency: string, n: number) => `${currency} ${new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (choice === null) return setError("Pick the option you'd like");
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/client-quote/${encodeURIComponent(token)}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ option_id: choice }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Couldn't send your choice. Please try again.");
      setDone(options.find((o) => o.option_id === choice) ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send your choice. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div role="status" className="animate-page-in rounded-card border border-border bg-card p-8 text-center shadow-card">
        <CheckCircle2 className="mx-auto size-10 text-success-foreground" aria-hidden />
        <h2 className="mt-3 text-lg font-semibold text-foreground">Thank you, you chose Option {done.number}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{companyName} will confirm the booking with you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset className="space-y-3" disabled={readOnly}>
        <legend className="sr-only">Options</legend>
        {options.map((o) => {
          const checked = choice === o.option_id;
          return (
            <label
              key={o.option_id}
              className={cn(
                "block rounded-card border bg-card shadow-card has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25",
                readOnly ? "border-border" : "cursor-pointer",
                !readOnly && (checked ? "border-primary ring-1 ring-primary" : "border-border hover:border-border-strong"),
              )}
            >
              <div className="flex items-start gap-3 border-b border-border px-5 py-3">
                {!readOnly && <input type="radio" name="option" value={o.option_id} checked={checked} onChange={() => setChoice(o.option_id)} className="mt-1 size-4 accent-primary" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    Option {o.number} · {MODE_NAME[o.mode] ?? o.mode}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {o.from} → {o.to}
                    {o.equipment && ` · ${o.equipment}`}
                  </p>
                </div>
                <p className="text-base font-semibold tabular-nums text-foreground">{money(o.currency, o.total)}</p>
              </div>
              <table className="w-full text-sm">
                <caption className="sr-only">Charges for option {o.number}</caption>
                <tbody className="divide-y divide-border">
                  {o.lines.map((l, i) => (
                    <tr key={i}>
                      <th scope="row" className="px-5 py-2 text-left font-normal text-foreground">
                        {l.label}
                      </th>
                      <td className="px-5 py-2 text-right tabular-nums text-foreground">{money(o.currency, l.selling)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </label>
          );
        })}
      </fieldset>
      {!readOnly && (
        <>
          {error && (
            <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
              {error}
            </p>
          )}
          <Button type="submit" loading={saving} disabled={choice === null} className="w-full sm:w-auto">
            Accept selected option
          </Button>
        </>
      )}
    </form>
  );
}
