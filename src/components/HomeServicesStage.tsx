"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SERVICES, type ServiceDefinition } from "@/data/services";
import { getServiceTheme } from "@/data/serviceThemes";
import { EditorialServiceVisual } from "./EditorialServiceVisuals";
import { MonumentTitle } from "./MonumentTitle";
import { Reveal } from "./Reveal";
import { Tilt3DStage } from "./Service3DMotion";
import { SERVICE_SPLIT_TITLES } from "./ServiceFanCards";

const CLIENT_OUTCOMES: Record<string, string> = {
  "website-development":
    "Give buyers immediate clarity on what you offer and a fast, credible path to get in touch from any device.",
  "web-application-development":
    "Replace scattered spreadsheets and manual workarounds with one tailored platform built around how your team actually operates.",
  "desktop-application-development":
    "Equip your team with fast Windows and macOS software that stays dependable offline and syncs cleanly when connected.",
  "mobile-app-development":
    "Put your service directly in customers' and field teams' hands with a smooth, dependable iOS and Android experience.",
  "ai-business-automation":
    "Take repetitive triage, data entry, and document handoffs off your team's plate with clear human oversight at every step.",
  "ai-video-creative-production":
    "Launch polished commercial films and campaign assets tailored to every channel without months of traditional production delays.",
};

const CHAPTER_PASTEL_SURFACES: Record<string, string> = {
  "website-development":
    "bg-[linear-gradient(155deg,#FAF8F3_0%,#FFF4EC_100%)]",
  "web-application-development":
    "bg-[linear-gradient(155deg,#F4F8FF_0%,#EAF2FF_100%)]",
  "desktop-application-development":
    "bg-[linear-gradient(155deg,#F2FBF7_0%,#E6F7EF_100%)]",
  "mobile-app-development":
    "bg-[linear-gradient(155deg,#F8F5FF_0%,#F1ECFF_100%)]",
  "ai-business-automation":
    "bg-[linear-gradient(155deg,#FEFCF3_0%,#FAF5E4_100%)]",
  "ai-video-creative-production":
    "bg-[linear-gradient(155deg,#FFF6F6_0%,#FDEEEF_100%)]",
};

