import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { MonumentTitle } from "@/components/MonumentTitle";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy explaining how AIPaya (aipaya.com) collects, stores, uses, and protects project inquiry data.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="bg-obsidian pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <MonumentTitle
            text="Legal Documentation"
            trigger="load"
            className="w-full text-[clamp(1.9rem,4.9vw,4.25rem)] tracking-[-0.036em] text-accent-soft"
          />
          <h1 className="mt-5 font-display text-[28px] font-bold text-white sm:text-[38px] lg:text-[42px]">
            Privacy Policy
          </h1>
          <p className="mt-4 text-[15px] text-white/70">
            Applies to AIPaya (aipaya.com). Last updated: December 2026.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-5 text-[15.5px] leading-relaxed text-ink-muted sm:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">1. Information We Collect</h2>
            <p className="mt-3">
              When you submit a contact or project quote inquiry through aipaya.com, we collect the information you voluntarily provide—including your full name, business email address, optional company name and website URL, selected service category, estimated budget, desired timeline, and project description.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">2. How We Use Information</h2>
            <p className="mt-3">
              We use submitted inquiry data strictly to review your project request, communicate with you regarding potential engagements, prepare project proposals, and protect our forms against automated spam or abuse (including temporary hashed IP rate limiting). We do not sell or rent your personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">3. Data Storage &amp; Security</h2>
            <p className="mt-3">
              Project inquiries are stored securely on our backend infrastructure with server-side validation, encrypted transport (HTTPS), and restricted administrative access. Transactional email notifications are processed through configured email service providers solely to deliver inquiry responses.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">4. Analytics &amp; Cookies</h2>
            <p className="mt-3">
              We may use privacy-conscious web analytics to measure aggregate site traffic, page performance, and navigation patterns. Administrative authentication cookies are strictly HTTP-only and used exclusively for authorized internal access.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">5. Your Rights &amp; Data Requests</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of any inquiry data you have submitted through our website by contacting us via the Contact page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

