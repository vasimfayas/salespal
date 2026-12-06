import { Prisma } from "@prisma/client";
import { parseDateOnly } from "@/lib/salesman-targets";
import { cargoTotals, packageTypes, DEFAULT_DIMENSION_UNIT, DEFAULT_WEIGHT_UNIT, isDimensionUnit, isWeightUnit, toKg, type WeightUnit, MAX_PACKAGE_LINES, round3, type CargoPackage, type DimensionUnit } from "@/lib/freight";
import { enquiryDirections, enquiryModes, enquiryPaymentModes, gauges, incoterms, jobRefs, needsGauge, MAX_CONTAINERS_PER_TYPE, needsReeferTemp, primaryContainer, readContainers, firstReeferTemp, isReefer, REEFER_TEMP_MAX, REEFER_TEMP_MIN, seaContainerTypes, seaServiceTypes, truckTypes, type ContainerCount, type ExtraMode, type JobRef, optionalRouteEnd } from "@/types/enquiry";

/** What differs per transport mode: route, job ref and equipment. The main mode and each extra mode have one. */
export type ModeDetails = ExtraMode;

/** The shipment details of an enquiry (everything but client, figures and status). Shared by create and edit. */
export type EnquiryDetails = ModeDetails & {
  enquiry_date: Date;
  /** Other modes the client wants priced (saved in enquiry_mode_options, not on the enquiry row). */
  extra_modes: ModeDetails[];
  /** import | export; null when not sent (client form keeps the enquiry's own). */
  direction: string | null;
  /** Pickup address; null when not given. */
  collection_address: string | null;
  incoterm: string;
  payment_mode: string;
  credit_days: number | null;
  clearance: boolean;
  is_dg: boolean;
  /** Only when is_dg. */
  un_number: string | null;
  /** Null when no dimensions were given. */
  packages: CargoPackage[] | null;
  dimension_unit: DimensionUnit;
  /** Always kg. */
  actual_weight: number | null;
  /** Unit it was entered in (kg | lb). */
  weight_unit: WeightUnit;
  /** null = not specified. */
  stackable: boolean | null;
  /** Computed: max(actual, volumetric). */
  chargeable_weight: number | null;
  /** Computed from the packing list, or typed when there is none. */
  cbm: number | null;
  /** Σ qty of the packing list, or typed when there is none. */
  pieces: number | null;
  package_type: string | null;
  /** Typed override when there are no dimensions; null = worked out from cbm. */
  volumetric_weight: number | null;
  notes: string | null;
};

/** Optional measurement: blank → null, otherwise a number ≥ 0 rounded to 3 decimals; undefined when invalid. */
function measurement(value: unknown): number | null | undefined {
  if (value === undefined || value === null || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 1000) / 1000 : undefined;
}

/**
 * Container counts from the body: [{ type, qty }] with known types and qty 1..MAX, plus `temps` ({ "40rf": ["-18", "4"] }):
 * one °C per reefer container. Returns the counts, "temps" when a reefer temperature is missing / out of range, or
 * undefined when the counts are invalid.
 */
function containerCounts(value: unknown, temps: unknown): ContainerCount[] | "temps" | undefined {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > seaContainerTypes.length) return undefined;
  const byType = (temps && typeof temps === "object" ? temps : {}) as Record<string, unknown>;
  const withTemps = [];
  for (const c of value) {
    const qty = Number(c?.qty);
    if (!seaContainerTypes.includes(c?.type) || !Number.isInteger(qty) || qty < 1 || qty > MAX_CONTAINERS_PER_TYPE) return undefined;
    if (!isReefer(c.type)) {
      withTemps.push({ type: c.type, qty });
      continue;
    }
    const raw = byType[c.type];
    const list = Array.isArray(raw) ? raw : [];
    if (list.length !== qty) return "temps";
    const nums = list.map((t) => (t === "" || t === null ? NaN : Number(t)));
    if (!nums.every((t) => Number.isFinite(t) && t >= REEFER_TEMP_MIN && t <= REEFER_TEMP_MAX)) return "temps";
    withTemps.push({ type: c.type, qty, temps: nums.map((t) => Math.round(t * 10) / 10) });
  }
  return readContainers(withTemps);
}

