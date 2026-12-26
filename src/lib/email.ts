import { escapeHtml, sanitizeEmailHeader } from "./security";
import type { StoredInquiry } from "./storage";

export interface EmailDeliveryResult {
  sent: boolean;
  provider: "resend" | "unconfigured";
  error?: string;
}

export async function sendInquiryNotifications(
  inquiry: StoredInquiry
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromAddress = process.env.EMAIL_FROM || "AIPaya <noreply@aipaya.com>";
  const notifyTo = process.env.AGENCY_NOTIFICATION_EMAIL;

  if (!apiKey || !notifyTo) {
    console.info(
      `[AIPaya Email] RESEND_API_KEY or AGENCY_NOTIFICATION_EMAIL not configured. Inquiry ${inquiry.id} stored without outbound email.`
    );
    return { sent: false, provider: "unconfigured" };
  }

  const safeName = escapeHtml(inquiry.fullName);
  const safeEmail = escapeHtml(inquiry.email);
  const safeCompany = escapeHtml(inquiry.company || "Not provided");
  const safeWebsite = escapeHtml(inquiry.websiteUrl || "Not provided");
  const safeService = escapeHtml(inquiry.service);
  const safeBudget = escapeHtml(inquiry.budget);
  const safeTimeline = escapeHtml(inquiry.timeline);
  const safeDesc = escapeHtml(inquiry.description).replace(/\n/g, "<br/>");

  const agencyHtml = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0F172A;max-width:640px;">
      <h2 style="margin:0 0 12px;">New Project Inquiry — AIPaya.com</h2>
      <p style="margin:0 0 18px;color:#475569;">Reference ID: <strong>${escapeHtml(inquiry.id)}</strong> (${escapeHtml(inquiry.sourcePage)})</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;font-weight:600;width:150px;">Name</td><td>${safeName}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Email</td><td>${safeEmail}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Company</td><td>${safeCompany}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Website</td><td>${safeWebsite}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Service</td><td>${safeService}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Estimated Budget</td><td>${safeBudget}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Timeline</td><td>${safeTimeline}</td></tr>
      </table>
      <div style="margin-top:18px;padding:14px;background:#F8FAFC;border-left:3px solid #2563EB;">
        <div style="font-weight:600;margin-bottom:6px;">Project Description</div>
        <div>${safeDesc}</div>
      </div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [notifyTo],
        reply_to: inquiry.email,
        subject: sanitizeEmailHeader(`[AIPaya Inquiry] ${inquiry.service} - ${inquiry.fullName}`),
        html: agencyHtml,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return { sent: false, provider: "resend", error: errText };
    }

    // Best-effort visitor confirmation email
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [inquiry.email],
        subject: `We received your inquiry — AIPaya`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;color:#0F172A;max-width:600px;">
            <h2 style="margin:0 0 12px;">Thank you, ${safeName}.</h2>
            <p style="line-height:1.65;color:#334155;">
              We have received your inquiry regarding <strong>${safeService}</strong> (Reference: ${escapeHtml(inquiry.id)}).
              We will review your project details and follow up with clear next steps.
            </p>
            <p style="margin-top:20px;font-size:13px;color:#64748B;">— AIPaya · aipaya.com</p>
          </div>
        `,
      }),
    }).catch(() => {});

    return { sent: true, provider: "resend" };
  } catch (err) {
    return {
      sent: false,
      provider: "resend",
      error: err instanceof Error ? err.message : "Unknown email error",
    };
  }
}

