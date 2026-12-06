import type { Prisma } from "@prisma/client";
import { clientLabel } from "@/types/client";
import { companyLogoUrl } from "@/types/company";
import { clientFormPath } from "@/lib/enquiry-client-form";
import { agentQuotePath } from "@/lib/enquiry-agent";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { clientReadScopeWhere, getActingUserIds, getAccountantOrgIds, getOperationsOrgIds, getManagerOrgIds, getManagerSalesmanIds, getSalesmanOrgIds, getTokenUserId, type ScopedToken } from "@/lib/scoping";
import { BLACKLISTED_ERROR, statusAfterEnquiry } from "@/lib/client-status-flow";
import { CONTACT_FIELD_LABELS, missingContactFields } from "@/lib/client-contact";
import { enquiryRef, enquiryStatuses, isEnquiryPriority, parseEnquiryRef, readContainers, type EnquiryListItem, type EnquiryStatus } from "@/types/enquiry";
import { DEFAULT_DIMENSION_UNIT, readPackages } from "@/lib/freight";
import { readQuoteLines } from "@/lib/quote-lines";
import { intParam, literal, pageParam, paging, param, sizeParam, type Paged, type SearchParams } from "@/lib/list-params";
import { isOwnerRole } from "@/lib/roles";
import { enquiryNeedsApproval } from "@/lib/approvals";
import { flaggedTaskWhere } from "@/lib/enquiry-follow-ups";
import { readModeOption, sortModes } from "@/lib/enquiry-modes";
import { clientChoiceOf } from "@/lib/client-quote";

/** Salesmen: own. Managers: own + their salesmen's. Accountants / operations: their assigned companies'. Owner: all. */
export async function enquiryScopeWhere(token: ScopedToken): Promise<Prisma.EnquiryWhereInput> {
  const userId = getTokenUserId(token);
  if (isOwnerRole(token.role_id)) return {};
  if (token.role_id === 4) return { org_id: { in: await getAccountantOrgIds(userId) } };
  if (token.role_id === 5) return { org_id: { in: await getOperationsOrgIds(userId) } };
  if (token.role_id === 2) {
    const [acting, salesmanIds] = await Promise.all([getActingUserIds(userId), getManagerSalesmanIds(userId)]);
    return { created_by_id: { in: [...acting, ...salesmanIds] } };
  }
  if (token.role_id === 3) return { created_by_id: { in: await getActingUserIds(userId) } };
  return { id: -1 };
}

// A function so "due" is measured against today on every request.
const enquiryListInclude = () => ({
  client: { select: { name: true, department: true, category: true, credit_approved: true, credit_days_approved: true, mail_id: true } },
  organization: { select: { id: true, name: true, prefix: true, export_office_no: true, logo_path: true } },
  createdBy: { select: { name: true } },
  order: { select: { id: true, job_no: true, status: true } },
  events: { include: { createdBy: { select: { name: true } } }, orderBy: { created_at: "desc" } },
  cancelledBy: { select: { name: true } },
  followUps: { include: { createdBy: { select: { name: true } } }, orderBy: { created_at: "desc" } },
  followUpTasks: { where: flaggedTaskWhere(), select: { id: true } },
  agentRequests: { include: { agent: { select: { name: true, email: true } } }, orderBy: { sent_at: "desc" } },
  quoteOptions: { orderBy: { created_at: "asc" } },
  modeOptions: true,
  // Only the latest acceptance, for the "Client chose" chip (indexed by enquiry_id).
  clientQuotes: { where: { accepted_at: { not: null } }, orderBy: { accepted_at: "desc" }, take: 1, select: { options: true, accepted_option_id: true, accepted_at: true } },
}) satisfies Prisma.EnquiryInclude;

type EnquiryWithList = Prisma.EnquiryGetPayload<{ include: ReturnType<typeof enquiryListInclude> }>;

/** One enquiry as a list item, if it's in the user's scope (dialogs that need the same shape the list shows). */
export async function findEnquiryItem(token: ScopedToken, id: number): Promise<EnquiryListItem | null> {
  const e = await prisma.enquiry.findFirst({ where: { AND: [{ id }, await enquiryScopeWhere(token)] }, include: enquiryListInclude() });
  return e ? toListItem(e) : null;
}

const STATUSES: readonly EnquiryStatus[] = enquiryStatuses;

