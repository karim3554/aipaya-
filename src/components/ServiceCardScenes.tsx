"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  Bell,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Cpu,
  Database,
  FileArchive,
  FileSpreadsheet,
  Film,
  Globe,
  HardDrive,
  Layers,
  Lock,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Webhook,
} from "lucide-react";

/**
 * Deterministic 5-stage narrative loop per service card.
 * Pauses off-screen via IntersectionObserver and rests in the completed state (stage 3)
 * when prefers-reduced-motion is active.
 */
function useSceneStage(durationsMs: readonly number[], initialOffsetMs = 0) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState<number>(0);
  const [inView, setInView] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView) return;
    let cancelled = false;
    const startDelay = initialOffsetMs > 0 && stage === 0 ? initialOffsetMs : 0;
    const wait = (durationsMs[stage] ?? 1800) + startDelay;

    const timer = window.setTimeout(() => {
      if (!cancelled) {
        setStage((prev) => (prev + 1) % durationsMs.length);
      }
    }, wait);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [stage, inView, reducedMotion, durationsMs, initialOffsetMs]);

  const effectiveStage = reducedMotion ? 3 : stage;
  return { containerRef, stage: effectiveStage, reducedMotion };
}

/* ============================================================================
   01. WEBSITE DEVELOPMENT & REDESIGN
   Personality: Warm Travertine & Alabaster Editorial Drafting Studio
   Palette: Burnished Terracotta-Copper (#C86438), Warm Paper (#FAF8F4), Deep Ink (#12151E)
   Composition: Full desktop editorial landing page assembling progressively +
   overlapping 3D responsive mobile breakpoint card + gliding cursor interaction.
   ============================================================================ */
const WEB_DURATIONS = [1350, 1550, 1700, 2250, 1550] as const;

