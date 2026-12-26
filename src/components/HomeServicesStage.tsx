"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { MonumentTitle } from "./MonumentTitle";
import { Reveal } from "./Reveal";
import { ReferenceServiceChapter } from "./ReferenceServiceChapter";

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
          <ReferenceServiceChapter key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
