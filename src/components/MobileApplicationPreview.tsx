"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Calendar,
  CheckCircle2,
  CreditCard,
  Home,
  MapPin,
  Pause,
  Play,
  User,
  Wifi,
  WifiOff,
} from "lucide-react";

type MobileTab = "home" | "book" | "wallet" | "profile";
type DeviceOS = "ios" | "android";

const DAYS = [
  { id: "thu", day: "Thu", num: "14" },
  { id: "fri", day: "Fri", num: "15" },
  { id: "sat", day: "Sat", num: "16" },
];

const SLOTS = [
  { time: "Today · 10:30 AM", specialist: "Karim Mansour", initials: "KM", tone: "bg-[#EEF2FF] text-[#4338CA]" },
  { time: "Thu · 2:00 PM", specialist: "Devon Kim", initials: "DK", tone: "bg-[#FFF1F2] text-[#BE123C]" },
  { time: "Fri · 4:15 PM", specialist: "Sana Lin", initials: "SL", tone: "bg-[#ECFDF5] text-[#047857]" },
];

const WEEKLY_ACTIVITY = [
  { day: "M", pct: 72, active: true },
  { day: "T", pct: 48, active: true },
  { day: "W", pct: 88, active: true },
  { day: "T", pct: 64, active: true },
  { day: "F", pct: 95, active: true },
  { day: "S", pct: 30, active: false },
  { day: "S", pct: 22, active: false },
];

const RECEIPTS = [
  {
    id: "act-1",
    title: "Private Wellness Session",
    meta: "Today · 10:30 AM · Karim Mansour",
    initials: "ER",
    tone: "bg-[#EEF2FF] text-[#4338CA]",
    amount: "$85.00",
    status: "Confirmed",
  },
  {
    id: "act-2",
    title: "Day Pass & Lounge",
    meta: "Thu · 2:00 PM · Apple Pay",
    initials: "DK",
    tone: "bg-[#FFF1F2] text-[#BE123C]",
    amount: "$42.00",
    status: "Pass Active",
  },
  {
    id: "act-3",
    title: "Monthly Membership",
    meta: "Updated 3m ago · Auto-renew",
    initials: "MP",
    tone: "bg-[#ECFDF5] text-[#047857]",
    amount: "$129.00",
    status: "Synced",
  },
];

/** Bespoke Luma Mobile Brand Mark */
function LumaLogoMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="8" fill="#4F46E5" />
      <path
        d="M8.5 18.5C8.5 13.8 11.4 10 15.5 10C17.4 10 19 10.8 20 12.1"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="18.2" cy="17.8" r="2.6" fill="#FB7185" />
    </svg>
  );
}

interface MobileApplicationPreviewProps {
  className?: string;
}

