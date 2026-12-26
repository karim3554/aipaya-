"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealVariant = "up" | "monument" | "left" | "right" | "scale";

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Start visible by default so above-the-fold & SSR content never shows blank space
  const [state, setState] = useState<"visible" | "pending" | "revealed">("visible");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    // Only apply scroll-reveal motion to elements strictly below the current viewport
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      return;
    }

    setState("pending");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const variantClass =
    variant === "monument"
      ? "reveal-monument"
      : variant === "scale"
        ? "reveal-scale"
        : variant === "left"
          ? "reveal-left"
          : variant === "right"
            ? "reveal-right"
            : "reveal-up";

  const clampedDelay = Math.min(delay, 120);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${clampedDelay}ms` } as CSSProperties}
      className={
        state === "visible"
          ? className
          : `reveal-base ${variantClass} ${state === "revealed" ? "is-revealed" : ""} ${className}`
      }
    >
      {children}
    </div>
  );
}
