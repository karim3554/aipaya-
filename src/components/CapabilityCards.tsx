"use client";

import { useState } from "react";
import { Code2, Cpu, Layers, ShieldCheck, Smartphone, Video } from "lucide-react";
import { Reveal } from "./Reveal";

const ICON_MAP = {
  code: Code2,
  layers: Layers,
  smartphone: Smartphone,
  cpu: Cpu,
  video: Video,
  shield: ShieldCheck,
} as const;

export type CapabilityIconKey = keyof typeof ICON_MAP;

export interface CapabilityItem {
  iconKey: CapabilityIconKey;
  title: string;
  description: string;
}

function CapabilityCard({
  cap,
  delay,
  className = "",
}: {
  cap: CapabilityItem;
  delay: number;
  className?: string;
}) {
  const Icon = ICON_MAP[cap.iconKey];
  const [halo, setHalo] = useState({ x: 50, y: 20, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setHalo({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    if (halo.active) {
      setHalo((prev) => ({ ...prev, active: false }));
    }
  };

  return (
    <Reveal variant="up" delay={delay} className={`h-full ${className}`}>
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative flex h-full flex-col overflow-hidden rounded-[14px] border border-[#3B5BFF]/22 bg-[#161A24]/92 p-7 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(147,197,253,0.1)] transition-[border-color,box-shadow,transform] duration-300 lg:hover:-translate-y-1 lg:hover:border-[#3B5BFF]/50 lg:hover:shadow-[0_24px_48px_-22px_rgba(36,71,249,0.28),inset_0_1px_0_rgba(147,197,253,0.18)]"
      >
        {/* Subtle top luminous cobalt edge accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#60A5FA]/45 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Desktop-only pointer-following cobalt halo */}
        <div
          aria-hidden="true"
          style={{
            opacity: halo.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${halo.x}px ${halo.y}px, rgba(59, 91, 255, 0.22), rgba(36, 71, 249, 0.06) 45%, transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 lg:block"
        />

        <div className="relative z-10 flex flex-1 flex-col">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#3B5BFF]/32 bg-[#2447F9]/14 text-[#93C5FD] shadow-[0_0_24px_-6px_rgba(59,91,255,0.55)] transition-colors duration-300 group-hover:border-[#60A5FA]/55 group-hover:bg-[#2447F9]/22 group-hover:text-white">
            <Icon className="h-5.5 w-5.5" aria-hidden="true" />
          </div>
          <h3 className="mt-5 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
            {cap.title}
          </h3>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-white/74">
            {cap.description}
          </p>
        </div>
      </article>
    </Reveal>
  );
}

export function CapabilityCards({ items }: { items: CapabilityItem[] }) {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-7">
      {items.map((cap, idx) => (
        <CapabilityCard key={cap.title} cap={cap} delay={(idx % 3) * 85} className={idx < 3 ? "lg:col-span-2" : "lg:col-span-3"} />
      ))}
    </div>
  );
}