function WebsiteDevelopmentScene({ featured = false }: { featured?: boolean }) {
  const { containerRef, stage, reducedMotion } = useSceneStage(WEB_DURATIONS, 0);

  const navReady = stage >= 1;
  const contentReady = stage >= 2;
  const navHovered = stage === 2;
  const ctaClicked = stage >= 3;

  const cursorPos =
    stage <= 1
      ? { x: 80, y: 78, opacity: 0, press: false }
      : stage === 2
        ? { x: 54, y: 14, opacity: 1, press: false }
        : stage === 3
          ? { x: 24, y: 58, opacity: 1, press: true }
          : { x: 30, y: 61, opacity: 0.88, press: false };

  return (
    <div
      ref={containerRef}
      style={{
        background:
          "linear-gradient(142deg, #ECE6DC 0%, #E1D9CC 52%, #D6CCBD 100%)",
      }}
      className={`relative flex w-full items-center justify-center overflow-hidden p-4 sm:p-6 ${
        featured
          ? "h-[296px] sm:h-[346px] lg:h-full lg:min-h-[410px]"
          : "h-[286px] sm:h-[324px]"
      }`}
      aria-hidden="true"
    >
      {/* Fine architectural drafting grid on warm limestone */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(18,21,30,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,21,30,0.055) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div className="pointer-events-none absolute -top-16 right-6 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(200,100,56,0.24)_0%,transparent_70%)] blur-xl" />

      {/* Layered Stage Wrapper (Desktop Browser + Overlapping 3D Mobile Responsive Card) */}
      <div className="relative flex h-full max-h-[300px] w-full max-w-[560px] items-center">
        {/* Primary Desktop Browser Canvas */}
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[11px] border border-[#14171F]/18 bg-[#FCFBF8] shadow-[0_26px_55px_-18px_rgba(18,21,30,0.38)] sm:w-[91%]">
          {/* Slim Obsidian Browser Bar */}
          <div className="flex h-7 shrink-0 items-center justify-between bg-[#151821] px-3 text-white">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#E68254]/85" />
              <span className="h-2 w-2 rounded-full bg-amber-300/65" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/65" />
            </div>
            <div className="flex items-center gap-1.5 rounded bg-white/[0.08] px-2.5 py-0.5 font-mono text-[9px] text-white/80">
              <Lock className="h-2.5 w-2.5 text-[#F09A72]" />
              <span>atelier-meridian.com</span>
            </div>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[8px] font-semibold transition-colors duration-500 ${
                ctaClicked
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "bg-[#C86438]/30 text-[#FAD4C0]"
              }`}
            >
              {ctaClicked ? "LIVE · 99 LCP" : "ASSEMBLING"}
            </span>
          </div>

          {/* Assembling Editorial Website Interior */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[#FAF8F4] p-3 text-[#12151E] sm:p-4">
            {/* Architectural 6-column layout guides visible during initial assembly */}
            <div
              className={`pointer-events-none absolute inset-x-4 inset-y-0 grid grid-cols-6 gap-2 transition-opacity duration-700 ${
                stage <= 1 ? "opacity-100" : "opacity-0"
              }`}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="border-x border-[#C86438]/14 bg-[#C86438]/[0.035]"
                />
              ))}
            </div>

            {/* Assembling Header & Navigation */}
            <div
              className={`relative flex items-center justify-between border-b border-[#12151E]/10 pb-2 transition-all duration-500 ${
                navReady ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#C86438] text-[8px] font-bold text-white">
                  M
                </span>
                <span className="font-display text-[11px] font-bold tracking-tight text-[#12151E]">
                  Meridian Studio
                </span>
              </div>

              <div className="flex items-center gap-2 text-[9px] font-medium text-[#475061] sm:gap-3">
                <span>Architecture</span>
                <span
                  className={`relative rounded px-1.5 py-0.5 transition-colors duration-300 ${
                    navHovered
                      ? "bg-[#C86438]/14 font-semibold text-[#9A441F]"
                      : ""
                  }`}
                >
                  Services
                  {navHovered && (
                    <span className="absolute top-full left-0 z-20 mt-1 flex w-28 flex-col gap-1 rounded-[5px] border border-[#12151E]/12 bg-white p-1.5 shadow-lg">
                      <span className="flex items-center justify-between text-[7.5px] font-semibold text-[#12151E]">
                        <span>Brand Websites</span>
                        <span className="text-[#C86438]">→</span>
                      </span>
                      <span className="h-1 w-16 rounded-full bg-[#C86438]/55" />
                    </span>
                  )}
                </span>
                <span className="hidden sm:inline">Journal</span>
              </div>

              <span className="rounded-[4px] bg-[#12151E] px-2 py-0.5 text-[8px] font-semibold text-white">
                Inquire
              </span>
            </div>

            {/* Editorial Hero Split */}
            <div className="mt-2 grid grid-cols-12 items-center gap-3">
              <div
                className={`col-span-7 transition-all duration-600 ${
                  contentReady
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <span className="inline-flex items-center gap-1 rounded bg-[#C86438]/12 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#9A441F]">
                  BESPOKE WEB SYSTEM
                </span>
                <div className="mt-1.5 font-display text-[12px] font-bold leading-[1.12] tracking-tight text-[#12151E] sm:text-[13.5px]">
                  Crafted spaces for modern commerce
                </div>
                <div className="mt-1.5 h-1.5 w-[86%] rounded-full bg-[#12151E]/20" />
                <div className="mt-1 h-1.5 w-[64%] rounded-full bg-[#12151E]/16" />

                <div className="mt-2.5 flex items-center gap-2">
                  <span
                    className={`relative inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 text-[8.5px] font-bold text-white transition-all duration-300 sm:py-1.5 ${
                      ctaClicked
                        ? "scale-[0.98] bg-emerald-700 shadow-[0_0_0_4px_rgba(16,185,129,0.20)]"
                        : "bg-[#C86438] shadow-sm"
                    }`}
                  >
                    {ctaClicked ? (
                      <>
                        <Check className="h-2.5 w-2.5" />
                        Consultation Open
                      </>
                    ) : (
                      <span>Book Consultation →</span>
                    )}
                  </span>
                  <span className="rounded-[4px] border border-[#12151E]/18 bg-white px-2 py-1 text-[8px] font-semibold text-[#12151E] sm:py-1.5">
                    Capabilities
                  </span>
                </div>
              </div>

              {/* Right Warm Architectural Visual Card */}
              <div
                className={`col-span-5 transition-all delay-75 duration-600 ${
                  contentReady
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-3 scale-95 opacity-0"
                }`}
              >
                <div
                  style={{
                    background:
                      "linear-gradient(150deg, #241915 0%, #3B241B 55%, #181518 100%)",
                  }}
                  className="relative flex h-[86px] flex-col justify-between overflow-hidden rounded-[7px] border border-[#C86438]/35 p-2.5 text-white shadow-md sm:h-[96px]"
                >
                  <div className="pointer-events-none absolute -top-4 -right-4 h-16 w-16 rounded-full bg-[#E68254]/35 blur-md" />
                  <div className="relative flex items-center justify-between">
                    <Globe className="h-3.5 w-3.5 text-[#FAD4C0]" />
                    <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[7.5px] text-[#FAD4C0]">
                      0.6s LCP
                    </span>
                  </div>
                  <div className="relative">
                    <div className="text-[9px] font-semibold text-white/95">
                      {ctaClicked ? "Inquiry Drawer Active" : "Editorial Grid"}
                    </div>
                    <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className={`h-full bg-[#E68254] transition-all duration-700 ${
                          ctaClicked ? "w-full" : contentReady ? "w-3/4" : "w-0"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 3 Pillars */}
            <div
              className={`mt-2 grid grid-cols-3 gap-2 transition-all delay-150 duration-600 sm:pr-14 ${
                contentReady
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              {["Design Tokens", "Mobile-First", "Schema SEO"].map((item, idx) => (
                <div
                  key={item}
                  className={`rounded-[5px] border px-2 py-1.5 transition-colors duration-300 ${
                    ctaClicked && idx === 1
                      ? "border-[#C86438]/45 bg-[#C86438]/[0.08]"
                      : "border-[#12151E]/10 bg-white"
                  }`}
                >
                  <div className="h-1 w-5 rounded-full bg-[#C86438]" />
                  <div className="mt-1 text-[8px] font-bold text-[#12151E]">
                    {item}
                  </div>
                </div>
              ))}
            </div>

            {/* Gliding Studio Cursor */}
            {!reducedMotion && (
              <div
                style={{
                  left: `${cursorPos.x}%`,
                  top: `${cursorPos.y}%`,
                  opacity: cursorPos.opacity,
                }}
                className="pointer-events-none absolute z-30 -translate-x-1 -translate-y-1 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {cursorPos.press && (
                  <span className="svc-click-ring absolute -top-2 -left-2 h-6 w-6 rounded-full border-2 border-[#C86438]" />
                )}
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`drop-shadow-md transition-transform duration-200 ${
                    cursorPos.press ? "scale-90" : "scale-100"
                  }`}
                >
                  <path
                    d="M4 3L20 10.5L12.5 13L10 20.5L4 3Z"
                    fill="#12151E"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Overlapping 3D Responsive Mobile Breakpoint Preview (sm+) */}
        <div
          className={`pointer-events-none absolute right-0 -bottom-1 z-20 hidden w-[114px] flex-col overflow-hidden rounded-[14px] border-2 border-[#151821] bg-[#FAF8F4] p-2 text-[#12151E] shadow-[0_20px_38px_-10px_rgba(18,21,30,0.45)] transition-all duration-700 sm:flex ${
            contentReady
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-[#151821]/25" />
          <div className="flex items-center justify-between">
            <span className="font-mono text-[6.8px] font-bold text-[#9A441F]">
              390PX SYNC
            </span>
            <Smartphone className="h-2.5 w-2.5 text-[#C86438]" />
          </div>
          <div className="mt-1.5 h-2 w-4/5 rounded-[1.5px] bg-[#12151E]" />
          <div className="mt-1 h-1.5 w-3/5 rounded-[1.5px] bg-[#12151E]/35" />
          <div
            className={`mt-2 rounded-[4px] py-1 text-center font-mono text-[7px] font-bold text-white transition-colors duration-300 ${
              ctaClicked ? "bg-emerald-700" : "bg-[#C86438]"
            }`}
          >
            {ctaClicked ? "✓ Synced" : "Responsive"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   02. WEB APPLICATION & SAAS DEVELOPMENT
   Personality: Deep Sapphire Spatial Glass Multi-Pane Cloud Console
   Palette: Sapphire Cobalt (#4F6BFF), Glacier Cyan (#38BDF8), Midnight Glass (#091124)
   Composition: Left app icon rail + live multi-tenant telemetry + morphing dual-curve
   spline chart + floating frosted peak card + live PostgreSQL role approval commit.
   ============================================================================ */
const WEBAPP_DURATIONS = [1600, 1750, 1850, 2150, 1400] as const;

function WebApplicationScene() {
  const { containerRef, stage } = useSceneStage(WEBAPP_DURATIONS, 420);

  const is30D = stage >= 1;
  const showTooltip = stage === 2 || stage === 3;
  const rowApproved = stage >= 3;

  const linePath = is30D
    ? "M 8 54 C 48 50, 74 34, 114 36 C 154 38, 184 16, 224 13 C 254 10, 278 6, 302 5"
    : "M 8 56 C 48 52, 74 46, 114 42 C 154 39, 184 32, 224 27 C 254 24, 278 20, 302 18";

  const areaPath = `${linePath} L 302 68 L 8 68 Z`;

  return (
    <div
      ref={containerRef}
      style={{
        background:
          "linear-gradient(145deg, #070C1A 0%, #0F1C3D 52%, #081126 100%)",
      }}
      className="relative flex h-[286px] w-full items-center justify-center overflow-hidden p-3.5 sm:h-[324px] sm:p-5"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -top-12 left-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,transparent_70%)] blur-2xl" />
      <div className="pointer-events-none absolute right-6 -bottom-10 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(79,107,255,0.28)_0%,transparent_70%)] blur-2xl" />

      {/* Spatial Glass SaaS Shell */}
      <div className="relative flex h-full w-full max-w-[540px] overflow-hidden rounded-[11px] border border-sky-300/22 bg-[#0B1328]/90 text-white shadow-[0_26px_60px_-16px_rgba(3,7,18,0.92)] backdrop-blur-md">
        {/* Specular glass top highlight */}
        <div className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/50 to-transparent" />

        {/* Left SaaS Navigation Rail (sm+) */}
        <div className="hidden w-10 shrink-0 flex-col items-center justify-between border-r border-sky-200/10 bg-[#080E1F] py-3 sm:flex">
          <div className="flex flex-col items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-gradient-to-br from-[#4F6BFF] to-[#38BDF8] text-[10px] font-bold shadow">
              N
            </span>
            <span className="h-1.5 w-4 rounded-full bg-sky-400/70" />
            <span className="h-1.5 w-4 rounded-full bg-white/15" />
            <span className="h-1.5 w-4 rounded-full bg-white/15" />
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        {/* Main Workspace Pane */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Command Header */}
          <div className="flex h-8 shrink-0 items-center justify-between border-b border-sky-200/10 bg-white/[0.025] px-3.5">
            <div className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-sky-300" />
              <span className="font-display text-[11px] font-bold tracking-tight">
                Northstar SaaS Console
              </span>
              <span className="hidden rounded-full border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[8px] text-sky-200 sm:inline">
                MULTI-TENANT
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-[5px] border border-white/10 bg-[#070C1A] p-0.5 font-mono text-[8px]">
              <span
                className={`rounded-[3px] px-2 py-0.5 transition-colors duration-300 ${
                  !is30D ? "bg-[#4F6BFF] text-white" : "text-white/50"
                }`}
              >
                7D
              </span>
              <span
                className={`rounded-[3px] px-2 py-0.5 transition-colors duration-300 ${
                  is30D ? "bg-gradient-to-r from-[#4F6BFF] to-[#0284C7] text-white" : "text-white/50"
                }`}
              >
                30D
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-3 sm:p-3.5">
            {/* 3 Layered Glass Metric Cards */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-[7px] border border-sky-200/12 bg-white/[0.04] px-2.5 py-1.5">
                <div className="truncate font-mono text-[7.5px] text-sky-200/65">
                  ACTIVE TENANTS
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-display text-[13px] font-bold sm:text-[15.5px]">
                    {is30D ? "18,420" : "4,190"}
                  </span>
                  <span className="font-mono text-[8px] text-sky-300">
                    {is30D ? "+34%" : "+12%"}
                  </span>
                </div>
              </div>

              <div className="rounded-[7px] border border-sky-200/12 bg-white/[0.04] px-2.5 py-1.5">
                <div className="truncate font-mono text-[7.5px] text-sky-200/65">
                  EVENT STREAM
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-display text-[13px] font-bold sm:text-[15.5px]">
                    {showTooltip ? "2,410/s" : "1,540/s"}
                  </span>
                  <TrendingUp className="h-3 w-3 shrink-0 text-sky-300" />
                </div>
              </div>

              <div className="rounded-[7px] border border-sky-200/12 bg-white/[0.04] px-2.5 py-1.5">
                <div className="truncate font-mono text-[7.5px] text-sky-200/65">
                  P95 QUERY
                </div>
                <div className="mt-0.5 flex items-baseline justify-between gap-1">
                  <span className="font-display text-[13px] font-bold sm:text-[15.5px]">
                    {rowApproved ? "28ms" : "34ms"}
                  </span>
                  <span className="font-mono text-[7.5px] text-emerald-300">
                    PGSQL
                  </span>
                </div>
              </div>
            </div>

            {/* Dual-Curve Spline Chart + Floating Frosted Inspection Card */}
            <div className="relative my-1.5 rounded-[8px] border border-sky-200/12 bg-[#070D1D]/80 px-3 pt-2 pb-1">
              <svg
                viewBox="0 0 310 70"
                className="h-[54px] w-full overflow-visible sm:h-[62px]"
              >
                <defs>
                  <linearGradient id="sapphireArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
                    <stop offset="65%" stopColor="#4F6BFF" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#091124" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="8"
                  y1="22"
                  x2="302"
                  y2="22"
                  stroke="rgba(186,230,253,0.08)"
                  strokeDasharray="2 4"
                />
                <line
                  x1="8"
                  y1="46"
                  x2="302"
                  y2="46"
                  stroke="rgba(186,230,253,0.08)"
                  strokeDasharray="2 4"
                />
                {/* Baseline comparison curve */}
                <path
                  d="M 8 60 C 60 58, 120 50, 190 46 C 240 42, 275 36, 302 34"
                  fill="none"
                  stroke="rgba(148,163,184,0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d={areaPath}
                  fill="url(#sapphireArea)"
                  className="transition-all duration-700"
                />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />

                <g
                  className={`transition-opacity duration-400 ${
                    showTooltip ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <line
                    x1="224"
                    y1="13"
                    x2="224"
                    y2="68"
                    stroke="#7DD3FC"
                    strokeOpacity="0.55"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx="224"
                    cy="13"
                    r="4.2"
                    fill="#FFFFFF"
                    stroke="#0284C7"
                    strokeWidth="2.2"
                  />
                </g>
              </svg>

              {showTooltip && (
                <div className="absolute top-2 right-3 rounded-[5px] border border-sky-300/40 bg-[#0B152E]/95 px-2.5 py-1 font-mono text-[8px] text-sky-200 shadow-xl backdrop-blur-md">
                  Peak: 2,410 req/s · 99.99% SLA
                </div>
              )}
            </div>

            {/* Transactional Approval Row */}
            <div
              className={`flex items-center justify-between rounded-[7px] border px-2.5 py-1.5 transition-all duration-500 sm:px-3 sm:py-2 ${
                rowApproved
                  ? "border-sky-300/45 bg-sky-400/[0.12]"
                  : "border-white/12 bg-white/[0.035]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Database className="h-3.5 w-3.5 shrink-0 text-sky-300" />
                <div className="min-w-0">
                  <div className="truncate text-[10px] font-semibold leading-none text-white sm:text-[10.5px]">
                    Tenant #409 · Role &amp; Billing Policy
                  </div>
                  <div className="mt-1 truncate font-mono text-[8px] text-sky-100/65">
                    {rowApproved
                      ? "Committed · pg_tx_8492"
                      : "Pending operator sign-off"}
                  </div>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-[5px] px-2.5 py-1 font-mono text-[8.5px] font-bold transition-all duration-300 ${
                  rowApproved
                    ? "bg-sky-400/25 text-sky-200"
                    : "bg-[#4F6BFF] text-white shadow"
                }`}
              >
                {rowApproved ? (
                  <>
                    <Check className="h-2.5 w-2.5" />
                    Provisioned
                  </>
                ) : (
                  <span>Approve</span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   03. DESKTOP APPLICATION DEVELOPMENT
   Personality: Machined Brushed Titanium & Anodized Graphite Native OS Workbench
   Palette: Verdigris Jade / Teal (#14B8A6 / #2DD4BF), Cool Titanium (#CBD5E1), Graphite (#161B21)
   Composition: Overlapping rear system-telemetry window + foreground native desktop
   workbench receiving a .parquet file, executing local multi-core lanes, and popping
   out an elevated verified .bundle output card.
   ============================================================================ */
const DESKTOP_DURATIONS = [1350, 1550, 2150, 2200, 1450] as const;

function DesktopApplicationScene() {
  const { containerRef, stage } = useSceneStage(DESKTOP_DURATIONS, 850);

  const fileArriving = stage === 1;
  const processing = stage === 2;
  const completed = stage >= 3;

  return (
    <div
      ref={containerRef}
      style={{
        background:
          "linear-gradient(148deg, #171D23 0%, #242E38 48%, #11161B 100%)",
      }}
      className="relative flex h-[286px] w-full items-center justify-center overflow-hidden p-3.5 sm:h-[324px] sm:p-5"
      aria-hidden="true"
    >
      {/* Brushed metallic diagonal micro-lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 11px)",
        }}
      />
      <div className="pointer-events-none absolute right-6 bottom-2 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.25)_0%,transparent_70%)] blur-2xl" />

      <div className="relative flex h-full w-full max-w-[500px] items-center justify-center">
        {/* Background Native Telemetry Window Layer (creates real multi-window desktop depth) */}
        <div className="pointer-events-none absolute top-0 right-2 hidden h-12 w-[78%] items-center justify-between rounded-t-[9px] border border-slate-300/20 bg-[#222B35]/90 px-3.5 pt-1.5 pb-4 font-mono text-[8px] text-slate-300/80 shadow-lg sm:flex">
          <span className="flex items-center gap-1.5">
            <Cpu className="h-3 w-3 text-teal-300" />
            <span>8-CORE NATIVE RUNTIME · OFFLINE-FIRST</span>
          </span>
          <span className="text-teal-300">RAM 142 MB</span>
        </div>

        {/* Foreground Anodized Native Desktop Window */}
        <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[10px] border border-slate-300/25 bg-[#12171D] text-white shadow-[0_26px_55px_-15px_rgba(0,0,0,0.9)] sm:mt-4 sm:h-[92%]">
          {/* Machined Titanium Titlebar */}
          <div className="flex h-8 shrink-0 items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#1E2630] via-[#26303C] to-[#1D252E] px-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-teal-400/85" />
              <span className="ml-1.5 truncate font-mono text-[9.5px] font-semibold text-slate-100">
                AIPaya Workbench · v2.4
              </span>
            </div>
            <span className="shrink-0 rounded border border-teal-400/30 bg-teal-500/12 px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-teal-200">
              WIN · MAC
            </span>
          </div>

          {/* Native 2-Pane Split Body */}
          <div className="grid flex-1 grid-cols-12 gap-2.5 p-3">
            {/* Left Intake Dropzone */}
            <div className="col-span-5 flex flex-col justify-between">
              <div
                className={`relative flex flex-1 flex-col items-center justify-center rounded-[8px] border border-dashed p-2 text-center transition-all duration-500 ${
                  fileArriving
                    ? "border-teal-300 bg-teal-500/15 shadow-[0_0_24px_-6px_rgba(45,212,191,0.55)]"
                    : processing || completed
                      ? "border-slate-400/30 bg-white/[0.04]"
                      : "border-slate-500/25 bg-white/[0.02]"
                }`}
              >
                <div
                  className={`flex flex-col items-center transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    stage === 0
                      ? "-translate-y-4 scale-90 opacity-45"
                      : "translate-y-0 scale-100 opacity-100"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-[8px] border ${
                      completed
                        ? "border-teal-300/50 bg-teal-500/20 text-teal-200"
                        : "border-slate-300/30 bg-slate-700/50 text-teal-300"
                    }`}
                  >
                    <FileSpreadsheet className="h-4 w-4" />
                  </div>
                  <div className="mt-1.5 font-mono text-[8.5px] font-bold text-slate-100">
                    ledger_q4.parquet
                  </div>
                  <div className="mt-0.5 font-mono text-[7.5px] text-slate-400">
                    {stage === 0
                      ? "Awaiting batch"
                      : fileArriving
                        ? "Docked · 64.2 MB"
                        : processing
                          ? "Local indexing"
                          : "64.2 MB · Verified"}
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between rounded-[5px] border border-white/8 bg-[#182028] px-2 py-1 font-mono text-[7.5px] text-slate-300">
                <span className="flex items-center gap-1">
                  <HardDrive className="h-2.5 w-2.5 text-teal-300" />
                  SQLite WAL
                </span>
                <span className="text-teal-300">● Encrypted</span>
              </div>
            </div>

            {/* Right Multi-Core Execution & Output Bundle */}
            <div className="col-span-7 flex flex-col justify-between rounded-[8px] border border-white/10 bg-[#0D1116] p-2.5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] font-bold tracking-wider text-teal-300">
                    LOCAL THREAD POOL
                  </span>
                  <span className="font-mono text-[8px] text-slate-400">
                    {completed ? "0.38s · DONE" : processing ? "BUSY" : "READY"}
                  </span>
                </div>

                <div className="mt-2 space-y-1.5">
                  {[
                    {
                      label: "Parquet Schema & Checksum",
                      pct:
                        completed || processing
                          ? "w-full"
                          : fileArriving
                            ? "w-2/5"
                            : "w-0",
                    },
                    {
                      label: "AES-256 Local Commit",
                      pct: completed ? "w-full" : processing ? "w-4/5" : "w-0",
                    },
                    {
                      label: "Build Signed Export",
                      pct: completed ? "w-full" : processing ? "w-3/5" : "w-0",
                    },
                  ].map((lane) => (
                    <div key={lane.label}>
                      <div className="flex justify-between font-mono text-[7.5px] text-slate-300">
                        <span className="truncate">{lane.label}</span>
                        {completed && (
                          <span className="ml-1 shrink-0 text-teal-300">OK</span>
                        )}
                      </div>
                      <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            completed
                              ? "bg-gradient-to-r from-teal-400 to-emerald-300"
                              : "bg-teal-400"
                          } ${lane.pct}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Completed Output Artifact Card */}
              <div
                className={`mt-2 flex items-center justify-between rounded-[6px] border px-2.5 py-1.5 transition-all duration-500 ${
                  completed
                    ? "border-teal-300/50 bg-teal-500/15 shadow-[0_10px_24px_-8px_rgba(20,184,166,0.45)]"
                    : "border-white/8 bg-white/[0.02] opacity-45"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <FileArchive
                    className={`h-3.5 w-3.5 shrink-0 ${
                      completed ? "text-teal-200" : "text-slate-500"
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="truncate font-mono text-[8.5px] font-bold text-white">
                      audit_export.bundle
                    </div>
                    <div className="truncate font-mono text-[7.5px] text-slate-300/75">
                      {completed ? "42,800 rows · Signed" : "Output package"}
                    </div>
                  </div>
                </div>
                {completed && (
                  <span className="ml-1 inline-flex shrink-0 items-center gap-0.5 rounded bg-teal-400/20 px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-teal-200">
                    <Check className="h-2.5 w-2.5" />
                    READY
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   04. MOBILE APP DEVELOPMENT
   Personality: Velvet Aubergine Studio Stage + Crisp Ceramic Light-UI Smartphone
   Palette: Royal Amethyst (#7C3AED), Rose-Coral (#EC4899), Ceramic Cream (#FAF9F6)
   Composition: High-contrast light-mode iOS/Android app inside titanium bezel with
   touch ripples, 3-screen horizontal gesture transitions, and floating spatial pills.
   ============================================================================ */
const MOBILE_DURATIONS = [1500, 1250, 1750, 2300, 1500] as const;

function MobileApplicationScene() {
  const { containerRef, stage, reducedMotion } = useSceneStage(
    MOBILE_DURATIONS,
    300
  );

  const tappedSlot = stage === 1;
  const onConfirmScreen = stage === 2;
  const isCompleted = stage >= 3;

  return (
    <div
      ref={containerRef}
      style={{
        background:
          "linear-gradient(145deg, #171026 0%, #291940 52%, #130D1F 100%)",
      }}
      className="relative flex h-[286px] w-full items-center justify-center overflow-hidden p-3.5 sm:h-[324px] sm:p-5"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute top-4 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.32)_0%,rgba(236,72,153,0.14)_48%,transparent_72%)] blur-2xl" />

      <div className="relative flex h-full w-full max-w-[440px] items-center justify-center">
        {/* Floating Left Spatial Telemetry Badge (sm+) */}
        <div className="pointer-events-none absolute top-6 left-1 z-20 hidden w-[124px] rounded-[10px] border border-purple-300/25 bg-[#1B122E]/90 p-2.5 text-white shadow-xl backdrop-blur-md sm:block">
          <div className="font-mono text-[7.5px] font-semibold text-purple-300">
            IOS &amp; ANDROID
          </div>
          <div className="mt-0.5 text-[10.5px] font-bold">60fps Gestures</div>
          <div className="mt-0.5 text-[8.5px] text-purple-100/65">
            Shared offline store
          </div>
        </div>

        {/* Floating Right Spatial Sync Pill (sm+) */}
        <div
          className={`pointer-events-none absolute right-0 bottom-7 z-20 hidden w-[128px] rounded-[10px] border p-2.5 shadow-xl backdrop-blur-md transition-all duration-500 sm:block ${
            isCompleted
              ? "translate-y-0 border-pink-400/50 bg-[#271334]/95 text-white"
              : "translate-y-1 border-white/15 bg-[#1B122E]/85 text-white/75"
          }`}
        >
          <div className="flex items-center gap-1.5 font-mono text-[7.5px] font-bold uppercase">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isCompleted ? "bg-pink-400" : "bg-purple-400"
              }`}
            />
            <span className={isCompleted ? "text-pink-200" : "text-purple-200"}>
              {isCompleted ? "PUSH DELIVERED" : "LIVE API"}
            </span>
          </div>
          <div className="mt-1 text-[9.5px] font-semibold">
            {isCompleted ? "Pass #1048 active" : "Biometric auth ready"}
          </div>
        </div>

        {/* Titanium Bezel Smartphone with Ceramic Light-Mode Consumer UI */}
        <div className="relative z-10 flex h-full w-[212px] flex-col overflow-hidden rounded-[26px] border-[2.5px] border-purple-200/35 bg-[#120E1A] p-2 shadow-[0_24px_55px_-12px_rgba(0,0,0,0.92)] sm:w-[222px]">
          {/* Dynamic Island */}
          <div className="mx-auto mb-1.5 h-2.5 w-14 shrink-0 rounded-full bg-black" />

          {/* Ceramic Light Screen Viewport */}
          <div className="relative flex-1 overflow-hidden rounded-[18px] bg-[#FAF8F6] text-[#171226]">
            {/* Dark Glass Push Banner Dropping Over Ceramic Screen */}
            <div
              className={`absolute inset-x-2 top-2 z-30 flex items-center gap-2 rounded-[10px] border border-purple-400/40 bg-[#191129]/95 px-2.5 py-1.5 text-white shadow-lg transition-all duration-500 ${
                isCompleted
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-12 opacity-0"
              }`}
            >
              <Bell className="h-3 w-3 shrink-0 text-pink-400" />
              <div className="min-w-0">
                <div className="truncate text-[8.5px] font-bold">
                  Booking Confirmed
                </div>
                <div className="truncate font-mono text-[7px] text-purple-200">
                  Wallet pass synced · #1048
                </div>
              </div>
            </div>

            {/* 3-Screen Horizontal Gesture Track */}
            <div
              className={`flex h-full w-[300%] transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isCompleted
                  ? "-translate-x-2/3"
                  : onConfirmScreen
                    ? "-translate-x-1/3"
                    : "translate-x-0"
              }`}
            >
              {/* SCREEN 1: Light-Mode Schedule Picker */}
              <div className="flex h-full w-1/3 flex-col justify-between p-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[7.5px] font-bold text-[#7C3AED]">
                      STUDIO APP
                    </span>
                    <span className="rounded-full bg-purple-100 px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#6D28D9]">
                      PRO
                    </span>
                  </div>
                  <div className="mt-0.5 font-display text-[13px] font-bold text-[#171226]">
                    Reserve Session
                  </div>

                  <div className="mt-2 space-y-1.5">
                    <div
                      className={`relative rounded-[9px] border p-2 transition-all duration-300 ${
                        tappedSlot
                          ? "scale-[0.97] border-[#7C3AED] bg-purple-100/90 shadow-sm"
                          : "border-[#171226]/12 bg-white shadow-xs"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[9.5px] font-bold text-[#171226]">
                          Today · 10:30 AM
                        </span>
                        <Calendar className="h-3 w-3 text-[#7C3AED]" />
                      </div>
                      <div className="mt-0.5 text-[7.5px] font-medium text-[#574E6D]">
                        Priority Studio · 45 min
                      </div>

                      {tappedSlot && !reducedMotion && (
                        <span className="svc-touch-ripple pointer-events-none absolute top-1/2 right-5 h-7 w-7 -translate-y-1/2 rounded-full border-2 border-[#7C3AED] bg-[#7C3AED]/25" />
                      )}
                    </div>

                    <div className="rounded-[9px] border border-[#171226]/8 bg-white/70 p-2 opacity-70">
                      <div className="text-[9px] font-semibold text-[#171226]">
                        Tomorrow · 02:00 PM
                      </div>
                      <div className="text-[7.5px] text-[#574E6D]">
                        Standard Consultation
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-around border-t border-[#171226]/10 pt-1.5 font-mono text-[7.5px] font-semibold text-[#574E6D]">
                  <span className="text-[#7C3AED]">Book</span>
                  <span>Passes</span>
                  <span>Account</span>
                </div>
              </div>

              {/* SCREEN 2: Checkout & Instant Confirm */}
              <div className="flex h-full w-1/3 flex-col justify-between p-3">
                <div>
                  <div className="font-mono text-[7.5px] font-bold text-[#7C3AED]">
                    STEP 2 OF 2
                  </div>
                  <div className="mt-0.5 font-display text-[12.5px] font-bold text-[#171226]">
                    Confirm Pass
                  </div>
                  <div className="mt-2 rounded-[9px] border border-purple-200 bg-white p-2.5 shadow-xs">
                    <div className="text-[9.5px] font-bold text-[#171226]">
                      Today · 10:30 AM
                    </div>
                    <div className="mt-0.5 font-mono text-[7.5px] text-[#6D28D9]">
                      Instant QR check-in
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div
                    style={{
                      background:
                        "linear-gradient(90deg, #7C3AED 0%, #DB2777 100%)",
                    }}
                    className="flex h-7 w-full items-center justify-center rounded-[8px] text-[9px] font-bold text-white shadow-md"
                  >
                    Confirm Reservation
                  </div>
                  {onConfirmScreen && !reducedMotion && (
                    <span className="svc-touch-ripple pointer-events-none absolute top-1/2 left-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#7C3AED] bg-pink-400/25" />
                  )}
                </div>
              </div>

              {/* SCREEN 3: Completed Pass Card */}
              <div className="flex h-full w-1/3 flex-col items-center justify-center p-3 pt-7 text-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white shadow-md">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="mt-1.5 font-display text-[12.5px] font-bold text-[#171226]">
                  Pass Ready
                </div>
                <div className="mt-0.5 text-[8px] leading-snug text-[#574E6D]">
                  Added to mobile wallet and synced offline
                </div>
                {/* Tactile mini barcode strip */}
                <div className="mt-2 flex items-center gap-[2px] rounded bg-white px-2.5 py-1 shadow-xs">
                  {[2, 1, 3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
                    <span
                      key={i}
                      style={{ width: `${w * 2}px` }}
                      className="h-2.5 bg-[#171226]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-1.5 h-1 w-12 shrink-0 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   05. AI & BUSINESS AUTOMATION
   Personality: Warm Espresso-Obsidian Blueprint + Multi-Chromatic n8n Node Canvas
   Palette: Citrine Amber (#F59E0B), AI Violet (#A78BFA), Mint Execution (#10B981)
   Composition: Role-coded n8n nodes with top color bars, incoming JSON key preview,
   curved dual-layer bezier wires, traveling data packets, Zod schema guardrail node,
   and dual action nodes executing sequentially.
   ============================================================================ */
const AUTO_DURATIONS = [1350, 1450, 2000, 2250, 1450] as const;

function AiAutomationScene() {
  const { containerRef, stage, reducedMotion } = useSceneStage(
    AUTO_DURATIONS,
    550
  );

  const webhookActive = stage >= 0;
  const wire1Traveling = stage === 1;
  const aiProcessing = stage === 2;
  const actionsExecuted = stage >= 3;

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "#110F0C",
        backgroundImage:
          "radial-gradient(rgba(251, 191, 36, 0.20) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
      className="relative flex h-[286px] w-full items-center justify-center overflow-hidden p-2.5 sm:h-[324px] sm:p-5"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute top-4 left-8 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.20)_0%,transparent_70%)] blur-2xl" />
      <div className="pointer-events-none absolute right-6 bottom-4 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.20)_0%,transparent_70%)] blur-2xl" />

      <div className="relative flex h-full w-full max-w-[580px] flex-col overflow-hidden rounded-[11px] border border-amber-200/18 bg-[#171410]/92 p-2.5 text-white shadow-[0_26px_55px_-16px_rgba(0,0,0,0.92)] backdrop-blur-md sm:p-3.5">
        {/* Top Orchestration Status Bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-amber-100/10 pb-2">
          <div className="flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-mono text-[9px] font-semibold text-amber-50/90 sm:text-[10px]">
              inquiry-triage-agent.n8n
            </span>
          </div>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[7.5px] font-bold transition-colors duration-300 sm:text-[8.5px] ${
              actionsExecuted
                ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                : aiProcessing
                  ? "border-violet-400/40 bg-violet-500/20 text-violet-200"
                  : "border-amber-400/40 bg-amber-500/20 text-amber-200"
            }`}
          >
            {actionsExecuted
              ? "✓ 4/4 EXECUTED · 320ms"
              : aiProcessing
                ? "AI + SCHEMA GUARD"
                : "WEBHOOK TRIGGERED"}
          </span>
        </div>

        {/* Percentage-Aligned Multi-Chromatic n8n Node Graph */}
        <div className="relative mt-2 flex-1 w-full">
          <svg
            viewBox="0 0 380 200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Wire 1: Webhook (26% -> x=99, y=86) -> AI Agent (34.5% -> x=131, y=86) */}
            <path
              id="n8n-wire-1"
              d="M 99 86 C 112 86, 118 86, 131 86"
              fill="none"
              stroke={stage >= 1 ? "#F59E0B" : "rgba(255,255,255,0.16)"}
              strokeWidth="2.2"
            />
            {/* Sub-wire: AI Agent (49% -> x=186, y=122) <-> Docs + Guard (x=186, y=156) */}
            <path
              id="n8n-wire-mem"
              d="M 186 122 L 186 156"
              fill="none"
              stroke={
                aiProcessing || actionsExecuted
                  ? "#C4B5FD"
                  : "rgba(255,255,255,0.16)"
              }
              strokeWidth="1.8"
              strokeDasharray="3 3"
            />
            {/* Wire 2A: AI Agent (63.5% -> x=241, y=74) -> CRM Upsert (74% -> x=281, y=44) */}
            <path
              id="n8n-wire-2a"
              d="M 241 74 C 261 74, 261 44, 281 44"
              fill="none"
              stroke={actionsExecuted ? "#10B981" : "rgba(255,255,255,0.16)"}
              strokeWidth="2.2"
            />
            {/* Wire 2B: AI Agent (63.5% -> x=241, y=98) -> Notify (74% -> x=281, y=132) */}
            <path
              id="n8n-wire-2b"
              d="M 241 98 C 261 98, 261 132, 281 132"
              fill="none"
              stroke={actionsExecuted ? "#10B981" : "rgba(255,255,255,0.16)"}
              strokeWidth="2.2"
            />

            {!reducedMotion && (wire1Traveling || aiProcessing) && (
              <circle r="4" fill="#FDE68A">
                <animateMotion dur="0.85s" repeatCount="indefinite">
                  <mpath href="#n8n-wire-1" />
                </animateMotion>
              </circle>
            )}

            {!reducedMotion && aiProcessing && (
              <circle r="3.4" fill="#DDD6FE">
                <animateMotion dur="0.75s" repeatCount="indefinite">
                  <mpath href="#n8n-wire-mem" />
                </animateMotion>
              </circle>
            )}

            {!reducedMotion && actionsExecuted && (
              <>
                <circle r="3.8" fill="#6EE7B7">
                  <animateMotion dur="1.05s" repeatCount="indefinite">
                    <mpath href="#n8n-wire-2a" />
                  </animateMotion>
                </circle>
                <circle r="3.8" fill="#6EE7B7">
                  <animateMotion
                    dur="1.05s"
                    begin="0.22s"
                    repeatCount="indefinite"
                  >
                    <mpath href="#n8n-wire-2b" />
                  </animateMotion>
                </circle>
              </>
            )}
          </svg>

          {/* NODE 1: Amber Webhook Trigger (0.5% -> 26%) */}
          <div
            style={{ left: "0.5%", top: "26%" }}
            className={`absolute w-[25.5%] overflow-hidden rounded-[8px] border transition-all duration-300 ${
              webhookActive
                ? "border-amber-400/70 bg-[#211B12] shadow-[0_12px_28px_-8px_rgba(245,158,11,0.42)]"
                : "border-white/14 bg-[#1B1814]"
            }`}
          >
            <div className="h-1 w-full bg-amber-400" />
            <div className="p-1.5 sm:p-2">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-amber-500/25 text-amber-300 sm:h-5 sm:w-5">
                  <Webhook className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                </span>
                <span className="text-[8px] font-bold leading-none sm:text-[9.5px]">
                  Webhook
                </span>
              </div>
              <div className="mt-1 truncate font-mono text-[6.8px] text-amber-200/75 sm:text-[7.5px]">
                POST /lead
              </div>
            </div>
            <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-amber-400" />
          </div>

          {/* NODE 2: Violet/Amber AI Agent Hub (34.5% -> 63.5%) */}
          <div
            style={{ left: "34.5%", top: "20%" }}
            className={`absolute w-[29%] overflow-hidden rounded-[9px] border transition-all duration-300 ${
              aiProcessing
                ? "scale-[1.03] border-violet-300 bg-[#231B32] shadow-[0_16px_34px_-8px_rgba(167,139,250,0.6)]"
                : actionsExecuted
                  ? "border-violet-400/60 bg-[#1E1829]"
                  : "border-white/15 bg-[#1B181F]"
            }`}
          >
            <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-violet-400 to-emerald-400" />
            <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-amber-300" />
            <div className="p-1.5 sm:p-2.5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-violet-500/25 text-violet-200 sm:h-5 sm:w-5">
                    <Bot className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                  <span className="truncate text-[9px] font-bold sm:text-[10.5px]">
                    AI Agent
                  </span>
                </div>
                {aiProcessing && (
                  <Sparkles className="h-3 w-3 shrink-0 animate-pulse text-amber-300" />
                )}
              </div>
              <div className="mt-1 truncate font-mono text-[6.8px] text-violet-100/75 sm:text-[7.5px]">
                {aiProcessing
                  ? "Extracting scope"
                  : actionsExecuted
                    ? "Score 94 · Valid"
                    : "LLM + Tools"}
              </div>
            </div>
            <span className="absolute top-[38%] -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-emerald-400" />
            <span className="absolute top-[70%] -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-emerald-400" />
          </div>

          {/* SUB-NODE: Knowledge & Zod Schema Guard (33% -> 65%) */}
          <div
            style={{ left: "33%", top: "77%" }}
            className={`absolute flex w-[32%] items-center justify-center gap-1 rounded-[6px] border px-1 py-1 text-center transition-colors duration-300 sm:px-2 ${
              aiProcessing || actionsExecuted
                ? "border-violet-300/55 bg-violet-500/15 text-violet-100"
                : "border-white/12 bg-white/[0.03] text-white/60"
            }`}
          >
            <ShieldCheck className="hidden h-2.5 w-2.5 shrink-0 text-violet-300 sm:inline" />
            <span className="whitespace-nowrap font-mono text-[6.8px] font-semibold sm:text-[7.5px]">
              Docs + Zod Guard
            </span>
          </div>

          {/* NODE 3A: Emerald CRM Sync Action (74% -> 99.5%) */}
          <div
            style={{ left: "74%", top: "8%" }}
            className={`absolute w-[25.5%] overflow-hidden rounded-[8px] border transition-all duration-300 ${
              actionsExecuted
                ? "border-emerald-400/75 bg-[#11241D] shadow-[0_14px_28px_-8px_rgba(16,185,129,0.48)]"
                : "border-white/12 bg-[#181B1A] opacity-75"
            }`}
          >
            <div className="h-1 w-full bg-emerald-400" />
            <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-emerald-400" />
            <div className="p-1.5 sm:p-2">
              <div className="flex items-center justify-between gap-1">
                <div className="flex min-w-0 items-center gap-1">
                  <Database className="h-2.5 w-2.5 shrink-0 text-emerald-300 sm:h-3 sm:w-3" />
                  <span className="truncate text-[8.5px] font-bold sm:text-[9.5px]">
                    CRM Sync
                  </span>
                </div>
                {actionsExecuted && (
                  <Check className="h-2.5 w-2.5 shrink-0 text-emerald-300 sm:h-3 sm:w-3" />
                )}
              </div>
              <div className="mt-0.5 truncate font-mono text-[6.8px] text-emerald-100/70 sm:text-[7.5px]">
                {actionsExecuted ? "Lead upserted" : "PostgreSQL"}
              </div>
            </div>
          </div>

          {/* NODE 3B: Emerald Team Dispatch Action (74% -> 99.5%) */}
          <div
            style={{ left: "74%", top: "53%" }}
            className={`absolute w-[25.5%] overflow-hidden rounded-[8px] border transition-all duration-300 ${
              actionsExecuted
                ? "border-emerald-400/75 bg-[#11241D] shadow-[0_14px_28px_-8px_rgba(16,185,129,0.48)]"
                : "border-white/12 bg-[#181B1A] opacity-75"
            }`}
          >
            <div className="h-1 w-full bg-emerald-400" />
            <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full border border-white/50 bg-emerald-400" />
            <div className="p-1.5 sm:p-2">
              <div className="flex items-center justify-between gap-1">
                <div className="flex min-w-0 items-center gap-1">
                  <MessageSquare className="h-2.5 w-2.5 shrink-0 text-emerald-300 sm:h-3 sm:w-3" />
                  <span className="truncate text-[8.5px] font-bold sm:text-[9.5px]">
                    Notify
                  </span>
                </div>
                {actionsExecuted && (
                  <Check className="h-2.5 w-2.5 shrink-0 text-emerald-300 sm:h-3 sm:w-3" />
                )}
              </div>
              <div className="mt-0.5 truncate font-mono text-[6.8px] text-emerald-100/70 sm:text-[7.5px]">
                {actionsExecuted ? "Brief sent" : "Slack and email"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   06. AI VIDEO & CREATIVE PRODUCTION
   Personality: Anamorphic Cinema Director Monitor & NLE Colorist Suite
   Palette: Cinema Crimson-Rose (#E11D48 / #FB7185), Warm Tungsten Gold (#F59E0B), Cinema Black (#0B070A)
   Composition: ARRI-inspired 2.39:1 director monitor developing a sculptural 3D-lit
   product monolith from raw wireframe -> warm tungsten key light -> camera dolly push-in &
   ACES color grade flare -> 4K commercial master, paired with a 3-track NLE timeline below!
   ============================================================================ */
const VIDEO_DURATIONS = [1650, 1850, 2000, 2300, 1350] as const;

function AiVideoProductionScene({ featured = false }: { featured?: boolean }) {
  const { containerRef, stage } = useSceneStage(VIDEO_DURATIONS, 700);

  const lit = stage >= 1;
  const gradedAndPushed = stage >= 2;
  const finalMaster = stage >= 3;

  const playheadPct =
    stage === 0 ? "18%" : stage === 1 ? "46%" : stage === 2 ? "76%" : "96%";

  return (
    <div
      ref={containerRef}
      style={{
        background:
          "linear-gradient(145deg, #16090E 0%, #241019 50%, #0C070A 100%)",
      }}
      className={`relative flex w-full items-center justify-center overflow-hidden p-3.5 sm:p-6 ${
        featured
          ? "h-[296px] sm:h-[346px] lg:h-full lg:min-h-[410px]"
          : "h-[286px] sm:h-[324px]"
      }`}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -top-12 right-8 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22)_0%,rgba(225,29,72,0.16)_52%,transparent_75%)] blur-2xl" />

      <div className="relative flex h-full max-h-[306px] w-full max-w-[560px] flex-col overflow-hidden rounded-[11px] border border-rose-300/22 bg-[#0B080C] text-white shadow-[0_28px_60px_-16px_rgba(0,0,0,0.94)]">
        {/* Director Monitor Top Telemetry */}
        <div className="flex h-7 shrink-0 items-center justify-between border-b border-white/10 bg-[#140E13] px-3 font-mono text-[8px] sm:text-[8.5px]">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                finalMaster
                  ? "bg-emerald-400"
                  : "animate-pulse bg-rose-500"
              }`}
            />
            <span className="font-bold text-rose-50">
              {stage === 0
                ? "01 · SCENE BLOCKING"
                : stage === 1
                  ? "02 · TUNGSTEN KEY LIGHT"
                  : stage === 2
                    ? "03 · DOLLY & ACES LUT"
                    : "04 · 4K COMMERCIAL MASTER"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded bg-white/[0.07] px-1.5 py-0.5 text-amber-200 sm:inline">
              2.39:1
            </span>
            <span className="text-rose-200/85">24.00 FPS</span>
          </div>
        </div>

        {/* Anamorphic Cinema Frame */}
        <div className="relative flex-1 overflow-hidden bg-[#080609]">
          {/* Camera Dolly Push-In & Subtle Pan Wrapper */}
          <div
            className={`relative h-full w-full transition-transform duration-[1700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              finalMaster
                ? "scale-[1.10] -translate-y-0.5"
                : gradedAndPushed
                  ? "scale-[1.05]"
                  : "scale-100"
            }`}
          >
            {/* Crimson & Tungsten Atmospheric Studio Cyclorama */}
            <div
              className={`absolute inset-0 transition-opacity duration-1000 ${
                lit ? "opacity-100" : "opacity-20"
              }`}
              style={{
                background:
                  "radial-gradient(ellipse 68% 58% at 60% 42%, rgba(225,29,72,0.34), rgba(245,158,11,0.18) 48%, transparent 78%)",
              }}
            />

            {/* Sweeping Volumetric Tungsten Key-Light Cone */}
            <div
              className={`absolute inset-0 transition-all duration-1000 ${
                gradedAndPushed
                  ? "translate-x-2 opacity-100"
                  : lit
                    ? "-translate-x-4 opacity-75"
                    : "-translate-x-10 opacity-0"
              }`}
              style={{
                background:
                  "conic-gradient(from 208deg at 72% 10%, transparent 0deg, rgba(251,191,36,0.28) 22deg, rgba(251,113,133,0.18) 42deg, transparent 66deg)",
              }}
            />

            {/* Warm Optical Bokeh Accents in Graded Shot */}
            <div
              className={`pointer-events-none absolute top-[22%] left-[18%] h-10 w-10 rounded-full bg-amber-300/20 blur-md transition-opacity duration-700 ${
                gradedAndPushed ? "opacity-100" : "opacity-0"
              }`}
            />
            <div
              className={`pointer-events-none absolute right-[16%] bottom-[28%] h-12 w-12 rounded-full bg-rose-400/20 blur-md transition-opacity duration-700 ${
                gradedAndPushed ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Horizontal Anamorphic Flare Streak */}
            <div
              className={`absolute inset-x-4 top-[49%] h-[2px] bg-gradient-to-r from-transparent via-amber-200/85 to-transparent blur-[0.4px] transition-opacity duration-700 ${
                gradedAndPushed ? "opacity-95" : "opacity-0"
              }`}
            />

            {/* Reflective Studio Horizon & Floor Plane */}
            <div
              className={`absolute inset-x-0 bottom-0 h-[36%] border-t transition-colors duration-700 ${
                lit
                  ? "border-amber-200/25 bg-gradient-to-b from-rose-950/45 via-[#130B10] to-[#070508]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
            />

            {/* Sculpted 3D Architectural Product Monolith Subject */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center gap-3">
                {/* 3D Sculptural Hero Object (Faceted Monolith + Rim Highlight) */}
                <div
                  className={`relative flex h-[92px] w-[190px] items-center justify-between overflow-hidden rounded-[11px] border px-3.5 transition-all duration-1000 sm:h-[104px] sm:w-[226px] ${
                    gradedAndPushed
                      ? "border-amber-200/55 bg-gradient-to-br from-[#2B1521]/95 via-[#190E16]/95 to-[#0D090D]/95 shadow-[0_22px_50px_-10px_rgba(225,29,72,0.58)]"
                      : lit
                        ? "border-rose-300/35 bg-[#1B1117]/90 shadow-lg"
                        : "border-dashed border-white/25 bg-white/[0.03]"
                  }`}
                >
                  {/* Top tungsten specular rim */}
                  <div
                    className={`pointer-events-none absolute inset-x-3 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-amber-200/90 to-transparent transition-opacity duration-700 ${
                      lit ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Sculpted Geometric Emblem */}
                  <div
                    className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-700 ${
                      gradedAndPushed
                        ? "border-amber-300/60 bg-gradient-to-br from-amber-400/30 via-rose-500/30 to-obsidian shadow-inner"
                        : "border-white/15 bg-white/[0.04]"
                    }`}
                  >
                    <Film
                      className={`h-5 w-5 transition-colors duration-700 ${
                        gradedAndPushed ? "text-amber-200" : "text-white/45"
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1 pl-3 text-left">
                    <span
                      className={`block font-mono text-[7.5px] font-semibold tracking-[0.2em] uppercase transition-colors duration-700 ${
                        gradedAndPushed ? "text-amber-300" : "text-white/45"
                      }`}
                    >
                      {stage === 0 ? "RAW WIREFRAME" : "BRAND SPOT · 01"}
                    </span>
                    <span
                      className={`mt-0.5 block font-display text-[13.5px] font-bold leading-tight tracking-tight transition-colors duration-700 sm:text-[15.5px] ${
                        gradedAndPushed ? "text-white" : "text-white/55"
                      }`}
                    >
                      Aura Campaign
                    </span>
                    <span className="mt-1 block font-mono text-[7px] text-rose-200/75">
                      {gradedAndPushed
                        ? "16:9 · 9:16 · 1:1 Mastered"
                        : "Camera path locked"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ARRI Viewfinder Safe-Zone Brackets */}
          <div
            className={`pointer-events-none absolute inset-3 transition-opacity duration-700 ${
              finalMaster ? "opacity-20" : "opacity-75"
            }`}
          >
            <span className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-amber-300/80" />
            <span className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-amber-300/80" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-amber-300/80" />
            <span className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-amber-300/80" />
          </div>

          {/* Color Grade Status Pill */}
          <div className="absolute top-2.5 right-3 rounded border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[7.5px] font-bold backdrop-blur-sm">
            {finalMaster ? (
              <span className="text-emerald-300">● 4K EXPORT READY</span>
            ) : gradedAndPushed ? (
              <span className="text-amber-300">ACEScct LUT · ON</span>
            ) : (
              <span className="text-white/60">LOG · UNGRADED</span>
            )}
          </div>
        </div>

        {/* Multi-Track NLE Timeline & Colorist Dock */}
        <div className="relative shrink-0 border-t border-white/10 bg-[#120D12] px-3 py-2 font-mono text-[7.5px]">
          <div className="relative space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-7 text-white/45">V1</span>
              <div className="h-2 flex-1 overflow-hidden rounded-[2px] bg-white/[0.06]">
                <div className="h-full w-[88%] rounded-[2px] bg-rose-500/55" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-7 text-amber-300/80">LUT</span>
              <div className="h-2 flex-1 overflow-hidden rounded-[2px] bg-white/[0.06]">
                <div
                  className={`h-full rounded-[2px] bg-gradient-to-r from-amber-400/80 to-rose-400/80 transition-all duration-700 ${
                    gradedAndPushed ? "w-[82%]" : "w-[28%] opacity-40"
                  }`}
                />
              </div>
            </div>

            {/* Sweeping NLE Playhead */}
            <div
              style={{ left: playheadPct }}
              className="pointer-events-none absolute -top-1 bottom-0 w-[1.5px] bg-white shadow-[0_0_8px_#fff] transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServiceCardScene({
  slug,
  featured = false,
}: {
  slug: string;
  featured?: boolean;
}) {
  switch (slug) {
    case "website-development":
      return <WebsiteDevelopmentScene featured={featured} />;
    case "web-application-development":
      return <WebApplicationScene />;
    case "desktop-application-development":
      return <DesktopApplicationScene />;
    case "mobile-app-development":
      return <MobileApplicationScene />;
    case "ai-business-automation":
      return <AiAutomationScene />;
    case "ai-video-creative-production":
    default:
      return <AiVideoProductionScene featured={featured} />;
  }
}
