import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLIENT_QUOTE_STATUSES } from "@/lib/client-quote";
import type { EnquiryListItem } from "@/types/enquiry";

const MODE_NAME: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };

/** "Client chose Option 2 · Sea" until the enquiry is confirmed or lost (use that option as the quote, then confirm). */
export function ClientChoiceChip({ enquiry, className }: { enquiry: Pick<EnquiryListItem, "client_choice" | "status">; className?: string }) {
  const c = enquiry.client_choice;
  if (!c || !CLIENT_QUOTE_STATUSES.includes(enquiry.status)) return null;
  return (
    <span className={cn("mt-1 inline-flex w-fit items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success-foreground", className)}>
      <ThumbsUp className="size-3" aria-hidden /> Client chose Option {c.number} · {MODE_NAME[c.mode] ?? c.mode}
    </span>
  );
}
