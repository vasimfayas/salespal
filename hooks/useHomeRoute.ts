"use client";

import { useEffect, useRef } from "react";
import { companyHomeFor, type EnquiryCompany } from "@/types/company";

/** The company a new enquiry is raised under: the picked one, else the client's, else the only one the user has. */
export function enquiryCompany(companies: EnquiryCompany[] | undefined, orgId: string | undefined, clientOrgId: number | undefined) {
  const id = orgId ? Number(orgId) : clientOrgId;
  return companies?.find((c) => c.id === id) ?? (companies?.length === 1 ? companies[0] : undefined);
}

/**
 * New enquiry: puts the company's home place for the mode in To (import) or From (export). Only a blank field or
 * the previous default is replaced, so a place someone typed is never overwritten. Pass company undefined to stop.
 */
export function useHomeRoute(
  company: EnquiryCompany | undefined,
  mode: string,
  direction: string,
  route: { from: string; to: string },
  setRoute: (update: Partial<{ from: string; to: string }>) => void,
) {
  const home = companyHomeFor(company, mode);
  const last = useRef({ from: "", to: "" });
  useEffect(() => {
    const next = { from: direction === "export" ? home : "", to: direction === "import" ? home : "" };
    const prev = last.current;
    last.current = next;
    const update: Partial<{ from: string; to: string }> = {};
    for (const k of ["from", "to"] as const) if ((route[k] === "" || route[k] === prev[k]) && route[k] !== next[k]) update[k] = next[k];
    if (Object.keys(update).length) setRoute(update);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the default or direction changes
  }, [home, direction]);
}
