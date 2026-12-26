"use client";

import {
  Activity,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  HardDrive,
  HeartPulse,
  Home,
  Map,
  MapPin,
  MessageSquare,
  Radar,
  Route,
  Send,
  Truck,
  User,
} from "lucide-react";
import { HumanAvatar, type AvatarPersona } from "./HumanAvatar";

interface EditorialVisualProps {
  surface: "light" | "dark";
}

interface DispatchNote {
  id: string;
  author: string;
  persona: AvatarPersona;
  time: string;
  text: string;
  desktopOnly?: boolean;
}

const TOOLBAR_PILLS = [
  {
    label: "Map",
    icon: Map,
    className:
      "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_2px_6px_rgba(37,99,235,0.35)]",
    hideOnXs: false,
  },
  {
    label: "Routes",
    icon: Route,
    className:
      "border-[#10B981]/30 bg-[#ECFDF5] text-[#047857]",
    hideOnXs: false,
  },
  {
    label: "Hubs",
    icon: Radar,
    className:
      "border-[#F59E0B]/35 bg-[#FFFBEB] text-[#B45309]",
    hideOnXs: false,
  },
  {
    label: "Manifest",
    icon: ClipboardList,
    className:
      "border-[#7C3AED]/28 bg-[#F5F3FF] text-[#6D28D9]",
    hideOnXs: true,
  },
];

const DISPATCH_COLLABORATORS: AvatarPersona[] = ["alex", "sam", "david"];

const DISPATCH_NOTES: DispatchNote[] = [
  {
    id: "note-1",
    author: "Sami Lin",
    persona: "sam",
    time: "2m ago",
    text: "Rerouted Dallas hub — 18m saved",
  },
  {
    id: "note-2",
    author: "Alex Kim",
    persona: "alex",
    time: "9m ago",
    text: "Manifest #409 cleared customs",
  },
  {
    id: "note-3",
    author: "David Ross",
    persona: "david",
    time: "14m ago",
    text: "Atlanta bay B3 ready for arrival",
    desktopOnly: true,
  },
];

const WEEK_DAYS = [
  { label: "M", date: "21", active: false },
  { label: "T", date: "22", active: false },
  { label: "W", date: "23", active: false },
  { label: "T", date: "24", active: true },
  { label: "F", date: "25", active: false },
];

const TIME_SLOTS = [
  {
    time: "09:00 AM",
    tone: "border-[#10B981]/30 bg-[#ECFDF5] text-[#047857]",
    dot: "bg-[#10B981]",
  },
  {
    time: "10:30 AM",
    tone: "border-[#2563EB] bg-[#2563EB] text-white shadow-[0_6px_14px_-6px_rgba(37,99,235,0.7)]",
    dot: "bg-white",
  },
  {
    time: "01:15 PM",
    tone: "border-[#F05A4B]/30 bg-[#FFF1F0] text-[#C83A2B]",
    dot: "bg-[#F05A4B]",
  },
  {
    time: "03:45 PM",
    tone: "border-[#F59E0B]/35 bg-[#FFFBEB] text-[#B45309]",
    dot: "bg-[#F59E0B]",
  },
];

