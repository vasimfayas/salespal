import type { QuoteLine } from "@/lib/quote-lines";
import { packageCount, type CargoPackage } from "@/lib/freight";

export { orderModes as enquiryModes, orderPaymentModes as enquiryPaymentModes } from "@/types/order";

/** Placeholder list — replace with the final terms when provided. */
/** Job reference codes (job types), as used in the operations system. */
export const jobRefNames = {
  ACLE: "Air Clearance",
  AEGN: "Air Export - General",
  AEGP: "Air Export - Groupage",
  AIAE: "Air Import - Air Export",
  AIGN: "Air Import - General",
  AIGP: "Air Import - Groupage",
  AISE: "Air Sea",
  LTPT: "Land Transport",
  RCLE: "Road Clearance",
  REGN: "Road Export - General",
  RIGN: "Road Import - General",
  SCLE: "Sea Clearance",
  SEFL: "Sea Export FCL",
  SEGN: "Sea Export - General",
  SEGP: "Sea Export - Groupage",
  SIAE: "Sea Air",
  SIFL: "Sea Import FCL",
  SIGN: "Sea Import - General",
  SIGP: "Sea Import - Groupage",
  SISE: "Sea Import Sea Export",
  WHST: "Warehouse Storage",
} as const;
export type JobRef = keyof typeof jobRefNames;
export const jobRefs = Object.keys(jobRefNames) as JobRef[];

/** A From / To for display: quick enquiries may be saved without a route. */
export const routePlace = (place: string | null | undefined) => place || "—";

/** "Clearance only": the clearance job ref for each mode. */
export const clearanceJobRefs: Record<string, JobRef> = { air: "ACLE", sea: "SCLE", land: "RCLE" };
export const isClearanceJobRef = (ref: string | null | undefined) => ref === "ACLE" || ref === "SCLE" || ref === "RCLE";

export const enquiryDirections = ["import", "export"] as const;

/**
 * Clearance only needs just our end of the route: on an import the origin (From) is optional, on an export the
 * destination (To). Null = both are required.
 */
export function optionalRouteEnd(jobRef: string | null | undefined, direction: string | null | undefined): "from" | "to" | null {
  if (!isClearanceJobRef(jobRef)) return null;
  return direction === "import" ? "from" : direction === "export" ? "to" : null;
}
export type EnquiryDirection = (typeof enquiryDirections)[number];

/** Sea freight service: an FCL container type, or a non-container service. */
export const seaContainerTypes = ["20dc", "40dc", "40hc", "20ot", "40ot", "20fr", "40fr", "20rf", "40rf"] as const;
export const seaOtherServiceTypes = ["lcl", "ro_ro", "break_bulk"] as const;
export const seaServiceTypes = [...seaContainerTypes, ...seaOtherServiceTypes] as const;
export type SeaServiceType = (typeof seaServiceTypes)[number];
/** Reefer containers and reefer trucks take a set temperature. */
export const REEFER_TEMP_MIN = -70;
export const REEFER_TEMP_MAX = 40;
export function isReefer(serviceType: string | null | undefined) {
  return serviceType === "20rf" || serviceType === "40rf";
}

/** Temperature-controlled: a sea reefer container or a road reefer trailer. */
export function needsReeferTemp(mode: string, serviceType: string | null | undefined, truckType: string | null | undefined) {
  return (mode === "sea" && isReefer(serviceType)) || (mode === "land" && truckType === "reefer");
}

export function formatTemp(celsius: number) {
  return `${celsius > 0 ? "+" : ""}${new Intl.NumberFormat("en", { maximumFractionDigits: 1 }).format(celsius)} °C`;
}

/** Open top containers take a gauge: cargo within the container's dimensions or protruding beyond them. */
export const gauges = ["ig", "og"] as const;
export type Gauge = (typeof gauges)[number];
export const gaugeLabels: Record<Gauge, string> = { ig: "In gauge (IG)", og: "Out of gauge (OG)" };
export const gaugeCodes: Record<Gauge, string> = { ig: "IG", og: "OG" };
export function isOpenTop(serviceType: string | null | undefined) {
  return serviceType === "20ot" || serviceType === "40ot";
}

