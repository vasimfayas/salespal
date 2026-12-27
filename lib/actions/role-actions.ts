"use server";

import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSalesPalSession } from "@/lib/auth";
import { rolePermissions } from "@/lib/access";
import { isAvailable, PERMISSIONS, ROLE_BASES, type PermissionKey } from "@/lib/permissions";
import { ROLES, SUPER_ADMIN_ROLE } from "@/lib/roles";

type Result = { success: true; id?: number } | { success: false; error: string };

/** Roles decide what everyone can do, so only the super admin changes them (not an owner who may manage users). */
async function verifySuperAdmin() {
  const session = await getSalesPalSession();
  if (session?.user.role_id !== SUPER_ADMIN_ROLE) throw new Error("Unauthorized");
}

const done = (id?: number): Result => {
  revalidatePath("/dashboard", "layout");
  return { success: true, id };
};

async function checkName(raw: unknown, ignoreId?: number) {
  const name = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
  if (!name || name.length > 50) return { error: "Give the role a name of up to 50 characters." } as const;
  const taken =
    ROLES.some((r) => r.name.toLowerCase() === name.toLowerCase()) ||
    (await prisma.accessRole.findFirst({ where: { name: { equals: name, mode: "insensitive" }, ...(ignoreId ? { id: { not: ignoreId } } : {}) }, select: { id: true } }));
  return taken ? ({ error: "A role with this name already exists." } as const) : ({ name } as const);
}

const isDuplicate = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";

/** A new role starts with the permissions of the role it's copied from, and works like it (same base). */
export async function createRole(input: { name: string; copyFromId: number }): Promise<Result> {
  await verifySuperAdmin();
  const source = await prisma.accessRole.findUnique({ where: { id: Number(input.copyFromId) } });
  if (!source || !ROLE_BASES.includes(source.base_role_id)) return { success: false, error: "Pick the role it works like." };
  const checked = await checkName(input.name);
  if ("error" in checked) return { success: false, error: checked.error! };
  try {
    const role = await prisma.accessRole.create({ data: { name: checked.name, base_role_id: source.base_role_id, permissions: rolePermissions(source) } });
    return done(role.id);
  } catch (e) {
    if (isDuplicate(e)) return { success: false, error: "A role with this name already exists." };
    throw e;
  }
}

export async function renameRole(id: number, rawName: string): Promise<Result> {
  await verifySuperAdmin();
  const checked = await checkName(rawName, id);
  if ("error" in checked) return { success: false, error: checked.error! };
  try {
    const { count } = await prisma.accessRole.updateMany({ where: { id, builtin: false }, data: { name: checked.name } });
    return count ? done(id) : { success: false, error: "Built-in roles can't be renamed." };
  } catch (e) {
    if (isDuplicate(e)) return { success: false, error: "A role with this name already exists." };
    throw e;
  }
}

/** Turns permissions on or off for a role. Saved at once; people with the role get it on their next click. */
export async function setRolePermissions(id: number, keys: PermissionKey[], on: boolean): Promise<Result> {
  await verifySuperAdmin();
  return prisma.$transaction(async (tx) => {
    // Lock the row so two quick ticks can't overwrite each other.
    await tx.$queryRaw`SELECT id FROM access_roles WHERE id = ${id} FOR UPDATE`;
    const role = await tx.accessRole.findUnique({ where: { id } });
    if (!role) return { success: false, error: "Role not found." };
    const valid = PERMISSIONS.filter((p) => keys.includes(p.key) && isAvailable(p.key, role.base_role_id)).map((p) => p.key);
    if (valid.length !== new Set(keys).size) return { success: false, error: "That permission has no screen for this role." };
    const next = new Set(rolePermissions(role));
    for (const key of valid) if (on) next.add(key); else next.delete(key);
    await tx.accessRole.update({ where: { id }, data: { permissions: [...next], customised: true } });
    return done(id);
  });
}

export async function deleteRole(id: number): Promise<Result> {
  await verifySuperAdmin();
  const role = await prisma.accessRole.findUnique({ where: { id }, select: { name: true, builtin: true } });
  if (!role) return { success: false, error: "Role not found." };
  if (role.builtin) return { success: false, error: "Built-in roles can't be deleted." };
  const users = await prisma.user.findMany({ where: { OR: [{ access_role_id: id }, { extraRoles: { some: { role_id: id } } }] }, select: { name: true }, orderBy: { name: "asc" } });
  if (users.length) {
    const names = users.slice(0, 5).map((u) => u.name).join(", ");
    return { success: false, error: `${role.name} is given to ${names}${users.length > 5 ? ` and ${users.length - 5} more` : ""}. Give them another role first.` };
  }
  try {
    await prisma.accessRole.delete({ where: { id } });
  } catch (e) {
    // Given to someone between the check and the delete.
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2003") return { success: false, error: `${role.name} was just given to someone. Reload and try again.` };
    throw e;
  }
  return done();
}

/** A user's main role (same base as the user: it ties them to companies and records) and extra roles (permissions only). */
export async function setUserRoles(userId: number, mainRoleId: number, extraRoleIds: number[]): Promise<Result> {
  await verifySuperAdmin();
  const extras = [...new Set(extraRoleIds.map(Number))].filter((id) => id !== mainRoleId);
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { role_id: true } }),
    prisma.accessRole.findMany({ where: { id: { in: [mainRoleId, ...extras] } }, select: { id: true, base_role_id: true, builtin: true } }),
  ]);
  const main = roles.find((r) => r.id === mainRoleId);
  if (!user || user.role_id === SUPER_ADMIN_ROLE) return { success: false, error: "The super admin always has every permission." };
  if (!main || main.base_role_id !== user.role_id) return { success: false, error: "Pick a main role that works like the user's current one." };
  if (roles.length !== extras.length + 1) return { success: false, error: "One of those roles no longer exists. Reload and try again." };
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { access_role_id: main.builtin ? null : main.id } }),
    prisma.userAccessRole.deleteMany({ where: { user_id: userId } }),
    prisma.userAccessRole.createMany({ data: extras.map((role_id) => ({ user_id: userId, role_id })) }),
  ]);
  return done(userId);
}
