"use server";

import { can } from "@/lib/access";
import { prisma } from "@/lib/prisma";
import { revalidatePath, revalidateTag } from "next/cache";
import bcrypt from "bcryptjs";
import { newTempPassword } from "@/lib/passwords";
import { getSalesPalSession } from "@/lib/auth";
import { removeDocumentFile } from "@/lib/company-documents";
import { assignSalesmanToCompany, revalidateTeamViews, unassignSalesman } from "@/lib/team-assignments";

async function verifyAdmin() {
  const session = await getSalesPalSession();
  if (!session || !(await can(session.user, "companies.manage"))) {
    throw new Error("Unauthorized");
  }
}

export async function assignManagerToOrg(managerId: number, orgId: number) {
  await verifyAdmin();

  await prisma.managerOrg.upsert({
    where: {
      manager_id_org_id: {
        manager_id: managerId,
        org_id: orgId,
      },
    },
    update: {},
    create: {
      manager_id: managerId,
      org_id: orgId,
    },
  });

  revalidateTag("admin-companies", { expire: 0 });
  revalidatePath("/dashboard/admin/companies");
  return { success: true };
}

export async function removeManagerFromOrg(managerId: number, orgId: number) {
  await verifyAdmin();

  await prisma.managerOrg.delete({
    where: {
      manager_id_org_id: {
        manager_id: managerId,
        org_id: orgId,
      },
    },
  });

  revalidateTag("admin-companies", { expire: 0 });
  revalidatePath("/dashboard/admin/companies");
  return { success: true };
}

/** Puts a salesman on a manager's team for one company the manager runs. */
export async function assignSalesmanToManager(salesmanId: number, managerId: number, orgId: number) {
  await verifyAdmin();
  await assignSalesmanToCompany(managerId, salesmanId, orgId);
  revalidateTeamViews();
  return { success: true };
}

/** Takes a salesman off a manager's team for one company, or for all of them when orgId is omitted. */
export async function unassignSalesmanFromManager(salesmanId: number, managerId: number, orgId?: number) {
  await verifyAdmin();
  await unassignSalesman(managerId, salesmanId, orgId);
  revalidateTeamViews();
  return { success: true };
}

export async function createUserAction(data: {
  name: string;
  email: string;
  phone?: string;
  roleId: number;
}) {
  await verifyAdmin();
  // Owner and super admin logins are only made on the Users page, by the super admin.
  if (![2, 3, 4, 5].includes(data.roleId)) throw new Error("Unauthorized");

  const password = newTempPassword();

  const newUser = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone || null,
      role_id: data.roleId,
      password: await bcrypt.hash(password, 10),
    },
  });

  revalidateTag("admin-companies", { expire: 0 });
  revalidatePath("/dashboard/admin/companies");
  return { success: true, userId: newUser.id, password };
}

function revalidateCompanies() {
  revalidateTag("admin-companies", { expire: 0 });
  revalidateTag("admin-dashboard", { expire: 0 });
  revalidatePath("/dashboard/admin/companies");
}

export type CompanyInput = {
  name: string;
  address?: string;
  phone?: string;
  email?: string;
  /** Used in enquiry IDs (SPA → SPA-ENQ-00012). */
  prefix?: string;
  export_office_no?: string;
  customs_code?: string;
  import_office_no?: string;
  note?: string;
  origin_country?: string;
  /** Default home place per mode; prefills the enquiry route (To on import, From on export). */
  default_sea_port?: string;
  default_airport?: string;
  default_land?: string;
};

function cleanCompanyInput(data: CompanyInput) {
  return {
    name: data.name.trim(),
    address: data.address?.trim() || null,
    phone: data.phone?.trim() || null,
    email: data.email?.trim().toLowerCase() || null,
    prefix: data.prefix?.trim().toUpperCase() || null,
    export_office_no: data.export_office_no?.trim() || null,
    customs_code: data.customs_code?.trim() || null,
    import_office_no: data.import_office_no?.trim() || null,
    note: data.note?.trim() || null,
    origin_country: data.origin_country?.trim().slice(0, 100) || null,
    default_sea_port: data.default_sea_port?.trim().slice(0, 200) || null,
    default_airport: data.default_airport?.trim().slice(0, 200) || null,
    default_land: data.default_land?.trim().slice(0, 200) || null,
  };
}