/** Industry code shown in tables: 20'DC, 40'HC… */
export const seaServiceTypeCodes: Record<SeaServiceType, string> = {
  "20dc": "20'DC",
  "40dc": "40'DC",
  "40hc": "40'HC",
  "20ot": "20'OT",
  "40ot": "40'OT",
  "20fr": "20'FR",
  "40fr": "40'FR",
  "20rf": "20'RF",
  "40rf": "40'RF",
  lcl: "LCL",
  ro_ro: "RO-RO",
  break_bulk: "Break bulk",
};
export const seaServiceTypeLabels: Record<SeaServiceType, string> = {
  "20dc": "20'DC — 20ft Dry container",
  "40dc": "40'DC — 40ft Dry container",
  "40hc": "40'HC — 40ft High Cube",
  "20ot": "20'OT — 20ft Open Top",
  "40ot": "40'OT — 40ft Open Top",
  "20fr": "20'FR — 20ft Flat Rack",
  "40fr": "40'FR — 40ft Flat Rack",
  "20rf": "20'RF — 20ft Reefer",
  "40rf": "40'RF — 40ft Reefer",
  lcl: "LCL — Less than container load",
  ro_ro: "RO-RO",
  break_bulk: "Break bulk",
};

/** True when the counts carry their own reefer temperatures (so the single reefer_temp line is redundant). */
export const hasContainerTemps = (containers: unknown) => readContainers(containers).some((c) => c.temps?.length);

/** FCL containers for an enquiry: how many of each type (e.g. 2 × 20'DC + 1 × 40'HC). */
export type SeaContainerType = (typeof seaContainerTypes)[number];
/** `temps`: reefers only, one °C per container (length = qty), so two reefers can run at different temperatures. */
export type ContainerCount = { type: SeaContainerType; qty: number; temps?: number[] };
export const MAX_CONTAINERS_PER_TYPE = 999;

/** Stored JSON → counts, in the standard type order; anything malformed is dropped. */
export function readContainers(value: unknown): ContainerCount[] {
  if (!Array.isArray(value)) return [];
  const qty = new Map<string, number>();
  const temps = new Map<string, number[]>();
  for (const c of value) {
    const n = Number(c?.qty);
    if (!seaContainerTypes.includes(c?.type) || !Number.isInteger(n) || n <= 0) continue;
    qty.set(c.type, n);
    const t = Array.isArray(c?.temps) ? c.temps.map(Number) : [];
    if (isReefer(c.type) && t.length === n && t.every(Number.isFinite)) temps.set(c.type, t);
  }
  return seaContainerTypes.filter((t) => qty.has(t)).map((t) => ({ type: t, qty: qty.get(t)!, ...(temps.has(t) ? { temps: temps.get(t)! } : {}) }));
}

/**
 * The single service_type kept alongside the counts, so the reefer temperature, gauge and older screens still work:
 * a reefer if there is one, else an open top, else the first type.
 */
export function primaryContainer(containers: ContainerCount[]): SeaContainerType | null {
  return (containers.find((c) => isReefer(c.type)) ?? containers.find((c) => isOpenTop(c.type)) ?? containers[0])?.type ?? null;
}

/** Any open top in the counts (or the single service type) needs a gauge, even next to a reefer. */
export function needsGauge(serviceType: string | null | undefined, containers: { type: string }[] | null | undefined) {
  return containers?.length ? containers.some((c) => isOpenTop(c.type)) : isOpenTop(serviceType);
}

/** "2 × 20'DC + 2 × 40'RF (−18 °C, +4 °C)": a reefer's temperatures, once if they're all the same. */
export function containersLabel(containers: ContainerCount[]) {
  return containers
    .map((c) => {
      const base = `${c.qty} × ${seaServiceTypeCodes[c.type]}`;
      if (!c.temps?.length) return base;
      const distinct = [...new Set(c.temps)];
      return `${base} (${(distinct.length === 1 ? distinct : c.temps).map(formatTemp).join(", ")})`;
    })
    .join(" + ");
}

/** First reefer container temperature (kept in reefer_temp for older screens), or null. */
export function firstReeferTemp(containers: ContainerCount[]): number | null {
  return containers.find((c) => c.temps?.length)?.temps?.[0] ?? null;
}

