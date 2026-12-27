"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import {
  containersLabel,
  ftlTruckTypes,
  gaugeLabels,
  gauges,
  isReefer,
  jobRefNames,
  jobRefs,
  MAX_CONTAINERS_PER_TYPE,
  needsGauge,
  primaryContainer,
  readContainers,
  REEFER_TEMP_MAX,
  REEFER_TEMP_MIN,
  seaContainerTypes,
  seaOtherServiceTypes,
  seaServiceTypeCodes,
  seaServiceTypeLabels,
  sharedTruckTypes,
  truckTypeLabels,
  type ContainerCount,
  type JobRef,
  type SeaContainerType,
} from "@/types/enquiry";

/** The equipment part of a mode as typed (strings while editing), shared by the main mode and each extra mode. */
export type EquipmentInput = {
  service_type: string;
  containers: ContainerCount[];
  /** °C per reefer container, as typed: { "40rf": ["-18", "4"] }. */
  container_temps: Record<string, string[]>;
  reefer_temp: string;
  gauge: string;
  truck_type: string;
};

/** Job ref codes grouped by the mode they belong to (first letter of the code). */
const JOB_REF_GROUPS: { mode: string; label: string; codes: JobRef[] }[] = [
  { mode: "air", label: "Air", codes: jobRefs.filter((c) => c.startsWith("A")) },
  { mode: "sea", label: "Sea", codes: jobRefs.filter((c) => c.startsWith("S")) },
  { mode: "land", label: "Road / land", codes: jobRefs.filter((c) => c.startsWith("R") || c.startsWith("L")) },
  { mode: "other", label: "Other", codes: jobRefs.filter((c) => !/^[ASRL]/.test(c)) },
];
export const jobRefGroupsFor = (mode: string) => JOB_REF_GROUPS.filter((g) => g.mode === mode || g.mode === "other");

/** Job ref picker showing only the mode's codes (plus mode-neutral ones like Warehouse Storage). */
export function JobRefSelect({ id, mode, value, onChange }: { id: string; mode: string; value: string; onChange: (value: string) => void }) {
  return (
    <Select id={id} label="Job ref" required value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Select job ref…</option>
      {jobRefGroupsFor(mode).map((g) => (
        <optgroup key={g.mode} label={g.label}>
          {g.codes.map((code) => (
            <option key={code} value={code}>
              {code} — {jobRefNames[code]}
            </option>
          ))}
        </optgroup>
      ))}
    </Select>
  );
}

