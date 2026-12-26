import { NextRequest, NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { checkDuplicateInquiry, checkRateLimit, hashIp } from "@/lib/security";
import { saveInquiry } from "@/lib/storage";
import { sendInquiryNotifications } from "@/lib/email";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many submissions from this network. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { ...NO_STORE_HEADERS, "Retry-After": String(rate.retryAfterSec || 300) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    // Timing check to deter instant bot posts (< 1.5s or tampered/missing timestamp)
    const now = Date.now();
    const loadedAt = typeof body.formLoadedAt === "number" ? body.formLoadedAt : 0;
    const elapsedMs = now - loadedAt;
    if (!loadedAt || elapsedMs < 1500 || elapsedMs > 1000 * 60 * 60 * 24) {
      return NextResponse.json(
        { ok: false, error: "Submission timing check failed. Reload the page and submit your brief again." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Please check the required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const data = parsed.data;
    if (checkDuplicateInquiry(data.email, data.service, data.description)) {
      return NextResponse.json(
        {
          ok: false,
          error: "This exact project brief was already received recently. No need to submit it twice.",
        },
        { status: 409, headers: NO_STORE_HEADERS }
      );
    }

    const { record, persistence } = await saveInquiry({
      fullName: data.fullName,
      email: data.email,
      company: data.company,
      websiteUrl: data.websiteUrl,
      service: data.service,
      budget: data.budget,
      timeline: data.timeline,
      description: data.description,
      sourcePage: data.sourcePage,
      ipHash: hashIp(ip),
    });

    const emailResult = await sendInquiryNotifications(record);

    return NextResponse.json(
      {
        ok: true,
        inquiryId: record.id,
        persistence,
        emailDispatched: emailResult.sent,
        message:
          "Your project brief has been recorded and we will review the scope to follow up with clear next steps",
      },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error("[POST /api/inquiries] Unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process your inquiry right now. Please try again shortly." },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