/** Land freight truck types. */
/** Land freight: a dedicated truck (FTL) by type, or LTL (shared truck, charged by volumetric / actual weight). */
export const ftlTruckTypes = ["flatbed", "curtain_side", "closed_box", "reefer", "lowbed", "tipper", "light_truck", "pickup"] as const;
export const sharedTruckTypes = ["ltl"] as const;
export const truckTypes = [...ftlTruckTypes, ...sharedTruckTypes] as const;
export type TruckType = (typeof truckTypes)[number];
export const truckTypeLabels: Record<TruckType, string> = {
  flatbed: "Flatbed trailer",
  curtain_side: "Curtain side trailer",
  closed_box: "Closed box trailer",
  reefer: "Reefer (refrigerated) trailer",
  lowbed: "Lowbed trailer",
  tipper: "Tipper",
  light_truck: "Light truck (7–10 ton)",
  pickup: "Pickup (1–3 ton)",
  ltl: "LTL (less than truckload)",
};

/** Sea service type or land truck type label for the mode, or null. `short` gives the sea code (40'HC). */
export function equipmentLabel(e: { mode: string; service_type: string | null; truck_type: string | null; containers?: unknown }, short = false) {
  if (e.mode === "sea") {
    const containers = readContainers(e.containers);
    if (containers.length) return containersLabel(containers);
    if (!e.service_type) return null;
    const type = e.service_type as SeaServiceType;
    return (short ? seaServiceTypeCodes[type] : seaServiceTypeLabels[type]) ?? e.service_type;
  }
  if (e.mode === "land") return e.truck_type ? truckTypeLabels[e.truck_type as TruckType] ?? e.truck_type : null;
  return null;
}

/** One-line cargo spec: "40'HC · 1,250 kg chg · 12.5 CBM" — or null. */
export function shipmentSpec(e: {
  mode: string;
  chargeable_weight: number | null;
  cbm: number | null;
  service_type: string | null;
  truck_type: string | null;
  containers?: unknown;
  reefer_temp?: number | null;
  gauge?: string | null;
  stackable?: boolean | null;
  pieces?: number | null;
  package_type?: string | null;
}) {
  const qty = (v: number) => new Intl.NumberFormat("en", { maximumFractionDigits: 3 }).format(v);
  const parts = [
    equipmentLabel(e, true),
    // Per-container reefer temperatures are already in the containers label.
    e.reefer_temp != null && firstReeferTemp(readContainers(e.containers)) === null ? formatTemp(e.reefer_temp) : null,
    packageCount(e.pieces, e.package_type),
    e.stackable === false ? "Non-stackable" : null,
    e.gauge ? gaugeCodes[e.gauge as Gauge] ?? e.gauge : null,
    e.chargeable_weight !== null ? `${qty(e.chargeable_weight)} kg chg` : null,
    e.cbm !== null ? `${qty(e.cbm)} CBM` : null,
  ].filter(Boolean);
  return parts.length ? parts.join(" · ") : null;
}

/** Incoterms 2020 rules, in the order they are usually listed. */
export const incoterms = ["EXW", "FCA", "FOB", "CFR", "CIF", "CPT", "CIP", "DAP", "DPU", "DDP"] as const;
export type Incoterm = (typeof incoterms)[number];

export const incotermNames: Record<Incoterm, string> = {
  EXW: "Ex Works",
  FCA: "Free Carrier",
  FOB: "Free On Board",
  CFR: "Cost and Freight",
  CIF: "Cost, Insurance and Freight",
  CPT: "Carriage Paid To",
  CIP: "Carriage and Insurance Paid To",
  DAP: "Delivered at Place",
  DPU: "Delivered at Place Unloaded",
  DDP: "Delivered Duty Paid",
};

export const enquiryStatuses = ["sent_to_client", "inquiry_received", "with_agent", "quoted", "revision_requested", "confirmed", "lost"] as const;
export type EnquiryStatus = (typeof enquiryStatuses)[number];

