import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { getTokenUserId } from "@/lib/scoping";
import { applyClientStatus, revalidateClientViews } from "@/lib/client-status-flow";
import { getEnquiriesPage, resolveEnquiryClient, revalidateEnquiryPages } from "@/lib/enquiries";
import { parseQuickExtraModes, enquiryDetailsData, parseEnquiryDetails } from "@/lib/enquiry-fields";
import { modeOptionData } from "@/lib/enquiry-modes";
import { enquiryOwnerId } from "@/lib/enquiry-owner";
import { parseQuoteLines } from "@/lib/quote-lines";
import { clearanceJobRefs, enquiryModes, enquiryRef, MAX_CONTAINERS_PER_TYPE, primaryContainer, readContainers, truckTypes } from "@/types/enquiry";

export async function GET(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "enquiries.view"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  // Paginated like the UI: ?page=&status=&q=
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const { rows, total, page, pageSize, counts } = await getEnquiriesPage(token, params);
  return NextResponse.json({ enquiries: rows, total, page, pageSize, counts });
}


/**
 * Salesmen, managers, operations and the owner / super admin raise enquiries (operations for any client of their
 * companies; the client's salesman owns those: enquiryOwnerId). Cost and profit are optional: with both the enquiry
 * starts as "quoted", otherwise as "inquiry_received" (quote it later).
 * `quick: true` saves only client, mode, from and to (details_pending) so the salesman gets a ref to reply with;
 * the rest is filled in later through PATCH, and the enquiry can't move on until then.
 */
export async function POST(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "enquiries.create"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await request.json();
  const quick = body.quick === true;
  const clientId = Number(body.client_id);
  const blank = (v: unknown) => v === undefined || v === null || v === "";
  // Itemised quote lines give the totals; otherwise the older single cost / profit pair.
  const lines = !quick && Array.isArray(body.quote_lines) && body.quote_lines.length ? parseQuoteLines(body.quote_lines) : null;
  if (lines && "error" in lines) return NextResponse.json({ error: lines.error }, { status: 400 });
  const hasQuote = !quick && (!!lines || !blank(body.provisional_cost) || !blank(body.provisional_profit));
  const cost = lines ? lines.cost : hasQuote ? Number(body.provisional_cost) : null;
  const profit = lines ? lines.profit : hasQuote ? Number(body.provisional_profit) : null;

  if (!Number.isInteger(clientId)) return NextResponse.json({ error: "Select a client" }, { status: 400 });
  const details = quick ? quickDetails(body) : parseEnquiryDetails(body);
  if ("error" in details) return NextResponse.json({ error: details.error }, { status: 400 });
  if (hasQuote && !lines) {
    if (blank(body.provisional_cost) || !Number.isFinite(cost) || cost! < 0) return NextResponse.json({ error: "Enter both cost and profit, or leave both empty" }, { status: 400 });
    if (blank(body.provisional_profit) || !Number.isFinite(profit)) return NextResponse.json({ error: "Enter both cost and profit, or leave both empty" }, { status: 400 });
  }

  const resolved = await resolveEnquiryClient(token, clientId, body.org_id);
  if ("error" in resolved) return NextResponse.json({ error: resolved.error, ...("extra" in resolved ? resolved.extra : {}) }, { status: resolved.status });
  const { client, orgId, nextStatus } = resolved;
  const actorId = getTokenUserId(token);
  const ownerId = enquiryOwnerId({ role_id: Number(token.role_id), id: actorId }, client.assigned_salesman_id);
  // Raised by someone else (operations): the history says who.
  const raisedBy = ownerId === actorId ? null : await prisma.user.findUnique({ where: { id: actorId }, select: { name: true } });

  const enquiry = await prisma.$transaction(async (tx) => {
    const created = await tx.enquiry.create({
      data: {
        client_id: clientId,
        org_id: orgId,
        ...("quick" in details ? details.quick : enquiryDetailsData(details.data)),
        needs_approval: body.needs_approval === true,
        provisional_cost: cost,
        provisional_profit: profit,
        ...(lines ? { quote_lines: lines.lines } : {}),
        status: hasQuote ? "quoted" : "inquiry_received",
        created_by_id: ownerId,
      },
    });
    const extraModes = "data" in details ? details.data.extra_modes : details.extra_modes;
    if (extraModes.length) {
      await tx.enquiryModeOption.createMany({ data: extraModes.map((m) => ({ ...modeOptionData(m), enquiry_id: created.id })) });
    }
    await tx.enquiryEvent.create({
      data: {
        enquiry_id: created.id,
        action: hasQuote ? "quoted" : "inquiry_received",
        to_status: hasQuote ? "quoted" : "inquiry_received",
        cost,
        profit,
        note: raisedBy ? `Raised by ${raisedBy.name} (operations)` : null,
        created_by_id: actorId,
      },
    });
    if (nextStatus) {
      // A dormant client coming back isn't a new onboarding, so no KPI entry for it.
      await applyClientStatus(tx, client, nextStatus, actorId, { reason: "enquiry raised", source: "enquiry" });
    }
    return created;
  });

  revalidateEnquiryPages();
  if (nextStatus) revalidateClientViews();
  const org = await prisma.organization.findUnique({ where: { id: orgId }, select: { prefix: true } });
  return NextResponse.json(
    { enquiry: { id: enquiry.id, status: enquiry.status, ref: enquiryRef(enquiry.id, org?.prefix) }, client_status: nextStatus },
    { status: 201 },
  );
}

/**
 * Quick enquiry: mode, optional route and optional "clearance only"; payment defaults to cash and everything else
 * waits for the full form (which requires the route). A skipped From / To is stored as "".
 */
function quickDetails(body: Record<string, unknown>) {
  const from = String(body.from ?? "").trim();
  const to = String(body.to ?? "").trim();
  if (!enquiryModes.includes(body.mode as never)) return { error: "Invalid mode of transport" };
  const clearanceOnly = body.clearance_only === true;
  const jobRef = clearanceOnly ? clearanceJobRefs[body.mode as string] : undefined;
  if (clearanceOnly && !jobRef) return { error: "Clearance only needs sea, air or road" };
  // Sea: optional FCL counts; reefer temperatures etc. are asked for when the details are completed.
  const containers = body.mode === "sea" ? readContainers(body.containers) : [];
  if (containers.some((c) => c.qty > MAX_CONTAINERS_PER_TYPE)) return { error: `Container quantities must be whole numbers from 1 to ${MAX_CONTAINERS_PER_TYPE}` };
  // Land: an optional truck type.
  const truckType = body.mode === "land" ? String(body.truck_type ?? "") : "";
  if (truckType && !truckTypes.includes(truckType as never)) return { error: "Select a truck type" };
  const equipment = containers.length ? { containers, service_type: primaryContainer(containers) } : truckType ? { truck_type: truckType } : {};
  const direction = body.direction === "export" ? "export" : body.direction === "import" ? "import" : null;
  const extras = parseQuickExtraModes(body.extra_modes, body.mode as string);
  if ("error" in extras) return extras;
  return { extra_modes: extras.data, quick: { enquiry_date: new Date(new Date().toISOString().slice(0, 10)), mode: body.mode as string, direction, from, to, ...(jobRef ? { job_ref: jobRef, clearance: true } : {}), ...equipment, payment_mode: "cash", details_pending: true } };
}
