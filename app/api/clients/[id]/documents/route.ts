import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { crProfileData } from "@/lib/cr-extract";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { getTokenUserId } from "@/lib/scoping";
import { parseDateOnly } from "@/lib/salesman-targets";
import { removeDocumentFile, storeUploadedFile, validateDocumentFile } from "@/lib/company-documents";
import {
  MAX_CLIENT_DOCUMENTS_PER_UPLOAD,
  findScopedClient,
  getClientDocuments,
  serializeClientDocument,
} from "@/lib/client-documents";
import { isClientDocType, isKycDocType } from "@/types/client";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: Params) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "clients.view"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const client = await findScopedClient(token, Number((await context.params).id));
  if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 });
  return NextResponse.json({ documents: await getClientDocuments(client.documentClientIds) });
}

/**
 * Attach documents to a client. Multipart: description, expiry_date?, file (one or more).
 * Each file becomes its own document sharing the description and expiry.
 */
export async function POST(request: NextRequest, context: Params) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "clients.documents"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const client = await findScopedClient(token, Number((await context.params).id));
  if (!client) return NextResponse.json({ error: "Client not found" }, { status: 404 });

  const form = await request.formData();
  const description = String(form.get("description") ?? "").trim();
  const expiryRaw = String(form.get("expiry_date") ?? "").trim();
  const files = form.getAll("file").filter((f): f is File => f instanceof File && f.size > 0);

  if (!description) return NextResponse.json({ error: "Description is required" }, { status: 400 });
  const expiry = expiryRaw ? parseDateOnly(expiryRaw) : null;
  if (expiryRaw && !expiry) return NextResponse.json({ error: "Invalid expiry date" }, { status: 400 });
  const docTypeRaw = String(form.get("doc_type") ?? "").trim();
  if (docTypeRaw && !isClientDocType(docTypeRaw)) return NextResponse.json({ error: "Invalid document type" }, { status: 400 });
  const docType = docTypeRaw || null;
  if (docType && isKycDocType(docType) && !expiry) return NextResponse.json({ error: "KYC documents need an expiry date" }, { status: 400 });
  if (files.length === 0) return NextResponse.json({ error: "Attach at least one file" }, { status: 400 });
  if (files.length > MAX_CLIENT_DOCUMENTS_PER_UPLOAD) {
    return NextResponse.json({ error: `Upload up to ${MAX_CLIENT_DOCUMENTS_PER_UPLOAD} files at a time` }, { status: 400 });
  }
  for (const file of files) {
    const fileError = validateDocumentFile(file);
    if (fileError) return NextResponse.json({ error: `${file.name}: ${fileError}` }, { status: 400 });
  }

  const stored: Awaited<ReturnType<typeof storeUploadedFile>>[] = [];
  try {
    for (const file of files) stored.push(await storeUploadedFile(`clients/${client.documentOwnerId}`, file));
    // A CR upload also saves the details read from it on the company (department rows show their company's).
    const crData = docType === "cr" ? crProfileData(form.get("cr_details")) : {};
    const docs = await prisma.$transaction(async (tx) => {
      const created = [];
      for (const s of stored) {
        created.push(
          await tx.clientDocument.create({
            data: { client_id: client.documentOwnerId, description: description.slice(0, 200), doc_type: docType, expiry_date: expiry, uploaded_by_id: getTokenUserId(token), ...s },
            include: { uploadedBy: { select: { name: true } } },
          }),
        );
      }
      if (Object.keys(crData).length) await tx.client.update({ where: { id: client.documentOwnerId }, data: crData });
      return created;
    });
    if (Object.keys(crData).length) {
      for (const tag of ["salesman-clients", "admin-clients"]) revalidateTag(tag, { expire: 0 });
    }
    return NextResponse.json({ documents: docs.map(serializeClientDocument) }, { status: 201 });
  } catch {
    await Promise.all(stored.map((s) => removeDocumentFile(s.file_path)));
    return NextResponse.json({ error: "Failed to save the documents. Please try again." }, { status: 500 });
  }
}