/** Packing list lines: each needs length, width, height > 0 and a whole quantity ≥ 1; undefined when invalid. */
function packingList(value: unknown): CargoPackage[] | undefined {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > MAX_PACKAGE_LINES) return undefined;
  const lines: CargoPackage[] = [];
  for (const raw of value) {
    const line = { length: Number(raw?.length), width: Number(raw?.width), height: Number(raw?.height), qty: Number(raw?.qty) };
    if (![line.length, line.width, line.height].every((n) => Number.isFinite(n) && n > 0)) return undefined;
    if (!Number.isInteger(line.qty) || line.qty < 1) return undefined;
    lines.push({ length: round3(line.length), width: round3(line.width), height: round3(line.height), qty: line.qty });
  }
  return lines;
}

/** "1203, un1950" → "UN1203, UN1950"; null when empty, undefined when any entry isn't UN + 4 digits. */
function unNumbers(value: unknown): string | null | undefined {
  const parts = String(value ?? "").split(/[\s,;/]+/).filter(Boolean);
  if (!parts.length) return null;
  const normalised = parts.map((p) => p.toUpperCase().replace(/^UN-?/, ""));
  if (!normalised.every((n) => /^\d{4}$/.test(n))) return undefined;
  return [...new Set(normalised)].map((n) => `UN${n}`).join(", ");
}

/**
 * The mode-specific part of an enquiry (the main mode, or one extra mode): mode, route, job ref and equipment.
 * Sea takes container counts (with a temperature per reefer) or another service type, plus a gauge for open tops;
 * land takes a truck type; fields that don't belong to the mode are cleared.
 */
export function parseModeDetails(body: Record<string, unknown>, direction: unknown = null): { data: ModeDetails } | { error: string } {
  const mode = String(body.mode ?? "");
  const from = String(body.from ?? "").trim();
  const to = String(body.to ?? "").trim();
  // Sea FCL: container counts; the primary one goes in service_type (reefer / open top rules key off it).
  const parsedContainers = mode === "sea" ? containerCounts(body.containers, body.container_temps) : null;
  const containerList = parsedContainers === "temps" ? [] : parsedContainers;
  const serviceType = mode === "sea" ? (containerList?.length ? primaryContainer(containerList) : String(body.service_type ?? "")) : null;
  // Reefer containers carry their own temperatures; reefer_temp keeps the first for older screens.
  const containerTemp = containerList?.length ? firstReeferTemp(containerList) : null;
  const gauge = mode === "sea" && needsGauge(serviceType, containerList) ? String(body.gauge ?? "") : null;
  const truckType = mode === "land" ? String(body.truck_type ?? "") : null;
  const reeferTemp = containerTemp ?? (needsReeferTemp(mode, serviceType, truckType) ? Number(body.reefer_temp) : null);

  if (!enquiryModes.includes(mode as never)) return { error: "Invalid mode of transport" };
  const optionalEnd = optionalRouteEnd(String(body.job_ref ?? ""), String(direction ?? ""));
  if (optionalEnd === "from" && !to) return { error: "To is required" };
  if (optionalEnd === "to" && !from) return { error: "From is required" };
  if ((!from && optionalEnd !== "from") || (!to && optionalEnd !== "to")) return { error: "From and To are required" };
  if (!jobRefs.includes(body.job_ref as JobRef)) return { error: "Select a job ref" };
  if (containerList === undefined) return { error: `Container quantities must be whole numbers from 1 to ${MAX_CONTAINERS_PER_TYPE}` };
  if (parsedContainers === "temps") return { error: `Enter the temperature for each reefer container in °C (${REEFER_TEMP_MIN} to +${REEFER_TEMP_MAX})` };
  if (serviceType !== null && !seaServiceTypes.includes(serviceType as never)) return { error: "Select a service type" };
  if (reeferTemp !== null && containerTemp === null && (body.reefer_temp === "" || body.reefer_temp === null || body.reefer_temp === undefined || !Number.isFinite(reeferTemp) || reeferTemp < REEFER_TEMP_MIN || reeferTemp > REEFER_TEMP_MAX)) {
    return { error: `Enter the reefer temperature in °C (${REEFER_TEMP_MIN} to +${REEFER_TEMP_MAX})` };
  }
  if (gauge !== null && !gauges.includes(gauge as never)) return { error: "Select in gauge (IG) or out of gauge (OG) for the open top container" };
  if (truckType !== null && !truckTypes.includes(truckType as never)) return { error: "Select a truck type" };

  return {
    data: {
      mode,
      from,
      to,
      job_ref: body.job_ref as string,
      service_type: serviceType,
      containers: containerList?.length ? containerList : null,
      reefer_temp: reeferTemp === null ? null : Math.round(reeferTemp * 10) / 10,
      gauge,
      truck_type: truckType,
    },
  };
}