export const enquiryStatusLabels: Record<EnquiryStatus, string> = {
  sent_to_client: "Sent to client",
  inquiry_received: "Inquiry received",
  with_agent: "With agent",
  quoted: "Quoted",
  revision_requested: "Revision requested",
  confirmed: "Confirmed",
  lost: "Lost",
};

/** Stages still being worked: they get 30-day follow-up tasks and can be marked lost. */
export const ACTIVE_ENQUIRY_STATUSES: readonly EnquiryStatus[] = ["sent_to_client", "inquiry_received", "with_agent", "quoted", "revision_requested"];

export function isActiveEnquiry(status: string) {
  return (ACTIVE_ENQUIRY_STATUSES as readonly string[]).includes(status);
}

export type EnquiryEventItem = {
  id: number;
  action: string;
  to_status: string | null;
  prev_cost: number | null;
  prev_profit: number | null;
  cost: number | null;
  profit: number | null;
  note: string | null;
  order_id: number | null;
  by: string;
  at: string;
};

export type EnquiryFollowUpItem = { id: number; comment: string; by: string; at: string };

/** Enquiry ID shown to people: "SPA-ENQ-00012" with the client's company prefix, else "ENQ-00012". */
export function enquiryRef(id: number, prefix?: string | null) {
  return `${prefix ? `${prefix}-` : ""}ENQ-${String(id).padStart(5, "0")}`;
}

/** The enquiry number in a typed ref: "SPA-ENQ-00012", "ENQ-12", "enq12", "12" → 12; otherwise null. */
export function parseEnquiryRef(text: string) {
  // Optional company prefix (must contain a letter and end in "-" or a space), optional "ENQ", then the number.
  const m = text.trim().match(/^(?:(?=[a-z0-9]*[a-z])[a-z0-9]{2,6}[-\s])?(?:enq[-\s]?)?0*(\d+)$/i);
  const id = m ? Number(m[1]) : NaN;
  return Number.isInteger(id) && id > 0 ? id : null;
}

/** Priority flag, highest first. Stored as enquiries.priority (smallint); lists sort by it first. */
export const enquiryPriorities = [
  { value: 2, label: "Very important" },
  { value: 1, label: "Medium" },
  { value: 0, label: "Normal" },
] as const;
export type EnquiryPriority = (typeof enquiryPriorities)[number]["value"];
export const isEnquiryPriority = (v: unknown): v is EnquiryPriority => enquiryPriorities.some((p) => p.value === v);

/** An extra mode of an enquiry (same shape as ModeDetails in lib/enquiry-fields.ts). */
export type ExtraMode = {
  mode: string;
  from: string;
  to: string;
  job_ref: string;
  service_type: string | null;
  containers: ContainerCount[] | null;
  reefer_temp: number | null;
  gauge: string | null;
  truck_type: string | null;
};

