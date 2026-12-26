"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface VideoHeroProps {
  videoSrc: string;
  posterSrc: string;
  eyebrow: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  height?: "full" | "tall" | "standard";
  bottomSlot?: ReactNode;
}

export function VideoHero({
  videoSrc,
  posterSrc,
  eyebrow,
  title,
  description,
  actions = [],
  height = "tall",
  bottomSlot,
}: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    const p = video.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }, []);

  useEffect(() => {
    const el = mediaWrapRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const vh = window.innerHeight || 900;
      if (y > vh * 1.35) return;
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const factor = isDesktop ? 0.14 : 0.05;
      el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0) scale(${isDesktop ? 1.03 : 1.01})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const heightClass =
    height === "full"
      ? "min-h-[72svh] sm:min-h-[84svh] lg:min-h-[96svh]"
      : height === "standard"
        ? "min-h-[56svh] sm:min-h-[68svh] lg:min-h-[78svh]"
        : "min-h-[62svh] sm:min-h-[74svh] lg:min-h-[85svh]";

  return (
    <section
      className={`relative flex w-full items-end overflow-hidden bg-obsidian pt-[108px] pb-10 text-white sm:pt-[124px] sm:pb-14 lg:pb-20 ${heightClass}`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          ref={mediaWrapRef}
          className="absolute -inset-y-[4%] inset-x-0 will-change-transform"
          style={{ transform: "translate3d(0, 0, 0) scale(1.01)" }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            className="hero-video-settle h-full w-full object-cover object-center"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Balanced directional studio scrim: high text legibility on left/mobile, vivid video stage on right */}
      <div
        className="pointer-events-none absolute inset-0 bg-obsidian/52 lg:bg-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/72 to-obsidian/14"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-3xl">
            <p className="animate-fade-up inline-flex items-center gap-3 text-[13.5px] font-semibold tracking-[0.02em] text-cobalt-soft drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
              <span className="h-[1.5px] w-6 bg-cobalt-bright" aria-hidden="true" />
              {eyebrow}
            </p>
            <h1 className="animate-fade-up-delay mt-3.5 font-display text-[34px] font-bold leading-[1.04] tracking-[-0.034em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] sm:mt-4 sm:text-[50px] lg:text-[62px] lg:leading-[1.02]">
              {title}
            </h1>
            <p className="animate-fade-up-delay-2 mt-4 max-w-[60ch] text-[16.5px] leading-[1.62] text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)] sm:mt-5 sm:text-[19px]">
              {description}
            </p>

            {actions.length > 0 && (
              <div className="animate-fade-up-delay-3 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                {actions.map((action) =>
                  action.variant === "secondary" ? (
                    <Link
                      key={action.href + action.label}
                      href={action.href}
                      className="btn-studio inline-flex min-h-[50px] w-full items-center justify-center rounded-[4px] border border-white/38 bg-obsidian/35 px-7 text-[15px] font-semibold text-white backdrop-blur-md hover:border-cobalt-soft hover:bg-obsidian/60 sm:min-h-[54px] sm:w-auto"
                    >
                      {action.label}
                    </Link>
                  ) : (
                    <Link
                      key={action.href + action.label}
                      href={action.href}
                      className="btn-studio group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-[4px] bg-cobalt px-8 text-[15px] font-semibold text-white hover:bg-cobalt-bright sm:min-h-[54px] sm:w-auto"
                    >
                      {action.label}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  )
                )}
              </div>
            )}
          </div>

          <div className="animate-fade-up-delay-3 hidden flex-col items-end lg:flex">
            <span className="inline-flex items-center gap-3 font-mono text-[10.5px] tracking-[0.22em] text-white/70 uppercase">
              Scroll
              <span className="relative h-[1.5px] w-12 overflow-hidden bg-white/25" aria-hidden="true">
                <span className="scroll-pulse-line absolute inset-0 bg-cobalt-soft" />
              </span>
            </span>
          </div>
        </div>

        {bottomSlot && <div className="mt-8 sm:mt-11 lg:mt-14">{bottomSlot}</div>}
      </div>
    </section>
  );
}

