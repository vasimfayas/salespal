import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { clientScopeWhere } from "@/lib/scoping";
import { applyClientStatus, isClientStatus, statusChangeError } from "@/lib/client-status-flow";
import { isLostReason, lostReasonText } from "@/types/enquiry";
import { cleanText, contactRequiredMessage, missingContactFields, statusRequiresContact } from "@/lib/client-contact";

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "clients.edit"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const body = await request.json();
  const scoped = await prisma.client.findFirst({ where: { AND: [{ id: Number(id) }, await clientScopeWhere(token)] } });
  if (!scoped) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!isClientStatus(body.status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const blocked = statusChangeError(Number(token.role_id), scoped.status, body.status);
  if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });

  // Marking a client lost needs a reason (kept in the client's history).
  let lostReason: string | undefined;
  if (body.status === "lost" && scoped.status !== "lost") {
    if (!isLostReason(body.lost_reason)) {
      return NextResponse.json({ error: "Select why this client was lost", code: "LOST_REASON_REQUIRED" }, { status: 422 });
    }
    const remark = cleanText(body.lost_remark);
    lostReason = lostReasonText(body.lost_reason, remark ? remark.slice(0, 300) : null);
  }

  // Moving past Lead needs contact details. They can be sent with the status change.
  const contact = {
    contact_person_name: cleanText(body.contact_person_name),
    contact_no: cleanText(body.contact_no),
    contact_person_designation: cleanText(body.contact_person_designation),
  };
  const sentContact = Object.values(contact).some((v) => v !== undefined);
  if (statusRequiresContact(body.status)) {
    const missing = missingContactFields({
      contact_person_name: contact.contact_person_name ?? scoped.contact_person_name,
      contact_no: contact.contact_no ?? scoped.contact_no,
      contact_person_designation: contact.contact_person_designation ?? scoped.contact_person_designation,
    });
    if (missing.length) {
      return NextResponse.json({ error: contactRequiredMessage(missing), code: "CONTACT_REQUIRED", missing }, { status: 422 });
    }
  }
  if (contact.contact_no) {
    const duplicate = await prisma.client.findFirst({ where: { contact_no: contact.contact_no, id: { not: scoped.id } }, select: { id: true } });
    if (duplicate) return NextResponse.json({ error: "Another client already has this phone number" }, { status: 409 });
  }

  // Moving to Follow up needs a date; a task is created for it.
  let followUpDue: Date | undefined;
  if (body.status === "follow_up" && scoped.status !== "follow_up") {
    followUpDue = typeof body.follow_up_date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.follow_up_date) ? new Date(body.follow_up_date) : undefined;
    if (!followUpDue || Number.isNaN(followUpDue.getTime())) {
      return NextResponse.json({ error: "Pick a follow-up date", code: "FOLLOW_UP_DATE_REQUIRED" }, { status: 422 });
    }
  }

  try {
    const client = await prisma.$transaction(async (tx) => {
      if (sentContact) {
        await tx.client.update({
          where: { id: scoped.id },
          data: {
            contact_person_name: contact.contact_person_name ?? undefined,
            contact_no: contact.contact_no ?? undefined,
            contact_person_designation: contact.contact_person_designation || undefined,
          },
        });
        await tx.clientLog.create({
          data: { client_id: scoped.id, action: "Contact details added", done_by: Number(token.id) },
        });
      }
      await applyClientStatus(tx, scoped, body.status, Number(token.id), { source: "manual", reason: lostReason });
      if (followUpDue) {
        await tx.task.create({
          data: {
            client_id: scoped.id,
            category: "client_follow_up",
            assigned_to_id: scoped.assigned_salesman_id,
            created_by_id: Number(token.id),
            description: `Follow up with ${scoped.name}`,
            due_date: followUpDue,
            notification: true,
            status: "pending",
          },
        });
      }
      return tx.client.findUniqueOrThrow({ where: { id: scoped.id } });
    });

    revalidateTag("salesman-dashboard", { expire: 0 });
    revalidateTag("salesman-clients", { expire: 0 });
    revalidateTag("admin-clients", { expire: 0 });
    revalidateTag("manager-dashboard", { expire: 0 });
    revalidateTag("manager-clients", { expire: 0 });
    if (followUpDue) {
      revalidateTag("salesman-tasks", { expire: 0 });
      revalidateTag("manager-tasks", { expire: 0 });
    }
    return NextResponse.json({ client });
  } catch (error) {
    console.error("Status update transaction error:", error);
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
  }
}