export function MobileApplicationPreview({
  className = "",
}: MobileApplicationPreviewProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [manualInteracted, setManualInteracted] = useState(false);

  const [tab, setTab] = useState<MobileTab>("home");
  const [deviceOS, setDeviceOS] = useState<DeviceOS>("ios");
  const [checkedIn, setCheckedIn] = useState(false);
  const [selectedDay, setSelectedDay] = useState("fri");
  const [selectedSlot, setSelectedSlot] = useState("Thu · 2:00 PM");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [pushBanner, setPushBanner] = useState<string | null>(null);
  const [offlineMode, setOfflineMode] = useState(false);
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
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
      const next = (autoStep + 1) % 4;
      setAutoStep(next);
      if (next === 0) {
        setTab("home");
        setCheckedIn(false);
        setPushBanner(null);
      } else if (next === 1) {
        setTab("home");
        setCheckedIn(true);
      } else if (next === 2) {
        setTab("book");
        setBookingConfirmed(false);
      } else {
        setTab("wallet");
      }
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [autoStep, inView, isHovered, userPaused, manualInteracted, reducedMotion]);

  const fireReminder = (msg: string) => {
    setPushBanner(msg);
    window.setTimeout(() => {
      setPushBanner((curr) => (curr === msg ? null : curr));
    }, 3400);
  };

  const handleConfirmBooking = () => {
    setManualInteracted(true);
    setBookingConfirmed(true);
    fireReminder(`Confirmed · ${selectedSlot}`);
  };

  const handleToggleAuto = () => {
    if (userPaused || manualInteracted) {
      setUserPaused(false);
      setManualInteracted(false);
      setTab("home");
    } else {
      setUserPaused(true);
    }
  };

  const renderReceiptStatus = (status: string) => {
    if (status === "Confirmed") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]/80">
          Confirmed
        </span>
      );
    }
    if (status === "Pass Active") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[9px] font-semibold text-[#4338CA] ring-1 ring-[#C7D2FE]/80">
          Pass Active
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F5] px-2 py-0.5 text-[9px] font-semibold text-[#3F3F46] ring-1 ring-[#E4E4E7]">
        Synced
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
      <div className="hero-stage-enter relative overflow-hidden rounded-[22px] border border-[#111318]/12 bg-[#FAF7F2] p-3 shadow-[0_36px_80px_-28px_rgba(24,24,27,0.24),0_12px_28px_-16px_rgba(24,24,27,0.12)] sm:p-4">
        {/* Clean Interactive Controls */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <LumaLogoMark className="h-5 w-5 shrink-0" />
            <span className="truncate text-[12px] font-semibold tracking-[-0.01em] text-[#1E2433]">
              Luma App · iOS &amp; Android Experience
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <div
              className="inline-flex rounded-full border border-[#111318]/12 bg-white p-0.5 shadow-2xs"
              role="tablist"
              aria-label="Phone platform style"
            >
              {(
                [
                  { id: "ios", label: "iPhone" },
                  { id: "android", label: "Android" },
                ] as const
              ).map((os) => (
                <button
                  key={os.id}
                  type="button"
                  role="tab"
                  aria-selected={deviceOS === os.id}
                  onClick={() => {
                    setManualInteracted(true);
                    setDeviceOS(os.id);
                  }}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-all duration-200 ${
                    deviceOS === os.id
                      ? "bg-[#4F46E5] text-white shadow-2xs"
                      : "text-[#475569] hover:text-[#111318]"
                  }`}
                >
                  {os.label}
                </button>
              ))}
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={handleToggleAuto}
                aria-label={
                  userPaused || manualInteracted
                    ? "Resume mobile showcase"
                    : "Pause mobile showcase"
                }
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#111318]/12 bg-white text-[#1E2433] transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5]"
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

        {/* Luminous Editorial Mobile Stage */}
        <div className="relative grid items-center gap-6 rounded-[15px] border border-[#111318]/10 bg-[radial-gradient(circle_at_28%_30%,rgba(79,70,229,0.09),transparent_55%),linear-gradient(135deg,#F7F8FC_0%,#FFFFFF_52%,#F2F4FB_100%)] p-3.5 sm:min-h-[546px] sm:grid-cols-12 sm:gap-7 sm:p-7">
          {/* Refined Titanium Smartphone Frame */}
          <div className="flex flex-col items-center sm:col-span-6">
            <div className="w-full max-w-[288px] rounded-[46px] bg-gradient-to-b from-[#3F3F46] via-[#18181B] to-[#27272A] p-[2.5px] shadow-[0_34px_68px_-22px_rgba(24,24,27,0.44),0_12px_28px_-14px_rgba(79,70,229,0.22)] sm:w-[294px] sm:max-w-none">
              <div className="relative w-full overflow-hidden rounded-[43px] border-[6px] border-[#111113] bg-[#FFFFFF]">
                {/* Top Hardware Bar */}
                <div className="relative flex h-9 items-center justify-between bg-[#FFFFFF] px-5 pt-2 text-[10.5px] font-bold tabular-nums text-[#18181B]">
                  <span>9:41</span>
                  {deviceOS === "ios" ? (
                    <span
                      className="h-[18px] w-[76px] rounded-full bg-[#111113]"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-[#111113]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="flex items-center gap-1">
                    {offlineMode ? (
                      <WifiOff className="h-3.5 w-3.5 text-[#F43F5E]" />
                    ) : (
                      <Wifi className="h-3.5 w-3.5 text-[#18181B]" />
                    )}
                  </span>
                </div>

                {/* Live Push Notification Banner Inside Phone */}
                {pushBanner && (
                  <div className="absolute inset-x-3 top-10 z-30 flex items-center gap-2.5 rounded-[16px] border border-white/12 bg-[#18181B]/95 px-3.5 py-2.5 text-white shadow-xl backdrop-blur-md">
                    <LumaLogoMark className="h-6 w-6 shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[9.5px] font-semibold text-white/65">
                        Luma · Updated 3m ago
                      </span>
                      <span className="block truncate text-[11px] font-semibold">
                        {pushBanner}
                      </span>
                    </div>
                  </div>
                )}

                {/* Spacious Luxury App Viewport */}
                <div className="flex h-[462px] flex-col justify-between bg-[#F9FAFC] px-3.5 pt-2 pb-3 text-[#18181B]">
                  {offlineMode && (
                    <div className="mb-1.5 rounded-[10px] bg-[#FFF1F2] px-2.5 py-1 text-center text-[9.5px] font-semibold text-[#E11D48] ring-1 ring-[#FECDD3]">
                      Offline Mode · Passes cached on device
                    </div>
                  )}

                  {/* SCREEN 1: HOME */}
                  {tab === "home" && (
                    <div className="flex flex-1 flex-col justify-between gap-2">
                      <div>
                        {/* Member Header with Initials Avatar & Live Sync Pill */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#4338CA] ring-2 ring-white shadow-2xs"
                              aria-hidden="true"
                            >
                              MP
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate font-display text-[13.5px] font-bold tracking-[-0.02em] text-[#18181B]">
                                  Omar Rami
                                </span>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#047857]">
                                <span className="relative flex h-1.5 w-1.5 items-center justify-center" aria-hidden="true">
                                  {!reducedMotion && !offlineMode && (
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                                  )}
                                  <span
                                    className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                                      offlineMode ? "bg-[#F43F5E]" : "bg-[#10B981]"
                                    }`}
                                  />
                                </span>
                                <span className={offlineMode ? "text-[#E11D48]" : "text-[#047857]"}>
                                  {offlineMode ? "Offline" : "Synced"}
                                </span>
                                <span className="text-[#94A3B8]">·</span>
                                <span className="font-medium text-[#71717A]">Updated 3m ago</span>
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              fireReminder("Suite 4B is ready · Today 10:30 AM");
                            }}
                            aria-label="Show reminder notification"
                            className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#18181B] shadow-2xs transition-colors hover:border-[#4F46E5]"
                          >
                            <Bell className="h-3.5 w-3.5" />
                            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
                          </button>
                        </div>

                        {/* Elevated Indigo Pass Card */}
                        <div className="relative mt-2.5 overflow-hidden rounded-[18px] bg-gradient-to-br from-[#4F46E5] via-[#4338CA] to-[#312E81] p-3.5 text-white shadow-[0_14px_28px_-12px_rgba(79,70,229,0.52)]">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-[#818CF8]/25 blur-xl"
                          />
                          <div className="relative flex items-center justify-between gap-1 text-[9.5px] text-white/85">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/25 px-2 py-0.5 font-semibold text-[#A7F3D0] ring-1 ring-[#34D399]/35">
                              Pass Active
                            </span>
                            <span className="rounded-full bg-white/15 px-2 py-0.5 font-semibold tabular-nums text-white">
                              Today · 10:30 AM
                            </span>
                          </div>
                          <h4 className="relative mt-2 font-display text-[15px] font-bold tracking-[-0.02em]">
                            Private Studio Session
                          </h4>
                          <div className="relative mt-1 flex items-center justify-between gap-2 text-[10px] text-white/85">
                            <span className="flex items-center gap-1 truncate">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">Suite 4B · Downtown</span>
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/14 px-2 py-0.5 text-[9.5px] font-semibold">
                              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white text-[8px] font-bold text-[#3730A3]">
                                ER
                              </span>
                              <span>Confirmed</span>
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setCheckedIn((prev) => !prev);
                            }}
                            className={`relative mt-3 flex w-full items-center justify-center gap-1.5 rounded-full py-1.5 text-[11px] font-bold transition-all active:scale-[0.98] ${
                              checkedIn
                                ? "bg-[#10B981] text-white"
                                : "bg-white text-[#312E81] shadow-sm hover:bg-[#EEF2FF]"
                            }`}
                          >
                            {checkedIn ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>Checked In</span>
                              </>
                            ) : (
                              <span>Tap to Check In</span>
                            )}
                          </button>
                        </div>

                        {/* Mini Weekly Activity / Attendance Bar Strip */}
                        <div className="mt-2.5 rounded-[14px] border border-[#E6E8EF] bg-white px-3 py-2.5 shadow-[0_2px_8px_-4px_rgba(24,24,27,0.06)]">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-[#18181B]">
                              Weekly Activity
                            </span>
                            <span className="font-semibold tabular-nums text-[#4F46E5]">
                              5 / 7 days
                            </span>
                          </div>
                          <div
                            className="mt-2 grid h-9 grid-cols-7 items-end gap-1.5"
                            aria-label="Weekly attendance activity"
                          >
                            {WEEKLY_ACTIVITY.map((bar, idx) => (
                              <div
                                key={`${bar.day}-${idx}`}
                                className="flex h-full flex-col items-center justify-end gap-1"
                              >
                                <div className="flex h-6 w-full items-end rounded-full bg-[#F1F5F9] p-[1.5px]">
                                  <span
                                    className={`w-full rounded-full transition-all duration-500 ${
                                      bar.active
                                        ? idx === 4
                                          ? "bg-[#10B981]"
                                          : "bg-[#4F46E5]"
                                        : "bg-[#CBD5E1]"
                                    }`}
                                    style={{ height: `${bar.pct}%` }}
                                  />
                                </div>
                                <span className="text-[8.5px] font-semibold text-[#71717A]">
                                  {bar.day}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Quick Action Cards */}
                        <div className="mt-2.5 grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setTab("book");
                            }}
                            className="rounded-[13px] border border-[#E6E8EF] bg-white p-2.5 text-left shadow-[0_2px_8px_-4px_rgba(24,24,27,0.08)] transition-all hover:border-[#4F46E5]/50 hover:shadow-sm"
                          >
                            <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#EEF2FF] text-[#4F46E5]">
                              <Calendar className="h-3.5 w-3.5" />
                            </span>
                            <span className="mt-1.5 block text-[11.5px] font-bold text-[#18181B]">
                              Book Visit
                            </span>
                            <span className="block text-[9.5px] text-[#71717A]">
                              Thu · 2:00 PM open
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setManualInteracted(true);
                              setTab("wallet");
                            }}
                            className="rounded-[13px] border border-[#E6E8EF] bg-white p-2.5 text-left shadow-[0_2px_8px_-4px_rgba(24,24,27,0.08)] transition-all hover:border-[#F43F5E]/50 hover:shadow-sm"
                          >
                            <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#FFF1F2] text-[#F43F5E]">
                              <CreditCard className="h-3.5 w-3.5" />
                            </span>
                            <span className="mt-1.5 block text-[11.5px] font-bold text-[#18181B]">
                              My Pass
                            </span>
                            <span className="block text-[9.5px] text-[#71717A]">
                              3 synced receipts
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SCREEN 2: BOOKING */}
                  {tab === "book" && (
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-semibold tracking-[0.08em] text-[#4F46E5] uppercase">
                          Book Appointment
                        </span>
                        <h4 className="mt-0.5 font-display text-[16px] font-bold tracking-[-0.02em] text-[#18181B]">
                          Choose a time slot
                        </h4>

                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {DAYS.map((d) => (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => {
                                setManualInteracted(true);
                                setSelectedDay(d.id);
                                setBookingConfirmed(false);
                              }}
                              className={`rounded-[13px] border py-2 text-center transition-all ${
                                selectedDay === d.id
                                  ? "border-[#4F46E5] bg-[#4F46E5] text-white shadow-sm"
                                  : "border-[#E6E8EF] bg-white text-[#18181B] hover:border-[#CBD5E1]"
                              }`}
                            >
                              <span className="block text-[10px] opacity-80">
                                {d.day}
                              </span>
                              <span className="block font-display text-[14.5px] font-bold tabular-nums">
                                {d.num}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="mt-3 space-y-2">
                          {SLOTS.map((slot) => {
                            const active = selectedSlot === slot.time;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                onClick={() => {
                                  setManualInteracted(true);
                                  setSelectedSlot(slot.time);
                                  setBookingConfirmed(false);
                                }}
                                className={`flex w-full items-center justify-between gap-2 rounded-[12px] border px-3 py-2 text-left transition-all ${
                                  active
                                    ? "border-[#4F46E5] bg-[#EEF2FF] text-[#3730A3]"
                                    : "border-[#E6E8EF] bg-white text-[#3F3F46] hover:border-[#CBD5E1]"
                                }`}
                              >
                                <div className="flex min-w-0 items-center gap-2">
                                  <span
                                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${slot.tone}`}
                                  >
                                    {slot.initials}
                                  </span>
                                  <div className="min-w-0">
                                    <span className="block truncate text-[11px] font-bold tabular-nums">
                                      {slot.time}
                                    </span>
                                    <span className="block truncate text-[9.5px] opacity-75">
                                      {slot.specialist}
                                    </span>
                                  </div>
                                </div>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                                    active
                                      ? "bg-[#4F46E5] text-white"
                                      : "bg-[#ECFDF5] text-[#047857]"
                                  }`}
                                >
                                  {active && bookingConfirmed ? "Confirmed" : "Open"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleConfirmBooking}
                        className={`mt-3 w-full rounded-full py-2.5 text-[11.5px] font-bold text-white transition-all active:scale-[0.98] ${
                          bookingConfirmed
                            ? "bg-[#10B981]"
                            : "bg-[#4F46E5] shadow-sm hover:bg-[#4338CA]"
                        }`}
                      >
                        {bookingConfirmed
                          ? "Confirmed ✓"
                          : `Confirm ${selectedSlot}`}
                      </button>
                    </div>
                  )}

                  {/* SCREEN 3: WALLET & RECEIPTS */}
                  {tab === "wallet" && (
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-semibold tracking-[0.08em] text-[#4F46E5] uppercase">
                            Membership &amp; Receipts
                          </span>
                          <h4 className="mt-0.5 font-display text-[16px] font-bold tracking-[-0.02em] text-[#18181B]">
                            Recent Payments
                          </h4>
                        </div>
                        <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[9px] font-semibold text-[#4338CA] ring-1 ring-[#C7D2FE]/80">
                          Pass Active
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {RECEIPTS.map((act) => (
                          <div
                            key={act.id}
                            className="flex items-center justify-between gap-2 rounded-[13px] border border-[#E6E8EF] bg-white p-2.5 shadow-2xs"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[9.5px] font-bold ${act.tone}`}
                              >
                                {act.initials}
                              </span>
                              <div className="min-w-0">
                                <span className="block truncate text-[11.5px] font-bold text-[#18181B]">
                                  {act.title}
                                </span>
                                <span className="block truncate text-[9.5px] text-[#71717A]">
                                  {act.meta}
                                </span>
                              </div>
                            </div>
                            <div className="shrink-0 text-right">
                              <span className="block text-[11.5px] font-bold tabular-nums text-[#18181B]">
                                {act.amount}
                              </span>
                              <div className="mt-0.5">
                                {renderReceiptStatus(act.status)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SCREEN 4: PROFILE */}
                  {tab === "profile" && (
                    <div className="flex flex-1 flex-col">
                      <span className="text-[10px] font-semibold tracking-[0.08em] text-[#4F46E5] uppercase">
                        Member Profile
                      </span>
                      <h4 className="mt-0.5 font-display text-[16px] font-bold tracking-[-0.02em] text-[#18181B]">
                        My Preferences
                      </h4>

                      <div className="mt-3 flex items-center justify-between rounded-[13px] border border-[#E6E8EF] bg-white p-3 shadow-2xs">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[12px] font-bold text-[#4338CA]">
                            MP
                          </span>
                          <div className="min-w-0">
                            <span className="block truncate text-[12px] font-bold text-[#18181B]">
                              Omar Rami
                            </span>
                            <span className="block truncate text-[9.5px] text-[#71717A]">
                              Updated 3m ago
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]/80">
                          Pass Active
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-2">
                        <div className="flex items-center justify-between rounded-[13px] border border-[#E6E8EF] bg-white px-3.5 py-2.5 shadow-2xs">
                          <span className="text-[11.5px] font-semibold">
                            Face ID Unlock
                          </span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={faceIdEnabled}
                            onClick={() => {
                              setManualInteracted(true);
                              setFaceIdEnabled((v) => !v);
                            }}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              faceIdEnabled ? "bg-[#4F46E5]" : "bg-[#D4D4D8]"
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                                faceIdEnabled
                                  ? "translate-x-4.5"
                                  : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>

                        <div className="flex items-center justify-between rounded-[13px] border border-[#E6E8EF] bg-white px-3.5 py-2.5 shadow-2xs">
                          <span className="text-[11.5px] font-semibold">
                            Visit Reminders
                          </span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked={remindersEnabled}
                            onClick={() => {
                              setManualInteracted(true);
                              setRemindersEnabled((v) => !v);
                            }}
                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                              remindersEnabled ? "bg-[#4F46E5]" : "bg-[#D4D4D8]"
                            }`}
                          >
                            <span
                              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                                remindersEnabled
                                  ? "translate-x-4.5"
                                  : "translate-x-1"
                              }`}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Floating Luxury Bottom Tab Bar */}
                  <nav
                    className="mt-2.5 grid grid-cols-4 rounded-[20px] border border-[#E6E8EF] bg-white/95 p-1.5 shadow-[0_8px_20px_-10px_rgba(24,24,27,0.16)] backdrop-blur-md"
                    aria-label="Luma mobile navigation"
                  >
                    {(
                      [
                        { id: "home", label: "Home", icon: Home },
                        { id: "book", label: "Book", icon: Calendar },
                        { id: "wallet", label: "Wallet", icon: CreditCard },
                        { id: "profile", label: "Profile", icon: User },
                      ] as const
                    ).map((item) => {
                      const Icon = item.icon;
                      const active = tab === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setManualInteracted(true);
                            setTab(item.id);
                          }}
                          className={`flex flex-col items-center justify-center rounded-[14px] py-1.5 text-[9.5px] font-semibold transition-all duration-200 ${
                            active
                              ? "bg-[#EEF2FF] text-[#4F46E5]"
                              : "text-[#71717A] hover:text-[#18181B]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span className="mt-0.5">{item.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>
            </div>
          </div>

          {/* Spacious Editorial Companion Panel with Fictional Concept Badge */}
          <div className="flex min-w-0 flex-col justify-center gap-5 sm:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <LumaLogoMark className="h-7 w-7 shrink-0" />
                  <span className="font-display text-[14px] font-bold tracking-[-0.015em] text-[#18181B]">
                    Luma Mobile Experience
                  </span>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#475569] ring-1 ring-[#E2E8F0]">
                  Fictional Concept
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-[21px] font-bold leading-[1.18] tracking-[-0.025em] text-[#0F172A] sm:text-[22px]">
                Fast booking, instant check-in, and smooth touch navigation
              </h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#475569]">
                Tap directly inside the phone screen to browse visits, reserve a time slot, or preview live notifications below
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10.5px] font-semibold text-[#047857] ring-1 ring-[#A7F3D0]/80">
                  <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                    {!reducedMotion && !offlineMode && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
                    )}
                    <span
                      className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                        offlineMode ? "bg-[#F43F5E]" : "bg-[#10B981]"
                      }`}
                    />
                  </span>
                  {offlineMode ? "Offline Cached" : "Synced · Updated 3m ago"}
                </span>
                <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[10.5px] font-semibold text-[#4338CA] ring-1 ring-[#C7D2FE]/80">
                  Pass Active
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => {
                  setManualInteracted(true);
                  fireReminder("Reminder: Session starts Today · 10:30 AM");
                }}
                className="flex w-full items-center justify-between gap-2 rounded-[14px] border border-[#E6EAF0] bg-white px-3.5 py-3.5 text-left shadow-[0_2px_10px_-6px_rgba(15,23,42,0.12)] transition-all hover:border-[#4F46E5]/55 hover:shadow-sm active:scale-[0.99] sm:px-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF2FF] text-[#4F46E5]">
                    <Bell className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-bold text-[#0F172A]">
                      Try Live Reminder Alert
                    </span>
                    <span className="block text-[11px] text-[#64748B]">
                      See a real notification drop onto the phone
                    </span>
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-[#4F46E5] px-3 py-1 text-[10.5px] font-semibold text-white">
                  Try
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setManualInteracted(true);
                  setOfflineMode((v) => !v);
                }}
                className="flex w-full items-center justify-between gap-2 rounded-[14px] border border-[#E6EAF0] bg-white px-3.5 py-3.5 text-left shadow-[0_2px_10px_-6px_rgba(15,23,42,0.12)] transition-all hover:border-[#F43F5E]/55 hover:shadow-sm active:scale-[0.99] sm:px-4"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF1F2] text-[#F43F5E]">
                    {offlineMode ? (
                      <WifiOff className="h-4 w-4" />
                    ) : (
                      <Wifi className="h-4 w-4" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-bold text-[#0F172A]">
                      {offlineMode ? "Offline Mode Active" : "Try Offline Mode"}
                    </span>
                    <span className="block text-[11px] text-[#64748B]">
                      Customers still see passes and bookings with no signal
                    </span>
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-[10.5px] font-semibold transition-colors ${
                    offlineMode
                      ? "bg-[#F43F5E] text-white"
                      : "bg-[#F1F5F9] text-[#475569]"
                  }`}
                >
                  {offlineMode ? "On" : "Off"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Clear, Honest Fictional-Concept Disclosure */}
        <p className="mt-2.5 px-1 text-[11.5px] leading-relaxed text-[#525866]">
          Illustrative concept showcase · Luma is a fictional mobile application created by AIPaya to demonstrate custom iOS and Android product design
        </p>
      </div>
    </div>
  );
}
