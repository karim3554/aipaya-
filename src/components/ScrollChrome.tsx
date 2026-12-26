"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

const BACK_TO_TOP_THRESHOLD = 420;

export function ScrollChrome() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId: number | null = null;
    let lastShowTop: boolean | null = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextShowTop = scrollY > BACK_TO_TOP_THRESHOLD;
      if (nextShowTop !== lastShowTop) {
        lastShowTop = nextShowTop;
        setShowTop(nextShowTop);
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  const handleBackToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* Top cobalt reading progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[120] h-[2.5px] bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#2447F9] via-[#3B5BFF] to-[#2447F9] will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* Floating Back-to-Top button (desktop only to avoid overlapping MobileQuickDock on mobile) */}
      <button
        type="button"
        onClick={handleBackToTop}
        aria-label="Back to top"
        aria-hidden={!showTop}
        tabIndex={showTop ? 0 : -1}
        className={`fixed right-5 bottom-7 z-[90] hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-obsidian text-white shadow-[0_14px_30px_-10px_rgba(17,19,24,0.45)] transition-[opacity,transform,background-color,border-color] duration-300 hover:border-[#2447F9] hover:bg-[#2447F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2447F9] focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:translate-y-0 motion-reduce:transition-none lg:inline-flex ${
          showTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp className="h-4.5 w-4.5" aria-hidden="true" />
      </button>
    </>
  );
}
