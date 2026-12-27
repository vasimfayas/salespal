import { redirect } from "next/navigation";
import { getAccessRoles } from "@/lib/access";
import { getSalesPalSession } from "@/lib/auth";
import { SUPER_ADMIN_ROLE } from "@/lib/roles";
import { PageHeader } from "@/components/layout/PageHeader";
import { RolesClient } from "./RolesClient";

/** Super admin only: create roles and tick what each one may do. Roles are given to people on the Users page. */
export default async function RolesPage() {
  const session = await getSalesPalSession();
  if (session?.user.role_id !== SUPER_ADMIN_ROLE) redirect("/dashboard/no-access");
  return (
    <>
      <PageHeader title="Roles & Permissions" subtitle="Tick what each role can do. Changes are saved at once. Give roles to people on the Users page." />
      <RolesClient roles={await getAccessRoles()} />
    </>
  );
}
