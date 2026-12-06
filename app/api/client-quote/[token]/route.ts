import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { allowAttempt, clientIp } from "@/lib/rate-limit";
import { revalidateEnquiryPages } from "@/lib/enquiries";
import { noteFollowUpTasks } from "@/lib/enquiry-follow-ups";
import { clientQuoteProblem, readClientQuoteOptions } from "@/lib/client-quote";

const MODE_NAME: Record<string, string> = { sea: "Sea", air: "Air", land: "Road" };

/**
 * Public (no sign-in; the link token is the credential): the client accepts one option of a quote they were sent.
 * Body: option_id. One acceptance per link; a person still confirms the enquiry.
 */
export async function POST(req: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  // Public endpoint: 20 tries per IP every 10 minutes.
  if (!allowAttempt(`client-quote:${clientIp(req.headers)}`, 20, 10 * 60_000)) return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
  const quote = await prisma.clientQuote.findUnique({
    where: { token },
    select: { id: true, enquiry_id: true, options: true, currency: true, valid_until: true, superseded_at: true, accepted_at: true, sent_by_id: true, enquiry: { select: { status: true } } },
  });
  if (!quote) return NextResponse.json({ error: "This link isn't valid." }, { status: 404 });
  const problem = clientQuoteProblem(quote, quote.enquiry.status, new Date());
  if (problem) return NextResponse.json({ error: problem }, { status: 409 });

  const body = await req.json().catch(() => ({}));
  const option = readClientQuoteOptions(quote.options, quote.currency).find((o) => o.option_id === Number(body.option_id));
  if (!option) return NextResponse.json({ error: "Pick one of the options" }, { status: 400 });

  const saved = await prisma.$transaction(async (tx) => {
    // Conditional, so a double submit (or a newer send in between) can't record twice.
    const { count } = await tx.clientQuote.updateMany({
      where: { id: quote.id, accepted_at: null, superseded_at: null },
      data: { accepted_option_id: option.option_id, accepted_at: new Date() },
    });
    if (!count) return false;
    const note = `Client chose Option ${option.number} (${MODE_NAME[option.mode] ?? option.mode})`;
    await tx.enquiryEvent.create({ data: { enquiry_id: quote.enquiry_id, action: "client_accepted", note, created_by_id: quote.sent_by_id } });
    await noteFollowUpTasks(tx, quote.enquiry_id, { action: "client_accepted", note, by: quote.sent_by_id });
    return true;
  });
  if (!saved) return NextResponse.json({ error: "You've already accepted an option." }, { status: 409 });
  revalidateEnquiryPages();
  return NextResponse.json({ ok: true });
}
