import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { pdfFileName, prepareClientQuote } from "@/lib/client-quote-send";

/** "Download PDF only": the quotation for the chosen options, for sharing by hand. Creates no record and no link. */
export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "enquiries.send_client"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const prepared = await prepareClientQuote(token, Number((await context.params).id), await request.json().catch(() => ({})), false);
  if ("error" in prepared) return NextResponse.json({ error: prepared.error }, { status: prepared.status });
  return new NextResponse(Buffer.from(prepared.pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${pdfFileName(prepared.enquiry.ref)}"`, "Cache-Control": "no-store" },
  });
}
