"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { MagneticCtaButton } from "./MagneticCtaButton";
import { MonumentTitle } from "./MonumentTitle";

export function CtaBand({
  heading = "Tell us what you are building next",
  description = "Share your scope and target timeline along with your technical context so we can reply with clear architecture direction and practical next steps",
  primaryLabel = "Start a Project",
  primaryHref = "/quote",
  secondaryLabel = "Get a Quick Estimate",
  secondaryHref = "/contact",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [pointerShift, setPointerShift] = useState(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const norm = (e.clientX - rect.left) / rect.width - 0.5;
    setPointerShift(Number((norm * 140).toFixed(1)));
  };

  const handlePointerLeave = () => {
    setPointerShift(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden border-t border-white/10 bg-obsidian bg-studio-grid py-28 text-white lg:py-36"
    >
      {/* Aceternity UI–inspired Top Cobalt Spotlight Beam (background-only, pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          style={{
            transform: `translate3d(${pointerShift}px, 0, 0)`,
            transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="absolute inset-x-0 -top-24 flex justify-center lg:-top-28"
        >
          <svg
            viewBox="0 0 1200 620"
            fill="none"
            className="cta-spotlight-ambient h-[440px] w-[960px] max-w-none sm:h-[520px] sm:w-[1180px] lg:h-[620px] lg:w-[1380px]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient
                id="aipayaCtaSpotlightBeam"
                cx="50%"
                cy="8%"
                r="74%"
                fx="50%"
                fy="4%"
              >
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.46" />
                <stop offset="28%" stopColor="#3B5BFF" stopOpacity="0.34" />
                <stop offset="62%" stopColor="#2447F9" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#111318" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="aipayaCtaSpotlightCone"
                x1="600"
                y1="0"
                x2="600"
                y2="560"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.38" />
                <stop offset="40%" stopColor="#3B5BFF" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#2447F9" stopOpacity="0" />
              </linearGradient>
              <filter
                id="aipayaCtaSpotlightBlur"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="44" />
              </filter>
            </defs>

            {/* Soft architectural overhead light cone */}
            <polygon
              points="460,0 740,0 1080,580 120,580"
              fill="url(#aipayaCtaSpotlightCone)"
              filter="url(#aipayaCtaSpotlightBlur)"
            />
            {/* Luminous cobalt-blue atmospheric halo */}
            <ellipse
              cx="600"
              cy="135"
              rx="480"
              ry="240"
              fill="url(#aipayaCtaSpotlightBeam)"
            />
          </svg>
        </div>

        {/* Crisp top rim light accent */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/55 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <Reveal variant="up" className="max-w-3xl">
          <MonumentTitle
            text={heading}
            trigger="scroll"
            className="text-[clamp(2rem,4.5vw,3.85rem)] leading-[1.06] tracking-[-0.036em] text-white"
          />
          <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.65] text-white/78 sm:text-[19px]">
            {description}
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <MagneticCtaButton
              href={primaryHref}
              className="btn-studio group inline-flex min-h-[54px] items-center justify-center rounded-[4px] bg-accent px-8 text-[15px] font-semibold text-white hover:bg-accent-bright"
            >
              {primaryLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </MagneticCtaButton>
            <Link
              href={secondaryHref}
              className="btn-studio inline-flex min-h-[54px] items-center justify-center rounded-[4px] border border-white/28 px-7 text-[15px] font-semibold text-white hover:border-accent-soft hover:bg-white/6"
            >
              {secondaryLabel}
            </Link>
            <a
              href="https://wa.me/213793115371"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio inline-flex min-h-[54px] items-center justify-center gap-2 rounded-[4px] bg-[#0F8C79] px-7 text-[15px] font-bold text-white shadow-[0_12px_26px_-10px_rgba(15,140,121,0.55)] transition-colors hover:bg-[#10B981] motion-reduce:transition-none"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
          <p className="mt-5 text-[13.5px] font-medium text-white/65">
            Tell us what you need · Written reply within 1 business day · Clear written scope before you commit
          </p>
        </Reveal>
      </div>
    </section>
  );
}
