import { requirePermission } from "@/lib/access";
import { Suspense } from "react";
import { getSalesPalSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getClientsPage } from "@/lib/clients-list";
import type { SearchParams } from "@/lib/list-params";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClientTable } from "@/components/clients/ClientTable";
import { Skeleton } from "@/components/ui/Skeleton";
import { NoAssignedCompanies } from "@/components/accountant/AccountantCompanies";

/** Operations: every client of the companies they're assigned to, view only (they raise enquiries for them). */
export default async function OperationsClientsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePermission("clients.view");
  const params = await searchParams;
  return (
    <>
      <PageHeader title="Clients" subtitle="All clients of your companies. Raise an enquiry for any of them from Enquiries." />
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-card" />}>
        <OperationsClients params={params} />
      </Suspense>
    </>
  );
}

async function OperationsClients({ params }: { params: SearchParams }) {
  const session = await getSalesPalSession();
  const links = await prisma.operationsOrg.findMany({
    where: { user_id: Number(session!.user.id) },
    select: { org: { select: { id: true, name: true } } },
    orderBy: { org: { name: "asc" } },
  });
  if (!links.length) return <NoAssignedCompanies message="Their clients appear here once you are assigned." />;
  const companies = links.map((l) => l.org);
  const clients = await getClientsPage({ org_id: { in: companies.map((c) => c.id) } }, params);
  return <ClientTable clients={clients.rows} total={clients.total} page={clients.page} pageSize={clients.pageSize} counts={clients.counts} companies={companies} readOnly />;
}
