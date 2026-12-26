import Image from "next/image";
import {
  Activity,
  BarChart3,
  Bot,
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  Film,
  HardDrive,
  Layers,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Webhook,
} from "lucide-react";
import type { FanCardData } from "./Service3DMotion";

export const SERVICE_SPLIT_TITLES: Record<
  string,
  { bold: string; italic: string; accent: string; statementLead: string; statementItalic: string; statementSub: string }
> = {
  "website-development": {
    bold: "Website",
    italic: "development",
    accent: "#0B6E63",
    statementLead: "Your website is the first room a client walks into. We make it feel like the best work you have ever done —",
    statementItalic: "before a single word is read.",
    statementSub: "Founders and growing teams come to AIPaya when their work is stronger than their website. One focused build closes that gap.",
  },
  "web-application-development": {
    bold: "Web",
    italic: "applications",
    accent: "#2447F9",
    statementLead: "Spreadsheets and disconnected tools cost hours every week. One tailored web platform puts your operations",
    statementItalic: "in one calm place.",
    statementSub: "Role-based dashboards, client portals, and multi-tenant SaaS products engineered around how your team actually works.",
  },
  "desktop-application-development": {
    bold: "Desktop",
    italic: "software",
    accent: "#B45309",
    statementLead: "Browser tabs slow down heavy daily operations. Native Windows and macOS tools stay fast offline and",
    statementItalic: "sync cleanly when online.",
    statementSub: "Signed installers, local vaults, and responsive fleet or inventory workspaces built for all-day operational speed.",
  },
  "mobile-app-development": {
    bold: "Mobile",
    italic: "applications",
    accent: "#6D4AFF",
    statementLead: "Your customers and field teams live on their phones. Put booking, passes, and real-time updates",
    statementItalic: "right in their hands.",
    statementSub: "Unified iOS and Android apps engineered with tactile speed, offline resilience, and clean store submission readiness.",
  },
  "ai-business-automation": {
    bold: "AI & business",
    italic: "automation",
    accent: "#0F8C79",
    statementLead: "Repetitive triage and manual CRM entry drain senior hours. Guarded AI workflows handle routine steps with",
    statementItalic: "human approval where it counts.",
    statementSub: "Grounded support assistants, webhook-to-CRM pipelines, and structured operational digests with full audit logs.",
  },
  "ai-video-creative-production": {
    bold: "AI video &",
    italic: "creative",
    accent: "#C93B2B",
    statementLead: "Campaigns stall when traditional shoots take months. Art-directed commercial visuals ship in days across",
    statementItalic: "every screen format.",
    statementSub: "Product launch films, color-graded commercial spots, and 16:9, 9:16, and 1:1 paid social cutdowns built under one direction.",
  },
};

