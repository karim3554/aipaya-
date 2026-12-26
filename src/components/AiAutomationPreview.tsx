"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Brain,
  Check,
  Database,
  Mail,
  MessageSquare,
  Pause,
  Play,
  Sparkles,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

type NodeId =
  | "trigger"
  | "agent"
  | "model"
  | "memory"
  | "tool"
  | "crm"
  | "reply";

interface NodeSpec {
  id: NodeId;
  title: string;
  subtitle: string;
  stepOrder: number;
  execMs: string;
  badgeMs: string;
  itemsLabel: string;
  outputSummary: string;
  outputFields: { key: string; value: string }[];
}

interface RunLogEntry {
  id: string;
  timestamp: string;
  nodeId: NodeId;
  stepOrder: number;
  label: string;
  detail: string;
  latency: string;
}

const NODES: Record<NodeId, NodeSpec> = {
  trigger: {
    id: "trigger",
    title: "When Message Received",
    subtitle: "Chat & Form Trigger",
    stepOrder: 0,
    execMs: "140 ms",
    badgeMs: "140ms",
    itemsLabel: "1 item",
    outputSummary: "Inbound lead captured from website inquiry widget",
    outputFields: [
      { key: "Sender", value: "Tariq Bennett" },
      { key: "Channel", value: "Website Chat" },
      { key: "Message", value: "Need a custom client portal & billing app" },
    ],
  },
  agent: {
    id: "agent",
    title: "AI Agent",
    subtitle: "Tools & Memory Agent",
    stepOrder: 1,
    execMs: "280 ms",
    badgeMs: "280ms",
    itemsLabel: "1 item",
    outputSummary: "Qualified lead using Model, Memory, and Calendar Tool",
    outputFields: [
      { key: "Intent", value: "Web Application · High Fit" },
      { key: "Tools Used", value: "CRM Lookup + Calendar" },
      { key: "Confidence", value: "96% Verified" },
    ],
  },
  model: {
    id: "model",
    title: "Chat Model",
    subtitle: "Reasoning Engine",
    stepOrder: 1,
    execMs: "180 ms",
    badgeMs: "180ms",
    itemsLabel: "1 call",
    outputSummary: "Structured reasoning & personalized response generation",
    outputFields: [
      { key: "Engine", value: "Frontier Reasoning Model" },
      { key: "Tone", value: "Professional & Concise" },
      { key: "Guardrails", value: "Company Playbook Active" },
    ],
  },
  memory: {
    id: "memory",
    title: "Window Memory",
    subtitle: "Session Context",
    stepOrder: 1,
    execMs: "24 ms",
    badgeMs: "24ms",
    itemsLabel: "5 turns",
    outputSummary: "Recalled previous conversation history for this contact",
    outputFields: [
      { key: "Session", value: "conv_tariq_842" },
      { key: "History", value: "3 prior messages loaded" },
      { key: "Status", value: "Context Synced" },
    ],
  },
  tool: {
    id: "tool",
    title: "CRM & Calendar",
    subtitle: "Connected Tools",
    stepOrder: 1,
    execMs: "115 ms",
    badgeMs: "115ms",
    itemsLabel: "2 checks",
    outputSummary: "Checked account history and found open discovery call slots",
    outputFields: [
      { key: "CRM Match", value: "New Prospect" },
      { key: "Next Slot", value: "Thu 2:00 PM EST" },
      { key: "Booking", value: "Discovery Link Ready" },
    ],
  },
  crm: {
    id: "crm",
    title: "Update CRM",
    subtitle: "HubSpot / Pipedrive",
    stepOrder: 2,
    execMs: "165 ms",
    badgeMs: "165ms",
    itemsLabel: "1 item",
    outputSummary: "Created qualified deal card and assigned Account Lead",
    outputFields: [
      { key: "Deal Stage", value: "Qualified Lead" },
      { key: "Owner", value: "Sami Lin" },
      { key: "Priority", value: "High · Same-Day" },
    ],
  },
  reply: {
    id: "reply",
    title: "Send Client Reply",
    subtitle: "Email & Notification",
    stepOrder: 3,
    execMs: "95 ms",
    badgeMs: "95ms",
    itemsLabel: "1 item",
    outputSummary: "Delivered tailored reply with booking link to client",
    outputFields: [
      { key: "Recipient", value: "tariq@bennettgroup.io" },
      { key: "Delivery", value: "Sent in 680ms total" },
      { key: "Team Alert", value: "Posted to #sales-leads" },
    ],
  },
};

