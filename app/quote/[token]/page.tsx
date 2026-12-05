import type { Metadata } from "next";
import { CheckCircle2, LinkIcon } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { clientQuoteProblem, readClientQuoteOptions } from "@/lib/client-quote";
import { ClientQuoteAccept } from "@/components/client-quote/ClientQuoteAccept";
import { CompanyLogo } from "@/components/companies/CompanyLogo";
import { companyLogoUrl } from "@/types/company";
import { enquiryRef } from "@/types/enquiry";
import { formatDate } from "@/lib/utils";

// The link token is the only credential: keep these pages out of search engines.
export const metadata: Metadata = { title: "Quotation", robots: { index: false, follow: false } };

/** Public: the options a client was sent ("Send quote to client"), selling prices only, with a way to accept one. */
export default async function ClientQuotePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const quote = await prisma.clientQuote.findUnique({
    where: { token },
    select: {
      options: true, currency: true, valid_until: true, superseded_at: true, accepted_at: true, accepted_option_id: true,
      enquiry: { select: { id: true, status: true, organization: { select: { id: true, name: true, prefix: true, logo_path: true } } } },
    },
  });
  if (!quote) {
    return (
      <Shell>
        <Notice icon={<LinkIcon className="size-8 text-muted-foreground" aria-hidden />} title="This link isn't valid">
          It may have been mistyped. Ask your contact to send the quote again.
        </Notice>
      </Shell>
    );
  }
  const org = quote.enquiry.organization;
  const options = readClientQuoteOptions(quote.options);
  const problem = clientQuoteProblem(quote, quote.enquiry.status, new Date());
  const accepted = options.find((o) => o.option_id === quote.accepted_option_id);

  return (
    <Shell>
      <header className="flex items-center gap-4">
        <CompanyLogo url={companyLogoUrl(org)} name={org.name} className="size-14" />
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{org.name}</p>
          <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">Quotation</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {enquiryRef(quote.enquiry.id, org.prefix)} · valid until {formatDate(quote.valid_until)}
          </p>
        </div>
      </header>
      {accepted ? (
        <Notice icon={<CheckCircle2 className="size-8 text-success-foreground" aria-hidden />} title={`You chose Option ${accepted.number}`}>
          Accepted on {formatDate(quote.accepted_at!)}. {org.name} will confirm the booking with you.
        </Notice>
      ) : problem ? (
        <Notice icon={<LinkIcon className="size-8 text-muted-foreground" aria-hidden />} title={problem}>
          Contact {org.name} if you&apos;d still like to go ahead.
        </Notice>
      ) : null}
      <ClientQuoteAccept token={token} companyName={org.name} currency={quote.currency} options={options} readOnly={!!problem} />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6">{children}</div>
    </main>
  );
}

function Notice({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-card border border-border bg-card p-8 text-center shadow-card">
      <div className="flex justify-center">{icon}</div>
      <h2 className="mt-3 text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
