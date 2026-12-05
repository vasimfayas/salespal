"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Minus, Plane, Plus, Ship, Truck, X, type LucideIcon } from "lucide-react";
import { ClientPicker } from "@/components/clients/ClientPicker";
import { LocationPicker } from "@/components/enquiries/LocationPicker";
import { CargoDimensionsField, emptyPackageLine, type PackageLineInput } from "@/components/enquiries/CargoDimensionsField";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import { QuoteLinesField } from "@/components/enquiries/QuoteLinesField";
import { emptyQuoteLine, type QuoteLineInput } from "@/lib/quote-lines";
import {
  DEFAULT_DIMENSION_UNIT,
  DEFAULT_WEIGHT_UNIT,
  fromKg,
  isDimensionUnit,
  isWeightUnit,
  type DimensionUnit,
  type WeightUnit,
} from "@/lib/freight";
import { cn } from "@/lib/utils";
import type { EnquiryCompany } from "@/types/company";
import { enquiryCompany, useHomeRoute } from "@/hooks/useHomeRoute";
import {
  containersLabel,
  enquiryPaymentModes,
  MAX_CONTAINERS_PER_TYPE,
  primaryContainer,
  readContainers,
  type ContainerCount,
  type SeaContainerType,
  ftlTruckTypes,
  gaugeLabels,
  gauges,
  incotermNames,
  incoterms,
  needsGauge,
  isReefer,
  clearanceJobRefs,
  isClearanceJobRef,
  jobRefNames,
  jobRefs,
  REEFER_TEMP_MAX,
  REEFER_TEMP_MIN,
  seaContainerTypes,
  seaOtherServiceTypes,
  seaServiceTypeCodes,
  seaServiceTypeLabels,
  sharedTruckTypes,
  truckTypeLabels,
  type EnquiryListItem,
  type JobRef,
  type SeaServiceType,
} from "@/types/enquiry";

/* ─── Form state (strings while editing; EnquiriesClient turns it into the API payload) ─── */

const today = () => new Date().toISOString().slice(0, 10);

export const emptyEnquiryForm = () => ({
  enquiry_date: today(),
  mode: "sea",
  direction: "import",
  from: "",
  to: "",
  collection_address: "",
  job_ref: "",
  incoterm: "",
  payment_mode: "cash",
  credit_days: "",
  needs_approval: false,
  clearance: false,
  is_dg: false,
  un_number: "",
  packages: [emptyPackageLine()] as PackageLineInput[],
  dimension_unit: DEFAULT_DIMENSION_UNIT as DimensionUnit,
  actual_weight: "",
  weight_unit: DEFAULT_WEIGHT_UNIT as WeightUnit,
  stackable: "true" as "" | "true" | "false",
  /** Typed when there are no dimensions (otherwise worked out from them). */
  pieces: "",
  cbm: "",
  volumetric_weight: "",
  package_type: "",
  service_type: "",
  /** Sea FCL counts; service_type follows primaryContainer() of these. */
  containers: [] as ContainerCount[],
  /** °C per reefer container, as typed: { "40rf": ["-18", "4"] } (one per container). */
  container_temps: {} as Record<string, string[]>,
  reefer_temp: "",
  gauge: "",
  truck_type: "",
  quote_lines: [emptyQuoteLine()] as QuoteLineInput[],
  notes: "",
});

export type EnquiryFormState = ReturnType<typeof emptyEnquiryForm>;

