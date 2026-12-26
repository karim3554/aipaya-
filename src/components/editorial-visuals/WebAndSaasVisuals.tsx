"use client";

import Image from "next/image";
import { useId } from "react";
import {
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutDashboard,
  Lock,
  Search,
  Users,
} from "lucide-react";
import { HumanAvatar, type AvatarPersona } from "./HumanAvatar";

export interface EditorialVisualProps {
  surface: "light" | "dark";
}

function BrowserChrome({
  url,
  tone = "warm",
}: {
  url: string;
  tone?: "warm" | "cool";
}) {
  const isWarm = tone === "warm";

  return (
    <div
      className={`flex shrink-0 items-center justify-between gap-2 border-b px-2.5 py-2 sm:px-3.5 sm:py-2 ${
        isWarm
          ? "border-[#D95D39]/12 bg-[#FFFCF9]"
          : "border-[#2447F9]/10 bg-[#F8FAFF]"
      }`}
    >
      {/* Window traffic lights & navigation chevrons */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#FF5F56]/85 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#FFBD2E]/85 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-[#27C93F]/85 sm:h-2.5 sm:w-2.5" />
        </div>

        <div
          className={`hidden items-center gap-0.5 sm:flex ${
            isWarm ? "text-[#1C1917]/35" : "text-[#0C1220]/35"
          }`}
          aria-hidden="true"
        >
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.9} />
          <ChevronRight className="h-3.5 w-3.5 opacity-60" strokeWidth={1.9} />
        </div>
      </div>

      {/* URL address pill */}
      <div
        className={`flex min-w-0 flex-1 max-w-[230px] items-center justify-center gap-1.5 rounded-full border px-2.5 py-0.5 sm:max-w-[260px] sm:px-3 ${
          isWarm
            ? "border-[#D95D39]/12 bg-white text-[#1C1917]/75"
            : "border-[#2447F9]/12 bg-white text-[#0C1220]/75"
        }`}
      >
        <Lock
          className={`h-2.5 w-2.5 shrink-0 ${
            isWarm ? "text-[#1C1917]/45" : "text-[#2447F9]/55"
          }`}
          strokeWidth={2}
          aria-hidden="true"
        />
        <span className="truncate text-[9.5px] font-medium tracking-[0.01em] sm:text-[10.5px]">
          {url}
        </span>
      </div>

      {/* Clear Fictional Concept disclosure pill */}
      <span
        className={`shrink-0 rounded-full border px-2 py-0.5 text-[8px] font-medium tracking-[0.12em] uppercase sm:px-2.5 sm:text-[8.5px] ${
          isWarm
            ? "border-[#D95D39]/15 bg-[#FFF4EC] text-[#7A3F2B]"
            : "border-[#2447F9]/14 bg-[#EEF3FF] text-[#283B78]"
        }`}
      >
        Fictional Concept
      </span>
    </div>
  );
}

