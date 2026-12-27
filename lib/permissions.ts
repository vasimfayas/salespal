import { SUPER_ADMIN_ROLE } from "@/lib/roles";

/**
 * What a role can be allowed to do. Client-safe (no server imports); the server reads a user's own set in lib/access.ts.
 * `defaults`: the built-in roles that have it until a super admin changes them.
 * `available`: the bases (users.role_id) with a screen for it. It has no effect for any other base.
 */
const CATALOGUE = {
  "clients.view": { module: "Clients", label: "View", defaults: [1, 2, 3, 5], available: [1, 2, 3, 5] },
  "clients.edit": { module: "Clients", label: "Create and edit", defaults: [1, 2, 3], available: [1, 2, 3] },
  "clients.category": { module: "Clients", label: "Change category", defaults: [1, 2], available: [1, 2] },
  "clients.import": { module: "Clients", label: "Import from a file", defaults: [1, 2], available: [1, 2] },
  "clients.reassign": { module: "Clients", label: "Reassign to someone else", defaults: [1, 2], available: [1, 2] },
  "clients.documents": { module: "Clients", label: "Upload and edit documents", defaults: [1, 2, 3], available: [1, 2, 3] },
  "clients.credit": { module: "Clients", label: "Request credit", defaults: [1, 2, 3], available: [1, 2, 3] },
  "enquiries.view": { module: "Enquiries", label: "View", defaults: [1, 2, 3, 4, 5], available: [1, 2, 3, 4, 5] },
  "enquiries.create": { module: "Enquiries", label: "Create", defaults: [1, 2, 3, 5], available: [1, 2, 3, 5] },
  "enquiries.edit": { module: "Enquiries", label: "Edit, follow up, confirm and mark lost", defaults: [1, 2, 3], available: [1, 2, 3] },
  "enquiries.quote": { module: "Enquiries", label: "Quote and requote", defaults: [1, 2, 3, 5], available: [1, 2, 3, 5] },
  "enquiries.send_agent": { module: "Enquiries", label: "Send to agent", defaults: [1, 2, 3], available: [1, 2, 3] },
  "enquiries.send_client": { module: "Enquiries", label: "Send form or quote to client", defaults: [1, 2, 3], available: [1, 2, 3] },
  "orders.view": { module: "Orders", label: "View", defaults: [1, 2, 3, 4], available: [1, 2, 3, 4] },
  "orders.details": { module: "Orders", label: "Add job and invoice details", defaults: [1, 4], available: [1, 2, 3, 4] },
  "orders.deliver": { module: "Orders", label: "Mark delivered and completed", defaults: [1, 4], available: [1, 2, 3, 4] },
  "orders.revision": { module: "Orders", label: "Request revision", defaults: [2, 3], available: [1, 2, 3, 4] },
  "orders.cancel": { module: "Orders", label: "Cancel", defaults: [1, 2, 4], available: [1, 2, 3, 4] },
  "orders.payments": { module: "Orders", label: "Record payments", defaults: [3, 4], available: [1, 2, 3, 4] },
  "orders.reminder": { module: "Orders", label: "Send payment reminders", defaults: [4], available: [4] },
  "rates.view": { module: "Shipping rates", label: "View", defaults: [2, 4, 5], available: [2, 4, 5] },
  "rates.edit": { module: "Shipping rates", label: "Add and edit", defaults: [2, 4], available: [2, 4, 5] },
  "rates.delete": { module: "Shipping rates", label: "Delete", defaults: [4], available: [2, 4, 5] },
  "agents.view": { module: "Agents", label: "View", defaults: [1, 2, 4], available: [1, 2, 4] },
  "agents.edit": { module: "Agents", label: "Add, edit and delete", defaults: [1, 2], available: [1, 2, 4] },
  "agents.lock": { module: "Agents", label: "Lock and unlock", defaults: [1, 2, 4], available: [1, 2, 4] },
  "tasks.assign": { module: "Team", label: "Assign and delete tasks", defaults: [1, 2], available: [1, 2] },
  "targets.set": { module: "Team", label: "Set targets", defaults: [2], available: [2] },
  "team.manage": { module: "Team", label: "Add and remove salesmen", defaults: [1, 2], available: [1, 2] },
  "reports.view": { module: "Reports", label: "View and download", defaults: [1, 2], available: [1, 2] },
  "companies.manage": { module: "Setup", label: "Companies", defaults: [1], available: [1] },
  "users.manage": { module: "Setup", label: "Users", defaults: [1], available: [1] },
  "locations.manage": { module: "Setup", label: "Locations", defaults: [1], available: [1] },
  "templates.manage": { module: "Setup", label: "Email templates", defaults: [1], available: [1] },
} as const satisfies Record<string, { module: string; label: string; defaults: readonly number[]; available: readonly number[] }>;

export type PermissionKey = keyof typeof CATALOGUE;
type Permission = { key: PermissionKey; module: string; label: string; defaults: readonly number[]; available: readonly number[] };

export const PERMISSIONS: Permission[] = (Object.keys(CATALOGUE) as PermissionKey[]).map((key) => ({ key, ...CATALOGUE[key] }));

/** Bases a role can be built on: every built-in role except the super admin. */
export const ROLE_BASES = [1, 2, 3, 4, 5];

export const isAvailable = (key: PermissionKey, base: number) => (CATALOGUE[key].available as readonly number[]).includes(base);

/** A built-in role's permissions until a super admin changes them. */
export const defaultPermissions = (base: number): PermissionKey[] => PERMISSIONS.filter((p) => p.defaults.includes(base)).map((p) => p.key);

/** What a user can really do: everything their roles grant that their base has a screen for. Super admin: all. */
export function effectivePermissions(base: number, granted: readonly string[]): PermissionKey[] {
  return PERMISSIONS.filter((p) => base === SUPER_ADMIN_ROLE || (granted.includes(p.key) && p.available.includes(base))).map((p) => p.key);
}
