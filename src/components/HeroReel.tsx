"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroEcosystem } from "./HeroEcosystem";
import { MagneticCtaButton } from "./MagneticCtaButton";

export function HeroReel() {
  return (
    <section className="relative flex min-h-[88svh] w-full items-center overflow-hidden bg-ivory-architectural pt-[102px] pb-14 text-[#111318] sm:pt-[116px] sm:pb-16 lg:min-h-[92svh] lg:pt-[102px] lg:pb-14">
      {/* Main Hero Container: Two-Column Studio Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1420px] px-5 sm:px-8">
        <div className="grid items-center gap-9 lg:grid-cols-[47.5%_52.5%] lg:gap-6 xl:grid-cols-[48.5%_51.5%] xl:gap-8">
          {/* Left Column: Crisp Eyebrow + Main Headline + Hand-Drawn Scribble Underlines + Supporting Copy + Primary CTA */}
          <div className="flex flex-col items-start lg:self-start lg:pt-5 lg:pr-2 xl:pt-7">
            <p className="inline-flex items-center gap-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#2447F9] sm:text-[13.5px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
              Creative Technology Agency
            </p>

            <h1 className="mt-3 font-display text-[33.5px] font-bold leading-[1.15] tracking-[-0.038em] text-[#0C1220] min-[412px]:text-[36.5px] sm:text-[50px] sm:leading-[1.13] lg:text-[49px] xl:text-[57px] xl:leading-[1.11] xl:tracking-[-0.04em]">
              <span className="hero-line-1 block">
                <span className="relative inline-block pb-2">
                  Websites and systems
                  <svg
                    viewBox="0 0 340 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-[12px] w-full overflow-visible sm:h-[14px]"
                  >
                    <path
                      d="M4 11.5 C 88 6.5, 198 13.5, 336 8.0"
                      stroke="#2447F9"
                      strokeOpacity="0.92"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      className="hero-scribble-1"
                    />
                  </svg>
                </span>
              </span>
              <span className="hero-line-2 mt-1.5 block">
                <span className="relative inline-block pb-2">
                  that bring you clients
                  <svg
                    viewBox="0 0 310 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-[12px] w-full overflow-visible sm:h-[14px]"
                  >
                    <path
                      d="M4 10.5 C 78 13.5, 186 6.5, 306 10.0"
                      stroke="#3B68FF"
                      strokeOpacity="0.9"
                      strokeWidth="4.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      className="hero-scribble-2"
                    />
                  </svg>
                </span>
              </span>
              <span className="hero-line-3 mt-1.5 block text-[#2447F9]">
                <span className="relative inline-block pb-2">
                  and save your time
                  <svg
                    viewBox="0 0 320 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-0.5 left-0 h-[12px] w-full overflow-visible sm:h-[14px]"
                  >
                    <path
                      d="M4 12.0 C 92 6.8, 210 13.0, 316 8.2"
                      stroke="#2447F9"
                      strokeOpacity="0.94"
                      strokeWidth="4.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength={1}
                      className="hero-scribble-3"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="hero-copy-enter mt-5 max-w-[42ch] text-[16.5px] font-medium leading-[1.62] tracking-[-0.008em] text-[#2D3446] sm:mt-6 sm:text-[18px] xl:text-[18.5px]">
              Website design and development with practical AI automation for founders, small businesses, and growing teams.
            </p>

            {/* Primary & Secondary Hero CTAs + Reassurance Micro-line */}
            <div className="hero-cta-enter mt-7 w-full sm:mt-8">
              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticCtaButton
                  href="/quote"
                  className="group inline-flex min-h-[58px] items-center justify-center rounded-full bg-[#1638E8] px-9 text-[16.5px] font-bold tracking-[-0.01em] text-white shadow-[0_18px_36px_-10px_rgba(22,56,232,0.58)] ring-1 ring-[#0F2AC2]/30 hover:bg-[#0C1220]"
                >
                  <span>Start a Project</span>
                  <ArrowRight
                    className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </MagneticCtaButton>
                <Link
                  href="https://wa.me/213793115371" target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-[58px] items-center justify-center rounded-full border border-[#111318]/30 bg-white px-7 text-[15.5px] font-semibold tracking-[-0.01em] text-[#111318] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2447F9] hover:bg-white hover:text-[#2447F9] motion-reduce:transform-none"
                >
                  Chat on WhatsApp
                </Link>
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] font-medium text-[#363D4E]/85">
                Written reply within one business day. No obligation.
              </p>
            </div>
          </div>

          {/* Right Column: Dimensional 3D Service Ecosystem */}
          <div className="w-full min-w-0">
            <HeroEcosystem />
          </div>
        </div>
      </div>
    </section>
  );
}
