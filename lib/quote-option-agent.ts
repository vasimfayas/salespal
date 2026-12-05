/** An option's agent from the request: blank → no agent yet (null), a positive whole id → that id, else "invalid". */
export function readOptionAgentId(value: unknown): number | null | "invalid" {
  if (value === undefined || value === null || value === "") return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : "invalid";
}

/** An option's mode: blank → null (the enquiry's main mode), one of `modes` (main + extra) → it, else "invalid". */
export function readOptionMode(value: unknown, modes: string[]): string | null | "invalid" {
  if (value === undefined || value === null || value === "") return null;
  return modes.includes(String(value)) ? String(value) : "invalid";
}
