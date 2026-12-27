import { requirePermission } from "@/lib/access";
import { Suspense } from "react";
import { getShippingRates } from "@/lib/cached-queries";
import { getExchangeRates } from "@/lib/exchange-rates";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShippingRateTable } from "@/components/shipping-rates/ShippingRateTable";
import { Skeleton } from "@/components/ui/Skeleton";

/** Rate finder + directory for managers, who can add and update rates (deleting stays with accounts). */
export default async function ManagerShippingRatesPage() {
  await requirePermission("rates.view");
  return (
    <>
      <PageHeader title="Shipping Rates" subtitle="Find, add and update contract rates by lane, carrier and container to quote clients." />
      <Suspense fallback={<ShippingRatesSkeleton />}>
        <ShippingRatesSection />
      </Suspense>
    </>
  );
}

async function ShippingRatesSection() {
  const [rates, fx] = await Promise.all([getShippingRates(), getExchangeRates()]);
  return <ShippingRateTable initialRates={rates} fx={fx} />;
}

function ShippingRatesSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-48 w-full rounded-card" />
      <Skeleton className="h-96 w-full rounded-card" />
    </div>
  );
}
