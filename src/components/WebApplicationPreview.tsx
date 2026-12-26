"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lock,
  Pause,
  Play,
  Search,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";

type WorkspaceTab = "overview" | "clients" | "team" | "invoices";
type Timeframe = "7d" | "30d" | "90d";
type ClientStatus = "pending" | "active";
type RoleKey = "admin" | "ops" | "portal";

interface ClientAccount {
  id: string;
  code: string;
  org: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  avatarRing: string;
  plan: string;
  mrr: string;
  scope: string;
  location: string;
  manager: string;
  updatedAt: string;
  status: ClientStatus;
}

const INITIAL_CLIENTS: ClientAccount[] = [
  {
    id: "client-409",
    code: "VT-409",
    org: "Horizon Logistics",
    initials: "HL",
    avatarBg: "#EEF2FF",
    avatarText: "#3730A3",
    avatarRing: "#C7D2FE",
    plan: "Enterprise",
    mrr: "$4,800/mo",
    scope: "Warehouse scheduling & dispatch",
    location: "Austin, TX",
    manager: "Daniel Brooks",
    updatedAt: "2m ago",
    status: "pending",
  },
  {
    id: "client-410",
    code: "VT-410",
    org: "Kestrel Health Group",
    initials: "KH",
    avatarBg: "#F0FDFA",
    avatarText: "#115E59",
    avatarRing: "#99F6E4",
    plan: "Growth",
    mrr: "$2,400/mo",
    scope: "Clinic bookings & patient billing",
    location: "Seattle, WA",
    manager: "Nadia Chen",
    updatedAt: "18m ago",
    status: "pending",
  },
  {
    id: "client-408",
    code: "VT-408",
    org: "Meridian Supply Co",
    initials: "MS",
    avatarBg: "#FFFBEB",
    avatarText: "#92400E",
    avatarRing: "#FDE68A",
    plan: "Enterprise",
    mrr: "$6,200/mo",
    scope: "Supplier orders & invoice tracking",
    location: "Chicago, IL",
    manager: "Marcus Grant",
    updatedAt: "Today · 09:40",
    status: "active",
  },
  {
    id: "client-407",
    code: "VT-407",
    org: "Alder & Pine Retail",
    initials: "AP",
    avatarBg: "#FDF2F8",
    avatarText: "#9D174D",
    avatarRing: "#FBCFE8",
    plan: "Scale",
    mrr: "$1,950/mo",
    scope: "Wholesale buyer portal",
    location: "Denver, CO",
    manager: "Tariq Bennett",
    updatedAt: "Today · 08:15",
    status: "active",
  },
];

const INITIAL_PERMISSIONS: Record<
  RoleKey,
  {
    label: string;
    members: string;
    desc: string;
    grants: Record<string, { enabled: boolean; scope: string }>;
  }
> = {
  admin: {
    label: "Company Admin",
    members: "3 members",
    desc: "Full access to billing, team permissions, and workspace settings",
    grants: {
      "Billing & Invoices": { enabled: true, scope: "Full Access" },
      "Client Approvals": { enabled: true, scope: "Approve & Edit" },
      "Team Management": { enabled: true, scope: "Invite & Remove" },
      "Monthly Reports": { enabled: true, scope: "Export PDF & CSV" },
    },
  },
  ops: {
    label: "Operations Team",
    members: "9 members",
    desc: "Day-to-day client onboarding, approvals, and account updates",
    grants: {
      "Billing & Invoices": { enabled: false, scope: "View Only" },
      "Client Approvals": { enabled: true, scope: "Approve & Edit" },
      "Team Management": { enabled: false, scope: "Restricted" },
      "Monthly Reports": { enabled: true, scope: "Export PDF & CSV" },
    },
  },
  portal: {
    label: "Client Portal",
    members: "142 clients",
    desc: "Private self-service portal for each client to view their own invoices and projects",
    grants: {
      "Billing & Invoices": { enabled: true, scope: "Own Invoices Only" },
      "Client Approvals": { enabled: false, scope: "Restricted" },
      "Team Management": { enabled: false, scope: "Restricted" },
      "Monthly Reports": { enabled: true, scope: "Own Activity" },
    },
  },
};

const INVOICE_LIST: {
  id: string;
  client: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  avatarRing: string;
  amount: string;
  date: string;
  timestamp: string;
  status: "Paid" | "Scheduled" | "Reviewing";
}[] = [
  {
    id: "INV-2048",
    client: "Meridian Supply Co",
    initials: "MS",
    avatarBg: "#FFFBEB",
    avatarText: "#92400E",
    avatarRing: "#FDE68A",
    amount: "$6,200.00",
    date: "Due Dec 28",
    timestamp: "Today · 09:40",
    status: "Paid",
  },
  {
    id: "INV-2049",
    client: "Horizon Logistics",
    initials: "HL",
    avatarBg: "#EEF2FF",
    avatarText: "#3730A3",
    avatarRing: "#C7D2FE",
    amount: "$4,800.00",
    date: "Auto-debit Jan 02",
    timestamp: "18m ago",
    status: "Scheduled",
  },
  {
    id: "INV-2050",
    client: "Kestrel Health Group",
    initials: "KH",
    avatarBg: "#F0FDFA",
    avatarText: "#115E59",
    avatarRing: "#99F6E4",
    amount: "$2,400.00",
    date: "PO verification",
    timestamp: "2m ago",
    status: "Reviewing",
  },
];

