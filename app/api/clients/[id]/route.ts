import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { getToken } from "next-auth/jwt";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { clientScopeWhere } from "@/lib/scoping";
import { clientCategoryLabels, isClientCategory, type ClientCategory } from "@/types/client";
import { departmentTaken, normalizeCrNo, parseCrExpiryDate } from "@/lib/client-fields";
import { applyClientStatus, isClientStatus, statusChangeError } from "@/lib/client-status-flow";
import { SUPER_ADMIN_ROLE } from "@/lib/roles";
import { removeDocumentFile } from "@/lib/company-documents";
import { cleanText, contactRequiredMessage, missingContactFields, statusRequiresContact } from "@/lib/client-contact";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "clients.view"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const client = await prisma.client.findFirst({
    where: { AND: [{ id: Number(id) }, await clientScopeWhere(token)] },
    include: {
      logs: {
        include: { author: { select: { name: true } } },
        orderBy: { created_at: "desc" },
        take: 50,
      },
      organization: true,
      assignedSalesman: { select: { name: true } },
    },
  });
  if (!client) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return NextResponse.json({ client });
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const body = await request.json();

  const scoped = await prisma.client.findFirst({ where: { AND: [{ id: Number(id) }, await clientScopeWhere(token)] } });
  if (!scoped) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  // A category-only change needs just the category permission (checked below).
  const categoryOnly = body.category !== undefined && Object.keys(body).length === 1;
  if (!categoryOnly && !(await can(token, "clients.edit"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const crNo = normalizeCrNo(body.cr_no);
  const crExpiry = parseCrExpiryDate(body.cr_expiry_date);
  if ((body.cr_no !== undefined && crNo === undefined) || !crExpiry.valid) {
    return NextResponse.json({ error: "Invalid CR number or expiry date" }, { status: 400 });
  }

  // A department shares its company's CR (kept on the company's main row), so its own CR fields aren't editable.
  const isDepartment = scoped.parent_client_id !== null;
  const department = body.department !== undefined ? cleanText(body.department) || null : undefined;
  if (department && (await departmentTaken(scoped.parent_client_id ?? scoped.id, department, scoped.id))) {
    return NextResponse.json({ error: "That department already exists for this company" }, { status: 409 });
  }

  if (crNo && !isDepartment) {
    const duplicateCr = await prisma.client.findFirst({
      where: { cr_no: crNo, id: { not: Number(id) } },
      select: { id: true },
    });
    if (duplicateCr) return NextResponse.json({ error: "CR number already exists" }, { status: 409 });
  }

  // Category (Standard / Premium): owners and managers only.
  if (body.category !== undefined) {
    if (!isClientCategory(body.category)) return NextResponse.json({ error: "Invalid client category" }, { status: 400 });
    if (!(await can(token, "clients.category"))) return NextResponse.json({ error: "Only managers can change a client's category" }, { status: 403 });
  }

  if (body.status !== undefined) {
    if (!isClientStatus(body.status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    const blocked = statusChangeError(Number(token.role_id), scoped.status, body.status);
    if (blocked) return NextResponse.json({ error: blocked }, { status: 403 });
  }

  // Contact details can't be blank on a client past Lead (checked against the values after this update)
  const nextStatus = body.status ?? scoped.status;
  if (statusRequiresContact(nextStatus)) {
    const pick = (key: "contact_person_name" | "contact_no" | "contact_person_designation") =>
      body[key] !== undefined ? cleanText(body[key]) : scoped[key];
    const missing = missingContactFields({
      contact_person_name: pick("contact_person_name"),
      contact_no: pick("contact_no"),
      contact_person_designation: pick("contact_person_designation"),
    });
    if (missing.length) {
      return NextResponse.json({ error: contactRequiredMessage(missing), code: "CONTACT_REQUIRED", missing }, { status: 422 });
    }
  }

  // Check duplicate contact details for other clients
  if (body.contact_no || body.mail_id) {
    const duplicate = await prisma.client.findFirst({
      where: {
        AND: [
          { id: { not: Number(id) } },
          {
            OR: [
              body.contact_no ? { contact_no: body.contact_no } : undefined,
              body.mail_id ? { mail_id: body.mail_id } : undefined,
            ].filter(Boolean) as any,
          },
        ],
      },
    });
    if (duplicate) {
      return NextResponse.json({ error: "Duplicate client details" }, { status: 409 });
    }
  }

  try {
    const client = await prisma.$transaction(async (tx) => {
      const updatedClient = await tx.client.update({
        where: { id: Number(id) },
        data: {
          name: body.name ?? undefined,
          contact_person_name: body.contact_person_name !== undefined ? cleanText(body.contact_person_name) : undefined,
          contact_person_designation:
            body.contact_person_designation !== undefined ? cleanText(body.contact_person_designation) || null : undefined,
          mail_id: body.mail_id ?? undefined,
          cr_no: body.cr_no !== undefined && !isDepartment ? crNo ?? null : undefined,
          cr_expiry_date: isDepartment ? undefined : crExpiry.value,
          contact_no: body.contact_no !== undefined ? cleanText(body.contact_no) : undefined,
          category: body.category ?? undefined,
          department,
          notes: body.notes !== undefined ? body.notes : undefined,
          location_coordinates: body.location_coordinates !== undefined ? body.location_coordinates : undefined,
        },
      });

      // A category-only change gets its own log line instead of "Client details updated".
      if (body.category !== undefined && body.category !== scoped.category) {
        await tx.clientLog.create({
          data: { client_id: updatedClient.id, action: `Marked as ${clientCategoryLabels[body.category as ClientCategory]} customer`, done_by: Number(token.id) },
        });
      }
      if (!categoryOnly) {
        await tx.clientLog.create({
          data: {
            client_id: updatedClient.id,
            action: `Client details updated: ${body.name || updatedClient.name}`,
            done_by: Number(token.id),
          },
        });
      }

      if (body.status && body.status !== scoped.status) {
        await applyClientStatus(tx, scoped, body.status, Number(token.id), { source: "manual" });
        return { ...updatedClient, status: body.status as string };
      }

      return updatedClient;
    });

    revalidateTag("salesman-dashboard", { expire: 0 });
    revalidateTag("salesman-clients", { expire: 0 });
    revalidateTag("admin-clients", { expire: 0 });
    revalidateTag("manager-dashboard", { expire: 0 });
    revalidateTag("manager-clients", { expire: 0 });
    return NextResponse.json({ client });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ error: "CR number already exists" }, { status: 409 });
    }
    console.error("Client update transaction error:", error);
    return NextResponse.json({ error: "Failed to update client" }, { status: 500 });
  }
}

/**
 * Super admin only. Deletes the client with its enquiries, tasks, history, contacts and uploaded files.
 * Refused while the client has orders (they hold payment records) or departments.
 */
export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (Number(token.role_id) !== SUPER_ADMIN_ROLE) return NextResponse.json({ error: "Only the super admin can delete a client" }, { status: 403 });

  const { id } = await context.params;
  const clientId = Number(id);
  if (!Number.isInteger(clientId)) return NextResponse.json({ error: "Invalid client" }, { status: 400 });

  const client = await prisma.client.findUnique({
    where: { id: clientId },
    select: { id: true, name: true, _count: { select: { orders: true, departments: true } }, documents: { select: { file_path: true } } },
  });
  if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 });
  if (client._count.orders > 0) {
    return NextResponse.json({ error: `${client.name} has ${client._count.orders} order(s) with payment records, so it can't be deleted` }, { status: 409 });
  }
  if (client._count.departments > 0) {
    return NextResponse.json({ error: `${client.name} has departments. Delete or move them first` }, { status: 409 });
  }

  await prisma.client.delete({ where: { id: clientId } });
  await Promise.all(client.documents.map((d) => removeDocumentFile(d.file_path)));

  for (const tag of ["salesman-dashboard", "salesman-clients", "admin-clients", "manager-dashboard", "manager-clients", "salesman-tasks", "manager-tasks"]) {
    revalidateTag(tag, { expire: 0 });
  }
  return NextResponse.json({ ok: true });
}