export function WebsiteEditorialVisual({ surface: _surface }: EditorialVisualProps) {
  void _surface;

  return (
    <div className="relative flex min-h-[430px] w-full flex-col overflow-hidden rounded-[22px] border border-[#0C1220]/10 bg-[#F4F8FD] shadow-[0_34px_76px_-30px_rgba(12,24,56,0.22)] select-none sm:min-h-[520px] lg:aspect-[16/9] lg:min-h-[580px]">
      {/* Full-Bleed Edge-to-Edge Industrial Design Studio Photograph */}
      <Image
        src="/images/preview-sona-hero.webp"
        alt="SONA S1 machined anodized silver aluminum wireless acoustic speaker with precision cobalt dial in bright studio daylight"
        fill
        quality={92}
        sizes="(max-width: 768px) 98vw, 1380px"
        className="object-cover object-[76%_center] sm:object-[68%_center] lg:object-center"
      />

      {/* Mobile subtle top-to-bottom readability scrim (desktop left side is already clean studio white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(247,250,255,0.92)_0%,rgba(247,250,255,0.78)_48%,rgba(247,250,255,0.14)_100%)] sm:bg-[linear-gradient(96deg,rgba(247,250,255,0.94)_0%,rgba(247,250,255,0.72)_38%,rgba(247,250,255,0)_62%)]"
      />

      {/* Frameless Edge-to-Edge Website Navigation Bar (NO Browser Chrome) */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#0C1220]/8 bg-white/74 px-4 py-3 backdrop-blur-md sm:px-7 sm:py-3.5 lg:px-10">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
          <span className="font-display text-[13px] font-bold tracking-[0.28em] text-[#0C1220] uppercase sm:text-[14px]">
            SONA
          </span>
        </div>

        <div className="hidden items-center gap-7 text-[12.5px] font-medium tracking-[0.02em] text-[#363D4E] md:flex">
          <span className="font-semibold text-[#0C1220]">Model S1</span>
          <span>Headphones</span>
          <span>Acoustics</span>
          <span>Materials</span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="rounded-full border border-[#2447F9]/18 bg-[#EEF3FF] px-2.5 py-0.5 text-[8.5px] font-semibold tracking-[0.12em] text-[#1D4ED8] uppercase sm:text-[9px]">
            Fictional Concept
          </span>
          <span className="inline-flex items-center rounded-full bg-[#0C1220] px-3.5 py-1.5 text-[11px] font-semibold text-white sm:px-4 sm:text-[11.5px]">
            Pre-Order
          </span>
        </div>
      </div>

      {/* Main Monumental Apple/Linear Hero Content + Subtle Floating Spec Card */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-6 p-5 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-12">
        {/* Left Monumental Editorial Typography */}
        <div className="flex max-w-[340px] flex-col items-start sm:max-w-[440px] lg:max-w-[520px] lg:pb-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2447F9]/20 bg-white/90 px-3 py-1 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#2447F9] uppercase shadow-2xs sm:text-[10.5px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2447F9]" aria-hidden="true" />
            Acoustic Monolith · Series 01
          </span>

          <p className="mt-4 font-display text-[30px] leading-[1.02] font-bold tracking-[-0.038em] text-[#0C1220] sm:text-[42px] lg:text-[54px]">
            Studio sound sculpted in aluminum.
          </p>

          <p className="mt-4 max-w-[38ch] text-[13.5px] leading-[1.58] font-medium text-[#363D4E] sm:text-[15.5px] lg:text-[16.5px]">
            Machined from a single block of anodized aluminum with room-adaptive acoustics and 48-hour battery.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2447F9] px-5 py-2.5 text-[12px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(36,71,249,0.58)] sm:px-6 sm:py-3 sm:text-[13px]">
              <span>Configure Model S1</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="text-[12px] font-semibold text-[#1E2433] sm:text-[13px]">
              $420 · Ships Worldwide
            </span>
          </div>
        </div>

        {/* Bottom-Right Subtle Tactile Spec Floating Card (Clear of Headline) */}
        <div className="flex w-full max-w-[268px] items-center gap-3.5 self-end rounded-[16px] border border-white/95 bg-white/94 p-3 shadow-[0_24px_48px_-16px_rgba(12,24,56,0.22),0_4px_14px_-4px_rgba(12,24,56,0.08)] ring-1 ring-[#0C1220]/6 backdrop-blur-md sm:w-[276px] sm:shrink-0">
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
        </div>
      </div>
    </div>
  );
}

const SAAS_NAV_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Clients", icon: Users, active: false },
  { label: "Invoices", icon: FileText, active: false },
  { label: "Reports", icon: BarChart3, active: false },
] as const;

const SAAS_TEAM_AVATARS: readonly {
  persona: AvatarPersona;
  online?: boolean;
}[] = [
  { persona: "sam", online: true },
  { persona: "alex" },
  { persona: "claire" },
  { persona: "david" },
];

const SAAS_KPI_ITEMS = [
  {
    label: "Collected Revenue",
    value: "$194,400",
    badge: "+18.2%",
    cardTone: "border-[#10B981]/25 bg-[#F4FDF9]",
    accentTone: "bg-[#10B981]",
    badgeTone: "bg-[#DCFCE7] text-[#047857]",
    barTone: "bg-[#10B981]",
    barMutedTone: "bg-[#10B981]/40",
    bars: [44, 60, 54, 76, 98],
  },
  {
    label: "Active Clients",
    value: "142",
    badge: "12 new",
    cardTone: "border-[#2447F9]/22 bg-[#F4F7FF]",
    accentTone: "bg-[#2447F9]",
    badgeTone: "bg-[#DBEAFE] text-[#1D4ED8]",
    barTone: "bg-[#2447F9]",
    barMutedTone: "bg-[#2447F9]/38",
    bars: [48, 64, 70, 84, 94],
  },
  {
    label: "On-Time Rate",
    value: "99.1%",
    badge: "30d avg",
    cardTone: "border-[#F59E0B]/28 bg-[#FFFBF2]",
    accentTone: "bg-[#F59E0B]",
    badgeTone: "bg-[#FEF3C7] text-[#B45309]",
    barTone: "bg-[#F59E0B]",
    barMutedTone: "bg-[#F59E0B]/42",
    bars: [78, 84, 88, 94, 100],
  },
] as const;