/** Problem with the prefix (format or already used by another company), or null. */
async function prefixError(prefix: string | null, orgId?: number) {
  if (!prefix) return null;
  if (!/^[A-Z0-9]{2,6}$/.test(prefix)) return "Prefix must be 2–6 letters or digits, e.g. SPA.";
  const clash = await prisma.organization.findFirst({ where: { prefix, ...(orgId ? { id: { not: orgId } } : {}) }, select: { name: true } });
  return clash ? `Prefix ${prefix} is already used by ${clash.name}.` : null;
}

export async function createCompanyAction(data: CompanyInput) {
  await verifyAdmin();
  const input = cleanCompanyInput(data);
  if (!input.name) return { success: false, error: "Company name is required." };

  const existing = await prisma.organization.findUnique({ where: { name: input.name } });
  if (existing) return { success: false, error: "A company with this name already exists." };
  const badPrefix = await prefixError(input.prefix);
  if (badPrefix) return { success: false, error: badPrefix };

  const org = await prisma.organization.create({ data: input });
  revalidateCompanies();
  return { success: true, orgId: org.id };
}

export async function updateCompanyAction(orgId: number, data: CompanyInput) {
  await verifyAdmin();
  const input = cleanCompanyInput(data);
  if (!input.name) return { success: false, error: "Company name is required." };

  const clash = await prisma.organization.findFirst({ where: { name: input.name, id: { not: orgId } } });
  if (clash) return { success: false, error: "A company with this name already exists." };
  const badPrefix = await prefixError(input.prefix, orgId);
  if (badPrefix) return { success: false, error: badPrefix };

  await prisma.organization.update({ where: { id: orgId }, data: input });
  revalidateCompanies();
  return { success: true };
}

/** Only empty companies can be deleted — clients (and their enquiries / orders) are never removed with it. */
export async function deleteCompanyAction(orgId: number) {
  await verifyAdmin();

  const clientCount = await prisma.client.count({ where: { org_id: orgId } });
  if (clientCount > 0) {
    return {
      success: false,
      error: `This company still has ${clientCount} client${clientCount === 1 ? "" : "s"}. Move or remove them before deleting the company.`,
    };
  }

  const documents = await prisma.companyDocument.findMany({ where: { org_id: orgId }, select: { file_path: true } });
  await prisma.organization.delete({ where: { id: orgId } });
  await Promise.all(documents.map((d) => removeDocumentFile(d.file_path)));

  revalidateCompanies();
  return { success: true };
}

export async function assignAccountantToOrg(accountantId: number, orgId: number) {
  await verifyAdmin();

  const accountant = await prisma.user.findFirst({ where: { id: accountantId, role_id: 4 }, select: { id: true } });
  if (!accountant) return { success: false, error: "Accountant not found." };

  await prisma.accountantOrg.upsert({
    where: { accountant_id_org_id: { accountant_id: accountantId, org_id: orgId } },
    update: {},
    create: { accountant_id: accountantId, org_id: orgId },
  });

  revalidateCompanies();
  revalidateTag("accountant-orders", { expire: 0 });
  return { success: true };
}

export async function assignOperationsToOrg(userId: number, orgId: number) {
  await verifyAdmin();

  const user = await prisma.user.findFirst({ where: { id: userId, role_id: 5 }, select: { id: true } });
  if (!user) return { success: false, error: "Operations user not found." };

  await prisma.operationsOrg.upsert({
    where: { user_id_org_id: { user_id: userId, org_id: orgId } },
    update: {},
    create: { user_id: userId, org_id: orgId },
  });

  revalidateCompanies();
  return { success: true };
}

export async function removeOperationsFromOrg(userId: number, orgId: number) {
  await verifyAdmin();

  await prisma.operationsOrg.deleteMany({ where: { user_id: userId, org_id: orgId } });

  revalidateCompanies();
  return { success: true };
}

export async function removeAccountantFromOrg(accountantId: number, orgId: number) {
  await verifyAdmin();

  await prisma.accountantOrg.deleteMany({ where: { accountant_id: accountantId, org_id: orgId } });

  revalidateCompanies();
  revalidateTag("accountant-orders", { expire: 0 });
  return { success: true };
}
