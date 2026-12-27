import { Lock } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";

/** Where a page sends someone whose role doesn't include it. The menu shows what they can open. */
export default function NoAccessPage() {
  return <EmptyState icon={Lock} title="You don't have access to this page" message="Pick another page from the menu, or ask your administrator to change your role." />;
}
