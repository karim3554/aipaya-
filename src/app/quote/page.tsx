import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { WHATSAPP_URL } from "@/components/FounderNote";

export const metadata: Metadata = {
  title: "Get a Project Quote",
  description:
    "Request a structured project quote from AIPaya for website development, custom applications, AI business automation, or AI video production.",
  alternates: { canonical: "/quote" },
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const defaultService = sp.service || "";

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Get a Project Quote", path: "/quote" }])} />

      <section className="border-b border-ink/10 bg-obsidian pt-32 pb-14 text-white lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93C5FD]" aria-hidden="true" />
            Project Scoping
          </p>
          <h1 className="animate-fade-up-delay mt-5 max-w-3xl font-display text-[28px] font-bold leading-[1.08] tracking-[-0.034em] text-white sm:mt-6 sm:text-[40px] lg:text-[44px]">
            Get a Project Quote
          </h1>
          <p className="animate-fade-up-delay-2 mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-white/78 sm:text-[18.5px]">
            Complete our two-step project brief so we can evaluate your scope and architecture along with timeline and budget range accurately
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal variant="up">
              <div className="rounded-[8px] border border-ink/12 bg-surface p-7 sm:p-11">
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  Outline your project scope
                </h2>
                <p className="mt-2 text-[15.5px] text-ink-muted">
                  Step 1 captures your service and budget with your timeline while Step 2 collects your contact details and project brief
                </p>
                <div className="mt-8">
                  <Suspense fallback={<div className="h-96 animate-pulse rounded bg-paper" />}>
                    <InquiryForm
                      sourcePage="quote"
                      defaultService={defaultService}
                      multiStep
                    />
                  </Suspense>
                </div>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <Reveal variant="up" delay={100}>
              <div className="rounded-[8px] border border-ink/12 bg-surface p-7">
                <h3 className="font-display text-xl font-bold text-ink">
                  How scoping works
                </h3>
                <ul className="mt-5 space-y-4 text-[15.5px] leading-[1.65] text-ink-muted">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>Every project is scoped individually rather than forced into rigid packages</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>You receive a clear breakdown of deliverables and technical approach with milestones</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>No obligation and no automated sales drip sequences</span>
                  </li>
                </ul>

                <div className="mt-6 border-t border-ink/10 pt-5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0F8C79] px-5 text-[14px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(15,140,121,0.52)] transition-colors hover:bg-[#0B6F60] motion-reduce:transition-none"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