export type EnquiryListItem = {
  id: number;
  ref: string;
  /** 0 normal, 1 medium, 2 very important. */
  priority: EnquiryPriority;
  /** Quick enquiry still waiting for its full details; can't be quoted or sent until they're saved. */
  details_pending: boolean;
  client_id: number;
  client_name: string;
  /** The company the enquiry is raised under: name, enquiry-ID prefix, export office number, logo. */
  company: { id: number; name: string; prefix: string | null; export_office_no: string | null; logo_url: string | null };
  /** standard | premium */
  client_category: string;
  enquiry_date: string; // YYYY-MM-DD
  mode: string;
  /** import | export; null on enquiries raised before it was added. */
  direction: string | null;
  /** Other modes the client wants priced, each with its own route, job ref and equipment (sea, air, land order). */
  extra_modes: ExtraMode[];
  /** The client's email on file (default for "Send to client"), if any. */
  client_email: string | null;
  /** The option the client accepted on their latest quote link ("Client chose Option 2 · Sea"), or null. */
  client_choice: { option_id: number; number: number; mode: string; at: string } | null;
  from: string;
  to: string;
  /** Pickup / collection address. */
  collection_address: string | null;
  job_ref: string | null;
  incoterm: string | null;
  payment_mode: string;
  credit_days: number | null;
  clearance: boolean;
  /** "Requires manager approval" switch. */
  needs_approval: boolean;
  /** Confirming needs a manager's approval (the switch, or credit for a client without an approved credit agreement). */
  approval_required: boolean;
  /** Latest quote's approval: pending | approved | rejected; null = not asked. */
  approval_status: string | null;
  /** Dangerous goods, with UN number(s) like "UN1203, UN1950". */
  is_dg: boolean;
  un_number: string | null;
  /** Packing list in dimension_unit; empty when none given. */
  packages: CargoPackage[];
  dimension_unit: string;
  /** kg, as declared (always stored in kg). */
  actual_weight: number | null;
  /** Unit the weight was entered in: kg | lb. */
  weight_unit: string;
  /** true stackable, false non-stackable, null not specified. */
  stackable: boolean | null;
  /** kg: the higher of actual and volumetric weight. */
  chargeable_weight: number | null;
  /** m³, from the packing list. */
  cbm: number | null;
  pieces: number | null;
  package_type: string | null;
  /** Typed when there are no dimensions; null = worked out from cbm. */
  volumetric_weight: number | null;
  /** Sea: container / cargo type. Land: truck type. */
  service_type: string | null;
  /** °C, reefer containers / reefer trucks only. */
  reefer_temp: number | null;
  /** ig | og, open top containers only. */
  gauge: string | null;
  truck_type: string | null;
  /** Null until quoted. */
  provisional_cost: number | null;
  provisional_profit: number | null;
  /** Sea FCL container counts; empty for other services. */
  containers: ContainerCount[];
  /** Itemised quote; empty when quoted as a single cost / profit. */
  quote_lines: QuoteLine[];
  actual_cost: number | null;
  actual_profit: number | null;
  notes: string | null;
  status: EnquiryStatus;
  created_by: string;
  created_at: string;
  /** The live order (status transit / delivered / completed / cancelled). */
  order: { id: number; job_no: string | null; status: string } | null;
  cancel_reason: string | null;
  cancelled_at: string | null;
  cancelled_by: string | null;
  /** Newest first. */
  follow_ups: EnquiryFollowUpItem[];
  /** True when a follow-up task for this enquiry is still outstanding. */
  follow_up_due: boolean;
  /** Stage history, newest first. */
  events: EnquiryEventItem[];
  /** "Send to client": where the fillable form link went, and its path (/enquiry-form/<token>). */
  client_form: { email: string | null; sent_at: string | null; path: string } | null;
  /** "Send to agent" rate requests, newest first: the agent's cost once they reply, and their link (/agent-quote/<token>). */
  /** Agent quote options saved for this enquiry (lib/quote-lines.ts); the chosen one is the current quote. */
  quote_options: { id: number; agent_id: number | null; agent: string | null; mode: string | null; lines: QuoteLine[]; cost: number; selling: number; currency: string; fx_rate: number; updated_at: string }[];
  selected_quote_option_id: number | null;
  agent_requests: { id: number; agent_id: number; mode: string | null; agent: string; email: string; sent_at: string; cost: number | null; notes: string | null; replied_at: string | null; path: string }[];
  /** Set once the client submitted the form: who signed, when, and the signature image. */
  client_signature: { name: string; at: string; url: string } | null;
};

/** Why an enquiry (or its order) was lost; each can carry an optional remark. */
export const lostReasons = ["high_rate", "late_quote", "dispute", "credit_terms", "other"] as const;
export type LostReason = (typeof lostReasons)[number];
export const lostReasonLabels: Record<LostReason, string> = {
  high_rate: "High rate",
  late_quote: "Late quote",
  dispute: "Dispute",
  credit_terms: "Credit terms",
  other: "Other",
};
export const isLostReason = (v: unknown): v is LostReason => typeof v === "string" && (lostReasons as readonly string[]).includes(v);
/** The reason as shown everywhere: "High rate — remark". */
export const lostReasonText = (reason: LostReason, remark?: string | null) => (remark ? `${lostReasonLabels[reason]} — ${remark}` : lostReasonLabels[reason]);

/**
 * A quick enquiry (details pending) can be quoted and its options sent to the client; creating the order and asking
 * agents need the full shipment details first.
 */
export const blockedByPendingDetails = (action: string) => action === "confirm" || action === "send_agent";