const RECENT_RUN_LOGS: RunLogEntry[] = [
  {
    id: "log-1",
    timestamp: "14:22:08",
    nodeId: "trigger",
    stepOrder: 0,
    label: "Webhook Trigger",
    detail: "Captured inquiry from Tariq Bennett (Website Chat)",
    latency: "140ms",
  },
  {
    id: "log-2",
    timestamp: "14:22:09",
    nodeId: "agent",
    stepOrder: 1,
    label: "AI Agent",
    detail: "Qualified high-fit scope · matched Thu 2:00 PM slot",
    latency: "280ms",
  },
  {
    id: "log-3",
    timestamp: "14:22:10",
    nodeId: "reply",
    stepOrder: 3,
    label: "CRM & Reply",
    detail: "Synced HubSpot deal & sent tailored booking link",
    latency: "95ms",
  },
];

/** Authentic n8n-inspired Node Graph Brand Mark */
function N8nStyleLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="7" fill="#FF6D5A" />
      <circle cx="8" cy="14" r="2.3" fill="#FFFFFF" />
      <circle cx="14.5" cy="10" r="2.3" fill="#FFFFFF" />
      <circle cx="20.5" cy="17.5" r="2.3" fill="#FFFFFF" />
      <path
        d="M10.2 13L12.6 11.2M16.2 11.7L18.8 15.8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface AiAutomationPreviewProps {
  className?: string;
}

