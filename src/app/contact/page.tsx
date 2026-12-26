import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2, Globe2, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { getConfiguredSocials, SITE_CONFIG } from "@/config/site";
import { InquiryForm } from "@/components/InquiryForm";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL } from "@/components/FounderNote";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact AIPaya to discuss website development, custom web or mobile applications, desktop software, AI business automation, or AI video production.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const socials = getConfiguredSocials();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <section className="border-b border-ink/10 bg-obsidian bg-studio-grid pt-32 pb-14 text-white lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93C5FD]" aria-hidden="true" />
            Contact AIPaya
          </p>
          <h1 className="animate-fade-up-delay mt-5 max-w-3xl font-display text-[28px] font-bold leading-[1.08] tracking-[-0.034em] text-white sm:mt-6 sm:text-[40px] lg:text-[44px]">
            Start a direct conversation about your project
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-white/78 sm:text-[18.5px]">
            Share what you are building or modernizing or automating and every inquiry is validated and stored securely before direct review
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal variant="up">
              <div className="rounded-[8px] border border-ink/12 bg-surface p-7 sm:p-11">
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Send your project brief
                </h2>
                <p className="mt-2 text-[15.5px] text-ink-muted">
                  Required fields are marked with * or use{" "}
                  <Link href="/quote" className="font-semibold text-accent underline underline-offset-4">
                    Start a Project
                  </Link>{" "}
                  for a guided step-by-step scope builder
                </p>
                <div className="mt-8">
                  <Suspense fallback={<div className="h-96 animate-pulse rounded bg-paper" />}>
                    <InquiryForm sourcePage="contact" />
                  </Suspense>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <Reveal variant="up" delay={80}>
              <div className="rounded-[8px] border border-ink/12 bg-obsidian bg-studio-grid p-8 text-white">
                <Globe2 className="h-5 w-5 text-accent-soft" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  US and international engagements
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-white/78">
                  AIPaya works remotely with businesses and founders alongside organizations across the United States and global time zones
                </p>

                <div className="mt-6 border-t border-white/12 pt-5">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-300/90 uppercase">
                    WhatsApp Direct Chat
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#0F8C79] px-5 text-[14.5px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(15,140,121,0.52)] transition-colors hover:bg-[#10B981] motion-reduce:transition-none"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {SITE_CONFIG.contactEmail && (
                  <div className="mt-5 flex items-center gap-2.5 border-t border-white/12 pt-5 text-[14.5px]">
                    <Mail className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                    <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-white hover:text-accent-soft">
                      {SITE_CONFIG.contactEmail}
                    </a>
                  </div>
                )}

                {socials.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/12 pt-5">
                    {socials.map((s) => (
                      <a
                        key={s.key}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-[4px] border border-white/15 px-3 py-1.5 text-[12.5px] text-white/85 hover:border-accent-soft"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>

            <Reveal variant="up" delay={160}>
              <div className="rounded-[8px] border border-ink/12 bg-surface p-8">
                <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold text-ink">
                  What happens after you submit
                </h3>
                <ul className="mt-5 space-y-4 text-[15.5px] leading-[1.65] text-ink-muted">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Your inquiry is recorded with a reference ID for follow-up</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>We review your scope and service fit along with your target timeline carefully</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>We reply with clear technical questions or next steps for scoping</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