/** Radio chips: one click to choose, real radio inputs so the browser's `required` check still works. */
export function ChoiceChips({
  name,
  value,
  onChange,
  options,
  required,
  columns = "grid-cols-2 sm:grid-cols-3",
}: {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: React.ReactNode; hint?: string }[];
  required?: boolean;
  columns?: string;
}) {
  return (
    <div className={cn("grid gap-2", columns)}>
      {options.map((o, i) => {
        const checked = value === o.value;
        return (
          <label
            key={o.value}
            className={cn(
              "press relative flex cursor-pointer flex-col rounded-control border px-3 py-2 text-left has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25",
              checked ? "border-primary bg-primary-soft text-primary-soft-foreground" : "border-border bg-card hover:border-border-strong hover:bg-subtle",
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={checked}
              required={required && i === 0}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <span className={cn("text-sm font-medium", checked ? "text-primary-soft-foreground" : "text-foreground")}>{o.label}</span>
            {o.hint && <span className={cn("text-xs", checked ? "text-primary-soft-foreground/80" : "text-muted-foreground")}>{o.hint}</span>}
          </label>
        );
      })}
    </div>
  );
}

/** FCL container chips with a − qty + stepper each (tap a chip to add one). */
export function ContainerChips({ value, onChange }: { value: ContainerCount[]; onChange: (value: ContainerCount[]) => void }) {
  const qtyOf = (t: SeaContainerType) => value.find((c) => c.type === t)?.qty ?? 0;
  const setQty = (t: SeaContainerType, qty: number) => {
    const n = Math.max(0, Math.min(MAX_CONTAINERS_PER_TYPE, qty));
    onChange(readContainers([...value.filter((c) => c.type !== t), ...(n > 0 ? [{ type: t, qty: n }] : [])]));
  };
  const step = "press flex size-7 cursor-pointer items-center justify-center rounded-full border border-primary/40 bg-card text-primary hover:bg-primary-soft disabled:opacity-40";
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {seaContainerTypes.map((t) => {
        const qty = qtyOf(t);
        const code = seaServiceTypeCodes[t];
        const hint = seaServiceTypeLabels[t].split("— ")[1];
        if (qty === 0) {
          return (
            <button
              key={t}
              type="button"
              onClick={() => setQty(t, 1)}
              aria-label={`Add a ${code} container`}
              className="press flex cursor-pointer items-center justify-between gap-2 rounded-control border border-border bg-card px-3 py-2 text-left hover:border-border-strong hover:bg-subtle"
            >
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">{code}</span>
                <span className="block truncate text-xs text-muted-foreground">{hint}</span>
              </span>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground" aria-hidden>
                <Plus className="size-3.5" />
              </span>
            </button>
          );
        }
        return (
          <div key={t} className="flex items-center justify-between gap-2 rounded-control border border-primary bg-primary-soft px-3 py-2">
            <span className="min-w-0">
              <span className="block text-sm font-medium text-primary-soft-foreground">{code}</span>
              <span className="block truncate text-xs text-primary-soft-foreground/80">{hint}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <button type="button" className={step} onClick={() => setQty(t, qty - 1)} aria-label={`One less ${code}`}>
                <Minus className="size-3.5" />
              </button>
              <input
                aria-label={`Number of ${code} containers`}
                inputMode="numeric"
                value={qty}
                onChange={(e) => setQty(t, Number(e.target.value.replace(/\D/g, "")) || 0)}
                className="w-8 bg-transparent text-center text-sm font-semibold tabular-nums text-primary-soft-foreground outline-none"
              />
              <button type="button" className={step} onClick={() => setQty(t, qty + 1)} disabled={qty >= MAX_CONTAINERS_PER_TYPE} aria-label={`One more ${code}`}>
                <Plus className="size-3.5" />
              </button>
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Keeps one temperature slot per reefer container when counts change (new ones copy the last temperature). */
function resizeTemps(containers: ContainerCount[], temps: Record<string, string[]>) {
  const next: Record<string, string[]> = {};
  for (const c of containers) {
    if (!isReefer(c.type)) continue;
    const cur = temps[c.type] ?? [];
    next[c.type] = Array.from({ length: c.qty }, (_, i) => cur[i] ?? cur[cur.length - 1] ?? "");
  }
  return next;
}

/** One °C field per reefer type, or one per container when they run at different temperatures. */
function ReeferTemps({ idPrefix, containers, temps, onChange }: { idPrefix: string; containers: ContainerCount[]; temps: Record<string, string[]>; onChange: (temps: Record<string, string[]>) => void }) {
  const reefers = containers.filter((c) => isReefer(c.type));
  // Types switched to a field per container (on by default when the saved temperatures differ).
  const [split, setSplit] = useState<Set<string>>(() => new Set(reefers.filter((c) => new Set(temps[c.type] ?? []).size > 1).map((c) => c.type)));
  if (!reefers.length) return null;
  const set = (type: string, values: string[]) => onChange({ ...temps, [type]: values });
  const field = (id: string, label: string, value: string, onValue: (v: string) => void) => (
    <Input
      key={id}
      id={id}
      label={label}
      type="number"
      required
      min={REEFER_TEMP_MIN}
      max={REEFER_TEMP_MAX}
      step="0.1"
      inputMode="decimal"
      value={value}
      onChange={(e) => onValue(e.target.value)}
      placeholder="e.g. -18 frozen, 4 chilled"
    />
  );
  return (
    <div className="animate-page-in space-y-3">
      {reefers.map((c) => {
        const code = seaServiceTypeCodes[c.type];
        const values = temps[c.type] ?? Array(c.qty).fill("");
        const perContainer = c.qty > 1 && split.has(c.type);
        return (
          <div key={c.type} className="rounded-control border border-border p-3">
            <div className="grid gap-3 sm:grid-cols-3">
              {perContainer
                ? values.map((v, i) => field(`${idPrefix}-temp-${c.type}-${i}`, `${code} #${i + 1}, °C`, v, (nv) => set(c.type, values.map((x, j) => (j === i ? nv : x)))))
                : field(`${idPrefix}-temp-${c.type}`, c.qty > 1 ? `${code} temperature (all ${c.qty}), °C` : `${code} temperature, °C`, values[0] ?? "", (nv) => set(c.type, Array(c.qty).fill(nv)))}
            </div>
            {c.qty > 1 && (
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={perContainer}
                  onChange={(e) => {
                    const next = new Set(split);
                    if (e.target.checked) next.add(c.type);
                    else {
                      next.delete(c.type);
                      set(c.type, Array(c.qty).fill(values[0] ?? ""));
                    }
                    setSplit(next);
                  }}
                  className="size-4 accent-primary"
                />
                Different temperature per container
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 text-xs font-medium text-muted-foreground">{children}</p>;
}

/**
 * Equipment for one mode: sea takes container counts (a temperature per reefer, a gauge for open tops) or another
 * service; land takes a truck type (a temperature for a reefer truck); air has none. `idPrefix` keeps ids and radio
 * names unique when several modes are on one form.
 */
export function ModeEquipmentFields({ idPrefix, mode, value, onChange }: { idPrefix: string; mode: string; value: EquipmentInput; onChange: (patch: Partial<EquipmentInput>) => void }) {
  const reeferTempField = (
    <div className="animate-page-in sm:w-64">
      <Input
        id={`${idPrefix}-reefer-temp`}
        label="Reefer temperature, °C"
        type="number"
        required
        min={REEFER_TEMP_MIN}
        max={REEFER_TEMP_MAX}
        step="0.1"
        inputMode="decimal"
        value={value.reefer_temp}
        onChange={(e) => onChange({ reefer_temp: e.target.value })}
        placeholder="e.g. -18 frozen, 4 chilled"
      />
    </div>
  );
  if (mode === "sea") {
    return (
      <>
        <div>
          <GroupLabel>
            Containers (FCL){value.containers.length > 0 && <span className="ml-1 font-semibold text-foreground">· {containersLabel(value.containers)}</span>}
          </GroupLabel>
          <ContainerChips
            value={value.containers}
            onChange={(containers) => onChange({ containers, service_type: primaryContainer(containers) ?? "", container_temps: resizeTemps(containers, value.container_temps) })}
          />
          {/* Native "required" for the equipment choice: containers or one of the other services. */}
          <input
            tabIndex={-1}
            aria-hidden
            required
            value={value.service_type}
            onChange={() => {}}
            onInvalid={(e) => e.currentTarget.setCustomValidity("Add a container or pick another service")}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            className="pointer-events-none absolute h-0 w-0 opacity-0"
          />
        </div>
        <div>
          <GroupLabel>Other services</GroupLabel>
          <ChoiceChips
            name={`${idPrefix}-service-type`}
            value={value.service_type}
            onChange={(service_type) => onChange({ service_type, containers: [] })}
            columns="grid-cols-2 sm:grid-cols-3"
            options={seaOtherServiceTypes.map((t) => ({ value: t, label: seaServiceTypeCodes[t], hint: t === "lcl" ? "Less than container load" : undefined }))}
          />
        </div>
        {/* Reefer containers: a temperature each (two reefers can run at different temperatures). */}
        <ReeferTemps idPrefix={idPrefix} containers={value.containers} temps={value.container_temps} onChange={(container_temps) => onChange({ container_temps })} />
        {isReefer(value.service_type) && !value.containers.length && reeferTempField}
        {needsGauge(value.service_type, value.containers) && (
          <div className="animate-page-in">
            <GroupLabel>Gauge</GroupLabel>
            <ChoiceChips
              name={`${idPrefix}-gauge`}
              required
              value={value.gauge}
              onChange={(gauge) => onChange({ gauge })}
              columns="grid-cols-2 sm:w-96"
              options={gauges.map((g) => ({ value: g, label: gaugeLabels[g] }))}
            />
          </div>
        )}
      </>
    );
  }
  if (mode === "land") {
    return (
      <>
        <div>
          <GroupLabel>Full truckload (FTL)</GroupLabel>
          <ChoiceChips
            name={`${idPrefix}-truck-type`}
            required
            value={value.truck_type}
            onChange={(truck_type) => onChange({ truck_type })}
            options={ftlTruckTypes.map((t) => ({ value: t, label: truckTypeLabels[t] }))}
          />
        </div>
        <div>
          <GroupLabel>Shared</GroupLabel>
          <ChoiceChips
            name={`${idPrefix}-truck-type`}
            value={value.truck_type}
            onChange={(truck_type) => onChange({ truck_type })}
            options={sharedTruckTypes.map((t) => ({ value: t, label: "LTL", hint: "Less than truckload" }))}
          />
        </div>
        {value.truck_type === "reefer" && reeferTempField}
      </>
    );
  }
  return null;
}
