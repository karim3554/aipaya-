import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileCode2,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { GLOBAL_FAQS } from "@/data/faq";
import { HeroReel } from "@/components/HeroReel";
import { StudioMarquee } from "@/components/StudioMarquee";
import { HomeServicesStage } from "@/components/HomeServicesStage";
import { CapabilityCards, type CapabilityItem } from "@/components/CapabilityCards";
import { FounderNote } from "@/components/FounderNote";
import { MonumentTitle } from "@/components/MonumentTitle";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";

const TRUST_STRIP_ITEMS = [
  "Full code ownership",
  "Written scope before start",
  "Reply within 1 business day",
  "Post-launch support",
] as const;

const STUDIO_COMMITMENTS: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: FileCode2,
    title: "Full Code Ownership",
    description:
      "You own the full custom source code and design files, with direct repository handover and zero lock-in.",
  },
  {
    icon: FileCheck2,
    title: "Written Scope Before Start",
    description:
      "Every build begins with a clear written scope, deliverables list, and fixed milestone schedule.",
  },
  {
    icon: Clock,
    title: "Reply Within One Business Day",
    description:
      "Send a short brief or request a quick estimate, and receive a direct technical reply within one business day.",
  },
  {
    icon: LifeBuoy,
    title: "Post-Launch Support",
    description:
      "Every delivery includes handover documentation, launch verification, and ongoing support when you need it.",
  },
];

export const metadata: Metadata = {
  title: "AIPaya | Digital Development & Creative Technology Agency",
  description:
    "AIPaya is a digital development and creative technology agency providing custom website development, web applications, desktop software, mobile apps, AI business automation, and AI video production.",
  alternates: { canonical: "/" },
};

const CAPABILITIES: CapabilityItem[] = [
  {
    iconKey: "code",
    title: "Custom Web Engineering",
    description:
      "Fast, accessible business websites, full redesigns, and high-conversion storefronts built on TypeScript and Next.js.",
  },
  {
    iconKey: "layers",
    title: "SaaS and Application Systems",
    description:
      "Full-stack web platforms, customer portals, and Windows or macOS desktop software engineered around clean data models and reliable APIs.",
  },
  {
    iconKey: "smartphone",
    title: "Mobile Product Development",
    description:
      "Cross-platform iOS and Android applications paired with synchronized backends, offline caching, and store-ready builds.",
  },
  {
    iconKey: "cpu",
    title: "Grounded AI Automation",
    description:
      "Custom AI agents, support triage assistants, document extraction pipelines, and automated CRM workflows under human oversight.",
  },
  {
    iconKey: "video",
    title: "AI Video and Creative Direction",
    description:
      "Commercial brand films, product launch spots, and paid social ad variations mastered in 16:9, 9:16, and 1:1 formats.",
  },
  {
    iconKey: "shield",
    title: "Security and Code Ownership",
    description:
      "Server-side input validation, explicit access boundaries, strict environment separation, and full client ownership of custom deliverables.",
  },
];

const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Discovery and Scoping",
    description:
      "Clarify your business goals, target audience, required integrations, and timeline before writing a single line of code.",
  },
  {
    step: "02",
    title: "Architecture and Direction",
    description:
      "Establish information architecture, responsive layout systems, PostgreSQL schemas, AI guardrails, and video storyboards.",
  },
  {
    step: "03",
    title: "Build and Production",
    description:
      "Develop typed, maintainable software while connecting external APIs and producing color-graded commercial video assets in clear milestones.",
  },
  {
    step: "04",
    title: "QA, Launch, and Handover",
    description:
      "Verify cross-device usability and run security checks before deploying to production with complete technical documentation.",
  },
];

