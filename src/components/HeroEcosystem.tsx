"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Globe,
  LayoutGrid,
  Monitor,
  Play,
  Settings,
  Smartphone,
} from "lucide-react";
import { BrandMark } from "./BrandMark";

interface ServicePanelSpec {
  slug: string;
  label: string;
  caption: string;
  borderColor: string;
  hoverBorderColor: string;
  glowColor: string;
  orbitColor: string;
  badgeBg: string;
  desktopPos: string;
  desktopTransform: string;
  floatClass: string;
  enterClass: string;
  connectorPath: string;
  connectorId: string;
}

const PANELS: ServicePanelSpec[] = [
  {
    slug: "website-development",
    label: "Websites",
    caption: "Stunning and fast",
    borderColor: "rgba(249, 115, 22, 0.24)",
    hoverBorderColor: "#EA580C",
    glowColor: "rgba(249, 115, 22, 0.18)",
    orbitColor: "#EA580C",
    badgeBg: "linear-gradient(135deg, #FB923C 0%, #EA580C 100%)",
    desktopPos: "left-[14%] top-[4%]",
    desktopTransform: "perspective(1100px) rotateY(15deg) rotateX(5deg) rotateZ(-1deg)",
    floatClass: "orbit-float-a",
    enterClass: "hero-panel-enter-0",
    connectorPath: "M 340 248 Q 275 182 224 128",
    connectorId: "eco-conn-web",
  },
  {
    slug: "web-application-development",
    label: "Web Applications",
    caption: "Smart and scalable",
    borderColor: "rgba(36, 71, 249, 0.22)",
    hoverBorderColor: "#2447F9",
    glowColor: "rgba(36, 71, 249, 0.18)",
    orbitColor: "#2447F9",
    badgeBg: "linear-gradient(135deg, #3B82F6 0%, #2447F9 100%)",
    desktopPos: "right-[7%] top-[1%]",
    desktopTransform: "perspective(1100px) rotateY(-16deg) rotateX(5deg) rotateZ(1deg)",
    floatClass: "orbit-float-b",
    enterClass: "hero-panel-enter-1",
    connectorPath: "M 432 248 Q 520 185 588 124",
    connectorId: "eco-conn-webapp",
  },
  {
    slug: "ai-business-automation",
    label: "AI and Automation",
    caption: "Work smarter",
    borderColor: "rgba(217, 119, 6, 0.24)",
    hoverBorderColor: "#D97706",
    glowColor: "rgba(245, 158, 11, 0.18)",
    orbitColor: "#D97706",
    badgeBg: "linear-gradient(135deg, #FBBF24 0%, #D97706 100%)",
    desktopPos: "left-[2%] top-[33%]",
    desktopTransform: "perspective(1100px) rotateY(18deg) rotateX(3deg) rotateZ(-1.5deg)",
    floatClass: "orbit-float-c",
    enterClass: "hero-panel-enter-2",
    connectorPath: "M 326 276 Q 260 272 204 268",
    connectorId: "eco-conn-auto",
  },
  {
    slug: "desktop-application-development",
    label: "Desktop Software",
    caption: "Powerful and reliable",
    borderColor: "rgba(16, 185, 129, 0.24)",
    hoverBorderColor: "#059669",
    glowColor: "rgba(16, 185, 129, 0.18)",
    orbitColor: "#059669",
    badgeBg: "linear-gradient(135deg, #34D399 0%, #059669 100%)",
    desktopPos: "right-[0%] top-[33%]",
    desktopTransform: "perspective(1100px) rotateY(-18deg) rotateX(3deg) rotateZ(1.5deg)",
    floatClass: "orbit-float-a",
    enterClass: "hero-panel-enter-3",
    connectorPath: "M 444 276 Q 528 272 600 268",
    connectorId: "eco-conn-desktop",
  },
  {
    slug: "mobile-app-development",
    label: "Mobile Applications",
    caption: "Crisp and intuitive",
    borderColor: "rgba(139, 92, 246, 0.24)",
    hoverBorderColor: "#7C3AED",
    glowColor: "rgba(139, 92, 246, 0.18)",
    orbitColor: "#7C3AED",
    badgeBg: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
    desktopPos: "left-[10%] bottom-[3%]",
    desktopTransform: "perspective(1100px) rotateY(14deg) rotateX(-5deg) rotateZ(1deg)",
    floatClass: "orbit-float-b",
    enterClass: "hero-panel-enter-4",
    connectorPath: "M 340 318 Q 272 372 224 416",
    connectorId: "eco-conn-mobile",
  },
  {
    slug: "ai-video-creative-production",
    label: "AI Video Production",
    caption: "Create without limits",
    borderColor: "rgba(244, 63, 94, 0.24)",
    hoverBorderColor: "#E11D48",
    glowColor: "rgba(244, 63, 94, 0.18)",
    orbitColor: "#E11D48",
    badgeBg: "linear-gradient(135deg, #FB7185 0%, #E11D48 100%)",
    desktopPos: "right-[5%] bottom-[3%]",
    desktopTransform: "perspective(1100px) rotateY(-15deg) rotateX(-5deg) rotateZ(-1deg)",
    floatClass: "orbit-float-c",
    enterClass: "hero-panel-enter-5",
    connectorPath: "M 432 318 Q 520 374 584 418",
    connectorId: "eco-conn-video",
  },
];

