"use client";

import Image from "next/image";
import {
  Activity,
  Bot,
  Calendar,
  Check,
  Cpu,
  Database,
  Film,
  HardDrive,
  Play,
  Send,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Webhook,
} from "lucide-react";
import { HumanAvatar } from "./HumanAvatar";

type EditorialSurfaceProps = {
  surface: "light" | "dark";
};

const WORKFLOW_NODES = [
  {
    id: "webhook",
    title: "Webhook",
    subtitle: "POST /lead",
    latency: "140ms",
    icon: Webhook,
    x: 12,
    y: 33,
    accent: false,
    pulsingCheck: true,
    color: "#F59E0B",
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#D97706]",
    badgeRing: "ring-[#F59E0B]/35",
    portBorder: "border-[#F59E0B]",
  },
  {
    id: "agent",
    title: "AI Agent",
    subtitle: "Tools & Memory",
    latency: "280ms",
    icon: Bot,
    x: 37.3,
    y: 29,
    accent: true,
    pulsingCheck: true,
    color: "#2447F9",
    badgeBg: "bg-[#2447F9]",
    badgeText: "text-white",
    badgeRing: "ring-[#2447F9]/30",
    portBorder: "border-[#2447F9]",
  },
  {
    id: "crm",
    title: "Update CRM",
    subtitle: "Contact Sync",
    latency: "165ms",
    icon: Database,
    x: 62.7,
    y: 35,
    accent: false,
    pulsingCheck: false,
    color: "#10B981",
    badgeBg: "bg-[#D1FAE5]",
    badgeText: "text-[#059669]",
    badgeRing: "ring-[#10B981]/35",
    portBorder: "border-[#10B981]",
  },
  {
    id: "notify",
    title: "Send Notify",
    subtitle: "Email / Slack",
    latency: "95ms",
    icon: Send,
    x: 88,
    y: 30,
    accent: false,
    pulsingCheck: false,
    color: "#F43F5E",
    badgeBg: "bg-[#FFE4E6]",
    badgeText: "text-[#E11D48]",
    badgeRing: "ring-[#F43F5E]/35",
    portBorder: "border-[#F43F5E]",
  },
] as const;

const AGENT_SUBNODES = [
  {
    id: "model",
    label: "Chat Model",
    role: "Model",
    icon: Cpu,
    x: 17,
    y: 80,
    color: "#0EA5E9",
    badgeBg: "bg-[#E0F2FE]",
    badgeText: "text-[#0284C7]",
    borderClass: "border-[#0EA5E9]/40",
  },
  {
    id: "memory",
    label: "Memory",
    role: "Buffer",
    icon: HardDrive,
    x: 44,
    y: 82,
    color: "#F59E0B",
    badgeBg: "bg-[#FEF3C7]",
    badgeText: "text-[#D97706]",
    borderClass: "border-[#F59E0B]/40",
  },
  {
    id: "calendar",
    label: "Calendar Tool",
    role: "Tool",
    icon: Calendar,
    x: 73,
    y: 80,
    color: "#14B8A6",
    badgeBg: "bg-[#CCFBF1]",
    badgeText: "text-[#0D9488]",
    borderClass: "border-[#14B8A6]/40",
  },
] as const;

const EXECUTION_LOGS = [
  {
    time: "14:22:08",
    label: "Webhook 200 OK",
    detail: "POST /lead · 140ms",
    dotColor: "#F59E0B",
  },
  {
    time: "14:22:09",
    label: "AI Agent · High Fit",
    detail: "Tools + Memory · 280ms",
    dotColor: "#2447F9",
  },
  {
    time: "14:22:10",
    label: "CRM + Notify Sent",
    detail: "Sync + Alert · 260ms",
    dotColor: "#10B981",
  },
] as const;

const GRADING_SLIDERS = [
  {
    label: "Exposure",
    value: "+0.4",
    percent: 62,
    fillClass: "bg-[#C93B2B]",
    thumbClass: "bg-[#C93B2B]",
    valueClass: "text-[#B91C1C]",
  },
  {
    label: "Contrast",
    value: "+12",
    percent: 70,
    fillClass: "bg-[#F59E0B]",
    thumbClass: "bg-[#F59E0B]",
    valueClass: "text-[#B45309]",
  },
  {
    label: "Warmth",
    value: "+8",
    percent: 58,
    fillClass: "bg-[#2447F9]",
    thumbClass: "bg-[#2447F9]",
    valueClass: "text-[#1D4ED8]",
  },
] as const;

