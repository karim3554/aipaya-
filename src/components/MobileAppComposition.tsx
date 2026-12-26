"use client";

import Image from "next/image";

/**
 * Mobile Apps visual: Akram's uploaded finance smartphone mockup, shown
 * whole and uncropped. The portrait image fills its allocated area
 * completely edge to edge — a soft blurred extension of the same image
 * covers the full frame behind the sharp phone, so there are no gaps,
 * margins, or empty sides at any width.
 */
export function MobileAppComposition({
  variant = "hero",
}: {
  variant?: "hero" | "form";
}) {
  return (
    <figure
      className={
        variant === "hero"
          ? "relative h-[52svh] min-h-[340px] max-h-[620px] w-full overflow-hidden sm:h-[58svh] bg-[#E8EFF7]"
          : "relative aspect-[16/10] w-full overflow-hidden bg-[#E8EFF7]"
      }
    >
      {/* Blurred extension of the same image fills the whole frame */}
      <Image
        src="/images/mobile-app-finance.png"
        alt=""
        aria-hidden="true"
        fill
        quality={60}
        sizes="100vw"
        className="scale-125 object-cover object-center opacity-70 blur-2xl"
      />
      <div className="absolute inset-0 bg-white/25" aria-hidden="true" />
      {/* Sharp phone, complete and uncropped */}
      <Image
        src="/images/mobile-app-finance.png"
        alt="Smartphone showing a modern finance mobile application with balance, spending chart and recent transactions"
        fill
        priority={variant === "hero"}
        quality={92}
        sizes={variant === "hero" ? "100vw" : "(max-width: 1024px) 96vw, 720px"}
        className="object-contain object-center drop-shadow-[0_36px_60px_rgba(12,24,56,0.28)]"
      />
    </figure>
  );
}
