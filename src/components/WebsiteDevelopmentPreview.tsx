"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

type SonaTab = "overview" | "specs";

export function WebsiteDevelopmentPreview() {
  const [tab, setTab] = useState<SonaTab>("overview");

  return (
    <div className="w-full min-w-0">
      <div className="relative flex min-h-[440px] w-full flex-col overflow-hidden rounded-[22px] border border-[#0C1220]/10 bg-[#F4F8FD] shadow-[0_34px_76px_-30px_rgba(12,24,56,0.22)] sm:min-h-[540px] lg:aspect-[16/9] lg:min-h-[600px]">
        {/* Frameless Edge-to-Edge Website Navigation Bar */}
        <div className="relative z-20 flex items-center justify-between gap-3 border-b border-[#0C1220]/8 bg-white/82 px-4 py-3 backdrop-blur-md sm:px-7 sm:py-3.5 lg:px-10">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            <span className="font-display text-[13px] font-bold tracking-[0.28em] text-[#0C1220] uppercase sm:text-[14px]">
              SONA
            </span>
          </div>

          <div className="hidden items-center gap-5 text-[12px] font-semibold tracking-[0.02em] text-[#363D4E] sm:flex sm:gap-7 sm:text-[12.5px]">
            <button
              type="button"
              onClick={() => setTab("overview")}
              className={`whitespace-nowrap transition-colors ${
                tab === "overview"
                  ? "text-[#0C1220] underline decoration-[#2447F9] decoration-2 underline-offset-4"
                  : "hover:text-[#0C1220]"
              }`}
            >
              Model S1
            </button>
            <button
              type="button"
              onClick={() => setTab("specs")}
              className={`whitespace-nowrap transition-colors ${
                tab === "specs"
                  ? "text-[#0C1220] underline decoration-[#2447F9] decoration-2 underline-offset-4"
                  : "hover:text-[#0C1220]"
              }`}
            >
              Craft &amp; Specs
            </button>
            <span className="hidden whitespace-nowrap md:inline">Acoustics</span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="whitespace-nowrap rounded-full border border-[#2447F9]/18 bg-[#EEF3FF] px-2.5 py-0.5 text-[8.5px] font-semibold tracking-[0.1em] text-[#1D4ED8] uppercase sm:text-[9px]">
              Fictional Concept
            </span>
            <button
              type="button"
              onClick={() => setTab(tab === "overview" ? "specs" : "overview")}
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#0C1220] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2447F9] sm:px-4 sm:text-[11.5px]"
            >
              {tab === "overview" ? "Specs" : "Overview"}
            </button>
          </div>
        </div>

        {/* Full-Width Frameless Website Viewport */}
        {tab === "overview" ? (
          <div className="relative flex flex-1 flex-col justify-between">
            <Image
              src="/images/preview-sona-hero.webp"
              alt="SONA S1 machined anodized silver aluminum wireless acoustic speaker with precision cobalt dial in bright studio daylight"
              fill
              quality={92}
              sizes="(max-width: 768px) 98vw, 1380px"
              className="object-cover object-[76%_center] sm:object-[68%_center] lg:object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(247,250,255,0.92)_0%,rgba(247,250,255,0.78)_48%,rgba(247,250,255,0.14)_100%)] sm:bg-[linear-gradient(96deg,rgba(247,250,255,0.94)_0%,rgba(247,250,255,0.72)_38%,rgba(247,250,255,0)_62%)]"
            />

            <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-12">
              <div className="flex max-w-[340px] flex-col items-start sm:max-w-[440px] lg:max-w-[540px] lg:pb-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2447F9]/20 bg-white/90 px-3 py-1 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#2447F9] uppercase shadow-2xs sm:text-[10.5px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
                  Acoustic Monolith · Series 01
                </span>

                <p className="mt-4 font-display text-[30px] leading-[1.02] font-bold tracking-[-0.038em] text-[#0C1220] sm:text-[42px] lg:text-[56px]">
                  Studio sound sculpted in aluminum.
                </p>

                <p className="mt-4 max-w-[38ch] text-[13.5px] leading-[1.58] font-medium text-[#363D4E] sm:text-[15.5px] lg:text-[16.5px]">
                  Machined from a single block of anodized aluminum with room-adaptive acoustics and 48-hour battery.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setTab("specs")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#2447F9] px-5 py-2.5 text-[12px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(36,71,249,0.58)] transition-colors hover:bg-[#0C1220] sm:px-6 sm:py-3 sm:text-[13px]"
                  >
                    <span>Configure Model S1</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <span className="text-[12px] font-semibold text-[#1E2433] sm:text-[13px]">
                    $420 · Ships Worldwide
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setTab("specs")}
                className="flex w-full max-w-[268px] items-center gap-3.5 self-end rounded-[16px] border border-white/95 bg-white/94 p-3 text-left shadow-[0_24px_48px_-16px_rgba(12,24,56,0.22),0_4px_14px_-4px_rgba(12,24,56,0.08)] ring-1 ring-[#0C1220]/6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transform-none sm:w-[276px] sm:shrink-0"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[11px] bg-[#E8EFFA]">
                  <Image
                    src="/images/preview-sona-detail.webp"
                    alt="Machined aluminum cobalt dial macro detail"
                    fill
                    quality={90}
                    sizes="72px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#2447F9] uppercase">
                    Precision Dial · CNC
                  </p>
                  <p className="mt-0.5 truncate font-display text-[13.5px] font-bold text-[#0C1220]">
                    Anodized Silver &amp; Cobalt
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-[10px] font-semibold text-[#4A5060]">
                    <span>24-bit Lossless</span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                    <span className="text-[#0F8C79]">48h Battery</span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid flex-1 grid-cols-1 items-center gap-8 bg-[linear-gradient(155deg,#F7FAFF_0%,#EAF2FE_100%)] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2447F9]/20 bg-white px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#2447F9] uppercase">
                Acoustic Engineering
              </span>
              <p className="mt-4 font-display text-[28px] font-bold leading-[1.06] tracking-[-0.032em] text-[#0C1220] sm:text-[38px]">
                Machined aluminum meets room-sensing audio.
              </p>
              <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.6] text-[#363D4E]">
                Every acoustic perforation is CNC-milled to eliminate cabinet resonance while six boundary microphones calibrate bass and clarity to your room automatically.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-[12px] border border-[#0C1220]/8 bg-white p-3.5">
                  <p className="font-mono text-[9.5px] font-semibold text-[#4A5060] uppercase">Drivers</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0C1220]">40mm</p>
                </div>
                <div className="rounded-[12px] border border-[#0C1220]/8 bg-white p-3.5">
                  <p className="font-mono text-[9.5px] font-semibold text-[#4A5060] uppercase">Battery</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0F8C79]">48 hrs</p>
                </div>
                <div className="rounded-[12px] border border-[#0C1220]/8 bg-white p-3.5">
                  <p className="font-mono text-[9.5px] font-semibold text-[#4A5060] uppercase">THD</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#2447F9]">0.01%</p>
                </div>
              </div>
            </div>

            <div className="relative h-[240px] w-full overflow-hidden rounded-[18px] border border-white/90 bg-[#E8EFFA] shadow-[0_24px_48px_-20px_rgba(12,24,56,0.2)] sm:h-[320px] lg:col-span-6 lg:h-[380px]">
              <Image
                src="/images/preview-sona-detail.webp"
                alt="Macro detail of SONA S1 precision anodized silver aluminum grille and cobalt dial"
                fill
                quality={92}
                sizes="(max-width: 768px) 92vw, 640px"
                className="object-cover object-center"
              />
            </div>
          </div>
        )}
      </div>

      <p className="mt-3 text-center text-[11.5px] font-medium text-[#363D4E]/75">
        Illustrative concept showcase · SONA Acoustics is a fictional brand created by AIPaya
      </p>
    </div>
  );
}
