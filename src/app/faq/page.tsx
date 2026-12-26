import type { Metadata } from "next";
import Link from "next/link";
import { GLOBAL_FAQS } from "@/data/faq";
import { FaqExplorer } from "@/components/FaqExplorer";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Direct answers about AIPaya's six digital development services, project timelines, source code ownership, AI business automation, AI video production, and scoping.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqPageSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GLOBAL_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }])} />
      <JsonLd data={faqPageSchema} />

      <section className="border-b border-ink/10 bg-surface pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Frequently Asked Questions
          </p>
          <div className="mt-5 grid gap-8 sm:mt-7 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="animate-fade-up-delay font-display text-[28px] font-bold leading-[1.08] tracking-[-0.034em] text-ink sm:text-[38px] lg:text-[42px]">
                Straight answers on how AIPaya works
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="animate-fade-up-delay-2 text-[16.5px] leading-[1.65] text-ink-muted">
                Filter by topic below or{" "}
                <Link href="/contact" className="font-semibold text-accent underline underline-offset-4">
                  send a direct message
                </Link>{" "}
                if your question is specific to your project
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Reveal variant="up">
            <FaqExplorer items={GLOBAL_FAQS} />
          </Reveal>
        </div>
      </section>

      <CtaBand heading="Discuss your project directly" />
    </>
  );
}