const MAX_EXTRA_MODES = 2;
const modeName = (mode: string) => mode.charAt(0).toUpperCase() + mode.slice(1);

/** The other modes the client wants priced: none, or up to two, each different from the main mode and each other. */
export function parseExtraModes(value: unknown, mainMode: string, direction: unknown = null): { data: ModeDetails[] } | { error: string } {
  if (value === undefined || value === null) return { data: [] };
  if (!Array.isArray(value)) return { error: "Invalid extra modes" };
  if (value.length > MAX_EXTRA_MODES) return { error: `Add at most ${MAX_EXTRA_MODES} other modes` };
  const list: ModeDetails[] = [];
  for (const raw of value) {
    const parsed = parseModeDetails((raw ?? {}) as Record<string, unknown>, direction);
    if ("error" in parsed) return { error: `${modeName(String(raw?.mode ?? "Extra mode"))}: ${parsed.error}` };
    if (parsed.data.mode === mainMode) return { error: `${modeName(mainMode)} is already the main mode` };
    if (list.some((m) => m.mode === parsed.data.mode)) return { error: `${modeName(parsed.data.mode)} is listed twice` };
    list.push(parsed.data);
  }
  return { data: list };
}

/** Quick enquiry "Also quote": just the mode and an optional route; the rest waits for Complete details. */
export function parseQuickExtraModes(value: unknown, mainMode: string): { data: ModeDetails[] } | { error: string } {
  if (value === undefined || value === null) return { data: [] };
  if (!Array.isArray(value) || value.length > MAX_EXTRA_MODES) return { error: `Add at most ${MAX_EXTRA_MODES} other modes` };
  const list: ModeDetails[] = [];
  for (const raw of value as Record<string, unknown>[]) {
    const mode = String(raw?.mode ?? "");
    if (!enquiryModes.includes(mode as never)) return { error: "Invalid mode of transport" };
    if (mode === mainMode) return { error: `${modeName(mode)} is already the main mode` };
    if (list.some((m) => m.mode === mode)) return { error: `${modeName(mode)} is listed twice` };
    const place = (v: unknown) => String(v ?? "").trim();
    list.push({ mode, from: place(raw.from), to: place(raw.to), job_ref: "", service_type: null, containers: null, reefer_temp: null, gauge: null, truck_type: null });
  }
  return { data: list };
}

