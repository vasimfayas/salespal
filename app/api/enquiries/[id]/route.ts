import { NextResponse, type NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { getTokenUserId, hasRole } from "@/lib/scoping";
import { enquiryScopeWhere, revalidateEnquiryPages } from "@/lib/enquiries";
import { readModeOption, removedModeInUse, sortModes, modeOptionData } from "@/lib/enquiry-modes";
import { titleCase } from "@/lib/utils";
import { ENQUIRY_FIELD_LABELS, enquiryDetailsData, parseEnquiryDetails, type EnquiryDetails } from "@/lib/enquiry-fields";
import { packagesKey, readPackages } from "@/lib/freight";
import { readContainers } from "@/types/enquiry";

/**
 * Edit an enquiry's shipment details (salesmen / managers) while it isn't confirmed.
 * Client, cost / profit and status are not editable here: figures go through Quote / Offer revised
 * so the history keeps the old values. Each edit is logged as an "edited" event listing the fields changed.
 */
export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasRole(token, [1, 2, 3])) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const enquiry = await prisma.enquiry.findFirst({ where: { AND: [{ id: Number(id) }, await enquiryScopeWhere(token)] } });
  if (!enquiry) return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  if (enquiry.status === "confirmed") return NextResponse.json({ error: "A confirmed enquiry can't be edited" }, { status: 409 });
  if (enquiry.status === "sent_to_client") return NextResponse.json({ error: "The client is still filling in this form. Edit it once they submit." }, { status: 409 });

  const body = await request.json().catch(() => ({}));
  const details = parseEnquiryDetails(body);
  if ("error" in details) return NextResponse.json({ error: details.error }, { status: 400 });
  const needsApproval = typeof body.needs_approval === "boolean" ? body.needs_approval : enquiry.needs_approval;

  // Dates by time, Decimals (weight / CBM) by value, packing lists by content, everything else as-is.
  const comparable = (v: unknown) => (v instanceof Date ? v.getTime() : v instanceof Prisma.Decimal ? v.toNumber() : v);
  const same = (key: Exclude<keyof EnquiryDetails, "extra_modes">) =>
    key === "packages"
      ? packagesKey(readPackages(enquiry.packages)) === packagesKey(details.data.packages)
      : key === "containers"
        ? JSON.stringify(readContainers(enquiry.containers)) === JSON.stringify(details.data.containers ?? [])
      : key === "dimension_unit" && !enquiry.packages && !details.data.packages
        ? true // the unit only matters once there are dimensions
      : key === "pieces" && enquiry.pieces === null && details.data.packages
        ? true // derived from the lines; older enquiries never stored it
        : comparable(enquiry[key]) === comparable(details.data[key]);
  // Extra modes live in their own table: compared as a set, and one that options are tagged with can't be removed.
  const [currentModes, optionModes] = await Promise.all([
    prisma.enquiryModeOption.findMany({ where: { enquiry_id: enquiry.id } }),
    prisma.enquiryQuoteOption.findMany({ where: { enquiry_id: enquiry.id }, select: { mode: true } }),
  ]);
  const nextModes = sortModes(details.data.extra_modes);
  const inUse = removedModeInUse(currentModes.map((m) => m.mode), nextModes.map((m) => m.mode), optionModes.map((o) => o.mode));
  if (inUse) return NextResponse.json({ error: `${titleCase(inUse)} has options. Delete its options first.` }, { status: 400 });
  const modesChanged = JSON.stringify(sortModes(currentModes.map(readModeOption))) !== JSON.stringify(nextModes);
  const changed: string[] = (Object.keys(details.data) as (keyof EnquiryDetails)[]).filter((key) =>
    key === "extra_modes" ? modesChanged : !same(key),
  );
  if (needsApproval !== enquiry.needs_approval) changed.push("needs_approval");
  // Saving the full form completes a quick enquiry, even if nothing else changed.
  if (enquiry.details_pending) changed.push("details_pending");
  if (changed.length === 0) return NextResponse.json({ ok: true, changed: [] });
  const label = (key: string) => (key === "needs_approval" ? `manager approval (${needsApproval ? "on" : "off"})` : key === "details_pending" ? "completed the quick enquiry" : ENQUIRY_FIELD_LABELS[key as keyof EnquiryDetails]);

  await prisma.$transaction([
    prisma.enquiry.update({ where: { id: enquiry.id }, data: { ...enquiryDetailsData(details.data), needs_approval: needsApproval, details_pending: false } }),
    ...(modesChanged
      ? [
          prisma.enquiryModeOption.deleteMany({ where: { enquiry_id: enquiry.id, mode: { notIn: nextModes.map((m) => m.mode) } } }),
          ...nextModes.map((m) =>
            prisma.enquiryModeOption.upsert({
              where: { enquiry_id_mode: { enquiry_id: enquiry.id, mode: m.mode } },
              create: { ...modeOptionData(m), enquiry_id: enquiry.id },
              update: modeOptionData(m),
            }),
          ),
        ]
      : []),
    prisma.enquiryEvent.create({
      data: {
        enquiry_id: enquiry.id,
        action: "edited",
        from_status: enquiry.status,
        to_status: enquiry.status,
        note: `Changed ${changed.map(label).join(", ")}`,
        created_by_id: getTokenUserId(token),
      },
    }),
  ]);

  revalidateEnquiryPages();
  return NextResponse.json({ ok: true, changed });
}