export function DesktopEditorialVisual({ surface }: EditorialVisualProps) {
  const isDark = surface === "dark";

  return (
    <div
      className={`relative flex min-h-[420px] w-full flex-col overflow-hidden rounded-[22px] border shadow-[0_34px_76px_-30px_rgba(15,140,121,0.20)] select-none sm:min-h-[500px] lg:aspect-[16/9] lg:min-h-[560px] ${
        isDark
          ? "border-white/20 bg-[#EAF7F2]"
          : "border-[#0F8C79]/15 bg-[#EAF7F2]"
      }`}
    >
      {/* Bright, airy pastel studio desktop wallpaper (mint #D8F5E8 + sky #DCEEFF + soft peach #FFE8D6) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(76% 72% at 14% 16%, rgba(216,245,232,0.95) 0%, rgba(216,245,232,0) 64%), radial-gradient(74% 72% at 86% 18%, rgba(220,238,255,0.95) 0%, rgba(220,238,255,0) 66%), radial-gradient(78% 72% at 54% 94%, rgba(255,232,214,0.92) 0%, rgba(255,232,214,0) 66%), linear-gradient(145deg, #D8F5E8 0%, #DCEEFF 52%, #FFE8D6 100%)",
        }}
      />

      {/* Subtle luminous studio light bloom over wallpaper */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-12 h-44 w-60 rounded-full bg-white/55 blur-3xl"
      />

      {/* Interactive hover wrapper (desktop-only gentle scale) */}
      <div className="relative flex min-h-0 w-full flex-1 items-center justify-center p-1.5 sm:p-2.5 lg:p-3 lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover/chapter:scale-[1.01] motion-reduce:transition-none motion-reduce:lg:group-hover/chapter:scale-100">
        {/* Full-bleed native desktop application window */}
        <div className="relative flex h-full min-h-[404px] w-full max-w-full flex-col overflow-hidden rounded-[16px] border border-white/90 bg-white/95 text-[#0C1220] shadow-[0_24px_56px_-24px_rgba(15,140,121,0.22),0_4px_16px_-6px_rgba(12,18,32,0.08)] backdrop-blur-sm sm:min-h-0">
          {/* Authentic OS Window Titlebar */}
          <div className="flex h-9 shrink-0 items-center justify-between gap-2 border-b border-[#0C1220]/8 bg-[#F8FAFC] px-3 sm:h-10 sm:px-4">
            {/* Close / Minimize / Expand controls */}
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-[#D44E46]/40 bg-[#EE6A5F]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#D59A29]/40 bg-[#F4BF4F]" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#3EA147]/40 bg-[#61C554]" />
            </div>

            {/* Centered Window Title */}
            <div className="min-w-0 flex-1 text-center">
              <p className="truncate text-[11px] font-semibold tracking-[-0.01em] text-[#0C1220] sm:text-[12px]">
                Cadence Dispatch — Regional Fleet Map
              </p>
            </div>

            {/* Right-side emerald Live pulse dot + Fictional Concept pill */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="hidden items-center gap-1 rounded-full bg-[#0F8C79]/12 px-2.5 py-0.5 text-[9.5px] font-semibold text-[#0F8C79] sm:inline-flex">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F8C79] opacity-65 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F8C79]" />
                </span>
                Live
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#0C1220]/10 bg-white/90 px-2 py-0.5 text-[8px] font-medium tracking-[0.1em] text-[#4E535E] uppercase sm:px-2.5 sm:text-[9px]">
                <span className="relative inline-flex h-1.5 w-1.5 sm:hidden">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F8C79] opacity-65 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F8C79]" />
                </span>
                Fictional Concept
              </span>
            </div>
          </div>

          {/* Rich Colorful Toolbar + Online Collaborator Stack */}
          <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[#0C1220]/8 bg-white/95 px-3 sm:h-11 sm:px-4">
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              {TOOLBAR_PILLS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <span
                    key={tool.label}
                    className={`items-center gap-1.5 rounded-[8px] border px-2 py-1 text-[9.5px] font-semibold sm:px-2.5 sm:py-1 sm:text-[10.5px] ${
                      tool.hideOnXs ? "hidden sm:inline-flex" : "inline-flex"
                    } ${tool.className}`}
                  >
                    <Icon className="h-3 w-3 shrink-0" strokeWidth={2.2} />
                    <span>{tool.label}</span>
                  </span>
                );
              })}
            </div>

            {/* Online Collaborator HumanAvatar Stack */}
            <div className="flex shrink-0 items-center gap-2">
              <div className="flex -space-x-1.5">
                {DISPATCH_COLLABORATORS.map((persona) => (
                  <HumanAvatar
                    key={persona}
                    persona={persona}
                    size="xs"
                    online
                    className="sm:h-6 sm:w-6 sm:text-[9px]"
                  />
                ))}
              </div>
              <span className="hidden text-[10px] font-semibold text-[#525763] md:inline">
                3 Dispatchers Online
              </span>
            </div>
          </div>

          {/* Dominant Visual Map Workspace + Live Dispatch Notes Panel */}
          <div className="flex min-h-0 flex-1 overflow-hidden">
            {/* LARGE Visual Workspace: Airy Light Cartographic Map Canvas */}
            <div className="relative min-h-[296px] min-w-0 flex-1 overflow-hidden bg-[#F2F8FC]">
              {/* Soft airy cartographic washes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(56% 52% at 22% 34%, rgba(220,238,255,0.65) 0%, rgba(220,238,255,0) 70%), radial-gradient(54% 56% at 80% 72%, rgba(231,245,238,0.85) 0%, rgba(231,245,238,0) 72%), radial-gradient(46% 44% at 48% 80%, rgba(255,232,214,0.45) 0%, rgba(255,232,214,0) 70%)",
                }}
              />

              {/* Crisp SVG Regional Logistics & Supply-Chain Route Map */}
              <svg
                viewBox="0 0 360 220"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Live regional fleet route map connecting Denver, Chicago, Dallas, and Atlanta"
              >
                <defs>
                  {/* Whisper-light Cartographic Grid Pattern (#CBD5E1) */}
                  <pattern
                    id="cadence-map-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeOpacity="0.42"
                      strokeWidth="0.65"
                    />
                  </pattern>
                  <filter
                    id="hub-pill-shadow"
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="160%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="1.5"
                      stdDeviation="1.8"
                      floodColor="#0C1220"
                      floodOpacity="0.12"
                    />
                  </filter>
                </defs>

                {/* Grid backdrop */}
                <rect width="360" height="220" fill="url(#cadence-map-grid)" />

                {/* Soft Topographic Shapes (#E3F0F8 / #E7F5EE) */}
                <path
                  d="M 28 32 C 88 22, 168 18, 258 34 C 304 42, 336 74, 332 134 C 328 176, 286 196, 224 192 C 154 188, 92 198, 46 168 C 18 148, 12 72, 28 32 Z"
                  fill="#E3F0F8"
                  fillOpacity="0.72"
                  stroke="#CBD5E1"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <path
                  d="M 142 108 C 194 94, 266 96, 314 122 C 330 132, 326 166, 294 180 C 246 198, 178 190, 146 166 C 126 150, 122 118, 142 108 Z"
                  fill="#E7F5EE"
                  fillOpacity="0.88"
                  stroke="#CBD5E1"
                  strokeOpacity="0.45"
                  strokeWidth="0.8"
                />

                {/* Whisper-Light Topographic Contour Lines */}
                <g
                  fill="none"
                  stroke="#CBD5E1"
                  strokeOpacity="0.58"
                  strokeWidth="0.8"
                >
                  <path d="M -10 56 Q 74 34, 156 58 T 370 44" />
                  <path d="M -10 112 Q 92 84, 184 114 T 370 96" />
                  <path d="M -10 168 Q 108 136, 212 164 T 370 148" />
                  <path d="M 38 -10 Q 66 96, 44 230" strokeDasharray="3 5" />
                  <path d="M 262 -10 Q 290 104, 274 230" strokeDasharray="3 5" />
                </g>

                {/* Smooth Vivid Multi-Color Bezier Freight Routes */}
                {/* 1. Electric Cobalt Express Corridor: Denver (78, 94) -> Chicago (222, 62) */}
                <path
                  d="M 78 94 C 122 52, 174 44, 222 62"
                  fill="none"
                  stroke="#2447F9"
                  strokeOpacity="0.16"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M 78 94 C 122 52, 174 44, 222 62"
                  fill="none"
                  stroke="#2447F9"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                />

                {/* 2. Warm Amber Priority Freight: Denver (78, 94) -> Dallas (164, 152) */}
                <path
                  d="M 78 94 C 98 134, 128 152, 164 152"
                  fill="none"
                  stroke="#F59E0B"
                  strokeOpacity="0.18"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 78 94 C 98 134, 128 152, 164 152"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.1"
                  strokeDasharray="5 3.5"
                  strokeLinecap="round"
                />

                {/* 3. Electric Cobalt Secondary Express: Chicago (222, 62) -> Dallas (164, 152) */}
                <path
                  d="M 222 62 C 210 104, 192 132, 164 152"
                  fill="none"
                  stroke="#2447F9"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                />

                {/* 4. Warm Amber Priority Corridor: Chicago (222, 62) -> Atlanta (296, 134) */}
                <path
                  d="M 222 62 C 262 70, 286 96, 296 134"
                  fill="none"
                  stroke="#F59E0B"
                  strokeOpacity="0.18"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 222 62 C 262 70, 286 96, 296 134"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />

                {/* 5. Emerald On-Time Active Route (#409): Dallas (164, 152) -> Atlanta (296, 134) */}
                <path
                  d="M 164 152 C 208 164, 256 158, 296 134"
                  fill="none"
                  stroke="#0F8C79"
                  strokeOpacity="0.2"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 164 152 C 208 164, 256 158, 296 134"
                  fill="none"
                  stroke="#0F8C79"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                {/* Traveling Pulse Marker along Dallas -> Atlanta Emerald Route */}
                <g transform="translate(234, 154)">
                  <circle
                    r="8.5"
                    fill="#0F8C79"
                    fillOpacity="0.22"
                    className="animate-pulse motion-reduce:animate-none"
                  />
                  <circle
                    r="4"
                    fill="#0F8C79"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                  />
                </g>

                {/* Secondary Active Freight Dot on Denver -> Chicago Cobalt Corridor */}
                <g transform="translate(148, 56)">
                  <circle
                    r="6.5"
                    fill="#2447F9"
                    fillOpacity="0.2"
                    className="animate-pulse motion-reduce:animate-none"
                  />
                  <circle
                    r="3.2"
                    fill="#2447F9"
                    stroke="#FFFFFF"
                    strokeWidth="1.4"
                  />
                </g>

                {/* 4 Crisp White Hub Pills with Dark #0C1220 Text & Colored Ring Dots */}
                {/* Hub 1: Denver (Cobalt Express) */}
                <g transform="translate(78, 94)">
                  <circle r="10.5" fill="#2447F9" fillOpacity="0.14" />
                  <circle
                    r="6"
                    fill="#FFFFFF"
                    stroke="#2447F9"
                    strokeWidth="2.1"
                  />
                  <circle r="2.3" fill="#2447F9" />
                  <g filter="url(#hub-pill-shadow)">
                    <rect
                      x="-26"
                      y="10"
                      width="52"
                      height="16"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="rgba(12,18,32,0.12)"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="-17"
                      cy="18"
                      r="2.5"
                      fill="#FFFFFF"
                      stroke="#2447F9"
                      strokeWidth="1.4"
                    />
                    <text
                      x="3"
                      y="20.8"
                      textAnchor="middle"
                      fill="#0C1220"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                    >
                      Denver
                    </text>
                  </g>
                </g>

                {/* Hub 2: Chicago (Cobalt Express) */}
                <g transform="translate(222, 62)">
                  <circle r="10.5" fill="#2447F9" fillOpacity="0.14" />
                  <circle
                    r="6"
                    fill="#FFFFFF"
                    stroke="#2447F9"
                    strokeWidth="2.1"
                  />
                  <circle r="2.3" fill="#2447F9" />
                  <g filter="url(#hub-pill-shadow)">
                    <rect
                      x="-28"
                      y="-26"
                      width="56"
                      height="16"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="rgba(12,18,32,0.12)"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="-19"
                      cy="-18"
                      r="2.5"
                      fill="#FFFFFF"
                      stroke="#2447F9"
                      strokeWidth="1.4"
                    />
                    <text
                      x="3.5"
                      y="-15.2"
                      textAnchor="middle"
                      fill="#0C1220"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                    >
                      Chicago
                    </text>
                  </g>
                </g>

                {/* Hub 3: Dallas (Warm Amber Priority) */}
                <g transform="translate(164, 152)">
                  <circle r="11" fill="#F59E0B" fillOpacity="0.18" />
                  <circle
                    r="6"
                    fill="#FFFFFF"
                    stroke="#F59E0B"
                    strokeWidth="2.1"
                  />
                  <circle r="2.3" fill="#F59E0B" />
                  <g filter="url(#hub-pill-shadow)">
                    <rect
                      x="-25"
                      y="-26"
                      width="50"
                      height="16"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="rgba(12,18,32,0.12)"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="-16"
                      cy="-18"
                      r="2.5"
                      fill="#FFFFFF"
                      stroke="#F59E0B"
                      strokeWidth="1.4"
                    />
                    <text
                      x="3"
                      y="-15.2"
                      textAnchor="middle"
                      fill="#0C1220"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                    >
                      Dallas
                    </text>
                  </g>
                </g>

                {/* Hub 4: Atlanta (Emerald On-Time) */}
                <g transform="translate(296, 134)">
                  <circle r="11.5" fill="#0F8C79" fillOpacity="0.18" />
                  <circle
                    r="6"
                    fill="#FFFFFF"
                    stroke="#0F8C79"
                    strokeWidth="2.1"
                  />
                  <circle r="2.3" fill="#0F8C79" />
                  <g filter="url(#hub-pill-shadow)">
                    <rect
                      x="-27"
                      y="-26"
                      width="54"
                      height="16"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="rgba(12,18,32,0.12)"
                      strokeWidth="0.7"
                    />
                    <circle
                      cx="-18"
                      cy="-18"
                      r="2.5"
                      fill="#FFFFFF"
                      stroke="#0F8C79"
                      strokeWidth="1.4"
                    />
                    <text
                      x="3"
                      y="-15.2"
                      textAnchor="middle"
                      fill="#0C1220"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                    >
                      Atlanta
                    </text>
                  </g>
                </g>
              </svg>

              {/* Floating Workspace Title + Live Fleet Telemetry Card (top-left) */}
              <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[calc(100%-24px)] rounded-[13px] border border-white/95 bg-white/92 px-3.5 py-2.5 shadow-[0_14px_30px_-14px_rgba(15,140,121,0.24),0_2px_8px_rgba(12,18,32,0.06)] ring-1 ring-[#0C1220]/8 backdrop-blur-md sm:top-4 sm:left-4 sm:px-4 sm:py-3">
                <div className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0F8C79] opacity-65 motion-reduce:animate-none" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0F8C79]" />
                  </span>
                  <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#0F8C79] uppercase sm:text-[9px]">
                    Live Fleet Telemetry
                  </span>
                </div>
                <p className="mt-1 font-display text-[15px] leading-tight font-bold tracking-[-0.03em] text-[#0C1220] sm:text-[18px] lg:text-[21px]">
                  Regional Corridor Control
                </p>
                <p className="mt-0.5 truncate text-[9.5px] font-medium text-[#475569] tabular-nums sm:text-[11px]">
                  14 active corridors · 98.4% on-time across 4 regional hubs
                </p>
              </div>

              {/* Compact Route Color Key (top-right on md+) */}
              <div className="pointer-events-none absolute top-4 right-4 z-10 hidden items-center gap-2.5 rounded-full border border-[#0C1220]/10 bg-white/90 px-3 py-1.5 text-[9px] font-semibold text-[#3B4254] shadow-[0_6px_16px_-8px_rgba(12,18,32,0.14)] backdrop-blur-md md:flex">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0F8C79]" />
                  On-Time
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
                  Priority
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2447F9]" />
                  Express
                </span>
              </div>

              {/* Crisp White Shipment Card (bottom-left) */}
              <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-10 flex items-center justify-between gap-2.5 rounded-[12px] border border-[#0F8C79]/22 bg-white/95 px-3 py-2 text-[#0C1220] shadow-[0_14px_30px_-12px_rgba(15,140,121,0.24),0_2px_10px_rgba(12,18,32,0.06)] backdrop-blur-md sm:right-auto sm:bottom-4 sm:left-4 sm:min-w-[295px] sm:px-3.5 sm:py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#E7F5EE] text-[#0F8C79] ring-1 ring-[#0F8C79]/20">
                    <Truck className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[10.5px] leading-tight font-bold text-[#0C1220] sm:text-[11.5px]">
                      Freight #409 · Dallas → Atlanta
                    </p>
                    <p className="mt-0.5 truncate text-[9px] font-medium text-[#0F8C79] tabular-nums sm:text-[10px]">
                      ETA 14:40 · Corridor Active · Manifest Cleared
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#E7F5EE] px-2 py-0.5 text-[8px] font-bold tracking-[0.06em] text-[#0F8C79] uppercase">
                  ON TIME
                </span>
              </div>
            </div>

            {/* Right-Hand Live Comments Panel */}
            <aside className="hidden w-[212px] shrink-0 flex-col justify-between border-l border-[#0C1220]/8 bg-white p-3 sm:flex lg:w-[258px] lg:p-3.5">
              <div className="min-h-0 flex-1 overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#17191E]/8 pb-2">
                  <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[#374151] uppercase lg:text-[10.5px]">
                    <MessageSquare
                      className="h-3 w-3 text-[#2563EB]"
                      strokeWidth={2.2}
                    />
                    Dispatch Notes
                  </span>
                  <span className="rounded-full bg-[#10B981]/12 px-2 py-0.5 text-[8.5px] font-bold text-[#047857]">
                    Live
                  </span>
                </div>

                <div className="mt-2.5 space-y-2.5">
                  {DISPATCH_NOTES.map((note) => (
                    <div
                      key={note.id}
                      className={`rounded-[10px] border border-[#17191E]/8 bg-[#FAFBFD] p-2.5 shadow-[0_1px_3px_rgba(17,19,24,0.04)] ${
                        note.desktopOnly ? "hidden lg:block" : "block"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <div className="flex min-w-0 items-center gap-2">
                          <HumanAvatar
                            persona={note.persona}
                            size="xs"
                            online
                            className="lg:h-6 lg:w-6 lg:text-[9px]"
                          />
                          <span className="truncate text-[10px] font-bold text-[#17191E] lg:text-[11px]">
                            {note.author}
                          </span>
                        </div>
                        <span className="shrink-0 text-[8.5px] text-[#7A808D] tabular-nums">
                          {note.time}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[9.5px] leading-[1.42] text-[#475569] lg:text-[10.5px]">
                        &ldquo;{note.text}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact Comment Input Bar */}
              <div className="mt-2.5 flex items-center justify-between gap-1.5 rounded-[9px] border border-[#17191E]/12 bg-white px-2.5 py-1.5 text-[9.5px] text-[#8A909E] lg:text-[10px]">
                <span className="truncate">Add dispatch note…</span>
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#2563EB] text-white">
                  <Send className="h-2.5 w-2.5" strokeWidth={2.4} />
                </span>
              </div>
            </aside>
          </div>

          {/* Authentic Bottom OS Status Bar */}
          <div className="flex h-7 shrink-0 items-center justify-between gap-2 border-t border-[#0C1220]/8 bg-[#F8FAFC] px-3 text-[9px] font-medium text-[#5A606D] sm:h-8 sm:px-4 sm:text-[10px]">
            <div className="flex min-w-0 items-center gap-2">
              <HardDrive
                className="h-3 w-3 shrink-0 text-[#0F8C79]"
                strokeWidth={2.2}
              />
              <span className="truncate">
                Local Engine · Offline-Ready · 4 Hubs Connected · Synced
              </span>
            </div>
            <span className="hidden shrink-0 font-mono text-[9.5px] text-[#7A808D] sm:inline">
              v2.4.1
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneStatusBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const fg = tone === "dark" ? "text-[#161822]" : "text-white/90";
  const barBg = tone === "dark" ? "bg-[#161822]" : "bg-white/90";
  const ringBorder = tone === "dark" ? "border-[#161822]/45" : "border-white/50";

  return (
    <div
      className={`flex items-center justify-between px-3.5 pt-2 pb-1 text-[8.5px] font-semibold tracking-tight ${fg}`}
    >
      <span className="tabular-nums">9:41</span>
      {/* Dynamic Island */}
      <span
        aria-hidden="true"
        className="h-[11px] w-[42px] rounded-full bg-[#1E2433] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
      />
      {/* Signal + Wi-Fi + Battery */}
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="flex items-end gap-[1.5px]">
          <span className={`h-[3px] w-[1.5px] rounded-full ${barBg}`} />
          <span className={`h-[4.5px] w-[1.5px] rounded-full ${barBg}`} />
          <span className={`h-[6px] w-[1.5px] rounded-full ${barBg}`} />
          <span className={`h-[7.5px] w-[1.5px] rounded-full ${barBg}`} />
        </span>
        <span
          className={`relative flex h-[7px] w-[13px] items-center rounded-[2px] border p-[1px] ${ringBorder}`}
        >
          <span className={`h-full w-[82%] rounded-[1px] ${barBg}`} />
        </span>
      </div>
    </div>
  );
}

export function MobileEditorialVisual({ surface }: EditorialVisualProps) {
  const isDark = surface === "dark";

  return (
    <div
      className={`relative flex min-h-[420px] w-full flex-col overflow-hidden rounded-[22px] border bg-[linear-gradient(145deg,#F3EEFF_0%,#EBF4FF_52%,#FFF2E8_100%)] shadow-[0_34px_76px_-30px_rgba(109,74,255,0.18)] select-none sm:min-h-[500px] lg:aspect-[16/9] lg:min-h-[560px] ${
        isDark ? "border-white/20" : "border-[#6D4AFF]/15"
      }`}
    >
      {/* Luminous airy pastel lavender-to-sky-to-peach studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(64% 64% at 16% 20%, rgba(221,214,254,0.62) 0%, rgba(221,214,254,0) 66%), radial-gradient(60% 58% at 86% 22%, rgba(186,230,253,0.58) 0%, rgba(186,230,253,0) 66%), radial-gradient(66% 62% at 62% 92%, rgba(254,215,170,0.55) 0%, rgba(254,215,170,0) 68%)",
        }}
      />

      {/* Soft ambient studio floor bounce */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-0 h-28 rounded-full bg-white/75 blur-3xl"
      />

      {/* Top Glass Product Strip */}
      <div className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-[#0C1220]/8 bg-white/65 px-4 py-2.5 backdrop-blur-md sm:px-6 sm:py-3 lg:px-8">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] bg-[#0D9488] text-white shadow-[0_6px_14px_-6px_rgba(13,148,136,0.7)]">
            <HeartPulse className="h-3.5 w-3.5" strokeWidth={2.3} />
          </span>
          <span className="truncate font-display text-[13px] font-bold tracking-[-0.02em] text-[#0C1220] sm:text-[14px]">
            Luma Health
          </span>
          <span className="hidden rounded-full border border-[#0D9488]/20 bg-[#ECFDF5] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#047857] sm:inline-block">
            iOS &amp; Android Native
          </span>
        </div>

        <span className="shrink-0 rounded-full border border-[#111318]/12 bg-white/90 px-2.5 py-0.5 text-[8.5px] font-medium tracking-[0.12em] text-[#3B4254] uppercase sm:text-[9px]">
          Fictional Concept
        </span>
      </div>

      {/* Main Full-Bleed Showcase Stage: Left Bold Product Hierarchy + Right Monumental Dual-Phone Rig */}
      <div className="relative z-10 flex min-h-0 w-full flex-1 flex-col items-center justify-between gap-5 px-4 py-4 sm:px-7 sm:py-6 lg:flex-row lg:items-center lg:gap-8 lg:px-10 lg:py-6 lg:transition-transform lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover/chapter:scale-[1.01] motion-reduce:transition-none motion-reduce:lg:group-hover/chapter:scale-100">
        {/* Left Editorial Product Summary Column */}
        <div className="flex w-full max-w-[420px] flex-col items-start lg:w-[37%] lg:max-w-[390px] lg:shrink-0">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/22 bg-white/90 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.14em] text-[#0D9488] uppercase shadow-2xs sm:text-[10px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
            Patient Care Suite · v4.2
          </span>

          <p className="mt-3 font-display text-[24px] leading-[1.05] font-bold tracking-[-0.035em] text-[#0C1220] sm:text-[32px] lg:text-[38px]">
            Care booking built for one-hand speed.
          </p>

          <p className="mt-2.5 max-w-[34ch] text-[12px] leading-[1.55] font-medium text-[#475569] sm:text-[13.5px] lg:text-[14.5px]">
            Real-time clinic slots, direct physician check-ins, and verified lab reports synced across every device.
          </p>

          {/* 2 Tactile Supporting Telemetry Cards (sm+) */}
          <div className="mt-4 hidden w-full grid-cols-2 gap-2.5 sm:grid lg:mt-5">
            <div className="rounded-[13px] border border-white/95 bg-white/90 p-3 shadow-[0_12px_26px_-14px_rgba(15,23,42,0.16)] ring-1 ring-[#0C1220]/6 backdrop-blur-md">
              <p className="font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#0D9488] uppercase">
                Next Visit
              </p>
              <p className="mt-1 font-display text-[14px] font-bold text-[#0C1220] tabular-nums">
                Today · 10:30 AM
              </p>
              <p className="mt-0.5 truncate text-[10px] font-medium text-[#526077]">
                Dr. Karim Mansour
              </p>
            </div>

            <div className="rounded-[13px] border border-white/95 bg-white/90 p-3 shadow-[0_12px_26px_-14px_rgba(15,23,42,0.16)] ring-1 ring-[#0C1220]/6 backdrop-blur-md">
              <p className="font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#B45309] uppercase">
                Lab Reports
              </p>
              <p className="mt-1 font-display text-[14px] font-bold text-[#0C1220]">
                2 Ready · Clear
              </p>
              <p className="mt-0.5 truncate text-[10px] font-medium text-[#526077]">
                Synced 4 min ago
              </p>
            </div>
          </div>
        </div>

        {/* Right Monumental Multi-Phone Stage */}
        <div className="relative flex w-full flex-1 items-center justify-center lg:h-full">
          <div className="relative flex h-[340px] w-full max-w-[300px] items-center justify-center sm:h-[404px] sm:max-w-[480px] lg:h-[462px] lg:max-w-[540px]">
            {/* SECONDARY REAR PHONE — gently tilted (-6deg), brushed silver-titanium bezel (sm+) */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 z-10 hidden w-[212px] -translate-x-[212px] -translate-y-[47%] -rotate-[6deg] scale-[0.93] rounded-[32px] border border-[#D5DCE6] bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#CBD5E1] p-[3px] shadow-[0_28px_55px_-20px_rgba(79,70,229,0.22),0_8px_18px_-10px_rgba(15,23,42,0.12)] sm:block lg:w-[238px] lg:-translate-x-[238px]"
            >
              <div className="overflow-hidden rounded-[29px] bg-[#1E2433] p-[5px]">
                <div className="flex h-[364px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#F8FAFC] text-[#141A24] lg:h-[418px]">
                  <div>
                    <PhoneStatusBar tone="dark" />
                    <div className="px-3.5 pt-1.5">
                      <p className="text-[8.5px] font-bold tracking-[0.12em] text-[#0D9488] uppercase">
                        Luma Health
                      </p>
                      <p className="mt-0.5 font-display text-[14px] font-bold tracking-[-0.02em] text-[#141A24] lg:text-[15.5px]">
                        Book Appointment
                      </p>
                    </div>

                    {/* Colorful Weekly Day Strip (M T W T F with cobalt active day) */}
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5 px-3">
                      {WEEK_DAYS.map((day) => (
                        <div
                          key={day.date}
                          className={`flex flex-col items-center rounded-[9px] py-1.5 text-center ${
                            day.active
                              ? "bg-[#2563EB] text-white shadow-[0_6px_12px_-5px_rgba(37,99,235,0.75)]"
                              : "bg-white text-[#475569] ring-1 ring-[#141A24]/8"
                          }`}
                        >
                          <span
                            className={`text-[7.5px] font-semibold ${
                              day.active ? "text-white/80" : "text-[#94A3B8]"
                            }`}
                          >
                            {day.label}
                          </span>
                          <span className="text-[10px] font-bold tabular-nums">
                            {day.date}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Multi-Hued Time-Slot Pills */}
                    <div className="mt-3 grid grid-cols-2 gap-1.5 px-3">
                      {TIME_SLOTS.map((slot) => (
                        <div
                          key={slot.time}
                          className={`flex items-center justify-center gap-1.5 rounded-[9px] border px-2 py-2 text-[9px] font-semibold tabular-nums lg:text-[9.5px] ${slot.tone}`}
                        >
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${slot.dot}`} />
                          <span>{slot.time}</span>
                        </div>
                      ))}
                    </div>

                    {/* Compact Clinic Summary */}
                    <div className="mx-3 mt-3 rounded-[10px] border border-[#141A24]/8 bg-white px-2.5 py-2">
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="font-bold text-[#141A24]">
                          Clinic Wing B · Care
                        </span>
                        <span className="font-bold text-[#0D9488]">Covered</span>
                      </div>
                      <p className="mt-0.5 text-[8px] text-[#64748B]">
                        Wellness Visit · 45 min · Direct Check-In
                      </p>
                    </div>
                  </div>

                  {/* Crisp Teal Confirmation Button & Home Indicator */}
                  <div className="px-3 pb-2.5">
                    <div className="flex items-center justify-center gap-1.5 rounded-[10px] bg-[#0D9488] py-2 text-center text-[9.5px] font-bold text-white shadow-[0_6px_14px_-6px_rgba(13,148,136,0.75)]">
                      <CheckCircle2 className="h-3 w-3" strokeWidth={2.4} />
                      <span>Confirm Slot</span>
                    </div>
                    <div className="mx-auto mt-2 h-[3.5px] w-14 rounded-full bg-[#141A24]/20" />
                  </div>
                </div>
              </div>
            </div>

            {/* PRIMARY FRONT PHONE — upright, brushed silver-titanium bezel */}
            <div className="relative z-20 w-[258px] rounded-[36px] border border-[#D5DCE6] bg-gradient-to-b from-[#FFFFFF] via-[#E2E8F0] to-[#CBD5E1] p-[3.5px] shadow-[0_32px_64px_-22px_rgba(79,70,229,0.24),0_10px_24px_-12px_rgba(15,23,42,0.14)] sm:w-[248px] sm:translate-x-[68px] lg:w-[276px] lg:translate-x-[80px]">
              <div className="overflow-hidden rounded-[32.5px] bg-[#1E2433] p-[5.5px]">
                <div className="flex h-[328px] flex-col justify-between overflow-hidden rounded-[27px] bg-[#FBFCFD] text-[#141A24] sm:h-[390px] lg:h-[444px]">
                  {/* Top App Content */}
                  <div>
                    <PhoneStatusBar tone="dark" />

                    {/* Luma Health Header: HumanAvatar + Omar Rami + Emerald Member Badge */}
                    <div className="flex items-center justify-between gap-2 px-3.5 pt-1.5 pb-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <HumanAvatar persona="maya" size="sm" online />
                        <div className="min-w-0">
                          <p className="truncate text-[11.5px] leading-tight font-bold text-[#141A24] lg:text-[12.5px]">
                            Omar Rami
                          </p>
                          <p className="truncate text-[8.5px] font-medium text-[#64748B]">
                            Luma Health
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#10B981]/14 px-2 py-0.5 text-[8px] font-bold tracking-[0.04em] text-[#047857] uppercase">
                        Member
                      </span>
                    </div>

                    {/* Vibrant Healthcare / Wellness Clinic Appointment Card */}
                    <div className="px-3">
                      <div
                        className="relative overflow-hidden rounded-[14px] p-3 text-white shadow-[0_12px_24px_-12px_rgba(13,148,136,0.65)]"
                        style={{
                          background:
                            "linear-gradient(135deg, #059669 0%, #0D9488 50%, #0284C7 100%)",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-white/18 blur-xl"
                        />

                        <div className="relative flex items-center justify-between gap-1.5">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-[8px] bg-white/18 text-white ring-1 ring-white/25 backdrop-blur-xs">
                            <HeartPulse className="h-3.5 w-3.5" strokeWidth={2.3} />
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-[7.5px] font-bold tracking-[0.05em] text-white uppercase backdrop-blur-xs">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
                            Confirmed
                          </span>
                        </div>

                        <div className="relative mt-2.5 flex items-center gap-2.5">
                          <HumanAvatar
                            persona="elena"
                            size="sm"
                            online
                            className="ring-white/80"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11.5px] leading-tight font-bold tracking-[-0.01em] lg:text-[12.5px]">
                              Dr. Karim Mansour
                            </p>
                            <p className="mt-0.5 truncate text-[8.5px] font-medium text-white/90 lg:text-[9px]">
                              Wellness Checkup · Today 10:30 AM
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 2 Colorful Quick-Action Tiles (Coral Book Visit + Emerald Care Map) */}
                    <div className="mt-2.5 grid grid-cols-2 gap-2 px-3">
                      <div className="flex items-center gap-2 rounded-[11px] border border-[#F05A4B]/20 bg-[#FFF3F1] px-2.5 py-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#F05A4B] text-white shadow-[0_4px_10px_-4px_rgba(240,90,75,0.65)]">
                          <CalendarPlus className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[9.5px] leading-tight font-bold text-[#9F2B1F]">
                            Book Visit
                          </p>
                          <p className="truncate text-[8px] text-[#C85A4E]">
                            Next slot
                          </p>
                        </div>
                      </div>

                      <div className="relative flex items-center gap-2 overflow-hidden rounded-[11px] border border-[#10B981]/25 bg-[#ECFDF5] px-2.5 py-2">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-1 -bottom-1 h-7 w-7 rounded-tl-lg border-t border-l border-[#10B981]/25 bg-[#10B981]/8"
                        />
                        <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#10B981] text-white shadow-[0_4px_10px_-4px_rgba(16,185,129,0.65)]">
                          <MapPin className="h-3.5 w-3.5" strokeWidth={2.3} />
                        </span>
                        <div className="relative min-w-0">
                          <p className="truncate text-[9.5px] leading-tight font-bold text-[#065F46]">
                            Care Map
                          </p>
                          <p className="truncate text-[8px] text-[#059669]">
                            0.4 mi · Clinic
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Compact Amber Lab Results Ready Pill */}
                    <div className="mt-2 px-3">
                      <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[#F59E0B]/30 bg-[#FFFBEB] px-2.5 py-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#F59E0B] text-white">
                            <FlaskConical className="h-3 w-3" strokeWidth={2.3} />
                          </span>
                          <span className="truncate text-[9.5px] font-bold text-[#92400E]">
                            2 Lab Results Ready
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#F59E0B]/18 px-2 py-0.5 text-[8px] font-bold text-[#B45309]">
                          View
                        </span>
                      </div>
                    </div>

                    {/* Daily Vitals Strip (sm+ for taller full-height phone balance) */}
                    <div className="mt-2 hidden px-3 sm:block">
                      <div className="flex items-center justify-between rounded-[10px] border border-[#2563EB]/16 bg-[#F4F7FF] px-2.5 py-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#2563EB] text-white">
                            <Activity className="h-3 w-3" strokeWidth={2.3} />
                          </span>
                          <div>
                            <p className="text-[9px] font-bold text-[#0C1220]">
                              Daily Vitals Synced
                            </p>
                            <p className="text-[7.5px] font-medium text-[#526077] tabular-nums">
                              68 bpm · Sleep 7h 45m
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[8px] font-bold text-[#1D4ED8]">
                          98%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Crisp 4-Icon Bottom Tab Bar with Colorful Active Indicator */}
                  <div className="border-t border-[#141A24]/8 bg-white/95 px-2.5 pt-2 pb-2">
                    <div className="grid grid-cols-4 gap-1 text-center">
                      <div className="flex flex-col items-center gap-0.5 text-[#0D9488]">
                        <span className="flex h-4.5 w-8 items-center justify-center rounded-full bg-[#0D9488]/12">
                          <Home className="h-3 w-3" strokeWidth={2.3} />
                        </span>
                        <span className="text-[7px] font-bold">Home</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-0.5 text-[#7C8798]">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.9} />
                        <span className="text-[7px] font-medium">Visits</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-0.5 text-[#7C8798]">
                        <Activity className="h-3.5 w-3.5" strokeWidth={1.9} />
                        <span className="text-[7px] font-medium">Vitals</span>
                      </div>
                      <div className="flex flex-col items-center justify-center gap-0.5 text-[#7C8798]">
                        <User className="h-3.5 w-3.5" strokeWidth={1.9} />
                        <span className="text-[7px] font-medium">Profile</span>
                      </div>
                    </div>
                    <div className="mx-auto mt-1.5 h-[3.5px] w-16 rounded-full bg-[#141A24]/18" />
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
