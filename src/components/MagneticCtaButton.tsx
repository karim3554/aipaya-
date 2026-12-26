"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";

interface MagneticCtaButtonProps {
  href: string;
  className?: string;
  children: ReactNode;
  strength?: number;
}

/**
 * React Bits–inspired Magnet + Sheen CTA Link:
 * - Subtle desktop-only magnetic pull (max ±6px X / ±4px Y) with smooth elastic return
 * - Soft angled light sheen sweeping across on hover
 * - Completely static on touch/mobile and under prefers-reduced-motion: reduce
 */
export function MagneticCtaButton({
  href,
  className = "",
  children,
  strength = 0.14,
}: MagneticCtaButtonProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = linkRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;

    const clampedX = Math.max(-6, Math.min(6, dx));
    const clampedY = Math.max(-4, Math.min(4, dy));
    setOffset({ x: clampedX, y: clampedY, active: true });
  };

  const handlePointerLeave = () => {
    if (offset.active || offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0, active: false });
    }
  };

  return (
    <Link
      ref={linkRef}
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform:
          offset.x !== 0 || offset.y !== 0
            ? `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
            : undefined,
        transition: offset.active
          ? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, box-shadow 220ms ease"
          : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, box-shadow 220ms ease",
      }}
      className={`magnetic-cta-btn relative overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className="magnetic-cta-sheen pointer-events-none absolute inset-0 z-0"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </Link>
  );
}

