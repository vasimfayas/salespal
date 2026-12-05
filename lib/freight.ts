/**
 * Cargo measurements for an enquiry: package dimensions → CBM → volumetric weight, and the
 * chargeable weight (the higher of actual and volumetric). Pure, so the form previews exactly
 * what the server stores.
 */

export const dimensionUnits = ["mm", "cm", "m", "ft", "in"] as const;
export type DimensionUnit = (typeof dimensionUnits)[number];
export const DEFAULT_DIMENSION_UNIT: DimensionUnit = "m";
export const dimensionUnitLabels: Record<DimensionUnit, string> = { mm: "mm", cm: "cm", m: "m", ft: "ft", in: "inch" };

const CM_PER_UNIT: Record<DimensionUnit, number> = { mm: 0.1, cm: 1, m: 100, ft: 30.48, in: 2.54 };

/**
 * Volumetric divisor per mode, in cm³ per kg: L × W × H (cm) / divisor = volumetric kg.
 * Air 6,000 (1 m³ = 167 kg), road 3,000 (1 m³ = 333 kg), ocean LCL 1,000 (1 m³ = 1,000 kg).
 */
export const volumetricDivisors: Record<string, number> = { air: 6000, land: 3000, sea: 1000 };

export const volumetricRuleLabels: Record<string, string> = {
  air: "Air · L×W×H (cm) ÷ 6,000 · 1 m³ = 167 kg",
  land: "Road · L×W×H (cm) ÷ 3,000 · 1 m³ = 333 kg",
  sea: "Ocean LCL · L×W×H (cm) ÷ 1,000 · 1 m³ = 1,000 kg",
};

/** Weight units for the actual weight. Stored and compared in kg; lb is converted on entry. */
export const weightUnits = ["kg", "lb"] as const;
export type WeightUnit = (typeof weightUnits)[number];
export const DEFAULT_WEIGHT_UNIT: WeightUnit = "kg";
export const KG_PER_LB = 0.45359237;
export function isWeightUnit(value: unknown): value is WeightUnit {
  return weightUnits.includes(value as WeightUnit);
}
/** Weight in `unit` → kg. */
export const toKg = (value: number, unit: WeightUnit) => (unit === "lb" ? value * KG_PER_LB : value);
/** kg → weight in `unit`. */
export const fromKg = (kg: number, unit: WeightUnit) => (unit === "lb" ? kg / KG_PER_LB : kg);

/** One line of the packing list: dimensions of a single piece in the enquiry's unit, and how many. */
export type CargoPackage = { length: number; width: number; height: number; qty: number };

export const MAX_PACKAGE_LINES = 50;

/** What the pieces are packed as; shown with the piece count ("3 Pallets"). */
export const packageTypes = ["box", "carton", "pallet", "crate", "drum", "bag", "bundle", "roll", "case", "loose", "other"] as const;
export type PackageType = (typeof packageTypes)[number];
const packageNames: Record<PackageType, [string, string]> = {
  box: ["Box", "Boxes"], carton: ["Carton", "Cartons"], pallet: ["Pallet", "Pallets"], crate: ["Crate", "Crates"],
  drum: ["Drum", "Drums"], bag: ["Bag", "Bags"], bundle: ["Bundle", "Bundles"], roll: ["Roll", "Rolls"],
  case: ["Case", "Cases"], loose: ["Loose", "Loose"], other: ["Other", "Other"],
};
export const packageTypeLabel = (t: string) => packageNames[t as PackageType]?.[0] ?? t;
/** "3 Pallets", "1 Box", "3 pieces" (no type), or null without a count. */
export function packageCount(pieces: number | null | undefined, type: string | null | undefined) {
  if (!pieces) return null;
  const names = type ? packageNames[type as PackageType] : undefined;
  const noun = names ? (type === "loose" || type === "other" ? `pieces (${names[0].toLowerCase()})` : names[pieces === 1 ? 0 : 1]) : pieces === 1 ? "piece" : "pieces";
  return `${new Intl.NumberFormat("en").format(pieces)} ${noun}`;
}

/** Totals typed in when there are no dimensions. volumetricWeight overrides the one worked out from CBM. */
export type ManualCargo = { pieces?: number | null; cbm?: number | null; volumetricWeight?: number | null };

export type CargoTotals = {
  pieces: number;
  /** m³ */
  cbm: number | null;
  /** kg */
  volumetricWeight: number | null;
  actualWeight: number | null;
  chargeableWeight: number | null;
  /** Which weight the chargeable weight came from; null when there is neither. */
  basis: "actual" | "volumetric" | null;
};

export const round3 = (n: number) => Math.round(n * 1000) / 1000;

export function isDimensionUnit(value: unknown): value is DimensionUnit {
  return dimensionUnits.includes(value as DimensionUnit);
}

/** Volume of one line (all its pieces) in m³. */
export function lineCbm(p: CargoPackage, unit: DimensionUnit) {
  const f = CM_PER_UNIT[unit];
  return (p.length * f * p.width * f * p.height * f * p.qty) / 1_000_000;
}

export function cargoTotals(packages: CargoPackage[], unit: DimensionUnit, mode: string, actualWeight: number | null, manual?: ManualCargo): CargoTotals {
  const divisor = volumetricDivisors[mode];
  const lines = packages.length > 0;
  // Dimensions win; without them the typed totals are used, and volumetric weight comes from CBM unless typed.
  const pieces = lines ? packages.reduce((sum, p) => sum + p.qty, 0) : manual?.pieces ?? 0;
  const cubicCm = lines ? packages.reduce((sum, p) => sum + lineCbm(p, unit) * 1_000_000, 0) : manual?.cbm != null ? manual.cbm * 1_000_000 : null;
  const cbm = cubicCm === null ? null : round3(cubicCm / 1_000_000);
  const volumetricWeight = !lines && manual?.volumetricWeight != null ? round3(manual.volumetricWeight) : cubicCm !== null && divisor ? round3(cubicCm / divisor) : null;
  const actual = actualWeight === null ? null : round3(actualWeight);

  let chargeableWeight: number | null = null;
  let basis: CargoTotals["basis"] = null;
  if (actual !== null || volumetricWeight !== null) {
    basis = (volumetricWeight ?? -1) > (actual ?? -1) ? "volumetric" : "actual";
    chargeableWeight = basis === "volumetric" ? volumetricWeight : actual;
  }
  return { pieces, cbm, volumetricWeight, actualWeight: actual, chargeableWeight, basis };
}

/** Reads a stored packing list defensively (it's a JSON column); malformed lines are dropped. */
export function readPackages(value: unknown): CargoPackage[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((p) => {
    const line = { length: Number(p?.length), width: Number(p?.width), height: Number(p?.height), qty: Number(p?.qty) };
    return Object.values(line).every((n) => Number.isFinite(n) && n > 0) ? [line] : [];
  });
}

/** Order-independent key for comparing packing lists (jsonb reorders object keys). */
export function packagesKey(packages: CargoPackage[] | null) {
  return (packages ?? []).map((p) => `${p.length}x${p.width}x${p.height}*${p.qty}`).join(";");
}