function ServiceChapter({ service }: { service: ServiceDefinition }) {
  const theme = getServiceTheme(service.slug);
  const split = SERVICE_SPLIT_TITLES[service.slug] ?? {
    bold: service.shortTitle,
    italic: "",
    accent: theme.accent,
  };
  const accentColor = split.accent;
  const outcomeSentence = CLIENT_OUTCOMES[service.slug] ?? service.headline;

  const surfaceClass =
    CHAPTER_PASTEL_SURFACES[service.slug] ??
    "bg-[linear-gradient(155deg,#FAF8F3_0%,#FFF4EC_100%)]";

  return (
    <article
      className={`relative overflow-x-clip border-t border-[#111318]/10 py-20 text-[#0C1220] sm:py-24 lg:py-28 ${surfaceClass}`}
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">
        {/* Top Editorial Header Band */}
        <Reveal variant="up">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  style={{ color: accentColor }}
                  className="font-mono text-[13px] font-semibold tracking-[0.14em]"
                >
                  {service.number}
                </span>
                <span
                  style={{ backgroundColor: accentColor }}
                  className="h-[1px] w-7 opacity-60"
                  aria-hidden="true"
                />
                <span className="text-[12.5px] font-medium tracking-[0.04em] text-[#363D4E]/80">
                  {theme.disciplineTag}
                </span>
              </div>

              <h3 className="mt-3.5 font-monument text-[clamp(2.3rem,5vw,4.35rem)] font-black leading-[0.98] tracking-[-0.04em] text-[#0C1220]">
                <span className="block">{split.bold}</span>
                {split.italic ? (
                  <em
                    style={{
                      color: split.accent,
                      fontFamily: "var(--font-newsreader), Georgia, serif",
                    }}
                    className="block font-normal italic tracking-[-0.015em]"
                  >
                    {split.italic}
                  </em>
                ) : null}
              </h3>

              <p className="mt-4 max-w-[54ch] text-[17.5px] leading-[1.6] text-[#363D4E] sm:text-[19px]">
                {outcomeSentence}
              </p>
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5 lg:items-end">
              <div className="w-full rounded-[12px] border border-[#111318]/10 bg-white/90 px-4.5 py-3.5 shadow-2xs backdrop-blur-xs">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
                  <span className="font-display text-[17.5px] font-bold tracking-[-0.02em] text-[#0C1220]">
                    {service.startingPrice}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111318]/[0.06] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#363D4E]">
                    {service.timelineRange}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-[#111318]/8 pt-2">
                  <p className="text-[12px] leading-snug text-[#363D4E]/80">
                    {service.pricingNote}
                  </p>
                  <span
                    style={{ color: accentColor }}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.02em]"
                  >
                    <span
                      style={{ backgroundColor: accentColor }}
                      className="h-1.5 w-1.5 rounded-full"
                      aria-hidden="true"
                    />
                    Reply within 1 business day
                  </span>
                </div>
              </div>

              <div className="flex w-full flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href={`/services/${service.slug}`}
                  className="btn-studio group/btn inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#111318] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#2447F9] motion-reduce:transition-none"
                >
                  <span>Explore {service.shortTitle}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform lg:group-hover/btn:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={`/quote?service=${encodeURIComponent(service.quoteOption)}`}
                  className="btn-studio inline-flex min-h-[48px] items-center rounded-full border border-[#111318]/30 bg-white px-5.5 text-[14px] font-semibold text-[#111318] shadow-2xs transition-colors hover:border-[#2447F9] hover:text-[#2447F9] motion-reduce:transition-none"
                >
                  Get a Quick Estimate
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
      <div className="mt-10 w-full sm:mt-12">
        <Reveal variant="scale">
          <Tilt3DStage className="full-bleed-visual">
            <EditorialServiceVisual slug={service.slug} surface="light" />
          </Tilt3DStage>
        </Reveal>
      </div>
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8">

        {/* Concise 3-Item Horizontal Scope Strip Below Stage */}
        <ul className="mt-7 grid grid-cols-1 gap-3 border-t border-[#111318]/10 pt-6 sm:grid-cols-3 sm:gap-6">
          {service.deliverables.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#1E2433]"
            >
              <Check
                style={{ color: accentColor }}
                className="mt-1 h-3.5 w-3.5 shrink-0 stroke-[2.5]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function HomeServicesStage() {
  return (
    <section
      id="services-showcase"
      className="relative overflow-x-clip bg-[#FAF8F3]"
    >
      {/* Clean & Spacious Editorial Masthead on Warm Ivory */}
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              Core Agency Disciplines
            </p>

            <h2>
              <MonumentTitle
                text="Six focused disciplines"
                trigger="scroll"
                className="mt-3 text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.036em] text-[#0C1220]"
              />
            </h2>

            <Reveal variant="up" delay={70}>
              <p className="mt-3.5 max-w-[52ch] text-[17px] leading-[1.6] text-[#111318]/72 sm:text-[18px]">
                Custom websites, software platforms, guarded AI workflows, and commercial film—built around clear business outcomes.
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" delay={110}>
            <Link
              href="/services"
              className="btn-studio inline-flex min-h-[50px] shrink-0 items-center gap-2 rounded-[6px] border border-[#111318]/20 bg-white px-6 text-[14.5px] font-semibold text-[#111318] shadow-2xs transition-colors hover:border-[#111318]/45 motion-reduce:transition-none"
            >
              <span>View All Six Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>

      {/* Six Full-Width Unified Editorial Chapters */}
      <div>
        {SERVICES.map((service) => (
          <ServiceChapter key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
