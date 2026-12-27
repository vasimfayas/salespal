"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Loader2, Plus, Trash2, Zap } from "lucide-react";
import { ClientPicker } from "@/components/clients/ClientPicker";
import { LocationPicker } from "@/components/enquiries/LocationPicker";
import { Button } from "@/components/ui/Button";
import { Modal, ModalFooter, ModalHeader } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { clearanceJobRefs, containersLabel, truckTypeLabels, truckTypes, type ContainerCount } from "@/types/enquiry";
import { ChoiceChips, ContainerChips } from "@/components/enquiries/ModeEquipmentFields";
import { clientStatusLabel } from "@/types/client";
import type { EnquiryCompany } from "@/types/company";
import { enquiryCompany, useHomeRoute } from "@/hooks/useHomeRoute";

const MODES = [
  { value: "sea", label: "Sea" },
  { value: "air", label: "Air" },
  { value: "land", label: "Road" },
];
const modeLabel = (mode: string) => MODES.find((m) => m.value === mode)?.label ?? mode;
const MAX_EXTRA_MODES = 2;
type QuickExtra = { mode: string; from: string; to: string };

/** "Also quote" in a quick enquiry: another mode with its own optional route (home place filled in). */
function QuickExtraRoute({ value, company, direction, onChange, onRemove }: { value: QuickExtra; company: EnquiryCompany | undefined; direction: string; onChange: (patch: Partial<QuickExtra>) => void; onRemove: () => void }) {
  useHomeRoute(company, value.mode, direction, value, onChange);
  const id = `quick-extra-${value.mode}`;
  return (
    <section aria-label={`Also quote ${modeLabel(value.mode)}`} className="space-y-3 rounded-control border border-border p-3">
      <div className="flex items-center justify-between gap-2">
        <h5 className="text-sm font-semibold text-foreground">Also quote · {modeLabel(value.mode)}</h5>
        <Button type="button" variant="ghost" size="sm" onClick={onRemove} aria-label={`Remove ${modeLabel(value.mode)}`} className="hover:bg-danger-soft hover:text-danger-foreground">
          <Trash2 /> Remove
        </Button>
      </div>
      <LocationPicker id={`${id}-from`} label="From (optional)" inline mode={value.mode} value={value.from} onChange={(from) => onChange({ from })} placeholder="Origin" />
      <LocationPicker id={`${id}-to`} label="To (optional)" inline mode={value.mode} value={value.to} onChange={(to) => onChange({ to })} placeholder="Destination" />
    </section>
  );
}

/**
 * Quick enquiry: client, mode(s) and route only, so the salesman gets an enquiry ref to reply to the client's email with.
 * It's saved as "Details pending" and can't be quoted or sent until the full form is completed.
 */
