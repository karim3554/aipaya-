"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Pause,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";

type DesktopView = "reports" | "offline" | "search";

type SyncPillStatus = "Synced" | "Local Ready" | "Queued";

interface BusinessFile {
  id: string;
  name: string;
  category: string;
  size: string;
  updated: string;
  status: "ready" | "exporting" | "exported";
  syncStatus: SyncPillStatus;
  collaborators: { initials: string; name: string; tone: string }[];
  destination: string;
}

const INITIAL_FILES: BusinessFile[] = [
  {
    id: "f1",
    name: "Q4_Financial_Summary.pdf",
    category: "Finance",
    size: "4.8 MB",
    updated: "Edited 4m ago",
    status: "ready",
    syncStatus: "Local Ready",
    collaborators: [
      { initials: "AK", name: "Amir K.", tone: "bg-[#FFF7ED] text-[#C2410C] ring-[#FDBA74]/60" },
      { initials: "SL", name: "Sara L.", tone: "bg-[#EEF2FF] text-[#4338CA] ring-[#C7D2FE]/70" },
    ],
    destination: "Documents / Reports / Q4_Summary.pdf",
  },
  {
    id: "f2",
    name: "Client_Proposal_2026.docx",
    category: "Sales",
    size: "2.1 MB",
    updated: "Synced 11:20 AM",
    status: "ready",
    syncStatus: "Synced",
    collaborators: [
      { initials: "NR", name: "Nadia R.", tone: "bg-[#ECFDF5] text-[#047857] ring-[#A7F3D0]/70" },
    ],
    destination: "Documents / Proposals / Client_2026.pdf",
  },
  {
    id: "f3",
    name: "Annual_Inventory_Count.xlsx",
    category: "Operations",
    size: "6.4 MB",
    updated: "Today",
    status: "exported",
    syncStatus: "Synced",
    collaborators: [
      { initials: "DM", name: "Daniel M.", tone: "bg-[#F5F5F4] text-[#44403C] ring-[#D6D3D1]" },
      { initials: "AK", name: "Amir K.", tone: "bg-[#FFF7ED] text-[#C2410C] ring-[#FDBA74]/60" },
    ],
    destination: "Documents / Inventory / Annual_Count.pdf",
  },
];

interface OfflineRecord {
  id: string;
  title: string;
  detail: string;
  time: string;
  ownerInitials: string;
  ownerTone: string;
  synced: boolean;
}

const INITIAL_OFFLINE: OfflineRecord[] = [
  {
    id: "rec-1",
    title: "Order #4821 — Warehouse B",
    detail: "42 units verified · Local vault",
    time: "Edited 4m ago",
    ownerInitials: "DM",
    ownerTone: "bg-[#FFF7ED] text-[#C2410C] ring-[#FDBA74]/60",
    synced: true,
  },
  {
    id: "rec-2",
    title: "Monthly Payroll Sheet",
    detail: "Approved by Finance · Local vault",
    time: "Synced 11:20 AM",
    ownerInitials: "SL",
    ownerTone: "bg-[#EEF2FF] text-[#4338CA] ring-[#C7D2FE]/70",
    synced: true,
  },
  {
    id: "rec-3",
    title: "Supplier Manifest — Dock 3",
    detail: "Queued for cloud delta sync",
    time: "Today",
    ownerInitials: "NR",
    ownerTone: "bg-[#ECFDF5] text-[#047857] ring-[#A7F3D0]/70",
    synced: false,
  },
];

const QUICK_ACTIONS = [
  {
    id: "qa-1",
    label: "Export All Monthly Invoices to PDF",
    shortcut: "Ctrl + E",
    result: "14 invoices exported cleanly to Documents / Invoices",
  },
  {
    id: "qa-2",
    label: "Open Local Client Files Folder",
    shortcut: "Ctrl + O",
    result: "Opened local folder: Documents / Client Projects (32 files)",
  },
  {
    id: "qa-3",
    label: "Create Encrypted Local Backup",
    shortcut: "Ctrl + B",
    result: "Backup completed in 1.4 seconds · Protected on this computer",
  },
  {
    id: "qa-4",
    label: "Sync All Offline Changes to Team Cloud",
    shortcut: "Ctrl + S",
    result: "All local changes are up to date with your team workspace",
  },
];

