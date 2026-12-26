"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type AspectMode = "16:9" | "9:16" | "1:1";
type ColorGrade = "natural" | "cinema" | "editorial";

interface CampaignFrame {
  id: string;
  shot: string;
  title: string;
  note: string;
  durationChannel: string;
  lensSpec: string;
  image: string;
  alt: string;
}

const FRAMES: CampaignFrame[] = [
  {
    id: "frame-1",
    shot: "Shot 01",
    title: "Twilight Establishing",
    note: "Wide architectural framing for launch film opening",
    durationChannel: "00:00–00:06 · Hero Web",
    lensSpec: "35mm Anamorphic",
    image: "/images/preview-arch-hero.webp",
    alt: "Twilight contemporary residence beside a still reflecting pool",
  },
  {
    id: "frame-2",
    shot: "Shot 02",
    title: "Natural Light & Stone",
    note: "Close interior lighting sequence for product storytelling",
    durationChannel: "00:06–00:14 · Paid Social",
    lensSpec: "35mm Anamorphic",
    image: "/images/preview-arch-interior.webp",
    alt: "Sunlit travertine gallery interior with bronze-framed windows",
  },
  {
    id: "frame-3",
    shot: "Shot 03",
    title: "Closing Brand Frame",
    note: "Final title composition mastered across web and social",
    durationChannel: "00:14–00:20 · Closing Tag",
    lensSpec: "35mm Anamorphic",
    image: "/images/preview-arch-pavilion.webp",
    alt: "Contemporary bronze and limestone architectural pavilion",
  },
];

const GRADE_FILTERS: Record<
  ColorGrade,
  { label: string; lut: string; filter: string }
> = {
  natural: {
    label: "Natural",
    lut: "LUT 01",
    filter: "contrast(1.02) saturate(1.04)",
  },
  cinema: {
    label: "Warm Film",
    lut: "LUT 02",
    filter: "contrast(1.1) saturate(1.14) sepia(0.14)",
  },
  editorial: {
    label: "Editorial",
    lut: "LUT 03",
    filter: "contrast(1.22) saturate(0.86) brightness(0.98)",
  },
};

const FORMAT_LABELS: Record<AspectMode, string> = {
  "16:9": "Website & YouTube",
  "9:16": "Reels & TikTok",
  "1:1": "Social Feed",
};

/** Bespoke Kino Studio Mark */
function KinoLogoMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="7" fill="#E11D48" />
      <rect
        x="6.5"
        y="8"
        width="15"
        height="12"
        rx="2.5"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path d="M12.5 11.5L16.5 14L12.5 16.5V11.5Z" fill="#FFFFFF" />
    </svg>
  );
}

interface AiVideoPreviewProps {
  className?: string;
}

