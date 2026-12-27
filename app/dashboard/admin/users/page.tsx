import { getAccessRoles, requirePermission } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { getSalesPalSession } from "@/lib/auth";
import { SUPER_ADMIN_ROLE } from "@/lib/roles";
import { PageHeader } from "@/components/layout/PageHeader";
import { UsersClient } from "./UsersClient";
import { getLeaveBadges } from "@/lib/leave-badges";

export default async function UsersPage() {
  await requirePermission("users.manage");
  const [session, leaveBadges, users] = await Promise.all([
    getSalesPalSession(),
    getLeaveBadges(),
    prisma.user.findMany({ select: { id: true, name: true, email: true, phone: true, role_id: true, access_role_id: true, extraRoles: { select: { role_id: true } } }, orderBy: [{ role_id: "asc" }, { name: "asc" }] }),
  ]);
  const isSuper = session!.user.role_id === SUPER_ADMIN_ROLE;
  const roles = isSuper ? await getAccessRoles() : [];
  return (
    <>
      <PageHeader title="Users" subtitle="Add, edit and remove logins for every role." />
      <UsersClient users={users.map(({ extraRoles, ...u }) => ({ ...u, extra_role_ids: extraRoles.map((r) => r.role_id) }))} currentUserId={Number(session!.user.id)} isSuper={isSuper} roles={roles.map(({ id, name, base, builtin }) => ({ id, name, base, builtin }))} leaveBadges={leaveBadges} />
    </>
  );
}