const RGB_SCOPE_BARS = [
  { r: 44, g: 38, b: 28 },
  { r: 58, g: 48, b: 36 },
  { r: 72, g: 60, b: 44 },
  { r: 84, g: 70, b: 50 },
  { r: 68, g: 58, b: 42 },
  { r: 78, g: 64, b: 46 },
  { r: 90, g: 74, b: 52 },
  { r: 62, g: 52, b: 38 },
  { r: 54, g: 46, b: 34 },
  { r: 70, g: 58, b: 42 },
] as const;

const AUDIO_WAVEFORM = [
  24, 42, 32, 64, 78, 52, 36, 48, 86, 92, 68, 44, 58, 74, 40, 30, 56, 82, 66,
  48, 38, 62, 88, 76, 54, 42, 70, 84, 60, 46, 34, 52, 78, 90, 64, 48, 40, 66,
  72, 50, 36, 58, 80, 62, 44, 30, 46, 68, 54, 38, 28, 44, 60, 48, 32, 24,
] as const;

export function AiAutomationEditorialVisual({ surface }: EditorialSurfaceProps) {
  const isDark = surface === "dark";

  return (
    <div
      className={[
        "relative flex min-h-[420px] w-full flex-col overflow-hidden rounded-[22px] border border-[#D4941E]/18 bg-[linear-gradient(145deg,#FEFCE8_0%,#F4F7FF_56%,#ECFDF5_100%)] p-1.5 text-[#0C1220] select-none sm:min-h-[500px] sm:p-2.5 lg:aspect-[16/9] lg:min-h-[560px] lg:p-3",
        "lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover/chapter:scale-[1.01] motion-reduce:transition-none motion-reduce:lg:group-hover/chapter:scale-100",
        isDark
          ? "shadow-[0_34px_76px_-30px_rgba(15,23,42,0.42)]"
          : "shadow-[0_34px_76px_-30px_rgba(15,23,42,0.18)]",
      ].join(" ")}
    >
      <style>{`
        @keyframes aipaya-wf-pulse {
          0% { stroke-dashoffset: 240; opacity: 0; }
          10% { opacity: 1; }
          88% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @keyframes aipaya-wf-dash {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .aipaya-wf-dot {
          stroke-dasharray: 14 226;
          animation: aipaya-wf-pulse 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .aipaya-wf-dot-delay-1 {
          animation-delay: 0.75s;
        }
        .aipaya-wf-dot-delay-2 {
          animation-delay: 1.5s;
        }
        .aipaya-wf-subdash {
          animation: aipaya-wf-dash 2.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .aipaya-wf-dot {
            animation: none;
            opacity: 0;
          }
          .aipaya-wf-subdash {
            animation: none;
          }
        }
      `}</style>

      {/* Inner Crisp Light Workflow Studio Shell */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[16px] border border-[#111318]/10 bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.14)]">
        {/* Top Workflow Toolbar with Bold Workspace Title + Supporting Detail */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#111318]/10 bg-white px-3.5 py-2.5 text-[#0C1220] sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {/* Custom geometric workflow glyph (non-brand) */}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#2447F9]/10 text-[#2447F9] ring-1 ring-[#2447F9]/25"
            >
              <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none">
                <rect
                  x="2"
                  y="2.5"
                  width="4.5"
                  height="4.5"
                  rx="1.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <rect
                  x="11.5"
                  y="2.5"
                  width="4.5"
                  height="4.5"
                  rx="1.2"
                  fill="currentColor"
                />
                <rect
                  x="11.5"
                  y="11"
                  width="4.5"
                  height="4.5"
                  rx="1.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M6.5 4.75H11.5M4.25 7V11.25C4.25 12.35 5.15 13.25 6.25 13.25H11.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="truncate font-display text-[14px] font-bold tracking-[-0.025em] text-[#0C1220] sm:text-[17px] lg:text-[19px]">
                  Lead &amp; Support Triage
                </span>
                <span className="shrink-0 rounded-full border border-[#111318]/10 bg-[#F8FAFC] px-2 py-0.5 text-[8.5px] font-medium tracking-wide text-[#475569] uppercase sm:text-[9px]">
                  Fictional Concept
                </span>
              </div>
              <p className="hidden truncate text-[10.5px] font-medium text-[#526077] sm:block">
                Autonomous webhook routing · 4 active nodes · 680ms avg runtime
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Active toggle pill */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-2.5 py-1 text-[10px] font-bold text-[#047857] sm:text-[11px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-65 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>Active</span>
            </div>

            {/* Execute Workflow button */}
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#2447F9] to-[#4338CA] px-3 py-1.5 text-[10.5px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(36,71,249,0.55)] sm:text-[11px]">
              <Play className="h-3 w-3 fill-current" />
              <span>Execute Workflow</span>
            </div>
          </div>
        </div>

        {/* Main Workspace: Bright Airy Dotted Canvas + Right Live Execution Log */}
        <div className="relative flex min-h-0 flex-1 overflow-hidden bg-[#FAFBFD]">
          {/* Dotted Architectural Canvas */}
          <div
            className="relative flex-1 overflow-hidden bg-[#FAFBFD]"
            style={{
              backgroundColor: "#FAFBFD",
              backgroundImage: [
                "radial-gradient(circle, #CBD5E1 1px, transparent 1px)",
                "radial-gradient(ellipse 52% 48% at 36% 32%, rgba(36,71,249,0.08), transparent 72%)",
                "radial-gradient(ellipse 42% 42% at 14% 26%, rgba(245,158,11,0.08), transparent 70%)",
                "radial-gradient(ellipse 44% 44% at 86% 68%, rgba(244,63,94,0.06), transparent 72%)",
              ].join(", "),
              backgroundSize: "18px 18px, 100% 100%, 100% 100%, 100% 100%",
            }}
          >
            {/* Subtle soft blue halo behind AI Agent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[14%] left-[25%] hidden h-48 w-52 rounded-full bg-[#2447F9]/10 blur-3xl sm:block"
            />

            {/* DESKTOP / TABLET NODE CANVAS (sm+) */}
            <div className="relative hidden h-full w-full sm:block">
              {/* Bezier Wires SVG Layer */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="aipaya-wf-grad-1"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#2447F9" />
                  </linearGradient>
                  <linearGradient
                    id="aipaya-wf-grad-2"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#2447F9" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                  <linearGradient
                    id="aipaya-wf-grad-3"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#F43F5E" />
                  </linearGradient>
                  <filter
                    id="aipaya-wf-glow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Main flow Bezier base wires */}
                <path
                  d="M 222 165 C 246 165, 246 145, 271 145"
                  fill="none"
                  stroke="url(#aipaya-wf-grad-1)"
                  strokeOpacity="0.65"
                  strokeWidth="2.6"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 476 145 C 500 145, 500 175, 525 175"
                  fill="none"
                  stroke="url(#aipaya-wf-grad-2)"
                  strokeOpacity="0.65"
                  strokeWidth="2.6"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 730 175 C 754 175, 754 150, 778 150"
                  fill="none"
                  stroke="url(#aipaya-wf-grad-3)"
                  strokeOpacity="0.65"
                  strokeWidth="2.6"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Traveling vivid pulsing light dots */}
                <path
                  d="M 222 165 C 246 165, 246 145, 271 145"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#aipaya-wf-glow)"
                  className="aipaya-wf-dot motion-reduce:animate-none"
                />
                <path
                  d="M 476 145 C 500 145, 500 175, 525 175"
                  fill="none"
                  stroke="#2447F9"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#aipaya-wf-glow)"
                  className="aipaya-wf-dot aipaya-wf-dot-delay-1 motion-reduce:animate-none"
                />
                <path
                  d="M 730 175 C 754 175, 754 150, 778 150"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#aipaya-wf-glow)"
                  className="aipaya-wf-dot aipaya-wf-dot-delay-2 motion-reduce:animate-none"
                />

                {/* Dashed Bezier curves from AI Agent to 3 sub-nodes */}
                <path
                  d="M 345 215 C 345 295, 170 280, 170 365"
                  fill="none"
                  stroke="#0EA5E9"
                  strokeOpacity="0.82"
                  strokeWidth="2.1"
                  strokeDasharray="6 6"
                  vectorEffect="non-scaling-stroke"
                  className="aipaya-wf-subdash motion-reduce:animate-none"
                />
                <path
                  d="M 373 215 C 373 295, 440 295, 440 375"
                  fill="none"
                  stroke="#F59E0B"
                  strokeOpacity="0.82"
                  strokeWidth="2.1"
                  strokeDasharray="6 6"
                  vectorEffect="non-scaling-stroke"
                  className="aipaya-wf-subdash motion-reduce:animate-none"
                />
                <path
                  d="M 401 215 C 401 295, 730 280, 730 365"
                  fill="none"
                  stroke="#14B8A6"
                  strokeOpacity="0.82"
                  strokeWidth="2.1"
                  strokeDasharray="6 6"
                  vectorEffect="non-scaling-stroke"
                  className="aipaya-wf-subdash motion-reduce:animate-none"
                />
              </svg>

              {/* Main Pipeline Nodes */}
              {WORKFLOW_NODES.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.id}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={[
                      "absolute z-10 w-[20.5%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border bg-white p-2.5 transition-colors lg:p-3.5",
                      node.accent
                        ? "border-[#2447F9]/50 shadow-[0_0_0_3px_rgba(36,71,249,0.12),0_16px_32px_-12px_rgba(36,71,249,0.28)]"
                        : "border-[#E2E8F0] shadow-[0_8px_20px_-14px_rgba(15,23,42,0.16)]",
                    ].join(" ")}
                  >
                    {/* Saturated colorful top accent bar */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: node.color }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3.5px] rounded-t-[15px]"
                    />

                    {/* Left input port */}
                    {node.id !== "webhook" && (
                      <span
                        aria-hidden="true"
                        className={[
                          "absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white",
                          node.portBorder,
                        ].join(" ")}
                      />
                    )}
                    {/* Right output port */}
                    {node.id !== "notify" && (
                      <span
                        aria-hidden="true"
                        className={[
                          "absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-white",
                          node.portBorder,
                        ].join(" ")}
                      />
                    )}

                    {/* Bottom sub-node diamond ports for AI Agent */}
                    {node.id === "agent" && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-4"
                      >
                        {AGENT_SUBNODES.map((sub) => (
                          <span
                            key={sub.id}
                            style={{ borderColor: sub.color }}
                            className="h-2.5 w-2.5 rotate-45 border bg-white"
                          />
                        ))}
                      </div>
                    )}

                    <div className="mt-0.5 flex items-start justify-between gap-1.5">
                      <div
                        className={[
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1 lg:h-8 lg:w-8",
                          node.badgeBg,
                          node.badgeText,
                          node.badgeRing,
                        ].join(" ")}
                      >
                        <Icon className="h-4 w-4" />
                      </div>

                      {/* Green check badge (pulsing on Webhook & AI Agent) */}
                      <span
                        aria-label="Passed"
                        className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669] ring-1 ring-[#10B981]/40"
                      >
                        {node.pulsingCheck && (
                          <span className="absolute inset-0 animate-ping rounded-full bg-[#10B981]/45 motion-reduce:animate-none" />
                        )}
                        <Check className="relative h-3 w-3 stroke-[2.8]" />
                      </span>
                    </div>

                    <div className="mt-2 min-w-0">
                      <p className="truncate font-display text-[11.5px] leading-tight font-bold text-[#0C1220] lg:text-[13.5px]">
                        {node.title}
                      </p>
                      <p className="mt-0.5 truncate text-[9.5px] leading-tight font-medium text-[#64748B] lg:text-[11px]">
                        {node.subtitle}
                      </p>
                    </div>

                    <div className="mt-2 flex items-center justify-between border-t border-[#E2E8F0] pt-1.5">
                      <span className="font-mono text-[9.5px] font-semibold tabular-nums text-[#059669] lg:text-[10.5px]">
                        {node.latency}
                      </span>
                      <span className="text-[8.5px] font-bold uppercase tracking-wider text-[#64748B] lg:text-[9px]">
                        OK
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Sub-Nodes underneath AI Agent */}
              {AGENT_SUBNODES.map((sub) => {
                const Icon = sub.icon;
                return (
                  <div
                    key={sub.id}
                    style={{ left: `${sub.x}%`, top: `${sub.y}%` }}
                    className={[
                      "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border bg-white px-2.5 py-1.5 text-[#0C1220] shadow-sm lg:px-3.5 lg:py-2",
                      sub.borderClass,
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full lg:h-7 lg:w-7",
                        sub.badgeBg,
                        sub.badgeText,
                      ].join(" ")}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 pr-1">
                      <p className="whitespace-nowrap text-[10.5px] leading-none font-bold text-[#0C1220] lg:text-[12px]">
                        {sub.label}
                      </p>
                      <p className="mt-0.5 text-[8.5px] leading-none font-medium text-[#64748B] lg:text-[9.5px]">
                        {sub.role}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* MOBILE COMPACT FLOW (390px safe, zero horizontal clipping) */}
            <div className="flex flex-col gap-2.5 p-3 sm:hidden">
              <div className="grid grid-cols-2 gap-2">
                {WORKFLOW_NODES.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.id}
                      className={[
                        "relative rounded-xl border bg-white p-2.5",
                        node.accent
                          ? "border-[#2447F9]/50 shadow-[0_0_0_2px_rgba(36,71,249,0.12)]"
                          : "border-[#E2E8F0] shadow-xs",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: node.color }}
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-[11px]"
                      />
                      <div className="mt-0.5 flex items-center justify-between gap-1">
                        <span
                          className={[
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md ring-1",
                            node.badgeBg,
                            node.badgeText,
                            node.badgeRing,
                          ].join(" ")}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <div className="flex items-center gap-1">
                          <span className="font-mono text-[9px] font-medium tabular-nums text-[#059669]">
                            {node.latency}
                          </span>
                          <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669] ring-1 ring-[#10B981]/35">
                            {node.pulsingCheck && (
                              <span className="absolute inset-0 animate-ping rounded-full bg-[#10B981]/45 motion-reduce:animate-none" />
                            )}
                            <Check className="relative h-2.5 w-2.5 stroke-[2.8]" />
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 truncate text-[11px] font-semibold leading-tight text-[#0C1220]">
                        <span
                          style={{ color: node.color }}
                          className="mr-1 font-mono"
                        >
                          {index + 1}.
                        </span>
                        {node.title}
                      </p>
                      <p className="truncate text-[10px] text-[#64748B]">
                        {node.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Connected AI Agent sub-nodes on mobile */}
              <div className="rounded-xl border border-dashed border-[#2447F9]/35 bg-white/90 p-2.5">
                <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#2447F9]">
                  AI Agent Sub-Nodes
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AGENT_SUBNODES.map((sub) => {
                    const Icon = sub.icon;
                    return (
                      <span
                        key={sub.id}
                        className={[
                          "inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-1 text-[10px] font-medium text-[#0C1220] shadow-2xs",
                          sub.borderClass,
                        ].join(" ")}
                      >
                        <Icon className={["h-3 w-3", sub.badgeText].join(" ")} />
                        <span>{sub.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Compact Live Execution Log bar on mobile */}
              <div className="rounded-xl border border-[#111318]/10 bg-white/95 p-2.5 shadow-2xs">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Activity className="h-3 w-3 text-[#2447F9]" />
                    <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#0C1220]">
                      Execution Log
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-1.5 py-0.5 text-[8.5px] font-semibold uppercase tracking-wider text-[#047857]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-70 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    </span>
                    Live
                  </span>
                </div>
                <div className="mb-1.5 flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5">
                  <HumanAvatar persona="claire" size="xs" online />
                  <span className="truncate text-[10.5px] font-semibold text-[#0C1220]">
                    Tariq Bennett{" "}
                    <span className="font-mono text-[9.5px] font-normal text-[#64748B]">
                      · Order #8429
                    </span>
                  </span>
                </div>
                <div className="space-y-1">
                  {EXECUTION_LOGS.map((entry) => (
                    <div
                      key={entry.time}
                      className="flex min-w-0 items-center justify-between gap-2 rounded-md border border-[#E2E8F0]/80 bg-[#F8FAFC] px-2 py-1 font-mono text-[9.5px]"
                    >
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: entry.dotColor }}
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span className="shrink-0 tabular-nums text-[#475569]">
                          {entry.time}
                        </span>
                        <span className="truncate font-sans text-[10px] font-medium text-[#0C1220]">
                          {entry.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right-Hand Bright Light Live Execution Log Panel (sm+) */}
          <aside className="hidden w-[220px] shrink-0 flex-col justify-between border-l border-[#111318]/10 bg-white/95 p-3 sm:flex lg:w-[264px] lg:p-4">
            <div>
              <div className="flex items-center justify-between gap-1.5 border-b border-[#E2E8F0] pb-2">
                <div className="flex min-w-0 items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 shrink-0 text-[#2447F9]" />
                  <span className="truncate text-[10.5px] font-bold uppercase tracking-wider text-[#0C1220] lg:text-[11.5px]">
                    Live Log
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#047857]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  </span>
                  Live
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-2">
                <HumanAvatar
                  persona="claire"
                  size="sm"
                  online
                />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-[11px] font-bold text-[#0C1220] lg:text-[12px]">
                    Tariq Bennett
                  </p>
                  <p className="truncate font-mono text-[9px] text-[#64748B] lg:text-[9.5px]">
                    Order #8429 · Priority
                  </p>
                </div>
              </div>

              <div className="mt-2.5 space-y-2">
                {EXECUTION_LOGS.map((entry) => (
                  <div
                    key={entry.time}
                    className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-2.5 py-2"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[9px] font-semibold tabular-nums text-[#475569] lg:text-[9.5px]">
                        {entry.time}
                      </span>
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: entry.dotColor }}
                        className="h-2 w-2 rounded-full"
                      />
                    </div>
                    <p className="mt-1 truncate text-[10.5px] leading-snug font-bold text-[#0C1220] lg:text-[11.5px]">
                      {entry.label}
                    </p>
                    <p className="truncate font-mono text-[8.5px] text-[#64748B] lg:text-[9.5px]">
                      {entry.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-2.5 rounded-xl border border-[#10B981]/30 bg-[#ECFDF5] px-3 py-2">
              <div className="flex items-center justify-between font-mono text-[10px] lg:text-[11px]">
                <span className="font-bold text-[#047857]">4/4 Passed</span>
                <span className="font-semibold tabular-nums text-[#0C1220]">
                  680ms
                </span>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Execution Strip */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#111318]/10 bg-white px-3.5 py-2 text-[10.5px] text-[#475569] sm:px-5 sm:py-2.5 sm:text-[11.5px]">
          <div className="flex items-center gap-2 font-mono tabular-nums">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669] ring-1 ring-[#10B981]/30">
              <Check className="h-2.5 w-2.5 stroke-[2.8]" />
            </span>
            <span className="font-medium text-[#0C1220]">
              Run #8429 · Succeeded in 680ms · 4/4 nodes passed
            </span>
          </div>
          <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] sm:inline">
            Webhook Trigger
          </span>
        </div>
      </div>
    </div>
  );
}

export function AiVideoEditorialVisual({ surface }: EditorialSurfaceProps) {
  const isDark = surface === "dark";

  return (
    <div
      className={[
        "relative flex min-h-[420px] w-full flex-col overflow-hidden rounded-[22px] border border-[#C93B2B]/16 bg-[linear-gradient(145deg,#FFF5F4_0%,#FDEEEF_52%,#FFF6EB_100%)] p-1.5 text-[#0C1220] select-none sm:min-h-[500px] sm:p-2.5 lg:aspect-[16/9] lg:min-h-[560px] lg:p-3",
        "lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover/chapter:scale-[1.01] motion-reduce:transition-none motion-reduce:lg:group-hover/chapter:scale-100",
        isDark
          ? "shadow-[0_34px_76px_-30px_rgba(15,23,42,0.42)]"
          : "shadow-[0_34px_76px_-30px_rgba(15,23,42,0.18)]",
      ].join(" ")}
    >
      <style>{`
        @keyframes aipaya-nle-playhead {
          0%, 100% { left: 41%; }
          50% { left: 44.5%; }
        }
        .aipaya-nle-playhead {
          left: 41%;
          animation: aipaya-nle-playhead 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .aipaya-nle-playhead {
            animation: none;
            left: 41%;
          }
        }
      `}</style>

      {/* Inner Pearlescent White / Soft-Slate NLE Editor Shell */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.14)]">
        {/* Light Top Editor Bar with Bold Workspace Title + Supporting Detail */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#FEE2E2] text-[#C93B2B] ring-1 ring-[#C93B2B]/25">
              <Film className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-[14px] font-bold tracking-[-0.025em] text-[#0C1220] sm:text-[17px] lg:text-[19px]">
                AIPaya Studio NLE
              </p>
              <p className="truncate text-[10px] font-medium text-[#526077] sm:text-[11px]">
                Launch_Cut_v4.proj · Commercial Master Sequence
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[9.5px] font-semibold tabular-nums text-[#334155] sm:text-[10.5px]">
              4K · 24fps · Rec.709
            </span>
            <span className="rounded-full border border-[#E2E8F0] bg-[#FAFBFD] px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-wide text-[#64748B] sm:text-[9px]">
              Fictional Concept
            </span>
          </div>
        </div>

        {/* Main Upper Split: Preview Monitor + Light Color Grade Inspector */}
        <div className="flex min-h-0 flex-1 overflow-hidden">
          {/* Left Dominant Vivid Cinema Preview Monitor */}
          <div className="relative flex min-h-[195px] flex-1 items-center justify-center bg-[#F8FAFC] p-2.5 sm:p-3.5 lg:p-4">
            <div className="relative aspect-[16/9] h-full max-h-full w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-[#E2E8F0] shadow-[0_12px_28px_-14px_rgba(15,23,42,0.28)]">
              <Image
                src="/images/preview-arch-desert.webp"
                alt="Commercial film frame inside video editing monitor"
                fill
                quality={90}
                className="object-cover"
                sizes="(max-width: 768px) 94vw, 920px"
              />

              {/* Subtle edge legibility scrim for HUD badges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1220]/30 via-transparent to-[#0C1220]/15"
              />

              {/* Crisp Viewfinder Framing Brackets */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 border border-white/25"
              >
                <span className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-white/85" />
                <span className="absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-white/85" />
                <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-white/85" />
                <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-white/85" />
                {/* Center subtle crosshair */}
                <span className="absolute top-1/2 left-1/2 h-3.5 w-px -translate-x-1/2 -translate-y-1/2 bg-white/55" />
                <span className="absolute top-1/2 left-1/2 h-px w-3.5 -translate-x-1/2 -translate-y-1/2 bg-white/55" />
              </div>

              {/* Top-left monitor tag */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md bg-white/92 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0C1220] shadow-xs backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C93B2B]" />
                <span>PGM</span>
              </div>

              {/* Crisp Timecode Overlay */}
              <div className="absolute right-3 bottom-3 rounded-md bg-white/94 px-2.5 py-1 font-mono text-[11px] font-bold tabular-nums tracking-wider text-[#0C1220] ring-1 ring-[#0C1220]/10 shadow-xs backdrop-blur-xs sm:text-[12px]">
                00:08:14:09
              </div>
            </div>
          </div>

          {/* Right Light Color Grade Sidebar (hidden on <sm) */}
          <aside className="hidden w-[224px] shrink-0 flex-col justify-between border-l border-[#E2E8F0] bg-[#FAFBFD] p-3 sm:flex lg:w-[272px] lg:p-4">
            <div>
              <div className="flex items-center justify-between gap-1 border-b border-[#E2E8F0] pb-2">
                <div className="flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C93B2B]" />
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0C1220] lg:text-[11.5px]">
                    Color Grade
                  </span>
                </div>
                <span className="font-mono text-[9px] font-semibold text-[#64748B]">
                  ACES
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[#C93B2B]/25 bg-[#FEF2F2] px-2.5 py-1.5">
                <span className="truncate text-[10.5px] font-bold text-[#B91C1C] lg:text-[11.5px]">
                  LUT 02 · Warm Film
                </span>
              </div>

              {/* 3 Vivid Crimson / Amber / Cobalt Grading Sliders */}
              <div className="mt-3.5 space-y-3">
                {GRADING_SLIDERS.map((slider) => (
                  <div key={slider.label}>
                    <div className="flex items-center justify-between text-[10.5px] lg:text-[11.5px]">
                      <span className="font-semibold text-[#475569]">
                        {slider.label}
                      </span>
                      <span
                        className={[
                          "font-mono font-bold tabular-nums",
                          slider.valueClass,
                        ].join(" ")}
                      >
                        {slider.value}
                      </span>
                    </div>
                    <div className="relative mt-1.5 h-2 w-full rounded-full bg-[#E2E8F0]">
                      <div
                        style={{ width: `${slider.percent}%` }}
                        className={[
                          "h-full rounded-full",
                          slider.fillClass,
                        ].join(" ")}
                      />
                      <span
                        style={{ left: `${slider.percent}%` }}
                        className={[
                          "absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-xs",
                          slider.thumbClass,
                        ].join(" ")}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Colorful RGB Parade Scope Bars */}
            <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5 shadow-2xs lg:p-3">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-[#64748B]">
                <span>RGB Parade</span>
                <span className="font-bold text-[#334155]">IRE</span>
              </div>
              <div className="grid h-12 grid-cols-10 items-end gap-1 lg:h-14">
                {RGB_SCOPE_BARS.map((col, idx) => (
                  <div
                    key={idx}
                    className="flex h-full items-end justify-center gap-px"
                  >
                    <span
                      style={{ height: `${col.r}%` }}
                      className="w-1 rounded-t-[1px] bg-[#EF4444]/85"
                    />
                    <span
                      style={{ height: `${col.g}%` }}
                      className="w-1 rounded-t-[1px] bg-[#10B981]/85"
                    />
                    <span
                      style={{ height: `${col.b}%` }}
                      className="w-1 rounded-t-[1px] bg-[#2447F9]/85"
                    />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Crisp Light Transport Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#E2E8F0] bg-white px-3.5 py-2 sm:px-5 sm:py-2.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </span>
            <span
              aria-hidden="true"
              className="flex h-7 w-9 items-center justify-center rounded-md bg-[#C93B2B] text-white shadow-[0_6px_14px_-4px_rgba(201,59,43,0.55)]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
            </span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </span>
          </div>

          <span className="font-mono text-[11px] font-bold tabular-nums tracking-wide text-[#0C1220] sm:text-[12.5px]">
            00:08:14 <span className="font-normal text-[#94A3B8]">/</span>{" "}
            00:20:00
          </span>

          <span className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#475569] sm:text-[11px]">
            16:9 Master
          </span>
        </div>

        {/* Crisp Light Multi-Track Timeline */}
        <div className="relative bg-[#F4F6FA] px-3 py-2.5 sm:px-5 sm:py-3.5">
          {/* Time ruler */}
          <div className="mb-2 flex items-center pl-8 font-mono text-[9.5px] font-medium tabular-nums text-[#64748B] sm:text-[10px]">
            <div className="grid flex-1 grid-cols-4">
              <span>00:00</span>
              <span>00:05</span>
              <span>00:10</span>
              <span className="text-right">00:20</span>
            </div>
          </div>

          {/* Tracks container with vivid crimson playhead */}
          <div className="relative space-y-2">
            {/* Vertical Crimson Playhead */}
            <div
              aria-hidden="true"
              className="aipaya-nle-playhead pointer-events-none absolute -top-2.5 bottom-0 z-20 w-[2px] bg-[#C93B2B] shadow-[0_0_8px_rgba(201,59,43,0.45)] motion-reduce:animate-none"
            >
              <span className="absolute -top-0.5 -left-[5px] h-2.5 w-3 bg-[#C93B2B] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </div>

            {/* V2 Track — Soft Violet & Amber Clips */}
            <div className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-right font-mono text-[10px] font-bold text-[#64748B]">
                V2
              </span>
              <div className="relative flex h-6 flex-1 items-center gap-1 rounded-md border border-[#E2E8F0]/90 bg-white px-1 sm:h-7">
                <div className="ml-[10%] flex h-4.5 w-[24%] items-center rounded-[4px] border border-[#8B5CF6]/45 bg-[#EDE9FE] px-2 sm:h-5">
                  <span className="truncate font-mono text-[9px] font-semibold text-[#5B21B6] sm:text-[10px]">
                    Title_Safe
                  </span>
                </div>
                <div className="ml-[4%] flex h-4.5 w-[50%] items-center rounded-[4px] border border-[#F59E0B]/45 bg-[#FEF3C7] px-2 sm:h-5">
                  <span className="truncate font-mono text-[9px] font-semibold text-[#B45309] sm:text-[10px]">
                    ADJ · LUT 02 Warm Film
                  </span>
                </div>
              </div>
            </div>

            {/* V1 Track — Saturated Pastel-Tinted Cobalt, Emerald & Rose Clips */}
            <div className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-right font-mono text-[10px] font-bold text-[#334155]">
                V1
              </span>
              <div className="flex h-7 flex-1 items-center gap-1 rounded-md border border-[#E2E8F0]/90 bg-white px-1 sm:h-8">
                <div className="flex h-5.5 w-[31%] items-center rounded-[5px] border border-[#2447F9]/45 bg-[#DBEAFE] px-2 sm:h-6">
                  <span className="truncate font-mono text-[9.5px] font-bold text-[#1D4ED8] sm:text-[10.5px]">
                    01_Opening
                  </span>
                </div>
                <div className="flex h-5.5 w-[37%] items-center rounded-[5px] border border-[#10B981]/45 bg-[#D1FAE5] px-2 sm:h-6">
                  <span className="truncate font-mono text-[9.5px] font-bold text-[#047857] sm:text-[10.5px]">
                    02_Interior
                  </span>
                </div>
                <div className="flex h-5.5 flex-1 items-center rounded-[5px] border border-[#F43F5E]/45 bg-[#FFE4E6] px-2 sm:h-6">
                  <span className="truncate font-mono text-[9.5px] font-bold text-[#BE123C] sm:text-[10.5px]">
                    03_Closing
                  </span>
                </div>
              </div>
            </div>

            {/* A1 Track — Crisp Coral & Slate SVG Audio Waveform */}
            <div className="flex items-center gap-2">
              <span className="w-6 shrink-0 text-right font-mono text-[10px] font-bold text-[#64748B]">
                A1
              </span>
              <div className="flex h-7 flex-1 items-center overflow-hidden rounded-md border border-[#E2E8F0] bg-white px-2 sm:h-8">
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${AUDIO_WAVEFORM.length * 4} 24`}
                  preserveAspectRatio="none"
                  className="h-5 w-full"
                >
                  {AUDIO_WAVEFORM.map((amp, i) => {
                    const barHeight = Math.max(3, (amp / 100) * 20);
                    const y = (24 - barHeight) / 2;
                    return (
                      <rect
                        key={i}
                        x={i * 4 + 0.8}
                        y={y}
                        width="2.2"
                        height={barHeight}
                        rx="1"
                        fill={
                          i >= 18 && i <= 36
                            ? "rgba(244, 63, 94, 0.78)"
                            : "rgba(100, 116, 139, 0.48)"
                        }
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
