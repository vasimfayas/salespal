import { can } from "@/lib/access";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { enquiryScopeWhere } from "@/lib/enquiries";
import { parseFx, parseQuoteLines, quoteTotals } from "@/lib/quote-lines";
import { agentForOrgWhere } from "@/lib/agents";
import { readOptionAgentId, readOptionMode } from "@/lib/quote-option-agent";

/** The enquiry's main mode and its extra modes: what an option may be tagged with. */
export const enquiryModesOf = (e: { mode: string; modeOptions: { mode: string }[] }) => [e.mode, ...e.modeOptions.map((m) => m.mode)];

/** Statuses an enquiry can still be (re)quoted from, so agent quotes can be added / changed. */
const OPEN = ["inquiry_received", "with_agent", "quoted", "revision_requested"];

/** Caller may price this enquiry (sales roles + operations, scoped). Returns the token and enquiry, or an error. */
export async function quoteOptionAccess(request: NextRequest, enquiryId: number) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return { error: "Unauthorized", status: 401 } as const;
  if (!(await can(token, "enquiries.quote"))) return { error: "Forbidden", status: 403 } as const;
  const enquiry = await prisma.enquiry.findFirst({
    where: { AND: [{ id: enquiryId }, await enquiryScopeWhere(token)] },
    select: { id: true, org_id: true, mode: true, status: true, selected_quote_option_id: true, modeOptions: { select: { mode: true } } },
  });
  if (!enquiry) return { error: "Enquiry not found", status: 404 } as const;
  if (!OPEN.includes(enquiry.status)) return { error: "This enquiry can't be quoted any more", status: 409 } as const;
  return { token, enquiry } as const;
}

/**
 * { agent_id?, lines } → what's stored on the option, or an error. No agent = "no agent yet" (assigned later). An agent
 * must work for the enquiry's company; `currentAgentId` (editing an option) may stay even if it has since been unlinked.
 */
export async function parseQuoteOption(body: { agent_id?: unknown; mode?: unknown; lines?: unknown; currency?: unknown; fx_rate?: unknown }, orgId: number, currentAgentId: number | null | undefined, modes: string[]) {
  const agentId = readOptionAgentId(body.agent_id);
  if (agentId === "invalid") return { error: "Pick the agent" } as const;
  const mode = readOptionMode(body.mode, modes);
  if (mode === "invalid") return { error: "Pick one of this enquiry's modes" } as const;
  const agent =
    agentId === null
      ? null
      : await prisma.agent.findFirst({ where: { id: agentId, ...(agentId === currentAgentId ? {} : agentForOrgWhere(orgId)) }, select: { id: true, name: true } });
  if (agentId !== null && !agent) return { error: "That agent no longer exists or isn't linked to this company" } as const;
  const parsed = parseQuoteLines(body.lines);
  if ("error" in parsed) return { error: parsed.error } as const;
  const fx = parseFx(body.currency, body.fx_rate);
  if ("error" in fx) return { error: fx.error } as const;
  const { cost, selling } = quoteTotals(parsed.lines);
  return { data: { agent_id: agent?.id ?? null, agent_name: agent?.name ?? null, mode, lines: parsed.lines, cost, selling, ...fx } } as const;
}
