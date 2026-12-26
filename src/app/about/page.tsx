import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Compass, Cpu, Layers, Rocket, Sparkles, Users } from "lucide-react";
import { SERVICES } from "@/data/services";
import { getServiceTheme } from "@/data/serviceThemes";
import { CtaBand } from "@/components/CtaBand";
import { FounderNote } from "@/components/FounderNote";
import { Reveal } from "@/components/Reveal";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { MonumentTitle } from "@/components/MonumentTitle";
import { MagneticCtaButton } from "@/components/MagneticCtaButton";

export const metadata: Metadata = {
  title: "About AIPaya",
  description:
    "AIPaya is a digital development and creative technology agency focused on software engineering, practical AI automation for international businesses.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    number: "01",
    icon: Compass,
    title: "Clarity before code",
    text: "Every engagement begins by defining business objectives, user journeys, and technical boundaries before implementation starts.",
  },
  {
    number: "02",
    icon: Layers,
    title: "Maintainable architecture",
    text: "We choose typed, readable, well-structured software foundations over brittle shortcuts so your systems stay straightforward to extend.",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Applied AI with guardrails",
    text: "AI delivers dependable business value when paired with deterministic workflows, verified documentation, validation layers, and human oversight.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Disciplined visual craft",
    text: "Whether designing a business website, or a web application, clear typography and visual hierarchy shape how buyers evaluate your brand.",
  },
];

const AUDIENCES = [
  {
    number: "01",
    icon: Building2,
    title: "Growing businesses",
    text: "Companies replacing outdated websites, disconnected spreadsheets, and slow manual intake with dependable digital infrastructure.",
  },
  {
    number: "02",
    icon: Rocket,
    title: "Founders and startups",
    text: "Entrepreneurs turning validated ideas into production SaaS platforms, web applications, and cross-platform mobile products.",
  },
  {
    number: "03",
    icon: Building2,
    title: "Business owners and small businesses",
    text: "Local and small business owners who need a professional website, clear online presence, and practical tools that bring in customers and save time.",
  },
  {
    number: "04",
    icon: Users,
    title: "Organizations and teams",
    text: "Operations-heavy teams automating repetitive triage, document handling, internal desktop tools, and multi-system workflows.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      {/* 1. Studio Editorial Agency Manifesto — Warm Ivory Gradient + Architectural Grid */}
      <section className="relative overflow-hidden border-b border-[#111318]/10 bg-[linear-gradient(155deg,#FAF8F3_0%,#F4F1EA_54%,#EEF2FF_100%)] pt-[112px] pb-20 text-[#111318] sm:pt-[126px] sm:pb-24 lg:pt-[136px] lg:pb-28">
        <div
          aria-hidden="true"
          className="bg-intro-dot-grid pointer-events-none absolute inset-0 opacity-75"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            About AIPaya
          </p>
          <div className="mt-6 grid items-end gap-10 sm:mt-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="animate-fade-up-delay font-display text-[30px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0C1220] sm:text-[42px] lg:text-[48px]">
                Digital development and creative technology built for lasting utility
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="animate-fade-up-delay-2 text-[17px] leading-[1.65] text-[#2D3446] sm:text-[18px]">
                AIPaya serves businesses, founders, and organizations across the United States and international markets with custom software, AI automation.
              </p>
              <div className="animate-fade-up-delay-3 mt-7 flex flex-wrap gap-3.5">
                <MagneticCtaButton
                  href="/quote"
                  className="group inline-flex min-h-[54px] items-center rounded-full bg-[#1638E8] px-8 text-[15px] font-bold text-white shadow-[0_18px_36px_-10px_rgba(22,56,232,0.58)] ring-1 ring-[#0F2AC2]/30 hover:bg-[#0C1220]"
                >
                  Start a Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </MagneticCtaButton>
                <Link
                  href="https://wa.me/213793115371" target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center rounded-full border border-[#111318]/30 bg-white px-7 text-[15px] font-semibold text-[#111318] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9] hover:text-[#2447F9]"
                >
                  Chat on WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FounderNote />

      {/* 2. Who We Serve — Elevated White Studio Cards */}
      <section className="border-b border-ink/10 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              Who We Serve
            </p>
            <h2 className="sr-only">Who AIPaya works with</h2>
            <MonumentTitle
              text="Who AIPaya works with"
              trigger="scroll"
              className="text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.036em] text-ink"
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3 lg:gap-7">
            {AUDIENCES.map((a, idx) => {
              const Icon = a.icon;
              return (
                <Reveal key={a.title} variant="up" delay={idx * 85} className="h-full">
                  <article className="process-card relative flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(12,18,32,0.22)]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-[#2447F9]/10"
                    >
                      <div className="process-progress-bar h-full w-full bg-gradient-to-r from-[#2447F9] to-[#4F75FF]" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute top-3 right-4 font-display text-[76px] font-bold leading-none tracking-[-0.05em] text-[#2447F9]/[0.055]"
                    >
                      {a.number}
                    </span>
                    <div className="relative z-10 flex flex-1 flex-col">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2447F9]/18 bg-[#2447F9]/[0.07] text-[#2447F9]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-[22px] font-bold text-ink">
                        {a.title}
                      </h3>
                      <p className="mt-3 text-[15.5px] leading-[1.68] text-ink-muted">
                        {a.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Operating Principles & Five Core Services */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F4F1EA_0%,#FAF8F3_100%)] py-20 lg:py-28">
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              Operating Principles
            </p>
            <h2 className="sr-only">Operating principles across every engagement</h2>
            <MonumentTitle
              text="Operating principles across every engagement"
              trigger="scroll"
              className="text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.036em] text-ink"
            />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-7">
            {PRINCIPLES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} variant="up" delay={(idx % 2) * 85} className="h-full">
                  <article className="process-card relative flex h-full flex-col overflow-hidden rounded-[14px] border border-ink/10 bg-white p-7 shadow-[0_14px_34px_-22px_rgba(12,18,32,0.2)] sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2447F9]/18 bg-[#2447F9]/[0.07] text-[#2447F9]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[12.5px] font-bold tracking-[0.08em] text-[#2447F9]/70">
                        {p.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[23px] font-bold tracking-[-0.02em] text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.68] text-ink-muted">
                      {p.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal variant="up" delay={100} className="mt-14">
            <div className="relative overflow-hidden rounded-[16px] border border-[#3B5BFF]/22 bg-obsidian p-8 text-white shadow-[0_26px_58px_-26px_rgba(12,18,32,0.55)] sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/50 to-transparent"
              />
              <h3 className="font-display text-[26px] font-bold tracking-[-0.025em] text-white sm:text-[30px]">
                Five core services
              </h3>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {SERVICES.map((s, i) => {
                  const theme = getServiceTheme(s.slug);
                  return (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className={`group flex items-center justify-between rounded-[10px] ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} border border-white/10 bg-[#161A24]/90 px-4.5 py-4 text-[15px] font-semibold text-white transition-all duration-250 lg:hover:-translate-y-0.5 lg:hover:border-[#3B5BFF]/55 lg:hover:bg-[#1B2130]`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          style={{ backgroundColor: theme.accentBright }}
                          className="h-2 w-2 shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11.5px] text-accent-soft">{s.number}</span>
                        <span>{s.shortTitle}</span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-accent-soft transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Closing Spotlight CTA */}
      <CtaBand />
    </>
  );
}
