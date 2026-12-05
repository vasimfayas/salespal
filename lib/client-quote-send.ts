import { prisma } from "@/lib/prisma";
import { findEnquiryItem } from "@/lib/enquiries";
import { readDocumentFile } from "@/lib/company-documents";
import { buildClientQuotePdf } from "@/lib/client-quote-pdf";
import { buildClientQuoteSnapshot, parseClientQuoteRequest } from "@/lib/client-quote";
import type { ScopedToken } from "@/lib/scoping";

/** Statuses a quote can be sent to the client from. */
export const CLIENT_QUOTE_STATUSES = ["quoted", "revision_requested"];

/**
 * Shared by send and download: checks the body, scope and status, freezes the snapshot and builds the PDF.
 * Returns an HTTP-ready error, or everything the caller needs.
 */
export async function prepareClientQuote(token: ScopedToken, enquiryId: number, body: Record<string, unknown>, needsEmail: boolean) {
  const parsed = parseClientQuoteRequest(body, new Date().toISOString().slice(0, 10), needsEmail);
  if ("error" in parsed) return { error: parsed.error, status: 400 } as const;
  const enquiry = await findEnquiryItem(token, enquiryId);
  if (!enquiry) return { error: "Enquiry not found", status: 404 } as const;
  if (!CLIENT_QUOTE_STATUSES.includes(enquiry.status)) return { error: "Only a quoted enquiry can be sent to the client", status: 409 } as const;
  const options = buildClientQuoteSnapshot(enquiry, parsed.data.option_ids);
  if ("error" in options) return { error: options.error, status: 400 } as const;
  const extra = await prisma.enquiry.findUniqueOrThrow({
    where: { id: enquiry.id },
    select: { org_id: true, organization: { select: { name: true, logo_path: true } }, client: { select: { contact_person_name: true } } },
  });
  const logo = extra.organization.logo_path ? await readDocumentFile(extra.organization.logo_path).catch(() => null) : null;
  const pdf = await buildClientQuotePdf({
    companyName: extra.organization.name,
    logo,
    clientName: enquiry.client_name,
    ref: enquiry.ref,
    currency: parsed.data.currency,
    validUntil: parsed.data.valid_until,
    options,
  });
  return { ...parsed.data, enquiry, options, pdf, orgId: extra.org_id, companyName: extra.organization.name, logoPath: extra.organization.logo_path, contactName: extra.client.contact_person_name } as const;
}

export const pdfFileName = (ref: string) => `Quotation-${ref.replace(/[^A-Za-z0-9-]/g, "")}.pdf`;