export function AiAutomationPreview({
  className = "",
}: AiAutomationPreviewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualInteracted, setManualInteracted] = useState(false);

  const [workflowActive, setWorkflowActive] = useState(true);
  const [execStage, setExecStage] = useState<number>(3);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<NodeId>("agent");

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
      manualInteracted ||
      isRunning
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setExecStage((prev) => (prev + 1) % 4);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [
    execStage,
    inView,
    isHovered,
    userPaused,
    manualInteracted,
    isRunning,
    reducedMotion,
  ]);

  const handleExecuteWorkflow = () => {
    setManualInteracted(true);
    setIsRunning(true);
    setExecStage(0);
    setSelectedNodeId("trigger");
    window.setTimeout(() => {
      setExecStage(1);
      setSelectedNodeId("agent");
    }, 550);
    window.setTimeout(() => {
      setExecStage(2);
      setSelectedNodeId("crm");
    }, 1250);
    window.setTimeout(() => {
      setExecStage(3);
      setSelectedNodeId("reply");
      setIsRunning(false);
    }, 1850);
  };

  const handleToggleAuto = () => {
    if (userPaused || manualInteracted) {
      setUserPaused(false);
      setManualInteracted(false);
    } else {
      setUserPaused(true);
    }
  };

  const selectedNode = NODES[selectedNodeId];
  const isDone = (order: number) => execStage >= order;
  const isCurrent = (order: number) => execStage === order;
  const showPulse = !reducedMotion && inView;

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-full min-w-0 max-w-full ${className}`}
    >
      {/* Outer AIPaya Studio Frame — Refined Warm Ivory Bezel */}
      <div className="hero-stage-enter relative overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#FAF7F2] p-3 shadow-[0_36px_80px_-28px_rgba(15,23,42,0.22),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-4">
        {/* Authentic Elevated n8n Editor Window */}
        <div className="overflow-hidden rounded-[15px] border border-[#111318]/12 bg-[#FAFAFC] shadow-[0_24px_52px_-22px_rgba(15,23,42,0.22)]">
          {/* n8n Top Editor Header with Live Status & Fictional Concept Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E6EAF0] bg-[#FFFFFF] px-3.5 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <N8nStyleLogo className="h-6 w-6 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-display text-[13px] font-bold tracking-[-0.015em] text-[#0F172A]">
                    AI Lead &amp; Support Agent
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[9.5px] font-semibold text-[#475569]">
                    Fictional Concept
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-[#64748B]">
                  <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                    {showPulse && workflowActive && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                    )}
                    <span
                      className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                        workflowActive ? "bg-[#10B981]" : "bg-[#94A3B8]"
                      }`}
                    />
                  </span>
                  <span className="truncate">
                    {workflowActive
                      ? "Live · Webhook Listening"
                      : "Paused · Manual Trigger"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setManualInteracted(true);
                  setWorkflowActive((v) => !v);
                }}
                className="hidden items-center gap-1.5 text-[11px] font-semibold text-[#334155] sm:inline-flex"
              >
                <span>{workflowActive ? "Active" : "Paused"}</span>
                <span
                  className={`relative inline-flex h-4.5 w-8 items-center rounded-full transition-colors ${
                    workflowActive ? "bg-[#10B981]" : "bg-[#CBD5E1]"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                      workflowActive ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={handleExecuteWorkflow}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#FF6D5A] px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(255,109,90,0.65)] transition-all hover:bg-[#EA5845] active:scale-[0.98] disabled:opacity-75 sm:px-3.5 sm:text-[11.5px]"
              >
                <Zap className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{isRunning ? "Executing..." : "Execute Workflow"}</span>
              </button>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={handleToggleAuto}
                  aria-label={
                    userPaused || manualInteracted
                      ? "Resume workflow wave"
                      : "Pause workflow wave"
                  }
                  className="inline-flex h-7 w-7 items-center justify-center rounded-[9px] border border-[#E6EAF0] bg-white text-[#334155] transition-colors hover:border-[#FF6D5A] hover:text-[#FF6D5A]"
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

          {/* Crisp Dot-Grid Node Canvas with Calm Traveling Light Pulses */}
          <div
            className="relative overflow-hidden bg-[#F8FAFC] px-4 py-6 sm:overflow-x-auto sm:px-6 sm:py-7"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148,163,184,0.45) 1.1px, transparent 1.1px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Mobile Compact Vertical n8n Flow (Fits 390px with zero clipping) */}
            <div className="flex flex-col items-center gap-2.5 sm:hidden">
              {(
                [
                  { id: "trigger", label: "When Message Received", sub: "Chat Trigger", order: 0, icon: MessageSquare, color: "#FF6D5A" },
                  { id: "agent", label: "AI Agent", sub: "Model · Memory · Calendar", order: 1, icon: Bot, color: "#2447F9" },
                  { id: "crm", label: "Update CRM", sub: "HubSpot", order: 2, icon: Users, color: "#0D9488" },
                  { id: "reply", label: "Send Client Reply", sub: "Email & Alert", order: 3, icon: Mail, color: "#2447F9" },
                ] as const
              ).map((mNode, idx) => {
                const Icon = mNode.icon;
                const active = selectedNodeId === mNode.id;
                return (
                  <div key={mNode.id} className="flex w-full flex-col items-center">
                    <button
                      type="button"
                      onClick={() => {
                        setManualInteracted(true);
                        setSelectedNodeId(mNode.id);
                      }}
                      className={`flex w-full items-center justify-between rounded-[13px] border-2 bg-white px-3.5 py-2.5 text-left shadow-2xs transition-all ${
                        active
                          ? "border-[#2447F9] ring-2 ring-[#2447F9]/15"
                          : isDone(mNode.order)
                            ? "border-[#10B981]"
                            : "border-[#E2E8F0]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#F8FAFC]"
                          style={{ color: mNode.color }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-[12px] font-bold text-[#0F172A]">
                            {mNode.label}
                          </span>
                          <span className="block truncate text-[10px] text-[#64748B]">
                            {mNode.sub}
                          </span>
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5">
                        <span
                          className={`rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums ${
                            isDone(mNode.order)
                              ? "bg-[#ECFDF5] text-[#059669]"
                              : "bg-[#F1F5F9] text-[#64748B]"
                          }`}
                        >
                          {NODES[mNode.id].badgeMs}
                        </span>
                        {isDone(mNode.order) && (
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                        )}
                      </span>
                    </button>
                    {idx < 3 && (
                      <span
                        className={`h-3.5 w-[2px] ${
                          execStage > mNode.order ? "bg-[#10B981]" : "bg-[#CBD5E1]"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="relative mx-auto hidden min-w-[580px] max-w-[660px] select-none sm:block">
              {/* Clean Curved Bezier Connection Wires + Calm Traveling Light Pulses */}
              <svg
                viewBox="0 0 660 272"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  id="n8n-wire-1"
                  d="M 118 76 C 154 76, 158 76, 198 76"
                  fill="none"
                  stroke={execStage >= 1 ? "#10B981" : "#CBD5E1"}
                  strokeWidth={execStage >= 1 ? "2.4" : "1.8"}
                  strokeLinecap="round"
                  className="transition-colors duration-300"
                />
                <path
                  id="n8n-wire-2"
                  d="M 382 76 C 414 76, 418 76, 444 76"
                  fill="none"
                  stroke={execStage >= 2 ? "#10B981" : "#CBD5E1"}
                  strokeWidth={execStage >= 2 ? "2.4" : "1.8"}
                  strokeLinecap="round"
                  className="transition-colors duration-300"
                />
                <path
                  id="n8n-wire-3"
                  d="M 526 76 C 550 76, 552 76, 568 76"
                  fill="none"
                  stroke={execStage >= 3 ? "#10B981" : "#CBD5E1"}
                  strokeWidth={execStage >= 3 ? "2.4" : "1.8"}
                  strokeLinecap="round"
                  className="transition-colors duration-300"
                />

                {/* Sub-Node Dashed Curved Wires */}
                <path
                  id="n8n-sub-1"
                  d="M 244 114 C 244 156, 192 160, 192 194"
                  fill="none"
                  stroke={execStage >= 1 ? "#10B981" : "#94A3B8"}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  className="transition-colors duration-300"
                />
                <path
                  id="n8n-sub-2"
                  d="M 290 114 C 290 154, 290 164, 290 194"
                  fill="none"
                  stroke={execStage >= 1 ? "#10B981" : "#94A3B8"}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  className="transition-colors duration-300"
                />
                <path
                  id="n8n-sub-3"
                  d="M 336 114 C 336 156, 388 160, 388 194"
                  fill="none"
                  stroke={execStage >= 1 ? "#10B981" : "#94A3B8"}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  className="transition-colors duration-300"
                />

                {/* Calm Light Pulses Traveling Along Active Paths */}
                {showPulse && execStage >= 1 && (
                  <circle r="3.4" fill="#10B981" opacity="0.9">
                    <animateMotion dur="1.8s" repeatCount="indefinite">
                      <mpath href="#n8n-wire-1" />
                    </animateMotion>
                  </circle>
                )}
                {showPulse && execStage >= 2 && (
                  <circle r="3.4" fill="#10B981" opacity="0.9">
                    <animateMotion dur="1.8s" begin="0.4s" repeatCount="indefinite">
                      <mpath href="#n8n-wire-2" />
                    </animateMotion>
                  </circle>
                )}
                {showPulse && execStage >= 3 && (
                  <circle r="3.2" fill="#2447F9" opacity="0.9">
                    <animateMotion dur="1.6s" begin="0.8s" repeatCount="indefinite">
                      <mpath href="#n8n-wire-3" />
                    </animateMotion>
                  </circle>
                )}
              </svg>

              {/* Wire Item Count Pills */}
              {execStage >= 1 && (
                <span className="pointer-events-none absolute top-[62px] left-[138px] rounded-full bg-[#ECFDF5] px-1.5 py-0.5 text-[8.5px] font-bold text-[#059669] ring-1 ring-[#A7F3D0]">
                  1 item
                </span>
              )}
              {execStage >= 2 && (
                <span className="pointer-events-none absolute top-[62px] left-[395px] rounded-full bg-[#ECFDF5] px-1.5 py-0.5 text-[8.5px] font-bold text-[#059669] ring-1 ring-[#A7F3D0]">
                  1 item
                </span>
              )}

              {/* ROW 1: Main Horizontal n8n Nodes */}
              <div className="relative z-10 flex items-start justify-between pt-6">
                {/* Node 1: Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setManualInteracted(true);
                    setSelectedNodeId("trigger");
                  }}
                  className="group flex w-[118px] flex-col items-center text-center"
                >
                  <div
                    className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-l-[28px] rounded-r-[15px] border-2 bg-white shadow-[0_8px_20px_-12px_rgba(15,23,42,0.18)] transition-all duration-200 group-hover:-translate-y-0.5 ${
                      selectedNodeId === "trigger"
                        ? "border-[#FF6D5A] ring-4 ring-[#FF6D5A]/15"
                        : isDone(0)
                          ? "border-[#10B981]"
                          : "border-[#D1D5DB]"
                    }`}
                  >
                    <MessageSquare className="h-7 w-7 text-[#FF6D5A]" />
                    {isDone(0) && (
                      <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                    <span className="absolute top-1/2 -right-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />
                  </div>
                  <span className="mt-2 text-[11px] font-bold leading-tight text-[#0F172A]">
                    When Message
                  </span>
                  <span className="text-[9.5px] text-[#64748B]">Received</span>
                  <span
                    className={`mt-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-semibold tabular-nums ${
                      isDone(0)
                        ? "bg-[#ECFDF5] text-[#059669] ring-1 ring-[#A7F3D0]/80"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {NODES.trigger.badgeMs}
                  </span>
                </button>

                {/* Node 2: Wide AI Agent Node */}
                <button
                  type="button"
                  onClick={() => {
                    setManualInteracted(true);
                    setSelectedNodeId("agent");
                  }}
                  className="group flex w-[184px] flex-col items-center text-center"
                >
                  <div
                    className={`relative flex h-[84px] w-[184px] items-center gap-3 rounded-[15px] border-2 bg-white px-4 shadow-[0_12px_26px_-14px_rgba(36,71,249,0.22)] transition-all duration-200 group-hover:-translate-y-0.5 ${
                      selectedNodeId === "agent"
                        ? "border-[#2447F9] ring-4 ring-[#2447F9]/15"
                        : isCurrent(1)
                          ? "border-[#F59E0B] ring-4 ring-[#F59E0B]/15"
                          : isDone(1)
                            ? "border-[#10B981]"
                            : "border-[#D1D5DB]"
                    }`}
                  >
                    <span className="absolute top-1/2 -left-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />
                    <span className="absolute top-1/2 -right-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[#EEF2FF] text-[#2447F9]">
                      <Bot className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 text-left">
                      <span className="block font-display text-[12.5px] font-bold text-[#0F172A]">
                        AI Agent
                      </span>
                      <span className="block text-[9.5px] text-[#64748B]">
                        Tools &amp; Memory
                      </span>
                      <span
                        className={`mt-1 inline-block rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-semibold tabular-nums ${
                          isDone(1)
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#F1F5F9] text-[#64748B]"
                        }`}
                      >
                        {NODES.agent.badgeMs}
                      </span>
                    </div>

                    {isDone(1) && (
                      <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}

                    <div className="pointer-events-none absolute -bottom-2.5 inset-x-4 flex justify-between">
                      <span className="h-2.5 w-2.5 rotate-45 border border-[#64748B] bg-white" />
                      <span className="h-2.5 w-2.5 rotate-45 border border-[#64748B] bg-white" />
                      <span className="h-2.5 w-2.5 rotate-45 border border-[#64748B] bg-white" />
                    </div>
                  </div>
                  <div className="mt-2.5 flex w-full justify-between px-3 text-[8.5px] font-semibold text-[#64748B]">
                    <span>Model*</span>
                    <span>Memory</span>
                    <span>Tool</span>
                  </div>
                </button>

                {/* Node 3: CRM */}
                <button
                  type="button"
                  onClick={() => {
                    setManualInteracted(true);
                    setSelectedNodeId("crm");
                  }}
                  className="group flex w-[84px] flex-col items-center text-center"
                >
                  <div
                    className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-[15px] border-2 bg-white shadow-[0_8px_20px_-12px_rgba(15,23,42,0.18)] transition-all duration-200 group-hover:-translate-y-0.5 ${
                      selectedNodeId === "crm"
                        ? "border-[#0D9488] ring-4 ring-[#0D9488]/15"
                        : isDone(2)
                          ? "border-[#10B981]"
                          : "border-[#D1D5DB]"
                    }`}
                  >
                    <span className="absolute top-1/2 -left-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />
                    <span className="absolute top-1/2 -right-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />
                    <Users className="h-7 w-7 text-[#0D9488]" />
                    {isDone(2) && (
                      <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <span className="mt-2 text-[11px] font-bold leading-tight text-[#0F172A]">
                    Update CRM
                  </span>
                  <span className="text-[9.5px] text-[#64748B]">HubSpot</span>
                  <span
                    className={`mt-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-semibold tabular-nums ${
                      isDone(2)
                        ? "bg-[#ECFDF5] text-[#059669] ring-1 ring-[#A7F3D0]/80"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {NODES.crm.badgeMs}
                  </span>
                </button>

                {/* Node 4: Reply */}
                <button
                  type="button"
                  onClick={() => {
                    setManualInteracted(true);
                    setSelectedNodeId("reply");
                  }}
                  className="group flex w-[92px] flex-col items-center text-center"
                >
                  <div
                    className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-[15px] border-2 bg-white shadow-[0_8px_20px_-12px_rgba(15,23,42,0.18)] transition-all duration-200 group-hover:-translate-y-0.5 ${
                      selectedNodeId === "reply"
                        ? "border-[#2447F9] ring-4 ring-[#2447F9]/15"
                        : isDone(3)
                          ? "border-[#10B981]"
                          : "border-[#D1D5DB]"
                    }`}
                  >
                    <span className="absolute top-1/2 -left-2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-[#94A3B8]" />
                    <Mail className="h-7 w-7 text-[#2447F9]" />
                    {isDone(3) && (
                      <span className="absolute -right-1.5 -bottom-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <span className="mt-2 text-[11px] font-bold leading-tight text-[#0F172A]">
                    Send Reply
                  </span>
                  <span className="text-[9.5px] text-[#64748B]">Email</span>
                  <span
                    className={`mt-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] font-semibold tabular-nums ${
                      isDone(3)
                        ? "bg-[#ECFDF5] text-[#059669] ring-1 ring-[#A7F3D0]/80"
                        : "bg-[#F1F5F9] text-[#64748B]"
                    }`}
                  >
                    {NODES.reply.badgeMs}
                  </span>
                </button>
              </div>

              {/* ROW 2: Circular Sub-Nodes (Model, Memory, Calendar Tool) */}
              <div className="relative z-10 mt-10 flex items-start justify-center gap-10 pr-16">
                {(
                  [
                    {
                      id: "model",
                      label: "Chat Model",
                      sub: "AI Brain",
                      icon: Brain,
                      color: "#7C3AED",
                    },
                    {
                      id: "memory",
                      label: "Memory",
                      sub: "Chat History",
                      icon: Database,
                      color: "#D97706",
                    },
                    {
                      id: "tool",
                      label: "Calendar Tool",
                      sub: "Book Slots",
                      icon: Wrench,
                      color: "#0284C7",
                    },
                  ] as const
                ).map((sub) => {
                  const Icon = sub.icon;
                  const active = selectedNodeId === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        setManualInteracted(true);
                        setSelectedNodeId(sub.id);
                      }}
                      className="group flex flex-col items-center text-center"
                    >
                      <div
                        className={`relative flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 bg-white shadow-[0_6px_16px_-10px_rgba(15,23,42,0.2)] transition-all duration-200 group-hover:-translate-y-0.5 ${
                          active
                            ? "border-[#2447F9] ring-4 ring-[#2447F9]/15"
                            : isDone(1)
                              ? "border-[#10B981]"
                              : "border-[#D1D5DB]"
                        }`}
                      >
                        <Icon
                          className="h-5 w-5"
                          style={{ color: sub.color }}
                        />
                        {isDone(1) && (
                          <span className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </div>
                      <span className="mt-1.5 text-[10.5px] font-bold text-[#0F172A]">
                        {sub.label}
                      </span>
                      <span className="text-[9px] text-[#64748B]">
                        {sub.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Elevated Readable Node Output, Incoming Payload & Recent-Run Log Panel */}
          <div className="border-t border-[#E6EAF0] bg-[#FFFFFF] p-3.5 sm:px-5 sm:py-4.5">
            {/* Incoming Payload Requester Context Bar */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[#E6EAF0] bg-[#F8FAFC] px-3 py-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#2447F9]/20 bg-[#EEF2FF] font-display text-[10.5px] font-bold tracking-[0.02em] text-[#2447F9]"
                >
                  CB
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[11.5px] font-bold text-[#0F172A]">
                    Tariq Bennett{" "}
                    <span className="font-normal text-[#64748B]">
                      · bennettgroup.io
                    </span>
                  </span>
                  <span className="block truncate text-[10px] text-[#64748B]">
                    Inbound Payload · Website Chat Widget
                  </span>
                </div>
              </div>
              <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#475569] ring-1 ring-[#E2E8F0]">
                run_8429a
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FF6D5A]" />
                <span className="truncate font-display text-[12.5px] font-bold tracking-[-0.01em] text-[#0F172A]">
                  Node Output · {selectedNode.title}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2 text-[10.5px]">
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-semibold text-[#059669]">
                  {selectedNode.itemsLabel}
                </span>
                <span className="font-mono tabular-nums text-[#64748B]">
                  {selectedNode.execMs}
                </span>
              </div>
            </div>

            <p className="mt-1.5 text-[12px] text-[#475569]">
              {selectedNode.outputSummary}
            </p>

            <div className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-2.5">
              {selectedNode.outputFields.map((field) => (
                <div
                  key={field.key}
                  className="min-w-0 rounded-[10px] border border-[#E6EAF0] bg-[#F8FAFC] px-3 py-2 sm:px-3.5 sm:py-2.5"
                >
                  <span className="block text-[9.5px] font-semibold tracking-[0.06em] text-[#64748B] uppercase">
                    {field.key}
                  </span>
                  <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-[#0F172A] sm:text-[12px]">
                    {field.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Structured Recent-Run Execution Log */}
            <div className="mt-3.5 border-t border-[#E6EAF0] pt-3">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                  Recent Run Log
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#059669]">
                  3/3 steps verified · 680ms
                </span>
              </div>
              <div className="space-y-1.5">
                {RECENT_RUN_LOGS.map((entry) => {
                  const completed = isDone(entry.stepOrder);
                  const focused = selectedNodeId === entry.nodeId;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => {
                        setManualInteracted(true);
                        setSelectedNodeId(entry.nodeId);
                      }}
                      className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-[8px] border px-2.5 py-1.5 text-left transition-colors ${
                        focused
                          ? "border-[#2447F9]/35 bg-[#EEF2FF]/50"
                          : "border-[#E6EAF0]/80 bg-[#F8FAFC]/70 hover:bg-[#F1F5F9]"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            completed ? "bg-[#10B981]" : "bg-[#CBD5E1]"
                          }`}
                        />
                        <span className="shrink-0 font-mono text-[10px] font-semibold tabular-nums text-[#64748B]">
                          {entry.timestamp}
                        </span>
                        <span className="truncate text-[11px] font-semibold text-[#0F172A]">
                          {entry.label}
                        </span>
                        <span className="hidden truncate text-[10.5px] text-[#64748B] sm:inline">
                          · {entry.detail}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] font-semibold tabular-nums text-[#059669]">
                        {entry.latency}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Clear, Honest Fictional-Concept Disclosure */}
        <p className="mt-2.5 px-1 text-[11.5px] leading-relaxed text-[#525866]">
          Illustrative concept showcase · Simulated AI workflow created by AIPaya to demonstrate custom automation architecture and node clarity
        </p>
      </div>
    </div>
  );
}
