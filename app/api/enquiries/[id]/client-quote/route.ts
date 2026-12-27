import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { getTokenUserId } from "@/lib/scoping";
import { revalidateEnquiryPages } from "@/lib/enquiries";
import { writeStoredFile } from "@/lib/company-documents";
import { getEmailTemplate } from "@/lib/email-templates-db";
import { renderEmail, templateProblem } from "@/lib/email-templates";
import { queueEmail } from "@/lib/email-queue";
import { publicBaseUrl } from "@/lib/public-url";
import { clientQuotePath, clientQuoteSummary, newClientQuoteToken } from "@/lib/client-quote";
import { pdfFileName, prepareClientQuote } from "@/lib/client-quote-send";

/**
 * "Send quote to client" (body: option_ids, valid_until, email, optional subject + body): freezes the
 * options (selling only), replaces any earlier open quote of the enquiry, and emails the PDF with a link to accept one.
 * Responds with the link too, to share by hand when email is off or fails.
 */
export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "enquiries.send_client"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const body = await request.json().catch(() => ({}));
  const edited = typeof body.subject === "string" && typeof body.body === "string" ? { subject: body.subject, body: body.body } : null;
  if (edited) {
    const problem = templateProblem(edited);
    if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  }
  const q = await prepareClientQuote(token, Number((await context.params).id), body, true);
  if ("error" in q) return NextResponse.json({ error: q.error }, { status: q.status });

  const quoteToken = newClientQuoteToken();
  // Stored before the record so a saved quote always has its file; an orphan file from a failed save is harmless.
  const pdfPath = `enquiries/${q.enquiry.id}/quotes/${quoteToken.slice(0, 12)}/${pdfFileName(q.enquiry.ref)}`;
  await writeStoredFile(pdfPath, q.pdf);
  const userId = getTokenUserId(token);
  const sender = await prisma.$transaction(async (tx) => {
    await tx.clientQuote.updateMany({ where: { enquiry_id: q.enquiry.id, superseded_at: null, accepted_at: null }, data: { superseded_at: new Date() } });
    await tx.clientQuote.create({
      data: { enquiry_id: q.enquiry.id, token: quoteToken, email: q.email, currency: q.currency, valid_until: new Date(q.valid_until), options: q.options, pdf_path: pdfPath, sent_by_id: userId },
    });
    await tx.enquiryEvent.create({
      data: { enquiry_id: q.enquiry.id, action: "quote_sent_to_client", note: `Sent ${q.options.map((o) => `Option ${o.number}`).join(", ")} to ${q.email}`, created_by_id: userId },
    });
    return tx.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true } });
  });
  revalidateEnquiryPages();

  const url = new URL(clientQuotePath(quoteToken), publicBaseUrl(request)).toString();
  const validDays = Math.max(1, Math.ceil((Date.parse(q.valid_until) - Date.parse(new Date().toISOString().slice(0, 10))) / 86_400_000));
  const mail = renderEmail("client_quote", edited ?? (await getEmailTemplate(q.orgId, "client_quote")), {
    logo_src: q.logoPath ? "cid:logo" : null,
    contact_name: q.contactName,
    company: q.companyName,
    ref: q.enquiry.ref,
    sender: sender.name,
    link: url,
    valid_days: validDays,
    options: clientQuoteSummary(q.options),
  });
  const emailJobId = await queueEmail({ kind: "client_quote", to: q.email, ...mail, logoPath: q.logoPath, attachmentPath: pdfPath });
  return NextResponse.json({ url, path: clientQuotePath(quoteToken), email_job_id: emailJobId }, { status: 201 });
}