export function QuickEnquiryDialog({
  open,
  onClose,
  companies,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  companies: EnquiryCompany[];
  onCreated: (message: string) => void;
}) {
  const [client, setClient] = useState<{ id: number; name: string; org_id?: number } | null>(null);
  const [orgId, setOrgId] = useState("");
  const [mode, setMode] = useState("sea");
  const [direction, setDirection] = useState("import");
  const [clearanceOnly, setClearanceOnly] = useState(false);
  const [containers, setContainers] = useState<ContainerCount[]>([]);
  const [truckType, setTruckType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [extras, setExtras] = useState<QuickExtra[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ref, setRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const company = open && !ref ? enquiryCompany(companies, orgId, client?.org_id) : undefined;
  useHomeRoute(company, mode, direction, { from, to }, (r) => {
    if (r.from !== undefined) setFrom(r.from);
    if (r.to !== undefined) setTo(r.to);
  });

  const close = () => {
    onClose();
    setClient(null);
    setOrgId("");
    setMode("sea");
    setDirection("import");
    setClearanceOnly(false);
    setContainers([]);
    setTruckType("");
    setFrom("");
    setTo("");
    setExtras([]);
    setError(null);
    setRef(null);
    setCopied(false);
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!client) return setError("Select a client");
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quick: true, client_id: client.id, org_id: orgId ? Number(orgId) : null, mode, direction, from, to, clearance_only: clearanceOnly, containers: mode === "sea" ? containers : [], truck_type: mode === "land" ? truckType : "", extra_modes: extras }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Couldn't save the enquiry (server error ${res.status})`);
      setRef(data.enquiry.ref);
      onCreated(data.client_status ? `${data.enquiry.ref} created · client moved to ${clientStatusLabel(data.client_status)}` : `${data.enquiry.ref} created`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't save the enquiry");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open={open} onClose={close}>
      {ref ? (
        <div className="space-y-4">
          <ModalHeader title="Enquiry ref ready" onClose={close} description="Use it in your reply. Fill in the full details later with Complete details." />
          <div className="flex items-center gap-2">
            <input readOnly value={ref} aria-label="Enquiry ref" onFocus={(e) => e.target.select()} className="h-10 min-w-0 flex-1 rounded-control border border-input bg-subtle px-3 font-mono text-sm font-semibold text-foreground" />
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={async () => {
                await navigator.clipboard.writeText(ref);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              }}
            >
              {copied ? <CheckCircle2 /> : <Copy />} {copied ? "Copied" : "Copy ref"}
            </Button>
          </div>
          <ModalFooter>
            <Button type="button" onClick={close}>
              Done
            </Button>
          </ModalFooter>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <ModalHeader
            title="Quick enquiry"
            onClose={close}
            description="Get an enquiry ref now. It can't be quoted or sent to agents until you complete the details."
          />
          {error && (
            <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
              {error}
            </p>
          )}
          <div>
            <label htmlFor="quick-client" className="mb-1.5 block text-sm font-medium text-foreground">
              Client
            </label>
            <ClientPicker id="quick-client" required value={client} onChange={setClient} />
          </div>
          {companies.length > 1 && (
            <Select id="quick-company" label="Company" value={orgId} onChange={(e) => setOrgId(e.target.value)}>
              <option value="">Client&apos;s company</option>
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          )}
          <Select
            id="quick-mode"
            label="Mode"
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              setExtras((list) => list.filter((x) => x.mode !== e.target.value));
            }}
          >
            {MODES.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </Select>
          <div role="radiogroup" aria-label="Import or export" className="grid grid-cols-2 gap-1 rounded-control bg-muted p-1">
            {(["import", "export"] as const).map((d) => (
              <label
                key={d}
                className={`flex cursor-pointer items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold capitalize transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25 ${direction === d ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
              >
                <input type="radio" name="quick-direction" value={d} checked={direction === d} onChange={() => setDirection(d)} className="sr-only" />
                {d}
              </label>
            ))}
          </div>
          {mode === "sea" && (
            <div>
              <span className="mb-1.5 block text-sm font-medium text-foreground">
                Containers (optional){containers.length > 0 && <span className="ml-1 font-semibold">· {containersLabel(containers)}</span>}
              </span>
              <ContainerChips value={containers} onChange={setContainers} />
            </div>
          )}
          {mode === "land" && (
            <fieldset>
              <legend className="mb-1.5 text-sm font-medium text-foreground">Truck type (optional)</legend>
              <ChoiceChips
                name="quick-truck-type"
                value={truckType}
                onChange={setTruckType}
                options={[{ value: "", label: "Not decided" }, ...truckTypes.map((t) => ({ value: t, label: truckTypeLabels[t] }))]}
              />
            </fieldset>
          )}
          <div className="rounded-control border border-border p-3">
            <Switch
              id="quick-clearance-only"
              label="Clearance only"
              description={`Sets job ref ${clearanceJobRefs[mode]}`}
              checked={clearanceOnly}
              onChange={setClearanceOnly}
            />
          </div>
          <LocationPicker id="quick-from" label="From (optional)" inline mode={mode} value={from} onChange={setFrom} placeholder="Origin port, airport or city" />
          <LocationPicker id="quick-to" label="To (optional)" inline mode={mode} value={to} onChange={setTo} placeholder="Destination port, airport or city" />
          {extras.map((x) => (
            <QuickExtraRoute
              key={x.mode}
              value={x}
              company={company}
              direction={direction}
              onChange={(patch) => setExtras((list) => list.map((e) => (e.mode === x.mode ? { ...e, ...patch } : e)))}
              onRemove={() => setExtras((list) => list.filter((e) => e.mode !== x.mode))}
            />
          ))}
          {extras.length < MAX_EXTRA_MODES && (
            <div className="flex flex-wrap gap-2">
              {MODES.filter((m) => m.value !== mode && !extras.some((x) => x.mode === m.value)).map((m) => (
                <Button key={m.value} type="button" variant="secondary" size="sm" onClick={() => setExtras((list) => [...list, { mode: m.value, from: "", to: "" }])}>
                  <Plus /> Also quote {m.label}
                </Button>
              ))}
            </div>
          )}
          <ModalFooter>
            <Button type="button" variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? <Loader2 className="animate-spin" /> : <Zap />} Get enquiry ref
            </Button>
          </ModalFooter>
        </form>
      )}
    </Modal>
  );
}