/** Edit form prefilled from an enquiry (figures are changed through Quote / Offer revised, not here). */
export const enquiryFormFrom = (e: EnquiryListItem): EnquiryFormState => ({
  enquiry_date: e.enquiry_date,
  mode: e.mode,
  direction: e.direction ?? "import",
  from: e.from,
  to: e.to,
  collection_address: e.collection_address ?? "",
  job_ref: e.job_ref ?? "",
  incoterm: e.incoterm ?? "",
  payment_mode: e.payment_mode,
  credit_days: e.credit_days ? String(e.credit_days) : "",
  needs_approval: e.needs_approval,
  clearance: e.clearance,
  is_dg: e.is_dg,
  un_number: e.un_number ?? "",
  packages: e.packages.length
    ? e.packages.map((p) => ({ length: String(p.length), width: String(p.width), height: String(p.height), qty: String(p.qty) }))
    : [emptyPackageLine()],
  dimension_unit: isDimensionUnit(e.dimension_unit) ? e.dimension_unit : DEFAULT_DIMENSION_UNIT,
  // Stored in kg; shown back in the unit it was entered in.
  actual_weight: e.actual_weight === null ? "" : String(Math.round(fromKg(e.actual_weight, isWeightUnit(e.weight_unit) ? e.weight_unit : "kg") * 100) / 100),
  weight_unit: isWeightUnit(e.weight_unit) ? e.weight_unit : DEFAULT_WEIGHT_UNIT,
  stackable: (e.stackable === null ? "" : String(e.stackable)) as "" | "true" | "false",
  // Only typed totals come back as input; with dimensions they're recomputed from the lines.
  pieces: !e.packages.length && e.pieces !== null ? String(e.pieces) : "",
  cbm: !e.packages.length && e.cbm !== null ? String(e.cbm) : "",
  volumetric_weight: !e.packages.length && e.volumetric_weight !== null ? String(e.volumetric_weight) : "",
  package_type: e.package_type ?? "",
  service_type: e.service_type ?? "",
  // Enquiries from before container counts had one container type: that's one container.
  containers: e.containers.length
    ? e.containers
    : seaContainerTypes.includes(e.service_type as SeaContainerType)
      ? [{ type: e.service_type as SeaContainerType, qty: 1 }]
      : [],
  container_temps: Object.fromEntries(
    e.containers.length
      ? e.containers.filter((c) => c.temps?.length).map((c) => [c.type, c.temps!.map(String)])
      : // An older single reefer: its one temperature.
        isReefer(e.service_type) && e.reefer_temp !== null
        ? [[e.service_type!, [String(e.reefer_temp)]]]
        : [],
  ),
  reefer_temp: e.reefer_temp === null ? "" : String(e.reefer_temp),
  gauge: e.gauge ?? "",
  truck_type: e.truck_type ?? "",
  quote_lines: [emptyQuoteLine()],
  notes: e.notes ?? "",
});

/* ─── Option data for the pickers ─── */

const MODES: { value: string; label: string; hint: string; icon: LucideIcon }[] = [
  { value: "sea", label: "Sea", hint: "FCL, LCL, RO-RO", icon: Ship },
  { value: "air", label: "Air", hint: "Air freight", icon: Plane },
  { value: "land", label: "Road", hint: "FTL or LTL trucking", icon: Truck },
];
const MODE_LABEL: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };

/** Job ref codes grouped by the mode they belong to (first letter of the code). */
const JOB_REF_GROUPS: { mode: string; label: string; codes: JobRef[] }[] = [
  { mode: "air", label: "Air", codes: jobRefs.filter((c) => c.startsWith("A")) },
  { mode: "sea", label: "Sea", codes: jobRefs.filter((c) => c.startsWith("S")) },
  { mode: "land", label: "Road / land", codes: jobRefs.filter((c) => c.startsWith("R") || c.startsWith("L")) },
  { mode: "other", label: "Other", codes: jobRefs.filter((c) => !/^[ASRL]/.test(c)) },
];
const jobRefGroupsFor = (mode: string) => JOB_REF_GROUPS.filter((g) => g.mode === mode || g.mode === "other");

const PAYMENT_LABEL: Record<string, string> = { cash: "Cash", card: "Card", credit: "Credit" };

/* ─── Small building blocks ─── */

/** One form section: title + hint on the left (desktop), fields on the right. */
export function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-8 gap-y-3 border-t border-border py-6 first:border-t-0 first:pt-1 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <div>
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        {hint && <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{hint}</p>}
      </div>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}

