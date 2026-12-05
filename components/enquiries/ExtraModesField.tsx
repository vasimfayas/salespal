"use client";

import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { LocationPicker } from "@/components/enquiries/LocationPicker";
import { JobRefSelect, ModeEquipmentFields, type EquipmentInput } from "@/components/enquiries/ModeEquipmentFields";
import { useHomeRoute } from "@/hooks/useHomeRoute";
import type { EnquiryCompany } from "@/types/company";
import { clearanceJobRefs, isClearanceJobRef, optionalRouteEnd, isReefer, type ExtraMode } from "@/types/enquiry";

/** An extra mode as typed: its own route, job ref and equipment (strings while editing; sent to the API as-is). */
export type ExtraModeInput = EquipmentInput & { mode: string; from: string; to: string; job_ref: string };

const MODE_LABEL: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };
const MAX_EXTRA_MODES = 2;

const emptyExtraMode = (mode: string): ExtraModeInput => ({
  mode, from: "", to: "", job_ref: "", service_type: "", containers: [], container_temps: {}, reefer_temp: "", gauge: "", truck_type: "",
});

/** A saved extra mode back into form input. */
export function extraModeInput(m: ExtraMode): ExtraModeInput {
  const containers = m.containers ?? [];
  return {
    mode: m.mode,
    from: m.from,
    to: m.to,
    job_ref: m.job_ref,
    service_type: m.service_type ?? "",
    containers,
    container_temps: Object.fromEntries(containers.filter((c) => c.temps?.length).map((c) => [c.type, c.temps!.map(String)])),
    // A single reefer (no counts) or a reefer truck keeps its one temperature.
    reefer_temp: m.reefer_temp !== null && (!containers.length || !isReefer(m.service_type)) ? String(m.reefer_temp) : "",
    gauge: m.gauge ?? "",
    truck_type: m.truck_type ?? "",
  };
}

/**
 * "Also quote": other modes the client wants priced on this enquiry, each with its own route (home-port autofill like
 * the main route), job ref and equipment. Cargo is shared with the main mode.
 */
export function ExtraModesField({
  mainMode,
  direction,
  company,
  value,
  onChange,
}: {
  mainMode: string;
  direction: string;
  /** For the home-port autofill; undefined when editing. */
  company: EnquiryCompany | undefined;
  value: ExtraModeInput[];
  /** Gets the latest list, so two cards autofilling in one render don't overwrite each other. */
  onChange: (next: (prev: ExtraModeInput[]) => ExtraModeInput[]) => void;
}) {
  const available = Object.keys(MODE_LABEL).filter((m) => m !== mainMode && !value.some((x) => x.mode === m));
  const update = (mode: string, patch: Partial<ExtraModeInput>) => onChange((list) => list.map((x) => (x.mode === mode ? { ...x, ...patch } : x)));
  return (
    <div className="space-y-3">
      {value.map((m) => (
        <ExtraModeCard
          key={m.mode}
          value={m}
          clash={m.mode === mainMode}
          direction={direction}
          company={company}
          onChange={(patch) => update(m.mode, patch)}
          onRemove={() => onChange((list) => list.filter((x) => x.mode !== m.mode))}
        />
      ))}
      {value.length < MAX_EXTRA_MODES && available.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {available.map((m) => (
            <Button key={m} type="button" variant="secondary" size="sm" onClick={() => onChange((list) => [...list, emptyExtraMode(m)])}>
              <Plus /> Also quote {MODE_LABEL[m]}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

function ExtraModeCard({
  value: m,
  clash,
  direction,
  company,
  onChange,
  onRemove,
}: {
  value: ExtraModeInput;
  /** The main mode was switched to this mode. */
  clash: boolean;
  direction: string;
  company: EnquiryCompany | undefined;
  onChange: (patch: Partial<ExtraModeInput>) => void;
  onRemove: () => void;
}) {
  const id = `enq-extra-${m.mode}`;
  useHomeRoute(company, m.mode, direction, m, onChange);
  const optionalEnd = optionalRouteEnd(m.job_ref, direction);
  return (
    <section aria-labelledby={`${id}-title`} className="space-y-4 rounded-control border border-border p-3">
      <div className="flex items-center justify-between gap-2">
        <h5 id={`${id}-title`} className="text-sm font-semibold text-foreground">
          Also quote · {MODE_LABEL[m.mode]}
        </h5>
        <Button type="button" variant="ghost" size="sm" onClick={onRemove} aria-label={`Remove ${MODE_LABEL[m.mode]}`} className="hover:bg-danger-soft hover:text-danger-foreground">
          <Trash2 /> Remove
        </Button>
      </div>
      {clash && (
        <p role="alert" className="rounded-control bg-danger-soft px-3 py-2 text-sm text-danger-foreground">
          {MODE_LABEL[m.mode]} is now the main mode. Remove it here or pick another main mode.
        </p>
      )}
      <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <LocationPicker id={`${id}-from`} label={optionalEnd === "from" ? "From (optional)" : "From"} required={optionalEnd !== "from"} inline mode={m.mode} value={m.from} onChange={(from) => onChange({ from })} placeholder="Origin" />
        <ArrowRight className="mb-3 hidden size-4 text-muted-foreground sm:block" aria-hidden />
        <LocationPicker id={`${id}-to`} label={optionalEnd === "to" ? "To (optional)" : "To"} required={optionalEnd !== "to"} inline mode={m.mode} value={m.to} onChange={(to) => onChange({ to })} placeholder="Destination" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <JobRefSelect id={`${id}-job-ref`} mode={m.mode} value={m.job_ref} onChange={(job_ref) => onChange({ job_ref })} />
        <div className="rounded-control border border-border p-3">
          <Switch
            id={`${id}-clearance-only`}
            label="Clearance only"
            description={`Sets job ref ${clearanceJobRefs[m.mode]}`}
            checked={isClearanceJobRef(m.job_ref)}
            onChange={(on) => onChange({ job_ref: on ? clearanceJobRefs[m.mode] : "" })}
          />
        </div>
      </div>
      <ModeEquipmentFields idPrefix={id} mode={m.mode} value={m} onChange={onChange} />
    </section>
  );
}