/** Bespoke Cadence Desktop Logo */
function CadenceLogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="7" fill="#1C1917" />
      <path
        d="M8.5 14L14 7.5L19.5 14L14 20.5L8.5 14Z"
        stroke="#F97316"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="2.4" fill="#FAF7F2" />
    </svg>
  );
}

interface DesktopApplicationPreviewProps {
  className?: string;
}

export function DesktopApplicationPreview({
  className = "",
}: DesktopApplicationPreviewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualInteracted, setManualInteracted] = useState(false);

  const [view, setView] = useState<DesktopView>("reports");
  const [files, setFiles] = useState<BusinessFile[]>(INITIAL_FILES);
  const [selectedFileId, setSelectedFileId] = useState<string>("f1");
  const [progress, setProgress] = useState<number>(0);
  const [isOffline, setIsOffline] = useState(false);
  const [records, setRecords] = useState<OfflineRecord[]>(INITIAL_OFFLINE);
  const [query, setQuery] = useState("");
  const [actionResult, setActionResult] = useState<string>(
    "Select any shortcut above to preview instant desktop execution"
  );
  const [autoStep, setAutoStep] = useState(0);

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
      const next = (autoStep + 1) % 5;
      setAutoStep(next);
      if (next === 0) {
        setView("reports");
        setFiles(INITIAL_FILES);
        setProgress(0);
      } else if (next === 1) {
        setView("reports");
        setProgress(68);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === "f1" ? { ...f, status: "exporting" } : f
          )
        );
      } else if (next === 2) {
        setView("reports");
        setProgress(100);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === "f1"
              ? {
                  ...f,
                  status: "exported",
                  syncStatus: "Synced",
                  updated: "Synced 11:20 AM",
                }
              : f
          )
        );
      } else if (next === 3) {
        setView("offline");
      } else {
        setView("search");
      }
    }, 3800);

    return () => window.clearTimeout(timer);
  }, [autoStep, inView, isHovered, userPaused, manualInteracted, reducedMotion]);

  const selectedFile =
    files.find((f) => f.id === selectedFileId) ?? files[0];
  const unsyncedCount = records.filter((r) => !r.synced).length;
  const vaultUsedPercent = Math.min(92, 36 + unsyncedCount * 4);

  const handleExportFile = (fileId: string) => {
    setManualInteracted(true);
    setSelectedFileId(fileId);
    setProgress(48);
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, status: "exporting" } : f))
    );
    window.setTimeout(() => {
      setProgress(100);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId
            ? {
                ...f,
                status: "exported",
                syncStatus: isOffline ? "Queued" : "Synced",
                updated: isOffline ? "Today · Queued" : "Synced 11:20 AM",
              }
            : f
        )
      );
      setRecords((prev) => [
        {
          id: `rec-${prev.length + 10}`,
          title: files.find((f) => f.id === fileId)?.name ?? "Report Export",
          detail: isOffline
            ? "Saved in local vault · Queued for sync"
            : "Exported & synced with team vault",
          time: "Edited 4m ago",
          ownerInitials: "AK",
          ownerTone: "bg-[#FFF7ED] text-[#C2410C] ring-[#FDBA74]/60",
          synced: !isOffline,
        },
        ...prev.slice(0, 3),
      ]);
    }, 550);
  };

  const handleToggleOffline = () => {
    setManualInteracted(true);
    setIsOffline((prev) => {
      const nextOffline = !prev;
      if (!nextOffline) {
        setRecords((items) => items.map((i) => ({ ...i, synced: true })));
        setFiles((items) =>
          items.map((f) =>
            f.syncStatus === "Queued" ? { ...f, syncStatus: "Synced" } : f
          )
        );
      }
      return nextOffline;
    });
  };

  const handleAddOfflineOrder = () => {
    setManualInteracted(true);
    setIsOffline(true);
    setRecords((prev) => [
      {
        id: `rec-${prev.length + 20}`,
        title: `New Client Order #${4825 + prev.length}`,
        detail: "Saved safely in local vault while offline",
        time: "Today",
        ownerInitials: "AK",
        ownerTone: "bg-[#FFF7ED] text-[#C2410C] ring-[#FDBA74]/60",
        synced: false,
      },
      ...prev.slice(0, 3),
    ]);
  };

  const handleToggleAuto = () => {
    if (userPaused || manualInteracted) {
      setUserPaused(false);
      setManualInteracted(false);
      setView("reports");
    } else {
      setUserPaused(true);
    }
  };

  const filteredActions = QUICK_ACTIONS.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const renderSyncPill = (status: SyncPillStatus) => {
    if (status === "Synced") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]/80">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
          Synced
        </span>
      );
    }
    if (status === "Queued") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-semibold text-[#B45309] ring-1 ring-[#FDE68A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
          Queued
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F5F4] px-2 py-0.5 text-[10px] font-semibold text-[#44403C] ring-1 ring-[#E7E5E4]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" aria-hidden="true" />
        Local Ready
      </span>
    );
  };

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full ${className}`}
    >
      {/* Outer AIPaya Studio Frame — Refined Warm Ivory Bezel */}
      <div className="hero-stage-enter relative overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#FAF7F2] p-3 shadow-[0_36px_80px_-28px_rgba(28,25,23,0.24),0_12px_28px_-16px_rgba(28,25,23,0.12)] sm:p-4">
        {/* Clean Interactive Controls */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <CadenceLogoMark className="h-5 w-5 shrink-0" />
            <span className="truncate text-[12px] font-semibold tracking-[-0.01em] text-[#1E2433]">
              Cadence Desktop · Windows &amp; macOS
            </span>
          </div>

          <div className="flex max-w-full items-center gap-1.5">
            <div
              className="inline-flex max-w-full rounded-full border border-[#111318]/12 bg-white p-0.5 shadow-2xs"
              role="tablist"
              aria-label="Cadence desktop views"
            >
              {(
                [
                  { id: "reports", label: "Documents" },
                  { id: "offline", label: "Offline Work" },
                  { id: "search", label: "Quick Actions" },
                ] as const
              ).map((tab) => {
                const selected = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setManualInteracted(true);
                      setView(tab.id);
                    }}
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap transition-all duration-200 sm:px-3 sm:text-[11px] ${
                      selected
                        ? "bg-[#1C1917] text-white shadow-2xs"
                        : "text-[#57534E] hover:text-[#1C1917]"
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
                    ? "Resume desktop preview"
                    : "Pause desktop preview"
                }
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#111318]/12 bg-white text-[#1E2433] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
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

        {/* Luxury Native Desktop Application Window */}
        <div className="overflow-hidden rounded-[15px] border border-[#1C1917]/14 bg-[#F7F6F2] shadow-[0_24px_52px_-22px_rgba(28,25,23,0.28)]">
          {/* Native OS Titlebar with Fictional Concept Badge */}
          <div className="flex h-10 items-center justify-between gap-2 border-b border-[#E5E3DC] bg-gradient-to-b from-[#F2F0EA] to-[#EAE7DF] px-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
              </div>
              <span className="hidden truncate text-[11px] font-semibold text-[#57534E] sm:inline">
                Cadence Workspace — Company Documents
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="rounded-full bg-white/85 px-2 py-0.5 text-[9.5px] font-semibold text-[#57534E] ring-1 ring-[#1C1917]/8 sm:px-2.5 sm:text-[10px]">
                Fictional Concept
              </span>
              <button
                type="button"
                onClick={handleToggleOffline}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors sm:px-3 sm:text-[10.5px] ${
                  isOffline
                    ? "bg-[#FEF3C7] text-[#B45309] ring-1 ring-[#F59E0B]/40"
                    : "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#10B981]/35"
                }`}
              >
                <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                  {!reducedMotion && !isOffline && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                  )}
                  <span
                    className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                      isOffline ? "bg-[#D97706]" : "bg-[#10B981]"
                    }`}
                  />
                </span>
                {isOffline ? (
                  <WifiOff className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Wifi className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{isOffline ? "Queued" : "Synced"}</span>
              </button>
            </div>
          </div>

          {/* Spacious Native Desktop Split Layout */}
          <div className="grid min-h-[504px] w-full grid-cols-1 bg-[#FFFFFF] text-[#1C1917] sm:h-[516px] sm:min-h-0 sm:grid-cols-12">
            {/* Refined Tactile Left Sidebar */}
            <aside className="flex flex-wrap items-center justify-between border-b border-[#E7E5E4] bg-[#F6F5F1] px-3 py-2.5 sm:col-span-3 sm:flex-col sm:flex-nowrap sm:items-stretch sm:justify-between sm:border-r sm:border-b-0 sm:px-3.5 sm:py-4.5">
              <div className="w-full">
                <div className="hidden items-center gap-2.5 border-b border-[#E7E5E4] px-1.5 pb-4 sm:flex">
                  <CadenceLogoMark className="h-7 w-7 shrink-0" />
                  <div className="min-w-0">
                    <span className="block truncate font-display text-[14.5px] font-bold tracking-[-0.025em] text-[#1C1917]">
                      Cadence
                    </span>
                    <span className="block text-[10.5px] font-medium text-[#78716C]">
                      Desktop Suite
                    </span>
                  </div>
                </div>

                <nav
                  className="grid grid-cols-3 gap-1.5 sm:mt-4 sm:flex sm:flex-col sm:items-stretch sm:gap-1"
                  aria-label="Cadence desktop navigation"
                >
                  {(
                    [
                      { id: "reports", label: "Documents", icon: FileText },
                      {
                        id: "offline",
                        label: "Offline Work",
                        icon: FolderOpen,
                        badge: unsyncedCount,
                      },
                      { id: "search", label: "Quick Actions", icon: Search },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon;
                    const active = view === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setManualInteracted(true);
                          setView(item.id);
                        }}
                        className={`flex min-w-0 items-center justify-center gap-1 rounded-[9px] px-1.5 py-2 text-[10.5px] font-semibold transition-all duration-200 sm:justify-between sm:gap-2 sm:px-2.5 sm:text-[11.5px] ${
                          active
                            ? "bg-white text-[#1C1917] shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-[#E7E5E4]"
                            : "text-[#57534E] hover:bg-white/65 hover:text-[#1C1917]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                              active ? "text-[#EA580C]" : "text-[#A8A29E]"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {"badge" in item && item.badge > 0 && (
                          <span className="shrink-0 rounded-full bg-[#EA580C] px-1.5 py-0.5 text-[9.5px] font-bold text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Refined Local Vault Storage & Sync Mini-Meter */}
              <div className="hidden rounded-[11px] border border-[#E7E5E4] bg-white p-3 shadow-[0_1px_2px_rgba(28,25,23,0.03)] sm:block">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[10.5px] font-semibold text-[#292524]">
                    Local Vault
                  </span>
                  <span className="text-[10px] font-semibold tabular-nums text-[#78716C]">
                    1.8 / 5.0 GB
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE6]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOffline
                        ? "bg-gradient-to-r from-[#D97706] to-[#F59E0B]"
                        : "bg-gradient-to-r from-[#1C1917] to-[#EA580C]"
                    }`}
                    style={{ width: `${vaultUsedPercent}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-1 text-[9.5px] font-medium text-[#78716C]">
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <span className="relative flex h-1.5 w-1.5 shrink-0 items-center justify-center" aria-hidden="true">
                      {!reducedMotion && !isOffline && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                      )}
                      <span
                        className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                          isOffline ? "bg-[#F59E0B]" : "bg-[#10B981]"
                        }`}
                      />
                    </span>
                    <span className="truncate">
                      {isOffline ? "Queued · Offline" : "Synced 11:20 AM"}
                    </span>
                  </span>
                  <span className="shrink-0 tabular-nums font-semibold text-[#57534E]">
                    {vaultUsedPercent}%
                  </span>
                </div>
              </div>
            </aside>

            {/* Main Desktop Workspace */}
            <div className="flex min-w-0 flex-col justify-between overflow-y-auto bg-[#FFFFFF] p-3.5 sm:col-span-9 sm:p-6">
              {/* VIEW 1: DOCUMENTS */}
              {view === "reports" && (
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-[17px] font-bold tracking-[-0.025em] text-[#1C1917] sm:text-[21px]">
                          Company Reports &amp; Files
                        </h3>
                        <p className="mt-0.5 text-[11.5px] text-[#78716C]">
                          Open, organize, and export large documents directly on your computer
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-[#F7F6F2] px-3 py-1 text-[11px] font-semibold text-[#44403C]">
                        <FolderOpen className="h-3.5 w-3.5 text-[#EA580C]" />
                        Local Folder
                      </span>
                    </div>

                    {/* Elevated File Cards */}
                    <div className="mt-4 space-y-2.5">
                      {files.map((file) => {
                        const isSelected = file.id === selectedFile.id;
                        return (
                          <div
                            key={file.id}
                            onClick={() => {
                              setManualInteracted(true);
                              setSelectedFileId(file.id);
                            }}
                            className={`flex cursor-pointer flex-wrap items-center justify-between gap-2.5 rounded-[12px] border px-3.5 py-3 transition-all duration-200 sm:px-4 sm:py-3.5 ${
                              isSelected
                                ? "border-[#EA580C]/35 bg-[#FFFBF7] shadow-[0_8px_20px_-16px_rgba(234,88,12,0.35)]"
                                : "border-[#E7E5E4] bg-[#FAFAF9] hover:border-[#D6D3D1] hover:bg-white"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border transition-colors ${
                                  isSelected
                                    ? "border-[#EA580C]/30 bg-[#FFF7ED] text-[#EA580C]"
                                    : "border-[#E7E5E4] bg-white text-[#78716C]"
                                }`}
                              >
                                <FileSpreadsheet className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="truncate text-[12.5px] font-bold text-[#1C1917]">
                                    {file.name}
                                  </span>
                                  {renderSyncPill(file.syncStatus)}
                                </div>
                                <span className="mt-0.5 block truncate text-[10.5px] tabular-nums text-[#78716C]">
                                  {file.category} · {file.size} · {file.updated}
                                </span>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2.5">
                              {/* Crisp Collaborator Initials Avatars */}
                              <div className="flex -space-x-1.5" aria-label="Collaborators">
                                {file.collaborators.map((collab) => (
                                  <span
                                    key={`${file.id}-${collab.initials}`}
                                    title={collab.name}
                                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[9.5px] font-bold ring-2 ring-white ${collab.tone}`}
                                  >
                                    {collab.initials}
                                  </span>
                                ))}
                              </div>

                              {file.status === "exported" ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  Saved PDF
                                </span>
                              ) : file.status === "exporting" ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[10.5px] font-semibold text-[#EA580C] ring-1 ring-[#FDBA74]/50">
                                  <RefreshCw
                                    className={`h-3.5 w-3.5 ${
                                      reducedMotion ? "" : "animate-spin"
                                    }`}
                                  />
                                  Exporting
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleExportFile(file.id);
                                  }}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1917] px-3 py-1.5 text-[10.5px] font-semibold text-white transition-all hover:bg-[#EA580C] active:scale-[0.98]"
                                >
                                  <Download className="h-3 w-3" />
                                  <span>Export PDF</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Refined Export Output Panel */}
                    <div className="mt-4 rounded-[12px] border border-[#E7E5E4] bg-[#F6F5F1] p-3.5 sm:p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                        <span className="min-w-0 truncate font-semibold text-[#1C1917]">
                          Output:{" "}
                          <span className="text-[#EA580C]">
                            {selectedFile.destination}
                          </span>
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums text-[#57534E]">
                          {selectedFile.status === "exported"
                            ? "Ready ✓"
                            : selectedFile.status === "exporting"
                              ? `${progress}%`
                              : "Local Ready"}
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#E7E5E4]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#EA580C] to-[#F97316] transition-all duration-500"
                          style={{
                            width:
                              selectedFile.status === "exported"
                                ? "100%"
                                : selectedFile.status === "exporting"
                                  ? `${progress}%`
                                  : "16%",
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E5E4] pt-3 text-[11px] text-[#78716C]">
                    <span>Native desktop speed · Direct local storage</span>
                    <button
                      type="button"
                      onClick={() => handleExportFile(selectedFile.id)}
                      className="font-semibold text-[#EA580C] hover:underline"
                    >
                      Export Selected →
                    </button>
                  </div>
                </div>
              )}

              {/* VIEW 2: OFFLINE WORK */}
              {view === "offline" && (
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[17px] font-bold tracking-[-0.025em] text-[#1C1917] sm:text-[19px]">
                          Work Offline Anywhere
                        </h3>
                        <p className="text-[11.5px] text-[#78716C]">
                          Keep recording updates with no internet — changes sync automatically
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddOfflineOrder}
                        className="shrink-0 rounded-full bg-[#1C1917] px-3.5 py-1.5 text-[11px] font-semibold text-white transition-all hover:bg-[#EA580C] active:scale-[0.98]"
                      >
                        + Add Offline Order
                      </button>
                    </div>

                    <div className="mt-4 divide-y divide-[#F5F5F4] rounded-[12px] border border-[#E7E5E4] bg-[#FAFAF9]">
                      {records.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-3 sm:px-4 sm:py-3.5"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ring-1 ${item.ownerTone}`}
                            >
                              {item.ownerInitials}
                            </span>
                            <div className="min-w-0">
                              <span className="block truncate text-[12.5px] font-bold text-[#1C1917]">
                                {item.title}
                              </span>
                              <span className="block truncate text-[10.5px] tabular-nums text-[#78716C]">
                                {item.detail} · {item.time}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                              item.synced
                                ? "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#A7F3D0]/80"
                                : "bg-[#FEF3C7] text-[#B45309] ring-1 ring-[#FDE68A]"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                item.synced ? "bg-[#10B981]" : "bg-[#F59E0B]"
                              }`}
                              aria-hidden="true"
                            />
                            {item.synced ? "Synced" : "Queued"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E5E4] pt-3">
                    <span className="text-[11px] text-[#78716C]">
                      {unsyncedCount === 0
                        ? "All items synced · 11:20 AM"
                        : `${unsyncedCount} ${unsyncedCount === 1 ? "item" : "items"} queued in local vault`}
                    </span>
                    {(isOffline || unsyncedCount > 0) && (
                      <button
                        type="button"
                        onClick={handleToggleOffline}
                        className="rounded-full bg-[#047857] px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-[#065F46]"
                      >
                        {isOffline ? "Reconnect & Sync" : "Sync Queue Now"}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* VIEW 3: QUICK ACTIONS */}
              {view === "search" && (
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.025em] text-[#1C1917] sm:text-[19px]">
                      Instant Keyboard Shortcuts
                    </h3>
                    <p className="text-[11.5px] text-[#78716C]">
                      Designed for fast daily workflows without navigating deep menus
                    </p>

                    <div className="mt-4 overflow-hidden rounded-[12px] border border-[#D6D3D1] bg-white shadow-sm">
                      <div className="flex items-center gap-2 border-b border-[#E7E5E4] px-3.5 py-2.5">
                        <Search className="h-4 w-4 shrink-0 text-[#EA580C]" />
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => {
                            setManualInteracted(true);
                            setQuery(e.target.value);
                          }}
                          placeholder="Search any action..."
                          aria-label="Search quick desktop actions"
                          className="w-full min-w-0 bg-transparent text-[12px] text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none"
                        />
                      </div>
                      <div className="divide-y divide-[#F5F5F4]">
                        {filteredActions.map((act) => (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setActionResult(act.result);
                            }}
                            className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[11.5px] font-medium text-[#1C1917] transition-colors hover:bg-[#FFF7ED] sm:px-4 sm:text-[12px]"
                          >
                            <span className="min-w-0 truncate">{act.label}</span>
                            <kbd className="shrink-0 rounded border border-[#E7E5E4] bg-[#F6F5F1] px-2 py-0.5 text-[10px] font-semibold text-[#57534E]">
                              {act.shortcut}
                            </kbd>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center gap-2 rounded-[11px] border border-[#EA580C]/20 bg-[#FFF7ED] px-3.5 py-3 text-[11.5px] font-medium text-[#9A3412] sm:px-4">
                      <Sparkles className="h-4 w-4 shrink-0 text-[#EA580C]" />
                      <span className="min-w-0">{actionResult}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clear, Honest Fictional-Concept Disclosure */}
        <p className="mt-2.5 px-1 text-[11.5px] leading-relaxed text-[#525866]">
          Illustrative concept showcase · Cadence is a fictional desktop application created by AIPaya to demonstrate custom Windows and macOS software design
        </p>
      </div>
    </div>
  );
}