function toListItem(e: EnquiryWithList): EnquiryListItem {
  return {
    id: e.id,
    ref: enquiryRef(e.id, e.organization.prefix),
    company: { id: e.organization.id, name: e.organization.name, prefix: e.organization.prefix, export_office_no: e.organization.export_office_no, logo_url: companyLogoUrl(e.organization) },
    client_id: e.client_id,
    client_name: clientLabel(e.client),
    client_email: e.client.mail_id,
    client_category: e.client.category,
    priority: (isEnquiryPriority(e.priority) ? e.priority : 0),
    details_pending: e.details_pending,
    enquiry_date: e.enquiry_date.toISOString().slice(0, 10),
    mode: e.mode,
    direction: e.direction,
    extra_modes: sortModes(e.modeOptions.map(readModeOption)),
    client_choice: clientChoiceOf(e.clientQuotes[0]),
    from: e.from,
    to: e.to,
    collection_address: e.collection_address,
    job_ref: e.job_ref,
    incoterm: e.incoterm,
    payment_mode: e.payment_mode,
    credit_days: e.credit_days,
    clearance: e.clearance,
    needs_approval: e.needs_approval,
    approval_required: enquiryNeedsApproval(e, e.client),
    approval_status: e.approval_status,
    is_dg: e.is_dg,
    un_number: e.un_number,
    packages: readPackages(e.packages),
    dimension_unit: e.dimension_unit ?? DEFAULT_DIMENSION_UNIT,
    actual_weight: e.actual_weight?.toNumber() ?? null,
    weight_unit: e.weight_unit ?? "kg",
    stackable: e.stackable,
    chargeable_weight: e.chargeable_weight?.toNumber() ?? null,
    cbm: e.cbm?.toNumber() ?? null,
    pieces: e.pieces,
    package_type: e.package_type,
    volumetric_weight: e.volumetric_weight?.toNumber() ?? null,
    service_type: e.service_type,
    reefer_temp: e.reefer_temp?.toNumber() ?? null,
    gauge: e.gauge,
    truck_type: e.truck_type,
    provisional_cost: e.provisional_cost?.toNumber() ?? null,
    provisional_profit: e.provisional_profit?.toNumber() ?? null,
    quote_lines: readQuoteLines(e.quote_lines),
    containers: readContainers(e.containers),
    actual_cost: e.actual_cost?.toNumber() ?? null,
    actual_profit: e.actual_profit?.toNumber() ?? null,
    notes: e.notes,
    status: (STATUSES.includes(e.status as EnquiryStatus) ? e.status : "inquiry_received") as EnquiryStatus,
    created_by: e.createdBy.name,
    created_at: e.created_at.toISOString(),
    order: e.order ? { id: e.order.id, job_no: e.order.job_no, status: e.order.status } : null,
    cancel_reason: e.cancel_reason,
    cancelled_at: e.cancelled_at?.toISOString() ?? null,
    cancelled_by: e.cancelledBy?.name ?? null,
    follow_ups: e.followUps.map((f) => ({ id: f.id, comment: f.comment, by: f.createdBy.name, at: f.created_at.toISOString() })),
    follow_up_due: e.followUpTasks.length > 0,
    events: e.events.map((ev) => ({
      id: ev.id,
      action: ev.action,
      to_status: ev.to_status,
      prev_cost: ev.prev_cost?.toNumber() ?? null,
      prev_profit: ev.prev_profit?.toNumber() ?? null,
      cost: ev.cost?.toNumber() ?? null,
      profit: ev.profit?.toNumber() ?? null,
      note: ev.note,
      order_id: ev.order_id,
      by: ev.createdBy.name,
      at: ev.created_at.toISOString(),
    })),
    client_form: e.client_form_token
      ? { email: e.client_form_email, sent_at: e.client_form_sent_at?.toISOString() ?? null, path: clientFormPath(e.client_form_token) }
      : null,
    agent_requests: e.agentRequests.map((r) => ({
      id: r.id,
      agent_id: r.agent_id,
      mode: r.mode,
      agent: r.agent.name,
      email: r.agent.email,
      sent_at: r.sent_at.toISOString(),
      cost: r.cost?.toNumber() ?? null,
      notes: r.notes,
      replied_at: r.replied_at?.toISOString() ?? null,
      path: agentQuotePath(r.token),
    })),
    selected_quote_option_id: e.selected_quote_option_id,
    quote_options: e.quoteOptions.map((o) => ({
      id: o.id,
      agent_id: o.agent_id,
      agent: o.agent_name,
      mode: o.mode,
      lines: readQuoteLines(o.lines),
      cost: o.cost.toNumber(),
      selling: o.selling.toNumber(),
      currency: o.currency,
      fx_rate: o.fx_rate.toNumber(),
      updated_at: o.updated_at.toISOString(),
    })),
    client_signature:
      e.client_signed_name && e.client_signed_at
        ? { name: e.client_signed_name, at: e.client_signed_at.toISOString(), url: `/api/enquiries/${e.id}/signature` }
        : null,
  };
}

