import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { hasRole } from "@/lib/scoping";
import { getQarRates } from "@/lib/fx-rates";

/** GET: live rates (QAR per 1 unit) to fill a quote option's rate. Same roles that price options. */
export async function GET(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasRole(token, [1, 2, 3, 5])) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const rates = await getQarRates();
  if (!rates) return NextResponse.json({ error: "Live rates are unavailable; type the rate" }, { status: 503 });
  return NextResponse.json(rates);
}
