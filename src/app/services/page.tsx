import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { getServiceTheme } from "@/data/serviceThemes";
import { ReferenceServiceChapter } from "@/components/ReferenceServiceChapter";
import { breadcrumbSchema, JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { MonumentTitle } from "@/components/MonumentTitle";
import { MagneticCtaButton } from "@/components/MagneticCtaButton";
import { SERVICE_SPLIT_TITLES } from "@/components/ServiceFanCards";

export const metadata: Metadata = {
  title: "Services — Web, Software, Mobile, AI Automation & AI Video",
  description:
    "Explore AIPaya's six core services: custom website development, web application development, desktop software, mobile app development, AI business automation, and AI video production.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      {/* 1. Warm Ivory Editorial Masthead + Single Scannable Reference Index */}
      <section className="relative overflow-x-clip border-b border-[#111318]/10 bg-ivory-architectural pt-[112px] pb-16 text-[#111318] sm:pt-[126px] sm:pb-20 lg:pt-[138px] lg:pb-24">
        <div className="relative z-10 mx-auto w-full max-w-[1420px] px-5 sm:px-8">
          <p className="hero-eyebrow-enter inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Services Overview
          </p>

          <h1
            style={{
              fontFamily:
                "var(--font-archivo-monument), var(--font-syne), system-ui, -apple-system, sans-serif",
            }}
            className="mt-4 font-monument text-[clamp(2.5rem,7.2vw,5.4rem)] font-black leading-[0.98] tracking-[-0.04em] text-[#0C1220]"
          >
            <span className="hero-line-1 block">Six services,</span>
            <em
              style={{
                fontFamily: "var(--font-newsreader), Georgia, serif",
              }}
              className="hero-line-2 block font-normal italic tracking-[-0.02em] text-[#2447F9]"
            >
              one standard.
            </em>
          </h1>

          <div className="mt-6 grid gap-7 lg:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <p className="hero-copy-enter max-w-[54ch] text-[17.5px] font-medium leading-[1.6] tracking-[-0.008em] text-[#2D3446] sm:text-[19.5px]">
                AIPaya unites custom software engineering with applied AI automation and commercial film so you can engage one focused discipline or coordinate multiple systems under a single roadmap.
              </p>
            </div>

            <div className="flex min-w-0 flex-col items-start lg:col-span-5 lg:items-end">
              <div className="hero-cta-enter flex flex-wrap items-center gap-3.5 lg:justify-end">
                <MagneticCtaButton
                  href="/quote"
                  className="group inline-flex min-h-[54px] items-center justify-center rounded-full bg-[#1638E8] px-8 text-[15.5px] font-bold tracking-[-0.01em] text-white shadow-[0_18px_36px_-10px_rgba(22,56,232,0.58)] ring-1 ring-[#0F2AC2]/30 hover:bg-[#0C1220]"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </MagneticCtaButton>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#111318]/30 bg-white px-7 text-[15.5px] font-semibold tracking-[-0.01em] text-[#111318] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9] hover:text-[#2447F9] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span>Get a Quick Estimate</span>
                </Link>
              </div>
              <p className="hero-cta-enter mt-4 text-[13px] font-medium text-[#363D4E]/85 lg:text-right">
                Share your goals · Written reply within 1 business day · Clear written scope before start
              </p>
            </div>
          </div>

          {/* Single Reference Editorial Index List — 01..06 Jump Links */}
          <nav aria-label="Jump to service" className="mt-10 sm:mt-12">
            <ul className="divide-y divide-[#111318]/12 border-y border-[#111318]/12">
              {SERVICES.map((s) => {
                const split = SERVICE_SPLIT_TITLES[s.slug];
                const theme = getServiceTheme(s.slug);
                const dotColor = split?.accent ?? theme.accent;
                return (
                  <li key={s.slug}>
                    <a
                      href={`#${s.slug}`}
                      className="group grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-x-3 py-4 transition-colors duration-200 hover:bg-[#111318]/[0.025] sm:px-3 md:grid-cols-[64px_minmax(0,1.4fr)_minmax(0,1fr)_auto] md:gap-x-6 md:py-4.5"
                    >
                      <span className="flex items-center gap-2 font-mono text-[12px] font-bold tracking-[0.08em] text-[#4A5060] md:text-[13px]">
                        <span
                          style={{ backgroundColor: dotColor }}
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          aria-hidden="true"
                        />
                        <span>{s.number}</span>
                      </span>

                      <span className="min-w-0">
                        <span className="block font-display text-[14.5px] font-bold leading-snug tracking-[-0.02em] text-[#0C1220] transition-colors duration-200 group-hover:text-[#2447F9] sm:text-[17px] md:text-[18.5px]">
                          {s.shortTitle}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11.5px] font-medium text-[#4A5060] md:hidden">
                          {s.timelineRange}
                        </span>
                      </span>

                      <span className="hidden font-mono text-[13px] font-medium text-[#4A5060] md:block">
                        {s.timelineRange}
                      </span>

                      <span className="inline-flex shrink-0 items-center gap-1.5 text-right font-display text-[12.5px] font-bold tracking-[-0.01em] text-[#0C1220] transition-colors duration-200 group-hover:text-[#2447F9] sm:gap-2.5 sm:text-[15px]">
                        <span className="whitespace-nowrap">{s.startingPrice}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#4A5060] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#2447F9] motion-reduce:transform-none motion-reduce:transition-none sm:h-4 sm:w-4"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </section>

      {SERVICES.map((service) => (
        <ReferenceServiceChapter key={service.slug} service={service} />
      ))}

      {/* 3. Intentional Dark Studio Closing Anchor — Overhead Cobalt Spotlight + Pill CTA Geometry */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#111318] py-24 text-white lg:py-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px)",
            backgroundSize: "120px 100%",
            backgroundPosition: "center top",
          }}
          aria-hidden="true"
        />
        {/* Aceternity-inspired Overhead Cobalt Spotlight Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute inset-x-0 -top-24 flex justify-center lg:-top-28">
            <svg
              viewBox="0 0 1200 620"
              fill="none"
              className="cta-spotlight-ambient h-[440px] w-[960px] max-w-none sm:h-[520px] sm:w-[1180px] lg:h-[620px] lg:w-[1380px]"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <radialGradient id="servicesSpotlightBeam" cx="50%" cy="8%" r="74%" fx="50%" fy="4%">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.44" />
                  <stop offset="28%" stopColor="#3B5BFF" stopOpacity="0.32" />
                  <stop offset="62%" stopColor="#2447F9" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#111318" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="servicesSpotlightCone" x1="600" y1="0" x2="600" y2="560" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.36" />
                  <stop offset="40%" stopColor="#3B5BFF" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#2447F9" stopOpacity="0" />
                </linearGradient>
                <filter id="servicesSpotlightBlur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="44" />
                </filter>
              </defs>
              <polygon
                points="460,0 740,0 1080,580 120,580"
                fill="url(#servicesSpotlightCone)"
                filter="url(#servicesSpotlightBlur)"
              />
              <ellipse cx="600" cy="135" rx="480" ry="240" fill="url(#servicesSpotlightBeam)" />
            </svg>
          </div>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/55 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1420px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <MonumentTitle
              text="Multi-Discipline Scoping"
              trigger="scroll"
              className="text-[clamp(1.75rem,3.8vw,3.35rem)] tracking-[-0.036em] text-[#93C5FD]"
            />

            <Reveal variant="up" delay={80}>
              <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.07] tracking-[-0.032em] text-white sm:text-[40px] lg:text-[46px]">
                Combine software engineering with AI automation and commercial video
              </h2>

              <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.65] text-white/78 sm:text-[19px]">
                Many engagements unite multiple capabilities such as a custom web platform paired with guarded AI workflows and launch video assets under one coordinated scope
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <MagneticCtaButton
                  href="/quote"
                  className="group inline-flex min-h-[56px] items-center justify-center rounded-full bg-[#2447F9] px-8 text-[15.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_16px_34px_-12px_rgba(36,71,249,0.62)] hover:bg-[#3B5BFF]"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </MagneticCtaButton>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-white/26 bg-white/[0.04] px-8 text-[15.5px] font-semibold tracking-[-0.01em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CED8FF] hover:bg-white/[0.1] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span>Get a Quick Estimate</span>
                </Link>
              </div>
              <p className="mt-4 text-[13px] font-medium text-white/65">
                Written reply within 1 business day · Clear written scope before you commit
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
