import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/security";
import { listInquiries } from "@/lib/storage";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, private" };

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifyAdminSessionToken(token)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  const serviceFilter = request.nextUrl.searchParams.get("service") || undefined;
  const inquiries = await listInquiries(serviceFilter);
  return NextResponse.json(
    { ok: true, count: inquiries.length, inquiries },
    { headers: NO_STORE_HEADERS }
  );
}