const SAAS_MILESTONE_BARS = [
  { x: 28, h: 24, color: "#2447F9" },
  { x: 88, h: 32, color: "#10B981" },
  { x: 148, h: 28, color: "#F59E0B" },
  { x: 208, h: 40, color: "#8B5CF6" },
  { x: 268, h: 48, color: "#2447F9" },
  { x: 326, h: 38, color: "#10B981" },
] as const;

const SAAS_CHART_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] as const;

const SAAS_TABLE_ROWS: readonly {
  persona: AvatarPersona;
  client: string;
  plan: string;
  amount: string;
  status: string;
  statusTone: string;
}[] = [
  {
    persona: "david",
    client: "Horizon Logistics",
    plan: "Enterprise · Net 30",
    amount: "$24,800",
    status: "Paid",
    statusTone: "bg-[#DCFCE7] text-[#047857] ring-1 ring-[#10B981]/25",
  },
  {
    persona: "elena",
    client: "Northstar Health",
    plan: "Annual Retainer",
    amount: "$18,250",
    status: "Active",
    statusTone: "bg-[#DBEAFE] text-[#1D4ED8] ring-1 ring-[#2447F9]/22",
  },
  {
    persona: "maya",
    client: "Kestrel Retail",
    plan: "Q2 Renewal",
    amount: "$11,400",
    status: "Reviewing",
    statusTone: "bg-[#FEF3C7] text-[#B45309] ring-1 ring-[#F59E0B]/30",
  },
];

