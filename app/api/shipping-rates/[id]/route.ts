import { can } from "@/lib/access";
import { NextResponse, type NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import { parseDateOnly } from "@/lib/salesman-targets";
import { orderModes } from "@/types/order";
import { containerTypesByMode, currencyTypes, DEFAULT_CURRENCY } from "@/types/shipping-rate";

import { num } from "@/lib/decimal";
export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  // Accounts and managers update rates; only accounts delete them (DELETE below).
  if (!(await can(token, "rates.edit"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const existing = await prisma.shippingRate.findUnique({ where: { id: Number(id) } });
  if (!existing) return NextResponse.json({ error: "Rate not found" }, { status: 404 });

  const body = await request.json();
  const location = body.location !== undefined ? String(body.location).trim() : existing.location;
  const port = body.port !== undefined ? String(body.port).trim() : existing.port;
  if (!location || !port) return NextResponse.json({ error: "Location and port are required" }, { status: 400 });
  const mode = body.mode ?? existing.mode;
  if (!orderModes.includes(mode)) return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
  const container = body.container ?? existing.container;
  if (!containerTypesByMode[mode].includes(container)) return NextResponse.json({ error: "Pick a container or weight break that fits the mode" }, { status: 400 });

  let price = num(existing.price);
  if (body.price !== undefined) {
    price = Number(body.price);
    if (!Number.isFinite(price) || price < 0) return NextResponse.json({ error: "Invalid price" }, { status: 400 });
  }

  // Every saved rate needs a validity date (older rates without one get it the first time they are edited).
  const validUntil = body.valid_until !== undefined ? parseDateOnly(body.valid_until) : existing.valid_until;
  if (!validUntil) return NextResponse.json({ error: "Enter the date until which this rate is valid" }, { status: 400 });

  const duplicate = await prisma.shippingRate.findFirst({
    where: { id: { not: existing.id }, location, port, mode, container },
  });
  if (duplicate) {
    return NextResponse.json({ error: "Another rate already exists for this location, port, mode and container" }, { status: 409 });
  }

  const carrier = body.carrier !== undefined ? (body.carrier ? String(body.carrier).trim() : null) : (existing as any).carrier;
  const currency = body.currency !== undefined ? (currencyTypes.includes(body.currency) ? body.currency : DEFAULT_CURRENCY) : (existing as any).currency ?? "USD";

  const rate = await prisma.shippingRate.update({
    where: { id: existing.id },
    data: { location, port, carrier, currency, mode, container, price, valid_until: validUntil, updated_by_id: Number(token.id) } as any,
  });

  revalidateTag("shipping-rates", { expire: 0 });
  return NextResponse.json({ rate: { ...rate, price: num(rate.price) } });
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(await can(token, "rates.delete"))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const existing = await prisma.shippingRate.findUnique({ where: { id: Number(id) } });
  if (!existing) return NextResponse.json({ error: "Rate not found" }, { status: 404 });

  await prisma.shippingRate.delete({ where: { id: existing.id } });

  revalidateTag("shipping-rates", { expire: 0 });
  return NextResponse.json({ ok: true });
}
