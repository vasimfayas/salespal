/** Pure (no Prisma) so client components can use it too. */
/** The fields that differ per mode (route, job ref, equipment); everything else (cargo, terms) is shared. */
const MODE_KEYS = ["mode", "from", "to", "job_ref", "service_type", "containers", "reefer_temp", "gauge", "truck_type"] as const;

/**
 * The enquiry as seen through one of its extra modes: that mode's route, job ref and equipment over the shared cargo.
 * `extra` is a list item's ExtraMode or a stored enquiry_mode_options row (same field types as the enquiry it overlays).
 */
export function withMode<T extends { mode: string }>(enquiry: T, extra: ({ mode: string } & Partial<Record<(typeof MODE_KEYS)[number], unknown>>) | undefined): T {
  if (!extra) return enquiry;
  return { ...enquiry, ...Object.fromEntries(MODE_KEYS.map((k) => [k, extra[k] ?? null])) } as T;
}