/** Search by ref (ENQ-00012 / 12), client name or job no. */
function enquirySearchWhere(q: string | undefined): Prisma.EnquiryWhereInput {
  if (!q) return {};
  const or: Prisma.EnquiryWhereInput[] = [
    { client: { name: { contains: literal(q), mode: "insensitive" } } },
    { client: { department: { contains: literal(q), mode: "insensitive" } } },
    { order: { job_no: { contains: literal(q), mode: "insensitive" } } },
  ];
  const refId = parseEnquiryRef(q);
  if (refId) or.push({ id: refId });
  return { OR: or };
}

export type EnquiryPage = Paged<EnquiryListItem> & {
  /** Per-status counts for the filter tabs (scope + search, ignoring the status filter). */
  counts: Record<EnquiryStatus | "all", number>;
  /** Companies with enquiries in scope + search (ignoring the company filter), for the company filter. */
  companies: { id: number; name: string; prefix: string | null; count: number }[];
  /** Managers / owner: who raised enquiries in scope + search + company (+ the owner's manager filter), for the salesman filter. */
  raisers: { id: number; name: string; role_id: number; count: number }[];
  /** Owner: every manager, for the manager (team) filter. */
  managers: { id: number; name: string }[];
  /** Enquiries in scope with a follow-up task that is due, or an open revision task. */
  followUpsDue: number;
  /** Quick enquiries in scope still waiting for their full details. */
  detailsPending: number;
  /** Enquiry opened via ?followUp= or ?view=, loaded even when it is not on the current page. */
  focus: EnquiryListItem | null;
};

/**
 * Priority first, then newest. Managers: priority, then grouped by who raised it (managers' own first,
 * then each salesman by name), then newest.
 */
function enquiryListOrder(token: ScopedToken): Prisma.EnquiryOrderByWithRelationInput[] {
  const newest: Prisma.EnquiryOrderByWithRelationInput[] = [{ enquiry_date: "desc" }, { id: "desc" }];
  if (token.role_id === 2) {
    return [{ priority: "desc" }, { createdBy: { role_id: "asc" } }, { createdBy: { name: "asc" } }, { created_by_id: "asc" }, ...newest];
  }
  return [{ priority: "desc" }, ...newest];
}