export default function HomePage() {
  const homeFaqs = GLOBAL_FAQS.slice(0, 6);
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={homeFaqSchema} />

      {/* 1. Cinematic Multi-Discipline Agency Showreel Hero */}
      <HeroReel />

      {/* 1.5. Magic UI Studio Marquee — Six Services & Core Technologies */}
      <StudioMarquee />

      {/* 1.75. Honest Studio Trust Strip */}
      <div className="border-b border-ink/10 bg-white/85 py-3.5 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[1380px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 sm:px-8 lg:justify-between">
          {TRUST_STRIP_ITEMS.map((item) => (
            <div
              key={item}
              className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-ink-muted sm:text-[13.5px]"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#2447F9]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Clear Agency Introduction */}
      <section
        className="relative overflow-hidden border-b border-ink/10 py-24 lg:py-36"
        style={{
          background: "linear-gradient(155deg, #FAF8F3 0%, #F4F1EA 62%, #EEF2FF 100%)",
        }}
      >
        {/* Subtle dot grid, radial cobalt glow & architectural hairlines */}
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <div className="bg-intro-dot-grid absolute inset-0 opacity-80" />
          <div className="absolute -top-28 -right-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(36,71,249,0.085)_0%,rgba(36,71,249,0)_70%)]" />
          <div className="absolute inset-x-0 top-10 h-px bg-ink/[0.05]" />
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-ink/[0.05] lg:block" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-center">
          <Reveal variant="up" className="lg:col-span-6">
            <p className="mb-5 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              About AIPaya
            </p>
            <h2 className="font-display text-[35px] font-bold leading-[1.04] tracking-[-0.036em] text-ink sm:text-[48px] lg:text-[52px] xl:text-[58px]">
              One creative technology agency for{" "}
              <span className="text-[#2447F9]">software, AI,</span>{" "}
              and{" "}
              <span className="relative inline-block max-w-full pb-1.5">
                commercial visuals
                <svg
                  viewBox="0 0 260 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-0.5 left-0 h-[10px] w-full max-w-full"
                >
                  <path
                    d="M3 9.5 C 58 4.2, 126 12.0, 192 6.6 C 222 4.4, 242 8.2, 257 6.2"
                    stroke="#2447F9"
                    strokeOpacity="0.72"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[17.5px] leading-[1.65] text-ink-muted sm:text-[18.5px]">
              AIPaya serves businesses, founders, and growing organizations across the United States and international markets by engineering reliable digital systems that support real operations.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="btn-studio group inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-obsidian px-6 text-[14.5px] font-semibold text-white hover:bg-accent"
              >
                About AIPaya
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-studio inline-flex min-h-[48px] items-center rounded-[4px] border border-[#111318]/30 bg-white px-6 text-[14.5px] font-semibold text-ink hover:border-accent hover:text-accent"
              >
                Get a Quick Estimate
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STUDIO_COMMITMENTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} variant="up" delay={idx * 70} className="h-full">
                    <article className="flex h-full flex-col rounded-[12px] border border-ink/10 bg-white/90 p-5 shadow-[0_10px_28px_-20px_rgba(17,19,24,0.16)] backdrop-blur-sm">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#2447F9]/15 bg-[#2447F9]/[0.07] text-[#2447F9]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-[18px] font-bold leading-[1.2] tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.58] text-ink-muted">
                        {item.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Six Core Services — Interactive Visual Showcase Stage */}
      <HomeServicesStage />

      {/* 4. Agency Approach & Technical Capabilities */}
      <section className="bg-obsidian bg-studio-grid py-28 text-white lg:py-36">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <Reveal variant="up" className="max-w-3xl border-b border-white/12 pb-12">
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#7C9BFF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7C9BFF]" aria-hidden="true" />
              Capabilities
            </p>
            <h2>
              <MonumentTitle
                text="Engineered for reliability"
                trigger="scroll"
                className="text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.036em] text-white"
              />
            </h2>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-white/76 sm:text-[18px]">
              Every service is backed by practical engineering standards, clear documentation, and security-focused architecture.
            </p>
          </Reveal>

          <CapabilityCards items={CAPABILITIES} />
        </div>
      </section>

      {/* 5. Development & Delivery Process */}
      <section className="border-b border-ink/10 bg-surface py-28 lg:py-36">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <Reveal variant="up" className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              Delivery Process
            </p>
            <h2>
              <MonumentTitle
                text="Four clear delivery stages"
                trigger="scroll"
                className="text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.06] tracking-[-0.036em] text-ink"
              />
            </h2>
            <p className="mt-4 max-w-[54ch] text-[17px] leading-[1.65] text-ink-muted">
              From initial scoping through production deployment, every milestone is documented and verified before moving forward.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {DELIVERY_PROCESS.map((p, idx) => (
              <Reveal key={p.step} variant="up" delay={idx * 90} className="h-full">
                <article className="process-card relative flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(12,18,32,0.22)]">
                  {/* Top cobalt progress track & animated fill bar */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#2447F9]/10"
                  >
                    <div className="process-progress-bar h-full w-full bg-gradient-to-r from-[#2447F9] to-[#4F75FF]" />
                  </div>

                  {/* Large translucent watermark stage number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute top-3 right-4 font-display text-[82px] font-bold leading-none tracking-[-0.05em] text-[#2447F9]/[0.06]"
                  >
                    {p.step}
                  </span>

                  <div className="relative z-10 flex flex-1 flex-col">
                    <span className="font-mono text-[13px] font-bold tracking-[0.08em] text-[#2447F9]">
                      {p.step}
                    </span>
                    <h3 className="mt-4 font-display text-[22px] font-bold leading-[1.18] tracking-[-0.022em] text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-muted">
                      {p.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Founder Note */}
      <FounderNote compact />

      {/* 7. Frequently Asked Questions */}
      <section className="bg-surface py-28 lg:py-36">
        <div className="mx-auto grid w-full max-w-[1380px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:sticky lg:top-[104px] lg:col-span-5 lg:self-start">
            <Reveal variant="up">
              <p className="mb-4 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
                FAQ
              </p>
              <h2>
                <MonumentTitle
                  text="Frequently asked questions"
                  trigger="scroll"
                  className="text-[clamp(1.95rem,4.2vw,3.6rem)] leading-[1.06] tracking-[-0.036em] text-ink"
                />
              </h2>
              <p className="mt-4 max-w-[44ch] text-[17.5px] leading-[1.65] text-ink-muted">
                Clear answers about our services, delivery process, code ownership, and AI systems.
              </p>
              <Link
                href="/faq"
                className="btn-studio mt-7 inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-[4px] border border-[#111318]/30 bg-white px-5 text-[14.5px] font-semibold text-ink hover:border-accent hover:text-accent"
              >
                View All FAQs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal variant="up" delay={80}>
              <FaqAccordion items={homeFaqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Strong Project Inquiry CTA */}
      <CtaBand
        heading="Ready to build your next website or intelligent software system"
        description="Share your goals, required service, and target timeline to receive a structured scope recommendation and practical next steps."
        primaryLabel="Start a Project"
        secondaryLabel="Get a Quick Estimate"
      />
    </>
  );
}