export function parseEnquiryDetails(body: Record<string, unknown>): { data: EnquiryDetails } | { error: string } {
  const enquiryDate = parseDateOnly(body.enquiry_date);
  const direction = body.direction === undefined || body.direction === null || body.direction === "" ? null : body.direction;
  const collectionAddress = String(body.collection_address ?? "").trim();
  const creditDays = body.payment_mode === "credit" ? Number(body.credit_days) : null;
  // Every mode takes a packing list and actual weight; CBM and chargeable weight are derived from them.
  // Sea also takes a service type, land a truck type; fields that don't belong to the mode are cleared.
  const packages = packingList(body.packages);
  const unit = body.dimension_unit === undefined || body.dimension_unit === null || body.dimension_unit === "" ? DEFAULT_DIMENSION_UNIT : body.dimension_unit;
  const weightUnit = body.weight_unit === undefined || body.weight_unit === null || body.weight_unit === "" ? DEFAULT_WEIGHT_UNIT : body.weight_unit;
  const enteredWeight = measurement(body.actual_weight);
  // Stored in kg whatever unit it was typed in, so chargeable weight always compares like with like.
  const actualWeight = enteredWeight == null || !isWeightUnit(weightUnit) ? enteredWeight : round3(toKg(enteredWeight, weightUnit));
  // No packing list: CBM, pieces and (optionally) volumetric weight are typed in directly.
  const manualCbm = packages?.length ? null : measurement(body.cbm);
  const manualVolumetric = packages?.length ? null : measurement(body.volumetric_weight);
  const manualPieces = packages?.length || body.pieces === undefined || body.pieces === null || body.pieces === "" ? null : Number(body.pieces);
  const packageType = body.package_type ? String(body.package_type) : null;
  const isDg = Boolean(body.is_dg);
  const unNumber = isDg ? unNumbers(body.un_number) : null;

  if (!enquiryDate) return { error: "Invalid enquiry date" };
  const modeDetails = parseModeDetails(body, direction);
  if ("error" in modeDetails) return modeDetails;
  const extraModes = parseExtraModes(body.extra_modes, modeDetails.data.mode, direction);
  if ("error" in extraModes) return extraModes;
  if (direction !== null && !enquiryDirections.includes(direction as never)) return { error: "Choose import or export" };
  if (collectionAddress.length > 500) return { error: "Collection address is too long (500 characters max)" };
  if (!incoterms.includes(body.incoterm as never)) return { error: "Select an incoterm" };
  if (!enquiryPaymentModes.includes(body.payment_mode as never)) return { error: "Invalid payment mode" };
  if (creditDays !== null && (!Number.isInteger(creditDays) || creditDays <= 0)) return { error: "Credit days must be a whole number above 0" };
  if (packages === undefined) return { error: `Each package line needs length, width and height above 0 and a whole quantity (max ${MAX_PACKAGE_LINES} lines)` };
  if (isDg && !unNumber) return { error: "Enter the UN number for dangerous goods (UN followed by 4 digits, e.g. UN1203)" };
  if (manualCbm === undefined) return { error: "CBM must be a number of 0 or more" };
  if (manualVolumetric === undefined) return { error: "Volumetric weight must be a number of 0 or more" };
  if (manualPieces !== null && (!Number.isInteger(manualPieces) || manualPieces < 1 || manualPieces > 1_000_000)) return { error: "Number of pieces must be a whole number above 0" };
  if (packageType !== null && !packageTypes.includes(packageType as never)) return { error: "Invalid package type" };
  if (!isDimensionUnit(unit)) return { error: "Invalid dimension unit" };
  if (!isWeightUnit(weightUnit)) return { error: "Invalid weight unit" };
  if (actualWeight === undefined) return { error: "Actual weight must be a number of 0 or more" };

  const totals = cargoTotals(packages, unit, modeDetails.data.mode, actualWeight, { pieces: manualPieces, cbm: manualCbm, volumetricWeight: manualVolumetric });

  return {
    data: {
      enquiry_date: enquiryDate,
      ...modeDetails.data,
      extra_modes: extraModes.data,
      direction: direction as string | null,
      collection_address: collectionAddress || null,
      incoterm: body.incoterm as string,
      payment_mode: body.payment_mode as string,
      credit_days: creditDays,
      clearance: Boolean(body.clearance),
      is_dg: isDg,
      un_number: unNumber ?? null,
      packages: packages.length ? packages : null,
      dimension_unit: unit,
      actual_weight: actualWeight,
      weight_unit: weightUnit,
      stackable: body.stackable === true || body.stackable === "true" ? true : body.stackable === false || body.stackable === "false" ? false : null,
      chargeable_weight: totals.chargeableWeight,
      cbm: totals.cbm,
      pieces: totals.pieces || null,
      package_type: packageType,
      volumetric_weight: manualVolumetric,
      notes: body.notes ? String(body.notes).trim() || null : null,
    },
  };
}

export const ENQUIRY_FIELD_LABELS: Record<keyof EnquiryDetails, string> = {
  enquiry_date: "date",
  mode: "mode",
  extra_modes: "extra modes",
  direction: "import / export",
  from: "from",
  to: "to",
  collection_address: "collection address",
  job_ref: "job ref",
  incoterm: "incoterm",
  payment_mode: "payment mode",
  credit_days: "credit days",
  clearance: "clearance",
  is_dg: "dangerous goods",
  un_number: "UN number",
  packages: "dimensions",
  dimension_unit: "dimension unit",
  actual_weight: "actual weight",
  weight_unit: "weight unit",
  stackable: "stackability",
  chargeable_weight: "chargeable weight",
  cbm: "CBM",
  pieces: "pieces",
  package_type: "package type",
  volumetric_weight: "volumetric weight",
  service_type: "service type",
  containers: "containers",
  reefer_temp: "reefer temperature",
  gauge: "gauge",
  truck_type: "truck type",
  notes: "notes",
};

/** EnquiryDetails as Prisma write data (a null JSON column has to be written as DbNull). */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- extra modes live in their own table, not on the enquiry row
export function enquiryDetailsData({ extra_modes, ...details }: EnquiryDetails) {
  return { ...details, packages: details.packages ?? Prisma.DbNull, containers: details.containers ?? Prisma.DbNull };
}