export async function getEnquiriesPage(token: ScopedToken, params: SearchParams): Promise<EnquiryPage> {
  const page = pageParam(params);
  const pageSize = sizeParam(params);
  const status = param(params, "status");
  const scope = await enquiryScopeWhere(token);
  const base: Prisma.EnquiryWhereInput = { AND: [scope, enquirySearchWhere(param(params, "q"))] };
  const companyId = intParam(params, "company");
  const byCompanyWhere: Prisma.EnquiryWhereInput = companyId ? { org_id: companyId } : {};
  // Who raised it: ?salesman=<id> (one person) or ?manager=<id> (owner: that manager and their salesmen). Scope still applies.
  const raiserFilters = isOwnerRole(token.role_id) || token.role_id === 2;
  const salesmanId = raiserFilters ? intParam(params, "salesman") : undefined;
  const managerId = isOwnerRole(token.role_id) ? intParam(params, "manager") : undefined;
  const teamIds = managerId
    ? [managerId, ...(await prisma.managerSalesman.findMany({ where: { manager_id: managerId }, select: { salesman_id: true } })).map((r) => r.salesman_id)]
    : null;
  const byRaiserWhere: Prisma.EnquiryWhereInput = {
    AND: [salesmanId ? { created_by_id: salesmanId } : {}, teamIds ? { created_by_id: { in: teamIds } } : {}],
  };
  // ?flag= from the banners: follow-up due, or quick enquiries waiting for details.
  const followUpDueWhere: Prisma.EnquiryWhereInput = { followUpTasks: { some: flaggedTaskWhere() } };
  const pendingWhere: Prisma.EnquiryWhereInput = { details_pending: true, status: { not: "lost" } };
  const flag = param(params, "flag");
  const flagWhere: Prisma.EnquiryWhereInput = flag === "follow_up" ? followUpDueWhere : flag === "pending" ? pendingWhere : {};
  const searched: Prisma.EnquiryWhereInput = { AND: [base, byCompanyWhere, byRaiserWhere, flagWhere] };
  const where: Prisma.EnquiryWhereInput = status && STATUSES.includes(status as EnquiryStatus) ? { AND: [searched, { status }] } : searched;
  const focusId = intParam(params, "followUp") ?? intParam(params, "view");

  const [rows, total, grouped, followUpsDue, detailsPending, focus, byCompany, byRaiser] = await Promise.all([
    prisma.enquiry.findMany({ where, include: enquiryListInclude(), orderBy: enquiryListOrder(token), ...paging(page, pageSize) }),
    prisma.enquiry.count({ where }),
    prisma.enquiry.groupBy({ by: ["status"], where: searched, _count: { _all: true } }),
    prisma.enquiry.count({ where: { AND: [scope, followUpDueWhere] } }),
    prisma.enquiry.count({ where: { AND: [scope, pendingWhere] } }),
    focusId ? prisma.enquiry.findFirst({ where: { AND: [scope, { id: focusId }] }, include: enquiryListInclude() }) : null,
    prisma.enquiry.groupBy({ by: ["org_id"], where: { AND: [base, byRaiserWhere] }, _count: { _all: true } }),
    // Raiser options: in scope + search + company, ignoring the raiser filters.
    raiserFilters ? prisma.enquiry.groupBy({ by: ["created_by_id"], where: { AND: [base, byCompanyWhere, teamIds ? { created_by_id: { in: teamIds } } : {}] }, _count: { _all: true } }) : [],
  ]);
  const [raiserUsers, managerUsers] = await Promise.all([
    byRaiser.length
      ? prisma.user.findMany({ where: { id: { in: byRaiser.map((g) => g.created_by_id) } }, select: { id: true, name: true, role_id: true }, orderBy: { name: "asc" } })
      : [],
    isOwnerRole(token.role_id) ? prisma.user.findMany({ where: { role_id: 2 }, select: { id: true, name: true }, orderBy: { name: "asc" } }) : [],
  ]);
  const raiserCounts = new Map(byRaiser.map((g) => [g.created_by_id, g._count._all]));
  const raisers = raiserUsers.map((u) => ({ ...u, count: raiserCounts.get(u.id) ?? 0 }));
  const orgs = await prisma.organization.findMany({
    where: { id: { in: byCompany.map((g) => g.org_id) } },
    select: { id: true, name: true, prefix: true },
    orderBy: { name: "asc" },
  });
  const companyCounts = new Map(byCompany.map((g) => [g.org_id, g._count._all]));
  const companies = orgs.map((o) => ({ ...o, count: companyCounts.get(o.id) ?? 0 }));

  const counts = Object.fromEntries(["all", ...STATUSES].map((k) => [k, 0])) as EnquiryPage["counts"];
  for (const g of grouped) {
    if (g.status in counts) counts[g.status as EnquiryStatus] = g._count._all;
    counts.all += g._count._all;
  }

  return { rows: rows.map(toListItem), total, page, pageSize, counts, companies, raisers, managers: managerUsers, followUpsDue, detailsPending, focus: focus ? toListItem(focus) : null };
}

export function revalidateEnquiryPages() {
  for (const role of ["salesman", "manager", "accountant", "admin"]) revalidatePath(`/dashboard/${role}/enquiries`);
}

/**
 * Checks shared by raising an enquiry and sending the enquiry form to a client: the client is the user's and not
 * black listed, the company is one the user works for (default: the client's), and the client has contact details
 * when raising the enquiry moves their status on.
 */
export async function resolveEnquiryClient(token: ScopedToken, clientId: number, rawOrgId: unknown) {
  const client = await prisma.client.findFirst({
    where: { AND: [{ id: clientId }, await clientReadScopeWhere(token)] },
    select: { id: true, name: true, org_id: true, status: true, assigned_salesman_id: true, contact_person_name: true, contact_no: true, contact_person_designation: true, mail_id: true },
  });
  if (!client) return { error: "Client not found", status: 404 } as const;
  if (client.status === "blacklisted") return { error: BLACKLISTED_ERROR, status: 403 } as const;

  const orgId = rawOrgId === undefined || rawOrgId === null || rawOrgId === "" ? client.org_id : Number(rawOrgId);
  if (orgId !== client.org_id && !isOwnerRole(token.role_id)) {
    const userId = getTokenUserId(token);
    const allowed = token.role_id === 3 ? await getSalesmanOrgIds(userId) : token.role_id === 5 ? await getOperationsOrgIds(userId) : await getManagerOrgIds(userId);
    if (!allowed.includes(orgId)) return { error: "You don't work for that company", status: 403 } as const;
  }

  // Raising an enquiry moves the client to "enquiry" (or back to "onboarded" if dormant); past Lead that needs contact details.
  const nextStatus = statusAfterEnquiry(client.status);
  const missing = nextStatus ? missingContactFields(client) : [];
  if (missing.length) {
    return {
      error: `Add the client's ${missing.map((k) => CONTACT_FIELD_LABELS[k].toLowerCase()).join(", ")} before raising an enquiry`,
      status: 422,
      extra: { code: "CONTACT_REQUIRED", missing },
    } as const;
  }
  return { client, orgId, nextStatus } as const;
}
