import { cache } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSalesPalSession } from "@/lib/auth";
import { defaultPermissions, effectivePermissions, ROLE_BASES, type PermissionKey } from "@/lib/permissions";
import { ROLES } from "@/lib/roles";

type StoredRole = { builtin: boolean; customised: boolean; base_role_id: number; permissions: string[] };

/** A built-in role follows the defaults in code until a super admin edits it, so new permissions reach it by themselves. */
export const rolePermissions = (role: StoredRole): string[] => (role.builtin && !role.customised ? defaultPermissions(role.base_role_id) : role.permissions);

const roleSelect = { builtin: true, customised: true, base_role_id: true, permissions: true } as const;

/** What a user can do right now, read fresh (once per page render) so a change applies on their next click. */
export const getPermissions = cache(async (userId: number): Promise<PermissionKey[]> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role_id: true, accessRole: { select: roleSelect }, extraRoles: { select: { role: { select: roleSelect } } } },
  });
  if (!user) return [];
  const main = user.accessRole ?? (await prisma.accessRole.findFirst({ where: { builtin: true, base_role_id: user.role_id }, select: roleSelect }));
  const granted = [main ? rolePermissions(main) : defaultPermissions(user.role_id), ...user.extraRoles.map((r) => rolePermissions(r.role))].flat();
  return effectivePermissions(user.role_id, granted);
});

/** Action gate for API routes, server actions and flows. Which records they may touch is still lib/scoping.ts. */
export async function can(user: { id?: unknown } | null | undefined, key: PermissionKey) {
  const id = Number(user?.id);
  return Number.isInteger(id) && id > 0 && (await getPermissions(id)).includes(key);
}

/** Page gate: anyone without the permission gets the "no access" page (never a redirect to a home they may not open either). */
export async function requirePermission(key: PermissionKey) {
  const session = await getSalesPalSession();
  if (!session) redirect("/login");
  if (!(await can(session.user, key))) redirect("/dashboard/no-access");
}

export type AccessRoleRow = { id: number; name: string; base: number; builtin: boolean; permissions: string[]; users: number };

/** Every role for the super admin's screens, built-in ones first. Adds the built-in rows the first time. */
export async function getAccessRoles(): Promise<AccessRoleRow[]> {
  await prisma.accessRole.createMany({
    data: ROLES.filter((r) => ROLE_BASES.includes(r.id)).map((r) => ({ name: r.name, base_role_id: r.id, builtin: true, permissions: [] })),
    skipDuplicates: true,
  });
  const [roles, mainUsers] = await Promise.all([
    prisma.accessRole.findMany({ include: { _count: { select: { users: true, extraUsers: true } } }, orderBy: [{ builtin: "desc" }, { base_role_id: "asc" }, { name: "asc" }] }),
    // People on a built-in role have no access_role_id.
    prisma.user.groupBy({ by: ["role_id"], where: { access_role_id: null }, _count: true }),
  ]);
  return roles.map((r) => ({
    id: r.id,
    name: r.name,
    base: r.base_role_id,
    builtin: r.builtin,
    permissions: rolePermissions(r),
    users: r._count.users + r._count.extraUsers + (r.builtin ? (mainUsers.find((m) => m.role_id === r.base_role_id)?._count ?? 0) : 0),
  }));
}