/* --------------------------------------------------------------------------
   Living Internal Demonstration Hook (pauses under prefers-reduced-motion)
   -------------------------------------------------------------------------- */
function useCycleTick(totalSteps: number, intervalMs: number, reducedMotion: boolean) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % totalSteps);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [totalSteps, intervalMs, reducedMotion]);

  return reducedMotion ? totalSteps - 1 : step;
}

/* --------------------------------------------------------------------------
   01. WEBSITE DEVELOPMENT — Progressive Assembly + Responsive Toggle
   -------------------------------------------------------------------------- */
function WebsiteVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const step = useCycleTick(4, active ? 900 : 1450, reducedMotion);
  const navIn = step >= 0;
  const heroIn = step >= 1;
  const copyIn = step >= 2;
  const mobilePreview = step === 3;

  return (
    <div className="relative flex h-[78px] w-full flex-col overflow-hidden rounded-[9px] border border-orange-200/80 bg-gradient-to-b from-[#FFFBF7] to-[#FFF2E6] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[88px]">
      <div className="flex h-3.5 shrink-0 items-center justify-between border-b border-orange-200/60 bg-[#FDEEE0] px-2">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span
          className={`rounded px-1 font-mono text-[6.5px] font-bold transition-colors duration-300 ${
            mobilePreview
              ? "bg-[#EA580C] text-white"
              : "bg-orange-950/10 text-[#9A3412]"
          }`}
        >
          {mobilePreview ? "MOBILE" : "DESKTOP"}
        </span>
      </div>

      {/* Assembling Page Layout */}
      <div className="flex flex-1 items-center justify-center p-1.5">
        <div
          className={`grid h-full items-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobilePreview
              ? "w-[58%] grid-cols-1 rounded-[5px] border border-orange-300/80 bg-[#FAF8F4] p-1 shadow-sm"
              : "w-full grid-cols-12"
          }`}
        >
          {/* Mini Hero Image */}
          <div
            className={`relative overflow-hidden rounded-[4px] bg-gradient-to-b from-[#DBEAFE] via-[#93C5FD] to-[#475569] transition-all duration-500 ${
              mobilePreview ? "h-6 w-full" : "col-span-7 h-full"
            } ${heroIn ? "translate-y-0 opacity-100" : "translate-y-2 opacity-20"}`}
          >
            <svg viewBox="0 0 120 60" className="h-full w-full" preserveAspectRatio="xMidYMax slice">
              <rect x="0" y="42" width="120" height="18" fill="#1E293B" fillOpacity="0.28" />
              <rect x="16" y="24" width="54" height="24" fill="#F8FAFC" />
              <rect x="12" y="20" width="62" height="5" fill="#1E293B" />
              <rect x="52" y="14" width="44" height="34" fill="#E2E8F0" />
              <rect x="49" y="12" width="50" height="4" fill="#0F172A" />
              <rect x="24" y="30" width="22" height="12" fill="#38BDF8" fillOpacity="0.7" />
              <rect x="60" y="22" width="26" height="14" fill="#FDE68A" fillOpacity="0.65" />
            </svg>
          </div>

          {/* Mini Nav + Content + CTA */}
          <div
            className={`flex flex-col justify-center gap-1 transition-all duration-500 ${
              mobilePreview ? "w-full" : "col-span-5"
            }`}
          >
            <span
              className={`h-1.5 w-full rounded-[2px] bg-[#1E293B] transition-all duration-300 ${
                navIn ? "opacity-100" : "opacity-15"
              }`}
            />
            <span
              className={`h-1.5 w-4/5 rounded-[2px] bg-slate-400 transition-all duration-400 ${
                copyIn ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-20"
              }`}
            />
            <span
              className={`h-1 w-3/5 rounded-[2px] bg-slate-300 transition-all duration-400 ${
                copyIn ? "opacity-100" : "opacity-15"
              }`}
            />
            <span
              className={`mt-0.5 flex h-2.5 items-center justify-center rounded-[3px] bg-[#EA580C] text-[6px] font-bold text-white transition-all duration-300 ${
                copyIn ? "w-4/5 scale-100 opacity-100" : "w-1/2 scale-90 opacity-30"
              }`}
            >
              {mobilePreview ? "Live ✓" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   02. WEB APPLICATIONS — Self-Drawing Chart + Live Updating Data Panel
   -------------------------------------------------------------------------- */
function WebAppVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const step = useCycleTick(3, active ? 1050 : 1750, reducedMotion);
  const isPeak = step >= 1;
  const donutDash = step === 0 ? "32 50" : step === 1 ? "56 26" : "46 36";

  return (
    <div className="relative flex h-[78px] w-full flex-col justify-between overflow-hidden rounded-[9px] border border-sky-200/90 bg-gradient-to-br from-[#F6FAFF] via-[#EBF4FF] to-[#DFEEFF] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[88px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
              isPeak ? "bg-emerald-500" : "bg-[#2447F9]"
            }`}
          />
          <span className="font-mono text-[7px] font-semibold text-[#1E40AF]">
            {step === 0 ? "SYNCING" : step === 1 ? "LIVE · API" : "UPDATED"}
          </span>
        </div>
        <span
          className={`rounded px-1.5 py-[1px] font-mono text-[6.5px] font-bold transition-colors duration-300 ${
            isPeak ? "bg-[#2447F9]/15 text-[#1D4ED8]" : "bg-slate-900/8 text-[#363D4E]"
          }`}
        >
          {step === 0 ? "7D" : "30D"}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center gap-2 pt-1">
        <svg viewBox="0 0 110 44" className="col-span-8 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="heroMiniLineFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#2447F9" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M 2 38 L 16 30 L 30 34 L 44 20 L 58 26 L 74 12 L 90 16 L 106 4 L 106 42 L 2 42 Z"
            fill="url(#heroMiniLineFill)"
          />
          <path
            d="M 2 38 L 16 30 L 30 34 L 44 20 L 58 26 L 74 12 L 90 16 L 106 4"
            fill="none"
            stroke="#2447F9"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={100}
            className={reducedMotion ? "" : "hero-chart-draw"}
          />
          <circle
            cx={step === 0 ? 44 : step === 1 ? 74 : 106}
            cy={step === 0 ? 20 : step === 1 ? 12 : 4}
            r="3"
            fill="#FFFFFF"
            stroke="#2447F9"
            strokeWidth="1.8"
            className="transition-all duration-500"
          />
        </svg>

        <svg viewBox="0 0 40 40" className="col-span-4 h-10 w-10 justify-self-center">
          <circle cx="20" cy="20" r="13" fill="none" stroke="rgba(36,71,249,0.12)" strokeWidth="6" />
          <circle
            cx="20"
            cy="20"
            r="13"
            fill="none"
            stroke="#2447F9"
            strokeWidth="6"
            strokeDasharray={donutDash}
            strokeLinecap="round"
            transform="rotate(-90 20 20)"
            className="transition-all duration-700"
          />
          <circle
            cx="20"
            cy="20"
            r="13"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="6"
            strokeDasharray="16 66"
            strokeDashoffset="-58"
            transform="rotate(-90 20 20)"
          />
        </svg>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   03. AI & AUTOMATION — Expressive 4-Stage Sequential Pipeline
       Webhook triggered -> AI Agent processing -> CRM updated -> Notification sent
   -------------------------------------------------------------------------- */
function AutomationVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  // 0: Webhook triggered, 1: AI processing, 2: CRM updated, 3: Notify sent, 4: Resting
  const step = useCycleTick(5, active ? 780 : 1120, reducedMotion);

  const stages = [
    { key: "HOOK", sub: "Webhook", color: "#D97706", bg: "#FFF7ED", text: "#92400E", activeAt: 0 },
    { key: "AI", sub: "Agent", color: "#2447F9", bg: "#EFF6FF", text: "#1E40AF", activeAt: 1 },
    { key: "CRM", sub: "Updated", color: "#059669", bg: "#ECFDF5", text: "#065F46", activeAt: 2 },
    { key: "MSG", sub: "Sent", color: "#0284C7", bg: "#F0F9FF", text: "#075985", activeAt: 3 },
  ];

  const statusText =
    step === 0
      ? "WEBHOOK TRIGGERED"
      : step === 1
        ? "AI PROCESSING"
        : step === 2
          ? "CRM UPDATED"
          : step === 3
            ? "NOTIFICATION SENT"
            : "WORKFLOW READY";

  const statusColor =
    step === 0
      ? "bg-amber-200/75 text-amber-900"
      : step === 1
        ? "bg-blue-100 text-blue-800"
        : step === 2
          ? "bg-emerald-100 text-emerald-800"
          : step === 3
            ? "bg-sky-100 text-sky-800"
            : "bg-amber-950/8 text-[#363D4E]";

  return (
    <div className="relative flex h-[78px] w-full flex-col justify-between overflow-hidden rounded-[9px] border border-amber-200/90 bg-gradient-to-br from-[#FFFDF4] via-[#FEF9E7] to-[#FEF3C7] p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[88px]">
      <div className="flex items-center justify-between gap-1">
        <span className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[6.5px] font-bold transition-colors duration-300 ${statusColor}`}>
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
            style={{
              backgroundColor:
                step < 4 ? stages[step].color : "rgba(54,61,78,0.45)",
            }}
          />
          {statusText}
        </span>
      </div>

      {/* Connected 4-Node Sequence + Traveling Light Pulse */}
      <div className="relative flex items-center justify-between px-0.5 py-1">
        {/* Base connection wire */}
        <div
          className="pointer-events-none absolute inset-x-3 top-1/2 h-[2px] -translate-y-1/2 bg-amber-900/12"
          aria-hidden="true"
        />
        {/* Illuminated active wire progress */}
        <div
          className="pointer-events-none absolute top-1/2 left-3 h-[2px] -translate-y-1/2 bg-gradient-to-r from-amber-500 via-[#2447F9] to-emerald-500 transition-all duration-500"
          style={{
            width:
              step === 0
                ? "10%"
                : step === 1
                  ? "36%"
                  : step === 2
                    ? "64%"
                    : step === 3
                      ? "88%"
                      : "0%",
          }}
          aria-hidden="true"
        />

        {stages.map((node, idx) => {
          const isCurrent = step === idx;
          const isDone = step < 4 && idx < step;

          return (
            <div key={node.key} className="relative z-10 flex flex-col items-center">
              <span
                style={{
                  backgroundColor: isCurrent ? node.color : node.bg,
                  color: isCurrent ? "#FFFFFF" : node.text,
                  borderColor: isCurrent
                    ? node.color
                    : isDone
                      ? node.color
                      : `${node.color}45`,
                  boxShadow: isCurrent ? `0 4px 12px ${node.color}45` : "0 1px 2px rgba(12,18,32,0.06)",
                }}
                className={`flex h-6 w-8 items-center justify-center rounded-[5px] border font-mono text-[6.5px] font-bold transition-all duration-300 ${
                  isCurrent ? "scale-110" : "scale-100"
                }`}
              >
                {isDone ? <Check className="h-3 w-3" /> : node.key}
              </span>
              <span
                className={`mt-0.5 font-mono text-[6px] transition-colors duration-300 ${
                  isCurrent ? "font-bold text-[#0C1220]" : "text-[#363D4E]/75"
                }`}
              >
                {node.sub}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   04. DESKTOP SOFTWARE — Live Operation Progress + Completed State
   -------------------------------------------------------------------------- */
function DesktopVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const step = useCycleTick(4, active ? 950 : 1450, reducedMotion);
  const pct = step === 0 ? "18%" : step === 1 ? "56%" : step === 2 ? "86%" : "100%";
  const done = step === 3;

  return (
    <div className="relative flex h-[78px] w-full flex-col overflow-hidden rounded-[9px] border border-emerald-200/90 bg-gradient-to-br from-[#F4FDF9] via-[#ECFDF5] to-[#DCFCE7] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[88px]">
      <div className="flex h-3.5 shrink-0 items-center justify-between border-b border-emerald-200/70 bg-[#E3F9EE] px-2">
        <div className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[6.5px] font-bold text-emerald-800">
          {done ? "COMPLETE ✓" : "PROCESSING"}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-12 items-center">
        <div className="col-span-4 h-full space-y-1.5 border-r border-emerald-200/60 bg-white/60 p-2">
          <span className="block h-1.5 w-full rounded-full bg-emerald-500/70" />
          <span className="block h-1.5 w-4/5 rounded-full bg-slate-400/50" />
          <span className="block h-1.5 w-3/5 rounded-full bg-slate-300/60" />
        </div>

        <div className="col-span-8 flex flex-col justify-center gap-1.5 px-2.5">
          <div className="flex items-center justify-between">
            <svg viewBox="0 0 64 48" className={`h-7 w-9 transition-transform duration-500 ${done ? "scale-105" : "scale-100"}`}>
              <path d="M4 10C4 7.8 5.8 6 8 6H23L28 12H56C58.2 12 60 13.8 60 16V40C60 42.2 58.2 44 56 44H8C5.8 44 4 42.2 4 40V10Z" fill={done ? "#059669" : "#2447F9"} />
              <path d="M4 18H60V40C60 42.2 58.2 44 56 44H8C5.8 44 4 42.2 4 40V18Z" fill={done ? "#34D399" : "#60A5FA"} />
            </svg>
            <span className="font-mono text-[7px] font-bold text-[#0C1220]">{pct}</span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-emerald-950/10">
            <div
              style={{ width: pct }}
              className={`h-full rounded-full transition-all duration-700 ${
                done ? "bg-emerald-500" : "bg-[#2447F9]"
              }`}
            />
          </div>
          <span className="font-mono text-[6px] font-medium text-emerald-800/85">
            {done ? "Export bundle ready" : "Local encrypted sync"}
          </span>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   05. MOBILE APPLICATIONS — 2-Screen Transition + Touch Interaction
   -------------------------------------------------------------------------- */
function MobileVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const step = useCycleTick(3, active ? 1100 : 1650, reducedMotion);
  const tapping = step === 1;
  const screenTwo = step === 2;

  return (
    <div className="relative flex h-[78px] w-full items-center justify-center overflow-hidden rounded-[9px] border border-violet-200/90 bg-gradient-to-br from-[#FAF7FF] via-[#F3EEFF] to-[#EAE1FF] px-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] sm:h-[88px]">
      {/* Realistic Smartphone Frame with Sliding 2-Screen Viewport */}
      <div className="relative flex h-[68px] w-[44px] shrink-0 flex-col overflow-hidden rounded-[9px] border-[2px] border-[#1E293B] bg-white shadow-[0_8px_18px_rgba(124,58,237,0.18)] sm:h-[76px] sm:w-[48px]">
        <div className="mx-auto mt-1 h-1 w-4 shrink-0 rounded-full bg-slate-800/70" />

        <div className="relative mt-1 flex-1 overflow-hidden">
          <div
            className={`flex h-full w-[200%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              screenTwo ? "-translate-x-1/2" : "translate-x-0"
            }`}
          >
            {/* Screen 1 */}
            <div className="relative flex h-full w-1/2 flex-col justify-end bg-gradient-to-b from-[#93C5FD] via-[#C4B5FD] to-[#FBCFE8] p-1">
              <span className="h-1.5 w-full rounded-[2px] bg-white/90" />
              <span className="mt-1 h-2.5 w-full rounded-[2px] bg-[#7C3AED]" />
              {tapping && !reducedMotion && (
                <span className="hero-touch-pulse pointer-events-none absolute right-2 bottom-2 h-4 w-4 rounded-full border border-white bg-white/65" />
              )}
            </div>

            {/* Screen 2: Confirmed */}
            <div className="flex h-full w-1/2 flex-col items-center justify-center bg-[#F5F3FF] p-1 text-[#0C1220]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500">
                <Check className="h-3 w-3 text-white" />
              </span>
              <span className="mt-1 font-mono text-[5.5px] font-bold text-violet-700">
                DONE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Companion Label */}
      <div className="ml-2.5 flex min-w-0 flex-col gap-1">
        <span className="font-mono text-[6.5px] font-bold text-violet-700">
          {screenTwo ? "PASS SYNCED" : tapping ? "TAP GESTURE" : "SCREEN 01"}
        </span>
        <span className="h-1.5 w-12 rounded-full bg-[#0C1220]/65" />
        <span className="h-1.5 w-9 rounded-full bg-violet-400/55" />
        <span
          className={`mt-0.5 rounded-[4px] px-1.5 py-0.5 font-mono text-[6px] font-bold text-white transition-colors duration-300 ${
            screenTwo ? "bg-emerald-600" : "bg-violet-600"
          }`}
        >
          {screenTwo ? "Confirmed ✓" : "Book Now"}
        </span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   06. AI VIDEO PRODUCTION — Moving Playhead + Scene Transition + LUT Grade
   -------------------------------------------------------------------------- */
function VideoVisual({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const step = useCycleTick(3, active ? 1150 : 1750, reducedMotion);
  const graded = step >= 1;
  const shotTwo = step === 2;

  return (
    <div
      className={`relative flex h-[78px] w-full flex-col justify-between overflow-hidden rounded-[9px] border border-rose-200/90 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-700 sm:h-[88px] ${
        graded
          ? "bg-gradient-to-br from-[#FFF5F6] via-[#FFE7EB] to-[#FDDDE3]"
          : "bg-gradient-to-br from-[#FAF7F8] via-[#F4EFF1] to-[#ECE5E8]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 font-mono text-[6.5px] font-bold text-[#881337]">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
          {shotTwo ? "SHOT 02" : "SHOT 01"}
        </span>
        <span
          className={`rounded px-1.5 py-[1px] font-mono text-[6px] font-bold transition-colors duration-500 ${
            graded ? "bg-rose-500/15 text-rose-700" : "bg-slate-900/8 text-[#363D4E]"
          }`}
        >
          {graded ? "LUT GRADED" : "LOG RAW"}
        </span>
      </div>

      {/* Center Clapperboard / Scene Transition */}
      <div className="flex items-center justify-center">
        <svg
          viewBox="0 0 84 52"
          className={`h-9 w-14 drop-shadow-[0_4px_10px_rgba(225,29,72,0.16)] transition-transform duration-500 ${
            shotTwo ? "scale-105" : "scale-100"
          }`}
        >
          <g transform={shotTwo ? "rotate(-4 10 18)" : "rotate(-12 10 18)"}>
            <rect x="10" y="4" width="60" height="10" rx="2" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M18 4L12 14H20L26 4H18ZM34 4L28 14H36L42 4H34ZM50 4L44 14H52L58 4H50Z" fill="#FFF5F6" />
          </g>
          <rect
            x="12"
            y="17"
            width="60"
            height="31"
            rx="4"
            fill={graded ? "#FFFFFF" : "#F8FAFC"}
            stroke={graded ? "rgba(225,29,72,0.45)" : "rgba(15,23,42,0.22)"}
            strokeWidth="1.3"
          />
          <polygon points="37,25 37,40 50,32.5" fill={graded ? "#E11D48" : "#475569"} />
        </svg>
      </div>

      {/* Mini NLE Timeline + Moving Playhead */}
      <div className="relative h-2 w-full overflow-hidden rounded-[2px] bg-rose-950/10">
        <div
          className={`h-full w-3/4 rounded-[2px] transition-colors duration-500 ${
            graded
              ? "bg-gradient-to-r from-rose-500 via-amber-400 to-rose-400"
              : "bg-slate-400/50"
          }`}
        />
        <span
          className={`absolute top-0 bottom-0 w-[2px] bg-[#0C1220] shadow-[0_0_6px_rgba(12,18,32,0.45)] ${
            reducedMotion ? "left-1/2" : "hero-video-playhead"
          }`}
        />
      </div>
    </div>
  );
}

function PanelVisual({
  slug,
  active,
  reducedMotion,
}: {
  slug: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  switch (slug) {
    case "website-development":
      return <WebsiteVisual active={active} reducedMotion={reducedMotion} />;
    case "web-application-development":
      return <WebAppVisual active={active} reducedMotion={reducedMotion} />;
    case "ai-business-automation":
      return <AutomationVisual active={active} reducedMotion={reducedMotion} />;
    case "desktop-application-development":
      return <DesktopVisual active={active} reducedMotion={reducedMotion} />;
    case "mobile-app-development":
      return <MobileVisual active={active} reducedMotion={reducedMotion} />;
    case "ai-video-creative-production":
    default:
      return <VideoVisual active={active} reducedMotion={reducedMotion} />;
  }
}

function PanelIcon({ slug }: { slug: string }) {
  switch (slug) {
    case "website-development":
      return <Globe className="h-4 w-4 text-white" aria-hidden="true" />;
    case "web-application-development":
      return <LayoutGrid className="h-4 w-4 text-white" aria-hidden="true" />;
    case "ai-business-automation":
      return <Settings className="h-4 w-4 text-white" aria-hidden="true" />;
    case "desktop-application-development":
      return <Monitor className="h-4 w-4 text-white" aria-hidden="true" />;
    case "mobile-app-development":
      return <Smartphone className="h-4 w-4 text-white" aria-hidden="true" />;
    case "ai-video-creative-production":
    default:
      return <Play className="h-4 w-4 fill-white text-white" aria-hidden="true" />;
  }
}

/* --------------------------------------------------------------------------
   Central 3D Glossy Cobalt AIPaya Cube + Layered Circular Platform
   -------------------------------------------------------------------------- */
function CentralBrandCube({ compact = false }: { compact?: boolean }) {
  const cubeSize = compact
    ? "h-[92px] w-[92px]"
    : "h-[118px] w-[118px] xl:h-[132px] xl:w-[132px]";

  return (
    <div className="hero-cube-enter relative flex flex-col items-center justify-center select-none">
      {/* Subtle breathing ambient pedestal light */}
      <div
        className="pedestal-glow pointer-events-none absolute bottom-1 h-24 w-48 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(36,71,249,0.26)_0%,rgba(96,165,250,0.10)_52%,transparent_76%)] blur-lg"
        aria-hidden="true"
      />

      {/* Glossy 3D Electric Cobalt Glass Cube */}
      <div
        className={`cube-breath relative z-20 flex ${cubeSize} flex-col items-center justify-center rounded-[18px] border border-white/65 text-white`}
        style={{
          background:
            "linear-gradient(155deg, #2447F9 0%, #1638E8 58%, #1029B8 100%)",
          boxShadow:
            "0 20px 40px -12px rgba(36, 71, 249, 0.42), inset 0 1px 1px rgba(255, 255, 255, 0.55)",
          transform: "perspective(900px) rotateX(8deg) rotateY(-12deg)",
        }}
      >
        <div
          className="pointer-events-none absolute -top-2.5 inset-x-2 h-4 rounded-t-[10px] border border-white/60"
          style={{
            background:
              "linear-gradient(180deg, rgba(191,219,254,0.88) 0%, rgba(36,71,249,0.85) 100%)",
            transform: "perspective(260px) rotateX(62deg)",
          }}
          aria-hidden="true"
        />
        <BrandMark
          variant="light"
          idSuffix={compact ? "cube-mobile" : "cube-desktop"}
          className={
            compact
              ? "h-10 w-10 drop-shadow-[0_0_10px_rgba(191,219,254,0.7)]"
              : "h-14 w-14 drop-shadow-[0_0_14px_rgba(191,219,254,0.8)]"
          }
        />
        <span
          className={`font-display font-bold tracking-[-0.03em] text-white ${
            compact ? "mt-0.5 text-[14px]" : "mt-1 text-[18px]"
          }`}
        >
          AIPaya
        </span>
      </div>

      {/* Sleek Pearlescent & Frosted White-Cobalt Studio Pedestal */}
      <div className="relative z-10 -mt-5 flex flex-col items-center" aria-hidden="true">
        <div
          className={`${compact ? "h-9 w-36" : "h-11 w-48 xl:w-52"} rounded-[50%] border border-white/80`}
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, #4F70FF 0%, #2447F9 56%, #1638E8 100%)",
            boxShadow:
              "0 8px 24px rgba(36, 71, 249, 0.30), inset 0 2px 6px rgba(255, 255, 255, 0.65)",
          }}
        />
        <div
          className={`-mt-6 ${compact ? "h-11 w-44" : "h-13 w-56 xl:w-64"} rounded-[50%] border border-white/95 backdrop-blur-md`}
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(232,240,255,0.92) 60%, rgba(212,226,255,0.88) 100%)",
            boxShadow:
              "0 10px 26px -6px rgba(36, 71, 249, 0.16), inset 0 1px 2px rgba(255, 255, 255, 0.95)",
          }}
        />
        <div
          className={`-mt-7 ${compact ? "h-12 w-52" : "h-14 w-64 xl:w-72"} rounded-[50%] border border-[#2447F9]/15 backdrop-blur-sm`}
          style={{
            background:
              "linear-gradient(180deg, rgba(248,250,255,0.92) 0%, rgba(226,236,255,0.78) 100%)",
            boxShadow: "0 16px 32px -12px rgba(12, 18, 32, 0.14)",
          }}
        />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Single Service Floating Panel (Hover highlights orbital beam & boosts motion)
   -------------------------------------------------------------------------- */
function FloatingServicePanel({
  spec,
  mobile = false,
  isHovered,
  onHover,
  reducedMotion,
}: {
  spec: ServicePanelSpec;
  mobile?: boolean;
  isHovered: boolean;
  onHover: (slug: string | null) => void;
  reducedMotion: boolean;
}) {
  const surfaceBg =
    spec.slug === "website-development"
      ? "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,244,235,0.94) 100%)"
      : spec.slug === "web-application-development"
        ? "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(238,246,255,0.94) 100%)"
        : spec.slug === "ai-business-automation"
          ? "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,250,232,0.94) 100%)"
          : spec.slug === "desktop-application-development"
            ? "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(236,253,245,0.94) 100%)"
            : spec.slug === "mobile-app-development"
              ? "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(245,240,255,0.94) 100%)"
              : "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(255,241,243,0.94) 100%)";

  const textPrimary = "text-[#0C1220]";
  const textSecondary = "text-[#363D4E]";

  return (
    <Link
      href={`/services/${spec.slug}`}
      onMouseEnter={() => onHover(spec.slug)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(spec.slug)}
      onBlur={() => onHover(null)}
      style={{
        background: surfaceBg,
        borderColor: isHovered ? spec.hoverBorderColor : spec.borderColor,
        boxShadow: isHovered
          ? `0 22px 44px -10px ${spec.glowColor}, 0 0 0 1px ${spec.hoverBorderColor}, inset 0 1px 0 rgba(255,255,255,0.95)`
          : `0 14px 32px -12px ${spec.glowColor}, 0 4px 14px -4px rgba(12,18,32,0.08), inset 0 1px 0 rgba(255,255,255,0.9)`,
        transform: mobile
          ? undefined
          : isHovered
            ? "perspective(1100px) rotateY(0deg) rotateX(0deg) translateZ(20px) scale(1.06)"
            : spec.desktopTransform,
      }}
      className={`group block overflow-hidden rounded-[14px] border-[1.5px] bg-white/94 p-2.5 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:z-40 ${
        mobile ? "w-full" : "w-[196px] xl:w-[214px]"
      } ${isHovered ? "z-40" : ""}`}
    >
      <PanelVisual slug={spec.slug} active={isHovered} reducedMotion={reducedMotion} />

      <div className="mt-2.5 flex items-center gap-2">
        <span
          style={{ background: spec.badgeBg }}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] shadow-md transition-transform duration-300 ${
            isHovered ? "scale-110" : ""
          }`}
        >
          <PanelIcon slug={spec.slug} />
        </span>
        <div className="min-w-0">
          <span
            className={`block font-display text-[11px] font-bold leading-tight tracking-tight sm:truncate sm:text-[12.5px] xl:text-[13px] ${textPrimary}`}
          >
            {spec.label}
          </span>
          <span
            className={`block truncate text-[10px] leading-tight sm:text-[11px] ${textSecondary}`}
          >
            {spec.caption}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function HeroEcosystem() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, spotX: 50, spotY: 50 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeSpec = PANELS.find((p) => p.slug === hoveredSlug) ?? null;
  const activeAuraColor = activeSpec ? activeSpec.orbitColor : "#2447F9";

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 5.5).toFixed(2)),
      y: Number((nx * 6.5).toFixed(2)),
      spotX: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      spotY: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const handleStageLeave = () => {
    setTilt({ x: 0, y: 0, spotX: 50, spotY: 50 });
  };

  return (
    <div className="relative w-full">
      {/* Desktop & Tablet-Landscape: Living Tactile Light Field + 3D Orbital Ecosystem */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMove}
        onMouseLeave={handleStageLeave}
        className="relative hidden min-h-[500px] w-full items-center justify-center lg:flex xl:min-h-[540px]"
      >
        {/* Living Lusion/Immersive-Garden-inspired Luminous Studio Field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background: `radial-gradient(360px circle at ${tilt.spotX}% ${tilt.spotY}%, ${activeAuraColor}22 0%, rgba(36,71,249,0.08) 42%, transparent 72%)`,
          }}
        />

        {/* Subtle Expanding Resonance Rings Radiating From Central AIPaya Studio Hub */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          >
            <span
              className="studio-resonance-ring block h-[220px] w-[220px] rounded-full border"
              style={{ borderColor: `${activeAuraColor}55` }}
            />
            <span
              className="studio-resonance-ring-delayed absolute inset-0 block h-[220px] w-[220px] rounded-full border"
              style={{ borderColor: `${activeAuraColor}38` }}
            />
          </div>
        )}

        {/* Restrained Pointer-Reactive 3D Spatial Depth Layer */}
        <div
          className="relative flex min-h-[500px] w-full items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] xl:min-h-[540px]"
          style={{
            transform: reducedMotion
              ? undefined
              : `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
        <svg
          viewBox="0 0 760 540"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          {/* Outer calm architectural orbit */}
          <ellipse
            cx="385"
            cy="275"
            rx="340"
            ry="188"
            fill="none"
            stroke="#2447F9"
            strokeOpacity="0.11"
            strokeWidth="1.2"
            pathLength={100}
            className="hero-orbit-draw"
          />
          {/* Primary tilted airy cobalt orbit */}
          <ellipse
            id="hero-orbit-primary"
            cx="385"
            cy="278"
            rx="288"
            ry="148"
            fill="none"
            stroke="#2447F9"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            transform="rotate(-5 385 278)"
            pathLength={100}
            className="hero-orbit-draw"
          />
          {/* Secondary inner orbital path */}
          <ellipse
            id="hero-orbit-inner"
            cx="385"
            cy="288"
            rx="196"
            ry="96"
            fill="none"
            stroke="#2447F9"
            strokeOpacity="0.16"
            strokeWidth="1.3"
            transform="rotate(6 385 288)"
            pathLength={100}
            className="hero-orbit-draw"
          />

          {/* Individual Service -> Central Hub Connection Wires (light up on hover) */}
          {PANELS.map((spec) => {
            const highlighted = hoveredSlug === spec.slug;
            return (
              <g key={spec.connectorId}>
                <path
                  id={spec.connectorId}
                  d={spec.connectorPath}
                  fill="none"
                  stroke={highlighted ? spec.orbitColor : "#2447F9"}
                  strokeOpacity={highlighted ? 0.9 : 0.14}
                  strokeWidth={highlighted ? 2.4 : 1.1}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
                {!reducedMotion && highlighted && (
                  <circle r="4.2" fill={spec.orbitColor}>
                    <animateMotion dur="0.95s" repeatCount="indefinite">
                      <mpath href={`#${spec.connectorId}`} />
                    </animateMotion>
                  </circle>
                )}
              </g>
            );
          })}

          {/* Occasional calm orbital light pulses */}
          {!reducedMotion && (
            <>
              <circle r="3.6" fill="#2447F9" opacity="0.72">
                <animateMotion dur="13s" repeatCount="indefinite">
                  <mpath href="#hero-orbit-primary" />
                </animateMotion>
              </circle>
              <circle r="2.8" fill="#F59E0B" opacity="0.65">
                <animateMotion dur="11s" begin="3s" repeatCount="indefinite">
                  <mpath href="#hero-orbit-inner" />
                </animateMotion>
              </circle>
            </>
          )}

          {/* Orbiting glossy reference beads */}
          <circle cx="145" cy="400" r="5.5" fill="#2447F9" fillOpacity="0.78" />
          <circle cx="672" cy="242" r="4.8" fill="#3B82F6" fillOpacity="0.72" />
          <circle cx="290" cy="146" r="3.6" fill="#F59E0B" fillOpacity="0.75" />
          <circle cx="520" cy="398" r="3.6" fill="#60A5FA" fillOpacity="0.8" />
        </svg>

        {/* Central 3D AIPaya Cobalt Glass Cube & Circular Platform */}
        <div className="relative z-20 mt-4">
          <CentralBrandCube />
        </div>

        {/* Six Distinct Floating Interactive 3D Service Panels */}
        {PANELS.map((spec) => (
          <div
            key={spec.slug}
            className={`absolute ${hoveredSlug === spec.slug ? "z-40" : "z-30"} ${spec.desktopPos} ${spec.enterClass}`}
          >
            <div className={hoveredSlug === spec.slug ? "" : spec.floatClass}>
              <FloatingServicePanel
                spec={spec}
                isHovered={hoveredSlug === spec.slug}
                onHover={setHoveredSlug}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        ))}
        </div>
      </div>

      {/* Mobile & Compact Tablet: Centered 3D Cube with Calm Studio Aura + Clean 2-Column Panels */}
      <div className="flex flex-col items-center lg:hidden">
        <div className="relative flex w-full items-center justify-center py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(190px circle at 50% 54%, rgba(36,71,249,0.16) 0%, rgba(59,130,246,0.05) 48%, transparent 75%)",
            }}
          />
          <svg
            viewBox="0 0 360 180"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <ellipse
              cx="180"
              cy="108"
              rx="156"
              ry="56"
              fill="none"
              stroke="#2447F9"
              strokeOpacity="0.22"
              strokeWidth="1.4"
            />
          </svg>
          <CentralBrandCube compact />
        </div>

        <div className="mt-4 grid w-full grid-cols-2 gap-2.5">
          {PANELS.map((spec) => (
            <div key={spec.slug} className={spec.enterClass}>
              <FloatingServicePanel
                spec={spec}
                mobile
                isHovered={hoveredSlug === spec.slug}
                onHover={setHoveredSlug}
                reducedMotion={reducedMotion}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
