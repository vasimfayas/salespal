import { getPermissions } from "@/lib/access";
import { PermissionsProvider } from "@/components/access/PermissionsProvider";
import { redirect } from "next/navigation";
import { getSalesPalSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NavigationProvider } from "@/components/layout/NavigationContext";
import { AppShell } from "@/components/layout/AppShell";
import { CoverBanner } from "@/components/layout/CoverBanner";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSalesPalSession();

  if (!session) {
    redirect("/login");
  }

  // Badge on the Tasks menu: the user's open tasks (indexed on assigned_to_id). Refreshes with router.refresh().
  const [permissions, openTasks] = await Promise.all([
    getPermissions(Number(session.user.id)),
    prisma.task.count({ where: { assigned_to_id: Number(session.user.id), status: { in: ["pending", "in_process"] } } }),
  ]);

  return (
    <NavigationProvider>
      <PermissionsProvider permissions={permissions}>
      <AppShell openTasks={openTasks}>
        <CoverBanner userId={Number(session.user.id)} />
        {children}
      </AppShell>
      </PermissionsProvider>
    </NavigationProvider>
  );
}
