import type { Metadata } from "next";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { MonumentTitle } from "@/components/MonumentTitle";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing use of the AIPaya website (aipaya.com) and project inquiry submissions.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms-of-service" },
        ])}
      />

      <section className="bg-obsidian bg-studio-grid pt-32 pb-16 text-white lg:pt-40 lg:pb-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <MonumentTitle
            text="Legal Documentation"
            trigger="load"
            className="w-full text-[clamp(1.9rem,4.9vw,4.25rem)] tracking-[-0.036em] text-accent-soft"
          />
          <h1 className="mt-5 font-display text-[28px] font-bold text-white sm:text-[38px] lg:text-[42px]">
            Terms of Service
          </h1>
          <p className="mt-4 text-[15px] text-white/70">
            Applies to AIPaya (aipaya.com). Last updated: December 2026.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-5 text-[15.5px] leading-relaxed text-ink-muted sm:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">1. Website Use</h2>
            <p className="mt-3">
              By accessing or using aipaya.com, you agree to use this website lawfully and refrain from attempting to disrupt, scrape maliciously, overload, or bypass security controls on any page or API endpoint.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">2. Project Inquiries &amp; Engagements</h2>
            <p className="mt-3">
              Submitting a project inquiry or quote request through aipaya.com does not establish a binding client-agency contract. All paid services, deliverables, timelines, intellectual property terms, and payment schedules are governed exclusively by a mutually executed written agreement.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">3. Service Descriptions</h2>
            <p className="mt-3">
              Information on this website describes AIPaya&apos;s capabilities and general engagement approach. Final technical specifications, integrations, and project timelines are determined individually during scoping.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">4. Intellectual Property</h2>
            <p className="mt-3">
              All original copy, architecture, branding, and custom design elements published on aipaya.com remain the property of AIPaya unless otherwise noted.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink">5. Limitation of Liability</h2>
            <p className="mt-3">
              This website is provided on an &ldquo;as available&rdquo; basis for informational and inquiry purposes. AIPaya makes no guarantees regarding third-party platform availability, external search rankings, or uninterrupted network connectivity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