const CHART_DATA: Record<
  Timeframe,
  {
    revenue: string;
    delta: string;
    response: string;
    revenueBars: number[];
    clientBars: number[];
    rateBars: number[];
    line: string;
    baseline: string;
    area: string;
    points: { x: number; y: number }[];
    labels: string[];
  }
> = {
  "7d": {
    revenue: "$48,920",
    delta: "+11.4%",
    response: "98.6%",
    revenueBars: [42, 54, 48, 66, 74, 88],
    clientBars: [58, 62, 66, 72, 76, 84],
    rateBars: [78, 82, 80, 88, 90, 94],
    line: "M 0 66 C 46 62, 68 48, 114 44 C 160 40, 198 50, 246 30 C 294 12, 338 22, 388 12",
    baseline: "M 0 74 C 58 72, 110 64, 178 60 C 242 56, 310 46, 388 38",
    area: "M 0 66 C 46 62, 68 48, 114 44 C 160 40, 198 50, 246 30 C 294 12, 338 22, 388 12 L 388 86 L 0 86 Z",
    points: [
      { x: 114, y: 44 },
      { x: 246, y: 30 },
      { x: 388, y: 12 },
    ],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  "30d": {
    revenue: "$194,400",
    delta: "+18.2%",
    response: "99.1%",
    revenueBars: [36, 48, 56, 68, 80, 96],
    clientBars: [52, 60, 68, 74, 84, 92],
    rateBars: [82, 85, 88, 90, 94, 96],
    line: "M 0 72 C 50 66, 86 58, 134 46 C 182 34, 222 38, 272 24 C 318 10, 354 16, 388 8",
    baseline: "M 0 78 C 68 74, 136 66, 204 58 C 268 50, 330 42, 388 32",
    area: "M 0 72 C 50 66, 86 58, 134 46 C 182 34, 222 38, 272 24 C 318 10, 354 16, 388 8 L 388 86 L 0 86 Z",
    points: [
      { x: 134, y: 46 },
      { x: 272, y: 24 },
      { x: 388, y: 8 },
    ],
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
  },
  "90d": {
    revenue: "$562,850",
    delta: "+29.6%",
    response: "99.4%",
    revenueBars: [30, 44, 58, 72, 86, 100],
    clientBars: [46, 56, 66, 78, 88, 98],
    rateBars: [84, 88, 90, 93, 96, 98],
    line: "M 0 76 C 56 72, 96 60, 148 48 C 200 36, 240 28, 290 20 C 334 12, 360 12, 388 6",
    baseline: "M 0 80 C 80 76, 152 68, 224 58 C 292 48, 342 40, 388 28",
    area: "M 0 76 C 56 72, 96 60, 148 48 C 200 36, 240 28, 290 20 C 334 12, 360 12, 388 6 L 388 86 L 0 86 Z",
    points: [
      { x: 148, y: 48 },
      { x: 290, y: 20 },
      { x: 388, y: 6 },
    ],
    labels: ["October", "November", "December"],
  },
};

/** Compact inline micro-bar sparkline for KPI cards */
function KpiSparkline({
  bars,
  accent,
}: {
  bars: number[];
  accent: string;
}) {
  return (
    <div
      className="flex h-4 items-end gap-[2px]"
      aria-hidden="true"
    >
      {bars.map((val, idx) => {
        const isLast = idx === bars.length - 1;
        return (
          <span
            key={idx}
            className="w-[3px] rounded-full transition-all duration-500"
            style={{
              height: `${Math.max(24, val)}%`,
              backgroundColor: isLast ? accent : `${accent}40`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Refined live status pill with optional subtle pulsing indicator */
function StatusBadge({
  label,
  tone,
  reducedMotion,
}: {
  label: "Paid" | "Scheduled" | "Reviewing" | "Active";
  tone: "emerald" | "sky" | "amber";
  reducedMotion: boolean;
}) {
  const styles = {
    emerald: {
      pill: "bg-[#ECFDF5] text-[#059669] ring-[#A7F3D0]",
      dot: "bg-[#10B981]",
    },
    sky: {
      pill: "bg-[#F0F9FF] text-[#0369A1] ring-[#BAE6FD]",
      dot: "bg-[#0EA5E9]",
    },
    amber: {
      pill: "bg-[#FFFBEB] text-[#B45309] ring-[#FDE68A]",
      dot: "bg-[#F59E0B]",
    },
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ring-1 ${styles.pill}`}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        {!reducedMotion && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${styles.dot}`}
          />
        )}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${styles.dot}`} />
      </span>
      <span>{label}</span>
    </span>
  );
}

const TAB_PATHS: Record<WorkspaceTab, string> = {
  overview: "app.veltro.io/overview",
  clients: "app.veltro.io/clients",
  team: "app.veltro.io/team-access",
  invoices: "app.veltro.io/invoices",
};

/** Bespoke Veltro Geometric Brand Mark */
function VeltroLogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="7" fill="#0F172A" />
      <path
        d="M7.5 8.5L13.1 20.5H15.2L20.5 8.5H17.4L14.2 16.2L10.8 8.5H7.5Z"
        fill="#FFFFFF"
      />
      <circle cx="19.8" cy="18.8" r="2.2" fill="#0D9488" />
    </svg>
  );
}

interface WebApplicationPreviewProps {
  className?: string;
}

export function WebApplicationPreview({
  className = "",
}: WebApplicationPreviewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualInteracted, setManualInteracted] = useState(false);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("overview");
  const [timeframe, setTimeframe] = useState<Timeframe>("30d");
  const [clients, setClients] = useState<ClientAccount[]>(INITIAL_CLIENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ClientStatus>("all");
  const [inspectedClient, setInspectedClient] = useState<ClientAccount | null>(
    null
  );
  const [selectedRole, setSelectedRole] = useState<RoleKey>("ops");
  const [permissions, setPermissions] = useState(INITIAL_PERMISSIONS);
  const [policySaved, setPolicySaved] = useState(false);
  const [remindedId, setRemindedId] = useState<string | null>(null);
  const [autoStep, setAutoStep] = useState(0);
  const [chartDrawn, setChartDrawn] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) setChartDrawn(true);
    };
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

  // Smooth chart draw-in when Overview enters viewport
  useEffect(() => {
    if (reducedMotion) {
      setChartDrawn(true);
      return;
    }
    if (!inView || activeTab !== "overview") {
      return;
    }
    const id = window.setTimeout(() => setChartDrawn(true), 140);
    return () => window.clearTimeout(id);
  }, [inView, activeTab, reducedMotion]);

  useEffect(() => {
    if (
      reducedMotion ||
      !inView ||
      isHovered ||
      userPaused ||
      manualInteracted
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const next = (autoStep + 1) % 3;
      setAutoStep(next);
      setActiveTab("overview");
      if (next === 0) {
        setTimeframe("30d");
        setClients(INITIAL_CLIENTS);
      } else if (next === 1) {
        setTimeframe("90d");
      } else {
        setTimeframe("90d");
        setClients((prev) =>
          prev.map((c) =>
            c.id === "client-409" ? { ...c, status: "active" } : c
          )
        );
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [autoStep, inView, isHovered, userPaused, manualInteracted, reducedMotion]);

  const pendingCount = clients.filter((c) => c.status === "pending").length;
  const activeCount = clients.filter((c) => c.status === "active").length;
  const totalClients =
    (timeframe === "7d" ? 138 : timeframe === "30d" ? 140 : 156) + activeCount;
  const chart = CHART_DATA[timeframe];

  const filteredClients = clients.filter((c) => {
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.org.toLowerCase().includes(q) ||
      c.plan.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleSelectTab = (tab: WorkspaceTab) => {
    setManualInteracted(true);
    setInspectedClient(null);
    setActiveTab(tab);
  };

  const handleUpdateStatus = (id: string, status: ClientStatus) => {
    setManualInteracted(true);
    setClients((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    setInspectedClient((prev) =>
      prev && prev.id === id ? { ...prev, status } : prev
    );
  };

  const handleTogglePermission = (role: RoleKey, key: string) => {
    setManualInteracted(true);
    setPolicySaved(true);
    setPermissions((prev) => ({
      ...prev,
      [role]: {
        ...prev[role],
        grants: {
          ...prev[role].grants,
          [key]: {
            ...prev[role].grants[key],
            enabled: !prev[role].grants[key].enabled,
          },
        },
      },
    }));
    window.setTimeout(() => setPolicySaved(false), 1800);
  };

  const handleSendReminder = (id: string) => {
    setManualInteracted(true);
    setRemindedId(id);
    window.setTimeout(() => {
      setRemindedId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  const handleToggleAuto = () => {
    if (userPaused || manualInteracted) {
      setUserPaused(false);
      setManualInteracted(false);
      setActiveTab("overview");
      setInspectedClient(null);
    } else {
      setUserPaused(true);
    }
  };

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full ${className}`}
    >
      {/* Outer AIPaya Studio Frame — Refined Warm Ivory Bezel */}
      <div className="hero-stage-enter relative overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#FAF7F2] p-3 shadow-[0_36px_80px_-28px_rgba(15,23,42,0.22),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-4">
        {/* Clean Interactive Controls */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <VeltroLogoMark className="h-5 w-5" />
            <span className="text-[12px] font-semibold tracking-[-0.01em] text-[#1E2433]">
              Veltro Client &amp; Billing Platform
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <div
              className="inline-flex rounded-full border border-[#111318]/12 bg-white p-0.5 shadow-2xs"
              role="tablist"
              aria-label="Veltro application views"
            >
              {(
                [
                  { id: "overview", label: "Overview" },
                  { id: "clients", label: "Clients" },
                  { id: "invoices", label: "Invoices" },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectTab(tab.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                      selected
                        ? "bg-[#0F172A] text-white shadow-2xs"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={handleToggleAuto}
                aria-label={
                  userPaused || manualInteracted
                    ? "Resume live showcase"
                    : "Pause live showcase"
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#111318]/12 bg-white text-[#1E2433] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
              >
                {userPaused || manualInteracted ? (
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Luxury Light-Mode Commercial SaaS Window */}
        <div className="overflow-hidden rounded-[15px] border border-[#0F172A]/12 bg-[#F6F8FB] shadow-[0_24px_52px_-22px_rgba(15,23,42,0.22)]">
          {/* Refined Browser Chrome */}
          <div className="flex h-10 items-center justify-between gap-3 border-b border-[#E6EAF0] bg-[#FFFFFF] px-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDA4AF]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FDE047]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#6EE7B7]" />
            </div>

            <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-[#E6EAF0] bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-medium text-[#475569]">
              <Lock className="h-3 w-3 shrink-0 text-[#0D9488]" aria-hidden="true" />
              <span className="truncate font-mono text-[10.5px]">
                {TAB_PATHS[activeTab]}
              </span>
            </div>

            <span className="hidden rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] sm:inline">
              Fictional Concept
            </span>
          </div>

          {/* Spacious SaaS Workspace */}
          <div className="relative grid min-h-[508px] w-full grid-cols-1 overflow-hidden bg-[#F6F8FB] text-[#0F172A] sm:h-[512px] sm:min-h-0 sm:grid-cols-12">
            {/* Refined Left Sidebar */}
            <aside className="flex flex-wrap items-center justify-between border-b border-[#E6EAF0] bg-[#FFFFFF] px-3.5 py-3 sm:col-span-3 sm:flex-col sm:flex-nowrap sm:items-stretch sm:justify-between sm:border-r sm:border-b-0 sm:py-4.5">
              <div className="w-full">
                <div className="hidden items-center gap-2.5 border-b border-[#F1F5F9] px-1.5 pb-4 sm:flex">
                  <VeltroLogoMark className="h-7 w-7 shrink-0" />
                  <div className="min-w-0">
                    <span className="block truncate font-display text-[14.5px] font-bold tracking-[-0.025em] text-[#0F172A]">
                      Veltro
                    </span>
                    <span className="block truncate text-[10.5px] font-medium text-[#64748B]">
                      Client Operations
                    </span>
                  </div>
                </div>

                <nav
                  className="grid grid-cols-2 gap-1.5 sm:mt-4 sm:flex sm:flex-col sm:items-stretch sm:gap-1"
                  aria-label="Veltro navigation"
                >
                  {(
                    [
                      { id: "overview", label: "Overview", icon: Activity },
                      {
                        id: "clients",
                        label: "Clients",
                        icon: ClipboardCheck,
                        badge: pendingCount,
                      },
                      { id: "invoices", label: "Invoices", icon: FileText },
                      { id: "team", label: "Team Access", icon: ShieldCheck },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTab(item.id)}
                        className={`flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 text-[12px] font-semibold transition-all duration-200 ${
                          active
                            ? "bg-[#F1F5F9] text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.05)] ring-1 ring-[#E2E8F0]"
                            : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                              active ? "text-[#0D9488]" : "text-[#94A3B8]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        {"badge" in item && item.badge > 0 && (
                          <span className="rounded-full bg-[#0D9488] px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="hidden rounded-[11px] border border-[#E6EAF0] bg-[#F8FAFC] p-3 sm:block">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[9.5px] font-bold text-white">
                    SL
                  </span>
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold text-[#0F172A]">
                      Sami Lin
                    </span>
                    <span className="block truncate text-[9.5px] text-[#64748B]">
                      Workspace Admin
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Stage */}
            <div className="relative flex flex-col justify-between overflow-y-auto p-4 sm:col-span-9 sm:p-6">
              {/* VIEW 1: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div>
                        <h3 className="font-display text-[18px] font-bold tracking-[-0.025em] text-[#0F172A] sm:text-[21px]">
                          Business Overview
                        </h3>
                        <p className="mt-0.5 text-[11.5px] text-[#64748B]">
                          Recurring revenue rhythm and client onboarding status
                        </p>
                      </div>

                      <div className="inline-flex rounded-[10px] border border-[#E6EAF0] bg-white p-0.5 shadow-2xs">
                        {(["7d", "30d", "90d"] as const).map((tf) => (
                          <button
                            key={tf}
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setTimeframe(tf);
                            }}
                            className={`rounded-[8px] px-2.5 py-1 text-[10.5px] font-semibold uppercase transition-all duration-200 ${
                              timeframe === tf
                                ? "bg-[#0F172A] text-white shadow-2xs"
                                : "text-[#64748B] hover:text-[#0F172A]"
                            }`}
                          >
                            {tf}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3 Elevated Luxury KPI Cards */}
                    <div className="mt-4 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 sm:gap-3">
                      <div className="rounded-[13px] border border-[#E6EAF0] bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-16px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_12px_24px_-16px_rgba(15,23,42,0.18)] sm:p-3.5">
                        <span className="block truncate text-[10.5px] font-medium text-[#64748B]">
                          Collected Revenue
                        </span>
                        <span className="mt-1.5 block font-display text-[15px] font-bold tracking-[-0.03em] text-[#0F172A] tabular-nums min-[412px]:text-[16.5px] sm:text-[21px]">
                          {chart.revenue}
                        </span>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span className="inline-block rounded-full bg-[#ECFDF5] px-1.5 py-0.5 text-[9.5px] font-semibold text-[#059669] sm:px-2 sm:text-[10px]">
                            {chart.delta}
                          </span>
                          <KpiSparkline bars={chart.revenueBars} accent="#0D9488" />
                        </div>
                      </div>

                      <div className="rounded-[13px] border border-[#E6EAF0] bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-16px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_12px_24px_-16px_rgba(15,23,42,0.18)] sm:p-3.5">
                        <span className="block truncate text-[10.5px] font-medium text-[#64748B]">
                          Active Clients
                        </span>
                        <span className="mt-1.5 block font-display text-[15px] font-bold tracking-[-0.03em] text-[#0F172A] tabular-nums min-[412px]:text-[16.5px] sm:text-[21px]">
                          {totalClients}
                        </span>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span className="truncate text-[9.5px] font-medium text-[#0D9488] sm:text-[10px]">
                            {pendingCount === 0
                              ? "All active"
                              : `${pendingCount} reviewing`}
                          </span>
                          <KpiSparkline bars={chart.clientBars} accent="#2563EB" />
                        </div>
                      </div>

                      <div className="rounded-[13px] border border-[#E6EAF0] bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-16px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_12px_24px_-16px_rgba(15,23,42,0.18)] sm:p-3.5">
                        <span className="block truncate text-[10.5px] font-medium text-[#64748B]">
                          On-Time Rate
                        </span>
                        <span className="mt-1.5 block font-display text-[15px] font-bold tracking-[-0.03em] text-[#0F172A] tabular-nums min-[412px]:text-[16.5px] sm:text-[21px]">
                          {chart.response}
                        </span>
                        <div className="mt-1.5 flex items-center justify-between gap-1">
                          <span className="truncate text-[9.5px] text-[#64748B] sm:text-[10px]">
                            Auto-collect
                          </span>
                          <KpiSparkline bars={chart.rateBars} accent="#059669" />
                        </div>
                      </div>
                    </div>

                    {/* Refined Dual-Curve Financial Chart with Animated Draw-In */}
                    <div className="mt-3.5 rounded-[14px] border border-[#E6EAF0] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_24px_-18px_rgba(15,23,42,0.14)]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-semibold tracking-[-0.01em] text-[#0F172A]">
                            Recurring Billing Growth
                          </span>
                          <span className="hidden rounded-full bg-[#F8FAFC] px-2 py-0.5 text-[9.5px] font-medium text-[#64748B] ring-1 ring-[#E6EAF0] sm:inline">
                            Synced 2m ago
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-[10px] font-medium text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                            Current
                          </span>
                          <span className="hidden items-center gap-1.5 sm:inline-flex">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#CBD5E1]" />
                            Prior period
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <svg
                          viewBox="0 0 388 88"
                          className="h-[88px] w-full overflow-visible"
                          role="img"
                          aria-label="Recurring billing growth trend"
                        >
                          <defs>
                            <linearGradient
                              id="veltroAreaGrad"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#0D9488"
                                stopOpacity="0.2"
                              />
                              <stop
                                offset="100%"
                                stopColor="#0D9488"
                                stopOpacity="0.0"
                              />
                            </linearGradient>
                          </defs>
                          {[20, 44, 68].map((y) => (
                            <line
                              key={y}
                              x1="0"
                              y1={y}
                              x2="388"
                              y2={y}
                              stroke="#F1F5F9"
                              strokeWidth="1"
                            />
                          ))}
                          <path
                            d={chart.baseline}
                            fill="none"
                            stroke="#CBD5E1"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            style={{
                              opacity: chartDrawn ? 1 : 0,
                              transition: reducedMotion
                                ? "none"
                                : "opacity 600ms ease-out, d 500ms ease",
                            }}
                          />
                          <path
                            d={chart.area}
                            fill="url(#veltroAreaGrad)"
                            style={{
                              opacity: chartDrawn ? 1 : 0,
                              transition: reducedMotion
                                ? "none"
                                : "opacity 750ms ease-out 180ms",
                            }}
                          />
                          <path
                            d={chart.line}
                            fill="none"
                            stroke="#0D9488"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            pathLength={100}
                            strokeDasharray="100"
                            strokeDashoffset={chartDrawn ? 0 : 100}
                            style={{
                              transition: reducedMotion
                                ? "none"
                                : "stroke-dashoffset 1050ms cubic-bezier(0.22, 1, 0.36, 1)",
                            }}
                          />
                          {chart.points.map((pt, i) => (
                            <circle
                              key={i}
                              cx={pt.x}
                              cy={pt.y}
                              r={i === chart.points.length - 1 ? 4.4 : 3}
                              fill="#FFFFFF"
                              stroke="#0D9488"
                              strokeWidth="2.2"
                              style={{
                                opacity: chartDrawn ? 1 : 0,
                                transition: reducedMotion
                                  ? "none"
                                  : `opacity 400ms ease-out ${380 + i * 160}ms`,
                              }}
                            />
                          ))}
                        </svg>

                        <div className="mt-2 flex items-center justify-between text-[10px] font-medium text-[#94A3B8]">
                          {chart.labels.map((lbl) => (
                            <span key={lbl}>{lbl}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean Onboarding Action Bar */}
                  <div className="rounded-[13px] border border-[#E6EAF0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-16px_rgba(15,23,42,0.12)]">
                    <div className="flex items-center justify-between border-b border-[#F1F5F9] px-4 py-2.5">
                      <span className="text-[10px] font-semibold tracking-[0.08em] text-[#64748B] uppercase">
                        Priority Onboarding
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectTab("clients")}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2447F9] hover:underline"
                      >
                        <span>View all {clients.length}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-bold ring-2"
                          style={{
                            backgroundColor: clients[0].avatarBg,
                            color: clients[0].avatarText,
                            boxShadow: `0 0 0 2px ${clients[0].avatarRing}`,
                          }}
                        >
                          {clients[0].initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-[13px] font-bold text-[#0F172A]">
                              {clients[0].org}
                            </span>
                            <StatusBadge
                              label={
                                clients[0].status === "active"
                                  ? "Active"
                                  : "Reviewing"
                              }
                              tone={
                                clients[0].status === "active"
                                  ? "emerald"
                                  : "amber"
                              }
                              reducedMotion={reducedMotion}
                            />
                          </div>
                          <p className="truncate text-[11px] text-[#64748B]">
                            {clients[0].mrr} · {clients[0].location} ·{" "}
                            <span className="text-[#94A3B8]">
                              {clients[0].updatedAt}
                            </span>
                          </p>
                        </div>
                      </div>

                      {clients[0].status === "active" ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateStatus(clients[0].id, "pending")
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#059669] ring-1 ring-[#A7F3D0] transition-all hover:bg-[#D1FAE5] active:scale-[0.98]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Approved</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdateStatus(clients[0].id, "active")
                          }
                          className="rounded-full bg-[#0F172A] px-4 py-1.5 text-[11.5px] font-semibold text-white transition-all hover:bg-[#0D9488] active:scale-[0.98]"
                        >
                          Approve Client
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* VIEW 2: CLIENTS TABLE + DETAILS DRAWER */}
              {activeTab === "clients" && (
                <div className="flex h-full flex-col justify-between gap-3.5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[18px] font-bold tracking-[-0.025em] text-[#0F172A]">
                          Client Accounts
                        </h3>
                        <p className="text-[11.5px] text-[#64748B]">
                          Search accounts, review plans, and approve portals
                        </p>
                      </div>

                      <div className="relative">
                        <Search
                          className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => {
                            setManualInteracted(true);
                            setSearchQuery(e.target.value);
                          }}
                          placeholder="Search clients..."
                          aria-label="Search clients"
                          className="w-[155px] rounded-[10px] border border-[#E6EAF0] bg-white py-1.5 pr-3 pl-8 text-[11.5px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none sm:w-[180px]"
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      {(
                        [
                          { id: "all", label: "All Clients" },
                          { id: "pending", label: `Pending (${pendingCount})` },
                          { id: "active", label: "Active" },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => {
                            setManualInteracted(true);
                            setStatusFilter(f.id);
                          }}
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                            statusFilter === f.id
                              ? "bg-[#0F172A] text-white"
                              : "border border-[#E6EAF0] bg-white text-[#475569] hover:text-[#0F172A]"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3.5 divide-y divide-[#F1F5F9] overflow-hidden rounded-[13px] border border-[#E6EAF0] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_20px_-16px_rgba(15,23,42,0.12)]">
                      {filteredClients.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 transition-colors hover:bg-[#F8FAFC] sm:px-4 sm:py-3"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setInspectedClient(item);
                            }}
                            className="flex min-w-0 items-center gap-3 text-left"
                          >
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[11px] font-bold"
                              style={{
                                backgroundColor: item.avatarBg,
                                color: item.avatarText,
                                boxShadow: `0 0 0 2px ${item.avatarRing}`,
                              }}
                            >
                              {item.initials}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate text-[12.5px] font-bold text-[#0F172A]">
                                  {item.org}
                                </span>
                                <span className="hidden text-[10px] text-[#94A3B8] sm:inline">
                                  · {item.updatedAt}
                                </span>
                              </div>
                              <span className="block truncate text-[10.5px] text-[#64748B]">
                                {item.location} · {item.mrr}
                                <span className="text-[#94A3B8] sm:hidden">
                                  {" "}
                                  · {item.updatedAt}
                                </span>
                              </span>
                            </div>
                          </button>

                          <div className="flex items-center gap-1.5">
                            {item.status === "active" ? (
                              <StatusBadge
                                label="Active"
                                tone="emerald"
                                reducedMotion={reducedMotion}
                              />
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateStatus(item.id, "active")
                                }
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] px-3 py-1 text-[11px] font-semibold text-white transition-all hover:bg-[#0D9488] active:scale-[0.98]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
                                <span>Approve</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setManualInteracted(true);
                                setInspectedClient(item);
                              }}
                              className="rounded-full border border-[#E6EAF0] bg-white px-2.5 py-1 text-[11px] font-medium text-[#475569] hover:border-[#0F172A] hover:text-[#0F172A]"
                            >
                              Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E6EAF0] pt-3 text-[11px] text-[#64748B]">
                    <span>
                      Showing {filteredClients.length} of {clients.length} accounts
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("overview")}
                      className="font-semibold text-[#0D9488] hover:underline"
                    >
                      Back to Overview →
                    </button>
                  </div>

                  {inspectedClient && (
                    <div className="absolute inset-y-0 right-0 z-20 flex w-full max-w-[280px] flex-col justify-between border-l border-[#E6EAF0] bg-white p-5 shadow-2xl">
                      <div>
                        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
                          <span className="text-[11px] font-semibold text-[#0D9488]">
                            Client Summary
                          </span>
                          <button
                            type="button"
                            onClick={() => setInspectedClient(null)}
                            aria-label="Close client summary"
                            className="rounded-full p-1 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[13px] font-bold"
                            style={{
                              backgroundColor: inspectedClient.avatarBg,
                              color: inspectedClient.avatarText,
                              boxShadow: `0 0 0 2px ${inspectedClient.avatarRing}`,
                            }}
                          >
                            {inspectedClient.initials}
                          </span>
                          <div>
                            <h4 className="font-display text-[15px] font-bold text-[#0F172A]">
                              {inspectedClient.org}
                            </h4>
                            <p className="text-[11.5px] text-[#64748B]">
                              {inspectedClient.plan} · {inspectedClient.mrr}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 space-y-3 rounded-[11px] border border-[#E6EAF0] bg-[#F8FAFC] p-3.5 text-[11.5px]">
                          <div className="flex justify-between gap-2">
                            <span className="text-[#64748B]">Workspace</span>
                            <span className="text-right font-medium text-[#0F172A]">
                              {inspectedClient.scope}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Location</span>
                            <span className="font-medium text-[#0F172A]">
                              {inspectedClient.location}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#64748B]">Account Lead</span>
                            <span className="font-medium text-[#0F172A]">
                              {inspectedClient.manager}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateStatus(inspectedClient.id, "active")
                        }
                        className="w-full rounded-full bg-[#0F172A] py-2.5 text-[12px] font-semibold text-white hover:bg-[#0D9488]"
                      >
                        {inspectedClient.status === "active"
                          ? "Account Active ✓"
                          : "Approve Account"}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW 3: TEAM ACCESS */}
              {activeTab === "team" && (
                <div className="flex h-full flex-col justify-between gap-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[18px] font-bold tracking-[-0.025em] text-[#0F172A]">
                          Team Permissions
                        </h3>
                        <p className="text-[11.5px] text-[#64748B]">
                          Control exactly what each role can view or approve
                        </p>
                      </div>
                      {policySaved && (
                        <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-semibold text-[#059669]">
                          Saved ✓
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                      {(["admin", "ops", "portal"] as const).map((role) => {
                        const active = selectedRole === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setSelectedRole(role);
                            }}
                            className={`rounded-[11px] border p-3 text-left transition-all ${
                              active
                                ? "border-[#0D9488] bg-[#F0FDFA] shadow-2xs"
                                : "border-[#E6EAF0] bg-white hover:border-[#CBD5E1]"
                            }`}
                          >
                            <span className="block text-[12px] font-bold text-[#0F172A]">
                              {permissions[role].label}
                            </span>
                            <span className="mt-0.5 block text-[10px] text-[#64748B]">
                              {permissions[role].members}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3.5 divide-y divide-[#F1F5F9] rounded-[13px] border border-[#E6EAF0] bg-white shadow-2xs">
                      {Object.entries(permissions[selectedRole].grants).map(
                        ([permName, meta]) => (
                          <div
                            key={permName}
                            className="flex items-center justify-between px-4 py-3"
                          >
                            <div>
                              <span className="block text-[12.5px] font-semibold text-[#0F172A]">
                                {permName}
                              </span>
                              <span className="block text-[10.5px] text-[#64748B]">
                                {meta.scope}
                              </span>
                            </div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={meta.enabled}
                              onClick={() =>
                                handleTogglePermission(selectedRole, permName)
                              }
                              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                meta.enabled ? "bg-[#0D9488]" : "bg-[#CBD5E1]"
                              }`}
                            >
                              <span
                                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                                  meta.enabled
                                    ? "translate-x-4.5"
                                    : "translate-x-1"
                                }`}
                              />
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E6EAF0] pt-3 text-[11px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#0D9488]" />
                      Every client sees only their own private workspace
                    </span>
                  </div>
                </div>
              )}

              {/* VIEW 4: INVOICES */}
              {activeTab === "invoices" && (
                <div className="flex h-full flex-col justify-between gap-3.5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[18px] font-bold tracking-[-0.025em] text-[#0F172A]">
                          Client Invoices
                        </h3>
                        <p className="text-[11.5px] text-[#64748B]">
                          Track payments and send one-click invoice reminders
                        </p>
                      </div>
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-semibold text-[#059669]">
                        Auto-Sync On
                      </span>
                    </div>

                    <div className="mt-4 divide-y divide-[#F1F5F9] rounded-[13px] border border-[#E6EAF0] bg-white shadow-2xs">
                      {INVOICE_LIST.map((inv) => (
                        <div
                          key={inv.id}
                          className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3 sm:px-4 sm:py-3.5"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-[10.5px] font-bold"
                              style={{
                                backgroundColor: inv.avatarBg,
                                color: inv.avatarText,
                                boxShadow: `0 0 0 2px ${inv.avatarRing}`,
                              }}
                            >
                              {inv.initials}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="truncate text-[12.5px] font-bold text-[#0F172A]">
                                  {inv.client}
                                </span>
                                <span className="text-[10.5px] text-[#64748B]">
                                  {inv.id}
                                </span>
                              </div>
                              <span className="mt-0.5 block truncate text-[11px] text-[#64748B]">
                                <strong className="tabular-nums text-[#0F172A]">
                                  {inv.amount}
                                </strong>{" "}
                                · {inv.date} ·{" "}
                                <span className="text-[#94A3B8]">
                                  {inv.timestamp}
                                </span>
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {inv.status === "Paid" && (
                              <StatusBadge
                                label="Paid"
                                tone="emerald"
                                reducedMotion={reducedMotion}
                              />
                            )}
                            {inv.status === "Scheduled" && (
                              <StatusBadge
                                label="Scheduled"
                                tone="sky"
                                reducedMotion={reducedMotion}
                              />
                            )}
                            {inv.status === "Reviewing" && (
                              <>
                                <StatusBadge
                                  label="Reviewing"
                                  tone="amber"
                                  reducedMotion={reducedMotion}
                                />
                                <button
                                  type="button"
                                  onClick={() => handleSendReminder(inv.id)}
                                  className="inline-flex items-center gap-1 rounded-full bg-[#0F172A] px-3 py-1 text-[10.5px] font-semibold text-white transition-all hover:bg-[#0D9488] active:scale-[0.98]"
                                >
                                  <Send className="h-2.5 w-2.5" aria-hidden="true" />
                                  <span>
                                    {remindedId === inv.id ? "Sent ✓" : "Remind"}
                                  </span>
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E6EAF0] pt-3 text-[11px] text-[#64748B]">
                    <span>Connected to Stripe &amp; QuickBooks</span>
                    <button
                      type="button"
                      onClick={() => handleSelectTab("overview")}
                      className="font-semibold text-[#0D9488] hover:underline"
                    >
                      Back to Overview →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clear, Honest Fictional-Concept Disclosure */}
        <p className="mt-2.5 px-1 text-[11.5px] leading-relaxed text-[#525866]">
          Illustrative concept showcase · Veltro is a fictional SaaS platform created by AIPaya to demonstrate custom web application design and interface craft
        </p>
      </div>
    </div>
  );
}