export function WebAppEditorialVisual({ surface: _surface }: EditorialVisualProps) {
  void _surface;
  const chartId = useId();
  const cobaltAreaId = `${chartId}-cobalt`;
  const emeraldAreaId = `${chartId}-emerald`;

  return (
    <div className="relative flex min-h-[420px] w-full flex-col overflow-hidden rounded-[22px] border border-[#2447F9]/16 bg-[linear-gradient(145deg,#E7F1FF_0%,#EEF6FF_48%,#DEF6EE_100%)] shadow-[0_34px_76px_-30px_rgba(36,71,249,0.20)] select-none sm:min-h-[500px] lg:aspect-[16/9] lg:min-h-[560px]">
      {/* Airy pastel studio light wash: sky cobalt -> mint -> soft sunlit amber */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: [
            "radial-gradient(62% 58% at 14% 16%, rgba(36, 71, 249, 0.14) 0%, transparent 68%)",
            "radial-gradient(58% 56% at 86% 84%, rgba(16, 185, 129, 0.14) 0%, transparent 68%)",
            "radial-gradient(46% 42% at 88% 14%, rgba(245, 158, 11, 0.10) 0%, transparent 66%)",
          ].join(", "),
        }}
      />

      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center p-1.5 sm:p-2.5 lg:p-3 lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover/chapter:scale-[1.01] motion-reduce:transition-none motion-reduce:lg:group-hover/chapter:scale-100">
        {/* Full-bleed browser frame with bright white & pastel SaaS interior */}
        <div className="relative flex h-full min-h-[404px] w-full flex-col overflow-hidden rounded-[16px] border border-[#2447F9]/18 bg-white shadow-[0_24px_56px_-26px_rgba(36,71,249,0.22)] ring-1 ring-white/90 sm:min-h-0">
          <BrowserChrome url="app.veltro.io/overview" tone="cool" />

          {/* SaaS application shell */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            {/* Airy pastel-cobalt / periwinkle sidebar (hidden below sm to guarantee zero overflow at 390px) */}
            <aside
              aria-hidden="true"
              className="hidden w-[146px] shrink-0 flex-col justify-between border-r border-[#2447F9]/14 bg-[#EDF3FF] px-3 py-3.5 text-[#0C1220] sm:flex lg:w-[186px] lg:px-4 lg:py-4"
            >
              <div className="space-y-4">
                {/* Veltro geometric brand mark */}
                <div className="flex items-center gap-2.5 px-1">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br from-[#3B5BFF] to-[#2447F9] shadow-[0_6px_14px_-5px_rgba(36,71,249,0.6)] lg:h-7 lg:w-7">
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 text-white"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 4.5L8 12L13 4.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.1 4.5L8 7.4L9.9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeOpacity="0.65"
                      />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-[13px] font-bold tracking-[-0.02em] text-[#0C1220] lg:text-[14.5px]">
                      Veltro
                    </span>
                    <span className="block truncate text-[8.5px] font-medium text-[#526077]">
                      Revenue OS
                    </span>
                  </div>
                </div>

                {/* 4 navigation items */}
                <nav className="space-y-1.5">
                  {SAAS_NAV_ITEMS.map(({ label, icon: Icon, active }) => (
                    <div
                      key={label}
                      className={`flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[11px] font-semibold lg:px-3 lg:text-[12px] ${
                        active
                          ? "bg-[#2447F9] text-white shadow-[0_8px_18px_-8px_rgba(36,71,249,0.7)]"
                          : "text-[#2E3F66]"
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${
                          active ? "text-white" : "text-[#4A6299]"
                        }`}
                        strokeWidth={2}
                      />
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </nav>
              </div>

              {/* Workspace footer indicator */}
              <div className="rounded-[10px] border border-[#2447F9]/16 bg-white/95 px-2.5 py-2 shadow-[0_2px_6px_rgba(36,71,249,0.06)] lg:px-3 lg:py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
                  <span className="truncate text-[10px] font-bold text-[#0C1220] lg:text-[11px]">
                    FY26 Ledger
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[8.5px] font-medium text-[#526077] lg:text-[9.5px]">
                  Live sync active · 0 issues
                </p>
              </div>
            </aside>

            {/* Luminous pure-white main workspace */}
            <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
              {/* Top app bar */}
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200/85 bg-white px-3 py-2 sm:px-4 sm:py-2.5 lg:px-5">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {/* Compact mobile logo mark when sidebar is hidden */}
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#2447F9] sm:hidden"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="h-3.5 w-3.5 text-white"
                      fill="none"
                    >
                      <path
                        d="M3 4.5L8 12L13 4.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>

                  {/* Search input */}
                  <div className="flex min-w-0 max-w-[230px] flex-1 items-center gap-2 rounded-[8px] border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-500 lg:max-w-[270px]">
                    <Search
                      className="h-3 w-3 shrink-0 text-slate-400"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="truncate text-[10px] sm:text-[11px]">
                      Search clients, invoices...
                    </span>
                  </div>
                </div>

                {/* Live notification pill + colorful team avatar stack */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
                  <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#DCFCE7]/90 px-2.5 py-1 text-[9px] font-semibold tracking-[-0.01em] text-[#047857] tabular-nums sm:text-[10px]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] animate-pulse motion-reduce:animate-none"
                    />
                    <span>+$4,800 received</span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex shrink-0 items-center -space-x-1.5"
                  >
                    {SAAS_TEAM_AVATARS.map((member) => (
                      <HumanAvatar
                        key={member.persona}
                        persona={member.persona}
                        size="xs"
                        online={member.online}
                        className="ring-white sm:h-6 sm:w-6 sm:text-[9px]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Dashboard content — bold workspace title + spacious full-stage hierarchy */}
              <div className="flex min-h-0 flex-1 flex-col gap-2.5 p-3 sm:gap-3 sm:p-4 lg:gap-3.5 lg:p-5">
                {/* Bold Workspace Title + Supporting Details */}
                <div className="flex shrink-0 items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display truncate text-[17px] leading-tight font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[21px] lg:text-[24px]">
                      Revenue Operations
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-medium text-[#526077] sm:text-[11.5px] lg:text-[12px]">
                      FY26 Q2 · 142 active enterprise accounts · Real-time billing ledger
                    </p>
                  </div>

                  <div className="hidden shrink-0 items-center gap-2 sm:flex">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-[#334155]">
                      Q2 2026
                    </span>
                    <span className="rounded-full bg-[#2447F9] px-3 py-1 text-[10px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(36,71,249,0.65)]">
                      Export Ledger
                    </span>
                  </div>
                </div>

                {/* 3 color-coded KPI cards with top accent stripes & rich sparkbars */}
                <div className="grid shrink-0 grid-cols-3 gap-2 sm:gap-3">
                  {SAAS_KPI_ITEMS.map((item) => (
                    <div
                      key={item.label}
                      className={`relative min-w-0 overflow-hidden rounded-[11px] border px-2.5 pt-2.5 pb-2 shadow-[0_1px_3px_rgba(12,18,32,0.05)] sm:px-3.5 sm:pt-3 sm:pb-2.5 lg:px-4 lg:py-3 ${item.cardTone}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] ${item.accentTone}`}
                      />

                      <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[8.5px] font-semibold text-[#475569] sm:text-[10px] lg:text-[11px]">
                          {item.label}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-1.5 py-0.5 text-[7.5px] font-bold tabular-nums sm:px-2 sm:text-[8.5px] ${item.badgeTone}`}
                        >
                          {item.badge}
                        </span>
                      </div>

                      <div className="mt-1.5 flex items-end justify-between gap-2">
                        <span className="font-display truncate text-[14px] leading-none font-bold tracking-[-0.03em] text-[#0C1220] tabular-nums sm:text-[19px] lg:text-[23px]">
                          {item.value}
                        </span>

                        {/* Mini color-coded sparkbars */}
                        <div
                          aria-hidden="true"
                          className="hidden h-5 shrink-0 items-end gap-[2.5px] sm:flex lg:h-6"
                        >
                          {item.bars.map((height, idx) => (
                            <span
                              key={idx}
                              style={{ height: `${height}%` }}
                              className={`w-[4px] rounded-full ${
                                idx >= item.bars.length - 2
                                  ? item.barTone
                                  : item.barMutedTone
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Multi-series Revenue & Retention SVG Chart */}
                <div className="flex min-h-[118px] flex-1 flex-col rounded-[12px] border border-[#2447F9]/15 bg-[#FAFCFF] px-3 py-2 shadow-[0_1px_3px_rgba(12,18,32,0.04)] sm:min-h-[145px] sm:px-4 sm:py-3">
                  <div className="flex shrink-0 items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="truncate text-[10.5px] font-bold tracking-[-0.01em] text-[#0C1220] sm:text-[12px] lg:text-[13px]">
                        Revenue &amp; Retention
                      </span>
                      <div
                        aria-hidden="true"
                        className="hidden items-center gap-2.5 text-[9px] font-medium text-[#475569] sm:flex lg:text-[10px]"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#2447F9]" />
                          Revenue
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                          Recurring
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                          Milestones
                        </span>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-[9px] font-semibold text-[#475569] tabular-nums sm:text-[10px]">
                      Jan – Jun 2026
                    </span>
                  </div>

                  <div className="relative mt-1.5 flex min-h-0 flex-1 flex-col justify-between">
                    <svg
                      viewBox="0 0 360 94"
                      preserveAspectRatio="none"
                      className="min-h-0 w-full flex-1 overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id={cobaltAreaId}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#2447F9"
                            stopOpacity="0.28"
                          />
                          <stop
                            offset="100%"
                            stopColor="#2447F9"
                            stopOpacity="0.04"
                          />
                        </linearGradient>

                        <linearGradient
                          id={emeraldAreaId}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#10B981"
                            stopOpacity="0.24"
                          />
                          <stop
                            offset="100%"
                            stopColor="#10B981"
                            stopOpacity="0.03"
                          />
                        </linearGradient>
                      </defs>

                      {/* Crisp horizontal gridlines */}
                      {[16, 40, 64].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          y1={y}
                          x2="360"
                          y2={y}
                          stroke="#0C1220"
                          strokeOpacity="0.11"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                          vectorEffect="non-scaling-stroke"
                        />
                      ))}

                      {/* High-contrast baseline axis */}
                      <line
                        x1="0"
                        y1="88"
                        x2="360"
                        y2="88"
                        stroke="#0C1220"
                        strokeOpacity="0.16"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />

                      {/* Rich vertical milestone bars */}
                      {SAAS_MILESTONE_BARS.map((bar) => (
                        <rect
                          key={bar.x}
                          x={bar.x}
                          y={88 - bar.h}
                          width="12"
                          height={bar.h}
                          rx="3.5"
                          fill={bar.color}
                          fillOpacity="0.34"
                        />
                      ))}

                      {/* Primary cobalt revenue area fill */}
                      <path
                        d="M 0 74 C 36 69, 56 54, 92 49 C 128 44, 152 52, 188 36 C 224 20, 248 24, 288 13 C 316 6, 338 11, 360 5 L 360 88 L 0 88 Z"
                        fill={`url(#${cobaltAreaId})`}
                      />

                      {/* Secondary emerald recurring retention area fill */}
                      <path
                        d="M 0 80 C 42 77, 68 67, 108 63 C 148 59, 174 60, 212 48 C 250 36, 276 38, 314 28 C 334 23, 348 24, 360 20 L 360 88 L 0 88 Z"
                        fill={`url(#${emeraldAreaId})`}
                      />

                      {/* Primary cobalt revenue curve */}
                      <path
                        d="M 0 74 C 36 69, 56 54, 92 49 C 128 44, 152 52, 188 36 C 224 20, 248 24, 288 13 C 316 6, 338 11, 360 5"
                        fill="none"
                        stroke="#2447F9"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />

                      {/* Secondary emerald recurring retention curve */}
                      <path
                        d="M 0 80 C 42 77, 68 67, 108 63 C 148 59, 174 60, 212 48 C 250 36, 276 38, 314 28 C 334 23, 348 24, 360 20"
                        fill="none"
                        stroke="#10B981"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />

                      {/* Glowing active revenue point */}
                      <g transform="translate(288, 13)">
                        <circle
                          r="9.5"
                          fill="#2447F9"
                          fillOpacity="0.26"
                          className="animate-pulse motion-reduce:animate-none"
                        />
                        <circle
                          r="4.2"
                          fill="#2447F9"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                      </g>

                      {/* Crisp emerald retention point */}
                      <circle
                        cx="288"
                        cy="34"
                        r="3.4"
                        fill="#10B981"
                        stroke="#FFFFFF"
                        strokeWidth="1.6"
                      />
                    </svg>

                    {/* Subtle month axis labels */}
                    <div
                      aria-hidden="true"
                      className="mt-1 flex shrink-0 items-center justify-between px-1 text-[8.5px] font-semibold text-[#64748B] tabular-nums sm:text-[9.5px]"
                    >
                      {SAAS_CHART_MONTHS.map((month) => (
                        <span key={month}>{month}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* High-contrast 3-row client table */}
                <div className="shrink-0 overflow-hidden rounded-[11px] border border-slate-200/95 bg-white shadow-[0_1px_3px_rgba(12,18,32,0.04)]">
                  <div className="flex items-center justify-between border-b border-[#2447F9]/10 bg-[#F4F7FF]/85 px-3 py-1.5 text-[8.5px] font-bold tracking-[0.06em] text-[#475569] uppercase sm:px-4 sm:py-2 sm:text-[9.5px]">
                    <span>Recent Accounts</span>
                    <div className="flex items-center gap-3 sm:gap-5">
                      <span>Amount</span>
                      <span className="min-w-[58px] text-center sm:min-w-[68px]">
                        Status
                      </span>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {SAAS_TABLE_ROWS.map((row) => (
                      <div
                        key={row.client}
                        className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4 sm:py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <HumanAvatar
                            persona={row.persona}
                            size="xs"
                            className="ring-1 ring-slate-200/90 sm:h-6 sm:w-6 sm:text-[9px]"
                          />
                          <div className="min-w-0">
                            <span className="block truncate text-[10.5px] font-semibold text-[#0C1220] sm:text-[11.5px] lg:text-[12px]">
                              {row.client}
                            </span>
                            <span className="hidden truncate text-[9px] font-medium text-[#64748B] md:block">
                              {row.plan}
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                          <span className="text-[10.5px] font-bold text-[#0C1220] tabular-nums sm:text-[11.5px] lg:text-[12px]">
                            {row.amount}
                          </span>
                          <span
                            className={`min-w-[58px] rounded-full px-2.5 py-0.5 text-center text-[8.5px] font-bold sm:min-w-[68px] sm:text-[9.5px] ${row.statusTone}`}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