export function AiVideoPreview({ className = "" }: AiVideoPreviewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [aspect, setAspect] = useState<AspectMode>("16:9");
  const [grade, setGrade] = useState<ColorGrade>("cinema");
  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [manualInteracted, setManualInteracted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = (matches: boolean) => setReducedMotion(matches);
    sync(mq.matches);
    const onChange = (e: MediaQueryListEvent) => sync(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || isHovered || manualInteracted) {
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % FRAMES.length);
    }, 4200);

    return () => window.clearTimeout(timer);
  }, [activeIdx, inView, isHovered, manualInteracted, reducedMotion]);

  const activeFrame = FRAMES[activeIdx];
  const activeGrade = GRADE_FILTERS[grade];

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full min-w-0 max-w-full ${className}`}
    >
      {/* Outer AIPaya Studio Frame — Cohesive Warm Ivory Bezel */}
      <div className="hero-stage-enter relative overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#FAF7F2] p-3 shadow-[0_36px_80px_-28px_rgba(12,14,20,0.28),0_12px_28px_-16px_rgba(12,14,20,0.14)] sm:p-4">
        {/* Luxury Dark Cinema Art-Direction Board */}
        <div className="overflow-hidden rounded-[15px] border border-[#18181B]/20 bg-[#121318] text-white shadow-[0_24px_52px_-22px_rgba(12,14,20,0.55)]">
          {/* Header: Brand + Fictional Concept Badge + Format & Grade Switchers */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#191B22] px-3.5 py-3 sm:px-5 sm:py-3.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <KinoLogoMark className="h-6 w-6 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-display text-[13px] font-bold tracking-[-0.015em] text-white sm:text-[13.5px]">
                    Campaign Art Direction
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-white/12 px-2 py-0.5 text-[9.5px] font-semibold text-white/85 ring-1 ring-white/10">
                    Fictional Concept
                  </span>
                </div>
                <span className="block truncate text-[10.5px] text-white/55">
                  Multi-format framing &amp; color mastering
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {/* Format Ratio Switcher */}
              <div
                className="inline-flex rounded-full border border-white/12 bg-black/40 p-0.5"
                role="tablist"
                aria-label="Campaign format ratio"
              >
                {(["16:9", "9:16", "1:1"] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    role="tab"
                    aria-selected={aspect === ratio}
                    onClick={() => {
                      setManualInteracted(true);
                      setAspect(ratio);
                    }}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-all duration-200 sm:px-2.5 sm:text-[10.5px] ${
                      aspect === ratio
                        ? "bg-[#E11D48] text-white shadow-2xs"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>

              {/* Color Grade Switcher */}
              <div
                className="inline-flex rounded-full border border-white/12 bg-black/40 p-0.5"
                role="group"
                aria-label="Color grade preset"
              >
                {(["natural", "cinema", "editorial"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setManualInteracted(true);
                      setGrade(g);
                    }}
                    className={`rounded-full px-2 py-1 text-[10px] font-semibold transition-all duration-200 sm:px-2.5 sm:text-[10.5px] ${
                      grade === g
                        ? "bg-white text-[#121318] shadow-2xs"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {GRADE_FILTERS[g].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Camera & Color Spec Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#14161C] px-3.5 py-2 sm:px-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-[6px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] font-medium text-white/80">
                24 fps
              </span>
              <span className="rounded-[6px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] font-medium text-white/80">
                {activeFrame.lensSpec}
              </span>
              <span className="rounded-[6px] border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9.5px] font-medium text-white/80">
                Rec.709 Master
              </span>
              <span className="rounded-[6px] border border-[#FB7185]/30 bg-[#E11D48]/15 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#FDA4AF]">
                {activeGrade.lut}
              </span>
            </div>
            <span className="font-mono text-[9.5px] font-medium text-white/60">
              {activeFrame.durationChannel}
            </span>
          </div>

          {/* Cinematic Screening Well */}
          <div className="p-3.5 sm:p-6">
            <div className="relative flex min-h-[270px] items-center justify-center overflow-hidden rounded-[14px] border border-white/[0.07] bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,72,0.12),transparent_62%),#090A0D] p-3.5 sm:min-h-[324px] sm:p-5">
              {/* Live Outer Framing Corner Brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-white/30 transition-opacity duration-500"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-white/30 transition-opacity duration-500"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-white/30 transition-opacity duration-500"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-white/30 transition-opacity duration-500"
              />

              {/* Smoothly Morphing High-Res Campaign Frame */}
              <div
                className={`relative overflow-hidden rounded-[12px] border border-white/20 bg-black shadow-[0_26px_54px_-18px_rgba(0,0,0,0.85)] ${
                  reducedMotion
                    ? ""
                    : "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                } ${
                  aspect === "16:9"
                    ? "aspect-video w-full max-w-[540px]"
                    : aspect === "9:16"
                      ? "aspect-[9/16] w-[162px] sm:w-[178px]"
                      : "aspect-square w-[230px] sm:w-[278px]"
                }`}
              >
                <Image
                  key={activeFrame.id}
                  src={activeFrame.image}
                  alt={activeFrame.alt}
                  fill
                  unoptimized
                  loading="eager"
                  style={{ filter: activeGrade.filter }}
                  className={`object-cover ${
                    reducedMotion
                      ? ""
                      : "transition-[filter,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  }`}
                />

                {/* Balanced Cinema Vignette */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/86 via-black/18 to-transparent"
                  aria-hidden="true"
                />

                {/* Subtle Inner Safe-Area Framing Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-white/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-white/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-white/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 h-2.5 w-2.5 border-r border-b border-white/45"
                />

                {/* Clean Corner Format & LUT Spec */}
                <div className="pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-black/65 px-2.5 py-0.5 text-[9.5px] font-semibold text-white/92 backdrop-blur-xs sm:text-[10px]">
                    {aspect} · {FORMAT_LABELS[aspect]}
                  </span>
                </div>

                {/* Editorial Frame Caption */}
                <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 sm:inset-x-4 sm:bottom-4">
                  <span className="block text-[9px] font-bold tracking-[0.14em] text-[#FDA4AF] uppercase sm:text-[9.5px]">
                    {activeFrame.shot} · {activeGrade.label} · {activeGrade.lut}
                  </span>
                  <h4 className="mt-1 font-display text-[16px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[21px]">
                    {activeFrame.title}
                  </h4>
                  {aspect !== "9:16" && (
                    <p className="mt-1 text-[11px] leading-relaxed text-white/80 sm:text-[11.5px]">
                      {activeFrame.note}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Luxury Photographic Storyboard Strip */}
            <div className="mt-3.5 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
              {FRAMES.map((frame, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => {
                      setManualInteracted(true);
                      setActiveIdx(idx);
                    }}
                    className={`group min-w-0 overflow-hidden rounded-[12px] border text-left transition-all duration-300 ${
                      selected
                        ? "border-[#FB7185] bg-white/[0.11] shadow-[0_10px_24px_-12px_rgba(225,29,72,0.45)] ring-1 ring-[#FB7185]/40"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="relative h-[54px] w-full overflow-hidden bg-black sm:h-[72px]">
                      <Image
                        src={frame.image}
                        alt={frame.alt}
                        fill
                        unoptimized
                        loading="eager"
                        style={{ filter: activeGrade.filter }}
                        className={`object-cover ${
                          reducedMotion
                            ? ""
                            : "transition-[filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        }`}
                      />
                    </div>
                    <div className="px-2 py-2 sm:px-3 sm:py-2.5">
                      <span className="block truncate text-[9px] font-bold tracking-[0.06em] text-[#FDA4AF] uppercase sm:text-[9.5px]">
                        {frame.shot}
                      </span>
                      <span className="mt-0.5 block truncate text-[10.5px] font-semibold text-white sm:text-[11.5px]">
                        {frame.title}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[8.5px] text-white/55 sm:text-[9.5px]">
                        {frame.durationChannel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clear, Honest Fictional-Concept Disclosure */}
        <p className="mt-2.5 px-1 text-[11.5px] leading-relaxed text-[#525866]">
          Illustrative concept showcase · Campaign frames created by AIPaya to demonstrate art direction, multi-format framing, and color mastering
        </p>
      </div>
    </div>
  );
}
