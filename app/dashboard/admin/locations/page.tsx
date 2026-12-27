import { requirePermission } from "@/lib/access";
import { redirect } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { LocationsClient } from "@/components/locations/LocationsClient";
import { getSalesPalSession } from "@/lib/auth";
import { getLocations } from "@/lib/locations-db";

/** Owner / super admin: the master list of ports, airports and road points the From / To pickers suggest. */
export default async function LocationsPage() {
  await requirePermission("locations.manage");
  const session = await getSalesPalSession();
  if (!session) redirect("/dashboard/admin");
  return (
    <>
      <PageHeader title="Locations" subtitle="Seaports, airports and road points suggested when picking an enquiry's or a rate's origin and destination." />
      <LocationsClient locations={await getLocations()} />
    </>
  );
}