export function getServiceFanCards(slug: string): [FanCardData, FanCardData, FanCardData] {
  switch (slug) {
    case "website-development":
      return [
        {
          id: "web-corp",
          tag: "01",
          title: "Flagship Product",
          subtitle: "Hardware & industrial brand",
          accent: "#2447F9",
          bgClass: "bg-[#F4F8FD]",
          content: (
            <div className="relative flex h-full w-full flex-col justify-between p-4">
              <Image
                src="/images/preview-sona-hero.webp"
                alt="SONA S1 industrial audio product website"
                fill
                quality={88}
                sizes="390px"
                className="object-cover object-[72%_center]"
              />
              <div className="relative z-10 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-[#0C1220] uppercase">
                <span>SONA</span>
                <span className="rounded-full bg-[#0C1220] px-2.5 py-0.5 text-[8.5px] text-white">Pre-Order</span>
              </div>
              <div className="relative z-10 max-w-[180px] rounded-[12px] bg-white/90 p-3 backdrop-blur-sm">
                <p className="font-display text-[15px] font-bold leading-tight text-[#0C1220]">
                  Studio sound in aluminum.
                </p>
                <p className="mt-1 text-[10px] text-[#4A5060]">Model S1 · $420</p>
              </div>
            </div>
          ),
        },
        {
          id: "web-showcase",
          tag: "02",
          title: "Editorial Commerce",
          subtitle: "Storytelling & storefront",
          accent: "#0B6E63",
          bgClass: "bg-[#FAF6F0]",
          content: (
            <div className="relative flex h-full w-full flex-col justify-between p-4">
              <Image
                src="/images/preview-botanical-hero.webp"
                alt="Verve Botanicals editorial commerce website"
                fill
                quality={88}
                sizes="390px"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1612]/70 via-transparent to-[#1B1612]/25" />
              <div className="relative z-10 flex items-center justify-between text-[10px] font-bold tracking-[0.2em] text-white uppercase">
                <span>VERVE</span>
                <span>Shop · Rituals</span>
              </div>
              <div className="relative z-10">
                <p className="font-mono text-[8.5px] tracking-[0.14em] text-[#FDE6D2] uppercase">Small-Batch Care</p>
                <p className="mt-1 font-display text-[18px] font-bold leading-tight text-white">
                  Pure plant care for calm rituals
                </p>
              </div>
            </div>
          ),
        },
        {
          id: "web-landing",
          tag: "03",
          title: "Conversion Landing",
          subtitle: "Clear offer, fast inquiry",
          accent: "#0F8C79",
          bgClass: "bg-[linear-gradient(155deg,#F3FBF8_0%,#EAF4FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#0C1220] uppercase">
                  KOVA · CLOUD
                </span>
                <span className="rounded-full bg-[#0F8C79]/12 px-2.5 py-0.5 text-[9px] font-bold text-[#0B5D51]">
                  99.9% Uptime
                </span>
              </div>
              <div>
                <p className="font-display text-[20px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0C1220]">
                  Launch faster with zero dev bottlenecks.
                </p>
                <p className="mt-2 text-[11px] leading-relaxed text-[#363D4E]">
                  One clear value proposition, transparent pricing, and a 30-second inquiry flow.
                </p>
                <div className="mt-3.5 inline-flex rounded-full bg-[#2447F9] px-3.5 py-1.5 text-[10.5px] font-semibold text-white">
                  Request Demo →
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-[#0C1220]/8 pt-3 text-center">
                <div className="rounded-lg bg-white/85 p-2">
                  <p className="font-display text-[13px] font-bold text-[#0C1220]">0.4s</p>
                  <p className="text-[8.5px] text-[#4A5060]">First Paint</p>
                </div>
                <div className="rounded-lg bg-white/85 p-2">
                  <p className="font-display text-[13px] font-bold text-[#0F8C79]">100</p>
                  <p className="text-[8.5px] text-[#4A5060]">Mobile UX</p>
                </div>
                <div className="rounded-lg bg-white/85 p-2">
                  <p className="font-display text-[13px] font-bold text-[#2447F9]">SEO</p>
                  <p className="text-[8.5px] text-[#4A5060]">Structured</p>
                </div>
              </div>
            </div>
          ),
        },
      ];

    case "web-application-development":
      return [
        {
          id: "wa-dash",
          tag: "01",
          title: "Operations Dashboard",
          subtitle: "Live revenue & KPI telemetry",
          accent: "#2447F9",
          bgClass: "bg-[linear-gradient(155deg,#F4F8FF_0%,#E9F2FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <BarChart3 className="h-3.5 w-3.5 text-[#2447F9]" /> Veltro Analytics
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#047857]">+$4,800</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[#2447F9]/15 bg-white p-3">
                  <p className="text-[9px] font-semibold text-[#4A5060]">Collected</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0C1220]">$194,400</p>
                </div>
                <div className="rounded-xl border border-[#10B981]/20 bg-white p-3">
                  <p className="text-[9px] font-semibold text-[#4A5060]">On-Time Rate</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#047857]">99.1%</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#0C1220]/8 bg-white p-3">
                <svg viewBox="0 0 240 64" className="h-14 w-full">
                  <path d="M4 54 C 46 46, 84 40, 128 24 C 168 12, 204 16, 236 6" fill="none" stroke="#2447F9" strokeWidth="3" strokeLinecap="round" />
                  <path d="M4 58 C 52 54, 96 48, 140 36 C 180 26, 210 28, 236 20" fill="none" stroke="#10B981" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ),
        },
        {
          id: "wa-portal",
          tag: "02",
          title: "Client Portal",
          subtitle: "Invoices, approvals & files",
          accent: "#0F8C79",
          bgClass: "bg-[linear-gradient(155deg,#F2FBF7_0%,#EBF4FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-[12px] font-bold text-[#0C1220]">Client Workspace</span>
                <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[9px] font-bold text-[#1D4ED8]">3 Active</span>
              </div>
              <div className="space-y-2">
                {[
                  { name: "Horizon Logistics", amt: "$24,800", badge: "Paid", cls: "bg-[#DCFCE7] text-[#047857]" },
                  { name: "Northstar Health", amt: "$18,250", badge: "Active", cls: "bg-[#DBEAFE] text-[#1D4ED8]" },
                  { name: "Kestrel Retail", amt: "$11,400", badge: "Review", cls: "bg-[#FEF3C7] text-[#B45309]" },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between rounded-xl border border-[#0C1220]/8 bg-white px-3 py-2.5">
                    <span className="text-[11px] font-semibold text-[#0C1220]">{row.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10.5px] font-bold text-[#363D4E]">{row.amt}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[8.5px] font-bold ${row.cls}`}>{row.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[10px] font-medium text-[#4A5060]">Role-based permissions &amp; Stripe billing ready</p>
            </div>
          ),
        },
        {
          id: "wa-saas",
          tag: "03",
          title: "Multi-Tenant SaaS",
          subtitle: "Workspaces, APIs & webhooks",
          accent: "#6D4AFF",
          bgClass: "bg-[linear-gradient(155deg,#F6F3FF_0%,#EDF4FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Layers className="h-3.5 w-3.5 text-[#6D4AFF]" /> Platform Core
                </span>
                <span className="font-mono text-[9.5px] font-bold text-[#6D4AFF]">v2.4 Live</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {["Auth & RBAC", "PostgreSQL", "Webhook Sync", "Audit Logs"].map((mod) => (
                  <div key={mod} className="flex items-center gap-2 rounded-xl border border-[#6D4AFF]/15 bg-white p-3">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#6D4AFF]" />
                    <span className="text-[10.5px] font-bold text-[#0C1220]">{mod}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-white/90 px-3 py-2 font-mono text-[9.5px] text-[#363D4E]">
                POST /api/webhooks/billing · <span className="font-bold text-[#047857]">200 OK · 38ms</span>
              </div>
            </div>
          ),
        },
      ];

    case "desktop-application-development":
      return [
        {
          id: "dt-fleet",
          tag: "01",
          title: "Fleet Control Room",
          subtitle: "Live hubs & corridor routing",
          accent: "#0F8C79",
          bgClass: "bg-[linear-gradient(155deg,#F2FBF7_0%,#EBF5FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <MapPin className="h-3.5 w-3.5 text-[#0F8C79]" /> Cadence Dispatch
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#047857]">14 Routes</span>
              </div>
              <div className="relative h-32 w-full overflow-hidden rounded-xl border border-[#0F8C79]/15 bg-[#F2F8FC] p-3">
                <svg viewBox="0 0 260 110" className="h-full w-full">
                  <path d="M24 66 Q 92 14, 152 38 T 236 74" fill="none" stroke="#2447F9" strokeWidth="3" />
                  <path d="M96 86 Q 168 92, 236 74" fill="none" stroke="#0F8C79" strokeWidth="3" />
                  <circle cx="24" cy="66" r="5" fill="#2447F9" />
                  <circle cx="152" cy="38" r="5" fill="#F59E0B" />
                  <circle cx="236" cy="74" r="5" fill="#0F8C79" />
                </svg>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-[10.5px] font-semibold text-[#0C1220]">
                <span>Freight #409 · Dallas → Atlanta</span>
                <span className="text-[#0F8C79]">On Time</span>
              </div>
            </div>
          ),
        },
        {
          id: "dt-vault",
          tag: "02",
          title: "Offline Local Vault",
          subtitle: "Instant sync when connected",
          accent: "#B45309",
          bgClass: "bg-[linear-gradient(155deg,#FFFBF2_0%,#F6F8FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <HardDrive className="h-3.5 w-3.5 text-[#B45309]" /> Local Storage Engine
                </span>
                <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-bold text-[#B45309]">Offline Ready</span>
              </div>
              <div className="space-y-2">
                {["Q4_Manifest_409.pdf", "Warehouse_Stock_Sync.db", "Customs_Clearance.xlsx"].map((file) => (
                  <div key={file} className="flex items-center justify-between rounded-xl border border-[#0C1220]/8 bg-white px-3 py-2 text-[10.5px] font-semibold text-[#0C1220]">
                    <span className="truncate">{file}</span>
                    <span className="text-[#0F8C79]">Synced ✓</span>
                  </div>
                ))}
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <div className="h-full w-3/4 rounded-full bg-[#B45309]" />
              </div>
            </div>
          ),
        },
        {
          id: "dt-install",
          tag: "03",
          title: "Windows & macOS",
          subtitle: "Signed native installers",
          accent: "#2447F9",
          bgClass: "bg-[linear-gradient(155deg,#F4F8FF_0%,#F1FBF7_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Download className="h-3.5 w-3.5 text-[#2447F9]" /> Auto-Updater v2.4
                </span>
                <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[9px] font-bold text-[#1D4ED8]">Signed</span>
              </div>
              <div className="rounded-2xl border border-[#2447F9]/15 bg-white p-4 text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-[#2447F9]" />
                <p className="mt-2 font-display text-[15px] font-bold text-[#0C1220]">Zero-friction desktop rollout</p>
                <p className="mt-1 text-[10.5px] text-[#4A5060]">macOS Apple Silicon + Windows 11 builds with automatic delta updates.</p>
              </div>
              <div className="flex justify-center gap-2 text-[9.5px] font-bold text-[#363D4E]">
                <span className="rounded-full bg-white px-3 py-1">.dmg · arm64</span>
                <span className="rounded-full bg-white px-3 py-1">.exe · x64</span>
              </div>
            </div>
          ),
        },
      ];

    case "mobile-app-development":
      return [
        {
          id: "mb-book",
          tag: "01",
          title: "Booking & Schedule",
          subtitle: "One-tap slot selection",
          accent: "#6D4AFF",
          bgClass: "bg-[linear-gradient(155deg,#F6F2FF_0%,#EDF4FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Calendar className="h-3.5 w-3.5 text-[#6D4AFF]" /> Luma Booking
                </span>
                <span className="rounded-full bg-[#EDE9FE] px-2 py-0.5 text-[9px] font-bold text-[#5B21B6]">iOS &amp; Android</span>
              </div>
              <div className="rounded-2xl border border-[#6D4AFF]/15 bg-white p-3.5 shadow-2xs">
                <p className="text-[9.5px] font-bold text-[#6D4AFF] uppercase">Next Available</p>
                <p className="mt-1 font-display text-[15px] font-bold text-[#0C1220]">Dr. Karim Mansour</p>
                <p className="text-[10.5px] text-[#4A5060]">Wellness Checkup · Clinic Wing B</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
                  <span className="rounded-lg bg-[#F4F7FC] py-1.5 text-[#363D4E]">09:00</span>
                  <span className="rounded-lg bg-[#6D4AFF] py-1.5 text-white">10:30</span>
                  <span className="rounded-lg bg-[#F4F7FC] py-1.5 text-[#363D4E]">14:00</span>
                </div>
              </div>
              <div className="rounded-full bg-[#0F8C79] py-2 text-center text-[11px] font-bold text-white">
                Confirm Slot ✓
              </div>
            </div>
          ),
        },
        {
          id: "mb-pass",
          tag: "02",
          title: "Member Dashboard",
          subtitle: "Digital pass & lab status",
          accent: "#0F8C79",
          bgClass: "bg-[linear-gradient(155deg,#F2FBF7_0%,#F6F2FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-[12px] font-bold text-[#0C1220]">Omar Rami</span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#047857]">Member Pass</span>
              </div>
              <div className="rounded-2xl bg-[linear-gradient(135deg,#0F8C79_0%,#0B6E63_100%)] p-4 text-white">
                <p className="text-[9px] font-semibold tracking-[0.12em] text-white/80 uppercase">Confirmed Visit</p>
                <p className="mt-1 font-display text-[16px] font-bold">Today · 10:30 AM</p>
                <p className="mt-1 text-[10.5px] text-white/85">Check-in code synced offline</p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#F59E0B]/25 bg-[#FFFBF2] px-3 py-2 text-[10.5px] font-bold text-[#92400E]">
                <span>2 Lab Results Ready</span>
                <span>View →</span>
              </div>
            </div>
          ),
        },
        {
          id: "mb-vitals",
          tag: "03",
          title: "Field & Live Sync",
          subtitle: "Offline cache & push alerts",
          accent: "#2447F9",
          bgClass: "bg-[linear-gradient(155deg,#EDF4FF_0%,#FFF4EC_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Activity className="h-3.5 w-3.5 text-[#2447F9]" /> Live Telemetry
                </span>
                <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[9px] font-bold text-[#1D4ED8]">Synced</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white p-3">
                  <p className="text-[9px] text-[#4A5060]">Check-ins</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0C1220]">12 / 12</p>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <p className="text-[9px] text-[#4A5060]">Offline Queue</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0F8C79]">0 Pending</p>
                </div>
              </div>
              <p className="rounded-xl bg-white px-3 py-2 text-[10.5px] font-medium text-[#363D4E]">
                App Store &amp; Google Play submission ready from one codebase.
              </p>
            </div>
          ),
        },
      ];

    case "ai-business-automation":
      return [
        {
          id: "ai-triage",
          tag: "01",
          title: "Lead & CRM Triage",
          subtitle: "Webhook → AI → CRM sync",
          accent: "#2447F9",
          bgClass: "bg-[linear-gradient(155deg,#FEFCF3_0%,#F2F6FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Webhook className="h-3.5 w-3.5 text-[#F59E0B]" /> Workflow Graph
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#047857]">Active</span>
              </div>
              <div className="space-y-2">
                {[
                  { icon: Webhook, label: "Webhook · POST /lead", ms: "140ms", col: "#F59E0B" },
                  { icon: Bot, label: "AI Agent · Qualify & Route", ms: "280ms", col: "#2447F9" },
                  { icon: CheckCircle2, label: "CRM Sync + Team Alert", ms: "165ms", col: "#0F8C79" },
                ].map((n) => (
                  <div key={n.label} className="flex items-center justify-between rounded-xl border border-[#0C1220]/8 bg-white px-3 py-2">
                    <span className="flex items-center gap-2 text-[10.5px] font-bold text-[#0C1220]">
                      <n.icon className="h-3.5 w-3.5" style={{ color: n.col }} />
                      {n.label}
                    </span>
                    <span className="font-mono text-[9.5px] font-semibold text-[#4A5060]">{n.ms}</span>
                  </div>
                ))}
              </div>
              <p className="font-mono text-[9.5px] font-bold text-[#047857]">Run #8429 · 4/4 Passed · 680ms</p>
            </div>
          ),
        },
        {
          id: "ai-support",
          tag: "02",
          title: "Grounded Support",
          subtitle: "Verified docs + guardrails",
          accent: "#0F8C79",
          bgClass: "bg-[linear-gradient(155deg,#F2FBF7_0%,#FEFCF3_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Cpu className="h-3.5 w-3.5 text-[#0F8C79]" /> Knowledge Copilot
                </span>
                <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-bold text-[#047857]">Cited</span>
              </div>
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white p-3 text-[10.5px] text-[#363D4E]">
                  <span className="font-bold text-[#0C1220]">Ticket #8429 (Tariq B.):</span> Drafted verified answer from policy docs with confidence score.
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#0F8C79]/20 bg-[#EDFBF5] px-3 py-2 text-[10px] font-bold text-[#0B5D51]">
                  <span>Human Approval Gate</span>
                  <span>Ready to Send</span>
                </div>
              </div>
              <p className="text-[10px] text-[#4A5060]">Zero hallucinations — strictly bounded to approved tools</p>
            </div>
          ),
        },
        {
          id: "ai-digest",
          tag: "03",
          title: "Morning Ops Digest",
          subtitle: "Automated daily summaries",
          accent: "#D97706",
          bgClass: "bg-[linear-gradient(155deg,#FFF8EB_0%,#F2F6FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D97706]" /> 08:00 AM Brief
                </span>
                <span className="font-mono text-[9.5px] font-bold text-[#D97706]">Daily</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-white p-3">
                  <p className="text-[9px] text-[#4A5060]">Qualified Leads</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0C1220]">18 New</p>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <p className="text-[9px] text-[#4A5060]">Auto-Resolved</p>
                  <p className="mt-1 font-display text-[18px] font-bold text-[#0F8C79]">92%</p>
                </div>
              </div>
              <div className="rounded-xl bg-white px-3 py-2 text-[10px] font-semibold text-[#363D4E]">
                Delivered to Slack &amp; Email every morning automatically.
              </div>
            </div>
          ),
        },
      ];

    default:
      return [
        {
          id: "vid-master",
          tag: "01",
          title: "16:9 Brand Film",
          subtitle: "Color-graded 4K cinema",
          accent: "#C93B2B",
          bgClass: "bg-[#FFF4F4]",
          content: (
            <div className="relative flex h-full w-full flex-col justify-between p-4">
              <Image
                src="/images/preview-arch-desert.webp"
                alt="Desert architectural commercial film still"
                fill
                quality={88}
                sizes="390px"
                className="object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181210]/70 via-transparent to-transparent" />
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#C93B2B]">
                  ● PGM · 4K
                </span>
                <span className="rounded bg-[#0C1220]/75 px-2 py-0.5 font-mono text-[9px] text-white">
                  00:08:14:09
                </span>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-white">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C93B2B]">
                  <Play className="h-3.5 w-3.5 fill-white" />
                </span>
                <span className="font-display text-[14px] font-bold">Launch Cut · LUT 02 Warm</span>
              </div>
            </div>
          ),
        },
        {
          id: "vid-product",
          tag: "02",
          title: "Product Launch Spot",
          subtitle: "Studio lighting & motion",
          accent: "#2447F9",
          bgClass: "bg-[#F4F8FD]",
          content: (
            <div className="relative flex h-full w-full flex-col justify-between p-4">
              <Image
                src="/images/preview-sona-hero.webp"
                alt="Industrial hardware product commercial frame"
                fill
                quality={88}
                sizes="390px"
                className="object-cover object-[72%_center]"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#2447F9]">
                  STORYBOARD 02
                </span>
              </div>
              <div className="relative z-10 rounded-xl bg-white/92 p-3 backdrop-blur-sm">
                <p className="font-display text-[14px] font-bold text-[#0C1220]">30s Product Reveal</p>
                <p className="text-[10px] text-[#4A5060]">Voiceover · Sound Design · Captions</p>
              </div>
            </div>
          ),
        },
        {
          id: "vid-social",
          tag: "03",
          title: "Multi-Format Cutdowns",
          subtitle: "16:9, 9:16 & 1:1 exports",
          accent: "#C93B2B",
          bgClass: "bg-[linear-gradient(155deg,#FFF5F5_0%,#F8F5FF_100%)]",
          content: (
            <div className="flex h-full flex-col justify-between p-4.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-display text-[12px] font-bold text-[#0C1220]">
                  <Film className="h-3.5 w-3.5 text-[#C93B2B]" /> Campaign Mastering
                </span>
                <span className="rounded-full bg-[#FEE2E2] px-2 py-0.5 text-[9px] font-bold text-[#B91C1C]">3 Ratios</span>
              </div>
              <div className="flex items-end justify-center gap-3 py-2">
                <div className="flex h-16 w-24 items-center justify-center rounded-lg border border-[#C93B2B]/25 bg-white font-mono text-[10px] font-bold text-[#0C1220]">
                  16:9
                </div>
                <div className="flex h-24 w-14 items-center justify-center rounded-lg border border-[#2447F9]/30 bg-[#EEF3FF] font-mono text-[10px] font-bold text-[#2447F9]">
                  9:16
                </div>
                <div className="flex h-18 w-18 items-center justify-center rounded-lg border border-[#0F8C79]/25 bg-[#EDFBF5] font-mono text-[10px] font-bold text-[#0F8C79]">
                  1:1
                </div>
              </div>
              <p className="text-center text-[10px] font-medium text-[#4A5060]">Ready for YouTube, Reels, LinkedIn &amp; paid ads</p>
            </div>
          ),
        },
      ];
  }
}

