import { Prisma } from "@prisma/client";
import type { ModeDetails } from "@/lib/enquiry-fields";
import { readContainers } from "@/types/enquiry";

/** Extra modes are listed sea, air, land. */
const ORDER = ["sea", "air", "land"];
export const sortModes = <T extends { mode: string }>(list: T[]) => [...list].sort((a, b) => ORDER.indexOf(a.mode) - ORDER.indexOf(b.mode));

/** The first extra mode being removed that options are still tagged with (they'd lose their route), or null. */
export function removedModeInUse(current: string[], next: string[], optionModes: (string | null)[]): string | null {
  return current.find((m) => !next.includes(m) && optionModes.includes(m)) ?? null;
}

/** ModeDetails as enquiry_mode_options write data (a null JSON column has to be written as DbNull). */
export const modeOptionData = (d: ModeDetails) => ({ ...d, containers: d.containers ?? Prisma.DbNull });

/** A stored enquiry_mode_options row back as ModeDetails. */
export function readModeOption(row: {
  mode: string; from: string; to: string; job_ref: string; service_type: string | null; containers: unknown;
  reefer_temp: Prisma.Decimal | null; gauge: string | null; truck_type: string | null;
}): ModeDetails {
  const containers = readContainers(row.containers);
  return {
    mode: row.mode, from: row.from, to: row.to, job_ref: row.job_ref, service_type: row.service_type,
    containers: containers.length ? containers : null, reefer_temp: row.reefer_temp?.toNumber() ?? null, gauge: row.gauge, truck_type: row.truck_type,
  };
}


export { withMode } from "@/lib/mode-view";

/** Using an option of extra mode `to`: it becomes the main mode and the old main joins the extras. Null when `to` isn't an extra. */
export function swapModes(main: ModeDetails, extras: ModeDetails[], to: string): { main: ModeDetails; extras: ModeDetails[] } | null {
  const next = extras.find((m) => m.mode === to);
  if (!next || to === main.mode) return null;
  return { main: next, extras: sortModes([...extras.filter((m) => m !== next), main]) };
}

/** An option / agent request with no mode priced the main mode it was saved under; after a swap it keeps that mode. */
export const optionModeAfterSwap = (optionMode: string | null, oldMain: string) => optionMode ?? oldMain;

/**
 * A mode (main or extra) an edit would drop while options or agent requests are tagged with it (they'd lose their
 * route), or null. Untagged (null) ones follow the main mode.
 */
export function modeLeftBehind(current: { main: string; extras: string[] }, next: { main: string; extras: string[] }, tagged: (string | null)[]) {
  return removedModeInUse([current.main, ...current.extras], [next.main, ...next.extras], tagged);
}