/** Radio chips: one click to choose, real radio inputs so the browser's `required` check still works. */
function ChoiceChips({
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
function ReeferTemps({ containers, temps, onChange }: { containers: ContainerCount[]; temps: Record<string, string[]>; onChange: (temps: Record<string, string[]>) => void }) {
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
                ? values.map((v, i) => field(`enq-temp-${c.type}-${i}`, `${code} #${i + 1}, °C`, v, (nv) => set(c.type, values.map((x, j) => (j === i ? nv : x)))))
                : field(`enq-temp-${c.type}`, c.qty > 1 ? `${code} temperature (all ${c.qty}), °C` : `${code} temperature, °C`, values[0] ?? "", (nv) => set(c.type, Array(c.qty).fill(nv)))}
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

/* ─── The form ─── */

export function EnquiryForm({
  form,
  setForm,
  editing,
  client,
  setClient,
  companies,
  orgId,
  setOrgId,
  error,
  saving,
  onSubmit,
  onCancel,
  variant = "internal",
  children,
}: {
  form: EnquiryFormState;
  setForm: (next: EnquiryFormState) => void;
  editing: EnquiryListItem | null;
  client?: { id: number; name: string; org_id?: number } | null;
  setClient?: (client: { id: number; name: string; org_id?: number } | null) => void;
  /** Companies the user works for; with more than one they pick which the enquiry is raised under. */
  companies?: EnquiryCompany[];
  /** "" = the client's company. */
  orgId?: string;
  setOrgId?: (orgId: string) => void;
  error: string | null;
  saving: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel?: () => void;
  /** "client": the form a client fills in from an emailed link — shipment details only (no client, payment or quote). */
  variant?: "internal" | "client";
  /** Extra sections after Notes (the client's signature). */
  children?: React.ReactNode;
}) {
  const isClient = variant === "client";
  const patch = (p: Partial<EnquiryFormState>) => setForm({ ...form, ...p });
  const clearanceOnly = isClearanceJobRef(form.job_ref);

  // New enquiry: the company's home place fills To (import) or From (export).
  const homeCompany = isClient || editing ? undefined : enquiryCompany(companies, orgId, client?.org_id);
  useHomeRoute(homeCompany, form.mode, form.direction, form, patch);
  // Only the selected mode's job refs (plus mode-neutral ones like Warehouse Storage).
  const jobRefGroups = jobRefGroupsFor(form.mode);
  const equipment =
    form.mode === "sea" && form.service_type
      ? seaServiceTypeCodes[form.service_type as SeaServiceType]
      : form.mode === "land" && form.truck_type
        ? truckTypeLabels[form.truck_type as keyof typeof truckTypeLabels]
        : null;

  // Set temperature for a sea reefer container or a road reefer trailer.
  const reeferTempField = (
    <div className="animate-page-in sm:w-64">
      <Input
        id="enq-reefer-temp"
        label="Reefer temperature, °C"
        type="number"
        required
        min={REEFER_TEMP_MIN}
        max={REEFER_TEMP_MAX}
        step="0.1"
        inputMode="decimal"
        value={form.reefer_temp}
        onChange={(e) => patch({ reefer_temp: e.target.value })}
        placeholder="e.g. -18 frozen, 4 chilled"
      />
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="flex flex-col">
      {/* Header (pinned) */}
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-card px-6 py-4">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-foreground">{isClient ? "Shipment details" : editing ? `Edit ${editing.ref}` : "New enquiry"}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {isClient
              ? "Tell us what you'd like to ship. Fields marked optional can be left empty."
              : editing
                ? "Correct the shipment details. Cost and profit change through Quote / Offer revised so the history keeps the old figures."
                : "Everything needed to price the shipment. Fields marked optional can be added later."}
          </p>
        </div>
        {onCancel && (
          <Button type="button" variant="ghost" size="icon-sm" onClick={onCancel} aria-label="Close">
            <X />
          </Button>
        )}
      </div>

      <div className="px-6 pt-5">
        {/* 1 · Client */}
        {!isClient && (
        <Section title="Client" hint="Who is asking for the quote, and when.">
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
            <div>
              <label htmlFor="enq-client" className="mb-1.5 block text-sm font-medium text-foreground">
                Client
              </label>
              {editing ? (
                <p id="enq-client" className="flex h-10 items-center rounded-control border border-border bg-subtle px-3 text-sm text-foreground">
                  {editing.client_name}
                </p>
              ) : (
                <ClientPicker id="enq-client" required value={client ?? null} onChange={(c) => setClient?.(c)} />
              )}
            </div>
            <Input label="Enquiry date" type="date" required value={form.enquiry_date} onChange={(e) => patch({ enquiry_date: e.target.value })} />
          </div>
          {companies && companies.length > 1 &&
            (editing ? (
              <p className="mt-3 text-xs text-muted-foreground">
                Raised under <span className="font-medium text-foreground">{editing.company.name}</span>
              </p>
            ) : (
              <Select id="enq-company" label="Company" wrapperClassName="mt-4" value={orgId ?? ""} onChange={(e) => setOrgId?.(e.target.value)}>
                <option value="">Client&apos;s company</option>
                {companies.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            ))}
        </Section>
        )}

        {/* 2 · Transport */}
        <Section title="Transport" hint="The mode decides which equipment and weight rules apply.">
          <div role="radiogroup" aria-label="Mode of transport" className="grid grid-cols-3 gap-2">
            {MODES.map((m) => {
              const checked = form.mode === m.value;
              const Icon = m.icon;
              return (
                <label
                  key={m.value}
                  className={cn(
                    "press flex cursor-pointer flex-col items-start gap-2 rounded-card border p-3 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25 sm:flex-row sm:items-center",
                    checked ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-border-strong hover:bg-subtle",
                  )}
                >
                  <input type="radio" name="enq-mode" value={m.value} checked={checked} onChange={() => patch({ mode: m.value, job_ref: clearanceOnly ? clearanceJobRefs[m.value] ?? "" : jobRefGroupsFor(m.value).some((g) => g.codes.includes(form.job_ref as JobRef)) ? form.job_ref : "" })} className="sr-only" />
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-control",
                      checked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className={cn("block text-sm font-semibold", checked ? "text-primary-soft-foreground" : "text-foreground")}>{m.label}</span>
                    <span className="hidden text-xs text-muted-foreground sm:block">{m.hint}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {!isClient && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div role="radiogroup" aria-label="Import or export" className="grid grid-cols-2 gap-1 rounded-control bg-muted p-1">
                {(["import", "export"] as const).map((d) => (
                  <label
                    key={d}
                    className={cn(
                      "flex cursor-pointer items-center justify-center rounded-lg px-3 py-2 text-sm font-semibold capitalize transition has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25",
                      form.direction === d ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <input type="radio" name="enq-direction" value={d} checked={form.direction === d} onChange={() => patch({ direction: d })} className="sr-only" />
                    {d}
                  </label>
                ))}
              </div>
              <div className="rounded-control border border-border p-3">
                <Switch
                  id="enq-clearance-only"
                  label="Clearance only"
                  description={clearanceJobRefs[form.mode] ? `Sets job ref ${clearanceJobRefs[form.mode]}` : "Pick sea, air or road"}
                  checked={clearanceOnly}
                  onChange={(on) => patch(on ? { job_ref: clearanceJobRefs[form.mode] ?? "", clearance: true } : { job_ref: "" })}
                />
              </div>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <Select id="enq-job-ref" label="Job ref" required value={form.job_ref} onChange={(e) => patch({ job_ref: e.target.value })}>
              <option value="">Select job ref…</option>
              {jobRefGroups.map((g) => (
                <optgroup key={g.mode} label={g.label}>
                  {g.codes.map((code) => (
                    <option key={code} value={code}>
                      {code} — {jobRefNames[code]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Select>
            <Select id="enq-incoterm" label="Incoterm" required value={form.incoterm} onChange={(e) => patch({ incoterm: e.target.value })}>
              <option value="">Select incoterm…</option>
              {incoterms.map((t) => (
                <option key={t} value={t}>
                  {t} — {incotermNames[t]}
                </option>
              ))}
            </Select>
          </div>
        </Section>

        {/* 3 · Route */}
        <Section title="Route" hint="Pick a port or airport (search by name, code or country), or type any place.">
          <div className="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <LocationPicker id="enq-from" label="From" required mode={form.mode} value={form.from} onChange={(from) => patch({ from })} placeholder="Origin port, airport or city" />
            <ArrowRight className="mb-3 hidden size-4 text-muted-foreground sm:block" aria-hidden />
            <LocationPicker id="enq-to" label="To" required mode={form.mode} value={form.to} onChange={(to) => patch({ to })} placeholder="Destination port, airport or city" />
          </div>
          <Textarea
            id="enq-collection-address"
            label="Collection address (optional)"
            rows={2}
            maxLength={500}
            value={form.collection_address}
            onChange={(e) => patch({ collection_address: e.target.value })}
            placeholder="Building, street, area, city"
          />
        </Section>

        {/* 4 · Equipment (sea / road only) */}
        {form.mode === "sea" && (
          <Section title="Equipment" hint="Container or service needed for this sea shipment.">
            <div>
              <GroupLabel>
                Containers (FCL){form.containers.length > 0 && <span className="ml-1 font-semibold text-foreground">· {containersLabel(form.containers)}</span>}
              </GroupLabel>
              <ContainerChips
                value={form.containers}
                onChange={(containers) =>
                  patch({ containers, service_type: primaryContainer(containers) ?? "", container_temps: resizeTemps(containers, form.container_temps) })
                }
              />
              {/* Native "required" for the equipment choice: containers or one of the other services. */}
              <input
                tabIndex={-1}
                aria-hidden
                required
                value={form.service_type}
                onChange={() => {}}
                onInvalid={(e) => e.currentTarget.setCustomValidity("Add a container or pick another service")}
                onInput={(e) => e.currentTarget.setCustomValidity("")}
                className="pointer-events-none absolute h-0 w-0 opacity-0"
              />
            </div>
            <div>
              <GroupLabel>Other services</GroupLabel>
              <ChoiceChips
                name="enq-service-type"
                value={form.service_type}
                onChange={(service_type) => patch({ service_type, containers: [] })}
                columns="grid-cols-2 sm:grid-cols-3"
                options={seaOtherServiceTypes.map((t) => ({ value: t, label: seaServiceTypeCodes[t], hint: t === "lcl" ? "Less than container load" : undefined }))}
              />
            </div>
            {/* Reefer containers: a temperature each (two reefers can run at different temperatures). */}
            <ReeferTemps containers={form.containers} temps={form.container_temps} onChange={(container_temps) => patch({ container_temps })} />
            {isReefer(form.service_type) && !form.containers.length && reeferTempField}
            {needsGauge(form.service_type, form.containers) && (
              <div className="animate-page-in">
                <GroupLabel>Gauge</GroupLabel>
                <ChoiceChips
                  name="enq-gauge"
                  required
                  value={form.gauge}
                  onChange={(gauge) => patch({ gauge })}
                  columns="grid-cols-2 sm:w-96"
                  options={gauges.map((g) => ({ value: g, label: gaugeLabels[g] }))}
                />
              </div>
            )}
          </Section>
        )}
        {form.mode === "land" && (
          <Section title="Equipment" hint="Truck needed, or LTL to share a truck.">
            <div>
              <GroupLabel>Full truckload (FTL)</GroupLabel>
              <ChoiceChips
                name="enq-truck-type"
                required
                value={form.truck_type}
                onChange={(truck_type) => patch({ truck_type })}
                options={ftlTruckTypes.map((t) => ({ value: t, label: truckTypeLabels[t] }))}
              />
            </div>
            <div>
              <GroupLabel>Shared</GroupLabel>
              <ChoiceChips
                name="enq-truck-type"
                value={form.truck_type}
                onChange={(truck_type) => patch({ truck_type })}
                options={sharedTruckTypes.map((t) => ({ value: t, label: "LTL", hint: "Less than truckload" }))}
              />
            </div>
            {form.truck_type === "reefer" && reeferTempField}
          </Section>
        )}

        {/* 5 · Cargo */}
        <Section title="Cargo" hint="Dimensions per piece, or the totals if you don't have them, and the total weight. Chargeable weight is worked out for you.">
          <CargoDimensionsField
            bare
            mode={form.mode}
            unit={form.dimension_unit}
            onUnitChange={(dimension_unit) => patch({ dimension_unit })}
            lines={form.packages}
            onLinesChange={(packages) => patch({ packages })}
            actualWeight={form.actual_weight}
            onActualWeightChange={(actual_weight) => patch({ actual_weight })}
            weightUnit={form.weight_unit}
            onWeightUnitChange={(weight_unit) => patch({ weight_unit })}
            stackable={form.stackable}
            onStackableChange={(stackable) => patch({ stackable })}
            totalsInput={form}
            onTotalsInputChange={patch}
          />
        </Section>

        {/* Manager approval of the quote before it can be confirmed */}
        <Section title="Approval" hint="Credit enquiries always need it when the client has no approved credit agreement, or the credit days are more than the agreement allows.">
          <div className={cn("rounded-control border p-3 transition-colors", form.needs_approval ? "border-primary/40 bg-primary-soft/40" : "border-border")}>
            <Switch
              id="enq-needs-approval"
              label="Requires manager approval"
              description="The quote goes to the manager's approval queue; it can be confirmed once approved."
              checked={form.needs_approval}
              onChange={(needs_approval) => patch({ needs_approval })}
            />
          </div>
        </Section>

        {/* 6 · Handling */}
        <Section title="Handling" hint="Customs and hazardous cargo.">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-control border border-border p-3">
              <Switch
                id="enq-clearance"
                label="Customs clearance"
                description="Include clearance in the quote"
                checked={form.clearance}
                onChange={(clearance) => patch({ clearance })}
              />
            </div>
            <div className={cn("rounded-control border p-3 transition-colors", form.is_dg ? "border-warning/40 bg-warning-soft/60" : "border-border")}>
              <Switch
                id="enq-dg"
                label="Dangerous goods (DG)"
                description="Needs DG handling and declaration"
                tone="warning"
                checked={form.is_dg}
                onChange={(is_dg) => patch({ is_dg })}
              />
            </div>
          </div>
          {form.is_dg && (
            <div className="animate-page-in sm:w-1/2 sm:pl-0">
              <Input
                id="enq-un-number"
                label="UN number"
                required
                autoFocus
                value={form.un_number}
                onChange={(e) => patch({ un_number: e.target.value })}
                placeholder="e.g. UN1203 — separate several with commas"
                className="font-mono uppercase"
              />
            </div>
          )}
        </Section>

        {/* 7 · Payment (the sales team agrees terms with the client) */}
        {!isClient && (
        <Section title="Payment" hint="How the client will pay.">
          <div className="flex flex-wrap items-end gap-4">
            <div role="radiogroup" aria-label="Payment mode" className="inline-flex rounded-control bg-muted p-1">
              {enquiryPaymentModes.map((p) => {
                const checked = form.payment_mode === p;
                return (
                  <label
                    key={p}
                    className={cn(
                      "press cursor-pointer rounded-lg px-4 py-1.5 text-sm font-medium has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/25",
                      checked ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <input type="radio" name="enq-payment" value={p} checked={checked} onChange={() => patch({ payment_mode: p })} className="sr-only" />
                    {PAYMENT_LABEL[p] ?? p}
                  </label>
                );
              })}
            </div>
            {form.payment_mode === "credit" && (
              <div className="animate-page-in w-40">
                <Input
                  label="Credit days"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={form.credit_days}
                  onChange={(e) => patch({ credit_days: e.target.value })}
                  placeholder="e.g. 30"
                />
              </div>
            )}
          </div>
        </Section>
        )}

        {/* 8 · Quote (new internal enquiries only) */}
        {!editing && !isClient && (
          <Section title="Quote (optional)" hint="One line per charge with its cost and selling price; profit is selling − cost. Leave empty to quote later.">
            <QuoteLinesField lines={form.quote_lines} onChange={(quote_lines) => patch({ quote_lines })} />
          </Section>
        )}

        {/* 9 · Notes */}
        <Section title="Notes (optional)" hint={isClient ? "Anything else we should know to quote you." : "Anything else the pricing team should know."}>
          <Textarea
            id="enq-notes"
            rows={3}
            value={form.notes}
            onChange={(e) => patch({ notes: e.target.value })}
            placeholder="Cargo ready date, commodity, special handling…"
          />
        </Section>

        {children}
      </div>

      {/* Footer (pinned): live summary, errors, actions */}
      <div className="sticky bottom-0 z-10 border-t border-border bg-card px-6 py-3">
        {error && (
          <p role="alert" className="animate-page-in mb-3 rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger-foreground">
            {error}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{MODE_LABEL[form.mode] ?? form.mode}</span>
            {equipment && <> · {equipment}</>}
            {form.from && form.to && (
              <>
                {" "}· {form.from} → {form.to}
              </>
            )}
            {form.is_dg && <span className="text-warning-foreground"> · DG</span>}
          </p>
          <div className="ml-auto flex gap-2">
            {onCancel && (
              <Button type="button" variant="secondary" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="animate-spin" />}
              {isClient ? "Sign and submit" : editing ? "Save changes" : "Save enquiry"}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
