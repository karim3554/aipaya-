"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SCROLL_KEYS = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  "Space",
  " ",
]);

/**
 * Reliable, frame-rate-normalized editorial smooth wheel scroll + instant top-of-page reset.
 * - Preserves the calm weighted desktop wheel feel without ever freezing, stalling, or fighting clicks.
 * - Immediately yields to pointer/scrollbar drags, keyboard scrolling, link clicks, and #hash anchors.
 * - Guarantees every new page starts cleanly at scrollY = 0 on both desktop and mobile.
 */
export function SmoothScrollController() {
  const pathname = usePathname();

  // Always start every new page at the top (desktop & mobile) unless navigating to a #hash anchor
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const raf = window.requestAnimationFrame(() => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        document.documentElement.scrollTop = 0;
      }
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    let currentY = window.location.hash ? window.scrollY : 0;
    let targetY = currentY;
    let rafId: number | null = null;
    let isAnimating = false;
    let lastTime = 0;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      lastTime = 0;
      currentY = window.scrollY;
      targetY = currentY;
    };

    const hasScrollableAncestor = (el: EventTarget | null, deltaY: number): boolean => {
      let node = el instanceof HTMLElement ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const canScroll =
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 2;
        if (canScroll) {
          const atTop = node.scrollTop <= 1;
          const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
            return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = (now: number) => {
      const limit = maxScroll();
      targetY = Math.max(0, Math.min(limit, targetY));

      const dt = lastTime > 0 ? Math.min(48, Math.max(4, now - lastTime)) : 16.67;
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        currentY = targetY;
        window.scrollTo({ top: Math.round(currentY), left: 0, behavior: "instant" as ScrollBehavior });
        isAnimating = false;
        rafId = null;
        lastTime = 0;
        return;
      }

      // Frame-rate-normalized editorial damping (consistent across 60Hz, 120Hz, 144Hz displays)
      const factor = 1 - Math.pow(1 - 0.115, dt / 16.67);
      currentY += diff * factor;

      // Guard against boundary stall at top or bottom
      if (currentY <= 0.4 && targetY <= 0) {
        currentY = 0;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        stopAnimation();
        return;
      }
      if (currentY >= limit - 0.4 && targetY >= limit) {
        currentY = limit;
        window.scrollTo({ top: Math.round(limit), left: 0, behavior: "instant" as ScrollBehavior });
        stopAnimation();
        return;
      }

      window.scrollTo({ top: currentY, left: 0, behavior: "instant" as ScrollBehavior });
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaY) < 0.01) return;
      if (hasScrollableAncestor(e.target, e.deltaY)) return;

      const limit = maxScroll();
      if (limit <= 0) return;

      const normalizedDelta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight
            : e.deltaY;

      // Do not trap scroll when already firmly at top scrolling up or bottom scrolling down
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
      if (
        (normalizedDelta < 0 && currentY <= 0 && targetY <= 0) ||
        (normalizedDelta > 0 && currentY >= limit && targetY >= limit)
      ) {
        return;
      }

      e.preventDefault();
      targetY = Math.max(0, Math.min(limit, targetY + normalizedDelta * 0.96));

      if (!isAnimating) {
        isAnimating = true;
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = currentY;
      }
    };

    // Immediately yield inertia on scrollbar drag, touch, keyboard scroll, or link/button click
    const onPointerDown = () => {
      if (isAnimating) stopAnimation();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isAnimating && SCROLL_KEYS.has(e.key)) {
        stopAnimation();
      }
    };

    const onHashChange = () => {
      stopAnimation();
    };

    const onResize = () => {
      const limit = maxScroll();
      targetY = Math.min(targetY, limit);
      currentY = Math.min(window.scrollY, limit);
    };

    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("hashchange", onHashChange, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      stopAnimation();
      document.documentElement.style.scrollBehavior = prevBehavior;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  return null;
}
